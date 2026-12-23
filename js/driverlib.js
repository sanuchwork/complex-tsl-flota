// Водители: стаж, телефон, поиск, сортировка, проверка файла импорта. Чистые функции без доступа к странице (их проверяет tests/check.js).
(function (g) {
  // Гражданство: чтобы добавить страну, допиши её код сюда и название в js/i18n.js (ключ c_КОД).
  var CIT = ['PL', 'UA', 'BY'];
  // Статусы действующих водителей. Увольнение - это не статус, а архив с датой увольнения.
  var STATUS = ['active', 'flota', 'sick', 'leave'];
  var REASONS = ['fired', 'resigned', 'other'];

  function norm(s) { return String(s || '').toLowerCase().replace(/ł/g, 'l').normalize('NFD').replace(/[̀-ͯ]/g, ''); }
  function alnum(s) { return norm(s).replace(/[^a-z0-9]/g, ''); }
  function tidy(s) { return String(s || '').replace(/\s+/g, ' ').trim(); }
  function parts(iso) { return iso.split('-').map(Number); }
  function isDate(s) {
    if (typeof s !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
    var p = parts(s), d = new Date(p[0], p[1] - 1, p[2]);
    return d.getFullYear() === p[0] && d.getMonth() === p[1] - 1 && d.getDate() === p[2];
  }
  function iso(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }

  // Полных месяцев от даты приёма до даты "по" (сегодня или дата увольнения). Дней нет. Если месяц короче (31 янв -> 28 фев), последний день месяца засчитывается.
  function months(from, to) {
    if (!isDate(from)) return null;
    var a = parts(from), t = to && isDate(to) ? parts(to) : parts(iso(new Date()));
    var m = (t[0] - a[0]) * 12 + (t[1] - a[1]);
    var last = new Date(t[0], t[1], 0).getDate();
    if (t[2] < a[2] && !(t[2] === last && a[2] > last)) m--;
    return Math.max(0, m);
  }

  // Телефон: пробелы, дефисы и скобки убираются; обязателен "+" и 8-15 цифр.
  function cleanPhone(s) { return String(s || '').replace(/[\s\-().]/g, ''); }
  function phoneOk(s) { return /^\+[1-9]\d{7,14}$/.test(cleanPhone(s)); }
  function phoneShow(s) {
    var p = cleanPhone(s), m;
    if (!phoneOk(p)) return String(s || '');
    m = /^(\+48|\+375|\+380)(\d+)$/.exec(p);
    if (!m) return p;
    var d = m[2], cc = m[1];
    return cc + ' ' + (cc === '+48' ? d.replace(/(\d{3})(?=\d)/g, '$1 ') : d.replace(/^(\d{2})(\d{3})(\d{2})(\d+)$/, '$1 $2 $3 $4'));
  }

  function matches(d, st) {
    var f = st.f || {}, q = (st.q || '').trim();
    if (q) {
      var hay = norm(d.name), digits = String(d.phone || '').replace(/\D/g, '');
      var ok = norm(q).split(/\s+/).every(function (tok) { var n = tok.replace(/\D/g, ''); return hay.indexOf(tok) > -1 || (n.length > 2 && digits.indexOf(n) > -1); });
      if (!ok) return false;
    }
    if (f.cit && d.citizenship !== f.cit) return false;
    if (f.status && d.status !== f.status) return false;
    return true;
  }
  // sort: name (А-Я), sen_desc (стаж больше сверху), sen_asc (стаж меньше сверху). Водители без даты - в конце.
  function sorted(list, key) {
    function nm(a, b) { return norm(a.name).localeCompare(norm(b.name)) || String(a.name).localeCompare(String(b.name)); }
    return list.slice().sort(function (a, b) {
      if (key === 'sen_desc' || key === 'sen_asc') {
        var x = a.hireDate || '', y = b.hireDate || '';
        if (x !== y) {
          if (!x) return 1;
          if (!y) return -1;
          return key === 'sen_desc' ? (x < y ? -1 : 1) : (x < y ? 1 : -1);
        }
      }
      return nm(a, b);
    });
  }

  // Сводка и проверка файла drivers-import.json
  function summarize(ds) {
    var s = { 'всего': ds.length };
    function add(k, n) { s[k] = (s[k] || 0) + (n === undefined ? 1 : n); }
    ds.forEach(function (d) {
      var r = d.importRaw || {};
      add('гражданство: ' + d.citizenship); add('статус: ' + d.status);
      if (phoneOk(d.phone)) add('телефон: распознан');
      if (isDate(d.hireDate)) add('дата трудоустройства: распознана');
      if (r.B !== undefined && String(r.B).trim().charAt(0) !== '+' && phoneOk(d.phone)) add('телефон: «+» восстановлен');
      if (r.A !== undefined && tidy(r.A) !== String(r.A)) add('имя: убраны лишние пробелы');
      (d.fixes || []).forEach(function (k) { add('исправлено по указанию: ' + k); });
      if ((d.fixes || []).indexOf('name') > -1) add('имя: исправлено (написание)');
    });
    return s;
  }
  function validate(data) {
    var e = [], names = {}, ids = {};
    if (!data || data.version !== 1 || !Array.isArray(data.drivers) || !data.drivers.length) return ['формат файла'];
    data.drivers.forEach(function (d) {
      d = d || {};
      var id = String(d.name || d.id || '?');
      if (!/^d\d+$/.test(String(d.id))) e.push(id + ': код записи');
      else if (ids[d.id]) e.push(id + ': код ' + d.id + ' повторяется');
      ids[d.id] = 1;
      if (!tidy(d.name) || tidy(d.name) !== d.name) e.push(id + ': имя пустое или с лишними пробелами');
      var k = alnum(d.name);
      if (k && names[k]) e.push(id + ': имя повторяется'); names[k] = 1;
      if (!phoneOk(d.phone) || d.phone !== cleanPhone(d.phone)) e.push(id + ': телефон должен начинаться с + и содержать цифры без пробелов');
      if (!isDate(d.hireDate)) e.push(id + ': дата трудоустройства не распознана');
      if (CIT.indexOf(d.citizenship) < 0) e.push(id + ': гражданство ' + d.citizenship);
      if (STATUS.indexOf(d.status) < 0) e.push(id + ': статус ' + d.status);
    });
    return e;
  }
  g.TSL_DRIVERS = { CIT: CIT, STATUS: STATUS, REASONS: REASONS, norm: norm, alnum: alnum, tidy: tidy, isDate: isDate, iso: iso, months: months, cleanPhone: cleanPhone, phoneOk: phoneOk,
    phoneShow: phoneShow, matches: matches, sorted: sorted, summarize: summarize, validate: validate };
})(typeof window !== 'undefined' ? window : globalThis);
