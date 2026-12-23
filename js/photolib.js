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
  function draw(img, max, q) {
    var s = fitSize(img.naturalWidth, img.naturalHeight, max), c = document.createElement('canvas'), x;
    c.width = s.w; c.height = s.h;
    x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, s.w, s.h); x.drawImage(img, 0, 0, s.w, s.h);
    return c.toDataURL('image/jpeg', q);
  }
  // Большое фото: до 1600 px; если вышло тяжелее ~850 КБ, качество и размер снижаются (документ Firestore - до 1 МБ). Миниатюра для карточек: 480 px.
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
      return { full: full, thumb: draw(img, 480, 0.7) };
    });
  }
  g.TSL_PHOTO = { isSafe: isSafe, fitSize: fitSize, compress: compress };
})(typeof window !== 'undefined' ? window : globalThis);
