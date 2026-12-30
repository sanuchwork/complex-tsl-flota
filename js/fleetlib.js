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
  // Огнетушители: ближайшая из двух дат годности ('' - ни одной не записано).
  function extDue(v) { return [v.ext1Due, v.ext2Due].filter(Boolean).sort()[0] || ''; }
  // У кого уже записан этот телефон (сначала действующие, потом архив). list - авто или водители, field - поле с номером.
  function phoneOwner(num, list, field, selfId) {
    var dig = String(num || '').replace(/\D/g, '');
    if (!dig) return null;
    var m = list.filter(function (x) { return x.id !== selfId && String(x[field] || '').replace(/\D/g, '') === dig; });
    return m.filter(function (x) { return !x.archived; })[0] || m[0] || null;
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
    if (f.ext && (f.ext === 'none' ? v.ext1Due && v.ext2Due : g.TSL_IMPORT.level(extDue(v), today) !== f.ext)) return false;   // none - не записана хотя бы одна дата
    if (f.body && v.bodyType !== f.body) return false;
    if (f.fwd && v.forwarder !== f.fwd) return false;
    if (f.urgent && !v.urgentNote) return false;
    if (f.nodriver && v.driverName) return false;
    if (f.now && now(v) !== f.now) return false;
    return true;
  }
  // Дата выезда для списка: null - показывать нечего. Авто в трассе с прошедшей датой уже выехало, это не просрочка.
  // level: over - дата прошла, а авто ещё не выехало; ok - готово к выдаче; bad - осталось до 2 дней; warn - до недели.
  function depInfo(v, date, today) {
    if (!date || v.archived) return null;
    var n = g.TSL_IMPORT.days(date, today);
    if (n < 0 && now(v) === 'route') return null;
    return { date: date, days: n, level: n < 0 ? 'over' : v.workStatus === 'ready' ? 'ok' : n <= 2 ? 'bad' : n <= 7 ? 'warn' : '' };
  }
  // key 'dep': ближайший выезд сверху; в один день - сначала то, что ещё не готово; без даты - в конце. dep(v) - дата выезда авто.
  function sorted(list, key, dep, today) {
    var m = {};
    if (key === 'dep') list.forEach(function (v) { var x = depInfo(v, dep(v), today); m[v.internalNo] = x ? x.date + (v.workStatus === 'ready' ? 1 : 0) : '9999'; });
    return list.slice().sort(function (a, b) {
      if (key === 'dep') { var p = m[a.internalNo], q = m[b.internalNo]; if (p !== q) return p < q ? -1 : 1; }
      if (key === 'insp') { var x = a.inspectionDue || '9999', y = b.inspectionDue || '9999'; if (x !== y) return x < y ? -1 : 1; }
      if (key === 'ext') { var s = extDue(a) || '9999', u = extDue(b) || '9999'; if (s !== u) return s < u ? -1 : 1; }
      return a.internalNo - b.internalNo;
    });
  }
  g.TSL_FLEET = { norm: norm, alnum: alnum, matches: matches, sorted: sorted, depInfo: depInfo, now: now, extDue: extDue, phoneOwner: phoneOwner };
})(typeof window !== 'undefined' ? window : globalThis);
