// Протоколы выдачи и приёмки авто: чек-листы, итоги, проверки пробега, рейс между выдачей и приёмкой, фильтры архива.
// Чистые функции без доступа к странице (их проверяет tests/check.js).
(function (g) {
  // Порядок пунктов — как у Коли в списке. (v23: у «zlecenie naprawy» вместо поля текста - отдельный блок строк в конце протокола.) text: пункт с полем «что именно»; auto: отмечается сам, когда карточка авто обновлена из протокола.
  var ITEMS = {
    wydanie: [{ k: 'w_folder' }, { k: 'w_give' }, { k: 'w_state' }, { k: 'w_equip' }, { k: 'w_stock', text: 'w_stock_txt' }, { k: 'w_seris' }],
    odbior: [{ k: 'o_folder' }, { k: 'o_card' }, { k: 'o_photos' }, { k: 'o_repair' }, { k: 'o_take' }, { k: 'o_tacho' }, { k: 'o_seris' }, { k: 'o_status', auto: true }]
  };
  var STATES = ['done', 'na', 'problem'];
  var JUMP = 15000;   // больше этого за один раз - подозрительный скачок пробега

  function items(type) { return ITEMS[type] || []; }
  function base(type, k) { return items(type).filter(function (it) { return it.k === k; })[0]; }
  // Пункты из записи (свой список или настроенный): ключ + свой текст t; свойства (поле текста, авто) берём у встроенного пункта.
  function merge(type, list) {
    return list.map(function (x) { var b = base(type, x.k), r = { k: x.k }; if (x.t) r.t = x.t; if (b && b.text) r.text = b.text; if (b && b.auto) r.auto = true; return r; });
  }
  // Чек-лист конкретного протокола: сохранённый вместе с ним; у старых протоколов - исходный.
  function of(p) { return p.list && p.list.length ? merge(p.type, p.list) : items(p.type); }
  function st(p, k) { var x = p.items && p.items[k]; return x && STATES.indexOf(x.s) > -1 ? x.s : ''; }

  // Итог чек-листа: сколько сделано, не нужно, с проблемой, не отмечено.
  function summary(p) {
    var r = { done: 0, na: 0, problem: 0, open: 0, total: 0 };
    of(p).forEach(function (it) { var s = st(p, it.k); r.total++; if (s) r[s]++; else r.open++; });
    return r;
  }
  function unchecked(p) { return of(p).filter(function (it) { return !st(p, it.k); }).map(function (it) { return it.k; }); }
  function problems(p) { return of(p).filter(function (it) { return st(p, it.k) === 'problem'; }).map(function (it) { return { k: it.k, note: (p.items[it.k].note || '').trim() }; }); }

  // Пробег: целое число км; пусто или мусор -> null.
  function km(s) {
    var x = String(s == null ? '' : s).replace(/[\s .,]/g, '');
    return /^\d{1,7}$/.test(x) ? parseInt(x, 10) : null;
  }
  // Предупреждение по пробегу относительно последнего известного: 'less' (меньше - скорее опечатка) или 'jump' (подозрительно большой скачок).
  function kmWarn(now, last) {
    if (now == null || last == null) return '';
    if (now < last) return 'less';
    if (now - last > JUMP) return 'jump';
    return '';
  }

  // Водитель по умолчанию: при приёмке - тот, кому авто выдали (открытый рейс), иначе закреплённый; при выдаче - закреплённый.
  function defaultDriver(type, v) {
    if (!v) return '';
    if (type === 'odbior' && v.trip && v.trip.driverId) return v.trip.driverId;
    return v.driverId || '';
  }

  // Дата и время протокола: 'YYYY-MM-DDTHH:MM' (местное время).
  function isAt(s) { return /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(s || '') && !isNaN(new Date(s).getTime()); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function atOf(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + 'T' + pad(d.getHours()) + ':' + pad(d.getMinutes()); }
  function monthOf(at) { return String(at || '').slice(0, 7); }
  function dateOf(at) { return String(at || '').slice(0, 10); }
  function days(a, b) {
    var x = a.split('-').map(Number), y = b.split('-').map(Number);
    return Math.round((Date.UTC(y[0], y[1] - 1, y[2]) - Date.UTC(x[0], x[1] - 1, x[2])) / 864e5);
  }

  // Рейс между выдачей (открытый рейс авто) и приёмкой: дни и километры; чего не знаем - null.
  function trip(open, at, mileage) {
    if (!open || !isAt(open.at) || !isAt(at) || open.at > at) return null;
    var k = open.mileage != null && mileage != null && mileage >= open.mileage ? mileage - open.mileage : null;
    return { days: days(dateOf(open.at), dateOf(at)), km: k };
  }

  function norm(s) { return String(s || '').toLowerCase().replace(/ł/g, 'l').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, ''); }
  function plate(s) { return String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); }
  // Фильтр архива: текст ищется в номере авто и имени водителя; type - '' / 'wydanie' / 'odbior'; prob - только с проблемами.
  function filter(list, f) {
    var q = norm(f.q);
    return list.filter(function (p) {
      if (f.type && p.type !== f.type) return false;
      if (f.prob && !(p.problems > 0)) return false;
      if (q && norm(p.plate).indexOf(q) < 0 && norm(p.driverName).indexOf(q) < 0) return false;
      return true;
    }).sort(function (a, b) { return a.at < b.at ? 1 : a.at > b.at ? -1 : 0; });
  }
  // Последние завершённые (без черновиков), новые сверху.
  function latest(list, n) { return filter(list.filter(function (p) { return p.status === 'done'; }), {}).slice(0, n); }
  function drafts(list) { return filter(list.filter(function (p) { return p.status === 'draft'; }), {}); }

  // Кто был закреплён за авто в дату date (по истории закреплений, ошибочные записи не учитываются).
  function whoOn(assignments, date) {
    return assignments.filter(function (a) { return !a.void && (a.fromUnknown || !a.from || a.from <= date) && (!a.to || a.to >= date); })
      .sort(function (a, b) { return (b.from || '') < (a.from || '') ? -1 : 1; });
  }

  // Готовые периоды архива: этот месяц, прошлый месяц, этот год -> [с, по]. now - 'YYYY-MM-DD'.
  function presets(now) {
    var y = +now.slice(0, 4), m = +now.slice(5, 7);
    function month(y, m) { return [y + '-' + pad(m) + '-01', y + '-' + pad(m) + '-' + pad(new Date(y, m, 0).getDate())]; }
    return { month: month(y, m), prev: m === 1 ? month(y - 1, 12) : month(y, m - 1), year: [y + '-01-01', y + '-12-31'] };
  }
  // Обе даты заполнены, разумны и «с» не позже «по».
  function periodOk(a, z) {
    function d(s) { return isAt(s + 'T00:00') && s >= '2000-01-01' && s <= '2100-12-31'; }
    return d(a) && d(z) && a <= z;
  }

  g.TSL_PROTO = { ITEMS: ITEMS, items: items, merge: merge, of: of, st: st, summary: summary, unchecked: unchecked, problems: problems, km: km, kmWarn: kmWarn, JUMP: JUMP,
    defaultDriver: defaultDriver, isAt: isAt, atOf: atOf, monthOf: monthOf, dateOf: dateOf, days: days, trip: trip, plate: plate, filter: filter,
    latest: latest, drafts: drafts, whoOn: whoOn, presets: presets, periodOk: periodOk };
})(typeof window !== 'undefined' ? window : globalThis);
