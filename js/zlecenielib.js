// Zlecenie naprawy samochodu: dane z protokołu odbioru, rysowanie arkusza A4 na canvas i plik PDF (bez bibliotek, za darmo, działa offline).
// Wygląd jak papierowy druk firmy, bez kolumny «warsztat». Data zakończenia i licznik przy wyjeździe zostają puste - wpisuje warsztat.
(function (g) {
  var W = 1654, H = 2339, MM = W / 210;   // A4 przy 200 dpi
  var MIN_ROWS = 12, MAX_ROWS = 24;

  function pad(n) { return (n < 10 ? '0' : '') + n; }
  // 'YYYY-MM-DD' lub 'YYYY-MM-DDTHH:MM' -> 'DD.MM.YYYY'
  function dmy(s) { var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(s || ''); return m ? m[3] + '.' + m[2] + '.' + m[1] : ''; }
  function tidy(s) { return String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); }
  function kmStr(n) { return n == null || n === '' ? '' : String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }

  // Pozycje zlecenia: nowe protokoły mają listę repairs [{z, u}]; w starych był tylko tekst przy punkcie «zlecenie naprawy» - dzielimy go na linie.
  function rowsFrom(p) {
    var r = (p && p.repairs || []).map(function (x) { return { z: tidy(x && x.z), u: tidy(x && x.u) }; }).filter(function (x) { return x.z || x.u; });
    if (r.length) return r;
    var old = p && p.items && p.items.o_repair && p.items.o_repair.note || '';
    return String(old).split(/\n|;/).map(tidy).filter(Boolean).map(function (z) { return { z: z, u: '' }; });
  }
  // Dane do druku. v - karta auta (marka), driverName - aktualne imię kierowcy (gdy brak - z protokołu).
  function data(p, v, driverName) {
    var cu = p.carUpdate || {};
    return {
      plate: tidy(p.plate), date: dmy(p.at), make: tidy(v && v.makeModel), km: kmStr(p.mileage), fuel: tidy(p.fuel),
      driver: tidy(driverName || p.driverName), dep: cu.noDeparture ? '' : dmy(cu.plannedDeparture), rows: rowsFrom(p)
    };
  }
  function fileName(d) { return 'Zlecenie_naprawy_' + (String(d.plate || '').replace(/[^A-Za-z0-9]/g, '') || 'auto') + '_' + (d.date ? d.date.split('.').reverse().join('-') : 'data') + '.pdf'; }
  function rowCount(n) { return Math.min(MAX_ROWS, Math.max(MIN_ROWS, n)); }

  // Dzielenie tekstu na linie mieszczące się w szerokości (słowa za długie tniemy).
  function wrap(ctx, text, maxW) {
    var out = [], line = '';
    String(text || '').split(' ').forEach(function (w) {
      var tryL = line ? line + ' ' + w : w;
      if (ctx.measureText(tryL).width <= maxW) { line = tryL; return; }
      if (line) out.push(line);
      line = w;
      while (ctx.measureText(line).width > maxW && line.length > 1) {
        var k = line.length; while (k > 1 && ctx.measureText(line.slice(0, k)).width > maxW) k--;
        out.push(line.slice(0, k)); line = line.slice(k);
      }
    });
    if (line) out.push(line);
    return out;
  }
  // Tekst w komórce: zmniejsza czcionkę, aż wszystko zmieści się w zadanej liczbie linii.
  function fitText(ctx, text, x, y, w, h, size, font) {
    var s = size, lines;
    for (; s >= 18; s -= 2) {
      ctx.font = font.replace('{s}', s);
      lines = wrap(ctx, text, w);
      if (lines.length * s * 1.2 <= h) break;
    }
    var lh = s * 1.2, top = y + (h - lines.length * lh) / 2 + lh * 0.8;
    lines.forEach(function (l, i) { if (top + i * lh <= y + h) ctx.fillText(l, x, top + i * lh); });
  }

  // Rysuje arkusz. ctx - kontekst canvas W x H; logo - załadowany obraz (może być null); footer - linia z danymi firmy.
  function draw(ctx, d, logo, footer, fam) {
    var F = fam || 'Inter, Arial, sans-serif', INK = '#111', VAL = '#000', mm = function (x) { return x * MM; };
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H);
    ctx.textBaseline = 'alphabetic';
    if (logo && logo.width) { var lh = mm(20), lw = lh * logo.width / logo.height; ctx.drawImage(logo, mm(20), mm(12), lw, lh); }
    ctx.fillStyle = INK; ctx.textAlign = 'center'; ctx.font = '700 54px ' + F;
    ctx.fillText('ZLECENIE NAPRAWY SAMOCHODU', W / 2, mm(44));
    ctx.textAlign = 'left';

    function dots(x1, x2, y) { ctx.save(); ctx.fillStyle = '#555'; for (var x = x1; x < x2; x += 9) ctx.fillRect(x, y + 6, 3, 3); ctx.restore(); }
    function field(label, val, x, y, vx, end, unit) {
      ctx.fillStyle = INK; ctx.font = '700 38px ' + F; ctx.fillText(label, x, y);
      var ux = unit ? end - ctx.measureText(unit).width - 10 : end;
      dots(vx, ux - 8, y);
      if (unit) { ctx.font = '700 38px ' + F; ctx.fillText(unit, ux, y); }
      if (val) { ctx.fillStyle = VAL; ctx.font = '600 40px ' + F; fitLine(val, vx + 6, y - 4, ux - vx - 20); }
    }
    function fitLine(t, x, y, w) { var s = 40; while (s > 22) { ctx.font = '600 ' + s + 'px ' + F; if (ctx.measureText(t).width <= w) break; s -= 2; } ctx.fillText(t, x, y); }
    function bullet(y) { ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(mm(26), y - 12, 6, 0, Math.PI * 2); ctx.fill(); }

    var X = mm(31), VX = mm(92), END = mm(186), y = mm(62), step = mm(13);
    bullet(y); field('nr rejestracyjny', d.plate, X, y, VX, mm(150)); y += step;
    bullet(y); field('data przyjazdu', d.date, X, y, VX, mm(150)); y += step;
    bullet(y); field('marka pojazdu', d.make, X, y, VX, mm(160)); y += step;
    bullet(y); field('stan licznika', d.km, X, y, VX, mm(128), 'km'); field('tankowanie', d.fuel, mm(133), y, mm(163), END, 'ON'); y += step;
    bullet(y); field('imię i nazwisko kierowcy', d.driver, X, y, mm(100), END); y += step;
    bullet(y); field('planowany wyjazd', d.dep, X, y, VX, mm(150)); y += step;
    bullet(y); field('data zakończenia', '', X, y, mm(77), mm(118)); field('stan licznika', '', mm(122), y, mm(156), END);
    ctx.fillStyle = INK; ctx.font = '400 26px ' + F; ctx.fillText('(przy wyjeździe)', mm(126), y + mm(6));

    // Tabela: Lp. | Zakres naprawy | Uwagi (wpisany tekst czarny; czcionka +2 pt względem pierwszej wersji)
    var tx = mm(20), tw = mm(170), c1 = mm(14), c3 = mm(52), c2 = tw - c1 - c3, ty = mm(160), hh = mm(11), PT2 = 6;
    var n = rowCount(d.rows.length), rh = Math.min(mm(10.5), (mm(268) - ty - hh) / n);
    ctx.strokeStyle = INK; ctx.lineWidth = 3;
    ctx.strokeRect(tx, ty, tw, hh + rh * n);
    ctx.beginPath();
    [tx + c1, tx + c1 + c2].forEach(function (x) { ctx.moveTo(x, ty); ctx.lineTo(x, ty + hh + rh * n); });
    for (var i = 0; i <= n; i++) { ctx.moveTo(tx, ty + hh + rh * i); ctx.lineTo(tx + tw, ty + hh + rh * i); }
    ctx.stroke();
    ctx.fillStyle = INK; ctx.font = '700 38px ' + F;
    ctx.fillText('Lp.', tx + 16, ty + hh - 22);
    ctx.textAlign = 'center'; ctx.fillText('Zakres naprawy', tx + c1 + c2 / 2, ty + hh - 22); ctx.fillText('Uwagi', tx + c1 + c2 + c3 / 2, ty + hh - 22); ctx.textAlign = 'left';
    for (i = 0; i < n; i++) {
      var ry = ty + hh + rh * i, r = d.rows[i];
      ctx.fillStyle = INK; ctx.font = '700 ' + Math.min(36, Math.round(rh * 0.42)) + 'px ' + F;
      ctx.fillText((i + 1) + '.', tx + 16, ry + rh / 2 + 12);
      if (r) {
        ctx.fillStyle = VAL;
        if (r.z) fitText(ctx, r.z, tx + c1 + 14, ry + 4, c2 - 28, rh - 8, Math.min(36, Math.round(rh * 0.42)) + PT2, '500 {s}px ' + F);
        if (r.u) fitText(ctx, r.u, tx + c1 + c2 + 12, ry + 4, c3 - 24, rh - 8, Math.min(32, Math.round(rh * 0.38)) + PT2, '500 {s}px ' + F);
      }
    }
    if (footer) { ctx.fillStyle = '#666'; ctx.font = '400 24px ' + F; ctx.textAlign = 'center'; ctx.fillText(footer, W / 2, H - mm(10)); ctx.textAlign = 'left'; }
  }

  // Strona ze zdjęciami: do 2 zdjęć na A4 (jedno pod drugim), każde z numerem i podpisem. photos: [{img, cap}], img - obraz/canvas.
  var PER_PAGE = 2, MAX_PHOTOS = 10;
  function photoPages(n) { return Math.ceil(n / PER_PAGE); }
  function drawPhotos(ctx, photos, info, fam) {
    var F = fam || 'Inter, Arial, sans-serif', mm = function (x) { return x * MM; };
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#000'; ctx.textAlign = 'left'; ctx.font = '700 40px ' + F;
    ctx.fillText('Zlecenie naprawy · ' + (info.plate || '') + (info.date ? ' · ' + info.date : ''), mm(20), mm(18));
    ctx.textAlign = 'right'; ctx.font = '400 32px ' + F;
    ctx.fillText('Zdjęcia · strona ' + info.page + '/' + info.pages, W - mm(20), mm(18)); ctx.textAlign = 'left';
    ctx.fillRect(mm(20), mm(22), W - mm(40), 3);
    var top = mm(28), boxH = (mm(284) - top) / PER_PAGE, bw = W - mm(40);
    photos.forEach(function (ph, i) {
      var y = top + boxH * i, capH = mm(12), ah = boxH - capH - mm(6), im = ph.img;
      var iw = im.naturalWidth || im.width, ih = im.naturalHeight || im.height, k = Math.min(bw / iw, ah / ih);
      var dw = iw * k, dh = ih * k, dx = mm(20) + (bw - dw) / 2, dy = y + (ah - dh) / 2;
      ctx.drawImage(im, dx, dy, dw, dh);
      ctx.strokeStyle = '#000'; ctx.lineWidth = 2; ctx.strokeRect(dx, dy, dw, dh);
      ctx.fillStyle = '#000'; ctx.font = '700 40px ' + F;
      var no = 'Zdjęcie ' + (info.startNo + i), cy = y + ah + mm(9);
      ctx.fillText(no, mm(20), cy);
      if (ph.cap) {
        var x = mm(20) + ctx.measureText(no + '   ').width, s = 40;
        ctx.font = '600 ' + s + 'px ' + F;
        while (s > 24 && ctx.measureText('– ' + ph.cap).width > W - mm(20) - x) { s -= 2; ctx.font = '600 ' + s + 'px ' + F; }
        ctx.fillText('– ' + ph.cap, x, cy);
      }
    });
  }

  // Najprostszy PDF: strony A4, każda z jednym obrazem JPEG. pages: [{jpeg: Uint8Array, w, h}] (stara forma pdf(jpeg, w, h) też działa).
  function pdf(pages, w, h) {
    if (!Array.isArray(pages)) pages = [{ jpeg: pages, w: w, h: h }];
    var enc = function (s) { var b = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) b[i] = s.charCodeAt(i) & 255; return b; };
    var parts = [], offs = [], len = 0, n = pages.length, total = 2 + n * 3;
    function add(x) { var b = typeof x === 'string' ? enc(x) : x; parts.push(b); len += b.length; }
    function obj(k, body) { offs[k] = len; add(k + ' 0 obj\n' + body + '\nendobj\n'); }
    var PW = 595.28, PH = 841.89, content = 'q ' + PW + ' 0 0 ' + PH + ' 0 0 cm /Im0 Do Q', kids = [];
    for (var i = 0; i < n; i++) kids.push((3 + i * 3) + ' 0 R');
    add('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');
    obj(1, '<< /Type /Catalog /Pages 2 0 R >>');
    obj(2, '<< /Type /Pages /Kids [' + kids.join(' ') + '] /Count ' + n + ' >>');
    pages.forEach(function (pg, i) {
      var po = 3 + i * 3, io = po + 1, co = po + 2;
      obj(po, '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + PW + ' ' + PH + '] /Resources << /XObject << /Im0 ' + io + ' 0 R >> >> /Contents ' + co + ' 0 R >>');
      offs[io] = len;
      add(io + ' 0 obj\n<< /Type /XObject /Subtype /Image /Width ' + pg.w + ' /Height ' + pg.h + ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + pg.jpeg.length + ' >>\nstream\n');
      add(pg.jpeg); add('\nendstream\nendobj\n');
      obj(co, '<< /Length ' + content.length + ' >>\nstream\n' + content + '\nendstream');
    });
    var x = len, xref = 'xref\n0 ' + (total + 1) + '\n0000000000 65535 f \n';
    for (var k = 1; k <= total; k++) xref += String(offs[k]).padStart(10, '0') + ' 00000 n \n';
    add(xref + 'trailer\n<< /Size ' + (total + 1) + ' /Root 1 0 R >>\nstartxref\n' + x + '\n%%EOF\n');
    var out = new Uint8Array(len), p = 0;
    parts.forEach(function (b) { out.set(b, p); p += b.length; });
    return out;
  }

  g.TSL_ZL = { W: W, H: H, MIN_ROWS: MIN_ROWS, MAX_ROWS: MAX_ROWS, dmy: dmy, kmStr: kmStr, rowsFrom: rowsFrom, data: data, fileName: fileName, rowCount: rowCount, wrap: wrap, draw: draw, pdf: pdf, PER_PAGE: PER_PAGE, MAX_PHOTOS: MAX_PHOTOS, photoPages: photoPages, drawPhotos: drawPhotos };
})(typeof window !== 'undefined' ? window : globalThis);
