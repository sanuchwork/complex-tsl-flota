// Дымовой тест: запускает app.js с поддельной страницей и проверяет список, карточки, поиск, карточку машины и работу с фото.
// Запуск: node tests/smoke.js   (с реальными данными: SMOKE_DATA=путь/к/fleet-import.json node tests/smoke.js)
const fs = require('fs'), vm = require('vm');
const V = (n, p, o) => Object.assign({ internalNo: n, plate: p, makeModel: 'Renault Master', driverName: 'Tomasz Drążkowski', location: 'W trasie', workStatus: '', notes: 'a <b>', urgentNote: '', bodyType: 'twinkab_winda', forwarder: 'Kais', onboardParts: '', plannedDeparture: '', noDeparture: false, adblue: 'ok', inspectionDue: '2099-01-01', tachoSeal: 'yes' }, o || {});
const base = { version: 1, vehicles: [V(1, 'GD1C206'), V(34, 'PK1361K', { driverName: '', location: 'Stezyca', workStatus: 'repair', urgentNote: 'ATA test', bodyType: 'kurnik', adblue: 'missing', inspectionDue: '2025-08-28', noDeparture: true, photoThumb: 'data:image/jpeg;base64,BBBB' })] };
const data = process.env.SMOKE_DATA ? JSON.parse(fs.readFileSync(process.env.SMOKE_DATA, 'utf8')) : base;
let bad = 0; const ok = (c, m) => { if (!c) { console.log('FAIL:', m); bad++; } };
const tick = async () => { for (let i = 0; i < 5; i++) await new Promise(r => setImmediate(r)); };
async function run(view, lang) {
  const els = {}, L = {}, ops = []; let commits = 0;
  const El = id => els[id] || (els[id] = { id, innerHTML: '', textContent: '', value: '', hidden: false, className: '', title: '', style: {}, h: {},
    setAttribute() {}, getAttribute() { return null; }, hasAttribute() { return false; }, addEventListener(t, f) { this.h[t] = f; }, focus() {}, click() {}, insertAdjacentHTML() {}, closest() { return null; } });
  const docs = data.vehicles.map(v => ({ id: 'v' + v.internalNo, data: () => Object.assign({}, v) }));
  const batch = () => ({ update: (r, d) => ops.push(['update', r.col, r.id, d]), set: (r, d) => ops.push(['set', r.col, r.id, d]), delete: r => ops.push(['delete', r.col, r.id]), commit: () => { commits++; return Promise.resolve(); } });
  const win = { addEventListener: (t, f) => { L[t] = f; }, scrollTo() {}, confirm: () => true,
    TSL_FB: { db: {}, signOut() {}, fs: { collection: () => ({}), doc: (d, col, id) => ({ col, id }), writeBatch: batch, serverTimestamp: () => 'TS', deleteField: () => 'DEL',
      getDoc: () => Promise.resolve({ exists: () => true, data: () => ({ dataUrl: 'data:image/jpeg;base64,FULL' }) }), onSnapshot: (c, cb) => { cb({ docs }); return () => {}; } } } };
  const ctx = { window: win, document: { getElementById: El, documentElement: {}, body: { classList: { toggle() {} } }, title: '', querySelectorAll: () => [], activeElement: null },
    localStorage: { getItem: k => k === 'tsl.view' ? view : k === 'tsl.lang' ? lang : null, setItem() {} }, navigator: { language: 'pl' },
    location: { hash: '', protocol: 'file:' }, setTimeout: () => 0, clearTimeout() {}, console, Promise };
  vm.createContext(ctx);
  ['js/config.js', 'js/i18n.js', 'js/importlib.js', 'js/fleetlib.js', 'js/photolib.js', 'js/app.js'].forEach(f => vm.runInContext(fs.readFileSync(f, 'utf8'), ctx, { filename: f }));
  const tag = view + '/' + lang + ': ';
  L['tsl-auth']({ detail: { user: { email: 'x' } } });
  ok(els.view.innerHTML.includes('class="hero"') && els.view.innerHTML.includes('>' + data.vehicles.length + '<'), tag + 'главная и счётчик');
  ctx.location.hash = '#/fleet'; L.hashchange();
  ok(!els.view.innerHTML.includes('#/import') && els.view.className === 'wide', tag + 'нет кнопки импорта, страница автопарка на всю ширину');
  const rows = (els.fl.innerHTML.match(new RegExp('class="' + (view === 'cards' ? 'card' : 'row') + '"', 'g')) || []).length;
  ok(rows === data.vehicles.length, tag + 'число строк ' + rows);
  if (view === 'cards' && data.vehicles.some(v => v.photoThumb)) ok(els.fl.innerHTML.includes('<img src="data:image/jpeg;base64,BBBB"') && els.fl.innerHTML.includes('class="ph"'), tag + 'фото в карточке и аккуратная заглушка у машин без фото');
  ok(els.fcount.textContent.includes(String(data.vehicles.length)), tag + 'счётчик найденных');
  els.fq.value = data.vehicles[1].plate.slice(0, 4).toLowerCase(); els.fq.h.input();
  ok(els.fl.innerHTML.includes(data.vehicles[1].plate), tag + 'поиск по номеру');
  els.fq.value = 'zzzzzz'; els.fq.h.input();
  ok(!els.fl.innerHTML.includes('class="row"') && !els.fl.innerHTML.includes('class="card"'), tag + 'поиск: ничего не найдено');
  // карточка машины без фото: загрузка
  const first = data.vehicles[0];
  ctx.location.hash = '#/fleet/v' + first.internalNo; L.hashchange();
  ok(els.view.innerHTML.includes(first.plate) && els.view.innerHTML.includes('class="kvs"') && els.view.innerHTML.includes('id="padd"') && !els.view.innerHTML.includes('id="pdel"'), tag + 'карточка без фото: есть «Добавить», нет «Удалить»');
  ok(!els.view.innerHTML.includes('a <b>'), tag + 'экранирование HTML в данных');
  ctx.window.TSL_PHOTO.compress = () => Promise.resolve({ full: 'data:image/jpeg;base64,FULL', thumb: 'data:image/jpeg;base64,THUMB' });
  els.pf.files = [{ type: 'image/jpeg' }]; els.pf.h.change(); await tick();
  const up = ops.filter(o => o[1] === 'vehicles' && o[3].photoThumb === 'data:image/jpeg;base64,THUMB' && o[2] === 'v' + first.internalNo).length;
  const full = ops.filter(o => o[0] === 'set' && o[1] === 'photos' && o[2] === 'v' + first.internalNo && o[3].dataUrl === 'data:image/jpeg;base64,FULL' && o[3].plate === first.plate).length;
  ok(up === 1 && full === 1 && commits === 1 && els.pmsg.textContent.length > 0, tag + 'загрузка фото: миниатюра в карточке машины, оригинал в photos, один пакет записи');
  ok(!ops.some(o => o[0] === 'set' && o[1] === 'vehicles'), tag + 'фото не перезаписывает остальные данные машины целиком');
  // карточка с фото: заменить и удалить
  const withPh = data.vehicles.filter(v => v.photoThumb)[0];
  if (withPh) {
    ops.length = 0; commits = 0;
    ctx.location.hash = '#/fleet/v' + withPh.internalNo; L.hashchange(); await tick();
    ok(els.view.innerHTML.includes('id="vph"') && els.view.innerHTML.includes('id="pdel"'), tag + 'карточка с фото: есть «Заменить» и «Удалить»');
    els.pdel.h.click(); await tick();
    ok(ops.some(o => o[0] === 'update' && o[3].photoThumb === 'DEL') && ops.some(o => o[0] === 'delete' && o[1] === 'photos' && o[2] === 'v' + withPh.internalNo) && commits === 1, tag + 'удаление фото: поле очищено и документ фото удалён');
  }
}
(async () => {
  for (const v of ['list', 'cards']) for (const l of ['ru', 'pl', 'en']) await run(v, l);
  console.log(bad ? bad + ' проблем(а) в дымовом тесте' : 'ДЫМОВОЙ ТЕСТ: ВСЁ В ПОРЯДКЕ');
  process.exit(bad ? 1 : 0);
})();
