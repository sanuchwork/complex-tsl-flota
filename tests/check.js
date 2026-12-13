// Проверка "ничего не сломалось". Запуск из корня проекта: node tests/check.js
const fs = require('fs'), vm = require('vm'); let bad = 0;
const ok = (c, m) => { if (!c) { console.log('FAIL:', m); bad++; } };
const ctx = { window: {} }; vm.createContext(ctx);
['js/config.js', 'js/i18n.js', 'js/importlib.js', 'js/fleetlib.js'].forEach(f => vm.runInContext(fs.readFileSync(f, 'utf8'), ctx));
const app = fs.readFileSync('js/app.js', 'utf8'), sw = fs.readFileSync('sw.js', 'utf8');
new vm.Script(app); new vm.Script(sw);
const D = ctx.window.TSL_I18N, C = ctx.window.TSL, S = ['fleet', 'drivers', 'protocols', 'parts', 'services'];
const keys = l => Object.keys(D[l]).sort().join();
['ru', 'pl', 'en'].forEach(l => {
  ok(keys(l) === keys('ru'), 'ключи переводов отличаются: ' + l);
  S.forEach(s => ok(D[l]['s_' + s] && D[l]['d_' + s], l + ': нет текста раздела ' + s));
});
S.forEach(s => ok(app.includes("'" + s + "'"), 'нет маршрута ' + s));
ok(app.includes("LANGS = ['pl', 'en', 'ru']"), 'порядок языков должен быть PL, EN, RU');
['ru', 'pl', 'en'].forEach(l => ok(D[l].sinceYear.includes('{y}'), l + ': нет {y} в sinceYear'));
ok(!/DateTimeFormat/.test(app.slice(app.indexOf('function home()'), app.indexOf('function section('))), 'на главной не должно быть точной даты');
// каждый t('ключ') из app.js должен существовать в переводах
(app.match(/\bt\('(\w+)'\)/g) || []).forEach(x => { const k = x.slice(3, -2); ['ru', 'pl', 'en'].forEach(l => ok(k in D[l], l + ': нет ключа ' + k)); });
ok(Number.isInteger(C.fleetCount) && C.fleetCount > 0, 'fleetCount'); ok(/^\d{4}-\d{2}-\d{2}$/.test(C.founded), 'founded');
JSON.parse(fs.readFileSync('manifest.webmanifest', 'utf8')).icons.forEach(i => ok(fs.existsSync(i.src), 'иконка ' + i.src));
(sw.match(/'[^']+\.(?:js|css|html|png|webmanifest)'/g) || []).forEach(x => ok(fs.existsSync(x.slice(1, -1)), 'sw: нет файла ' + x));
(app.match(/icons\/[\w.-]+/g) || []).forEach(p => ok(fs.existsSync(p), 'app.js: нет файла ' + p));
(fs.readFileSync('index.html', 'utf8').match(/(?:src|href)="(?!https?:|#)[^"]+"/g) || []).forEach(x => { const p = x.replace(/^(src|href)="|"$/g, ''); ok(fs.existsSync(p), 'index.html: нет файла ' + p); });
const fb = fs.readFileSync('js/firebase.js', 'utf8'), rules = fs.readFileSync('firestore.rules', 'utf8'), css = fs.readFileSync('css/style.css', 'utf8');
ok(/firebasejs\/\d+\.\d+\.\d+\//.test(fb) && !/@latest|firebasejs\/latest/.test(fb), 'версия Firebase SDK должна быть зафиксирована');
ok(fb.includes('complex-tsl-flota'), 'нет конфигурации проекта Firebase');
ok(/request\.auth != null/.test(rules) && /token\.email in \[/.test(rules), 'правила: нет проверки входа и списка почт');
ok(!/allow [^;]*:\s*if true/.test(rules), 'правила: открытый доступ запрещён');
ok(app.includes("'tsl-auth'") && app.includes("'tsl-db'"), 'app.js: нет событий входа/базы');
ok(css.includes('.guest .nav') && css.includes('.login'), 'нет стилей экрана входа');
['errEmpty', 'errNeedEmail', 'errBad', 'errMany', 'errNet', 'errGeneric', 'resetSent', 'db_ok', 'db_denied', 'db_offline', 'loginSub', 'email', 'password', 'signIn', 'forgot', 'logout', 'loading', 'authFail', 'retry'].forEach(k => ['ru', 'pl', 'en'].forEach(l => ok(D[l][k], l + ': нет ключа ' + k)));
const I = ctx.window.TSL_IMPORT, T0 = new Date(2026, 11, 12);
[['2027-02-13', 'зелёный'], ['2027-02-12', 'жёлтый'], ['2027-01-13', 'жёлтый'], ['2027-01-12', 'красный'], ['2026-12-12', 'красный'], ['2026-12-11', 'просрочен']]
  .forEach(([d, b]) => ok(I.bucket(d, T0) === b, 'границы техосмотра: ' + d + ' должно быть ' + b));
const okV = { internalNo: 1, plate: 'AB 123', makeModel: 'x', driverName: '', location: 'Baza', workStatus: '', notes: '', urgentNote: '', bodyType: 'kurnik', forwarder: '', onboardParts: '', plannedDeparture: '', noDeparture: false, adblue: 'ok', inspectionDue: '2027-01-01', tachoSeal: 'na' };
const mk = o => ({ version: 1, vehicles: [Object.assign({}, okV, o)] });
ok(I.validate(mk({})).length === 0, 'validate: корректная запись отклонена');
ok(I.validate(mk({ internalNo: 13 })).length > 0, 'validate: №13 должен отклоняться');
ok(I.validate(mk({ adblue: 'x' })).length > 0, 'validate: плохой adblue');
ok(I.validate(mk({ inspectionDue: '2027-02-30' })).length > 0, 'validate: несуществующая дата');
ok(I.validate({ version: 1, vehicles: [okV, Object.assign({}, okV, { internalNo: 2, plate: 'ab123' })] }).length > 0, 'validate: повтор рег. номера');
ok(fs.readdirSync('.').every(f => !/fleet-import/i.test(f)), 'файл с данными автопарка не должен лежать в проекте (репозиторий публичный)');
ok(/importlib/.test(sw) && /importlib/.test(fs.readFileSync('index.html', 'utf8')), 'importlib не подключён');
['imp_title', 'imp_desc', 'imp_pick', 'imp_report', 'imp_c1', 'imp_c2', 'imp_c3', 'imp_file_err', 'imp_errors', 'imp_match', 'imp_mismatch', 'imp_write', 'imp_confirm', 'imp_wait', 'imp_done', 'imp_already', 'imp_err'].forEach(k => ['ru', 'pl', 'en'].forEach(l => ok(D[l][k], l + ': нет ключа ' + k)));
const F = ctx.window.TSL_FLEET;
const A = { internalNo: 1, plate: 'GD1C206', driverName: 'Tomasz Drążkowski', forwarder: 'Kais', makeModel: 'Renault Master', location: 'W trasie', workStatus: '', adblue: 'ok', bodyType: 'twinkab', urgentNote: '', inspectionDue: '2099-01-01' };
const B = { internalNo: 2, plate: 'PK 1361K', driverName: '', forwarder: 'Patryk T', makeModel: 'Opel Movano', location: 'Stezyca', workStatus: 'repair', adblue: 'missing', bodyType: 'kurnik', urgentNote: 'x', inspectionDue: '2025-08-28' };
const m = (v, q, f) => F.matches(v, { q: q || '', f: f || {} });
ok(m(A, 'drazkowski') && m(A, 'tomasz dr') && m(A, 'gd1c') && !m(B, 'gd1c'), 'поиск: имя без польских букв, части, номер');
ok(m(B, 'pk1361') && m(B, 'PK 1361') && m(A, 'kais') && !m(B, 'kais') && m(A, 'master'), 'поиск: номер без пробелов, экспедитор, марка');
ok(m(A, '', { status: 'none' }) && !m(B, '', { status: 'none' }) && m(B, '', { status: 'repair' }), 'фильтр: рабочий статус');
ok(m(B, '', { adblue: 'missing' }) && !m(A, '', { adblue: 'missing' }) && m(B, '', { insp: 'overdue' }) && m(A, '', { insp: 'green' }), 'фильтр: AdBlue и техосмотр');
ok(m(B, '', { urgent: true }) && !m(A, '', { urgent: true }) && m(B, '', { nodriver: true }) && !m(A, '', { nodriver: true }) && m(B, '', { loc: 'Stezyca' }) && m(A, '', { body: 'twinkab', fwd: 'Kais' }), 'фильтры: замечание, без водителя, где, кузов, экспедитор');
ok(F.sorted([A, B], 'insp')[0] === B && F.sorted([B, A], 'no')[0] === A, 'сортировка');
ok(I.level('2027-01-12', T0) === 'red' && I.level('2027-01-13', T0) === 'yellow' && I.level('2027-02-13', T0) === 'green' && I.level('2026-12-11', T0) === 'overdue', 'level: границы');
['f_search', 'f_view', 'f_list', 'f_cards', 'f_filters', 'f_reset', 'f_sort', 'f_sort_no', 'f_sort_insp', 'f_all', 'f_loc', 'f_status', 'f_insp', 'f_body', 'f_fwd', 'f_urgent', 'f_nodriver', 'f_count', 'f_empty', 'f_nodata', 'f_error',
  'a_ok', 'a_missing', 'i_green', 'i_yellow', 'i_red', 'i_overdue', 'insp_in', 'insp_over', 'today', 'days', 'ws_repair', 'ws_service', 'ws_ready', 'ws_none', 'ts_yes', 'ts_no', 'ts_na', 'dep_none',
  'l_driver', 'l_fwd', 'l_loc', 'l_status', 'l_dep', 'l_insp', 'l_tacho', 'l_parts', 'l_notes', 'l_urgent', 'l_no', 'l_photo'].forEach(k => ['ru', 'pl', 'en'].forEach(l => ok(D[l][k], l + ': нет ключа ' + k)));
ok(/fleetlib/.test(sw) && /fleetlib/.test(fs.readFileSync('index.html', 'utf8')), 'fleetlib не подключён');
ok(!/href="#\/import"/.test(app), 'в интерфейсе не должно быть ссылки на импорт');
ok(app.includes("blaszak_winda: 'Blaszak + winda'") && /blaszak_winda/.test(fs.readFileSync('js/importlib.js', 'utf8')), 'класс Blaszak + winda не добавлен');
ok(/\.cards\{[^}]*grid-template-columns:minmax\(0,1fr\)/.test(css) && /min-width:640px\)\{\.cards\{grid-template-columns:repeat\(2,minmax\(0,1fr\)\)/.test(css), 'сетка карточек: 1 колонка, от 640px 2 колонки');
ok(!/imp_link/.test(app) && !/imp_link/.test(fs.readFileSync('js/i18n.js', 'utf8')), 'остатки кнопки импорта (imp_link)');
const P = ctx.window.TSL_PHOTO, ph = fs.readFileSync('js/photolib.js', 'utf8');
ctx.window.TSL_PHOTO = undefined; vm.runInContext(ph, ctx); const P2 = ctx.window.TSL_PHOTO;
ok(P2.isSafe('data:image/jpeg;base64,AAAA') && !P2.isSafe('javascript:alert(1)') && !P2.isSafe('data:image/svg+xml;base64,AAAA') && !P2.isSafe('data:image/jpeg;base64,AA"onerror="x') && !P2.isSafe(null), 'photolib: проверка адреса картинки');
ok(P2.fitSize(4000, 3000, 1280).w === 1280 && P2.fitSize(4000, 3000, 1280).h === 960 && P2.fitSize(300, 200, 1280).w === 300, 'photolib: размеры');
ok(!/firebase-storage/.test(fb) && !/firebase-storage/.test(app), 'фото не должны использовать Firebase Storage (платный тариф)');
ok(/photolib/.test(sw) && /photolib/.test(fs.readFileSync('index.html', 'utf8')), 'photolib не подключён');
['ph_add', 'ph_replace', 'ph_del', 'ph_wait', 'ph_done', 'ph_deleted', 'ph_confirm_del', 'ph_format', 'ph_big', 'ph_err'].forEach(k => ['ru', 'pl', 'en'].forEach(l => ok(D[l][k], l + ': нет ключа ' + k)));
['e_edit', 'e_save', 'e_cancel', 'e_saved', 'e_nochange', 'e_err', 'e_confirm_cancel', 'e_req_plate', 'e_req_insp', 'e_dup', 'e_sec_main', 'e_sec_state', 'e_sec_docs', 'e_sec_notes', 'l_plate', 'l_model', 'l_body', 'h_title', 'h_empty']
  .forEach(k => ['ru', 'pl', 'en'].forEach(l => ok(D[l][k], l + ': нет ключа ' + k)));
ok(/getDocs/.test(fb) && /orderBy/.test(fb) && app.includes("'history'"), 'история изменений не подключена');
['a_add', 'a_title', 'a_save', 'a_added', 'a_unset', 'e_no', 'e_dup_arch', 'h_created', 'f_archive', 'f_back_active', 'ar_btn', 'ar_title', 'ar_text', 'ar_reason', 'ar_note', 'ar_pick', 'ar_req', 'ar_confirm',
  'ar_sold', 'ar_scrapped', 'ar_accident', 'ar_other', 'ar_done', 'ar_banner', 'ar_active', 'ar_restore', 'ar_restore_confirm', 'ar_restored', 'l_archive'].forEach(k => ['ru', 'pl', 'en'].forEach(l => ok(D[l][k], l + ': нет ключа ' + k)));
ok(!/\.delete\(\s*fs\.doc\([^)]*'vehicles'/.test(app) && !/b\.delete\([^)]*vehicles/.test(app), 'автомобили не должны удаляться из базы (только архив)');
ok(app.includes('archived: true') && app.includes('archived: del'), 'архив и возврат не подключены');
console.log(bad ? bad + ' проблем(а)' : 'ВСЁ В ПОРЯДКЕ'); process.exit(bad ? 1 : 0);
