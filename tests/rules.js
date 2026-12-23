// Проверка прав: читает настоящий firestore.rules и прогоняет по нему все роли. Запуск из корня: node tests/rules.js
// Это проверка логики, а не самой базы: синтаксис окончательно проверяет консоль Firebase при публикации.
const fs = require('fs'); let bad = 0;
const ok = (c, m) => { if (!c) { console.log('FAIL:', m); bad++; } };
const src = fs.readFileSync('firestore.rules', 'utf8').replace(/\/\/.*$/gm, '').replace("'ВСТАВЬ_СВОЮ_ПОЧТУ'", "'szef@test.pl'");
ok(!/@(?!test\.pl)[a-z0-9-]+\.[a-z]/i.test(fs.readFileSync('firestore.rules', 'utf8').replace(/'[ab]@firma\.pl'/g, '')), 'в публичном файле правил не должно быть настоящих почт');
ok((src.match(/{/g) || []).length === (src.match(/}/g) || []).length, 'скобки в правилах');
const js = e => e.replace(/get\(\/databases\/\$\(database\)\/documents\/access\/\$\(([^)]+)\)\)/g, "get('access/' + $1)").replace(/([\w.]+(?:\(\))?) in (\[[^\]]*\])/g, '$2.includes($1)');
const fns = [...src.matchAll(/function (\w+)\(\)\s*{\s*return ([\s\S]*?);\s*}/g)].map(m => `function ${m[1]}() { return ${js(m[2])}; }`).join('\n');
const blocks = [...src.matchAll(/match (\/[^\s]+(?:\{[^}]*\})?[^\s]*)\s*{((?:\s*allow [^;]+;)+)\s*}/g)].map(m => {
  const vars = []; const re = new RegExp('^' + m[1].slice(1).replace(/\{(\w+)(=\*\*)?\}/g, (_, v, deep) => { vars.push(v); return deep ? '(.+)' : '([^/]+)'; }) + '$');
  return { re, vars, allow: [...m[2].matchAll(/allow ([\w, ]+): if ([^;]+);/g)].map(a => ({ ops: a[1].split(',').map(x => x.trim()), e: js(a[2]) })) };
});
ok(blocks.length === 13, 'разобраны все блоки правил: ' + blocks.length);
const ACCESS = { 'adm@test.pl': 'admin', 'ed@test.pl': 'editor', 'reg@test.pl': 'notes', 'kol@test.pl': 'view' };
const get = p => { const r = ACCESS[p.slice(7)]; return r ? { data: { role: r } } : null; };
const GROUP = { get: 'read', list: 'read', create: 'write', update: 'write', delete: 'write' };
function can(who, op, path, before, after) {
  const request = { auth: who ? { token: { email: who } } : null, resource: { data: after || {} } }, resource = before ? { data: before } : null;
  return blocks.some(b => { const m = b.re.exec(path); return m && b.allow.some(a => (a.ops.includes(op) || a.ops.includes(GROUP[op])) &&
    (() => { try { return new Function('request', 'resource', 'get', ...b.vars, fns + '\nreturn (' + a.e + ');')(request, resource, get, ...m.slice(1)) === true; } catch (e) { return false; } })()); });
}
const OWN = 'szef@test.pl', ADM = 'adm@test.pl', ED = 'ed@test.pl', REG = 'reg@test.pl', KOL = 'kol@test.pl', STR = 'obcy@test.pl', ALL = [OWN, ADM, ED, REG, KOL, STR, null];
const only = (list, op, path, b, a, m) => ALL.forEach(u => ok(can(u, op, path, b, a) === list.includes(u), m + ': ' + (u || 'без входа') + ' ' + op + ' ' + path));
const COL = ['vehicles', 'drivers', 'assignments', 'services', 'parts', 'suppliers', 'partGroups', 'meta', 'protocols', 'photos', 'board'];
COL.forEach(c => {
  only([OWN, ADM, ED, REG, KOL], 'get', c + '/x', {}, null, 'чтение'); only([OWN, ADM, ED, REG, KOL], 'list', c + '/x', {}, null, 'чтение списка');
  only([OWN, ADM, ED], 'create', c + '/x', null, { list: 'tasks' }, 'создание'); only([OWN, ADM, ED], 'update', c + '/x', { status: 'draft' }, { status: 'done' }, 'правка');
  only(c === 'photos' || c === 'board' ? [OWN, ADM, ED] : [], 'delete', c + '/x', { status: 'draft', list: 'tasks' }, null, 'удаление');
});
only([], 'delete', 'protocols/x', { status: 'done' }, null, 'протокол не удаляет никто');
only([], 'update', 'protocols/x', { status: 'done' }, { status: 'draft' }, 'завершённый протокол не возвращается в черновики');
only([OWN, ADM, ED], 'update', 'protocols/x', { status: 'done' }, { status: 'done', edited: true }, 'исправление завершённого');
['vehicles/v1', 'drivers/d1', 'services/s1', 'parts/p001', 'suppliers/x'].forEach(p => { const h = p + '/history/h1';
  only([OWN, ADM, ED, REG, KOL], 'list', h, {}, null, 'история'); only([OWN, ADM, ED], 'create', h, null, {}, 'история'); only([], 'update', h, {}, {}, 'история'); only([], 'delete', h, {}, null, 'история'); });
only([OWN, ADM, ED, REG], 'create', 'board/x', null, { list: 'notes', by: REG }, 'заметка Регины'); ok(!can(REG, 'create', 'board/x', null, { list: 'notes', by: OWN }), 'чужим именем писать нельзя');
only([OWN, ADM, ED, REG], 'delete', 'board/x', { list: 'notes', by: REG }, null, 'своя заметка'); only([OWN, ADM, ED], 'delete', 'board/x', { list: 'notes', by: OWN }, null, 'чужая заметка');
only([OWN, ADM], 'create', 'access/new@test.pl', null, { role: 'view' }, 'аккаунты'); only([], 'create', 'access/new@test.pl', null, { role: 'bog' }, 'неизвестная роль');
only([OWN, ADM], 'update', 'access/' + KOL, { role: 'view' }, { role: 'admin' }, 'сам себе права не поднимет'); only([OWN, ADM], 'delete', 'access/' + KOL, {}, null, 'аккаунты');
only([OWN, ADM, KOL], 'get', 'access/' + KOL, {}, null, 'своя роль видна'); only([OWN, ADM], 'list', 'access/zz', {}, null, 'список аккаунтов');
['read', 'create', 'update', 'delete'].forEach(op => only([], op, 'inne/x', {}, {}, 'неизвестная коллекция закрыта'));
console.log(bad ? bad + ' проблем(а) в правилах' : 'ПРАВИЛА: ВСЁ В ПОРЯДКЕ'); process.exit(bad ? 1 : 0);
