// Проверка и сводка файла импорта автопарка. Чистые функции без доступа к странице (их проверяет tests/check.js).
(function (g) {
  var ENUM = {
    adblue: ['ok', 'missing'], tachoSeal: ['yes', 'no', 'na'], workStatus: ['', 'repair', 'service', 'ready'],
    bodyType: ['twinkab', 'twinkab_winda', 'kurnik', 'blaszak', 'blaszak_winda', 'ciezarowka']
  };
  var REQ = ['internalNo', 'plate', 'makeModel', 'driverName', 'location', 'workStatus', 'notes', 'urgentNote', 'bodyType', 'forwarder',
    'onboardParts', 'plannedDeparture', 'noDeparture', 'adblue', 'inspectionDue', 'tachoSeal'];
  function parts(iso) { return iso.split('-').map(Number); }
  function isDate(s) {
    if (typeof s !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
    var p = parts(s), d = new Date(p[0], p[1] - 1, p[2]);
    return d.getFullYear() === p[0] && d.getMonth() === p[1] - 1 && d.getDate() === p[2];
  }
  // Дней до даты (0 = сегодня, отрицательное = просрочено)
  function days(iso, today) {
    var p = parts(iso), n = today || new Date();
    return Math.round((new Date(p[0], p[1] - 1, p[2]) - new Date(n.getFullYear(), n.getMonth(), n.getDate())) / 86400000);
  }
  // Диапазоны техосмотра: просрочен < 0; красный 0-31; жёлтый 32-62; зелёный 63+
  function level(iso, today) {
    if (!iso) return 'none';
    var n = days(iso, today);
    return n < 0 ? 'overdue' : n <= 31 ? 'red' : n <= 62 ? 'yellow' : 'green';
  }
  var NAMES = { none: 'нет даты', overdue: 'просрочен', red: 'красный', yellow: 'жёлтый', green: 'зелёный' };
  function bucket(iso, today) { return NAMES[level(iso, today)]; }
  function summarize(vs, today) {
    var s = { 'всего': vs.length };
    function add(k) { s[k] = (s[k] || 0) + 1; }
    vs.forEach(function (v) {
      add('location: ' + v.location); add('workStatus: ' + (v.workStatus || '—')); add('adblue: ' + v.adblue);
      add('tachoSeal: ' + v.tachoSeal); add('bodyType: ' + v.bodyType);
      add('departure: ' + (v.noDeparture ? 'нет (ремонт)' : v.plannedDeparture ? 'дата' : '—'));
      if (v.driverName) add('с водителем');
      if (v.notes) add('с примечанием');
      if (v.onboardParts) add('с запчастями');
      if (v.urgentNote) add('срочное замечание');
      add('техосмотр: ' + bucket(v.inspectionDue, today));
    });
    return s;
  }
  function validate(d) {
    var e = [], plates = {}, nums = {};
    if (!d || d.version !== 1 || !Array.isArray(d.vehicles) || !d.vehicles.length) return ['формат файла'];
    d.vehicles.forEach(function (v) {
      v = v || {};
      var id = '№' + v.internalNo;
      REQ.forEach(function (k) { if (!(k in v)) e.push(id + ': нет поля ' + k); });
      if (!Number.isInteger(v.internalNo) || v.internalNo < 1) e.push(id + ': внутренний номер');
      if (v.internalNo === 13 || v.internalNo === 32) e.push(id + ': должен быть исключён');
      var p = String(v.plate || '').replace(/\s+/g, '').toUpperCase();
      if (!p) e.push(id + ': нет рег. номера');
      else if (plates[p]) e.push(id + ': рег. номер ' + p + ' повторяется');
      plates[p] = 1;
      if (nums[v.internalNo]) e.push(id + ': внутренний номер повторяется');
      nums[v.internalNo] = 1;
      Object.keys(ENUM).forEach(function (k) { if (ENUM[k].indexOf(v[k]) < 0) e.push(id + ': недопустимое значение ' + k + ' = ' + v[k]); });
      if (!isDate(v.inspectionDue)) e.push(id + ': дата техосмотра');
      if (v.plannedDeparture && !isDate(v.plannedDeparture)) e.push(id + ': дата выезда');
      if (v.noDeparture && v.plannedDeparture) e.push(id + ': указаны и дата выезда, и «нет выезда»');
    });
    return e;
  }
  g.TSL_IMPORT = { validate: validate, summarize: summarize, bucket: bucket, level: level, days: days };
})(typeof window !== 'undefined' ? window : globalThis);
