// Полная копия базы и сверка при восстановлении. Чистые функции без доступа к странице и базе (их проверяет tests/check.js).
// Файл: { app, kind: 'full', version: 1, at, by, photos, counts, docs: { 'vehicles/v1': {...}, 'vehicles/v1/history/abc': {...} } }
(function (g) {
  var COLS = ['vehicles', 'drivers', 'assignments', 'protocols', 'services', 'parts', 'suppliers', 'partGroups', 'board', 'meta'];   // без access: права доступа из файла не восстанавливаются
  var ALL = COLS.concat(['photos', 'history']);
  var ID = /^[^\/\s]{1,200}$/;

  // Дата из базы хранится с пометкой, чтобы после восстановления остаться датой, а не текстом.
  function enc(x) {
    if (x && typeof x.toDate === 'function') return { $ts: [x.seconds, x.nanoseconds || 0] };
    if (Array.isArray(x)) return x.map(enc);
    if (x && typeof x === 'object') { var o = {}; Object.keys(x).forEach(function (k) { if (x[k] !== undefined) o[k] = enc(x[k]); }); return o; }
    return x;
  }
  function dec(x, mk) {
    if (Array.isArray(x)) return x.map(function (y) { return dec(y, mk); });
    if (x && typeof x === 'object') {
      if (Array.isArray(x.$ts) && Object.keys(x).length === 1) return mk(x.$ts[0], x.$ts[1]);
      var o = {}; Object.keys(x).forEach(function (k) { o[k] = dec(x[k], mk); }); return o;
    }
    return x;
  }
  // Одинаковые записи дают одинаковую строку, даже если поля идут в другом порядке.
  function canon(x) {
    if (Array.isArray(x)) return '[' + x.map(canon).join(',') + ']';
    if (x && typeof x === 'object') return '{' + Object.keys(x).sort().map(function (k) { return JSON.stringify(k) + ':' + canon(x[k]); }).join(',') + '}';
    return JSON.stringify(x === undefined ? null : x);
  }
  // Раздел по пути документа; чужой или испорченный путь -> ''.
  function kind(path) {
    var p = String(path).split('/');
    if (!p.every(function (s) { return ID.test(s) && s !== '.' && s !== '..'; })) return '';
    if (p.length === 2) return p[0] === 'photos' || COLS.indexOf(p[0]) > -1 ? p[0] : '';
    return p.length === 4 && p[2] === 'history' && COLS.indexOf(p[0]) > -1 ? 'history' : '';
  }
  function counts(docs) { var c = {}; ALL.forEach(function (k) { c[k] = 0; }); Object.keys(docs).forEach(function (p) { c[kind(p)]++; }); return c; }
  function make(app, by, at, photos, docs) { return { app: app, kind: 'full', version: 1, at: at, by: by, photos: !!photos, counts: counts(docs), docs: docs }; }

  // Проверка файла: '' - хороший, иначе ключ сообщения.
  function check(f) {
    if (!f || typeof f !== 'object') return 'rs_bad';
    if (f.kind === 'protocols') return 'rs_only_proto';
    if (f.kind !== 'full' || !f.docs || typeof f.docs !== 'object' || Array.isArray(f.docs)) return 'rs_bad';
    if (f.version !== 1) return 'rs_version';
    var ps = Object.keys(f.docs);
    if (!ps.length || ps.some(function (p) { var d = f.docs[p]; return !kind(p) || !d || typeof d !== 'object' || Array.isArray(d); })) return 'rs_bad';
    var c = counts(f.docs);   // файл обрезан или правлен руками - количества не сойдутся
    if (!f.counts || ALL.some(function (k) { return (f.counts[k] || 0) !== c[k]; })) return 'rs_damaged';
    return '';
  }

  // Что в файле есть, а в базе нет (missing) и что отличается (changed). Записи, которых нет в файле, не трогаем никогда.
  // История - только добавление. Завершённый протокол черновиком из старой копии не заменяем.
  function diff(file, now) {
    var r = { missing: [], changed: [], same: 0, extra: 0, by: {} };
    ALL.forEach(function (k) { r.by[k] = { file: 0, missing: 0, changed: 0 }; });
    Object.keys(file).forEach(function (p) {
      var k = kind(p), b = r.by[k], a = file[p], c = now[p];
      b.file++;
      if (!c) { r.missing.push(p); b.missing++; return; }
      if (k === 'history' || canon(a) === canon(c) || (k === 'protocols' && c.status === 'done' && a.status !== 'done')) { r.same++; return; }
      r.changed.push(p); b.changed++;
    });
    Object.keys(now).forEach(function (p) { if (!file[p]) r.extra++; });
    return r;
  }
  // Firestore принимает до 500 записей и до 10 МБ за раз. Берём с запасом.
  function batches(paths, docs, maxN, maxB) {
    var out = [], cur = [], size = 0;
    paths.forEach(function (p) {
      var s = JSON.stringify(docs[p]).length * 2 + 200;
      if (String(p).indexOf('photos/') === 0) s = JSON.stringify(docs[p]).length + 200;
      if (cur.length && (cur.length >= maxN || size + s > maxB)) { out.push(cur); cur = []; size = 0; }
      cur.push(p); size += s;
    });
    if (cur.length) out.push(cur);
    return out;
  }

  g.TSL_BACKUP = { COLS: COLS, ALL: ALL, enc: enc, dec: dec, canon: canon, kind: kind, counts: counts, make: make, check: check, diff: diff, batches: batches };
})(typeof window !== 'undefined' ? window : globalThis);
