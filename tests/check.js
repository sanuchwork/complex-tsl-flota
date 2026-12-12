// Проверка "ничего не сломалось". Запуск из корня проекта: node tests/check.js
const fs = require('fs'), vm = require('vm'); let bad = 0;
const ok = (c, m) => { if (!c) { console.log('FAIL:', m); bad++; } };
const ctx = { window: {} }; vm.createContext(ctx);
['js/config.js', 'js/i18n.js', 'js/importlib.js'].forEach(f => vm.runInContext(fs.readFileSync(f, 'utf8'), ctx));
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
ok(!/DateTimeFormat/.test(app), 'на главной не должно быть точной даты');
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
['imp_link', 'imp_title', 'imp_desc', 'imp_pick', 'imp_report', 'imp_c1', 'imp_c2', 'imp_c3', 'imp_file_err', 'imp_errors', 'imp_match', 'imp_mismatch', 'imp_write', 'imp_confirm', 'imp_wait', 'imp_done', 'imp_already', 'imp_err'].forEach(k => ['ru', 'pl', 'en'].forEach(l => ok(D[l][k], l + ': нет ключа ' + k)));
console.log(bad ? bad + ' проблем(а)' : 'ВСЁ В ПОРЯДКЕ'); process.exit(bad ? 1 : 0);
