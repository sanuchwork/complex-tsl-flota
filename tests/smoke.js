// Дымовой тест: запускает app.js с поддельной страницей и проверяет, что список, карточки, поиск и карточка машины рисуются без ошибок.
// Запуск: node tests/smoke.js   (с реальными данными: SMOKE_DATA=путь/к/fleet-import.json node tests/smoke.js)
const fs = require('fs'), vm = require('vm');
const base = { version: 1, vehicles: [
  { internalNo: 1, plate: 'GD1C206', makeModel: 'Renault Master', driverName: 'Tomasz Drążkowski', location: 'W trasie', workStatus: '', notes: 'a <b>', urgentNote: '', bodyType: 'twinkab_winda', forwarder: 'Kais', onboardParts: '', plannedDeparture: '', noDeparture: false, adblue: 'ok', inspectionDue: '2099-01-01', tachoSeal: 'yes' },
  { internalNo: 34, plate: 'PK1361K', makeModel: 'Opel Movano', driverName: '', location: 'Stezyca', workStatus: 'repair', notes: 'po naprawie silnika', urgentNote: 'ATA test', bodyType: 'kurnik', forwarder: 'Patryk T', onboardParts: '', plannedDeparture: '', noDeparture: true, adblue: 'missing', inspectionDue: '2025-08-28', tachoSeal: 'na' }] };
const data = process.env.SMOKE_DATA ? JSON.parse(fs.readFileSync(process.env.SMOKE_DATA, 'utf8')) : base;
let bad = 0; const ok = (c, m) => { if (!c) { console.log('FAIL:', m); bad++; } };
function run(view, lang) {
  const els = {}, L = {};
  const El = id => els[id] || (els[id] = { id, innerHTML: '', textContent: '', value: '', hidden: false, className: '', title: '', style: {}, h: {},
    setAttribute() {}, getAttribute() { return null; }, hasAttribute() { return false; }, addEventListener(t, f) { this.h[t] = f; }, focus() {}, insertAdjacentHTML() {}, closest() { return null; } });
  const docs = data.vehicles.map(v => ({ id: 'v' + v.internalNo, data: () => Object.assign({}, v) }));
  const win = { addEventListener: (t, f) => { L[t] = f; }, scrollTo() {}, confirm: () => true,
    TSL_FB: { db: {}, signOut() {}, fs: { collection: () => ({}), doc: () => ({}), getDoc: () => Promise.resolve({ exists: () => false }), onSnapshot: (c, cb) => { cb({ docs }); return () => {}; } } } };
  const ctx = { window: win, document: { getElementById: El, documentElement: {}, body: { classList: { toggle() {} } }, title: '', querySelectorAll: () => [], activeElement: null },
    localStorage: { getItem: k => k === 'tsl.view' ? view : k === 'tsl.lang' ? lang : null, setItem() {} }, navigator: { language: 'pl' },
    location: { hash: '', protocol: 'file:' }, setTimeout: () => 0, clearTimeout() {}, console };
  vm.createContext(ctx);
  ['js/config.js', 'js/i18n.js', 'js/importlib.js', 'js/fleetlib.js', 'js/app.js'].forEach(f => vm.runInContext(fs.readFileSync(f, 'utf8'), ctx, { filename: f }));
  L['tsl-auth']({ detail: { user: { email: 'x' } } });
  ok(els.view.innerHTML.includes('class="hero"') && els.view.innerHTML.includes('>' + data.vehicles.length + '<'), view + '/' + lang + ': главная и счётчик');
  ctx.location.hash = '#/fleet'; L.hashchange();
  const rows = (els.fl.innerHTML.match(new RegExp('class="' + (view === 'cards' ? 'card' : 'row') + '"', 'g')) || []).length;
  ok(rows === data.vehicles.length, view + '/' + lang + ': число строк ' + rows);
  ok(els.fcount.textContent.includes(String(data.vehicles.length)), 'счётчик найденных');
  els.fq.value = data.vehicles[1].plate.slice(0, 4).toLowerCase(); els.fq.h.input();
  ok(els.fl.innerHTML.includes(data.vehicles[1].plate), 'поиск по номеру');
  els.fq.value = 'zzzzzz'; els.fq.h.input();
  ok(!els.fl.innerHTML.includes('class="row"') && !els.fl.innerHTML.includes('class="card"'), 'поиск: ничего не найдено');
  const first = data.vehicles[0];
  ctx.location.hash = '#/fleet/v' + first.internalNo; L.hashchange();
  ok(els.view.innerHTML.includes(first.plate) && els.view.innerHTML.includes('class="kvs"'), 'карточка машины');
  ok(!els.view.innerHTML.includes('<b>') || els.view.innerHTML.indexOf('a <b>') < 0, 'экранирование HTML в данных');
}
['list', 'cards'].forEach(v => ['ru', 'pl', 'en'].forEach(l => run(v, l)));
console.log(bad ? bad + ' проблем(а) в дымовом тесте' : 'ДЫМОВОЙ ТЕСТ: ВСЁ В ПОРЯДКЕ');
process.exit(bad ? 1 : 0);
