// Поиск, фильтры и сортировка автопарка. Чистые функции без доступа к странице (их проверяет tests/check.js).
(function (g) {
  function norm(s) { return String(s || '').toLowerCase().replace(/ł/g, 'l').normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  function alnum(s) { return norm(s).replace(/[^a-z0-9]/g, ''); }
  // Где машина сейчас (одна функция и для нижней строки, и для фильтра, поэтому числа всегда совпадают):
  // 'route' - местоположение «W trasie»; 'idle' - не в трассе, но водитель закреплён; 'none' - не в трассе и без водителя.
  function now(v) {
    if (norm(v.location).trim() === 'w trasie') return 'route';
    return v.driverId || String(v.driverName || '').trim() ? 'idle' : 'none';
  }
  function matches(v, st, today) {
    var f = st.f || {}, q = (st.q || '').trim();
    if (q) {
      var hay = norm([v.plate, v.driverName, v.forwarder, v.makeModel].join(' ')), pl = alnum(v.plate);
      var ok = norm(q).split(/\s+/).every(function (tok) { var a = alnum(tok); var dg = tok.replace(/\D/g, ''); return hay.indexOf(tok) > -1 || (a && pl.indexOf(a) > -1) || (dg.length > 2 && String(v.servicePhone || '').replace(/\D/g, '').indexOf(dg) > -1); });
      if (!ok) return false;
    }
    if (f.loc && v.location !== f.loc) return false;
    if (f.status && (v.workStatus || 'none') !== f.status) return false;
    if (f.adblue && v.adblue !== f.adblue) return false;
    if (f.insp && g.TSL_IMPORT.level(v.inspectionDue, today) !== f.insp) return false;
    if (f.body && v.bodyType !== f.body) return false;
    if (f.fwd && v.forwarder !== f.fwd) return false;
    if (f.urgent && !v.urgentNote) return false;
    if (f.nodriver && v.driverName) return false;
    if (f.now && now(v) !== f.now) return false;
    return true;
  }
  function sorted(list, key) {
    return list.slice().sort(function (a, b) {
      if (key === 'insp') { var x = a.inspectionDue || '9999', y = b.inspectionDue || '9999'; if (x !== y) return x < y ? -1 : 1; }
      return a.internalNo - b.internalNo;
    });
  }
  g.TSL_FLEET = { norm: norm, alnum: alnum, matches: matches, sorted: sorted, now: now };
})(typeof window !== 'undefined' ? window : globalThis);
