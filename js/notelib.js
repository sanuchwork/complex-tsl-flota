// Уведомления (колокольчик): сроки техосмотра и огнетушителей. Чистые функции без доступа к странице (их проверяет tests/check.js).
(function (g) {
  var RANK = { overdue: 0, red: 1, yellow: 2 };
  // Одно уведомление на срок. Ключ содержит дату и ступень: при переходе жёлтое -> красное -> просрочено уведомление снова «новое».
  function list(fleet, today) {
    var out = [], I = g.TSL_IMPORT;
    function add(v, kind, date) {
      var L = I.level(date, today);
      if (!(L in RANK)) return;
      out.push({ key: [v.id, kind, date, L].join('|'), v: v, kind: kind, date: date, days: I.days(date, today), level: L });
    }
    fleet.forEach(function (v) {
      if (v.archived) return;
      add(v, 'insp', v.inspectionDue);
      if (v.ext1Due && v.ext1Due === v.ext2Due) add(v, 'ext12', v.ext1Due);   // одинаковая дата - одно уведомление
      else { add(v, 'ext1', v.ext1Due); add(v, 'ext2', v.ext2Due); }
    });
    return out.sort(function (a, b) { return a.days - b.days || (a.v.internalNo || 0) - (b.v.internalNo || 0) || (a.kind < b.kind ? -1 : 1); });
  }
  function fresh(items, seen) { return items.filter(function (x) { return seen.indexOf(x.key) < 0; }); }
  // Самая срочная ступень: 'bad' (красное или просрочено), 'warn' (жёлтое) или ''.
  function worst(items) { return items.some(function (x) { return x.level !== 'yellow'; }) ? 'bad' : items.length ? 'warn' : ''; }
  g.TSL_NOTES = { list: list, fresh: fresh, worst: worst };
})(typeof window !== 'undefined' ? window : globalThis);
