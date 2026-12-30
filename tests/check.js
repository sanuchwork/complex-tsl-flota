// Проверка "ничего не сломалось". Запуск из корня проекта: node tests/check.js
const fs = require('fs'), vm = require('vm'); let bad = 0;
const ok = (c, m) => { if (!c) { console.log('FAIL:', m); bad++; } };
const ctx = { window: {} }; vm.createContext(ctx);
['js/config.js', 'js/i18n.js', 'js/importlib.js', 'js/fleetlib.js', 'js/notelib.js', 'js/driverlib.js', 'js/assignlib.js', 'js/servicelib.js', 'js/partslib.js', 'js/protolib.js', 'js/zlecenielib.js', 'js/protodoc.js', 'js/ziplib.js', 'js/backuplib.js'].forEach(f => vm.runInContext(fs.readFileSync(f, 'utf8'), ctx));
const app = fs.readFileSync('js/app.js', 'utf8'), sw = fs.readFileSync('sw.js', 'utf8');
new vm.Script(app); new vm.Script(sw);
const D = ctx.window.TSL_I18N, C = ctx.window.TSL, S = ['fleet', 'drivers', 'protocols', 'parts', 'services'];
const keys = l => Object.keys(D[l]).sort().join();
['pl', 'en'].forEach(l => {
  ok(keys(l) === keys('pl'), 'ключи переводов отличаются: ' + l);
  S.forEach(s => ok(D[l]['s_' + s] && D[l]['d_' + s], l + ': нет текста раздела ' + s));
});
S.forEach(s => ok(app.includes("'" + s + "'"), 'нет маршрута ' + s));
ok(app.includes("LANGS = ['pl', 'en']") && !D.ru, 'языки: только PL и EN');
['pl', 'en'].forEach(l => ok(D[l].sinceYear.includes('{y}'), l + ': нет {y} в sinceYear'));
ok(!/DateTimeFormat/.test(app.slice(app.indexOf('function home()'), app.indexOf('function section('))), 'на главной не должно быть точной даты');
// каждый t('ключ') из app.js должен существовать в переводах
(app.match(/\bt\('(\w+)'\)/g) || []).forEach(x => { const k = x.slice(3, -2); ['pl', 'en'].forEach(l => ok(k in D[l], l + ': нет ключа ' + k)); });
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
['errEmpty', 'errNeedEmail', 'errBad', 'errMany', 'errNet', 'errGeneric', 'resetSent', 'db_ok', 'db_denied', 'db_offline', 'loginSub', 'email', 'password', 'signIn', 'forgot', 'logout', 'loading', 'authFail', 'retry'].forEach(k => ['pl', 'en'].forEach(l => ok(D[l][k], l + ': нет ключа ' + k)));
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
['imp_title', 'imp_desc', 'imp_pick', 'imp_report', 'imp_c1', 'imp_c2', 'imp_c3', 'imp_file_err', 'imp_errors', 'imp_match', 'imp_mismatch', 'imp_write', 'imp_confirm', 'imp_wait', 'imp_done', 'imp_already', 'imp_err'].forEach(k => ['pl', 'en'].forEach(l => ok(D[l][k], l + ': нет ключа ' + k)));
const F = ctx.window.TSL_FLEET;
const A = { internalNo: 1, plate: 'GD1C206', driverName: 'Tomasz Źródłowski', forwarder: 'Alfa', makeModel: 'Renault Master', location: 'W trasie', workStatus: '', adblue: 'ok', bodyType: 'twinkab', urgentNote: '', inspectionDue: '2099-01-01' };
const B = { internalNo: 2, plate: 'PK 1361K', driverName: '', forwarder: 'Spedytor B', makeModel: 'Opel Movano', location: 'Stezyca', workStatus: 'repair', adblue: 'missing', bodyType: 'kurnik', urgentNote: 'x', inspectionDue: '2025-08-28' };
const m = (v, q, f) => F.matches(v, { q: q || '', f: f || {} });
ok(m(A, 'zrodlowski') && m(A, 'tomasz zr') && m(A, 'gd1c') && !m(B, 'gd1c'), 'поиск: имя без польских букв, части, номер');
ok(m(B, 'pk1361') && m(B, 'PK 1361') && m(A, 'alfa') && !m(B, 'alfa') && m(A, 'master'), 'поиск: номер без пробелов, экспедитор, марка');
ok(m(A, '', { status: 'none' }) && !m(B, '', { status: 'none' }) && m(B, '', { status: 'repair' }), 'фильтр: рабочий статус');
ok(m(B, '', { adblue: 'missing' }) && !m(A, '', { adblue: 'missing' }) && m(B, '', { insp: 'overdue' }) && m(A, '', { insp: 'green' }), 'фильтр: AdBlue и техосмотр');
ok(m(B, '', { urgent: true }) && !m(A, '', { urgent: true }) && m(B, '', { nodriver: true }) && !m(A, '', { nodriver: true }) && m(B, '', { loc: 'Stezyca' }) && m(A, '', { body: 'twinkab', fwd: 'Alfa' }), 'фильтры: замечание, без водителя, где, кузов, экспедитор');
{ // «Сейчас»: каждая машина ровно в одной группе, фильтр даёт столько же, сколько нижняя строка
  const L = [A, B, { location: ' w TRASIE ', driverName: '' }, { location: 'Baza', driverId: 'd1', driverName: 'X' }, { location: 'ASO', driverName: 'Bez karty' }, { location: '', driverName: '  ' }, { location: 'Wtrasie', driverName: '' }];
  ok(L.map(F.now).join() === 'route,none,route,idle,idle,none,none', 'сейчас: группы авто');
  const cnt = { route: 0, idle: 0, none: 0 }; L.forEach(v => cnt[F.now(v)]++);
  ok(['route', 'idle', 'none'].every(k => L.filter(v => m(v, '', { now: k })).length === cnt[k]) && cnt.route + cnt.idle + cnt.none === L.length, 'сейчас: фильтр совпадает с числами строки');
  ['f_now', 'fb_route', 'fb_idle', 'fb_none'].forEach(k => ['pl', 'en'].forEach(l => ok(D[l][k], l + ': нет ' + k))); }
ok(F.sorted([A, B], 'insp')[0] === B && F.sorted([B, A], 'no')[0] === A, 'сортировка');
ok(I.level('2027-01-12', T0) === 'red' && I.level('2027-01-13', T0) === 'yellow' && I.level('2027-02-13', T0) === 'green' && I.level('2026-12-11', T0) === 'overdue', 'level: границы');
['f_search', 'f_view', 'f_list', 'f_cards', 'f_filters', 'f_reset', 'f_sort', 'f_sort_no', 'f_sort_insp', 'f_all', 'f_loc', 'f_status', 'f_insp', 'f_body', 'f_fwd', 'f_urgent', 'f_nodriver', 'f_count', 'f_empty', 'f_nodata', 'f_error',
  'a_ok', 'a_missing', 'i_green', 'i_yellow', 'i_red', 'i_overdue', 'insp_in', 'insp_over', 'today', 'days', 'ws_repair', 'ws_service', 'ws_ready', 'ws_none', 'ts_yes', 'ts_no', 'ts_na', 'dep_none',
  'l_driver', 'l_fwd', 'l_loc', 'l_status', 'l_dep', 'l_insp', 'l_tacho', 'l_parts', 'l_notes', 'l_urgent', 'l_no', 'l_photo'].forEach(k => ['pl', 'en'].forEach(l => ok(D[l][k], l + ': нет ключа ' + k)));
ok(/fleetlib/.test(sw) && /fleetlib/.test(fs.readFileSync('index.html', 'utf8')), 'fleetlib не подключён');
ok(!/href="#\/import"/.test(app), 'в интерфейсе не должно быть ссылки на импорт');
ok(app.includes("blaszak_winda: 'Blaszak + winda'") && /blaszak_winda/.test(fs.readFileSync('js/importlib.js', 'utf8')), 'класс Blaszak + winda не добавлен');
ok(/\.cards\{display:grid;grid-template-columns:minmax\(0,1fr\)/.test(css) && /min-width:640px\)\{\.cards\{grid-template-columns:repeat\(auto-fill,minmax\(max\(min\(320px/.test(css), 'сетка карточек: 1 колонка, от 640px 2, на широком экране 3');
ok(!/imp_link/.test(app) && !/imp_link/.test(fs.readFileSync('js/i18n.js', 'utf8')), 'остатки кнопки импорта (imp_link)');
const P = ctx.window.TSL_PHOTO, ph = fs.readFileSync('js/photolib.js', 'utf8');
ctx.window.TSL_PHOTO = undefined; vm.runInContext(ph, ctx); const P2 = ctx.window.TSL_PHOTO;
ok(P2.isSafe('data:image/jpeg;base64,AAAA') && !P2.isSafe('javascript:alert(1)') && !P2.isSafe('data:image/svg+xml;base64,AAAA') && !P2.isSafe('data:image/jpeg;base64,AA"onerror="x') && !P2.isSafe(null), 'photolib: проверка адреса картинки');
ok(P2.fitSize(4000, 3000, 1280).w === 1280 && P2.fitSize(4000, 3000, 1280).h === 960 && P2.fitSize(300, 200, 1280).w === 300, 'photolib: размеры');
ok(!/firebase-storage/.test(fb) && !/firebase-storage/.test(app), 'фото не должны использовать Firebase Storage (платный тариф)');
ok(/photolib/.test(sw) && /photolib/.test(fs.readFileSync('index.html', 'utf8')), 'photolib не подключён');
['ph_add', 'ph_replace', 'ph_del', 'ph_wait', 'ph_done', 'ph_deleted', 'ph_confirm_del', 'ph_format', 'ph_big', 'ph_err'].forEach(k => ['pl', 'en'].forEach(l => ok(D[l][k], l + ': нет ключа ' + k)));
['e_edit', 'e_save', 'e_cancel', 'e_saved', 'e_nochange', 'e_err', 'e_confirm_cancel', 'e_req_plate', 'e_req_insp', 'e_dup', 'e_sec_main', 'e_sec_state', 'e_sec_docs', 'e_sec_notes', 'l_plate', 'l_model', 'l_body', 'h_title', 'h_empty']
  .forEach(k => ['pl', 'en'].forEach(l => ok(D[l][k], l + ': нет ключа ' + k)));
ok(/getDocs/.test(fb) && /orderBy/.test(fb) && app.includes("'history'"), 'история изменений не подключена');
['a_add', 'a_title', 'a_save', 'a_added', 'a_unset', 'e_no', 'e_dup_arch', 'h_created', 'f_archive', 'f_back_active', 'ar_btn', 'ar_title', 'ar_text', 'ar_reason', 'ar_note', 'ar_pick', 'ar_req', 'ar_confirm',
  'ar_sold', 'ar_scrapped', 'ar_accident', 'ar_other', 'ar_done', 'ar_banner', 'ar_active', 'ar_restore', 'ar_restore_confirm', 'ar_restored', 'l_archive'].forEach(k => ['pl', 'en'].forEach(l => ok(D[l][k], l + ': нет ключа ' + k)));
ok(!/\.delete\(\s*fs\.doc\([^)]*'vehicles'/.test(app) && !/b\.delete\([^)]*vehicles/.test(app), 'автомобили не должны удаляться из базы (только архив)');
ok(app.includes('archived: true') && app.includes('archived: del'), 'архив и возврат не подключены');

// ---- водители ----
const DL = ctx.window.TSL_DRIVERS, ymd = (y, m, d) => y + '-' + String(m).padStart(2, '0') + '-' + String(d).padStart(2, '0');
ok(DL && DL.CIT.join() === 'PL,UA,BY', 'водители: гражданства PL, UA, BY');
const mo = (a, b) => DL.months(a, b);
ok(mo('2026-12-01', '2026-12-15') === 0 && mo('2026-11-15', '2026-12-15') === 1 && mo('2026-10-16', '2026-12-15') === 1 && mo('2026-10-15', '2026-12-15') === 2, 'стаж: границы месяцев');
ok(mo('2025-08-15', '2026-12-15') === 16 && mo('2025-12-15', '2026-12-14') === 11 && mo('2025-12-15', '2026-12-15') === 12 && mo('2024-12-15', '2026-12-15') === 24, 'стаж: годы и месяцы');
ok(mo('2026-01-31', '2026-02-28') === 1 && mo('2026-01-31', '2026-02-27') === 0 && mo('2026-12-20', '2026-12-15') === 0 && mo('bad', '2026-12-15') === null, 'стаж: конец месяца, будущая дата, плохая дата');
// склонения и тексты стажа (как в app.js)
const plr = (lg, n, f) => f[new Intl.PluralRules(lg).select(n)] || f.other;
const sen = (lg, m) => { const T = D[lg]; if (m < 1) return T.dr_lt1; const y = Math.floor(m / 12), r = m % 12, o = []; if (y) o.push(y + ' ' + plr(lg, y, T.dr_yr)); if (r) o.push(r + ' ' + plr(lg, r, T.dr_mo)); return o.join(' '); };
const exp = { pl: { 0: 'mniej niż miesiąc', 1: '1 miesiąc', 2: '2 miesiące', 5: '5 miesięcy', 12: '1 rok', 16: '1 rok 4 miesiące', 24: '2 lata', 60: '5 lat', 265: '22 lata 1 miesiąc' },
  en: { 0: 'less than a month', 1: '1 month', 2: '2 months', 12: '1 year', 16: '1 year 4 months', 24: '2 years' } };
Object.keys(exp).forEach(lg => Object.keys(exp[lg]).forEach(m => ok(sen(lg, +m) === exp[lg][m], 'стаж ' + lg + ' ' + m + ': «' + sen(lg, +m) + '» вместо «' + exp[lg][m] + '»')));
ok(DL.phoneOk('+48600100300') && DL.phoneOk('+375 29 123 45 67') && DL.phoneOk('+380501234567') && !DL.phoneOk('48600100300') && !DL.phoneOk('+48') && !DL.phoneOk('+48 abc') && !DL.phoneOk('') && !DL.phoneOk('0048600100300'), 'телефон: проверка «+»');
ok(DL.phoneShow('+48600100300') === '+48 600 100 300' && DL.phoneShow('+375291234567') === '+375 29 123 45 67' && DL.cleanPhone(' +48 (600) 100-300 ') === '+48600100300', 'телефон: формат показа и очистка');
const dA = { id: 'd1', name: 'Dariusz Testowy', phone: '+48600100300', hireDate: '2020-01-10', citizenship: 'BY', status: 'active' }, dB = { id: 'd2', name: 'Łukasz Żak', phone: '+380501234567', hireDate: '2023-05-01', citizenship: 'UA', status: 'sick' }, dC = { id: 'd3', name: 'Adam Nowak', phone: '+48600100200', hireDate: '', citizenship: 'PL', status: 'flota' };
const dm = (d, q, f) => DL.matches(d, { q: q || '', f: f || {} });
ok(dm(dB, 'lukasz zak') && dm(dB, 'ŁUKASZ') && dm(dA, 'testo') && !dm(dB, 'testo') && dm(dA, '600 100') && dm(dA, '+48600') && !dm(dB, '600100'), 'водители: поиск по имени (без польских букв) и телефону');
ok(dm(dA, '', { cit: 'BY' }) && !dm(dB, '', { cit: 'BY' }) && dm(dB, '', { status: 'sick' }) && !dm(dA, '', { status: 'sick' }) && dm(dC, '', { cit: 'PL', status: 'flota' }), 'водители: фильтры');
const nm = l => l.map(x => x.id).join();
ok(nm(DL.sorted([dB, dC, dA], 'name')) === 'd3,d1,d2', 'водители: сортировка по имени А→Я');
ok(nm(DL.sorted([dB, dC, dA], 'sen_desc')) === 'd1,d2,d3' && nm(DL.sorted([dB, dC, dA], 'sen_asc')) === 'd2,d1,d3', 'водители: сортировка по стажу в обе стороны, без даты в конце');
const mkD = o => ({ version: 1, drivers: [Object.assign({ id: 'd1', name: 'Adam Nowak', phone: '+48600100200', hireDate: '2020-01-10', citizenship: 'PL', status: 'active' }, o)] });
ok(DL.validate(mkD({})).length === 0, 'validate водителей: корректная запись отклонена');
[{ phone: '48600100200' }, { phone: '+48 600 100 200' }, { name: ' Adam  Nowak' }, { name: '' }, { hireDate: '2020-02-30' }, { hireDate: '' }, { citizenship: 'DE' }, { status: 'fired' }, { id: 'x1' }].forEach(o => ok(DL.validate(mkD(o)).length > 0, 'validate водителей: должна отклоняться ' + JSON.stringify(o)));
ok(DL.validate({ version: 1, drivers: [mkD({}).drivers[0], { id: 'd2', name: 'adam nowak', phone: '+48600100201', hireDate: '2020-01-10', citizenship: 'PL', status: 'active' }] }).length > 0, 'validate водителей: повтор имени');
ok(DL.validate({ version: 1, drivers: [] }).length > 0 && DL.validate(null).length > 0, 'validate водителей: пустой файл');
const SM = DL.summarize([{ id: 'd1', name: 'A B', phone: '+48600100200', hireDate: '2020-01-10', citizenship: 'PL', status: 'flota', importRaw: { A: 'A  B', B: '48600100200' }, fixes: ['status'] }]);
ok(SM['всего'] === 1 && SM['статус: flota'] === 1 && SM['телефон: «+» восстановлен'] === 1 && SM['имя: убраны лишние пробелы'] === 1 && SM['исправлено по указанию: status'] === 1, 'summarize водителей');
ok(fs.readdirSync('.').every(f => !/drivers-import/i.test(f)), 'файл с данными водителей не должен лежать в проекте (репозиторий публичный)');
ok(/driverlib/.test(sw) && /driverlib/.test(fs.readFileSync('index.html', 'utf8')), 'driverlib не подключён');
ok(!/\.delete\(\s*fs\.doc\([^)]*'drivers'/.test(app) && !/b\.delete\([^)]*drivers/.test(app) && !/batch\.delete/.test(app), 'водители не должны удаляться из базы (только архив)');
ok(app.includes("'importDrivers'") && app.includes("archived: true") && /dismissalDate: date/.test(app), 'импорт-замок и архив с датой увольнения подключены');
ok(!/tel:' \+ [^;]*\.click|location\.href\s*=\s*['"]tel/.test(app), 'звонок только по нажатию на ссылку, без автозвонка');
ok(/id="dcall" href="tel:/.test(app) && /isMobile\(\) \?/.test(app), 'кнопка «Позвонить» только на телефоне');
ok(['dr_mo', 'dr_yr'].every(k => ['pl', 'en'].every(l => typeof D[l][k] === 'object')), 'склонения месяцев и лет');
['dr_search', 'dr_sort_name', 'dr_sort_desc', 'dr_sort_asc', 'dr_cit', 'dr_status', 'dr_nodata', 'dr_error', 'dr_none', 'dr_st_active', 'dr_st_flota', 'dr_st_sick', 'dr_st_leave', 'c_PL', 'c_UA', 'c_BY', 'dr_sen', 'dr_lt1', 'dr_name', 'dr_phone', 'dr_hire', 'dr_notes', 'dr_dismiss',
  'dr_add', 'dr_add_title', 'dr_added', 'dr_save_new', 'dr_copy', 'dr_copied', 'dr_copy_fail', 'dr_call', 'dr_phone_hint', 'dr_req_name', 'dr_req_phone', 'dr_req_hire', 'dr_req_cit', 'dr_dup', 'dr_dup_arch', 'dr_status_hint', 'dr_arch_btn', 'dr_arch_title', 'dr_arch_text', 'dr_arch_hint',
  'dr_reason', 'dr_pick', 'dr_ar_fired', 'dr_ar_resigned', 'dr_ar_other', 'dr_ar_date', 'dr_ar_req_date', 'dr_ar_confirm', 'dr_ar_done', 'dr_ar_banner', 'dr_ar_restore', 'dr_ar_restore_confirm', 'dr_ar_restored', 'dr_archive', 'dr_back_active', 'dr_sen_to', 'dr_load_file', 'dr_imp_title', 'dr_imp_desc', 'dr_imp_confirm', 'dr_imp_done', 'dr_imp_already']
  .forEach(k => ['pl', 'en'].forEach(l => ok(D[l][k], l + ': нет ключа ' + k)));
// закрепление авто за водителями
const AS = ctx.window.TSL_ASSIGN, idx = fs.readFileSync('index.html', 'utf8');
ok(/assignlib/.test(sw) && /assignlib/.test(idx) && idx.indexOf('assignlib') < idx.indexOf('js/app.js'), 'assignlib не подключён или подключён после app.js');
ok(/\bwhere\b/.test(fb), 'firebase.js: нет where для истории закреплений');
const DS = [{ id: 'd1', name: 'Adam Nowak' }, { id: 'd2', name: 'Łukasz Żak' }, { id: 'd3', name: 'Jan Kowalski' }, { id: 'd4', name: 'Jan  Kowalski', archived: true }, { id: 'd5', name: 'Piotr Lis' }, { id: 'd6', name: 'Piotr Lis' }];
ok(AS.candidates('nowak adam', DS).join() === 'd1' && AS.candidates('Lukasz Zak', DS).join() === 'd2', 'связка: имя в другом порядке и без польских букв');
ok(AS.candidates('Jan Kowalski', DS).join() === 'd3', 'связка: архивный водитель не предлагается');
ok(AS.candidates('Tomasz', DS).length === 0 && AS.candidates('', DS).length === 0 && AS.candidates('Adam', DS).length === 0, 'связка: неполное имя не угадывается');
const VS = [{ id: 'v1', internalNo: 1, plate: 'A1', driverName: 'Adam Nowak' }, { id: 'v2', internalNo: 2, plate: 'A2', driverName: 'Piotr Lis' }, { id: 'v3', internalNo: 3, plate: 'A3', driverName: 'adam nowak' },
  { id: 'v4', internalNo: 4, plate: 'A4', driverName: 'Jan Kowalski', driverId: 'd3' }, { id: 'v5', internalNo: 5, plate: 'A5', driverName: '' }, { id: 'v6', internalNo: 6, plate: 'A6', driverName: 'Łukasz Żak', archived: true }];
const LR = AS.autoLink(VS, DS), byV = id => LR.filter(r => r.vehicleId === id)[0];
ok(LR.map(r => r.vehicleId).join() === 'v1,v2,v3', 'связка: только активные авто с текстом и без связи');
ok(byV('v1').state === 'dup' && byV('v3').state === 'dup' && !byV('v1').pick, 'связка: один водитель на двух авто - не выбирается сам');
ok(byV('v2').state === 'need' && byV('v2').cands.length === 2 && !byV('v2').pick, 'связка: двое с одинаковым именем - выбирает человек');
ok(AS.autoLink([{ id: 'v9', plate: 'B', driverName: 'Jan Kowalski' }], DS.map(d => d.id === 'd3' ? Object.assign({ vehicleId: 'v4' }, d) : d))[0].state === 'dup', 'связка: водитель уже на другом авто - не выбирается сам');
ok(AS.autoLink([{ id: 'v9', plate: 'B', driverName: 'Łukasz Żak' }], DS)[0].pick === 'd2', 'связка: однозначное совпадение выбрано');
ok(AS.dupPicks({ v1: 'd1', v2: 'd1', v3: '__clear', v4: '__clear', v5: '' }).join() === 'd1', 'связка: повтор водителя найден, «убрать» и «пропустить» не считаются');
ok(AS.canClose('', '2020-01-01') && AS.canClose('2026-12-01', '2026-12-01') && !AS.canClose('2026-12-02', '2026-12-01'), 'закрытие периода: не раньше начала');
const H = AS.sorted([{ id: 'a', from: '2026-01-01', to: '2026-02-01' }, { id: 'b', from: '', fromUnknown: true, to: '2025-12-31' }, { id: 'c', from: '2026-02-01', to: '' }, { id: 'd', from: '2026-03-01', to: '', void: true }]);
ok(H.map(x => x.id).join() === 'c,d,a,b', 'история: текущий сверху, затем новые, «с начала учёта» внизу');
ok(AS.days('2026-12-01', '2026-12-15') === 14 && AS.days('2026-03-28', '2026-03-30') === 2, 'дни периода (в том числе через смену времени)');
const as_keys = Object.keys(D.pl).filter(k => /^(as|lk)_/.test(k));
ok(as_keys.length >= 40, 'тексты закреплений');
(app.match(/t\('((?:as|lk)_\w+)'/g) || []).forEach(x => { const k = x.slice(3, -1); ['pl', 'en'].forEach(l => ok(D[l][k], l + ': нет ключа ' + k)); });
ok(!/'driverName', t\('l_driver'\), einp/.test(app), 'водитель не редактируется текстом в форме авто');

ok(m({ plate: 'X1', servicePhone: '+48600100200' }, '600 100') && !m({ plate: 'X1', servicePhone: '+48600100200' }, '999 100') && !m({ plate: 'X1' }, '600100'), 'автопарк: поиск по служебному номеру');
['l_sphone', 'e_req_sphone', 's_add_phone', 'l_ext1', 'l_ext2', 'f_ext', 'f_ext_none', 'f_sort_ext', 'e_req_ext', 'n_title', 'n_new', 'n_none', 'n_insp', 'n_ext1', 'n_ext2', 'n_ext12', 'n_overdue', 'n_red', 'n_yellow', 'n_badge', 'dup_v', 'dup_d', 'dup_arch', 'dup_open', 'dup_force', 'dup_hint'].forEach(k => ['pl', 'en'].forEach(l => ok(D[l][k], l + ': нет ключа ' + k)));
ok(!('info' in C) && !/\+48|NIP|@/.test(fs.readFileSync('js/config.js', 'utf8').replace(/\/\/.*$/gm, '')), 'телефоны, NIP и почта фирмы не должны быть в открытом коде (они в базе, meta/company)');
['pl', 'en'].forEach(l => ok(D[l].ours, l + ': нет ключа ours'));
ok(/\.ours\{display:none\}/.test(css) && /min-width:900px\)\{\s*\.ours\{display:block/.test(css), 'Наши данные: скрыто на телефоне, видно там, где есть боковая панель');
{ // v41: кадр фото
  const R = P2.cropRect, near = (a, b) => Math.abs(a - b) < 0.01;
  let r = R(1600, 1200, null); ok(r.x === 0 && r.y === 0 && r.w === 1600 && r.h === 1200 && r.s === 1, 'v41: без кадра фото целиком');
  r = R(1200, 1600, { s: 1 }); ok(near(r.w, 1200) && near(r.h, 1600) && near(r.fw, 1600 * 4 / 3), 'v41: вертикальное фото тоже целиком');
  r = R(1600, 1200, { s: 2, cx: 0, cy: 1 }); ok(near(r.x, 0) && near(r.y, 600) && near(r.w, 800) && near(r.h, 600), 'v41: кадр не выходит за край фото');
  r = R(1600, 1200, { s: 99, cx: NaN }); ok(r.s === P2.MAXZ && r.cx === 0.5, 'v41: увеличение ограничено, мусор не ломает кадр');
  ['ph_crop', 'ph_crop_hint', 'ph_zoomlvl', 'ph_whole', 'ph_crop_done', 'ph_changed'].forEach(k => ['pl', 'en'].forEach(l => ok(D[l][k], l + ': нет ключа ' + k)));
}
{ // v40: огнетушители, уведомления, чей номер
  const N = ctx.window.TSL_NOTES, F = ctx.window.TSL_FLEET, T = new Date(2027, 0, 1), day = n => { const d = new Date(2027, 0, 1 + n); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const L = (a, o) => N.list([Object.assign({ id: 'v1', internalNo: 1 }, a)].concat(o || []), T);
  ok([63, 62, 32, 31, 0, -1].map(n => (L({ inspectionDue: day(n) })[0] || {}).level || '').join() === ',yellow,yellow,red,red,overdue', 'v40: ступени 62 / 31 / просрочено');
  ok(L({ ext1Due: day(40), ext2Due: day(40) }).map(x => x.kind).join() === 'ext12' && L({ ext1Due: day(40), ext2Due: day(10) }).map(x => x.kind + x.level).join() === 'ext2red,ext1yellow', 'v40: одинаковые даты - одно уведомление, срочное сверху');
  ok(!L({ archived: true, inspectionDue: day(1) }).length && !L({}).length, 'v40: архив и пустые даты без уведомлений');
  const y = L({ inspectionDue: day(62) }), seen = y.map(x => x.key), r = N.list([{ id: 'v1', inspectionDue: day(62) }], new Date(2027, 1, 1));
  ok(!N.fresh(y, seen).length && r[0].days === 31 && N.fresh(r, seen).length === 1 && N.worst(y) === 'warn' && N.worst(r) === 'bad' && N.worst([]) === '', 'v40: прочитанное жёлтое снова новое, когда стало красным');
  ok(F.extDue({ ext1Due: '2028-01-01', ext2Due: '2027-05-01' }) === '2027-05-01' && F.extDue({}) === '', 'v40: ближайшая дата огнетушителя');
  ok(F.matches({ ext1Due: day(400) }, { f: { ext: 'none' } }, T) && !F.matches({ ext1Due: day(1), ext2Due: day(1) }, { f: { ext: 'none' } }, T) && F.matches({ ext1Due: day(20), ext2Due: day(400) }, { f: { ext: 'red' } }, T), 'v40: фильтр огнетушителей');
  ok(F.sorted([{ internalNo: 1 }, { internalNo: 2, ext2Due: day(9) }], 'ext').map(x => x.internalNo).join() === '2,1', 'v40: сортировка по огнетушителям');
  const O = [{ id: 'a', p: '+48 600', archived: true }, { id: 'b', p: '+48600' }];
  ok(F.phoneOwner('+48 6 00', O, 'p', '').id === 'b' && F.phoneOwner('+48600', O, 'p', 'b').id === 'a' && !F.phoneOwner('', O, 'p', ''), 'v40: чей номер');
}
// ---- сервисы ----
const SL = ctx.window.TSL_SERVICES, idx2 = fs.readFileSync('index.html', 'utf8');
ok(/servicelib/.test(sw) && /servicelib/.test(idx2) && idx2.indexOf('servicelib') < idx2.indexOf('js/app.js'), 'servicelib не подключён или подключён после app.js');
ok(SL.cleanPhone('0033 6 39 98 15 23') === '+33639981523' && SL.phoneOk('+48 58 575 55 55') && !SL.phoneOk('600 200 300') && !SL.phoneOk('+48 12'), 'сервисы: телефоны (00 → +, нужен код страны)');
ok(SL.phoneShow('+33639981523') === '+33 6 39 98 15 23' && SL.phoneShow('+48600200500') === '+48 600 200 500', 'сервисы: вид номера');
ok(JSON.stringify(SL.phoneList('+48 1, +48 2;\n0033 3')) === '["+481","+482","+333"]', 'сервисы: список телефонов');
ok(SL.coordsOk('54.3520, 18.6466') && SL.coordsOk('-33.9,151.2') && !SL.coordsOk('95,10') && !SL.coordsOk('abc') && !SL.coordsOk(''), 'сервисы: координаты');
ok(SL.mapQuery({ address: '972 Route des Vignobles', city: '71680 Crêches-sur-Saône', country: 'FR' }) === '972 Route des Vignobles, 71680 Crêches-sur-Saône, France', 'сервисы: адрес для карты');
ok(SL.mapQuery({ address: 'x', city: 'y', country: 'PL', coords: '54.1, 18.2' }) === '54.1,18.2' && SL.mapQuery({ country: 'PL' }) === '', 'сервисы: карта по координатам; без адреса карты нет');
{ // v39: «Поделиться» местом сервиса
  const a = SL.shareData({ name: 'Alfa', address: 'ul. Testowa 1', city: 'Gdańsk', country: 'PL', review: 'sekret', contacts: [{ phones: ['+48600100200'] }] }, '');
  ok(a.title === 'Alfa' && a.text === 'Alfa\nul. Testowa 1, Gdańsk' && a.url === 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('ul. Testowa 1, Gdańsk, Poland'), 'v39: сообщение: название, адрес, метка; без отзыва и телефонов');
  ok(SL.shareData({ name: 'G', city: 'Lyon', country: 'FR', coords: '45.75, 4.85' }, 'Francja').url.endsWith('query=45.75%2C4.85'), 'v39: метка по точным координатам');
}
ok(SL.mapUrl('a b', 'en').indexOf('https://maps.google.com/maps?q=a%20b') === 0 && /output=embed/.test(SL.mapUrl('a', 'pl')) && !/key=/.test(SL.mapUrl('a', 'pl')), 'сервисы: карта без ключа API');
ok(SL.webUrl('www.margo.pl') === 'https://www.margo.pl' && SL.webUrl('javascript:alert(1)') === '' && SL.webUrl('http://a.pl') === 'http://a.pl', 'сервисы: сайты только http(s)');
const S1 = { name: 'Margo', country: 'PL', city: 'Gdańsk', contacts: [{ name: 'Artur Żytni', phones: ['+48600200400'] }], rating: 3 }, S2 = { name: 'Meca Class Auto', country: 'FR', city: 'Crêches-sur-Saône', contacts: [{ phones: ['+33639981523'] }], rating: 5 };
const sm = (x, st) => SL.matches(x, Object.assign({ q: '', f: {} }, st));
ok(sm(S1, { tab: 'pl' }) && !sm(S2, { tab: 'pl' }) && sm(S2, { tab: 'abroad' }) && !sm(S1, { tab: 'abroad' }), 'сервисы: вкладки по стране');
ok(sm(S1, { q: 'zytni' }) && sm(S1, { q: 'gdansk' }) && sm(S2, { q: '0639 98' }) && sm(S2, { q: 'creches' }) && !sm(S1, { q: 'meca' }), 'сервисы: поиск без польских/французских букв, по телефону с нулём');
ok(sm(S2, { f: { stars: '4' } }) && !sm(S1, { f: { stars: '4' } }) && sm(S2, { f: { country: 'FR' } }) && !sm(S2, { f: { country: 'DE' } }), 'сервисы: фильтры звёзд и страны');
ok(SL.sorted([S2, S1], 'name')[0] === S1 && SL.sorted([S1, S2], 'rating')[0] === S2, 'сервисы: сортировка');
ok(SL.rating(7) === 0 && SL.rating('4') === 4 && SL.rating(undefined) === 0, 'сервисы: оценка 0-5');
const okS = { id: 's1', name: 'A', country: 'PL', contacts: [{ phones: ['+48600100200'] }] };
ok(SL.validate({ version: 1, services: [okS] }).length === 0, 'сервисы: корректный файл импорта');
ok(SL.validate({ version: 1, services: [Object.assign({}, okS, { country: 'XX' })] }).length > 0 && SL.validate({ version: 1, services: [okS, Object.assign({}, okS, { id: 's2' })] }).length > 0 &&
  SL.validate({ version: 1, services: [Object.assign({}, okS, { contacts: [{ phones: ['600 200 300'] }] })] }).length > 0, 'сервисы: плохой файл импорта отклоняется');
ok(fs.readdirSync('.').every(f => !/services-import/i.test(f)), 'файл с визитками не должен лежать в проекте (репозиторий публичный)');
(app.match(/t\('(sv_\w+)'/g) || []).forEach(x => { const k = x.slice(3, -1); ['pl', 'en'].forEach(l => ok(D[l][k], l + ': нет ключа ' + k)); });
['sv_stars_hint', 'sv_stars_hint_clear', 'sv_copied', 'sv_tab_empty', 'sv_save_new', 'sv_req_name', 'sv_dup', 'sv_req_country', 'sv_req_coords', 'sv_req_phone', 'sv_req_email', 'sv_imp_already', 'sv_ar_done', 'sv_ar_restored', 'sv_arch_confirm', 'sv_ar_restore_confirm']
  .forEach(k => ['pl', 'en'].forEach(l => ok(D[l][k], l + ': нет ключа ' + k)));
ok(/'tsl-v(\d+)'/.test(sw) && +sw.match(/'tsl-v(\d+)'/)[1] >= 15, 'sw: версия кэша поднята');
// протоколы
const PR = ctx.window.TSL_PROTO;
ok(/protolib/.test(sw) && /protolib/.test(idx) && idx.indexOf('protolib') < idx.indexOf('js/app.js'), 'protolib не подключён или подключён после app.js');
ok(PR.items('wydanie').map(x => x.k).join() === 'w_folder,w_give,w_state,w_equip,w_stock,w_seris', 'чек-лист выдачи в порядке Коли');
ok(PR.items('odbior').map(x => x.k).join() === 'o_folder,o_card,o_photos,o_repair,o_take,o_tacho,o_seris,o_status', 'чек-лист приёмки в порядке Коли');
ok(!PR.items('wydanie').concat(PR.items('odbior')).some(x => /fuel|paliw/.test(x.k)), 'топлива в чек-листе нет (правило полных баков)');
[].concat(PR.items('wydanie'), PR.items('odbior')).forEach(it => ['pl', 'en'].forEach(l => { ok(D[l][it.k], l + ': нет пункта ' + it.k); if (it.text) ok(D[l][it.text], l + ': нет ' + it.text); }));
const psm = PR.summary({ type: 'odbior', items: { o_folder: { s: 'done' }, o_card: { s: 'na' }, o_take: { s: 'problem', note: 'rysa' }, o_tacho: { s: 'zzz' } } });
ok(psm.done === 1 && psm.na === 1 && psm.problem === 1 && psm.open === 5 && psm.total === 8, 'итог чек-листа, неизвестное состояние = не отмечено');
ok(PR.unchecked({ type: 'wydanie', items: { w_folder: { s: 'done' } } }).length === 5 && PR.problems({ type: 'odbior', items: { o_take: { s: 'problem', note: ' rysa ' } } })[0].note === 'rysa', 'не отмеченные и проблемы');
ok(PR.km('123 456') === 123456 && PR.km('98.000') === 98000 && PR.km('') === null && PR.km('12a') === null && PR.km('-5') === null, 'разбор пробега');
ok(PR.kmWarn(99000, 100000) === 'less' && PR.kmWarn(116000, 100000) === 'jump' && PR.kmWarn(110000, 100000) === '' && PR.kmWarn(5, null) === '', 'предупреждения пробега');
const veh = { driverId: 'd3', trip: { driverId: 'd1' } };
ok(PR.defaultDriver('odbior', veh) === 'd1' && PR.defaultDriver('wydanie', veh) === 'd3' && PR.defaultDriver('odbior', { driverId: 'd3' }) === 'd3' && PR.defaultDriver('wydanie', null) === '', 'водитель по умолчанию');
ok(PR.isAt('2026-12-16T08:05') && !PR.isAt('2026-12-16') && !PR.isAt('2026-13-40T08:05') && PR.atOf(new Date(2026, 0, 5, 7, 3)) === '2026-01-05T07:03', 'дата и время протокола');
const ptr = PR.trip({ at: '2026-12-01T08:00', mileage: 101500 }, '2026-12-19T17:30', 107900);
ok(ptr.days === 18 && ptr.km === 6400 && PR.trip({ at: '2026-12-01T08:00' }, '2026-12-19T17:30', 5).km === null && PR.trip({ at: '2026-12-20T08:00' }, '2026-12-19T17:30', 5) === null && PR.trip(null, '2026-12-19T17:30', 5) === null, 'рейс между выдачей и приёмкой');
ok(PR.trip({ at: '2026-12-01T08:00', mileage: 9000 }, '2026-12-02T08:00', 8000).km === null, 'рейс: пробег меньше - км не считаются');
const L2 = [{ id: 'a', type: 'wydanie', at: '2026-12-02T08:00', plate: 'GD1C206', driverName: 'Łukasz Żak', status: 'done', problems: 0 }, { id: 'b', type: 'odbior', at: '2026-12-05T08:00', plate: 'PK1361K', driverName: 'Adam Nowak', status: 'done', problems: 2 },
  { id: 'c', type: 'odbior', at: '2026-12-09T08:00', plate: 'GD1C206', driverName: 'Adam Nowak', status: 'draft', problems: 0 }];
ok(PR.filter(L2, {}).map(x => x.id).join() === 'c,b,a', 'архив: новые сверху');
ok(PR.filter(L2, { q: 'lukasz' }).map(x => x.id).join() === 'a' && PR.filter(L2, { q: 'gd1c' }).length === 2 && PR.filter(L2, { q: 'gd1 c206' }).length === 2, 'архив: поиск по водителю и номеру');
ok(PR.filter(L2, { type: 'odbior', prob: true }).map(x => x.id).join() === 'b', 'архив: тип и проблемы');
ok(PR.latest(L2, 6).map(x => x.id).join() === 'b,a' && PR.drafts(L2).map(x => x.id).join() === 'c', 'последние без черновиков, черновики отдельно');
const AL = [{ driverId: 'd1', from: '', fromUnknown: true, to: '2026-12-09' }, { driverId: 'd2', from: '2026-12-10', to: '' }, { driverId: 'd9', from: '2026-12-01', to: '', void: true }];
ok(PR.whoOn(AL, '2026-12-09').map(x => x.driverId).join() === 'd1' && PR.whoOn(AL, '2026-12-10').map(x => x.driverId).join() === 'd2' && PR.whoOn([], '2026-12-10').length === 0, 'кто был на авто в дату (ошибочные не учитываются)');
{ const q = PR.presets('2027-01-15'); ok(q.month.join() === '2027-01-01,2027-01-31' && q.prev.join() === '2026-12-01,2026-12-31' && q.year.join() === '2027-01-01,2027-12-31' && PR.presets('2028-02-10').month[1] === '2028-02-29', 'архив: готовые периоды');
  ok(PR.periodOk('2026-12-01', '2026-12-01') && !PR.periodOk('2026-12-02', '2026-12-01') && !PR.periodOk('', '2026-12-01') && !PR.periodOk('0002-12-01', '2026-12-01'), 'архив: проверка дат'); }
ok(/\bwhere\b/.test(fb) && /orderBy/.test(fb), 'firebase.js: where и orderBy для протоколов');
(app.match(/t\('((?:p|bk|w|o)_\w+)'/g) || []).map(x => x.slice(3, -1)).filter(k => !/_$/.test(k)).forEach(k => { ['pl', 'en'].forEach(l => ok(D[l][k], l + ': нет ключа ' + k)); });
['pl', 'en'].forEach(l => ok(D[l].p_problems_n && D[l].p_problems_n.other, l + ': нет склонения p_problems_n'));

// v23: zlecenie naprawy
vm.runInContext(fs.readFileSync('js/zlecenielib.js', 'utf8'), ctx);
{ const Z = ctx.window.TSL_ZL;
  const p = { plate: 'GDA2026F', at: '2026-12-21T09:30', mileage: 312450, fuel: '60', driverName: 'Stary', carUpdate: { plannedDeparture: '2027-01-04', noDeparture: false },
    repairs: [{ z: 'Wymiana klocków ', u: 'przód' }, { z: '', u: '' }, { z: 'Olej', u: '' }] };
  const d = Z.data(p, { makeModel: 'Renault Master' }, 'Adam Nowak');
  ok(d.plate === 'GDA2026F' && d.date === '21.12.2026' && d.make === 'Renault Master' && d.km === '312 450' && d.fuel === '60' && d.driver === 'Adam Nowak' && d.dep === '04.01.2027', 'zlecenie: dane z protokołu');
  ok(d.rows.length === 2 && d.rows[0].z === 'Wymiana klocków' && d.rows[0].u === 'przód', 'zlecenie: puste wiersze pominięte');
  ok(Z.data(Object.assign({}, p, { carUpdate: { noDeparture: true, plannedDeparture: '2027-01-04' } }), null, '').dep === '' && Z.data(p, null, '').driver === 'Stary', 'zlecenie: brak wyjazdu, kierowca z protokołu');
  ok(Z.rowsFrom({ items: { o_repair: { s: 'done', note: 'klocki\nolej; filtr' } } }).map(x => x.z).join() === 'klocki,olej,filtr', 'zlecenie: stary tekst dzielony na wiersze');
  ok(Z.rowCount(3) === 12 && Z.rowCount(15) === 15 && Z.rowCount(40) === Z.MAX_ROWS, 'zlecenie: liczba wierszy');
  ok(Z.fileName(d) === 'Zlecenie_naprawy_GDA2026F_2026-12-21.pdf', 'zlecenie: nazwa pliku');
  const pdf = Z.pdf(new Uint8Array([255, 216, 1, 2, 255, 217]), 10, 14), txt = Buffer.from(pdf).toString('latin1');
  const xo = +txt.match(/startxref\n(\d+)/)[1];
  ok(txt.startsWith('%PDF-1.4') && txt.trimEnd().endsWith('%%EOF') && txt.slice(xo, xo + 4) === 'xref' && /\/Width 10 \/Height 14/.test(txt) && /\/Length 6 >>/.test(txt), 'zlecenie: poprawny PDF (xref, obraz)');
  const offs = [...txt.matchAll(/(\d{10}) 00000 n /g)].map(m => +m[1]);
  ok(offs.length === 5 && offs.every((o, i) => txt.slice(o, o + String(i + 1).length + 6) === (i + 1) + ' 0 obj'), 'zlecenie: przesunięcia obiektów w xref');
  { const j = new Uint8Array([255, 216, 9, 255, 217]), pd = Buffer.from(Z.pdf([{ jpeg: j, w: 4, h: 5 }, { jpeg: j, w: 6, h: 7 }, { jpeg: j, w: 8, h: 9 }])).toString('latin1');
    const xo2 = +pd.match(/startxref\n(\d+)/)[1], of2 = [...pd.matchAll(/(\d{10}) 00000 n /g)].map(m => +m[1]);
    ok(/\/Count 3/.test(pd) && /\/Kids \[3 0 R 6 0 R 9 0 R\]/.test(pd) && pd.slice(xo2, xo2 + 4) === 'xref' && of2.length === 11 && of2.every((o, i) => pd.slice(o).startsWith((i + 1) + ' 0 obj')), 'zlecenie: PDF z kilkoma stronami (zdjęcia)'); }
  ok(Z.photoPages(0) === 0 && Z.photoPages(1) === 1 && Z.photoPages(2) === 1 && Z.photoPages(5) === 3, 'zlecenie: 2 zdjęcia na stronę');
  ok(/zlecenielib/.test(sw) && /zlecenielib/.test(fs.readFileSync('index.html', 'utf8')), 'zlecenielib podłączony');
  ok(!ctx.window.TSL_PROTO.items('odbior').filter(x => x.k === 'o_repair')[0].text, 'o_repair bez pola tekstu (jest blok wierszy)');
}

// ---- części ----
{
  const P = ctx.window.TSL_PARTS, sm = { ic: { id: 'ic', name: 'Intercars', web: 'intercars.pl', searchUrl: 'https://x.pl/s?q={nr}' }, vk: { id: 'vk', name: 'VanKing', web: 'vanking.pl', searchUrl: '' } };
  const pp = [{ id: 'p001', name: 'Koło zamachowe', type: 'czesc', number: '415 1031 10', producer: 'LuK', groups: ['m3'], offers: [{ supplier: 'ic' }] },
    { id: 'p002', name: 'Końcówka drążka kierowniczego L', type: 'czesc', number: '840 1142 10', groups: ['m3'], offers: [{ supplier: 'ic' }], alt: 'a1' },
    { id: 'p003', name: 'Końcówka drążka kierowniczego (bez strony)', type: 'czesc', number: 'FE43618', groups: ['m3'], offers: [{ supplier: 'vk' }], alt: 'a1' },
    { id: 'p004', name: 'Filtr oleju', type: 'czesc', number: 'OR 152099198R', groups: ['m4'], offers: [{ supplier: 'ic' }, { supplier: 'vk' }] },
    { id: 'p005', name: 'Papier do tachografu', type: 'wyposazenie', number: 'UN-TACHO-001', groups: [], offers: [{ supplier: 'ic' }] },
    { id: 'p009', name: 'Stary', type: 'czesc', number: 'X1', groups: ['m3'], offers: [{ supplier: 'ic' }], archived: true }];
  ok(P.fold('Koło Zamachowe') === 'kolo zamachowe' && P.nkey('415 1031-10') === '415103110', 'części: нормализация названия и номера');
  ok(P.matches(pp[0], 'маховик', sm) && P.matches(pp[0], 'kolo zamach', sm) && P.matches(pp[0], '4151031', sm) && P.matches(pp[0], 'luk', sm) && !P.matches(pp[0], 'klocki', sm), 'części: поиск по RU, без знаков, номеру, производителю');
  ok(P.matches(pp[3], 'vanking', sm) && P.matches(pp[3], '152099198', sm), 'części: поиск по хуртовне и части номера');
  const c1 = P.clusters(pp, 'm3', 'FE43618', sm);
  ok(c1.length === 1 && c1[0].length === 2 && P.clusterTitle(c1[0]) === 'Końcówka drążka kierowniczego', 'części: найденный вариант подтягивает остальные, общее название');
  ok(P.clusters(pp, 'm3', 'stary', sm).length === 0 && P.clusters(pp, 'wyp', '', sm).length === 1 && P.clusters(pp, 'all', '', sm).length === 4, 'części: архив скрыт, оснащение, все');
  const G = [{ id: 'master3' }, { id: 'master4' }, { id: 'trafic' }, { id: 'movano-kurnik' }, { id: 'movano-old', plates: ['GKS 08158'] }, { id: 'proace-max' }, { id: 'proace-city' }, { id: 'iveco-daily' }, { id: 'fmax' }];
  [['Renault Master', 'GD1C206', 'master3'], ['Renault Master IV', 'GDA2026F', 'master4'], ['Renault Trafic', 'GDA2521F', 'trafic'], ['Toyota ProaceMax', 'GD3W597', 'proace-max'], ['Toyota Proace City', 'GD1U343', 'proace-city'],
    ['Iveco Daily', 'DW1X281', 'iveco-daily'], ['Ford F-Max 500', 'GD4S578', 'fmax'], ['Opel Movano', 'GKS08158', 'movano-old'], ['Opel Movano', 'PK9184H', '']].forEach(([m, pl, g]) =>
    ok(P.vehicleGroup({ makeModel: m, plate: pl, bodyType: 'blaszak' }, G) === g, 'części: группа для ' + m + ' ' + pl));
  ok(P.vehicleGroup({ makeModel: 'Opel Movano', plate: 'PK1361K', bodyType: 'kurnik' }, G) === 'movano-kurnik', 'części: Movano kurnik');
  ok(P.findVehicle([{ plate: 'GD1C206' }, { plate: 'PK1361K', archived: true }], 'gd1c 206').plate === 'GD1C206' && !P.findVehicle([{ plate: 'PK1361K', archived: true }], 'PK1361K') && !P.findVehicle([{ plate: 'GD1C206' }], 'GD1'), 'części: поиск машины по номеру');
  ok(P.shopUrl(sm.ic, '415 1031 10') === 'https://intercars.pl' && P.shopUrl(sm.vk, 'X') === 'https://vanking.pl' && P.shopUrl({ web: 'javascript:alert(1)' }, 'X') === '', 'części: «Otwórz» - всегда главная страница хуртовни (старый шаблон поиска не используется)');
  let hh = []; for (let i = 0; i < 12; i++) hh = P.pushHist(hh, 'p' + i, 'ic', i);
  hh = P.pushHist(hh, 'p5', 'ic', 99);
  ok(hh.length === 10 && hh[0].p === 'p5' && hh.filter(x => x.p === 'p5').length === 1, 'części: история - 10, новое сверху, без повторов');
  ok(P.nextId(pp) === 'p010', 'części: следующий код');
  ok(P.plPhone('600 100 200') === '+48600100200' && P.plPhone('+33 6 39 98 15 23') === '+33 6 39 98 15 23' && P.plPhone('0600100200') === '0600100200', 'części: польский номер без +48');
  ok(P.supId('Auto Partner', [{ id: 'auto-partner' }]) === 'auto-partner-2' && P.supId('Łódź Części', []) === 'lodz-czesci' && P.supId('New', []) === 'new-2', 'części: код новой хуртовни');
  const imp = { version: 1, suppliers: [{ id: 'ic', name: 'Intercars', web: 'intercars.pl' }], groups: [{ id: 'm3', name: 'Master 3' }], parts: [{ id: 'p001', name: 'A', type: 'czesc', number: '1', groups: ['m3'], offers: [{ supplier: 'ic' }] }] };
  ok(P.validate(imp).length === 0, 'części: корректный импорт');
  ok(P.validate(Object.assign({}, imp, { parts: [{ id: 'p001', name: 'A', type: 'czesc', number: '1', groups: ['zz'], offers: [{ supplier: 'xx' }] }] })).length === 2, 'części: импорт ловит чужую группу и хуртовню');
  if (process.env.PARTS_DATA) { const real = JSON.parse(fs.readFileSync(process.env.PARTS_DATA, 'utf8')); ok(P.validate(real).length === 0, 'części: файл импорта ' + process.env.PARTS_DATA); }
}

// Исправление польских слов при наборе
{ const c = { window: {}, Map }; require('vm').runInNewContext(fs.readFileSync('js/polish.js', 'utf8'), c);
  const PO = c.window.TSL_POLISH; PO.load(fs.readFileSync('js/pl-words.txt', 'utf8'));
  [['przeglad', 'przegląd'], ['hamulcow', 'hamulców'], ['sprzeglo', 'sprzęgło'], ['zarowka', 'żarówka'], ['uszkodzony', null], ['wymienic', 'wymienić'], ['swieci', null], ['olej', null], ['klocki', null], ['DPF', null], ['AdBlue', null], ['Kowalski', null], ['маховик', null], ['GDB1903', null]]
    .forEach(x => ok(PO.fix(x[0], false) === x[1], 'польский: ' + x[0] + ' -> ' + PO.fix(x[0], false)));
  ok(PO.fix('Przeglad', true) === 'Przegląd' && PO.fix('Przeglad', false) === null, 'польский: заглавная только в начале предложения');
  const at = v => { const r = PO.fixAt(v, v.length, {}); return r && r.to; };
  ok(at('zrobic przeglad') === 'przegląd' && at('flota@przeglad') === null && at('www.przeglad') === null && at('12przeglad') === null, 'польский: адреса и номера не трогаем');
  ok(PO.fixAt('przeglad', 8, { przeglad: 1 }) === null, 'польский: отменённое исправление не повторяется');
  ok(/polish\.js/.test(fs.readFileSync('index.html', 'utf8')) && /pl-words\.txt/.test(fs.readFileSync('sw.js', 'utf8')), 'польский: словарь подключён и кэшируется'); }

// В отчётах импорта после перевода не остаётся русских слов
{ const tx = x => ctx.window.TSL_IMPTEXT.reduce((r, p) => r.split(p[0]).join(p[1]), x);
  ['js/driverlib.js', 'js/importlib.js', 'js/partslib.js', 'js/servicelib.js'].forEach(f => (fs.readFileSync(f, 'utf8').replace(/var SYN = [\s\S]*?\];\n/, '').match(/'[^'\n]*[А-Яа-яЁё][^'\n]*'/g) || [])
    .forEach(q => ok(!/[А-Яа-яЁё]/.test(tx(q.slice(1, -1))), f + ': нет перевода для ' + q))); }

// v35: Excel и ZIP, имена файлов, полная копия
{ const Z = ctx.window.TSL_ZIP, PD = ctx.window.TSL_PDOC, B = ctx.window.TSL_BACKUP, idx = fs.readFileSync('index.html', 'utf8');
  ['protodoc', 'ziplib', 'backuplib'].forEach(f => ok(sw.includes(f) && idx.includes(f) && idx.indexOf(f) < idx.indexOf('js/app.js'), f + ' подключён и кэшируется'));
  ok(Z.crc32(Z.utf8('123456789')) === 0xCBF43926 && Buffer.from(Z.utf8('Żółć я')).toString() === 'Żółć я', 'zip: CRC32 и UTF-8');
  ok(Z.serial('2026-12-23T12:00') === 46379.5 && Z.serial('x') === null && Z.col(0) === 'A' && Z.col(25) === 'Z' && Z.col(26) === 'AA', 'excel: дата и колонки');
  const x = Buffer.from(Z.xlsx('Protokoły', PD.COLS, [['2026-12-23T12:00', '=1+1', '<b>&']])).toString();
  ok(x.startsWith('PK') && x.includes('<v>46379.5</v>') && x.includes('&lt;b&gt;&amp;') && x.includes('=1+1</t>') && !x.includes('<f>') && x.includes('autoFilter'), 'excel: дата как дата, текст экранируется, формул нет');
  const pr = o => Object.assign({ id: 'a', type: 'odbior', at: '2026-12-23T08:00', plate: 'gd 1u343', status: 'done' }, o);
  ok(PD.base(pr()) === '2026-12-23_GD1U343_Odbior' && PD.names([pr(), pr(), pr({ type: 'wydanie' })]).join() === '2026-12-23_GD1U343_Odbior.pdf,2026-12-23_GD1U343_Odbior_2.pdf,2026-12-23_GD1U343_Wydanie.pdf', 'pdf: имена файлов, повтор не затирает');
  ok(PD.chrono([pr({ id: 'b', at: '2026-12-24T08:00' }), pr()])[0].id === 'a', 'выгрузка: от старых к новым');
  const ro = PD.row(pr({ mileage: 100, items: { o_take: { s: 'problem', note: 'rysa' } }, repairs: [{ z: 'Olej', u: 'pilne' }] }), it => it.k, { make: 'M', driver: 'K' }, 'f.pdf');
  ok(ro.length === PD.COLS.length && ro[10] === 1 && ro[11] === 'o_take: rysa' && ro[12] === 'Olej (pilne)' && ro[15] === 'f.pdf', 'excel: строка протокола');
  const ts = { seconds: 5, nanoseconds: 7, toDate() {} }, e = B.enc({ a: ts, b: [{ c: ts }], n: null, u: undefined }), back = B.dec(JSON.parse(JSON.stringify(e)), (q, n) => 'T' + q + '.' + n);
  ok(back.a === 'T5.7' && back.b[0].c === 'T5.7' && back.n === null && !('u' in e), 'копия: даты остаются датами');
  ok(B.canon({ a: 1, b: { c: 2, d: 3 } }) === B.canon({ b: { d: 3, c: 2 }, a: 1 }), 'копия: порядок полей не важен');
  ok(B.kind('vehicles/v1') === 'vehicles' && B.kind('vehicles/v1/history/h') === 'history' && ['access/a@b.pl', 'x/y', 'vehicles', 'vehicles/../x', 'vehicles/v1/inne/h', 'photos/v1/history/h', 'vehicles/'].every(q => B.kind(q) === ''), 'копия: чужие пути не принимаются, права доступа не восстанавливаются');
  const D0 = { 'vehicles/v1': { p: 1 }, 'vehicles/v1/history/h': { x: 1 }, 'protocols/p1': { status: 'draft' }, 'protocols/p2': { status: 'done', k: 1 }, 'drivers/d1': { n: 1 } }, F0 = JSON.parse(JSON.stringify(B.make('A', 'me', '2026-12-23T00:00:00Z', false, D0)));
  ok(B.check(F0) === '' && B.check({ kind: 'protocols' }) === 'rs_only_proto' && B.check(null) === 'rs_bad' && B.check(Object.assign({}, F0, { version: 2 })) === 'rs_version', 'копия: проверка файла');
  { const c = JSON.parse(JSON.stringify(F0)); delete c.docs['drivers/d1']; ok(B.check(c) === 'rs_damaged', 'копия: неполный файл замечен'); const g2 = JSON.parse(JSON.stringify(F0)); g2.docs['access/a@b.pl'] = { role: 'admin' }; ok(B.check(g2) === 'rs_bad', 'копия: права доступа через файл не подсунуть'); }
  const df = B.diff(D0, { 'vehicles/v1': { p: 2 }, 'vehicles/v1/history/h': { x: 9 }, 'protocols/p1': { status: 'done' }, 'protocols/p2': { status: 'done', k: 2 }, 'parts/p9': {} });
  ok(df.missing.join() === 'drivers/d1' && df.changed.join() === 'vehicles/v1,protocols/p2' && df.extra === 1, 'копия: сверка; история не переписывается, завершённый протокол не станет черновиком');
  const many = {}; for (let i = 0; i < 700; i++) many['parts/p' + i] = { a: 1 }; many['photos/v1'] = { d: 'x'.repeat(3e6) }; many['photos/v2'] = { d: 'x'.repeat(3e6) };
  const bt = B.batches(Object.keys(many), many, 300, 4e6); ok(bt.every(b => b.length <= 300) && bt.reduce((n, b) => n + b.length, 0) === 702 && !bt.some(b => b.includes('photos/v1') && b.includes('photos/v2')), 'копия: пакеты в пределах лимитов базы');
}

{ // v38: дата планового выезда
  const T = new Date(2026, 11, 24), C = (n, o) => Object.assign({ internalNo: n, location: 'Baza', workStatus: '' }, o || {});
  const lv = (d, o) => { const x = F.depInfo(C(1, o), d, T); return x && x.level + x.days; };
  ok(lv('') === null && lv('2026-12-24') === 'bad0' && lv('2026-12-26') === 'bad2' && lv('2026-12-27') === 'warn3' && lv('2026-12-31') === 'warn7' && lv('2027-01-01') === '8', 'выезд: срочность по дням');
  ok(lv('2026-12-26', { workStatus: 'ready' }) === 'ok2' && lv('2026-12-23') === 'over-1' && lv('2026-12-23', { workStatus: 'ready' }) === 'over-1', 'выезд: готовое зелёное, прошедшая дата - просрочка');
  ok(lv('2026-12-23', { location: ' W Trasie ' }) === null && lv('2027-01-02', { location: 'W trasie' }) === '9' && lv('2027-01-02', { archived: true }) === null, 'выезд: уже уехавшее авто не просрочено');
  const D = { 1: '2027-01-10', 2: '', 3: '2026-12-26', 4: '2026-12-26', 5: '2026-12-20', 6: '2026-12-01', 7: '2027-01-02' }, L = [C(1), C(2), C(3, { workStatus: 'ready' }), C(4, { workStatus: 'repair' }), C(5), C(6, { location: 'W trasie' }), C(7)];
  ok(F.sorted(L, 'dep', v => D[v.internalNo], T).map(v => v.internalNo).join() === '5,4,3,7,1,2,6', 'выезд: сортировка - ближайшие сверху, неготовое раньше готового, без даты в конце');
  ok(F.sorted(L, 'no').map(v => v.internalNo).join() === '1,2,3,4,5,6,7', 'сортировка по номеру не изменилась');
}
console.log(bad ? bad + ' проблем(а)' : 'ВСЁ В ПОРЯДКЕ'); process.exit(bad ? 1 : 0);
