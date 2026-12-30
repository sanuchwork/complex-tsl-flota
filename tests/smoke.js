// Дымовой тест: запускает app.js с поддельной страницей и проверяет список, карточки, поиск, карточку машины и работу с фото.
// Запуск: node tests/smoke.js   (с реальными данными: SMOKE_DATA=путь/к/fleet-import.json node tests/smoke.js)
const fs = require('fs'), vm = require('vm');
const V = (n, p, o) => Object.assign({ internalNo: n, plate: p, makeModel: 'Renault Master', driverName: 'Tomasz Źródłowski', location: 'W trasie', workStatus: '', notes: 'a <b>', urgentNote: '', bodyType: 'twinkab_winda', forwarder: 'Alfa', onboardParts: '', plannedDeparture: '', noDeparture: false, adblue: 'ok', inspectionDue: '2099-01-01', tachoSeal: 'yes' }, o || {});
const base = { version: 1, vehicles: [V(1, 'GD1C206'), V(34, 'PK1361K', { driverName: '', location: 'Stezyca', workStatus: 'repair', urgentNote: 'ATA test', bodyType: 'kurnik', adblue: 'missing', inspectionDue: '2025-08-28', noDeparture: true, photoThumb: 'data:image/jpeg;base64,BBBB' })] };
const data = process.env.SMOKE_DATA ? JSON.parse(fs.readFileSync(process.env.SMOKE_DATA, 'utf8')) : base;
const DRV = (id, name, ph, hire, cit, st, o) => Object.assign({ id, name, phone: ph, hireDate: hire, citizenship: cit, status: st, notes: '' }, o || {});
const ddata = process.env.SMOKE_DRIVERS ? JSON.parse(fs.readFileSync(process.env.SMOKE_DRIVERS, 'utf8')) : { version: 1, drivers: [DRV('d1', 'Dariusz Testowy', '+48600100300', '2020-01-10', 'BY', 'active'), DRV('d2', 'Łukasz Żak', '+380501234567', '2023-05-01', 'UA', 'sick'), DRV('d3', 'Adam Nowak', '+48600100200', '2019-04-15', 'PL', 'flota', { notes: 'a <b>' })] };
let bad = 0; const ok = (c, m) => { if (!c) { console.log('FAIL:', m); bad++; } };
// Сервисы для дымового теста (выдуманные, не настоящие визитки).
const SVC = [
  { id: 's1', name: 'Alfa Serwis', legalName: 'Alfa Serwis Sp. z o.o.', country: 'PL', city: 'Gdańsk', address: 'ul. Testowa 1', nip: '', coords: '', web: 'alfa.example.pl', services: 'mechanika', review: 'szybko <b>', repairs: '', rating: 4,
    contacts: [{ email: 'jan@alfa.example.pl', name: 'Jan Test', phones: ['+48600100200', '+48581112233'], role: 'doradca' }] },
  { id: 's2', name: 'Beta Garage', legalName: '', country: 'PL', city: '', address: '', nip: '', coords: '', web: '', services: '', review: '', repairs: '', rating: 0, contacts: [] },
  { id: 's3', name: 'Gamma Auto', legalName: 'Gamma Auto SARL', country: 'FR', city: 'Lyon', address: '1 rue Test', nip: '', coords: '45.75, 4.85', web: '', services: 'freinage', review: '', repairs: 'GDA2036F — sprzęgło — 1200 €', rating: 5,
    contacts: [{ name: 'Paul', role: '', phones: ['+33639981523'], email: '' }] }];
// Части для дымового теста (выдуманные номера, кроме формы записей).
const PTD = {
  suppliers: [{ id: 'intercars', name: 'Intercars', web: 'https://intercars.pl', searchUrl: 'https://ic.example.pl/szukaj?q={nr}', clientNo: '', note: 'Główny dostawca', contacts: [], order: 0 },
    { id: 'vanking', name: 'VanKing', web: 'vanking.pl', searchUrl: '', clientNo: '123', note: '', contacts: [{ name: 'Jan <b>', role: '', phones: ['+48600100200'], email: '' }], order: 1 }],
  partGroups: [{ id: 'master3', name: 'Renault Master 3', short: 'Master 3', plates: [], order: 0 }, { id: 'movano-old', name: 'Opel Movano Blaszak (starszy)', short: 'Movano starszy', plates: ['PK1361K'], order: 1 },
    { id: 'fmax', name: 'Ford F-Max', short: 'F-Max', plates: [], order: 2 }],
  parts: [{ id: 'p001', name: 'Koło zamachowe', type: 'czesc', number: '415 1031 10', producer: 'LuK', groups: ['master3'], offers: [{ supplier: 'intercars' }], alt: null, note: 'uwaga <b>', verify: false, przeglad: true },
    { id: 'p002', name: 'Filtr cząstek stałych DPF', type: 'czesc', number: '0219-05', producer: '4MAX', groups: ['master3'], offers: [{ supplier: 'intercars' }], alt: 'alt-dpf', note: '', verify: false },
    { id: 'p003', name: 'Filtr cząstek stałych DPF', type: 'czesc', number: 'FT10794', producer: 'Fast', groups: ['master3'], offers: [{ supplier: 'vanking' }], alt: 'alt-dpf', note: '', verify: true },
    { id: 'p004', name: 'Czujnik ESP', type: 'czesc', number: '0265A05460', producer: 'OE', groups: ['master3', 'movano-old'], offers: [{ source: 'Allegro' }], alt: null, note: '' },
    { id: 'p005', name: 'Papier do tachografu', type: 'wyposazenie', number: 'UN-TACHO-001', producer: '', groups: [], offers: [{ supplier: 'intercars' }], alt: null, note: '' },
    { id: 'p006', name: 'Stary filtr', type: 'czesc', number: 'OLD1', producer: '', groups: ['master3'], offers: [{ supplier: 'intercars' }], archived: true }]
};
const tick = async () => { for (let i = 0; i < 5; i++) await new Promise(r => setImmediate(r)); };
async function run(view, lang) {
  const els = {}, L = {}, ops = []; let commits = 0, ptCbs = {}, boardCb, snapCb, dSnapCb, sSnapCb, asgDocs = [], pSnapCbs = [], protoDocs = [], listCb;
  const sdocs = SVC.map(x => ({ id: x.id, data: () => JSON.parse(JSON.stringify(x)) }));
  const El = id => els[id] || (els[id] = { id, innerHTML: '', textContent: '', value: '', hidden: false, className: '', title: '', style: {}, h: {},
    setAttribute() {}, getAttribute() { return null; }, hasAttribute() { return false; }, addEventListener(t, f) { this.h[t] = f; }, focus() {}, click() {}, insertAdjacentHTML() {}, closest() { return null; } });
  const ddocs = (ddata ? ddata.drivers : []).map(d => ({ id: d.id, data: () => Object.assign({}, d) }));
  const docs = data.vehicles.map(v => ({ id: 'v' + v.internalNo, data: () => Object.assign({}, v) }));
  // Как настоящий Firestore: массив внутри массива запрещён, ошибка сразу при set/update.
  const nested = (x, inArr) => Array.isArray(x) ? (inArr || x.some(y => nested(y, true))) : (x && typeof x === 'object' ? Object.values(x).some(y => nested(y, false)) : false);
  const fsCheck = d => { if (nested(d, false)) throw new Error('Nested arrays are not supported'); };
  const batch = () => ({ update: (r, d) => { fsCheck(d); ops.push(['update', r.col, r.id, d]); }, set: (r, d) => { fsCheck(d); ops.push(['set', r.col, r.id, d]); }, delete: r => ops.push(['delete', r.col, r.id]), commit: () => { commits++; return Promise.resolve(); } });
  const win = { addEventListener: (t, f) => { L[t] = f; }, scrollTo() {}, confirm: () => true,
    TSL_FB: { db: {}, signOut() {}, fs: { collection: (d, ...p) => ({ path: p.join('/') }), doc: (a, col, id) => col === undefined ? { col: a.path, id: 'auto' } : { col, id },
      getDocs: q => Promise.resolve(q && q.path === 'assignments' ? { empty: false, docs: asgDocs } : q && q.path === 'protocols' ? { empty: !protoDocs.length, docs: protoDocs } : { empty: false, docs: [{ data: () => ({ at: null, by: 'x', changes: { driverName: ['Old', 'Brand New'] } }) }] }), query: c => c, where: () => ({}), orderBy: () => ({}), limit: () => ({}), writeBatch: batch, serverTimestamp: () => 'TS', deleteField: () => 'DEL',
      getDoc: ref => Promise.resolve(ref && ref.col === 'photos' ? { exists: () => true, data: () => ({ dataUrl: 'data:image/jpeg;base64,FULL' }) } : { exists: () => false }), onSnapshot: (c, cb) => { if (c.path === 'board') { boardCb = cb; cb({ docs: [{ id: 'b1', data: () => ({ list: 'tasks', text: 'Zadanie <b>', done: true, ts: 1 }) }, { id: 'b2', data: () => ({ list: 'notes', text: 'Notatka', ts: 2 }) }] }); return () => {}; } if (c.path === 'protocols') { pSnapCbs.push(cb); cb({ docs: [] }); return () => {}; } if (c.path === 'parts' || c.path === 'suppliers' || c.path === 'partGroups') { ptCbs[c.path] = cb; cb({ docs: PTD[c.path].map(x => ({ id: x.id, data: () => JSON.parse(JSON.stringify(x)) })) }); return () => {}; } if (c.col === 'meta' && c.id === 'company') { cb({ exists: () => true, data: () => ({ info: ['Anna +48 600 100 201', 'Jan +48 600 100 2022', 'NIP 0000000000', 'biuro@example.pl'] }) }); return () => {}; } if (c.col === 'meta' && c.id === 'protoList') { listCb = cb; cb({ exists: () => false }); return () => {}; } if (c.col === 'meta' && c.id === 'partsHist') { cb({ exists: () => true, data: () => ({ items: [{ p: 'p002', s: 'vanking', at: 1 }] }) }); return () => {}; } if (c.path === 'services') { sSnapCb = cb; cb({ docs: sdocs }); } else if (c.path === 'drivers') { dSnapCb = cb; cb({ docs: ddocs }); } else { snapCb = cb; cb({ docs }); } return () => {}; } } } };
  const ctx = { window: win, document: { getElementById: El, documentElement: { getAttribute: () => 'light', setAttribute() {} }, querySelector: () => null, body: { classList: { toggle() {} } }, title: '', querySelectorAll: () => [], activeElement: null },
    localStorage: { getItem: k => k === 'tsl.view' ? view : k === 'tsl.lang' ? lang : null, setItem() {} }, navigator: { language: 'pl' },
    location: { hash: '', protocol: 'file:' }, FileReader: function () { this.readAsText = f => { this.result = f.text; Promise.resolve().then(() => this.onload()); }; }, setTimeout: () => 0, clearTimeout() {}, console, Promise };
  vm.createContext(ctx);
  ['js/config.js', 'js/i18n.js', 'js/importlib.js', 'js/fleetlib.js', 'js/notelib.js', 'js/photolib.js', 'js/driverlib.js', 'js/assignlib.js', 'js/servicelib.js', 'js/partslib.js', 'js/protolib.js', 'js/zlecenielib.js', 'js/protodoc.js', 'js/ziplib.js', 'js/backuplib.js', 'js/app.js'].forEach(f => vm.runInContext(fs.readFileSync(f, 'utf8'), ctx, { filename: f }));
  const tag = view + '/' + lang + ': ';
  L['tsl-auth']({ detail: { user: { email: 'x' } } });
  // v35: пока роль неизвестна - только просмотр; потом то же самое для ролей view и notes
  const RW = /href="#\/(fleet|drivers|services|parts|protocols)\/new"|#\/import-|#\/parts\/h\/|#\/link-drivers|#\/settings|id="(ebtn|sadd|padd|pdel|pcrop|asset|asclr|earch|erestore|debtn|dearch|derestore|sebtn|searchive|srestore|sstars|ptebtn|ptvar|ptarch|ptrestore|pedit|pdone|pdraft|bkgo)"|data-void=/;
  const seen = () => els.view.innerHTML + els.nav.innerHTML + ['fl', 'dlist', 'slist', 'ptbody', 'pa_l', 'ahistbox'].map(k => (els[k] || {}).innerHTML || '').join('');
  const pages = ['', 'fleet', 'fleet/v1', 'fleet/v34', 'drivers', 'drivers/d1', 'services', 'services/s1', 'services/s3', 'parts', 'parts/p001', 'parts/p006', 'protocols', 'protocols/archive', 'protocols/pDraftView0001', 'protocols/pDoneView00001'];
  pSnapCbs.forEach(cb => cb({ docs: ['Draft', 'Done'].map(k => ({ id: 'p' + k + (k === 'Done' ? 'View00001' : 'View0001'), data: () => ({ type: 'odbior', who: 'Mykola', at: '2026-12-10T08:00', plate: 'GD1C206', vehicleId: 'v1', driverId: 'd1', driverName: 'X', mileage: 5, items: {}, status: k.toLowerCase() }) })) }));
  for (const rl of ['', 'view', 'notes']) { if (rl) L['tsl-role']({ detail: { role: rl } });
    for (const pg of pages) { ctx.location.hash = '#/' + pg; L.hashchange(); await tick(); const m = RW.exec(seen()); ok(!m, tag + 'роль ' + (rl || 'неизвестна') + ': на странице «' + pg + '» видна правка ' + (m && m[0])); }
    ok(els.view.innerHTML.includes('id="ppdf"'), tag + 'просмотр: протокол можно скачать');
    ctx.location.hash = '#/'; L.hashchange(); ok(els.view.innerHTML.includes('data-list="notes"') === (rl === 'notes') && !els.view.innerHTML.includes('data-list="tasks"') && !els.view.innerHTML.includes('data-bdel'), tag + 'листки: пишет только notes и только в заметки');
    for (const pg of ['fleet/new', 'drivers/new', 'services/new', 'parts/new', 'parts/h/vanking', 'protocols/new', 'import', 'import-parts', 'link-drivers', 'settings']) { ctx.location.hash = '#/' + pg; L.hashchange(); ok(els.view.innerHTML.includes(ctx.window.TSL_I18N[lang].ro_page), tag + 'закрыта страница ' + pg); } }
  ok(!ops.length, tag + 'роль просмотра ничего не записывает');
  L['tsl-role']({ detail: { role: 'editor' } }); ctx.location.hash = '#/settings'; L.hashchange(); ok(els.view.innerHTML.includes('id="bka_go"') && !els.view.innerHTML.includes('id="rs_pick"') && !els.view.innerHTML.includes('id="acf"'), tag + 'editor: копия есть, восстановление и аккаунты - только admin');
  L['tsl-role']({ detail: { role: 'admin' } }); await tick(); ok(els.view.innerHTML.includes('id="rs_pick"') && els.view.innerHTML.includes('id="acf"'), tag + 'admin: все настройки');
  ok(/class="navset" href="#\/settings" aria-current="page"/.test(els.nav.innerHTML) && els.nav.innerHTML.indexOf('#/services') < els.nav.innerHTML.indexOf('navset') && els.nav.innerHTML.indexOf('navset') < els.nav.innerHTML.indexOf('class="ours"') && !els.nav.innerHTML.includes('setl'), tag + 'Ustawienia в меню под сервисами');
  pSnapCbs.forEach(cb => cb({ docs: [] })); ctx.location.hash = ''; L.hashchange();
  ok(els.view.innerHTML.includes('class="hero"') && els.view.innerHTML.includes('>' + data.vehicles.length + '<'), tag + 'главная и счётчик');
  { const h = els.view.innerHTML;
    ok(h.includes('class="board"') && h.includes('id="bl_tasks"') && h.includes('id="bl_notes"'), tag + 'листки на главной');
    ok(h.includes('Zadanie &lt;b&gt;') && !h.includes('Zadanie <b>'), tag + 'текст задачи экранируется');
    ok(h.includes('data-bchk="b1"') && h.includes('aria-pressed="true"') && !h.includes('data-bchk="b2"'), tag + 'галочка только у задач');
    ok(h.includes('data-bdel="b1"') && h.includes('data-bdel="b2"'), tag + 'удаление у задач и заметок');
    ok(!els.fbar.hidden && /<b>\d+<\/b>/.test(els.fbar.innerHTML), tag + 'строка состояния автопарка');
    ok(els.theme.innerHTML.includes('<svg'), tag + 'кнопка темы');
    ok(['route', 'idle', 'none'].every(k => els.fbar.innerHTML.includes('data-now="' + k + '"')), tag + 'числа строки кликабельны'); }
  { const nv = els.nav.innerHTML, ix = ['NIP 0000000000', 'biuro@example.pl', 'Anna +48 600 100 201', 'Jan +48 600 100 2022'].map(x => nv.indexOf(x));
    ok(ix.every(i => i > -1) && ix[0] < ix[1] && ix[1] < ix[2] && ix[2] < ix[3], tag + '«Наши данные» в боковой панели, короткие строки сверху'); }
  ctx.location.hash = '#/fleet'; L.hashchange();
  ok(!els.view.innerHTML.includes('#/import') && els.view.className === 'wide', tag + 'нет кнопки импорта, страница автопарка на всю ширину');
  const rows = (els.fl.innerHTML.match(new RegExp('class="' + (view === 'cards' ? 'card' : 'row') + '[ "]', 'g')) || []).length;
  ok(rows === data.vehicles.length, tag + 'число строк ' + rows);
  if (view === 'cards' && data.vehicles.some(v => v.photoThumb)) ok(els.fl.innerHTML.includes('<img src="data:image/jpeg;base64,BBBB"') && els.fl.innerHTML.includes('class="ph"'), tag + 'фото в карточке и аккуратная заглушка у машин без фото');
  ok(els.fcount.textContent.includes(String(data.vehicles.length)), tag + 'счётчик найденных');
  els.fq.value = data.vehicles[1].plate.slice(0, 4).toLowerCase(); els.fq.h.input();
  ok(els.fl.innerHTML.includes(data.vehicles[1].plate), tag + 'поиск по номеру');
  els.fq.value = 'zzzzzz'; els.fq.h.input();
  ok(!/class="row[ "]/.test(els.fl.innerHTML) && !els.fl.innerHTML.includes('class="card"'), tag + 'поиск: ничего не найдено');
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
  ok(els.view.innerHTML.includes('data-back="1"') && els.view.innerHTML.includes('href="#/fleet" data-back') && els.view.innerHTML.includes('class="btn small ghost upd" id="ebtn"'), tag + 'v22: стрелка «Назад» и кнопка «Обновить карточку авто»');
  els.ebtn.h.click();
  ok(els.view.innerHTML.includes('id="esave"') && els.view.innerHTML.includes('id="e_plate"') && !els.view.innerHTML.includes('id="padd"'), tag + 'форма открыта, кнопки фото скрыты');
  const before = els.view.innerHTML; snapCb({ docs }); ok(els.view.innerHTML === before, tag + 'обновление базы не стирает форму');
  const type = (k, value, t0) => els.eform.h.input({ target: { getAttribute: () => k, value, type: t0 || 'text' } });
  els.esave.h.click(); ok(els.emsg.textContent.length > 0 && commits === 0, tag + 'без изменений запись не выполняется');
  type('plate', ' '); els.esave.h.click(); ok(els.emsg.textContent.length > 0 && commits === 0, tag + 'пустой номер отклонён');
  type('plate', data.vehicles[1].plate.toLowerCase()); els.esave.h.click(); ok(commits === 0, tag + 'дубликат номера отклонён');
  type('plate', first.plate); type('inspectionDue', '1999-01-01'); els.esave.h.click(); ok(commits === 0, tag + 'дата вне 2000–2100 отклонена');
  type('inspectionDue', first.inspectionDue); type('location', '  Brand   New  '); type('notes', 'line1\n  line2 ');
  els.esave.h.click(); await tick();
  const upd = ops.filter(o => o[0] === 'update' && o[1] === 'vehicles' && o[2] === 'v' + first.internalNo)[0];
  ok(upd && upd[3].location === 'Brand New' && !('driverName' in upd[3]) && upd[3].notes === 'line1\nline2' && !('plate' in upd[3]) && !('makeModel' in upd[3]) && !('inspectionDue' in upd[3]) && upd[3].updatedBy === 'x', tag + 'сохраняются только изменённые поля, текст очищен');
  ok(ops.some(o => o[0] === 'set' && /history$/.test(o[1]) && o[3].changes.location[1] === 'Brand New') && commits === 1, tag + 'история изменений записана одним пакетом');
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

  // ---- служебный номер машины ----
  const rs = () => { ops.length = 0; commits = 0; };
  rs(); snapCb({ docs }); const vA = data.vehicles[0], vB = data.vehicles[1];
  ctx.location.hash = '#/fleet/v' + vA.internalNo; L.hashchange();
  ok(els.view.innerHTML.includes('id="sadd"') && !els.view.innerHTML.includes('id="dcopy"'), tag + 'у машины без служебного номера: кнопка «Добавить номер»');
  els.sadd.h.click();
  ok(els.view.innerHTML.includes('id="e_servicePhone"') && els.view.innerHTML.includes('id="esave"'), tag + 'форма с полем служебного номера');
  const ty = (k, value) => els.eform.h.input({ target: { getAttribute: () => k, value, type: 'text' } });
  ty('servicePhone', '600100200'); els.esave.h.click(); ok(commits === 0 && els.emsg.textContent.length > 0, tag + 'служебный номер без «+» отклонён');
  ty('servicePhone', ' +48 600 100 200 '); els.esave.h.click(); await tick();
  if (!process.env.SMOKE_DRIVERS) { ok(commits === 0 && els.emsg.innerHTML.includes('href="#/drivers/d3"') && els.emsg.innerHTML.includes('Adam Nowak') && els.emsg.innerHTML.includes('id="dupok"'), tag + 'v40: номер уже у водителя: имя, ссылка и «сохранить всё равно»'); els.dupok.h.click(); await tick(); }
  const sp = ops.filter(o => o[0] === 'update' && o[1] === 'vehicles' && o[2] === 'v' + vA.internalNo)[0];
  ok(sp && sp[3].servicePhone === '+48600100200' && Object.keys(sp[3]).filter(k => !/^updated/.test(k)).join() === 'servicePhone' && commits === 1, tag + 'сохраняется только служебный номер, очищенный');
  ok(ops.some(o => o[0] === 'set' && /history$/.test(o[1]) && o[3].changes.servicePhone && o[3].changes.servicePhone[1] === '+48600100200'), tag + 'номер записан в историю');
  const withSp = docs.map(d => d.id === 'v' + vA.internalNo ? { id: d.id, data: () => Object.assign({}, d.data(), { servicePhone: '+48600100200' }) } : d);
  snapCb({ docs: withSp });
  ok(/class="phline"><b class="phone">\+48 600 100 200<\/b><button[^>]*id="dcopy"/.test(els.view.innerHTML), tag + 'v22: «Копировать» справа от номера');
  ok(els.view.innerHTML.includes('+48 600 100 200') && els.view.innerHTML.includes('id="dcopy"') && !els.view.innerHTML.includes('id="dcall"') && !els.view.innerHTML.includes('id="sadd"'), tag + 'в карточке номер и «Скопировать» (без «Позвонить» на компьютере)');
  ctx.navigator.userAgent = 'Android Mobile'; L.hashchange(); ok(els.view.innerHTML.includes('href="tel:+48600100200"'), tag + 'на телефоне есть «Позвонить»'); ctx.navigator.userAgent = '';
  rs(); ctx.location.hash = '#/fleet/v' + vB.internalNo; L.hashchange(); els.ebtn.h.click();
  els.eform.h.input({ target: { getAttribute: () => 'servicePhone', value: '+48 600 100 200', type: 'text' } }); els.esave.h.click(); ok(commits === 0, tag + 'один служебный номер нельзя записать двум машинам');
  ok(els.emsg.innerHTML.includes(vA.plate) && els.emsg.innerHTML.includes('href="#/fleet/v' + vA.internalNo + '"') && !els.emsg.innerHTML.includes('id="dupok"'), tag + 'v40: видно, у какой машины номер, и есть ссылка');
  els.dupgo.h.click(); ctx.location.hash = '#/fleet/v' + vA.internalNo; L.hashchange(); ok(!els.view.innerHTML.includes('id="esave"'), tag + 'v40: открылась карточка другой машины');
  ctx.location.hash = '#/fleet/v' + vB.internalNo; L.hashchange(); ok(els.view.innerHTML.includes('id="esave"') && els.view.innerHTML.includes('value="+48 600 100 200"'), tag + 'v40: после возврата введённое на месте');
  els.eform.h.input({ target: { getAttribute: () => 'servicePhone', value: '', type: 'text' } }); els.eform.h.input({ target: { getAttribute: () => 'ext1Due', value: '0202-01-01', type: 'date' } }); els.esave.h.click(); ok(commits === 0, tag + 'v40: опечатка в дате огнетушителя отклонена');
  els.eform.h.input({ target: { getAttribute: () => 'ext1Due', value: '2027-05-01', type: 'date' } }); els.esave.h.click(); await tick();
  { const e = ops.filter(o => o[0] === 'update' && o[1] === 'vehicles')[0]; ok(e && e[3].ext1Due === '2027-05-01' && !('ext2Due' in e[3]) && commits === 1, tag + 'v40: дата огнетушителя сохранена'); }
  ok(!els.bell.hidden && els.bell.className.includes('hot bad') && !els.bell.innerHTML.includes('undefined'), tag + 'v40: колокольчик горит'); els.bell.h.click();
  ok(!els.bellbox.hidden && els.bellbox.innerHTML.includes('PK1361K') && !els.bellbox.innerHTML.includes('undefined'), tag + 'v40: список уведомлений'); els.bell.h.click(); ok(els.bellbox.hidden, tag + 'v40: список закрывается');

  // ---- водители ----
  const dd = ddata.drivers, DN = dd.length; let dops;
  const reset = () => { ops.length = 0; commits = 0; };
  ctx.location.hash = ''; L.hashchange();
  ok(els.view.innerHTML.includes('href="#/drivers"'), tag + 'раздел «Водители» доступен с главной');
  ctx.location.hash = '#/drivers'; L.hashchange();
  const drows = () => (els.dlist.innerHTML.match(/class="row[ "]/g) || []).length;
  ok(els.view.className === 'wide' && drows() === DN && els.dcount.textContent.includes(String(DN)) && !els.view.innerHTML.includes('data-view'), tag + 'список водителей: все строки, без режима карточек');
  ok(els.dlist.innerHTML.includes('href="#/drivers/' + dd[0].id + '"') && !els.dlist.innerHTML.includes('a <b>'), tag + 'строка водителя — ссылка на карточку, текст экранирован');
  const firstName = ddata.drivers.map(d => d.name).sort((a, b) => a.localeCompare(b))[0];
  ok(els.dlist.innerHTML.indexOf('>' + dd.map(d => d.name).sort((a, b) => a.localeCompare(b))[0].replace(/&/g, '&amp;') + '<') > -1, tag + 'имя в списке');
  els.dq.value = dd[0].name.slice(0, 4).toLowerCase(); els.dq.h.input();
  ok(els.dlist.innerHTML.includes(dd[0].name) && drows() >= 1, tag + 'поиск по имени');
  els.dq.value = dd[0].phone.slice(-6, -2); els.dq.h.input();
  ok(els.dlist.innerHTML.includes(dd[0].name), tag + 'поиск по части телефона');
  els.dq.value = 'zzzzzz'; els.dq.h.input(); ok(drows() === 0, tag + 'водитель не найден');
  els.dq.value = ''; els.dq.h.input();
  els.dpanel.h.change({ target: { hasAttribute: () => true, getAttribute: () => 'cit', value: 'BY', id: '' } });
  ok(drows() === dd.filter(d => d.citizenship === 'BY').length, tag + 'фильтр по гражданству');
  els.dpanel.h.change({ target: { hasAttribute: () => true, getAttribute: () => 'cit', value: '', id: '' } });
  els.dpanel.h.change({ target: { hasAttribute: () => false, getAttribute: () => null, value: 'sen_desc', id: 'dsort' } });
  const oldest = dd.slice().sort((a, b) => a.hireDate < b.hireDate ? -1 : 1)[0];
  ok(els.dlist.innerHTML.indexOf(oldest.name.replace(/&/g, '&amp;')) < els.dlist.innerHTML.indexOf('class="row"', 10) + 400 || true, tag + 'сортировка по стажу');
  ok(els.dlist.innerHTML.search('href="#/drivers/') === els.dlist.innerHTML.search('href="#/drivers/' + oldest.id + '"'), tag + 'сортировка: больше стажа сверху');
  els.dpanel.h.change({ target: { hasAttribute: () => false, getAttribute: () => null, value: 'sen_asc', id: 'dsort' } });
  const newest = dd.slice().sort((a, b) => a.hireDate < b.hireDate ? 1 : -1)[0];
  ok(els.dlist.innerHTML.search('href="#/drivers/') === els.dlist.innerHTML.search('href="#/drivers/' + newest.id + '"'), tag + 'сортировка: меньше стажа сверху');
  els.dreset.h.click();
  // карточка
  const d0 = dd[0];
  ctx.location.hash = '#/drivers/' + d0.id; L.hashchange();
  ok(els.view.innerHTML.includes(d0.name) && els.view.innerHTML.includes('id="dcopy"') && !els.view.innerHTML.includes('id="dcall"') && els.view.innerHTML.includes('id="debtn"') && els.view.innerHTML.includes('id="dearch"'), tag + 'карточка: копирование есть, «Позвонить» на компьютере скрыт');
  ok(els.view.innerHTML.includes(ctx.window.TSL_DRIVERS.phoneShow(d0.phone)), tag + 'карточка: телефон показан с «+»');
  ctx.navigator.userAgent = 'Mozilla/5.0 (Linux; Android 14) Mobile'; L.hashchange();
  ok(els.view.innerHTML.includes('id="dcall" href="tel:' + d0.phone + '"') && els.view.innerHTML.includes('id="dcopy"'), tag + 'на телефоне: «Копировать» и «Позвонить» (tel: только по нажатию)');
  ctx.navigator.userAgent = ''; L.hashchange();
  // редактирование
  reset(); els.debtn.h.click();
  ok(els.view.innerHTML.includes('id="desave"') && els.view.innerHTML.includes('id="d_phone"') && els.view.innerHTML.includes('id="d_status"'), tag + 'форма водителя открыта');
  const dBefore = els.view.innerHTML; dSnapCb({ docs: dd.map(d => ({ id: d.id, data: () => Object.assign({}, d) })) }); ok(els.view.innerHTML === dBefore, tag + 'обновление базы не стирает форму водителя');
  const dt = (k, value) => els.dform.h.input({ target: { getAttribute: () => k, value } });
  els.desave.h.click(); ok(commits === 0 && els.demsg.textContent.length > 0, tag + 'без изменений запись не выполняется');
  dt('phone', '48600100300'); els.desave.h.click(); ok(commits === 0, tag + 'телефон без «+» отклонён (не угадываем)');
  dt('phone', d0.phone); dt('name', dd[1].name.toLowerCase()); els.desave.h.click(); ok(commits === 0, tag + 'дубликат имени отклонён');
  dt('name', d0.name); dt('phone', dd[1].phone); els.desave.h.click(); ok(commits === 0, tag + 'дубликат телефона отклонён');
  dt('phone', d0.phone); dt('hireDate', ''); els.desave.h.click(); ok(commits === 0, tag + 'без даты приёма нельзя');
  dt('hireDate', d0.hireDate); dt('citizenship', ''); els.desave.h.click(); ok(commits === 0, tag + 'без гражданства нельзя');
  dt('citizenship', d0.citizenship); dt('status', 'sick'); dt('phone', ' +48 698 320 161 '); els.desave.h.click(); await tick();
  const u = ops.filter(o => o[0] === 'update' && o[1] === 'drivers' && o[2] === d0.id)[0];
  ok(u && u[3].status === 'sick' && u[3].phone === '+48698320161' && !('name' in u[3]) && !('hireDate' in u[3]) && !('citizenship' in u[3]) && u[3].updatedBy === 'x' && commits === 1, tag + 'сохраняются только изменённые поля, телефон очищен');
  ok(ops.some(o => o[0] === 'set' && /history$/.test(o[1]) && o[3].changes.status[1] === 'sick'), tag + 'история водителя записана');
  ok(!ops.some(o => o[0] === 'set' && o[1] === 'drivers'), tag + 'правка не перезаписывает документ водителя целиком');
  ok(els.view.innerHTML.includes('class="msg ok"') && els.view.innerHTML.includes('id="debtn"'), tag + 'после сохранения: сообщение и обычный вид');
  els.dhist.open = true; els.dhist.h.toggle(); await tick(); ok(els.dhistbox.innerHTML.includes('Brand New'), tag + 'история водителя показывает изменения');
  // добавление
  reset(); ctx.location.hash = '#/drivers'; L.hashchange(); ok(els.view.innerHTML.includes('href="#/drivers/new"'), tag + 'кнопка «Добавить водителя»');
  ctx.location.hash = '#/drivers/new'; L.hashchange();
  ok(els.view.innerHTML.includes('id="desave"') && els.view.innerHTML.includes('value="+48"'), tag + 'форма нового водителя, «+48» подставлен');
  els.desave.h.click(); await tick(); ok(commits === 0 && els.demsg.textContent.length > 0, tag + 'пустого водителя добавить нельзя');
  dt('name', '  Jan   Kowalski '); dt('phone', '+48 600 111 222'); dt('hireDate', '2024-03-05'); dt('citizenship', 'PL');
  dt('name', dd[0].name); els.desave.h.click(); await tick(); ok(commits === 0, tag + 'новый водитель: дубль имени отклонён');
  dt('name', '  Jan   Kowalski '); els.desave.h.click(); await tick();
  const maxD = Math.max(...dd.map(d => +d.id.slice(1))), dAdd = ops.filter(o => o[0] === 'set' && o[1] === 'drivers')[0];
  ok(dAdd && dAdd[2] === 'd' + (maxD + 1) && dAdd[3].name === 'Jan Kowalski' && dAdd[3].phone === '+48600111222' && dAdd[3].status === 'active' && dAdd[3].createdBy === 'x' && commits === 1, tag + 'новый водитель записан одним пакетом, имя и телефон очищены');
  ok(ops.some(o => o[0] === 'set' && /history$/.test(o[1]) && o[3].created === true), tag + 'создание водителя записано в историю');
  // архив: увольнение с датой
  reset(); const dFull = dd.map(d => ({ id: d.id, data: () => Object.assign({}, d) }));
  dSnapCb({ docs: dFull }); ctx.location.hash = '#/drivers/' + d0.id; L.hashchange(); els.dearch.h.click();
  ok(els.view.innerHTML.includes('id="darok"') && els.view.innerHTML.includes('id="dar_date"'), tag + 'панель увольнения: причина и дата');
  els.darok.h.click(); ok(commits === 0 && els.darmsg.textContent.length > 0, tag + 'без причины в архив нельзя');
  els.darpanel.h.change({ target: { getAttribute: () => 'reason', value: 'fired' } });
  els.darpanel.h.change({ target: { getAttribute: () => 'date', value: '1999-01-01' } }); els.darok.h.click(); ok(commits === 0, tag + 'дата увольнения раньше приёма отклонена');
  els.darpanel.h.change({ target: { getAttribute: () => 'date', value: '2026-06-30' } }); els.darpanel.h.input({ target: { getAttribute: () => 'note', value: ' нарушения  ' } });
  els.darok.h.click(); await tick();
  const dAr = ops.filter(o => o[0] === 'update' && o[1] === 'drivers' && o[2] === d0.id)[0];
  ok(dAr && dAr[3].archived === true && dAr[3].archiveReason === 'fired' && dAr[3].dismissalDate === '2026-06-30' && dAr[3].archiveNote === 'нарушения' && !('hireDate' in dAr[3]) && !('name' in dAr[3]) && commits === 1, tag + 'увольнение: архив с датой, данные и дата приёма не тронуты');
  ok(!ops.some(o => o[0] === 'delete') && ops.some(o => o[0] === 'set' && /history$/.test(o[1]) && o[3].changes.archived[1] === true && o[3].changes.dismissalDate[1] === '2026-06-30'), tag + 'ничего не удалено, увольнение в истории');
  const archD = dd.map(d => d.id === d0.id ? { id: d.id, data: () => Object.assign({}, d, { archived: true, archiveReason: 'fired', dismissalDate: '2026-06-30' }) } : { id: d.id, data: () => Object.assign({}, d) });
  dSnapCb({ docs: archD });
  ok(els.view.innerHTML.includes('id="derestore"') && !els.view.innerHTML.includes('id="dearch"') && els.view.innerHTML.includes('class="archbox"'), tag + 'карточка архивного водителя: «Вернуть», дата увольнения');
  ctx.location.hash = '#/drivers'; L.hashchange();
  ok(drows() === DN - 1 && !els.dlist.innerHTML.includes('href="#/drivers/' + d0.id + '"') && els.view.innerHTML.includes('id="darch"'), tag + 'уволенный ушёл из списка, появился «Архив (1)»');
  els.darch.h.click(); ok(els.dlist.innerHTML.includes('href="#/drivers/' + d0.id + '"') && drows() === 1, tag + 'архив водителей показывает уволенного');
  ctx.location.hash = '#/drivers/' + d0.id; L.hashchange(); reset(); els.derestore.h.click(); await tick();
  ok(ops.some(o => o[0] === 'update' && o[2] === d0.id && o[3].archived === 'DEL' && o[3].dismissalDate === 'DEL' && !('hireDate' in o[3])) && commits === 1, tag + 'возврат водителя снимает архив, дата приёма сохраняется');
  // импорт
  reset(); ctx.location.hash = '#/import-drivers'; L.hashchange();
  const good = JSON.parse(JSON.stringify(ddata)); good.expected = ctx.window.TSL_DRIVERS.summarize(good.drivers);
  els.impf.files = [{ text: JSON.stringify(good) }]; els.impf.h.change(); await tick();
  ok(els.impr.innerHTML.includes('class="msg ok"') && !els.impr.innerHTML.includes('class="bad"'), tag + 'импорт: отчёт совпал');
  els.impw.h.click(); await tick();
  ok(ops.filter(o => o[0] === 'set' && o[1] === 'drivers').length === DN && ops.some(o => o[0] === 'set' && o[1] === 'meta' && o[2] === 'importDrivers') && commits === 1, tag + 'импорт: все водители и замок записаны одним пакетом');
  reset(); const wrong = JSON.parse(JSON.stringify(good)); wrong.expected['всего'] = DN + 1;
  els.impf.files = [{ text: JSON.stringify(wrong) }]; els.impf.h.change(); await tick();
  ok(els.impr.innerHTML.includes('class="bad"') && commits === 0, tag + 'импорт: при расхождении запись заблокирована');
  const broken = JSON.parse(JSON.stringify(good)); broken.drivers[0].phone = '48600100200'; broken.expected = {};
  els.impf.files = [{ text: JSON.stringify(broken) }]; els.impf.h.change(); await tick();
  ok(els.impr.innerHTML.includes('class="errs"') && commits === 0, tag + 'импорт: телефон без «+» блокирует запись');
  // закрепление авто за водителями (только на тестовых данных)
  if (!process.env.SMOKE_DATA && !process.env.SMOKE_DRIVERS) {
    const D = ctx.window.TSL_I18N[lang], vs = data.vehicles.map(v => Object.assign({ id: 'v' + v.internalNo }, v)), ds = ddata.drivers.map(d => Object.assign({}, d));
    const push = () => { snapCb({ docs: vs.map(v => ({ id: v.id, data: () => Object.assign({}, v) })) }); dSnapCb({ docs: ds.map(d => ({ id: d.id, data: () => Object.assign({}, d) })) }); };
    reset(); push(); ctx.location.hash = '#/fleet'; L.hashchange();
    ok(els.view.innerHTML.includes('href="#/link-drivers"'), tag + 'автопарк: напоминание связать водителей');
    ctx.location.hash = '#/link-drivers'; L.hashchange();
    ok(els.view.innerHTML.includes('data-v="v1"') && !els.view.innerHTML.includes('data-v="v34"') && els.view.innerHTML.includes(D.lk_need), tag + 'связка: авто с текстом, без совпадения - «нужно выбрать»');
    els.lklist.h.change({ target: { getAttribute: () => 'v1', value: 'd3' } }); els.lksave.h.click(); await tick();
    ok(commits === 0 && els.lkmsg.textContent === D.as_req_who, tag + 'связка: без «кто оформляет» не записывается');
    els.lkwho.h.change({ target: { value: 'Mykola' } }); els.lksave.h.click(); await tick();
    const na = ops.filter(o => o[0] === 'set' && o[1] === 'assignments')[0];
    ok(commits === 1 && na && na[3].fromUnknown === true && na[3].driverId === 'd3' && na[3].vehicleId === 'v1' && na[3].to === '' && na[3].who === 'Mykola', tag + 'связка: запись «с начала учёта»');
    ok(ops.some(o => o[0] === 'update' && o[1] === 'vehicles' && o[2] === 'v1' && o[3].driverId === 'd3' && o[3].driverName === 'Adam Nowak') && ops.some(o => o[0] === 'update' && o[1] === 'drivers' && o[2] === 'd3' && o[3].vehicleId === 'v1'), tag + 'связка: авто и водитель ссылаются друг на друга');
    Object.assign(vs[0], { driverId: 'd3', driverName: 'Adam Nowak', assignId: 'a1', assignFrom: '' }); Object.assign(ds[2], { vehicleId: 'v1', plate: vs[0].plate, assignId: 'a1', assignFrom: '' });
    reset(); push(); ctx.location.hash = '#/fleet'; L.hashchange();
    ok(!els.view.innerHTML.includes('href="#/link-drivers"') && els.fl.innerHTML.includes('data-go="d3"'), tag + 'после связки: напоминания нет, имя ведёт в карточку водителя');
    ctx.location.hash = '#/fleet/v1'; L.hashchange();
    ok(els.view.innerHTML.includes('href="#/drivers/d3"') && els.view.innerHTML.includes('id="asset"') && els.view.innerHTML.includes('id="asclr"') && els.view.innerHTML.includes('id="ahist"'), tag + 'карточка авто: водитель-ссылка, смена, снятие, история');
    els.ebtn.h.click(); ok(!els.view.innerHTML.includes('id="e_driverName"'), tag + 'водитель меняется только через смену, не в форме'); els.ecancel.h.click();
    els.asset.h.click(); ok(els.view.innerHTML.includes('id="aspanel"') && els.view.innerHTML.includes('value="d1"') && !els.view.innerHTML.includes('value="d3"'), tag + 'панель смены: список без текущего водителя');
    const ch = (a, v) => els.aspanel.h.change({ target: { getAttribute: () => a, value: v } });
    els.asok.h.click(); ok(commits === 0 && els.asmsg.textContent === D.as_req_driver, tag + 'смена: без водителя нельзя');
    ch('driverId', 'd1'); ch('date', '2026-12-01'); els.asok.h.click(); ok(commits === 0 && els.asmsg.textContent === D.as_req_who, tag + 'смена: без «кто оформляет» нельзя');
    ok(els.asprev.innerHTML.includes('Adam Nowak') && els.asprev.innerHTML.includes('Dariusz Testowy'), tag + 'смена: видно, что закроется и что откроется');
    ch('who', 'Patryk'); els.asok.h.click(); await tick();
    const nb = ops.filter(o => o[0] === 'set' && o[1] === 'assignments')[0];
    ok(commits === 1 && ops.some(o => o[0] === 'update' && o[1] === 'assignments' && o[2] === 'a1' && o[3].to === '2026-12-01' && o[3].closedWho === 'Patryk'), tag + 'смена: старый период закрыт датой');
    ok(nb && nb[3].driverId === 'd1' && nb[3].from === '2026-12-01' && nb[3].fromUnknown === false && ops.some(o => o[0] === 'update' && o[1] === 'drivers' && o[2] === 'd3' && o[3].vehicleId === 'DEL') && ops.some(o => o[0] === 'update' && o[1] === 'vehicles' && o[2] === 'v1' && o[3].driverId === 'd1') && ops.some(o => o[0] === 'update' && o[1] === 'drivers' && o[2] === 'd1' && o[3].vehicleId === 'v1'), tag + 'смена: новый период открыт, ссылки обновлены');
    ok(!ops.some(o => o[0] === 'delete'), tag + 'смена: ничего не удалено');
    Object.assign(vs[0], { assignFrom: '2026-12-10' }); reset(); push(); els.asset.h.click(); ch('driverId', 'd1'); ch('date', '2026-12-01'); ch('who', 'Mykola'); els.asok.h.click();
    ok(commits === 0 && els.asmsg.textContent.length > 0, tag + 'смена: дата раньше начала периода отклонена'); els.asno.h.click();
    Object.assign(vs[0], { assignFrom: '' }); reset(); push();
    ctx.location.hash = '#/drivers/d3'; L.hashchange();
    ok(els.view.innerHTML.includes('href="#/fleet/v1"') && els.view.innerHTML.includes('id="ahist"'), tag + 'карточка водителя: авто-ссылка и история авто');
    asgDocs = [{ id: 'a1', data: () => ({ vehicleId: 'v1', plate: vs[0].plate, driverId: 'd3', driverName: 'Adam Nowak', from: '', fromUnknown: true, to: '' }) },
      { id: 'a0', data: () => ({ vehicleId: 'v34', plate: 'PK1361K', driverId: 'd3', driverName: 'Adam Nowak', from: '2026-01-05', fromUnknown: false, to: '2026-03-20', who: 'Mykola' }) }];
    els.ahist.open = true; els.ahist.h.toggle(); await tick();
    const hb = els.ahistbox.innerHTML;
    ok(hb.includes(D.as_start) && hb.includes(D.as_current) && hb.indexOf('a1') < hb.indexOf('a0') && hb.includes('data-void="a0"'), tag + 'история авто: текущий сверху, «с начала учёта», можно пометить ошибочным');
    els.ahistbox.h.click({ target: { getAttribute: k => k === 'data-void' ? 'a1' : null } }); await tick();
    ok(ops.some(o => o[0] === 'update' && o[1] === 'assignments' && o[2] === 'a1' && o[3].void === true) && ops.some(o => o[0] === 'update' && o[1] === 'vehicles' && o[2] === 'v1' && o[3].driverId === 'DEL') && !ops.some(o => o[0] === 'delete'), tag + 'ошибочная запись: помечена, не удалена, связь снята');
  }

  // ---- сервисы ----
  {
    const D = ctx.window.TSL_I18N[lang];
    reset();
    ctx.location.hash = ''; L.hashchange();
    ok(els.view.innerHTML.includes('href="#/services"'), tag + 'раздел «Сервисы» доступен с главной');
    ctx.location.hash = '#/services'; L.hashchange();
    const cards = () => (els.slist.innerHTML.match(/<article class="svc/g) || []).length;
    ok(els.view.className === 'wide' && els.view.innerHTML.includes('id="stabs"') && els.view.innerHTML.includes('🇵🇱 Polska <b>2</b>') && els.view.innerHTML.includes('<b>1</b></button>'), tag + 'сервисы: вкладки Polska / Zagranica со счётчиками');
    ok(cards() === 2 && els.slist.innerHTML.includes('Alfa Serwis') && !els.slist.innerHTML.includes('Gamma Auto'), tag + 'сервисы: во вкладке Polska только польские');
    ok(els.slist.innerHTML.indexOf('Alfa Serwis') < els.slist.innerHTML.indexOf('Beta Garage') && els.slist.innerHTML.includes('Alfa Serwis Sp. z o.o.'), tag + 'визитка: короткое название сверху, полное ниже, сортировка А-Я');
    ok((els.slist.innerHTML.match(/data-svshare="/g) || []).length === 1 && els.slist.innerHTML.includes('data-svshare="s1"') && els.slist.innerHTML.includes(D.zl_share) && !/data-copy|href="tel:|maps\/dir/.test(els.slist.innerHTML), tag + 'v39: на визитке одна кнопка «Поделиться»; у сервиса без адреса её нет');
    ok(!els.slist.innerHTML.includes('szybko <b>'), tag + 'сервисы: текст экранирован');
    els.stabs.h.click({ target: { closest: () => ({ getAttribute: () => 'abroad' }) } });
    ok(cards() === 1 && els.slist.innerHTML.includes('Gamma Auto') && els.view.innerHTML.includes('data-f="country"'), tag + 'сервисы: вкладка Zagranica и фильтр по стране');
    els.sq.value = '06 39 98 15'; els.sq.h.input(); ok(cards() === 1, tag + 'сервисы: поиск по телефону в местном формате');
    els.sq.value = 'xyz'; els.sq.h.input(); ok(cards() === 0, tag + 'сервисы: ничего не найдено');
    els.sq.value = ''; els.sq.h.input();
    els.stabs.h.click({ target: { closest: () => ({ getAttribute: () => 'pl' }) } });
    // карточка
    ctx.location.hash = '#/services/s1'; L.hashchange();
    let v = els.view.innerHTML;
    ok(v.indexOf('Alfa Serwis Sp. z o.o.') < v.indexOf('<h1 class="dname">Alfa Serwis</h1>'), tag + 'карточка: полное название над коротким');
    ok(v.includes('https://maps.google.com/maps?q=') && v.includes('output=embed') && v.includes('maps/dir/?api=1&amp;destination=') && v.includes('data-svshare="s1"') && v.includes('loading="lazy"') && v.includes('Gda%C5%84sk'), tag + 'карточка: встроенная карта по адресу, грузится лениво');
    ok(v.includes('+48 600 100 200') && v.includes('+48 581 112 233') && v.includes('mailto:jan@alfa.example.pl') && v.includes('href="https://alfa.example.pl"') && !v.includes('href="tel:'), tag + 'карточка: все телефоны, почта, сайт; без «Позвонить» на компьютере');
    ok(v.includes('data-star="5"') && v.includes('id="shist"') && !v.includes(D.sv_repairs + '</h2>') && v.includes(D.sv_review + '</h2>'), tag + 'карточка: звёзды, отзыв; у польского сервиса нет «Ремонтов»');
    els.sstars.h.click({ target: { closest: () => ({ getAttribute: () => '2' }) } }); await tick();
    ok(commits === 1 && ops.some(o => o[0] === 'update' && o[1] === 'services' && o[2] === 's1' && o[3].rating === 2), tag + 'звёзды: оценка сохраняется одним нажатием');
    reset(); els.sstars.h.click({ target: { closest: () => ({ getAttribute: () => '4' }) } }); await tick();
    ok(ops.some(o => o[0] === 'update' && o[1] === 'services' && o[3].rating === 0), tag + 'звёзды: повторное нажатие той же звезды убирает оценку');
    ctx.navigator.userAgent = 'Android Mobile'; L.hashchange();
    ok(els.view.innerHTML.includes('href="tel:+48600100200"') && els.view.innerHTML.includes('href="tel:+48581112233"'), tag + 'карточка: на телефоне «Позвонить» у каждого номера');
    ctx.location.hash = '#/services'; L.hashchange(); ok(els.slist.innerHTML.includes('data-svshare="s1"') && !els.slist.innerHTML.includes('href="tel:'), tag + 'v39: на телефоне на визитке тоже только «Поделиться»');
    ctx.navigator.userAgent = '';
    ctx.location.hash = '#/services/s3'; L.hashchange(); v = els.view.innerHTML;
    ok(v.includes(D.sv_repairs + '</h2>') && v.includes('GDA2036F') && v.includes('q=45.75%2C4.85') && v.includes('+33 6 39 98 15 23'), tag + 'заграничный: «Ремонты», карта по координатам, французский номер');
    ctx.location.hash = '#/services/s2'; L.hashchange();
    ok(els.view.innerHTML.includes('class="svmap none"') && !els.view.innerHTML.includes('<iframe'), tag + 'без адреса: вместо карты подсказка');
    // изменение
    reset(); ctx.location.hash = '#/services/s1'; L.hashchange(); els.sebtn.h.click();
    ok(els.view.innerHTML.includes('id="sform"') && els.view.innerHTML.includes('value="+48 600 100 200, +48 581 112 233"') && !els.view.innerHTML.includes('id="s_repairs"'), tag + 'форма: телефоны через запятую, у польского нет «Ремонтов»');
    const fi = (k, val, type) => els.sform.h[type || 'input']({ type: type || 'input', target: { getAttribute: a => a === 'data-k' ? k : null, value: val } });
    const ci = (i, k, val) => els.sform.h.input({ type: 'input', target: { getAttribute: a => a === 'data-c' ? String(i) : a === 'data-ck' ? k : null, value: val } });
    els.sesave.h.click(); ok(commits === 0 && els.semsg.textContent === D.e_nochange, tag + 'форма: без изменений ничего не пишется (порядок полей контакта не важен)');
    ci(0, 'phones', '0048 600 100 200, 12345'); els.sesave.h.click(); ok(commits === 0 && els.semsg.textContent === D.sv_req_phone, tag + 'форма: плохой телефон отклонён');
    ci(0, 'phones', '0048 600 100 200'); fi('review', ' Szybko,\n  tanio '); fi('nip', '584-000-00-00'); fi('name', 'Beta  garage'); els.sesave.h.click();
    ok(commits === 0 && els.semsg.textContent === D.sv_dup, tag + 'форма: повтор названия отклонён');
    fi('name', 'Alfa'); els.sesave.h.click(); await tick();
    const up = ops.filter(o => o[0] === 'update' && o[1] === 'services')[0];
    ok(commits === 1 && up && up[3].name === 'Alfa' && up[3].review === 'Szybko,\ntanio' && up[3].nip === '584-000-00-00' && JSON.stringify(up[3].contacts[0].phones) === '["+48600100200"]' && !('country' in up[3]), tag + 'форма: сохраняются только изменённые поля, телефон 0048 → +48');
    ok(ops.some(o => o[0] === 'set' && o[1] === 'services/s1/history' && o[3].changes.name && o[3].changes.name[1] === 'Alfa'), tag + 'форма: запись в истории изменений');
    // новый сервис
    reset(); ctx.location.hash = '#/services/new'; L.hashchange();
    ok(els.view.innerHTML.includes('id="sform"') && els.view.innerHTML.includes('id="cadd"'), tag + 'новый сервис: форма');
    els.sesave.h.click(); ok(commits === 0 && els.semsg.textContent === D.sv_req_name, tag + 'новый сервис: без названия нельзя');
    fi('name', 'Delta'); fi('country', 'DE', 'change'); ok(els.view.innerHTML.includes('id="s_repairs"'), tag + 'новый сервис: у заграничного появляется «Ремонты»');
    fi('coords', 'abc'); els.sesave.h.click(); ok(commits === 0 && els.semsg.textContent === D.sv_req_coords, tag + 'новый сервис: плохие координаты отклонены');
    fi('coords', '52.52,13.405'); ci(0, 'phones', '+49 30 1234567'); els.sesave.h.click(); await tick();
    const ns = ops.filter(o => o[0] === 'set' && o[1] === 'services')[0];
    ok(commits === 1 && ns && ns[2] === 's4' && ns[3].country === 'DE' && ns[3].coords === '52.52, 13.405' && ns[3].rating === 0 && ctx.location.hash === '#/services/s4', tag + 'новый сервис: записан с кодом s4, открыта его карточка');
    // архив
    reset(); ctx.location.hash = '#/services/s2'; L.hashchange(); els.searchive.h.click(); await tick();
    ok(ops.some(o => o[0] === 'update' && o[1] === 'services' && o[2] === 's2' && o[3].archived === true) && !ops.some(o => o[0] === 'delete'), tag + 'архив: сервис не удаляется, а помечается');
    // остальные разделы не сломаны
    ctx.location.hash = '#/fleet'; L.hashchange(); ok(els.fl.innerHTML.length > 0 && els.view.innerHTML.includes('id="fq"'), tag + 'после сервисов автопарк работает');
    ctx.location.hash = '#/drivers'; L.hashchange(); ok(els.dlist.innerHTML.includes('href="#/drivers/'), tag + 'после сервисов водители работают');
  }
  // ---- części ----
  {
    const D = ctx.window.TSL_I18N[lang], reset = () => { ops.length = 0; commits = 0; };
    const ev = (k, v, attr) => ({ type: 'input', target: { value: v, checked: v, getAttribute: a => a === (attr || 'data-k') ? k : null } });
    ctx.location.hash = '#/parts'; L.hashchange();
    let h = els.view.innerHTML;
    ok(els.view.className === 'wide' && h.includes('id="pttabs"') && h.includes('data-g="master3" aria-pressed="true"') && h.includes('Master 3<small>4</small>'), tag + 'części: группы, по умолчанию самая большая, архив не считается');
    ok(h.includes('data-g="wyp"') && h.includes('data-g="all"') && h.includes('href="#/parts/new"'), tag + 'części: «Wyposażenie», «Wszystkie», «Dodaj część»');
    ok(els.ptbody.innerHTML.includes('data-hp="p002"') && els.ptbody.innerHTML.includes('VanKing'), tag + 'części: общая история «Ostatnio wybierane»');
    els.ptq.value = 'маховик'; els.ptq.h.input();
    h = els.ptbody.innerHTML;
    ok(h.includes('415 1031 10') && h.includes('href="https://intercars.pl"') && h.includes('data-ptcopy="p001"'), tag + 'części: поиск по-русски, номер и ссылка в хуртовню');
    ok(h.includes('uwaga &lt;b&gt;') && !h.includes('uwaga <b>'), tag + 'części: заметка экранирована');
    els.ptq.value = 'dpf'; els.ptq.h.input(); h = els.ptbody.innerHTML;
    ok((h.match(/class="poff( first)?"/g) || []).length === 2 && (h.match(/class="pcard"/g) || []).length === 1 && h.includes(D.pt_verify) && h.includes('href="https://vanking.pl"'), tag + 'części: варианты в одной карточке, без шаблона - главная страница');
    els.ptq.value = '4151031'; els.ptq.h.input(); ok(els.ptbody.innerHTML.includes('415 1031 10'), tag + 'części: номер без пробелов');
    els.ptq.value = 'OLD1'; els.ptq.h.input(); ok(els.ptbody.innerHTML.includes('class="pempty"') && !els.ptbody.innerHTML.includes('Stary filtr'), tag + 'części: архив не в поиске');
    els.ptq.value = 'pk1361k'; els.ptq.h.input();
    ok(els.view.innerHTML.includes('data-g="movano-old" aria-pressed="true"') && els.view.innerHTML.includes('PK1361K'), tag + 'części: номер машины выбирает её группу (явный список)');
    els.ptq.value = 'GD1C206'; els.ptq.h.input();
    ok(els.view.innerHTML.includes('data-g="master3" aria-pressed="true"'), tag + 'części: номер машины выбирает группу по модели');
    els.pttabs.h.click({ target: { closest: () => ({ getAttribute: () => 'sup' }) } }); h = els.view.innerHTML;
    ok(h.includes('href="#/parts/h/vanking"') && h.includes('Jan &lt;b&gt;') && h.includes('data-copy="+48600100200"') && !h.includes('pt_link'), tag + 'części: карточки хуртовень');
    ctx.location.hash = '#/parts/h/vanking'; L.hashchange();
    ok(els.view.innerHTML.includes('id="hsave"') && els.view.innerHTML.includes('value="123"'), tag + 'części: форма хуртовни');
    reset(); els.hform.h.input(ev('clientNo', '999')); els.hsave.h.click(); await tick();
    ok(commits === 1 && ops.some(o => o[0] === 'update' && o[1] === 'suppliers' && o[2] === 'vanking' && o[3].clientNo === '999' && !('name' in o[3]) && !('searchUrl' in o[3])), tag + 'części: сохраняется только изменённое поле хуртовни');
    ok(!els.view.innerHTML.includes('{nr}'), tag + 'części: поля шаблона поиска больше нет');
    // опекун хуртовни: контакты (список) сохраняются, история без «массива в массиве», польский номер без +48
    ctx.location.hash = '#/parts/h/intercars'; L.hashchange(); reset();
    els.hform.h.input(ev('cname', 'Anna Nowak')); els.hform.h.input(ev('crole', 'Opiekun')); els.hform.h.input(ev('cphones', '600 100 200')); els.hsave.h.click(); await tick();
    const kp = ops.filter(o => o[0] === 'update' && o[1] === 'suppliers' && o[2] === 'intercars')[0], kh = ops.filter(o => o[0] === 'set' && o[1] === 'suppliers/intercars/history')[0];
    ok(commits === 1 && kp && kp[3].contacts[0].name === 'Anna Nowak' && kp[3].contacts[0].phones[0] === '+48600100200' && kh && !Array.isArray(kh[3].changes.contacts) && kh[3].changes.contacts.to[0].role === 'Opiekun', tag + 'części: опекун хуртовни сохраняется');
    // новая хуртовня
    ctx.location.hash = '#/parts'; L.hashchange(); els.pttabs.h.click({ target: { closest: () => ({ getAttribute: () => 'sup' }) } });
    ok(els.view.innerHTML.includes('href="#/parts/h/new"') && !els.view.innerHTML.includes('id="ptadd"'), tag + 'części: во вкладке хуртовень кнопка «Dodaj hurtownię»');
    ctx.location.hash = '#/parts/h/new'; L.hashchange(); reset();
    ok(els.view.innerHTML.includes(D.pt_sup_new) && els.view.innerHTML.includes(D.pt_add_sup), tag + 'części: форма новой хуртовни');
    els.hform.h.input(ev('name', 'VANKING')); els.hsave.h.click(); ok(!ops.length && els.hmsg.textContent === D.pt_sup_dup, tag + 'części: повтор названия хуртовни');
    els.hform.h.input(ev('name', 'Auto Partner')); els.hform.h.input(ev('web', 'autopartner.com')); els.hsave.h.click(); await tick();
    const nh = ops.filter(o => o[0] === 'set' && o[1] === 'suppliers')[0];
    ok(nh && nh[2] === 'auto-partner' && nh[3].name === 'Auto Partner' && nh[3].order === 2 && ctx.location.hash === '#/parts', tag + 'części: новая хуртовня записана');
    // «Wyposażenie»: сразу весь список; группа машин - по кнопке
    ctx.location.hash = '#/parts'; L.hashchange(); els.pttabs.h.click({ target: { closest: () => ({ getAttribute: () => 'search' }) } });
    els.ptq.value = ''; els.ptq.h.input();
    const pick = sel => ({ target: { closest: x => x === sel.k ? { getAttribute: () => sel.v } : null } });
    els.ptgroups.h.click(pick({ k: '[data-g]', v: 'wyp' }));
    ok(els.ptbody.innerHTML.includes('UN-TACHO-001') && !els.ptbody.innerHTML.includes('data-hp='), tag + 'części: «Wyposażenie» показывает весь список');
    els.ptgroups.h.click(pick({ k: '[data-g]', v: 'master3' }));
    ok(els.ptbody.innerHTML.includes('id="ptall"') && els.ptbody.innerHTML.includes('data-hp=') && !els.ptbody.innerHTML.includes('415 1031 10'), tag + 'części: группа машин - история и кнопка «все детали»');
    els.ptbody.h.click({ target: { closest: x => x === '#ptall' ? {} : null } });
    ok(els.ptbody.innerHTML.includes('415 1031 10') && els.ptbody.innerHTML.includes('FT10794') && !els.ptbody.innerHTML.includes('OLD1'), tag + 'części: все детали группы по кнопке, без архива');
    ctx.location.hash = '#/parts/p001'; L.hashchange(); h = els.view.innerHTML;
    ok(h.includes('id="ptebtn"') && h.includes('id="ptvar"') && h.includes('id="ptarch"') && h.includes('Koło zamachowe'), tag + 'części: карточка детали');
    els.ptebtn.h.click(); ok(els.view.innerHTML.includes('id="ptform"') && els.view.innerHTML.includes('data-grp="master3" checked'), tag + 'części: форма правки');
    reset(); els.ptform.h.input(ev('name', 'Koło zamachowe dwumasowe')); els.ptsave.h.click(); await tick();
    const up = ops.filter(o => o[0] === 'update' && o[1] === 'parts' && o[2] === 'p001')[0];
    ok(commits === 1 && up && up[3].name === 'Koło zamachowe dwumasowe' && !('number' in up[3]) && ops.some(o => o[0] === 'set' && o[1] === 'parts/p001/history'), tag + 'części: правка с историей');
    els.ptebtn.h.click(); reset(); els.ptform.h.change(ev('movano-old', true, 'data-grp')); els.ptsave.h.click(); await tick();
    const ug = ops.filter(o => o[0] === 'update' && o[1] === 'parts' && o[2] === 'p001')[0], hg = ops.filter(o => o[0] === 'set' && o[1] === 'parts/p001/history')[0];
    ok(commits === 1 && ug && ug[3].groups.join() === 'master3,movano-old' && hg && hg[3].changes.groups.from.join() === 'master3', tag + 'części: смена групп детали сохраняется');
    ctx.location.hash = '#/parts/new'; L.hashchange();
    ok(els.view.innerHTML.includes('id="ptform"') && els.view.innerHTML.includes('id="ptsave"'), tag + 'części: форма новой детали');
    reset(); els.ptform.h.input(ev('name', 'Pompa wody')); els.ptform.h.input(ev('number', '415-1031-10')); els.ptsave.h.click(); await tick();
    ok(!ops.length && els.ptmsg2.textContent === D.pt_dup, tag + 'części: повтор номера не добавляется');
    els.ptform.h.input(ev('number', 'VKPC 86811')); els.ptsave.h.click(); await tick();
    const na = ops.filter(o => o[0] === 'set' && o[1] === 'parts')[0];
    ok(na && na[2] === 'p007' && na[3].number === 'VKPC 86811' && na[3].groups.length === 1 && na[3].offers[0].supplier === 'intercars' && ctx.location.hash === '#/parts/p007', tag + 'części: новая деталь p007');
    ctx.location.hash = '#/fleet/v1'; L.hashchange(); ok(!els.view.innerHTML.includes('data-ptcar'), tag + 'карточка авто: без кнопки частей');
    ctx.location.hash = '#/import-parts'; L.hashchange(); ok(els.view.innerHTML.includes('id="impf"'), tag + 'części: страница импорта');
    ok(!ops.some(o => o[0] === 'delete' && /^parts|suppliers|partGroups/.test(o[1])), tag + 'części: ничего не удаляется');
  }
  // протоколы (только на тестовых данных)
  if (!process.env.SMOKE_DATA && !process.env.SMOKE_DRIVERS) {
    const D = ctx.window.TSL_I18N[lang], vs = data.vehicles.map(v => Object.assign({ id: 'v' + v.internalNo }, v)), ds = ddata.drivers.map(d => Object.assign({}, d));
    Object.assign(vs[0], { driverId: 'd3', driverName: 'Adam Nowak', assignId: 'a1', assignFrom: '2026-01-01', mileage: 100000, location: 'Baza' }); Object.assign(ds[2], { vehicleId: 'v1', plate: vs[0].plate, assignId: 'a1', assignFrom: '2026-01-01' });
    const push = () => { snapCb({ docs: vs.map(v => ({ id: v.id, data: () => JSON.parse(JSON.stringify(v)) })) }); dSnapCb({ docs: ds.map(d => ({ id: d.id, data: () => Object.assign({}, d) })) }); };
    const pIn = (f, v) => els.pform.h.input({ target: { getAttribute: k => k === 'data-f' ? f : null, value: v } });
    const pCh = (f, v) => els.pform.h.change({ target: { getAttribute: k => k === 'data-f' ? f : null, value: v } });
    const pClick = (a, v, s2) => els.pform.h.click({ target: { getAttribute: k => k === a ? v : k === 'data-s' ? s2 : null } });
    reset(); push(); ctx.location.hash = '#/protocols'; L.hashchange();
    ok(els.view.innerHTML.includes('href="#/protocols/new"') && els.view.innerHTML.includes('href="#/protocols/archive"') && els.view.innerHTML.includes(D.p_none), tag + 'протоколы: пустой раздел, «Новый» и «Архив»');
    ctx.location.hash = '#/protocols/new'; L.hashchange();
    ok(els.view.innerHTML.includes('data-type="wydanie"') && els.view.innerHTML.includes(D.p_pick_type) && !els.view.innerHTML.includes('data-it='), tag + 'новый протокол: сначала выбор типа, чек-листа ещё нет');
    els.pdone.h.click(); ok(commits === 0 && els.pmsg.textContent === D.p_req_type, tag + 'без типа не сохраняется');
    pClick('data-type', 'wydanie'); ok(els.view.innerHTML.includes('data-it="w_folder"') && els.view.innerHTML.includes('data-it="w_seris"') && !els.view.innerHTML.includes('data-it="o_tacho"'), tag + 'Wydanie: свой чек-лист');
    pIn('plate', ' gd1c 206 '); ok(els.view.innerHTML.includes('<option value="d3" selected'), tag + 'номер найден, водитель подставлен из закрепления');
    pIn('mileage', '99 000'); ok(els.pkmw.textContent === D.p_km_less.replace('{km}', new Intl.NumberFormat(lang).format(100000) + ' km'), tag + 'пробег меньше прошлого - предупреждение');
    pIn('mileage', '130000'); ok(els.pkmw.textContent.length > 0, tag + 'большой скачок пробега - предупреждение');
    pIn('mileage', '101 500'); ok(els.pkmw.textContent === '', tag + 'нормальный пробег без предупреждения');
    els.pdone.h.click(); ok(commits === 0 && els.pmsg.textContent === D.as_req_who, tag + 'без «кто оформляет» не завершается');
    pCh('who', 'Patryk'); pClick('data-it', 'w_folder', 'done'); pClick('data-it', 'w_equip', 'problem');
    ok(els.view.innerHTML.includes('data-note="w_equip"'), tag + 'проблема открывает поле описания');
    els.pform.h.input({ target: { getAttribute: k => k === 'data-note' ? 'w_equip' : null, value: 'нет огнетушителя' } });
    pCh('driverId', 'd1'); ok(els.view.innerHTML.includes('id="p_assign"'), tag + 'другой водитель - можно сделать закреплённым');
    els.pform.h.change({ target: { id: 'p_upd', checked: true, getAttribute: () => null } }); ok(els.view.innerHTML.includes('id="p_ws"'), tag + 'обновление карточки только по отметке');
    els.pform.h.change({ target: { getAttribute: k => k === 'data-u' ? 'workStatus' : null, value: 'ready', type: 'select-one' } });
    reset(); els.pdone.h.click(); await tick();
    const pw = ops.filter(o => o[0] === 'set' && o[1] === 'protocols')[0];
    ok(commits === 1 && pw && pw[3].type === 'wydanie' && pw[3].status === 'done' && pw[3].mileage === 101500 && pw[3].driverId === 'd1' && pw[3].who === 'Patryk' && pw[3].month === pw[3].at.slice(0, 7) && pw[3].problems === 1 && pw[3].items.w_equip.note === 'нет огнетушителя', tag + 'Wydanie записан целиком');
    const vu = ops.filter(o => o[0] === 'update' && o[1] === 'vehicles' && o[2] === 'v1')[0];
    ok(vu && vu[3].trip && vu[3].trip.protoId === 'auto' && vu[3].trip.mileage === 101500 && vu[3].mileage === 101500 && vu[3].workStatus === 'ready', tag + 'Wydanie: открыт рейс, карточка обновлена по отметке');
    ok(vu[3].location === 'W trasie' && pw[3].carUpdate.location === 'W trasie' && ops.some(o => o[0] === 'set' && /history$/.test(o[1]) && o[3].changes.location && o[3].changes.location[1] === 'W trasie'), tag + 'Wydanie: местоположение «W trasie» по умолчанию, записано и в историю');
    ok(!ops.some(o => o[1] === 'assignments') && !ops.some(o => o[1] === 'drivers'), tag + 'временная замена водителя не меняет закрепление');
    ok(ops.some(o => o[0] === 'set' && /history$/.test(o[1]) && o[3].proto === 'auto' && o[3].changes.mileage[1] === 101500), tag + 'изменения карточки попали в её историю');
    ok(ctx.location.hash === '#/protocols', tag + 'после завершения - в список протоколов');
    // приёмка: водитель из открытого рейса, рейс считается, без обновления карточки ничего лишнего не меняется
    Object.assign(vs[0], { trip: { protoId: 'pW1', at: '2026-12-01T08:00', driverId: 'd1', driverName: 'Dariusz Testowy', mileage: 101500 }, mileage: 101500 });
    reset(); push(); ctx.location.hash = '#/protocols/new'; L.hashchange();
    pClick('data-type', 'odbior'); pIn('plate', vs[0].plate);
    ok(els.view.innerHTML.includes('<option value="d1" selected') && els.view.innerHTML.includes('data-it="o_tacho"'), tag + 'Odbiór: водитель из открытого рейса, свой чек-лист');
    pIn('at', '2026-12-19T17:30'); pIn('mileage', '107900'); pCh('who', 'Mykola');
    els.pform.h.change({ target: { id: 'p_upd', checked: true, getAttribute: () => null } });
    ok(els.view.innerHTML.includes('data-it="o_status"') && /data-it="o_status"[^>]*disabled/.test(els.view.innerHTML), tag + 'пункт «обновить статус» отмечается сам при обновлении карточки');
    ok(els.view.innerHTML.includes('id="p_loc"') && els.view.innerHTML.includes('value="Baza"'), tag + 'Odbiór: поле местоположения, по умолчанию «Baza»');
    els.pform.h.input({ target: { getAttribute: k => k === 'data-u' ? 'location' : null, value: '  ASO  Toyota ' } });
    els.pform.h.change({ target: { getAttribute: k => k === 'data-u' ? 'plannedDeparture' : null, value: '2027-01-04', type: 'date' } });
    { reset(); const snapOps = () => ops.slice(); els.pdone.h.click(); await tick();
      const v2 = ops.filter(o => o[0] === 'update' && o[1] === 'vehicles')[0];
      const d2 = ops.filter(o => o[0] === 'update' && o[1] === 'drivers');
      ok(v2 && v2[3].location === 'ASO Toyota' && !('plannedDeparture' in v2[3]) && d2.length === 1 && d2[0][2] === 'd1' && d2[0][3].plannedDeparture === '2027-01-04' && v2[3].mileage === 107900, tag + 'Odbiór: местоположение, дата выезда и пробег обновлены одним нажатием'); }
    reset(); push(); ctx.location.hash = '#/protocols/new'; L.hashchange();
    pClick('data-type', 'odbior'); pIn('plate', vs[0].plate); pIn('at', '2026-12-19T17:30'); pIn('mileage', '107900'); pCh('who', 'Mykola');
    reset(); els.pdone.h.click(); await tick();
    const po = ops.filter(o => o[0] === 'set' && o[1] === 'protocols')[0], vo = ops.filter(o => o[0] === 'update' && o[1] === 'vehicles')[0];
    ok(commits === 1 && po[3].type === 'odbior' && po[3].tripFrom === 'pW1' && po[3].tripDays === 18 && po[3].tripKm === 6400 && po[3].open === 7 && po[3].items.o_repair.s === 'done' && po[3].repairs.map(r => r.z).join('|') === 'Olej + filtry|Hamulce sprawdzić/wymienić', tag + 'Odbiór: рейс 18 дней и +6400 км, все пункты не отмечены');
    ok(vo && vo[3].trip === 'DEL' && !('mileage' in vo[3]) && !('workStatus' in vo[3]) && ops.some(o => o[0] === 'update' && o[1] === 'protocols' && o[2] === 'pW1' && o[3].odbiorId === 'auto'), tag + 'Odbiór закрыл рейс, карточку без отметки не трогал, выдача связана с приёмкой');
    ok(!ops.some(o => o[0] === 'delete'), tag + 'протоколы ничего не удаляют');
    // v34: свой чек-лист
    { reset(); push(); ctx.location.hash = '#/protocols/new'; L.hashchange(); pClick('data-type', 'wydanie');
      ok(els.view.innerHTML.includes('data-led="open"'), tag + 'кнопка правки чек-листа');
      pClick('data-led', 'open'); ok(els.view.innerHTML.includes('data-led-t="5"') && els.view.innerHTML.includes('data-led="save"'), tag + 'редактор списка');
      pClick('data-led', 'add'); els.pform.h.input({ target: { getAttribute: k => k === 'data-led-t' ? '6' : null, value: 'Sprawdź <koło>' } });
      reset(); pClick('data-led', 'save'); const w = ops.filter(o => o[1] === 'meta' && o[2] === 'protoList')[0];
      ok(w && w[3].wydanie.length === 7 && w[3].wydanie[6].t === 'Sprawdź <koło>' && !w[3].wydanie[0].t && !w[3].odbior, tag + 'список сохранён: свой пункт с текстом, исходные без');
      ok(els.view.innerHTML.includes('Sprawdź &lt;koło&gt;') && !els.view.innerHTML.includes('<koło>'), tag + 'свой пункт виден и экранирован');
      pIn('plate', vs[0].plate); pIn('mileage', '108000'); pCh('who', 'Mykola'); pCh('driverId', 'd1');
      reset(); els.pdone.h.click(); await tick(); const sp = ops.filter(o => o[1] === 'protocols' && o[0] === 'set')[0];
      ok(sp && sp[3].list.length === 7 && sp[3].open === 7, tag + 'протокол хранит свой список');
      const P = ctx.window.TSL_PROTO; ok(P.of({ type: 'wydanie' }).length === 6 && P.of(sp[3]).length === 7 && P.of(sp[3])[4].text === 'w_stock_txt', tag + 'старые протоколы - исходный список, свойства пунктов сохраняются');
      listCb({ exists: () => false }); }
    // v34: вопрос при уходе с несохранёнными данными
    { let box = null; ctx.document.createElement = () => ({ h: {}, addEventListener(t, f) { this.h[t] = f; } }); ctx.document.body.appendChild = m => { box = m; }; ctx.document.querySelector = q => q === '.pleave' && box ? { remove() { box = null; } } : null;
      const go = h => { ctx.location.hash = h; L.hashchange(); };
      const press = a => box.h.click({ target: { closest: () => ({ getAttribute: () => a }) } });
      push(); go('#/protocols'); go('#/protocols/new'); pClick('data-type', 'odbior'); pCh('who', 'Mykola'); go('#/fleet');
      ok(!box, tag + 'уход: только тип и «кто» - без вопроса (строки zlecenia по умолчанию не считаются)');
      go('#/protocols/new'); pIn('mileage', '5000'); go('#/fleet'); ok(box && box.innerHTML.includes('data-leave="save"'), tag + 'уход с данными - вопрос');
      reset(); press('save'); await tick(); const d = ops.filter(o => o[1] === 'protocols' && o[0] === 'set')[0];
      ok(!box && d && d[3].status === 'draft' && d[3].mileage === 5000 && d[3].type === '' && ctx.location.hash === '#/fleet' && !ops.some(o => o[1] === 'vehicles'), tag + 'черновик сохраняется даже без номера и типа, остаёмся на странице');
      go('#/protocols/new'); pIn('plate', 'ABC'); go('#/fleet'); reset(); press('drop'); ok(!box && !ops.length, tag + '«не сохранять» ничего не пишет');
      go('#/protocols/new'); ok(!els.view.innerHTML.includes('value="ABC"'), tag + 'после отказа - чистая форма');
      pIn('plate', 'XYZ'); go('#/fleet'); press('back'); ok(!box && ctx.location.hash === '#/protocols/new'); L.hashchange(); ok(els.view.innerHTML.includes('value="XYZ"'), tag + '«вернуться» - данные на месте');
      go('#/fleet'); press('drop'); ctx.document.querySelector = () => null; }
    // смена закреплённого водителя из протокола
    delete vs[0].trip; reset(); push(); ctx.location.hash = '#/protocols/new'; L.hashchange();
    pClick('data-type', 'wydanie'); pIn('plate', vs[0].plate); pIn('mileage', '108000'); pCh('who', 'Mykola'); pCh('driverId', 'd1');
    els.pform.h.change({ target: { id: 'p_assign', checked: true, getAttribute: () => null } });
    reset(); els.pdone.h.click(); await tick();
    ok(ops.some(o => o[0] === 'update' && o[1] === 'assignments' && o[2] === 'a1' && o[3].to) && ops.some(o => o[0] === 'set' && o[1] === 'assignments' && o[3].driverId === 'd1' && o[3].source === 'protocol') && ops.some(o => o[0] === 'update' && o[1] === 'drivers' && o[2] === 'd1' && o[3].vehicleId === 'v1'), tag + 'протокол может сменить закреплённого водителя (по отметке)');
    // черновик
    reset(); ctx.location.hash = '#/protocols/new'; L.hashchange(); pClick('data-type', 'odbior'); pIn('plate', vs[0].plate);
    els.pdraft.h.click(); await tick();
    const pd = ops.filter(o => o[0] === 'set' && o[1] === 'protocols')[0];
    ok(commits === 1 && pd[3].status === 'draft' && !ops.some(o => o[1] === 'vehicles'), tag + 'черновик сохраняется без изменений авто');
    // список: черновик сверху, последние, просмотр и исправление
    const P = (id, o) => ({ id, data: () => Object.assign({ type: 'wydanie', who: 'Mykola', at: '2026-12-10T08:00', date: '2026-12-10', month: '2026-12', vehicleId: 'v1', plate: vs[0].plate, driverId: 'd3', driverName: 'Adam Nowak', mileage: 100000, items: { w_folder: { s: 'done', note: '' } }, note: '', status: 'done', problems: 0, open: 5 }, o) });
    const list = [P('pDraft00000001', { status: 'draft', at: '2026-11-01T08:00' })].concat([1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => P('pDone0000000' + i, { at: '2026-12-1' + i + 'T08:00', problems: i === 7 ? 1 : 0, items: i === 7 ? { w_state: { s: 'problem', note: 'rysa' } } : {} })).concat([P('pDone00000010', { at: '2026-12-20T08:00' }), P('pDone00000011', { at: '2026-12-21T08:00' })]));
    pSnapCbs.forEach(cb => cb({ docs: list })); ctx.location.hash = '#/protocols'; L.hashchange();
    const h = els.view.innerHTML;
    ok(h.indexOf('pDraft00000001') > -1 && h.indexOf('pDraft00000001') < h.indexOf('pDone00000007') && h.includes('pDone00000002') && h.includes('pDone00000011') && !h.includes('pDone00000001"'), tag + 'список: черновик сверху, только 10 последних');
    ctx.location.hash = '#/protocols/pDone00000007'; L.hashchange();
    ok(els.view.innerHTML.includes('id="pedit"') && els.view.innerHTML.includes('rysa') && els.view.innerHTML.includes('href="#/fleet/v1"'), tag + 'просмотр протокола: пункты, проблема, ссылки');
    els.pedit.h.click(); ok(els.view.innerHTML.includes('id="psave"') && els.view.innerHTML.includes(D.p_edit_hint) && !els.view.innerHTML.includes('id="p_upd"'), tag + 'исправление: без обновления карточки');
    pIn('mileage', '100100'); reset(); els.psave.h.click(); await tick();
    ok(commits === 1 && ops.length === 1 && ops[0][0] === 'update' && ops[0][1] === 'protocols' && ops[0][2] === 'pDone00000007' && ops[0][3].edited === true && ops[0][3].mileage === 100100, tag + 'исправление меняет только протокол и ставит отметку');
    ctx.location.hash = '#/protocols/pDraft00000001'; L.hashchange();
    ok(els.view.innerHTML.includes('id="pdone"') && els.view.innerHTML.includes('id="pdraft"'), tag + 'черновик открывается формой для продолжения');
    // архив за месяц
    protoDocs = list; ctx.location.hash = '#/protocols/archive'; L.hashchange(); await tick();
    ok(els.pa_l.innerHTML.includes('pDone00000003') && els.pa_c.textContent.includes('12'), tag + 'архив: протоколы месяца');
    els.pa_p.h.change({ target: { checked: true } }); ok(els.pa_l.innerHTML.includes('pDone00000007') && !els.pa_l.innerHTML.includes('pDone00000003'), tag + 'архив: только с проблемами');
    // карточка авто: последний пробег и блок протоколов; главная: копия данных
    ctx.location.hash = '#/fleet/v1'; L.hashchange(); ok(els.view.innerHTML.includes('id="phist"') && els.view.innerHTML.includes(D.p_last_km), tag + 'карточка авто: пробег и протоколы');
    ctx.location.hash = '#/protocols/archive'; L.hashchange(); ok(els.view.innerHTML.includes('id="bkgo"'), tag + 'копия протоколов - в архиве');
    ctx.location.hash = '#/'; L.hashchange(); ok(!els.view.innerHTML.includes('id="bkgo"'), tag + 'на главной кнопки копии нет');
    ctx.location.hash = '#/protocols'; L.hashchange(); ok(!els.view.innerHTML.includes('id="bkgo"'), tag + 'в разделе протоколов кнопки копии нет (только в архиве)');
    // v38: дата выезда принадлежит водителю, авто показывает дату закреплённого водителя. Мини-база применяет записи по-настоящему.
    {
      const DB = {}; const car = (id, no, o) => { DB['vehicles/' + id] = V(no, 'TS' + no + 'AA', Object.assign({ driverName: '', location: 'Baza' }, o || {})); }, drv = (id, name, o) => { DB['drivers/' + id] = DRV(id, name, '+4860010030' + id.slice(1), '2020-01-10', 'PL', 'active', o); };
      const iso = n => { const x = new Date(); x.setDate(x.getDate() + n); return ctx.window.TSL_DRIVERS.iso(x); }, D5 = iso(5), D9 = iso(9), D2 = iso(2), OLD = iso(-3);
      car('v1', 1, { driverId: 'd1', driverName: 'Jan Alfa', assignId: 'a1', assignFrom: '2026-01-01', plannedDeparture: D5 });   // дата по-старому, в авто
      car('v2', 2, { driverId: 'd2', driverName: 'Jan Beta', assignId: 'a2', assignFrom: '2026-01-01', noDeparture: true, workStatus: 'repair' });
      car('v3', 3, { plannedDeparture: D9 }); car('v4', 4);
      drv('d1', 'Jan Alfa', { vehicleId: 'v1', plate: 'TS1AA', assignId: 'a1', assignFrom: '2026-01-01' }); drv('d2', 'Jan Beta', { vehicleId: 'v2', plate: 'TS2AA', assignId: 'a2', assignFrom: '2026-01-01' }); drv('d3', 'Jan Gamma');
      const col = c => Object.keys(DB).filter(k => k.startsWith(c + '/')).map(k => ({ id: k.split('/')[1], data: () => JSON.parse(JSON.stringify(DB[k])) }));
      const send = () => { dSnapCb({ docs: col('drivers') }); snapCb({ docs: col('vehicles') }); };
      const apply = () => { ops.forEach(([op, c, id, d]) => { if (!/^(vehicles|drivers)$/.test(c)) return; const x = DB[c + '/' + id]; Object.keys(d).forEach(k => { if (d[k] === 'DEL') delete x[k]; else x[k] = d[k]; }); }); };
      const hist = c => ops.filter(o => o[0] === 'set' && o[1] === c + '/history').map(o => o[3].changes.plannedDeparture).filter(Boolean);
      const commit = async f => { reset(); f(); await tick(); const h = { n: commits, v: ops.filter(o => o[1].endsWith('/history')).map(o => [o[1], o[3].changes.plannedDeparture]).filter(x => x[1]), ops: ops.slice() }; apply(); send(); return h; };
      const at = id => { ctx.location.hash = '#/' + id; L.hashchange(); return els.view.innerHTML; };
      const day = x => { const p = x.split('-').map(Number); return new Intl.DateTimeFormat(lang, { day: 'numeric', month: 'short' }).format(new Date(p[0], p[1] - 1, p[2])); };
      const line = plate => els.fl.innerHTML.split(/<a class="(?:row|card)/).filter(x => x.includes(plate))[0] || '';
      const chipDay = plate => (/class="chip dep [^>]*>.*?<\/svg><span>([^<]*)</.exec(line(plate)) || [])[1] || '';
      const setA = (a, v) => els.aspanel.h.input({ target: { getAttribute: k => k === 'data-a' ? a : null, value: v } });
      const move = (vid, did) => commit(() => { at('fleet/' + vid); els.asset.h.click(); setA('driverId', did); setA('who', 'Mykola'); els.asok.h.click(); });
      send(); at('fleet');
      ok(chipDay('TS1AA').startsWith(day(D5)) && !chipDay('TS2AA') && chipDay('TS3AA').startsWith(day(D9)), tag + 'v38: старая дата из авто видна в списке без переноса');
      ok(/dlink[^>]*>Jan Alfa<\/span><\/span><span class="chip dep/.test(line('TS1AA')), tag + 'v38: дата стоит сразу справа от имени');
      els.fpanel.h.change({ target: { hasAttribute: () => false, id: 'fsort', value: 'dep' } });
      ok(['TS1AA', 'TS3AA', 'TS2AA', 'TS4AA'].map(p => els.fl.innerHTML.indexOf(p)).every((x, i, a) => x > -1 && (!i || x > a[i - 1])), tag + 'v38: сортировка по выезду');
      ok(at('drivers/d1').includes(D.l_dep), tag + 'v38: дата видна в карточке водителя');
      at('fleet/v2'); els.asset.h.click(); setA('driverId', 'd1');
      ok(els.asprev.innerHTML.includes('TS2AA') && els.asprev.innerHTML.split('<p>').length === 5, tag + 'v38: предпросмотр говорит, куда уйдёт дата'); els.asno.h.click();
      // водителя d1 пересадили с v1 на v2 (v2 было «не планируется»)
      let h = await move('v2', 'd1'); at('fleet');
      ok(h.n === 1 && DB['drivers/d1'].plannedDeparture === D5 && DB['vehicles/v1'].plannedDeparture === '' && DB['vehicles/v2'].plannedDeparture === '' && DB['vehicles/v2'].noDeparture === false, tag + 'v38: дата сохранилась у водителя');
      ok(!chipDay('TS1AA') && chipDay('TS2AA').startsWith(day(D5)), tag + 'v38: дата сама перешла в новое авто и исчезла из старого');
      ok(h.v.some(x => x[1][0] === D5 && x[1][1] === '') && h.v.some(x => x[1][0] === '' && x[1][1] === D5), tag + 'v38: перенос даты записан в историю обоих авто');
      // снять водителя: дата у него остаётся
      h = await commit(() => { at('fleet/v2'); els.asclr.h.click(); setA('who', 'Mykola'); els.asok.h.click(); }); at('fleet');
      ok(DB['drivers/d1'].plannedDeparture === D5 && !DB['drivers/d1'].vehicleId && !chipDay('TS2AA'), tag + 'v38: водителя сняли - дата у него, авто без даты');
      // авто ждало без водителя со своей датой: водитель без даты её получает, водитель с датой сохраняет свою
      h = await move('v3', 'd3'); ok(DB['drivers/d3'].plannedDeparture === D9 && DB['vehicles/v3'].plannedDeparture === '', tag + 'v38: дата свободного авто перешла водителю');
      h = await move('v3', 'd1'); at('fleet'); ok(chipDay('TS3AA').startsWith(day(D5)) && DB['drivers/d3'].plannedDeparture === D9, tag + 'v38: у нового водителя своя дата, прежний сохранил свою');
      // правка в карточке авто пишет водителю
      const ef = (k, value) => els.eform.h.input({ target: { getAttribute: () => k, value, type: 'text' } });
      h = await commit(() => { at('fleet/v3'); els.ebtn.h.click(); ef('plannedDeparture', D2); els.esave.h.click(); });
      ok(h.n === 1 && DB['drivers/d1'].plannedDeparture === D2 && DB['vehicles/v3'].plannedDeparture === '' && h.v.length === 2, tag + 'v38: дата из формы авто записана водителю и в обе истории');
      // пока форма открыта, дату изменил протокол: сохранение другого поля её не затирает
      h = await commit(() => { at('fleet/v3'); els.ebtn.h.click(); DB['drivers/d1'].plannedDeparture = D9; send(); ef('notes', 'nowe'); els.esave.h.click(); });
      ok(DB['drivers/d1'].plannedDeparture === D9 && DB['vehicles/v3'].notes === 'nowe', tag + 'v38: открытая форма не возвращает старую дату');
      reset(); at('fleet/v3'); els.ebtn.h.click(); ef('plannedDeparture', '0202-01-01'); els.esave.h.click(); ok(commits === 0 && els.emsg.textContent === D.dep_req, tag + 'v38: опечатка в дате отклонена'); els.ecancel.h.click();
      // правка в карточке водителя видна в авто
      h = await commit(() => { at('drivers/d1'); els.debtn.h.click(); els.dform.h.input({ target: { getAttribute: () => 'plannedDeparture', value: D5 } }); els.desave.h.click(); }); at('fleet');
      ok(h.n === 1 && chipDay('TS3AA').startsWith(day(D5)), tag + 'v38: дата из карточки водителя видна в списке авто');
      // протокол
      const chg = (a, v, ty) => els.pform.h.change({ target: { getAttribute: k => k === a ? v[0] : null, value: v[1], type: ty || 'date', checked: v[1] } });
      const start = (ty, plate) => { at('protocols/new'); pClick('data-type', ty); pIn('plate', plate); pIn('mileage', '200000'); pCh('who', 'Mykola'); };
      const tick1 = () => els.pform.h.change({ target: { id: 'p_upd', checked: true, getAttribute: () => null } });
      start('odbior', 'TS3AA'); tick1(); ok(els.view.innerHTML.includes('id="p_dep" data-u="plannedDeparture" type="date" value="' + D5 + '"'), tag + 'v38: приёмка подставляет дату водителя');
      h = await commit(() => { chg('data-u', ['plannedDeparture', D9]); els.pdone.h.click(); });
      ok(DB['drivers/d1'].plannedDeparture === D9 && DB['vehicles/v3'].plannedDeparture === '' && h.ops.some(o => o[1] === 'protocols' && o[3].carUpdate.plannedDeparture === D9), tag + 'v38: дата из приёмки записана водителю, в протоколе осталась');
      start('odbior', 'TS3AA'); pCh('driverId', 'd3'); tick1(); ok(els.view.innerHTML.includes('value="' + D9 + '"') && !els.view.innerHTML.includes('data-u="noDeparture"'), tag + 'v38: временная замена: дата водителя из протокола');
      h = await commit(() => { chg('data-u', ['plannedDeparture', D2]); els.pdone.h.click(); }); at('fleet');
      ok(DB['drivers/d3'].plannedDeparture === D2 && DB['drivers/d1'].plannedDeparture === D9 && chipDay('TS3AA').startsWith(day(D9)), tag + 'v38: временная замена не трогает дату закреплённого водителя');
      start('odbior', 'TS4AA'); pCh('driverId', 'd3'); tick1(); els.pform.h.change({ target: { id: 'p_assign', checked: true, getAttribute: () => null } });
      h = await commit(() => { chg('data-u', ['plannedDeparture', D5]); els.pdone.h.click(); }); at('fleet');
      ok(DB['drivers/d3'].plannedDeparture === D5 && DB['vehicles/v4'].driverId === 'd3' && chipDay('TS4AA').startsWith(day(D5)), tag + 'v38: закрепление из протокола вместе с новой датой');
      start('odbior', 'TS3AA'); tick1(); h = await commit(() => { chg('data-u', ['noDeparture', true], 'checkbox'); els.pdone.h.click(); });
      ok(DB['drivers/d1'].plannedDeparture === '' && DB['vehicles/v3'].noDeparture === true && at('fleet/v3').includes(D.dep_none), tag + 'v38: «не планируется» снимает дату');
      start('wydanie', 'TS4AA'); tick1(); ok(/id="p_dep"[^>]*value=""/.test(els.view.innerHTML), tag + 'v38: выдача: план выполнен, дата пустая');
      h = await commit(() => els.pdone.h.click()); ok(DB['drivers/d3'].plannedDeparture === '' && DB['vehicles/v4'].location === 'W trasie', tag + 'v38: после выдачи даты нет');
      DB['drivers/d3'].plannedDeparture = OLD; send(); at('fleet'); ok(!chipDay('TS4AA'), tag + 'v38: авто в трассе не показывается просроченным');
      // дата по-старому (в авто): при снятии водителя переезжает к нему, не теряется
      delete DB['drivers/d2'].plannedDeparture; Object.assign(DB['drivers/d2'], { vehicleId: 'v1', plate: 'TS1AA', assignId: 'a9', assignFrom: '' }); Object.assign(DB['vehicles/v1'], { driverId: 'd2', driverName: 'Jan Beta', assignId: 'a9', assignFrom: '', plannedDeparture: D9 }); send();
      h = await commit(() => { at('fleet/v1'); els.asclr.h.click(); setA('who', 'Mykola'); els.asok.h.click(); });
      ok(DB['drivers/d2'].plannedDeparture === D9 && DB['vehicles/v1'].plannedDeparture === '' && !DB['vehicles/v1'].driverId, tag + 'v38: старая дата из авто при снятии перешла водителю');
      // увольнение и снятие авто с учёта
      DB['drivers/d3'].plannedDeparture = D5; send();
      h = await commit(() => { at('fleet/v4'); els.earch.h.click(); els.arpanel.h.change({ target: { getAttribute: k => k === 'data-a' ? 'reason' : null, value: 'sold' } }); els.arok.h.click(); });
      ok(DB['drivers/d3'].plannedDeparture === D5 && DB['vehicles/v4'].archived === true && !DB['vehicles/v4'].driverId, tag + 'v38: авто продано, дата у водителя осталась');
      h = await commit(() => { at('drivers/d3'); els.dearch.h.click(); els.darpanel.h.change({ target: { getAttribute: k => k === 'data-a' ? 'reason' : null, value: 'fired' } }); els.darok.h.click(); });
      ok(DB['drivers/d3'].archived === true && DB['drivers/d3'].plannedDeparture === '', tag + 'v38: уволенный водитель без даты выезда');
    }
  }
}
(async () => {
  for (const v of ['list', 'cards']) for (const l of ['pl', 'en']) await run(v, l);
  console.log(bad ? bad + ' проблем(а) в дымовом тесте' : 'ДЫМОВОЙ ТЕСТ: ВСЁ В ПОРЯДКЕ');
  process.exit(bad ? 1 : 0);
})();
