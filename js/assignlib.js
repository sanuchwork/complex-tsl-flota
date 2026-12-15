// Закрепление авто за водителями: сопоставление имён, порядок истории, проверка дат. Чистые функции без доступа к странице (их проверяет tests/check.js).
(function (g) {
  function norm(s) { return String(s || '').toLowerCase().replace(/ł/g, 'l').normalize('NFD').replace(/[̀-ͯ]/g, ''); }
  // Ключ имени: слова без регистра, польских букв и знаков, в алфавитном порядке ("Nowak Adam" = "adam nowak").
  function key(s) { return norm(s).split(/[^a-z0-9]+/).filter(Boolean).sort().join(' '); }

  // Какие водители подходят к имени, вписанному текстом. Архивные не предлагаются.
  function candidates(text, drivers) {
    var k = key(text);
    if (!k) return [];
    return drivers.filter(function (d) { return !d.archived && key(d.name) === k; }).map(function (d) { return d.id; });
  }

  // Сопоставление для экрана "Связать водителей": только активные авто с водителем-текстом без связи.
  // pick заполняется, только если совпадение одно и этот водитель не нужен другому авто. Ничего не угадываем.
  function autoLink(vehicles, drivers) {
    var rows = vehicles.filter(function (v) { return !v.archived && !v.driverId && String(v.driverName || '').trim(); })
      .sort(function (a, b) { return (a.internalNo || 0) - (b.internalNo || 0); })
      .map(function (v) { var c = candidates(v.driverName, drivers); return { vehicleId: v.id, plate: v.plate, text: v.driverName, cands: c, pick: c.length === 1 ? c[0] : '', state: c.length === 1 ? 'ok' : 'need' }; });
    var taken = {};
    drivers.forEach(function (d) { if (d.vehicleId) taken[d.id] = 1; });
    var count = {};
    rows.forEach(function (r) { if (r.pick) count[r.pick] = (count[r.pick] || 0) + 1; });
    rows.forEach(function (r) { if (r.pick && (count[r.pick] > 1 || taken[r.pick])) { r.pick = ''; r.state = 'dup'; } });
    return rows;
  }

  // Водители, выбранные больше чем для одного авто.
  function dupPicks(picks) {
    var seen = {}, dup = {};
    Object.keys(picks).forEach(function (vid) { var p = picks[vid]; if (p && p !== '__clear') { if (seen[p]) dup[p] = 1; seen[p] = 1; } });
    return Object.keys(dup);
  }

  // Закрыть период датой date можно, только если она не раньше его начала (начало "с начала учёта" - любая дата).
  function canClose(from, date) { return !from || date >= from; }

  // История: текущие сверху, затем по дате начала (новые сверху); "с начала учёта" - самые старые.
  function sorted(list) {
    return list.slice().sort(function (a, b) {
      var ca = !a.to && !a.void ? 1 : 0, cb = !b.to && !b.void ? 1 : 0;
      if (ca !== cb) return cb - ca;
      var x = a.fromUnknown ? '' : a.from || '', y = b.fromUnknown ? '' : b.from || '';
      if (x !== y) return x < y ? 1 : -1;
      var p = a.to || '9999', q = b.to || '9999';
      return p < q ? 1 : p > q ? -1 : 0;
    });
  }

  // Дней между датами (для коротких периодов, меньше месяца).
  function days(from, to) {
    var a = from.split('-').map(Number), b = to.split('-').map(Number);
    return Math.round((Date.UTC(b[0], b[1] - 1, b[2]) - Date.UTC(a[0], a[1] - 1, a[2])) / 864e5);
  }

  g.TSL_ASSIGN = { key: key, candidates: candidates, autoLink: autoLink, dupPicks: dupPicks, canClose: canClose, sorted: sorted, days: days };
})(typeof window !== 'undefined' ? window : globalThis);
