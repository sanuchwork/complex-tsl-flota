// Дымовой тест: запускает app.js с поддельной страницей и проверяет список, карточки, поиск, карточку машины и работу с фото.
// Запуск: node tests/smoke.js   (с реальными данными: SMOKE_DATA=путь/к/fleet-import.json node tests/smoke.js)
const fs = require('fs'), vm = require('vm');
const V = (n, p, o) => Object.assign({ internalNo: n, plate: p, makeModel: 'Renault Master', driverName: 'Tomasz Drążkowski', location: 'W trasie', workStatus: '', notes: 'a <b>', urgentNote: '', bodyType: 'twinkab_winda', forwarder: 'Kais', onboardParts: '', plannedDeparture: '', noDeparture: false, adblue: 'ok', inspectionDue: '2099-01-01', tachoSeal: 'yes' }, o || {});
const base = { version: 1, vehicles: [V(1, 'GD1C206'), V(34, 'PK1361K', { driverName: '', location: 'Stezyca', workStatus: 'repair', urgentNote: 'ATA test', bodyType: 'kurnik', adblue: 'missing', inspectionDue: '2025-08-28', noDeparture: true, photoThumb: 'data:image/jpeg;base64,BBBB' })] };
const data = process.env.SMOKE_DATA ? JSON.parse(fs.readFileSync(process.env.SMOKE_DATA, 'utf8')) : base;
let bad = 0; const ok = (c, m) => { if (!c) { console.log('FAIL:', m); bad++; } };
const tick = async () => { for (let i = 0; i < 5; i++) await new Promise(r => setImmediate(r)); };
async function run(view, lang) {
  const els = {}, L = {}, ops = []; let commits = 0, snapCb;
  const El = id => els[id] || (els[id] = { id, innerHTML: '', textContent: '', value: '', hidden: false, className: '', title: '', style: {}, h: {},
    setAttribute() {}, getAttribute() { return null; }, hasAttribute() { return false; }, addEventListener(t, f) { this.h[t] = f; }, focus() {}, click() {}, insertAdjacentHTML() {}, closest() { return null; } });
  const docs = data.vehicles.map(v => ({ id: 'v' + v.internalNo, data: () => Object.assign({}, v) }));
  const batch = () => ({ update: (r, d) => ops.push(['update', r.col, r.id, d]), set: (r, d) => ops.push(['set', r.col, r.id, d]), delete: r => ops.push(['delete', r.col, r.id]), commit: () => { commits++; return Promise.resolve(); } });
  const win = { addEventListener: (t, f) => { L[t] = f; }, scrollTo() {}, confirm: () => true,
    TSL_FB: { db: {}, signOut() {}, fs: { collection: (d, ...p) => ({ path: p.join('/') }), doc: (a, col, id) => col === undefined ? { col: a.path, id: 'auto' } : { col, id },
      getDocs: () => Promise.resolve({ empty: false, docs: [{ data: () => ({ at: null, by: 'x', changes: { driverName: ['Old', 'Brand New'] } }) }] }), query: () => ({}), orderBy: () => ({}), limit: () => ({}), writeBatch: batch, serverTimestamp: () => 'TS', deleteField: () => 'DEL',
      getDoc: ref => Promise.resolve(ref && ref.col === 'photos' ? { exists: () => true, data: () => ({ dataUrl: 'data:image/jpeg;base64,FULL' }) } : { exists: () => false }), onSnapshot: (c, cb) => { snapCb = cb; cb({ docs }); return () => {}; } } } };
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
  // редактирование карточки
  ops.length = 0; commits = 0;
  ok(els.view.innerHTML.includes('id="ebtn"') && els.view.innerHTML.includes('id="hist"'), tag + 'кнопка «Редактировать» и история изменений');
  els.ebtn.h.click();
  ok(els.view.innerHTML.includes('id="esave"') && els.view.innerHTML.includes('id="e_plate"') && !els.view.innerHTML.includes('id="padd"'), tag + 'форма открыта, кнопки фото скрыты');
  const before = els.view.innerHTML; snapCb({ docs }); ok(els.view.innerHTML === before, tag + 'обновление базы не стирает форму');
  const type = (k, value, t0) => els.eform.h.input({ target: { getAttribute: () => k, value, type: t0 || 'text' } });
  els.esave.h.click(); ok(els.emsg.textContent.length > 0 && commits === 0, tag + 'без изменений запись не выполняется');
  type('plate', ' '); els.esave.h.click(); ok(els.emsg.textContent.length > 0 && commits === 0, tag + 'пустой номер отклонён');
  type('plate', data.vehicles[1].plate.toLowerCase()); els.esave.h.click(); ok(commits === 0, tag + 'дубликат номера отклонён');
  type('plate', first.plate); type('inspectionDue', '1999-01-01'); els.esave.h.click(); ok(commits === 0, tag + 'дата вне 2000–2100 отклонена');
  type('inspectionDue', first.inspectionDue); type('driverName', '  Brand   New  '); type('notes', 'line1\n  line2 ');
  els.esave.h.click(); await tick();
  const upd = ops.filter(o => o[0] === 'update' && o[1] === 'vehicles' && o[2] === 'v' + first.internalNo)[0];
  ok(upd && upd[3].driverName === 'Brand New' && upd[3].notes === 'line1\nline2' && !('plate' in upd[3]) && !('makeModel' in upd[3]) && !('inspectionDue' in upd[3]) && upd[3].updatedBy === 'x', tag + 'сохраняются только изменённые поля, текст очищен');
  ok(ops.some(o => o[0] === 'set' && /history$/.test(o[1]) && o[3].changes.driverName[1] === 'Brand New') && commits === 1, tag + 'история изменений записана одним пакетом');
  ok(els.view.innerHTML.includes('class="msg ok"') && els.view.innerHTML.includes('id="ebtn"'), tag + 'после сохранения: сообщение и обычный вид');
  els.hist.open = true; els.hist.h.toggle(); await tick();
  ok(els.histbox.innerHTML.includes('Brand New'), tag + 'история показывает изменения');
  // карточка с фото: заменить и удалить
  const withPh = data.vehicles.filter(v => v.photoThumb)[0];
  if (withPh) {
    ops.length = 0; commits = 0;
    ctx.location.hash = '#/fleet/v' + withPh.internalNo; L.hashchange(); await tick();
    ok(els.view.innerHTML.includes('id="vph"') && els.view.innerHTML.includes('id="pdel"'), tag + 'карточка с фото: есть «Заменить» и «Удалить»');
    els.pdel.h.click(); await tick();
    ok(ops.some(o => o[0] === 'update' && o[3].photoThumb === 'DEL') && ops.some(o => o[0] === 'delete' && o[1] === 'photos' && o[2] === 'v' + withPh.internalNo) && commits === 1, tag + 'удаление фото: поле очищено и документ фото удалён');
  }
  // добавление автомобиля
  const N = data.vehicles.length, type2 = (k, value) => els.eform.h.input({ target: { getAttribute: () => k, value, type: 'text' } });
  ops.length = 0; commits = 0;
  ctx.location.hash = '#/fleet'; L.hashchange();
  ok(els.view.innerHTML.includes('href="#/fleet/new"'), tag + 'кнопка «Добавить автомобиль»');
  ctx.location.hash = '#/fleet/new'; L.hashchange();
  const maxNo = Math.max(...data.vehicles.map(v => v.internalNo));
  ok(els.view.innerHTML.includes('id="e_internalNo"') && els.view.innerHTML.includes('value="' + (maxNo + 1) + '"') && els.view.innerHTML.includes('id="esave"'), tag + 'форма нового автомобиля, номер предложен автоматически');
  els.esave.h.click(); await tick(); ok(commits === 0 && els.emsg.textContent.length > 0, tag + 'без регистрационного номера добавить нельзя');
  type2('plate', data.vehicles[1].plate.toLowerCase()); els.esave.h.click(); await tick(); ok(commits === 0, tag + 'дубликат номера отклонён');
  type2('plate', ' ab 123 xy '); type2('bodyType', 'blaszak_winda'); els.esave.h.click(); await tick();
  const add = ops.filter(o => o[0] === 'set' && o[1] === 'vehicles')[0];
  ok(add && add[2] === 'v' + (maxNo + 1) && add[3].plate === 'AB123XY' && add[3].internalNo === maxNo + 1 && add[3].bodyType === 'blaszak_winda' && add[3].adblue === '' && add[3].createdBy === 'x' && commits === 1, tag + 'новая машина записана одним пакетом, обязателен только номер');
  ok(ops.some(o => o[0] === 'set' && /history$/.test(o[1]) && o[3].created === true), tag + 'создание записано в историю');
  const added = { id: 'v' + (maxNo + 1), data: () => Object.assign({}, add[3]) };
  ctx.location.hash = '#/fleet'; L.hashchange(); snapCb({ docs: docs.concat([added]) });
  els.fq.value = ''; els.fq.h.input();
  ok(els.fl.innerHTML.includes('AB123XY') && els.fl.innerHTML.includes('AdBlue'), tag + 'новая машина видна в списке (без AdBlue/тахо — аккуратно)');
  els.fq.value = 'ab123'; els.fq.h.input(); ok(els.fl.innerHTML.includes('AB123XY') && els.fcount.textContent.includes('1'), tag + 'новая машина находится поиском');
  els.fq.value = ''; els.fq.h.input();
  // снятие с учёта и возврат
  const tgt = data.vehicles[0], tid = 'v' + tgt.internalNo; ops.length = 0; commits = 0;
  snapCb({ docs }); ctx.location.hash = '#/fleet/' + tid; L.hashchange();
  ok(els.view.innerHTML.includes('id="earch"') && !els.view.innerHTML.includes('id="erestore"'), tag + 'кнопка «Снять с учёта»');
  els.earch.h.click();
  ok(els.view.innerHTML.includes('id="arok"') && els.view.innerHTML.includes('<b>' + tgt.plate + '</b>'), tag + 'панель подтверждения с номером машины');
  els.arok.h.click(); ok(commits === 0 && els.armsg.textContent.length > 0, tag + 'без причины снять с учёта нельзя');
  els.arpanel.h.change({ target: { getAttribute: () => 'reason', value: 'sold' } }); els.arpanel.h.input({ target: { getAttribute: () => 'note', value: ' продан  клиенту ' } });
  els.arok.h.click(); await tick();
  const ar = ops.filter(o => o[0] === 'update' && o[1] === 'vehicles' && o[2] === tid)[0];
  ok(ar && ar[3].archived === true && ar[3].archiveReason === 'sold' && ar[3].archiveNote === 'продан клиенту' && ar[3].archivedBy === 'x' && commits === 1, tag + 'машина помечена архивной (данные не удаляются)');
  ok(!ops.some(o => o[0] === 'delete') && ops.some(o => o[0] === 'set' && /history$/.test(o[1]) && o[3].changes.archived[1] === true), tag + 'ничего не удалено, действие записано в историю');
  const archDocs = docs.map(d => d.id === tid ? { id: tid, data: () => Object.assign({}, d.data(), { archived: true, archiveReason: 'sold', archiveNote: 'x' }) } : d);
  snapCb({ docs: archDocs });
  ok(els.view.innerHTML.includes('id="erestore"') && !els.view.innerHTML.includes('id="earch"'), tag + 'карточка архивной машины: «Вернуть», без «Снять с учёта»');
  ctx.location.hash = '#/fleet'; L.hashchange();
  ok(els.fcount.textContent.includes(String(N - 1)) && !els.fl.innerHTML.includes('>' + tgt.plate + '<') && els.view.innerHTML.includes('id="farch"'), tag + 'машина ушла из списка, появился «Архив (1)»');
  ctx.location.hash = ''; L.hashchange(); ok(els.view.innerHTML.includes('>' + (N - 1) + '<'), tag + 'счётчик на главной учитывает только действующие машины');
  ctx.location.hash = '#/fleet'; L.hashchange(); els.farch.h.click();
  ok(els.fl.innerHTML.includes(tgt.plate) && els.fcount.textContent.includes('1'), tag + 'в архиве видна снятая машина');
  ctx.location.hash = '#/fleet/' + tid; L.hashchange(); ops.length = 0; commits = 0; els.erestore.h.click(); await tick();
  ok(ops.some(o => o[0] === 'update' && o[2] === tid && o[3].archived === 'DEL' && o[3].archiveReason === 'DEL') && commits === 1, tag + 'возврат в автопарк снимает признаки архива');
}
(async () => {
  for (const v of ['list', 'cards']) for (const l of ['ru', 'pl', 'en']) await run(v, l);
  console.log(bad ? bad + ' проблем(а) в дымовом тесте' : 'ДЫМОВОЙ ТЕСТ: ВСЁ В ПОРЯДКЕ');
  process.exit(bad ? 1 : 0);
})();
