// Фото автомобилей: уменьшение на устройстве и проверка данных. Фото хранятся в базе Firestore (бесплатный тариф), без Firebase Storage.
(function (g) {
  var RE = /^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/;
  function isSafe(s) { return typeof s === 'string' && s.length < 1000000 && RE.test(s); }
  function fitSize(w, h, max) {
    var k = Math.min(1, max / Math.max(w, h));
    return { w: Math.max(1, Math.round(w * k)), h: Math.max(1, Math.round(h * k)) };
  }
  function fail(code) { var e = new Error(code); e.code = code; return e; }
  function load(file) {
    return new Promise(function (ok, no) {
      var url = URL.createObjectURL(file), img = new Image();
      img.onload = function () { URL.revokeObjectURL(url); ok(img); };
      img.onerror = function () { URL.revokeObjectURL(url); no(fail('format')); };
      img.src = url;
    });
  }
  // Кадр карточки 4:3. s - увеличение (1 = фото видно целиком), cx и cy - какая точка фото (в долях) стоит в центре кадра.
  // Возвращает поправленные s, cx, cy, размер кадра fw x fh в точках фото и видимый кусок фото x, y, w, h.
  var RATIO = 4 / 3, MAXZ = 3;
  function cropRect(iw, ih, c) {
    c = c || {};
    var s = Math.min(MAXZ, Math.max(1, +c.s || 1)), fw = Math.max(iw, ih * RATIO) / s, fh = fw / RATIO;
    function fit(v, f, full) { if (f >= full) return 0.5; var m = f / 2 / full; return Math.min(1 - m, Math.max(m, isFinite(v) ? v : 0.5)); }   // за край фото не уезжаем
    var cx = fit(c.cx, fw, iw), cy = fit(c.cy, fh, ih), w = Math.min(iw, fw), h = Math.min(ih, fh);
    return { s: s, cx: cx, cy: cy, fw: fw, fh: fh, x: Math.max(0, cx * iw - w / 2), y: Math.max(0, cy * ih - h / 2), w: w, h: h };
  }
  function draw(img, max, q, crop) {
    var r = crop ? cropRect(img.naturalWidth, img.naturalHeight, crop) : { x: 0, y: 0, w: img.naturalWidth, h: img.naturalHeight };
    var s = fitSize(r.w, r.h, max), c = document.createElement('canvas'), x;
    c.width = s.w; c.height = s.h;
    x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, s.w, s.h); x.drawImage(img, r.x, r.y, r.w, r.h, 0, 0, s.w, s.h);
    return c.toDataURL('image/jpeg', q);
  }
  // Большое фото: до 1600 px; если вышло тяжелее ~850 КБ, качество и размер снижаются (документ Firestore - до 1 МБ). Миниатюра: 480 px. Снимок для карточек в списке: 960 px.
  function compress(file) {
    if (!/^image\//.test(file.type || '')) return Promise.reject(fail('format'));
    return load(file).then(function (img) {
      var full = '', q = 0.82, max = 1600, i;
      for (i = 0; i < 6; i++) {
        full = draw(img, max, q);
        if (full.length <= 850000) break;
        q = Math.max(0.5, q - 0.1); max = Math.round(max * 0.85);
      }
      if (full.length > 950000) throw fail('big');
      return { full: full, thumb: draw(img, 480, 0.7), card: draw(img, CARD, 0.8) };
    });
  }
  var CARD = 960;
  // Метка миниатюры: по ней видно, что снимок для карточки сделан из того же фото (фото могли заменить).
  function tag(s) { var h = 5381, i; for (i = 0; i < s.length; i++) h = (h * 33 ^ s.charCodeAt(i)) >>> 0; return s.length + '-' + h.toString(36); }
  // Снимок и миниатюра для карточки из уже сохранённого большого фото, с кадром или целиком.
  function toCard(url, crop) {
    return new Promise(function (ok, no) {
      var img = new Image();
      img.onload = function () { try { ok({ card: draw(img, CARD, 0.8, crop), thumb: draw(img, 480, 0.7, crop) }); } catch (e) { no(e); } };
      img.onerror = function () { no(fail('format')); };
      img.src = url;
    });
  }
  g.TSL_PHOTO = { cropRect: cropRect, MAXZ: MAXZ, tag: tag, toCard: toCard, isSafe: isSafe, fitSize: fitSize, compress: compress };
})(typeof window !== 'undefined' ? window : globalThis);
