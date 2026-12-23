// Protokół jako dokument: nazwa pliku, wiersz do Excela i arkusz A4 na canvas (PDF składa TSL_ZL.pdf). Dokumenty są zawsze po polsku.
(function (g) {
  var TYPE = { wydanie: 'Wydanie', odbior: 'Odbiór' }, FTYPE = { wydanie: 'Wydanie', odbior: 'Odbior' };
  var ST = { done: 'zrobione', na: 'nie dotyczy', problem: 'PROBLEM', '': 'nie zaznaczono' };
  var WS = { repair: 'Naprawa', service: 'Serwis', ready: 'Gotowy do wydania' };

  function dmyt(at) { var m = /^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}:\d{2}))?/.exec(at || ''); return m ? m[3] + '.' + m[2] + '.' + m[1] + (m[4] ? ', ' + m[4] : '') : ''; }
  // 2026-12-23_GD1U343_Odbior.pdf - data na początku, więc pliki w folderze układają się chronologicznie.
  function base(p) { return (String(p.at || '').slice(0, 10) || 'bez-daty') + '_' + (String(p.plate || '').toUpperCase().replace(/[^A-Z0-9]/g, '') || 'auto') + '_' + (FTYPE[p.type] || 'Protokol'); }
  // Nazwy dla listy (w kolejności od najstarszego); to samo auto i typ tego samego dnia -> _2, _3.
  function names(list) {
    var seen = {};
    return list.map(function (p) { var b = base(p), n = seen[b] = (seen[b] || 0) + 1; return b + (n > 1 ? '_' + n : '') + '.pdf'; });
  }
  function chrono(list) { return list.slice().sort(function (a, b) { return a.at < b.at ? -1 : a.at > b.at ? 1 : a.id < b.id ? -1 : 1; }); }

  // d: protokół przygotowany do druku. label(it) - polski tekst punktu, x: { make, driver }.
  function data(p, label, x) {
    var P = g.TSL_PROTO, Z = g.TSL_ZL, cu = p.carUpdate;
    var trip = p.type === 'odbior' ? [p.tripDays != null ? p.tripDays + ' dni' : '', p.tripKm != null ? '+' + Z.kmStr(p.tripKm) + ' km' : ''].filter(Boolean).join(' · ') : '';
    var upd = cu ? [cu.location || '', WS[cu.workStatus] || '', cu.noDeparture ? 'bez planowanego wyjazdu' : cu.plannedDeparture ? 'wyjazd ' + Z.dmy(cu.plannedDeparture) : ''].filter(Boolean).join(' · ') : '';
    return {
      title: p.type === 'odbior' ? 'PROTOKÓŁ ODBIORU POJAZDU' : 'PROTOKÓŁ WYDANIA POJAZDU', short: base(p),
      fields: [['Numer rejestracyjny', p.plate], ['Data i godzina', dmyt(p.at)], ['Pojazd', x.make], ['Stan licznika', p.mileage != null ? Z.kmStr(p.mileage) + ' km' : ''], ['Kierowca', x.driver || p.driverName], ['Protokół sporządził', p.who]]
        .concat(p.type === 'odbior' ? [['Tankowanie', p.fuel ? p.fuel + ' ON' : ''], ['Trasa', trip]] : []).concat(upd ? [['Po protokole', upd]] : []),
      checks: P.of(p).map(function (it) { var s = P.st(p, it.k), i = (p.items || {})[it.k] || {}; return { label: label(it), st: s, text: ST[s], note: i.note || '' }; }),
      repairs: p.type === 'odbior' ? Z.rowsFrom(p) : [], note: p.note || '', edited: p.edited && p.editedAt && p.editedAt.toDate ? 'Poprawiono ' + dmyt(P.atOf(p.editedAt.toDate())) : p.edited ? 'Poprawiony' : ''
    };
  }

  var COLS = [{ title: 'Data i godzina', width: 17, type: 'date' }, { title: 'Typ', width: 10 }, { title: 'Nr rejestracyjny', width: 13 }, { title: 'Pojazd', width: 20 }, { title: 'Kierowca', width: 24 }, { title: 'Sporządził', width: 11 },
    { title: 'Licznik (km)', width: 12, type: 'num' }, { title: 'Trasa (dni)', width: 9, type: 'num' }, { title: 'Trasa (km)', width: 10, type: 'num' }, { title: 'Tankowanie', width: 12 }, { title: 'Problemy', width: 10, type: 'num' },
    { title: 'Opis problemów', width: 38 }, { title: 'Zlecenie naprawy', width: 44 }, { title: 'Uwagi', width: 34 }, { title: 'Poprawiony', width: 11 }, { title: 'Plik PDF', width: 32 }];
  function row(p, label, x, file) {
    var P = g.TSL_PROTO, Z = g.TSL_ZL, pr = P.of(p).filter(function (it) { return P.st(p, it.k) === 'problem'; });
    return [p.at, TYPE[p.type] || '', p.plate, x.make, x.driver || p.driverName, p.who, p.mileage, p.tripDays, p.tripKm, p.fuel, pr.length,
      pr.map(function (it) { var n = (p.items[it.k].note || '').trim(); return label(it) + (n ? ': ' + n : ''); }).join('\n'),
      p.type === 'odbior' ? Z.rowsFrom(p).map(function (r) { return r.z + (r.u ? ' (' + r.u + ')' : ''); }).join('\n') : '', p.note, p.edited ? 'tak' : '', file];
  }

  // Rysuje protokół na tylu arkuszach A4, ile trzeba. mk() daje czysty canvas W x H; zwraca listę canvasów.
  function draw(mk, d, logo, footer) {
    var Z = g.TSL_ZL, W = Z.W, H = Z.H, MM = W / 210, F = 'Inter, Arial, sans-serif', L = 18 * MM, R = W - L, CW = R - L, BOT = H - 20 * MM, pages = [], ctx, y;
    function mm(x) { return x * MM; }
    function font(w, s) { ctx.font = w + ' ' + s + 'px ' + F; }
    function lines(t, w) { var o = []; String(t || '').split('\n').forEach(function (l) { o = o.concat(Z.wrap(ctx, l, w)); }); return o; }
    function page() {
      var c = mk(); pages.push(c); ctx = c.getContext('2d');
      ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#000'; ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left';
      y = mm(16);
      if (pages.length > 1) { font(700, 30); ctx.fillText(d.title + ' · ' + d.short.replace(/_/g, ' · '), L, y + 20); y += mm(10); }
    }
    function need(h) { if (y + h > BOT) { page(); return true; } return false; }
    function head(t) { need(mm(24)); y += mm(7); font(700, 34); ctx.fillStyle = '#000'; ctx.fillText(t, L, y); y += mm(3); }
    // cols: [{t, w, b}] - wiersz tabeli z zawijaniem tekstu; wiersz nie jest dzielony między strony.
    function tr(cells, ws, hd) {
      var s = hd ? 27 : 30, lh = s * 1.3, pad = 12, ls, h;
      function measure() { ls = cells.map(function (c, i) { font(hd || c.b ? 700 : 400, s); return lines(c.t, ws[i] - pad * 2); }); h = Math.max.apply(null, ls.map(function (l) { return Math.max(1, l.length); })) * lh + pad * 1.6; }
      measure(); if (need(h)) measure();
      var x = L;
      if (hd) { ctx.fillStyle = '#E9E9E9'; ctx.fillRect(L, y, CW, h); }
      ctx.strokeStyle = '#444'; ctx.lineWidth = 2;
      cells.forEach(function (c, i) {
        ctx.strokeRect(x, y, ws[i], h); font(hd || c.b ? 700 : 400, s); ctx.fillStyle = '#000';
        ls[i].forEach(function (l, k) { ctx.fillText(l, x + pad, y + pad * 0.8 + s + k * lh); });
        x += ws[i];
      });
      y += h;
    }
    page();
    if (logo && logo.width) { var lh0 = mm(16), lw = lh0 * logo.width / logo.height; ctx.drawImage(logo, L, y, lw, lh0); }
    ctx.textAlign = 'right'; font(700, 44); ctx.fillText(d.title, R, y + mm(8));
    if (d.edited) { font(400, 26); ctx.fillText(d.edited, R, y + mm(13)); }
    ctx.textAlign = 'left'; y += mm(20); ctx.fillRect(L, y, CW, 4); y += mm(4);
    // pola w dwóch kolumnach
    for (var i = 0; i < d.fields.length; i += 2) {
      var two = d.fields.slice(i, i + 2), half = CW / 2, vl = two.map(function (f) { font(700, 34); return lines(f[1] || '—', (two.length === 1 ? CW : half) - 20); });
      two.forEach(function (f, k) {
        var x = L + k * half;
        font(400, 25); ctx.fillStyle = '#444'; ctx.fillText(f[0], x, y + 26); ctx.fillStyle = '#000'; font(700, 34);
        vl[k].forEach(function (l, n) { ctx.fillText(l, x, y + 66 + n * 42); });
      });
      y += 60 + Math.max(vl[0].length, vl[1] ? vl[1].length : 1) * 42;
    }
    if (d.checks.length) {
      head('Lista kontrolna');
      var cw = [mm(10), CW - mm(10 + 34 + 56), mm(34), mm(56)];
      tr([{ t: 'Lp.' }, { t: 'Punkt' }, { t: 'Stan' }, { t: 'Opis' }], cw, true);
      d.checks.forEach(function (c, n) { tr([{ t: n + 1 + '.' }, { t: c.label }, { t: c.text, b: c.st === 'problem' }, { t: c.note }], cw); });
    }
    if (d.repairs.length) {
      head('Zlecenie naprawy');
      var rw = [mm(10), CW - mm(10 + 60), mm(60)];
      tr([{ t: 'Lp.' }, { t: 'Zakres naprawy' }, { t: 'Uwagi' }], rw, true);
      d.repairs.forEach(function (r, n) { tr([{ t: n + 1 + '.' }, { t: r.z }, { t: r.u }], rw); });
    }
    if (d.note) {
      head('Uwagi'); y += mm(2); font(400, 30);
      lines(d.note, CW).forEach(function (l) { need(44); font(400, 30); ctx.fillStyle = '#000'; ctx.fillText(l, L, y + 32); y += 42; });
    }
    pages.forEach(function (c, n) {
      ctx = c.getContext('2d'); ctx.fillStyle = '#555';
      for (var s = 23; s > 14; s--) { font(400, s); if (ctx.measureText(footer || '').width <= CW - mm(14)) break; }   // место для номера страницы
      ctx.textAlign = 'left'; ctx.fillText(footer || '', L, H - mm(9)); ctx.textAlign = 'right'; ctx.fillText(n + 1 + '/' + pages.length, R, H - mm(9)); ctx.textAlign = 'left';
    });
    return pages;
  }

  g.TSL_PDOC = { base: base, names: names, chrono: chrono, data: data, COLS: COLS, row: row, draw: draw };
})(typeof window !== 'undefined' ? window : globalThis);
