(function () {
  'use strict';
  var C = window.TSL, D = window.TSL_I18N, LANGS = ['pl', 'en', 'ru'];
  var SECTIONS = ['fleet', 'drivers', 'protocols', 'parts', 'services'];
  var ICONS = {
    home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>',
    fleet: '<path d="M2 6h11v10H2z"/><path d="M13 9h4l4 4v3h-8z"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
    drivers: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><path d="M16 5a3.5 3.5 0 010 6"/><path d="M18 14c2.2.6 3.5 2.5 3.5 6"/>',
    protocols: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4h6v3H9z"/><path d="M9 14l2 2 4-4"/>',
    parts: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9L7 7M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1"/>',
    services: '<path d="M12 21s7-6.2 7-11.5A7 7 0 005 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    logout: '<path d="M9 4H5v16h4"/><path d="M16 8l4 4-4 4"/><path d="M20 12H9"/>',
    alert: '<path d="M12 3l10 18H2z"/><path d="M12 10v5"/><path d="M12 18h.01"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    check: '<path d="M5 12l5 5 9-10"/>',
    moon: '<path d="M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    pin: '<path d="M12 21s7-6.2 7-11.5A7 7 0 005 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    wrench: '<path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
    filter: '<path d="M3 5h18l-7 8v6l-4-2v-4z"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13"/><path d="M3 6h.01M3 12h.01M3 18h.01"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>'
  };
  var $nav = document.getElementById('nav'), $view = document.getElementById('view'), $lang = document.getElementById('lang'), $out = document.getElementById('out'), $theme = document.getElementById('theme'), $fbar = document.getElementById('fbar');
  var lang = getLang();
  var user;            // undefined = ещё проверяем вход, null = не вошли, объект = вошли
  var dbState = '', failed = false, draftEmail = '';
  var fleet = [], fleetState = '', unsub = null, photoCache = {};   // fleetState: '' = грузим, 'ok', 'error'

  function getLang() {
    try { var s = localStorage.getItem('tsl.lang'); if (LANGS.indexOf(s) > -1) return s; } catch (e) {}
    var n = (navigator.language || '').slice(0, 2);
    return LANGS.indexOf(n) > -1 ? n : 'pl';
  }
  function setLang(l) {
    lang = l;
    try { localStorage.setItem('tsl.lang', l); } catch (e) {}
    render();
  }
  function t(k) { return D[lang][k]; }
  function plural(n, f) { return f[new Intl.PluralRules(lang).select(n)] || f.other; }
  function svg(k) {
    return '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + ICONS[k] + '</svg>';
  }
  function foundedDate() { var p = C.founded.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function years() {
    var s = foundedDate(), n = new Date(), y = n.getFullYear() - s.getFullYear();
    if (n.getMonth() < s.getMonth() || (n.getMonth() === s.getMonth() && n.getDate() < s.getDate())) y--;
    return y;
  }
  function route() {
    var h = location.hash.replace(/^#\/?/, '');
    var p = h.split('/');
    if (p[0] === 'fleet' && (p[1] === 'new' || /^v\d+$/.test(p[1] || ''))) return 'fleet/' + p[1];
    if (p[0] === 'drivers' && (p[1] === 'new' || /^d\d+$/.test(p[1] || ''))) return 'drivers/' + p[1];
    if (p[0] === 'services' && (p[1] === 'new' || /^s\d+$/.test(p[1] || ''))) return 'services/' + p[1];
    if (p[0] === 'protocols' && (p[1] === 'new' || p[1] === 'archive' || /^[A-Za-z0-9]{12,40}$/.test(p[1] || ''))) return 'protocols/' + p[1];
    return h === 'import' || h === 'import-drivers' || h === 'import-services' || h === 'link-drivers' || SECTIONS.indexOf(h) > -1 ? h : '';
  }

  function renderLang() {
    $lang.setAttribute('aria-label', t('lang'));
    $lang.innerHTML = LANGS.map(function (l) {
      return '<button type="button" data-lang="' + l + '" aria-pressed="' + (l === lang) + '">' + l.toUpperCase() + '</button>';
    }).join('');
  }
  function renderNav(r) {
    $nav.innerHTML = [''].concat(SECTIONS).map(function (id) {
      return '<a href="#/' + id + '"' + (id === r ? ' aria-current="page"' : '') + '>' + svg(id || 'home') +
        '<span>' + (id ? t('s_' + id) : t('home')) + '</span></a>';
    }).join('') + ourInfo();
  }
  // Блок «Наши данные» внизу боковой панели (на телефоне скрыт: там вместо панели нижнее меню). Короткие строки сверху.
  function ourInfo() {
    var rows = (C.info || []).slice().sort(function (a, b) { return a.length - b.length; });
    return '<aside class="ours" aria-label="' + esc(t('ours')) + '"><h2>' + t('ours') + '</h2>' + rows.map(function (x) { return '<p>' + esc(x) + '</p>'; }).join('') + '</aside>';
  }
  function tile(id) {
    return '<a class="tile" href="#/' + id + '"><span class="ico">' + svg(id) + '</span><b>' + t('s_' + id) + '</b><span class="desc">' + t('d_' + id) + '</span></a>';
  }
  function home() {
    var n = fleetState === 'ok' ? fleet.filter(function (v) { return !v.archived; }).length : C.fleetCount, y = years();
    var since = t('sinceYear').replace('{y}', C.founded.split('-')[0]);
    return '<section class="hero"><div class="id"><img src="icons/emblem-white.png" alt=""><div><h1>' + C.name + '</h1><p>' + C.slogan + '</p></div></div>' +
      '<div class="stats"><div><div class="num">' + n + '</div><small>' + plural(n, t('cars')) + ' ' + t('inFleet') + '</small></div>' +
      '<div><div class="num">' + y + '</div><small>' + plural(y, t('years')) + ' ' + t('inBusiness') + '</small><small>' + since + '</small></div></div></section>' +
      '<div class="grid">' + SECTIONS.map(tile).join('') + '</div>' + boardHtml();
  }

  /* ---- листки на главной: «Список задач» (с зелёной галочкой) и «Заметки» ---- */
  var board = [], boardState = '', unsubB = null, bDraft = { tasks: '', notes: '' }, bErr = '';
  function startBoard() {
    var fb = window.TSL_FB;
    if (unsubB || !fb || !fb.fs) return;
    unsubB = fb.fs.onSnapshot(fb.fs.collection(fb.db, 'board'), function (snap) {
      board = snap.docs.map(function (d) { var x = d.data(); x.id = d.id; return x; });
      boardState = 'ok'; paintBoard();
    }, function () { boardState = 'error'; paintBoard(); });
  }
  function stopBoard() { if (unsubB) unsubB(); unsubB = null; board = []; boardState = ''; bDraft = { tasks: '', notes: '' }; bErr = ''; }
  function boardItems(list) {
    return board.filter(function (x) { return x.list === list; }).sort(function (a, b) { return (a.ts || 0) - (b.ts || 0); });
  }
  function boardList(list) {
    var items = boardItems(list);
    if (!items.length) return '<li class="bempty">' + (boardState === 'error' ? t('e_err') : boardState ? t(list === 'tasks' ? 'b_empty_t' : 'b_empty_n') : t('loading')) + '</li>';
    return items.map(function (x) {
      var chk = list === 'tasks' ? '<button type="button" class="bchk" data-bchk="' + esc(x.id) + '" aria-pressed="' + !!x.done + '" aria-label="' + esc(t(x.done ? 'b_undone' : 'b_done')) + '" title="' + esc(t(x.done ? 'b_undone' : 'b_done')) + '">' + (x.done ? svg('check') : '') + '</button>' : '<span class="bdot" aria-hidden="true"></span>';
      return '<li class="bi' + (x.done ? ' done' : '') + '">' + chk + '<span class="btx">' + esc(x.text || '') + '</span>' +
        '<button type="button" class="bdel" data-bdel="' + esc(x.id) + '" aria-label="' + esc(t('b_del')) + '" title="' + esc(t('b_del')) + '">' + svg('close') + '</button></li>';
    }).join('');
  }
  function sheet(list) {
    var title = t(list === 'tasks' ? 'b_tasks' : 'b_notes');
    return '<section class="sheet s-' + list + '" aria-label="' + esc(title) + '"><span class="clip" aria-hidden="true"></span><h2>' + title + '</h2>' +
      '<ul class="blist" id="bl_' + list + '">' + boardList(list) + '</ul>' +
      '<form class="badd" data-list="' + list + '" novalidate><input type="text" id="bin_' + list + '" maxlength="300" autocomplete="off" aria-label="' + esc(t(list === 'tasks' ? 'b_add_task' : 'b_add_note')) + '" placeholder="' + esc(t(list === 'tasks' ? 'b_add_task' : 'b_add_note')) + '" value="' + esc(bDraft[list]) + '">' +
      '<button type="submit" class="badd-btn" aria-label="' + esc(t('b_add')) + '" title="' + esc(t('b_add')) + '">' + svg('plus') + '</button></form></section>';
  }
  function boardHtml() {
    return '<div class="board">' + sheet('tasks') + sheet('notes') + '</div><p class="msg" id="bmsg" role="alert">' + (bErr ? t(bErr) : '') + '</p>';
  }
  function paintBoard() {
    if (!user || route() !== '') return;
    ['tasks', 'notes'].forEach(function (l) { var el = document.getElementById('bl_' + l); if (el) el.innerHTML = boardList(l); });
  }
  function boardFail() { bErr = 'b_err'; var m = document.getElementById('bmsg'); if (m) m.textContent = t('b_err'); }
  function boardWrite(fn) {
    var fb = window.TSL_FB, fs = fb.fs, b = fs.writeBatch(fb.db);
    bErr = ''; var m = document.getElementById('bmsg'); if (m) m.textContent = '';
    fn(b, fb, fs);
    b.commit().catch(boardFail);
  }
  function bindHome() {
    document.querySelectorAll('.badd').forEach(function (f) {
      var list = f.getAttribute('data-list'), inp = document.getElementById('bin_' + list);
      inp.addEventListener('input', function () { bDraft[list] = inp.value; });
      f.addEventListener('submit', function (e) {
        e.preventDefault();
        var text = inp.value.replace(/\s+/g, ' ').trim();
        if (!text || !window.TSL_FB) return;
        boardWrite(function (b, fb, fs) { b.set(fs.doc(fs.collection(fb.db, 'board')), { list: list, text: text, done: false, ts: Date.now(), by: user.email || '' }); });
        inp.value = ''; bDraft[list] = ''; inp.focus();
      });
    });
    var bd = document.querySelector('.board');
    if (bd) bd.addEventListener('click', function (e) {
      var c = e.target.closest('[data-bchk]'), d = e.target.closest('[data-bdel]');
      if (c) {
        var id = c.getAttribute('data-bchk'), x = board.filter(function (y) { return y.id === id; })[0];
        if (x) boardWrite(function (b, fb, fs) { b.update(fs.doc(fb.db, 'board', id), { done: !x.done }); });
      } else if (d) {
        var did = d.getAttribute('data-bdel');
        boardWrite(function (b, fb, fs) { b.delete(fs.doc(fb.db, 'board', did)); });
      }
    });
  }

  /* ---- строка состояния автопарка (только ПК, внизу экрана) ---- */
  function fleetBar() {
    var c = { route: 0, idle: 0, none: 0 };
    fleet.forEach(function (v) { if (!v.archived) c[window.TSL_FLEET.now(v)]++; });
    return c;
  }
  function paintBar() {
    if (!$fbar) return;
    if (!user || fleetState !== 'ok') { $fbar.hidden = true; $fbar.innerHTML = ''; return; }
    var c = fleetBar();
    $fbar.hidden = false;
    $fbar.setAttribute('aria-label', t('fb_label'));
    $fbar.innerHTML = '<span class="fbt">' + t('fb_label') + '</span>' +
      ['route', 'idle', 'none'].map(function (k) { return '<a href="#/fleet" class="fbi f-' + k + '" data-now="' + k + '"><b>' + c[k] + '</b>' + t('fb_' + k) + '</a>'; }).join('');
  }
  // Клик по числу: список автопарка (активные авто) только с этим фильтром, остальные фильтры и поиск сбрасываются
  function openNow(k) {
    fl.f = { now: k }; fl.q = ''; fl.arch = false; fl.open = true;
    if (route() === 'fleet') render(); else location.hash = '#/fleet';
  }

  /* ---- тёмная / светлая тема: ручной выбор запоминает устройство ---- */
  function theme() { return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'; }
  function renderTheme() {
    if (!$theme) return;
    var d = theme() === 'dark';
    $theme.innerHTML = svg(d ? 'sun' : 'moon');
    $theme.setAttribute('aria-label', t(d ? 'theme_light' : 'theme_dark'));
    $theme.title = t(d ? 'theme_light' : 'theme_dark');
  }
  function section(id) {
    return '<div class="page"><h1><span class="ico">' + svg(id) + '</span>' + t('s_' + id) + '</h1><p class="lead">' + t('d_' + id) + '</p>' +
      '<div class="soon">' + t('soon') + '</div>' +       '<p><a class="back" href="#/">' + t('back') + '</a></p></div>';
  }

  /* ---- вход ---- */
  function splash() { return '<div class="splash"><img src="icons/emblem.png" alt=""><p>' + t('loading') + '</p></div>'; }
  function failView() { return '<div class="splash"><p>' + t('authFail') + '</p><button type="button" class="btn" id="rt">' + t('retry') + '</button></div>'; }
  function loginView() {
    return '<form id="lf" class="login" novalidate><img src="icons/emblem.png" alt=""><h1>' + C.name + '</h1><p class="lead">' + t('loginSub') + '</p>' +
      '<div class="field"><label for="em">' + t('email') + '</label><input id="em" type="email" autocomplete="username" inputmode="email"></div>' +
      '<div class="field"><label for="pw">' + t('password') + '</label><input id="pw" type="password" autocomplete="current-password"></div>' +
      '<p id="msg" class="msg" role="alert"></p><button id="go" class="btn" type="submit">' + t('signIn') + '</button>' +
      '<button id="fg" class="link" type="button">' + t('forgot') + '</button></form>';
  }
  function errKey(c) {
    if (c === 'auth/too-many-requests') return 'errMany';
    if (c === 'auth/network-request-failed') return 'errNet';
    if (/^auth\/(invalid-credential|wrong-password|user-not-found|invalid-email)$/.test(c || '')) return 'errBad';
    return 'errGeneric';
  }
  function bindGuest() {
    var rt = document.getElementById('rt');
    if (rt) rt.onclick = function () { location.reload(); };
    var f = document.getElementById('lf');
    if (!f) return;
    var em = document.getElementById('em'), pw = document.getElementById('pw'), msg = document.getElementById('msg'), go = document.getElementById('go');
    function say(k, ok) { msg.textContent = k ? t(k) : ''; msg.className = 'msg' + (ok ? ' ok' : ''); }
    em.value = draftEmail;
    em.addEventListener('input', function () { draftEmail = em.value; });
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var a = em.value.trim();
      if (!a || !pw.value) return say('errEmpty');
      if (!window.TSL_FB) return say('errNet');
      go.disabled = true; say('');
      window.TSL_FB.signIn(a, pw.value).catch(function (err) { go.disabled = false; say(errKey(err && err.code)); });
    });
    document.getElementById('fg').addEventListener('click', function () {
      var a = em.value.trim();
      if (!a) return say('errNeedEmail');
      if (!window.TSL_FB) return say('errNet');
      function sent() { say('resetSent', true); }
      window.TSL_FB.reset(a).then(sent, function (err) { if (err && err.code === 'auth/network-request-failed') say('errNet'); else sent(); });
    });
  }

  /* ---- автопарк: список, карточки, карточка машины ---- */
  var BODY = { twinkab: 'Twinkab', twinkab_winda: 'Twinkab + winda', kurnik: 'Kurnik', blaszak: 'Blaszak', blaszak_winda: 'Blaszak + winda', ciezarowka: 'Ciężarówka' };
  var fl = { q: '', open: false, arch: false, sort: 'no', view: loadView(), f: {} };
  function loadView() {
    try { var s = localStorage.getItem('tsl.view'); if (s === 'cards' || s === 'list') return s; } catch (e) {}
    return 'list';
  }
  function startFleet() {
    var fb = window.TSL_FB;
    if (unsub || !fb || !fb.fs) return;
    unsub = fb.fs.onSnapshot(fb.fs.collection(fb.db, 'vehicles'), function (snap) {
      fleet = snap.docs.map(function (d) { var v = d.data(); v.id = d.id; return v; });
      fleetState = 'ok'; refreshFleet();
    }, function () { fleetState = 'error'; refreshFleet(); });
  }
  function stopFleet() { if (unsub) unsub(); unsub = null; fleet = []; fleetState = ''; editId = null; draft = null; archId = null; archDraft = null; }
  function refreshFleet() {
    if (!user) return;
    var r = route();
    paintBar();
    if ((editId || archId) && (r === 'fleet/' + editId || r === 'fleet/' + archId)) return;   // не стираем форму
    if (r === '' && document.activeElement && document.activeElement.closest && document.activeElement.closest('.badd')) {   // на главной пишут в листок - обновляем только число
      var hn = document.querySelector('.hero .num'); if (hn) hn.textContent = fleet.filter(function (v) { return !v.archived; }).length; return;
    }
    if (asg && r === 'fleet/' + asg.vid) return;   // не стираем панель смены водителя
    if (r === 'fleet' && document.activeElement && document.activeElement.id === 'fq') paintFleet();   // не мешаем набирать поиск
    else if (r === '' || r.indexOf('fleet') === 0 || r === 'link-drivers') render();
  }
  function chip(cls, icon, text) { return '<span class="chip ' + cls + '">' + svg(icon) + esc(text) + '</span>'; }
  function daysText(n) { return n + ' ' + plural(n, t('days')); }
  function inspChip(v) {
    var I = window.TSL_IMPORT, L = I.level(v.inspectionDue), n = I.days(v.inspectionDue), txt;
    if (L === 'none') return chip('', 'clock', t('f_insp') + ': —');
    txt = L === 'overdue' ? t('insp_over').replace('{n}', daysText(-n)) : n === 0 ? t('today') : t('insp_in').replace('{n}', daysText(n));
    return chip({ green: 'ok', yellow: 'warn', red: 'bad', overdue: 'over' }[L], L === 'overdue' || L === 'red' ? 'alert' : 'clock', t('f_insp') + ': ' + txt);
  }
  function adblueChip(v) { return v.adblue === 'ok' ? chip('ok', 'check', t('a_ok')) : v.adblue === 'missing' ? chip('warn', 'alert', t('a_missing')) : chip('', 'alert', t('a_unset')); }
  function locChip(v) { return chip('', 'pin', v.location || '—'); }
  function statusChip(v) { return v.workStatus ? chip('', 'wrench', t('ws_' + v.workStatus)) : ''; }
  // Каждый статус лежит в своей ячейке: на компьютере ячейки выстраиваются в ровные колонки, даже если какого-то статуса у машины нет.
  function slot(h) { return '<span class="slot">' + (h || '') + '</span>'; }
  function chips(v) { return '<div class="chips' + (v.archived ? ' arch' : '') + '">' + (v.archived ? slot(chip('warn', 'alert', archLabel(v))) : '') + slot(locChip(v)) + slot(statusChip(v)) + slot(adblueChip(v)) + slot(inspChip(v)) + '</div>'; }
  function urgentBox(v) { return '<div class="urgent">' + svg('alert') + '<div><b>' + t('l_urgent') + '</b><p>' + esc(v.urgentNote) + '</p></div></div>'; }
  function driverText(v) { return v.driverId ? '<span class="dlink" data-go="' + esc(v.driverId) + '">' + esc(v.driverName) + '</span>' : v.driverName ? esc(v.driverName) : '<span class="mut">—</span>'; }
  function row(v) {
    return '<a class="row frow' + (v.archived ? ' farch' : '') + '" href="#/fleet/' + v.id + '"><div class="r1"><b class="plate">' + esc(v.plate) + '</b><span class="mm">' + esc(v.makeModel) + '</span>' +
      (v.urgentNote ? '<span class="urg" role="img" aria-label="' + esc(t('l_urgent')) + '">' + svg('alert') + '</span>' : '') + '</div>' +
      '<div class="drv">' + driverText(v) + '</div>' + chips(v) + '</a>';
  }
  function card(v) {
    return '<a class="card" href="#/fleet/' + v.id + '">' + cardPhoto(v) + '<div class="cb">' + (v.urgentNote ? urgentBox(v) : '') +
      '<div><b class="plate">' + esc(v.plate) + '</b><div class="mm">' + esc(v.makeModel) + ' · ' + esc(BODY[v.bodyType] || '') + '</div></div>' +
      '<div class="drv">' + driverText(v) + '</div>' + chips(v) + '</div></a>';
  }
  function opt(val, label, cur) { return '<option value="' + esc(val) + '"' + (val === cur ? ' selected' : '') + '>' + esc(label) + '</option>'; }
  function sel(key, label, options) {
    var cur = fl.f[key] || '';
    return '<label class="fsel"><span>' + label + '</span><select data-f="' + key + '">' + opt('', t('f_all'), cur) + options.map(function (o) { return opt(o[0], o[1], cur); }).join('') + '</select></label>';
  }
  function uniq(key) { var s = {}; fleet.forEach(function (v) { if (v[key]) s[v[key]] = 1; }); return Object.keys(s).sort().map(function (x) { return [x, x]; }); }
  function chk(key, label) { return '<label class="chk"><input type="checkbox" data-f="' + key + '"' + (fl.f[key] ? ' checked' : '') + '>' + label + '</label>'; }
  function fleetView() {
    var arN = fleet.filter(function (v) { return v.archived; }).length;
    if (fl.arch && !arN) fl.arch = false;
    var head = '<div class="page"><div class="phead"><h1><span class="ico">' + svg('fleet') + '</span>' + t(fl.arch ? 'f_archive' : 's_fleet') + '</h1><div class="pact">' +
      (fl.arch ? '<button type="button" class="btn small" id="farch">' + t('f_back_active') + '</button>'
        : '<a class="btn small" href="#/fleet/new" id="fadd">+ ' + t('a_add') + '</a>' + (arN ? '<button type="button" class="link" id="farch">' + t('f_archive') + ' (' + arN + ')</button>' : '')) + '</div></div>' + flashHtml();
    if (fleetState === '') return head + '<div class="splash"><p>' + t('loading') + '</p></div></div>';
    if (fleetState === 'error') return head + '<p class="msg">' + t('f_error') + '</p></div>';
    if (!shown().length && !fl.arch) return head + '<p class="lead">' + t('f_nodata') + '</p></div>';
    var body = Object.keys(BODY).filter(function (k) { return fleet.some(function (v) { return v.bodyType === k; }); }).map(function (k) { return [k, BODY[k]]; });
    var bar = '<div class="bar"><label class="search">' + svg('search') + '<input id="fq" type="search" autocomplete="off" placeholder="' + esc(t('f_search')) + '"></label>' +
      '<div class="seg" role="group" aria-label="' + esc(t('f_view')) + '"><button type="button" data-view="list" aria-pressed="false">' + svg('list') + '<span>' + t('f_list') + '</span></button>' +
      '<button type="button" data-view="cards" aria-pressed="false">' + svg('grid') + '<span>' + t('f_cards') + '</span></button></div>' +
      '<button type="button" class="fbtn" id="fopen" aria-expanded="' + fl.open + '">' + svg('filter') + t('f_filters') + '<span class="badge" id="fbadge"></span></button></div>';
    var panel = '<div class="panel" id="fpanel"' + (fl.open ? '' : ' hidden') + '>' + sel('loc', t('f_loc'), uniq('location')) +
      sel('status', t('f_status'), [['repair', t('ws_repair')], ['service', t('ws_service')], ['ready', t('ws_ready')], ['none', t('ws_none')]]) +
      sel('adblue', 'AdBlue', [['ok', t('a_ok')], ['missing', t('a_missing')]]) +
      sel('insp', t('f_insp'), [['green', t('i_green')], ['yellow', t('i_yellow')], ['red', t('i_red')], ['overdue', t('i_overdue')]]) +
      sel('body', t('f_body'), body) + sel('fwd', t('f_fwd'), uniq('forwarder')) +
      sel('now', t('f_now'), [['route', t('fb_route')], ['idle', t('fb_idle')], ['none', t('fb_none')]]) +
      '<label class="fsel"><span>' + t('f_sort') + '</span><select id="fsort">' + opt('no', t('f_sort_no'), fl.sort) + opt('insp', t('f_sort_insp'), fl.sort) + '</select></label>' +
      chk('urgent', t('f_urgent')) + chk('nodriver', t('f_nodriver')) + '<button type="button" class="link" id="freset">' + t('f_reset') + '</button></div>';
    return head + linkBanner() + bar + panel + '<p class="count" id="fcount"></p><div id="fl"></div></div>';
  }
  function syncView() {
    document.querySelectorAll('[data-view]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-view') === fl.view)); });
  }
  function paintFleet() {
    var out = document.getElementById('fl');
    if (!out) return;
    var F = window.TSL_FLEET, base = shown(), list = F.sorted(base.filter(function (v) { return F.matches(v, fl); }), fl.sort), n = 0;
    Object.keys(fl.f).forEach(function (k) { if (fl.f[k]) n++; });
    document.getElementById('fbadge').textContent = n ? String(n) : '';
    document.getElementById('fcount').textContent = t('f_count').replace('{n}', list.length).replace('{m}', base.length);
    out.className = fl.view === 'cards' ? 'cards' : 'rows';
    out.innerHTML = list.length ? list.map(fl.view === 'cards' ? card : row).join('') : '<p class="lead">' + t('f_empty') + '</p>';
  }
  function bindFleet() {
    var fa = document.getElementById('farch');
    if (fa) fa.addEventListener('click', function () { fl.arch = !fl.arch; render(); });
    var q = document.getElementById('fq');
    if (!q) return;
    q.value = fl.q;
    q.addEventListener('input', function () { fl.q = q.value; paintFleet(); });
    document.querySelectorAll('[data-view]').forEach(function (b) {
      b.addEventListener('click', function () {
        fl.view = b.getAttribute('data-view');
        try { localStorage.setItem('tsl.view', fl.view); } catch (e) {}
        syncView(); paintFleet();
      });
    });
    var panel = document.getElementById('fpanel'), fo = document.getElementById('fopen');
    fo.addEventListener('click', function () { fl.open = !fl.open; panel.hidden = !fl.open; fo.setAttribute('aria-expanded', String(fl.open)); });
    panel.addEventListener('change', function (e) {
      var el = e.target;
      if (el.hasAttribute('data-f')) fl.f[el.getAttribute('data-f')] = el.type === 'checkbox' ? el.checked : el.value;
      else if (el.id === 'fsort') fl.sort = el.value;
      paintFleet();
    });
    document.getElementById('freset').addEventListener('click', function () { fl.f = {}; fl.q = ''; fl.sort = 'no'; render(); });
    // имя водителя в списке ведёт в его карточку (сама строка ведёт в карточку авто)
    document.getElementById('fl').addEventListener('click', function (e) {
      var el = e.target && e.target.closest ? e.target.closest('[data-go]') : null;
      if (!el) return;
      e.preventDefault(); e.stopPropagation(); location.hash = '#/drivers/' + el.getAttribute('data-go');
    });
    syncView(); paintFleet();
  }
  function servicePhoneBlock(v) {
    if (!v.servicePhone) return v.archived ? '' : '<button type="button" class="btn small" id="sadd">' + t('s_add_phone') + '</button>';
    return phoneBlock({ phone: v.servicePhone });
  }
  function vehicleView(id) {
    var back = '<p><a class="back" href="#/fleet">' + t('s_fleet') + '</a></p>';
    if (fleetState === '') return '<div class="page">' + back + '<div class="splash"><p>' + t('loading') + '</p></div></div>';
    var v = fleet.filter(function (x) { return x.id === id; })[0];
    if (!v) return '<div class="page">' + back + '<p class="lead">' + t('f_empty') + '</p></div>';
    function dt(iso) { var p = iso.split('-').map(Number); return new Intl.DateTimeFormat(lang, { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(p[0], p[1] - 1, p[2])); }
    function kv(label, html) { return '<div class="kv"><dt>' + label + '</dt><dd>' + (html || '<span class="mut">—</span>') + '</dd></div>'; }
    var dep = v.noDeparture ? esc(t('dep_none')) : v.plannedDeparture ? esc(dt(v.plannedDeparture)) : '';
    return '<div class="page vehicle">' + back + flashHtml() + archBanner(v) + (v.urgentNote ? urgentBox(v) : '') +
      '<div class="vh"><div class="phcol">' + bigPhoto(v) + (editId === id ? '' : photoControls(v)) + '</div><div><h1 class="plate">' + esc(v.plate) + '</h1><p class="lead">' + esc(v.makeModel) + ' · ' + esc(BODY[v.bodyType] || '') + '</p>' + chips(v) + (editId === id ? '' : '<p class="ebar"><button type="button" class="btn small" id="ebtn">' + t('e_edit') + '</button></p>') + '</div></div>' +
      (editId === id ? editForm() : '<dl class="kvs">' + kv(t('l_sphone'), servicePhoneBlock(v)) + kv(t('l_driver'), driverLink(v)) + kv(t('l_fwd'), esc(v.forwarder)) + kv(t('l_loc'), esc(v.location)) +
      kv(t('l_status'), v.workStatus ? esc(t('ws_' + v.workStatus)) : '') + kv(t('l_dep'), dep) + kv('AdBlue', v.adblue ? esc(t(v.adblue === 'ok' ? 'a_ok' : 'a_missing')) : '') +
      kv(t('l_insp'), v.inspectionDue ? esc(dt(v.inspectionDue)) : '') + kv(t('l_tacho'), v.tachoSeal ? esc(t('ts_' + v.tachoSeal)) : '') + kv(t('l_parts'), esc(v.onboardParts)) +
      kv(t('l_notes'), esc(v.notes)) + kv(t('l_no'), esc(v.internalNo)) + kv(t('p_last_km'), v.mileage != null ? esc(kmText(v.mileage) + (v.mileageAt ? ' · ' + fmtDate(v.mileageAt) : '')) : '') + '</dl>' + asgBlock(v) + asgHistBlock('v') + protoBlock() + historyBlock() + archBlock(v)) + '</div>';
  }

  /* ---- фото автомобиля: добавить, заменить, удалить ---- */
  function hasPhoto(v) { return window.TSL_PHOTO.isSafe(v.photoThumb); }
  function cardPhoto(v) {
    return '<div class="ph' + (hasPhoto(v) ? ' hasimg' : '') + '">' + (hasPhoto(v) ? '<img src="' + esc(v.photoThumb) + '" alt="" loading="lazy">' : svg('fleet')) + '</div>';
  }
  function bigPhoto(v) {
    return hasPhoto(v) ? '<div class="ph big hasimg"><img id="vph" src="' + esc(v.photoThumb) + '" alt="' + esc(v.plate) + '"></div>'
      : '<div class="ph big">' + svg('fleet') + '<span>' + t('l_photo') + '</span></div>';
  }
  function photoControls(v) {
    return '<div class="pctl"><input id="pf" type="file" accept="image/*" hidden><button type="button" class="btn small" id="padd">' + t(hasPhoto(v) ? 'ph_replace' : 'ph_add') + '</button>' +
      (hasPhoto(v) ? '<button type="button" class="link" id="pdel">' + t('ph_del') + '</button>' : '') + '<p id="pmsg" class="msg" role="status"></p></div>';
  }
  function pstat(k, ok) { var m = document.getElementById('pmsg'); if (m) { m.className = 'msg' + (ok ? ' ok' : ''); m.textContent = k ? t(k) : ''; } }
  function pbusy(b) { ['padd', 'pdel'].forEach(function (x) { var el = document.getElementById(x); if (el) el.disabled = b; }); }
  function loadFull(id, v) {
    var img = document.getElementById('vph'), fb = window.TSL_FB, c = photoCache[id];
    if (!img || !hasPhoto(v)) return;
    if (c && c.thumb === v.photoThumb) { img.src = c.url; return; }
    fb.fs.getDoc(fb.fs.doc(fb.db, 'photos', id)).then(function (s) {
      var u = s.exists() ? s.data().dataUrl : '', cur = document.getElementById('vph');
      if (!window.TSL_PHOTO.isSafe(u)) return;
      photoCache[id] = { thumb: v.photoThumb, url: u };
      if (cur) cur.src = u;
    }, function () {});
  }
  function bindVehicle(id) {
    var v = fleet.filter(function (x) { return x.id === id; })[0], inp = document.getElementById('pf');
    if (!v || !inp) return;
    var fb = window.TSL_FB, fs = fb.fs;
    function fail(e) { pbusy(false); pstat(e && e.code === 'format' ? 'ph_format' : e && e.code === 'big' ? 'ph_big' : 'ph_err'); }
    document.getElementById('padd').addEventListener('click', function () { inp.click(); });
    inp.addEventListener('change', function () {
      var f = inp.files && inp.files[0];
      inp.value = '';
      if (!f) return;
      pbusy(true); pstat('ph_wait');
      window.TSL_PHOTO.compress(f).then(function (r) {
        var b = fs.writeBatch(fb.db);
        b.update(fs.doc(fb.db, 'vehicles', id), { photoThumb: r.thumb, photoUpdatedAt: fs.serverTimestamp() });
        b.set(fs.doc(fb.db, 'photos', id), { vehicleId: id, plate: v.plate, dataUrl: r.full, updatedAt: fs.serverTimestamp() });
        photoCache[id] = { thumb: r.thumb, url: r.full };
        return b.commit();
      }).then(function () { pbusy(false); pstat('ph_done', true); }, fail);
    });
    var del = document.getElementById('pdel');
    if (del) del.addEventListener('click', function () {
      if (!window.confirm(t('ph_confirm_del'))) return;
      pbusy(true); pstat('ph_wait');
      var b = fs.writeBatch(fb.db);
      b.update(fs.doc(fb.db, 'vehicles', id), { photoThumb: fs.deleteField(), photoUpdatedAt: fs.deleteField() });
      b.delete(fs.doc(fb.db, 'photos', id));
      delete photoCache[id];
      b.commit().then(function () { pbusy(false); pstat('ph_deleted', true); }, fail);
    });
    loadFull(id, v);
  }

  /* ---- редактирование карточки автомобиля ---- */
  var FIELDS = ['plate', 'makeModel', 'bodyType', 'servicePhone', 'forwarder', 'location', 'workStatus', 'plannedDeparture', 'noDeparture', 'adblue', 'inspectionDue', 'tachoSeal', 'onboardParts', 'notes', 'urgentNote'];
  var LBL = { plate: 'l_plate', servicePhone: 'l_sphone', makeModel: 'l_model', bodyType: 'l_body', driverName: 'l_driver', forwarder: 'l_fwd', location: 'l_loc', workStatus: 'l_status', plannedDeparture: 'l_dep', noDeparture: 'l_dep',
    inspectionDue: 'l_insp', tachoSeal: 'l_tacho', onboardParts: 'l_parts', notes: 'l_notes', urgentNote: 'l_urgent', archived: 'l_archive', archiveReason: 'ar_reason', archiveNote: 'ar_note', internalNo: 'l_no' };
  var editId = null, draft = null, flash = '', flashNext = '', archId = null, archDraft = null;
  function dflt(k) { return k === 'noDeparture' ? false : ''; }
  function cur(v, k) { return v[k] === undefined ? dflt(k) : v[k]; }
  function draftFrom(v) { var d = {}; FIELDS.forEach(function (k) { d[k] = cur(v, k); }); return d; }
  function one(s) { return String(s || '').replace(/\s+/g, ' ').trim(); }
  function multi(s) { return String(s || '').replace(/[ \t]+/g, ' ').replace(/ *\n */g, '\n').trim(); }
  function nextFrom() {
    var d = draft, n = {};
    n.plate = one(d.plate).replace(/\s+/g, '').toUpperCase();
    n.servicePhone = window.TSL_DRIVERS.cleanPhone(d.servicePhone);
    n.makeModel = one(d.makeModel); n.driverName = one(d.driverName); n.forwarder = one(d.forwarder); n.location = one(d.location);
    n.bodyType = d.bodyType; n.workStatus = d.workStatus; n.adblue = d.adblue; n.tachoSeal = d.tachoSeal;
    n.noDeparture = !!d.noDeparture; n.plannedDeparture = n.noDeparture ? '' : d.plannedDeparture; n.inspectionDue = d.inspectionDue;
    n.onboardParts = multi(d.onboardParts); n.notes = multi(d.notes); n.urgentNote = multi(d.urgentNote);
    return n;
  }
  function changedKeys(v) { var n = nextFrom(); return FIELDS.filter(function (k) { return n[k] !== cur(v, k); }); }
  function flashHtml() { return flash ? '<p class="msg' + (flash === 'e_err' ? '' : ' ok') + '" role="status">' + t(flash) + '</p>' : ''; }
  function fld(k, label, html, cls) { return '<div class="field' + (cls ? ' ' + cls : '') + '"><label for="e_' + k + '">' + label + '</label>' + html + '</div>'; }
  function einp(k, type, extra) { return '<input id="e_' + k + '" data-k="' + k + '" type="' + type + '" value="' + esc(draft[k]) + '"' + (extra || '') + '>'; }
  function earea(k) { return '<textarea id="e_' + k + '" data-k="' + k + '" rows="3">' + esc(draft[k]) + '</textarea>'; }
  function esel(k, options) { return '<select id="e_' + k + '" data-k="' + k + '">' + options.map(function (o) { return opt(o[0], o[1], draft[k]); }).join('') + '</select>'; }
  function dlist(id, key) { return '<datalist id="' + id + '">' + uniq(key).map(function (o) { return '<option value="' + esc(o[0]) + '">'; }).join('') + '</datalist>'; }
  function editForm(mode) {
    var d = draft;
    function sec(title, html) { return '<section class="esec"><h2>' + title + '</h2>' + html + '</section>'; }
    return '<div class="eform" id="eform">' +
      sec(t('e_sec_main'), (mode === 'new' ? fld('internalNo', t('l_no'), einp('internalNo', 'number', ' min="1" step="1" inputmode="numeric"')) : '') + fld('plate', t('l_plate'), einp('plate', 'text', ' autocapitalize="characters" autocomplete="off"')) + fld('makeModel', t('l_model'), einp('makeModel', 'text')) +
        fld('servicePhone', t('l_sphone'), einp('servicePhone', 'tel', ' inputmode="tel" autocomplete="off" placeholder="+48…"') + '<small class="mut">' + t('dr_phone_hint') + '</small>') + fld('bodyType', t('l_body'), esel('bodyType', [['', '—']].concat(Object.keys(BODY).map(function (k) { return [k, BODY[k]]; })))) +
        fld('forwarder', t('l_fwd'), einp('forwarder', 'text', ' list="dl_fwd" autocomplete="off"') + dlist('dl_fwd', 'forwarder'))) +
      sec(t('e_sec_state'), fld('location', t('l_loc'), einp('location', 'text', ' list="dl_loc" autocomplete="off"') + dlist('dl_loc', 'location')) +
        fld('workStatus', t('l_status'), esel('workStatus', [['', t('ws_none')], ['repair', t('ws_repair')], ['service', t('ws_service')], ['ready', t('ws_ready')]])) +
        fld('plannedDeparture', t('l_dep'), einp('plannedDeparture', 'date', d.noDeparture ? ' disabled' : '') + '<label class="chk"><input type="checkbox" data-k="noDeparture"' + (d.noDeparture ? ' checked' : '') + '>' + t('dep_none') + '</label>') +
        fld('adblue', 'AdBlue', esel('adblue', [['', '—'], ['ok', t('a_ok')], ['missing', t('a_missing')]]))) +
      sec(t('e_sec_docs'), fld('inspectionDue', t('l_insp'), einp('inspectionDue', 'date')) + fld('tachoSeal', t('l_tacho'), esel('tachoSeal', [['', '—'], ['yes', t('ts_yes')], ['no', t('ts_no')], ['na', t('ts_na')]]))) +
      sec(t('e_sec_notes'), fld('onboardParts', t('l_parts'), earea('onboardParts'), 'wide') + fld('notes', t('l_notes'), earea('notes'), 'wide') + fld('urgentNote', t('l_urgent'), earea('urgentNote'), 'wide')) +
      '<p id="emsg" class="msg" role="alert"></p><div class="ebtns"><button type="button" class="btn" id="esave">' + t(mode === 'new' ? 'a_save' : 'e_save') + '</button><button type="button" class="link" id="ecancel">' + t('e_cancel') + '</button></div></div>';
  }
  function historyBlock() { return '<details class="hist" id="hist"><summary>' + t('h_title') + '</summary><div id="histbox" class="hbox"></div></details>'; }
  function valText(k, x) {
    if (k === 'bodyType') return BODY[x] || x;
    if (k === 'workStatus') return t(x ? 'ws_' + x : 'ws_none');
    if (k === 'adblue') return t(x === 'ok' ? 'a_ok' : 'a_missing');
    if (k === 'tachoSeal') return t('ts_' + x);
    if (k === 'archived') return t(x ? 'ar_banner' : 'ar_active');
    if (k === 'archiveReason') return x ? t('ar_' + x) : '—';
    if (k === 'noDeparture') return x ? t('dep_none') : '—';
    return x === '' || x === undefined || x === null ? '—' : String(x);
  }
  function loadHistory(id) {
    var fb = window.TSL_FB, fs = fb.fs, box = document.getElementById('histbox');
    if (!box) return;
    box.textContent = t('loading');
    fs.getDocs(fs.query(fs.collection(fb.db, 'vehicles', id, 'history'), fs.orderBy('at', 'desc'), fs.limit(20))).then(function (snap) {
      var el = document.getElementById('histbox');
      if (!el) return;
      if (snap.empty) { el.textContent = t('h_empty'); return; }
      el.innerHTML = snap.docs.map(function (d) {
        var h = d.data(), at = h.at && h.at.toDate ? h.at.toDate() : new Date();
        var items = h.created ? '<li>' + esc(t('h_created')) + '</li>' : Object.keys(h.changes || {}).map(function (k) {
          var c = h.changes[k];
          return '<li><b>' + esc(k === 'adblue' ? 'AdBlue' : t(LBL[k] || 'l_notes')) + ':</b> ' + esc(valText(k, c[0])) + ' → ' + esc(valText(k, c[1])) + '</li>';
        }).join('');
        return '<div class="he"><div class="hd">' + esc(new Intl.DateTimeFormat(lang, { dateStyle: 'medium', timeStyle: 'short' }).format(at)) + ' · ' + esc(h.by || '') + '</div><ul>' + items + '</ul></div>';
      }).join('');
    }, function () { var el = document.getElementById('histbox'); if (el) el.textContent = t('e_err'); });
  }
  // Служебный номер: пустой можно; иначе обязателен «+» и цифры; один номер - одна машина.
  function spCheck(n, selfId) {
    if (!n.servicePhone) return '';
    if (!window.TSL_DRIVERS.phoneOk(n.servicePhone)) return 'e_req_sphone';
    var dig = n.servicePhone.replace(/\D/g, '');
    return fleet.some(function (x) { return x.id !== selfId && String(x.servicePhone || '').replace(/\D/g, '') === dig; }) ? 'e_dup_sphone' : '';
  }
  function save(v) {
    var n = nextFrom(), keys = changedKeys(v), fb = window.TSL_FB, fs = fb.fs, msg = document.getElementById('emsg'), F = window.TSL_FLEET;
    function bad(k) { msg.textContent = t(k); }
    if (!n.plate) return bad('e_req_plate');
    if (fleet.some(function (x) { return x.id !== v.id && F.alnum(x.plate) === F.alnum(n.plate); })) return bad('e_dup');
    if (n.inspectionDue && (!/^\d{4}-\d{2}-\d{2}$/.test(n.inspectionDue) || n.inspectionDue < '2000-01-01' || n.inspectionDue > '2100-12-31')) return bad('e_req_insp');
    var sp = spCheck(n, v.id); if (sp) return bad(sp);
    if (!keys.length) return bad('e_nochange');
    var patch = {}, changes = {}, b = fs.writeBatch(fb.db);
    keys.forEach(function (k) { patch[k] = n[k]; changes[k] = [cur(v, k), n[k]]; });
    patch.updatedAt = fs.serverTimestamp(); patch.updatedBy = user.email;
    b.update(fs.doc(fb.db, 'vehicles', v.id), patch);
    b.set(fs.doc(fs.collection(fb.db, 'vehicles', v.id, 'history')), { at: fs.serverTimestamp(), by: user.email, plate: n.plate, changes: changes });
    if (patch.plate && hasPhoto(v)) b.update(fs.doc(fb.db, 'photos', v.id), { plate: n.plate });
    if (patch.plate && drById(v.driverId)) b.update(fs.doc(fb.db, 'drivers', v.driverId), { plate: n.plate });
    editId = null; draft = null; flash = 'e_saved';
    b.commit().catch(function () { flash = 'e_err'; render(); });
    render();
  }
  function onField(e) {
    var el = e.target, k = el && el.getAttribute && el.getAttribute('data-k');
    if (!k) return;
    draft[k] = el.type === 'checkbox' ? el.checked : el.value;
    if (k === 'noDeparture') { var dp = document.getElementById('e_plannedDeparture'); if (dp) dp.disabled = el.checked; }
  }
  function bindEdit(id) {
    var v = fleet.filter(function (x) { return x.id === id; })[0];
    if (!v) return;
    var eb = document.getElementById('ebtn'), hd = document.getElementById('hist');
    if (eb) eb.addEventListener('click', function () { editId = id; draft = draftFrom(v); flash = ''; render(); });
    var sa = document.getElementById('sadd'), cp = document.getElementById('dcopy');
    if (sa) sa.addEventListener('click', function () { editId = id; draft = draftFrom(v); flash = ''; render(); var f = document.getElementById('e_servicePhone'); if (f && f.focus) f.focus(); });
    if (cp) cp.addEventListener('click', function () { copyPhone({ phone: v.servicePhone }); });
    if (hd) hd.addEventListener('toggle', function () { if (hd.open) loadHistory(id); });
    bindAsg(v); bindAsgHist('v', id); bindProtoBlock('vehicleId', id);
    var ea = document.getElementById('earch'), er = document.getElementById('erestore'), ap = document.getElementById('arpanel');
    if (ea) ea.addEventListener('click', function () { archId = id; archDraft = { reason: '', note: '' }; render(); });
    if (er) er.addEventListener('click', function () { restore(v); });
    if (ap && archId === id) {
      var onArch = function (e) { var el = e.target, a = el && el.getAttribute && el.getAttribute('data-a'); if (a) archDraft[a] = el.value; };
      ap.addEventListener('input', onArch); ap.addEventListener('change', onArch);
      document.getElementById('arno').addEventListener('click', function () { archId = null; archDraft = null; render(); });
      document.getElementById('arok').addEventListener('click', function () { doArchive(v); });
    }
    if (editId !== id) return;
    var form = document.getElementById('eform');
    form.addEventListener('input', onField);
    form.addEventListener('change', onField);
    document.getElementById('ecancel').addEventListener('click', function () {
      if (changedKeys(v).length && !window.confirm(t('e_confirm_cancel'))) return;
      editId = null; draft = null; render();
    });
    document.getElementById('esave').addEventListener('click', function () { save(v); });
  }

  /* ---- состав автопарка: добавить, снять с учёта (архив), вернуть ---- */
  function shown() { return fleet.filter(function (v) { return !!v.archived === fl.arch; }); }
  function archLabel(v) { return t('ar_banner') + (v.archiveReason ? ': ' + t('ar_' + v.archiveReason) : ''); }
  function nextNo() { return fleet.reduce(function (m, v) { return Math.max(m, v.internalNo || 0); }, 0) + 1; }
  function newDraft() {
    var d = {}; FIELDS.forEach(function (k) { d[k] = dflt(k); });
    d.internalNo = String(nextNo());
    return d;
  }
  function addView() {
    var back = '<p><a class="back" href="#/fleet">' + t('s_fleet') + '</a></p>';
    if (fleetState === '') return '<div class="page">' + back + '<div class="splash"><p>' + t('loading') + '</p></div></div>';
    if (editId !== 'new' || !draft) { editId = 'new'; draft = newDraft(); }
    return '<div class="page">' + back + '<h1>' + t('a_title') + '</h1>' + editForm('new') + '</div>';
  }
  function bindAdd() {
    var form = document.getElementById('eform');
    if (!form || editId !== 'new') return;
    form.addEventListener('input', onField);
    form.addEventListener('change', onField);
    document.getElementById('ecancel').addEventListener('click', function () {
      if (JSON.stringify(draft) !== JSON.stringify(newDraft()) && !window.confirm(t('e_confirm_cancel'))) return;
      editId = null; draft = null; location.hash = '#/fleet';
    });
    document.getElementById('esave').addEventListener('click', addVehicle);
  }
  function addVehicle() {
    var n = nextFrom(), no = parseInt(draft.internalNo, 10), fb = window.TSL_FB, fs = fb.fs, F = window.TSL_FLEET;
    function bad(k) { var m = document.getElementById('emsg'); if (m) m.textContent = t(k); }
    function unlock() { var s = document.getElementById('esave'); if (s) s.disabled = false; }
    if (!n.plate) return bad('e_req_plate');
    var dup = fleet.filter(function (x) { return F.alnum(x.plate) === F.alnum(n.plate); })[0];
    if (dup) return bad(dup.archived ? 'e_dup_arch' : 'e_dup');
    if (!/^\d+$/.test(String(draft.internalNo).trim()) || no < 1 || fleet.some(function (x) { return x.internalNo === no; })) return bad('e_no');
    if (n.inspectionDue && (!/^\d{4}-\d{2}-\d{2}$/.test(n.inspectionDue) || n.inspectionDue < '2000-01-01' || n.inspectionDue > '2100-12-31')) return bad('e_req_insp');
    var sp = spCheck(n, ''); if (sp) return bad(sp);
    var id = 'v' + no, ref = fs.doc(fb.db, 'vehicles', id);
    document.getElementById('esave').disabled = true;
    fs.getDoc(ref).then(function (s) {
      if (s.exists()) { unlock(); return bad('e_no'); }
      var d = { internalNo: no, plate: n.plate, makeModel: n.makeModel, driverName: n.driverName, location: n.location, workStatus: n.workStatus, notes: n.notes, urgentNote: n.urgentNote,
        bodyType: n.bodyType, forwarder: n.forwarder, onboardParts: n.onboardParts, plannedDeparture: n.plannedDeparture, noDeparture: n.noDeparture, adblue: n.adblue,
        inspectionDue: n.inspectionDue, tachoSeal: n.tachoSeal, servicePhone: n.servicePhone, photos: [], createdAt: fs.serverTimestamp(), createdBy: user.email };
      var b = fs.writeBatch(fb.db);
      b.set(ref, d);
      b.set(fs.doc(fs.collection(fb.db, 'vehicles', id, 'history')), { at: fs.serverTimestamp(), by: user.email, plate: n.plate, created: true, changes: {} });
      editId = null; draft = null; flashNext = 'a_added';
      b.commit().catch(function () { flash = 'e_err'; render(); });
      location.hash = '#/fleet/' + id;
    }, function () { unlock(); bad('e_err'); });
  }
  function archBanner(v) {
    if (!v.archived) return '';
    var at = v.archivedAt && v.archivedAt.toDate ? v.archivedAt.toDate() : null;
    var meta = [at ? new Intl.DateTimeFormat(lang, { dateStyle: 'medium' }).format(at) : '', v.archivedBy || '', v.archiveNote || ''].filter(Boolean).map(esc).join(' · ');
    return '<div class="archbox"><b>' + esc(archLabel(v)) + '</b>' + (meta ? '<p>' + meta + '</p>' : '') + '<button type="button" class="btn small" id="erestore">' + t('ar_restore') + '</button></div>';
  }
  function archBlock(v) {
    if (v.archived) return '';
    if (archId !== v.id) return '<p class="dz"><button type="button" class="btn danger small" id="earch">' + t('ar_btn') + '</button></p>';
    var reasons = [['', t('ar_pick')], ['sold', t('ar_sold')], ['scrapped', t('ar_scrapped')], ['accident', t('ar_accident')], ['other', t('ar_other')]];
    return '<section class="esec archp" id="arpanel"><h2>' + t('ar_title') + '</h2><p class="wide">' + t('ar_text').replace('{plate}', '<b>' + esc(v.plate) + '</b>') + '</p>' +
      '<div class="field"><label for="ar_reason">' + t('ar_reason') + '</label><select id="ar_reason" data-a="reason">' + reasons.map(function (o) { return opt(o[0], o[1], archDraft.reason); }).join('') + '</select></div>' +
      '<div class="field"><label for="ar_note">' + t('ar_note') + '</label><textarea id="ar_note" data-a="note" rows="2">' + esc(archDraft.note) + '</textarea></div>' +
      '<p id="armsg" class="msg wide" role="alert"></p><div class="ebtns wide"><button type="button" class="btn danger solid" id="arok">' + t('ar_confirm').replace('{plate}', esc(v.plate)) +
      '</button><button type="button" class="link" id="arno">' + t('e_cancel') + '</button></div></section>';
  }
  function histRef(fb, id) { return fb.fs.doc(fb.fs.collection(fb.db, 'vehicles', id, 'history')); }
  function doArchive(v) {
    var fb = window.TSL_FB, fs = fb.fs, msg = document.getElementById('armsg');
    if (!archDraft.reason) { msg.textContent = t('ar_req'); return; }
    var note = multi(archDraft.note), b = fs.writeBatch(fb.db);
    b.update(fs.doc(fb.db, 'vehicles', v.id), { archived: true, archivedAt: fs.serverTimestamp(), archivedBy: user.email, archiveReason: archDraft.reason, archiveNote: note, updatedAt: fs.serverTimestamp(), updatedBy: user.email });
    b.set(histRef(fb, v.id), { at: fs.serverTimestamp(), by: user.email, plate: v.plate, changes: { archived: [false, true], archiveReason: ['', archDraft.reason], archiveNote: ['', note] } });
    if (v.driverId) {   // водитель снимается с авто датой снятия с учёта
      var day = today();
      if (v.assignId) closeA(b, fb, v.assignId, AS().canClose(v.assignFrom, day) ? day : v.assignFrom, '');
      if (drById(v.driverId)) b.update(fs.doc(fb.db, 'drivers', v.driverId), unlinkDriver(fs));
      b.update(fs.doc(fb.db, 'vehicles', v.id), unlinkVehicle(fs));
    }
    archId = null; archDraft = null; flash = 'ar_done';
    b.commit().catch(function () { flash = 'e_err'; render(); });
    render();
  }
  function restore(v) {
    var fb = window.TSL_FB, fs = fb.fs;
    if (!window.confirm(t('ar_restore_confirm').replace('{plate}', v.plate))) return;
    var b = fs.writeBatch(fb.db), del = fs.deleteField();
    b.update(fs.doc(fb.db, 'vehicles', v.id), { archived: del, archivedAt: del, archivedBy: del, archiveReason: del, archiveNote: del, updatedAt: fs.serverTimestamp(), updatedBy: user.email });
    b.set(histRef(fb, v.id), { at: fs.serverTimestamp(), by: user.email, plate: v.plate, changes: { archived: [true, false] } });
    flash = 'ar_restored';
    b.commit().catch(function () { flash = 'e_err'; render(); });
    render();
  }


  /* ---- закрепление авто за водителями: назначить, сменить, снять, история ---- */
  // Текущее закрепление хранится в карточках (у авто driverId/assignId/assignFrom, у водителя vehicleId/plate/assignId/assignFrom),
  // а вся история - в коллекции assignments. Записи истории не удаляются и не правятся задним числом, только помечаются как ошибочные.
  var WHO = ['Mykola', 'Patryk'];
  var asg = null;   // открытая панель: { vid, mode: 'set'|'clear', driverId, date, who }
  var asgCache = {};
  function AS() { return window.TSL_ASSIGN; }
  function today() { return DR().iso(new Date()); }
  function loadWho() { try { var s = localStorage.getItem('tsl.who'); if (WHO.indexOf(s) > -1) return s; } catch (e) {} return ''; }
  function saveWho(w) { try { localStorage.setItem('tsl.who', w); } catch (e) {} }
  function drById(id) { return id ? drivers.filter(function (x) { return x.id === id; })[0] : null; }
  function vById(id) { return id ? fleet.filter(function (x) { return x.id === id; })[0] : null; }
  function asRef(fb, id) { return id ? fb.fs.doc(fb.db, 'assignments', id) : fb.fs.doc(fb.fs.collection(fb.db, 'assignments')); }
  function unlinkVehicle(fs) { var del = fs.deleteField(); return { driverId: del, driverName: '', assignId: del, assignFrom: del, updatedAt: fs.serverTimestamp(), updatedBy: user.email }; }
  function unlinkDriver(fs) { var del = fs.deleteField(); return { vehicleId: del, plate: del, assignId: del, assignFrom: del }; }
  function closeA(b, fb, id, date, who) { b.update(asRef(fb, id), { to: date, closedAt: fb.fs.serverTimestamp(), closedBy: user.email, closedWho: who || '' }); }
  function driverLink(v) { return v.driverId ? '<a href="#/drivers/' + esc(v.driverId) + '">' + esc(v.driverName || '—') + '</a>' : v.driverName ? esc(v.driverName) + ' <small class="mut">(' + esc(t('as_unlinked')) + ')</small>' : ''; }
  function asgBlock(v) {
    if (v.archived) return '';
    if (!asg || asg.vid !== v.id) {
      return '<p class="asbar"><button type="button" class="btn small" id="asset">' + t(v.driverId || v.driverName ? 'as_change' : 'as_assign') + '</button>' +
        (v.driverId ? '<button type="button" class="link" id="asclr">' + t('as_clear') + '</button>' : '') + '</p>';
    }
    var list = drivers.filter(function (d) { return !d.archived && d.id !== v.driverId; }).sort(function (a, b) { return DR().norm(a.name).localeCompare(DR().norm(b.name)); });
    var opts = [['', t('as_pick')]].concat(list.map(function (d) { return [d.id, d.name + (d.plate ? ' · ' + d.plate : '')]; }));
    var who = WHO.map(function (w) { return '<label class="chk"><input type="radio" name="aswho" data-a="who" value="' + w + '"' + (asg.who === w ? ' checked' : '') + '>' + w + '</label>'; }).join('');
    return '<section class="esec archp" id="aspanel"><h2>' + t(asg.mode === 'clear' ? 'as_title_clear' : v.driverId || v.driverName ? 'as_change' : 'as_assign') + '</h2>' +
      (asg.mode === 'set' ? '<div class="field"><label for="as_driver">' + t('as_driver') + '</label><select id="as_driver" data-a="driverId">' + opts.map(function (o) { return opt(o[0], o[1], asg.driverId); }).join('') + '</select></div>' : '') +
      '<div class="field"><label for="as_date">' + t('as_date') + '</label><input id="as_date" data-a="date" type="date" value="' + esc(asg.date) + '"></div>' +
      '<div class="field wide"><span class="flabel">' + t('as_who') + '</span><div class="who">' + who + '</div></div>' +
      '<div class="wide asprev" id="asprev">' + asgPreview(v) + '</div>' +
      '<p id="asmsg" class="msg wide" role="alert"></p><div class="ebtns wide"><button type="button" class="btn solid" id="asok">' + t('as_confirm') + '</button><button type="button" class="link" id="asno">' + t('e_cancel') + '</button></div></section>';
  }
  function asgPreview(v) {
    var out = [], date = DR().isDate(asg.date) ? fmtDate(asg.date) : '…', nd = asg.mode === 'set' ? drById(asg.driverId) : null;
    if (v.driverId) out.push(t('as_close').replace('{name}', v.driverName).replace('{plate}', v.plate).replace('{date}', date));
    if (nd && nd.vehicleId && nd.vehicleId !== v.id) out.push(t('as_move').replace('{name}', nd.name).replace(/\{plate\}/g, nd.plate || '').replace('{date}', date));
    if (nd) out.push(t('as_open').replace('{name}', nd.name).replace('{plate}', v.plate).replace('{date}', date));
    return out.map(function (x) { return '<p>' + esc(x) + '</p>'; }).join('');
  }
  function doAssign(v) {
    var fb = window.TSL_FB, fs = fb.fs, msg = document.getElementById('asmsg'), A = AS(), date = asg.date;
    function bad(k, d) { msg.textContent = t(k).replace('{date}', d ? fmtDate(d) : ''); }
    var nd = asg.mode === 'set' ? drById(asg.driverId) : null;
    if (asg.mode === 'set' && !nd) return bad('as_req_driver');
    if (!DR().isDate(date) || date < '2000-01-01' || date > '2100-12-31') return bad('as_req_date');
    if (!asg.who) return bad('as_req_who');
    if (v.driverId && !A.canClose(v.assignFrom, date)) return bad('as_req_after', v.assignFrom);
    if (nd && nd.vehicleId && nd.vehicleId !== v.id && !A.canClose(nd.assignFrom, date)) return bad('as_req_after', nd.assignFrom);
    var b = fs.writeBatch(fb.db), ts = fs.serverTimestamp(), oldName = v.driverName || '';
    if (v.driverId) {
      if (v.assignId) closeA(b, fb, v.assignId, date, asg.who);
      if (drById(v.driverId)) b.update(fs.doc(fb.db, 'drivers', v.driverId), unlinkDriver(fs));
    }
    if (!nd) {
      b.update(fs.doc(fb.db, 'vehicles', v.id), unlinkVehicle(fs));
      b.set(histRef(fb, v.id), { at: ts, by: user.email, plate: v.plate, changes: { driverName: [oldName, ''] } });
    } else {
      var ov = nd.vehicleId && nd.vehicleId !== v.id ? vById(nd.vehicleId) : null;
      if (nd.assignId && ov) closeA(b, fb, nd.assignId, date, asg.who);
      if (ov) {
        b.update(fs.doc(fb.db, 'vehicles', ov.id), unlinkVehicle(fs));
        b.set(histRef(fb, ov.id), { at: ts, by: user.email, plate: ov.plate, changes: { driverName: [ov.driverName || '', ''] } });
      }
      var ref = asRef(fb);
      b.set(ref, { vehicleId: v.id, plate: v.plate, driverId: nd.id, driverName: nd.name, from: date, fromUnknown: false, to: '', source: 'manual', who: asg.who, by: user.email, createdAt: ts });
      b.update(fs.doc(fb.db, 'vehicles', v.id), { driverId: nd.id, driverName: nd.name, assignId: ref.id, assignFrom: date, updatedAt: ts, updatedBy: user.email });
      b.update(fs.doc(fb.db, 'drivers', nd.id), { vehicleId: v.id, plate: v.plate, assignId: ref.id, assignFrom: date });
      b.set(histRef(fb, v.id), { at: ts, by: user.email, plate: v.plate, changes: { driverName: [oldName, nd.name] } });
    }
    saveWho(asg.who);
    flash = nd ? 'as_done' : 'as_cleared'; asg = null;
    b.commit().catch(function () { flash = 'e_err'; render(); });
    render();
  }
  function bindAsg(v) {
    var s = document.getElementById('asset'), c = document.getElementById('asclr'), p = document.getElementById('aspanel');
    if (s) s.addEventListener('click', function () { asg = { vid: v.id, mode: 'set', driverId: '', date: today(), who: loadWho() }; flash = ''; render(); });
    if (c) c.addEventListener('click', function () { asg = { vid: v.id, mode: 'clear', driverId: '', date: today(), who: loadWho() }; flash = ''; render(); });
    if (!p || !asg || asg.vid !== v.id) return;
    var on = function (e) {
      var el = e.target, a = el && el.getAttribute && el.getAttribute('data-a');
      if (!a) return;
      asg[a] = el.value;
      var pv = document.getElementById('asprev'); if (pv) pv.innerHTML = asgPreview(v);
    };
    p.addEventListener('input', on); p.addEventListener('change', on);
    document.getElementById('asno').addEventListener('click', function () { asg = null; render(); });
    document.getElementById('asok').addEventListener('click', function () { doAssign(v); });
  }

  // История закреплений: kind 'v' - в карточке авто (кто ездил), 'd' - в карточке водителя (на каких авто).
  function asgHistBlock(kind) { return '<details class="hist" id="ahist"><summary>' + t(kind === 'v' ? 'as_hist_v' : 'as_hist_d') + '</summary><div id="ahistbox" class="hbox"></div></details>'; }
  function periodText(a) {
    var to = a.to || today();
    if (a.fromUnknown || !DR().isDate(a.from)) return '';
    var m = DR().months(a.from, to);
    if (m < 1) { var n = Math.max(0, AS().days(a.from, to)); return n + ' ' + plural(n, t('days')); }
    var y = Math.floor(m / 12), mo = m % 12, out = [];
    if (y) out.push(y + ' ' + plural(y, t('dr_yr')));
    if (mo) out.push(mo + ' ' + plural(mo, t('dr_mo')));
    return out.join(' ');
  }
  function asgRow(a, kind) {
    var cur = !a.to && !a.void, d = drById(a.driverId), v = vById(a.vehicleId);
    var who = kind === 'v' ? '<a href="#/drivers/' + esc(a.driverId) + '">' + esc(d ? d.name : a.driverName) + '</a>' : '<a href="#/fleet/' + esc(a.vehicleId) + '">' + esc(v ? v.plate : a.plate) + '</a>';
    var span = (a.fromUnknown ? t('as_start') : fmtDate(a.from)) + ' → ' + (a.to ? fmtDate(a.to) : t('as_now')), len = periodText(a);
    var meta = [a.who, a.by].filter(Boolean).join(' · ');
    return '<div class="he asrow' + (a.void ? ' void' : '') + '"><div class="hd"><b>' + who + '</b>' + (cur ? ' ' + chip('ok', 'check', t('as_current')) : '') + (a.void ? ' ' + chip('warn', 'alert', t('as_voided')) : '') + '</div>' +
      '<div class="asspan">' + esc(span) + (len ? ' · ' + esc(len) : '') + '</div>' + (meta ? '<div class="mut">' + esc(meta) + '</div>' : '') +
      (a.void ? '' : '<button type="button" class="link" data-void="' + esc(a.id) + '">' + t('as_void') + '</button>') + '</div>';
  }
  function loadAsg(kind, id) {
    var fb = window.TSL_FB, fs = fb.fs, box = document.getElementById('ahistbox');
    if (!box) return;
    box.textContent = t('loading');
    fs.getDocs(fs.query(fs.collection(fb.db, 'assignments'), fs.where(kind === 'v' ? 'vehicleId' : 'driverId', '==', id))).then(function (snap) {
      var el = document.getElementById('ahistbox');
      if (!el) return;
      var list = snap.docs.map(function (x) { var a = x.data(); a.id = x.id; asgCache[a.id] = a; return a; });
      el.innerHTML = list.length ? AS().sorted(list).map(function (a) { return asgRow(a, kind); }).join('') : esc(t('as_empty'));
    }, function () { var el = document.getElementById('ahistbox'); if (el) el.textContent = t('e_err'); });
  }
  function bindAsgHist(kind, id) {
    var hd = document.getElementById('ahist'), box = document.getElementById('ahistbox');
    if (!hd) return;
    hd.addEventListener('toggle', function () { if (hd.open) loadAsg(kind, id); });
    box.addEventListener('click', function (e) {
      var el = e.target, vid = el && el.getAttribute && el.getAttribute('data-void');
      if (vid) voidAsg(asgCache[vid], kind, id);
    });
  }
  function voidAsg(a, kind, id) {
    if (!a || a.void || !window.confirm(t('as_void_confirm'))) return;
    var fb = window.TSL_FB, fs = fb.fs, b = fs.writeBatch(fb.db), ts = fs.serverTimestamp(), v = vById(a.vehicleId), d = drById(a.driverId);
    b.update(asRef(fb, a.id), { void: true, voidAt: ts, voidBy: user.email });
    if (!a.to && v && v.assignId === a.id) {
      b.update(fs.doc(fb.db, 'vehicles', v.id), unlinkVehicle(fs));
      b.set(histRef(fb, v.id), { at: ts, by: user.email, plate: v.plate, changes: { driverName: [v.driverName || '', ''] } });
    }
    if (!a.to && d && d.assignId === a.id) b.update(fs.doc(fb.db, 'drivers', d.id), unlinkDriver(fs));
    a.void = true;
    b.commit().then(function () { loadAsg(kind, id); }, function () { var el = document.getElementById('ahistbox'); if (el) el.textContent = t('e_err'); });
    var el = document.getElementById('ahistbox'); if (el) el.textContent = t('loading');
  }

  // Однократная связка: водители, вписанные в авто текстом, -> записи раздела «Водители».
  var lk = null;   // { picks: { vehicleId: driverId | '' | '__clear' }, who }
  function linkRows() { return AS().autoLink(fleet, drivers); }
  function unlinkedCount() { return fleet.filter(function (v) { return !v.archived && !v.driverId && String(v.driverName || '').trim(); }).length; }
  function linkBanner() {
    var n = fleetState === 'ok' && drState === 'ok' && !fl.arch ? unlinkedCount() : 0;
    return n ? '<div class="lkban">' + svg('alert') + '<span>' + esc(t('lk_banner').replace('{n}', n)) + '</span><a class="btn small" href="#/link-drivers">' + t('lk_go') + '</a></div>' : '';
  }
  function linkView() {
    var back = '<p><a class="back" href="#/fleet">' + t('s_fleet') + '</a></p>', head = '<div class="page">' + back + '<h1>' + t('lk_title') + '</h1>' + flashHtml();
    if (fleetState !== 'ok' || drState !== 'ok') return head + '<div class="splash"><p>' + t('loading') + '</p></div></div>';
    var rows = linkRows();
    if (!rows.length) return head + '<p class="lead">' + t('lk_none') + '</p></div>';
    if (!lk) { lk = { picks: {}, who: loadWho() }; rows.forEach(function (r) { lk.picks[r.vehicleId] = r.pick; }); }
    var act = drivers.filter(function (d) { return !d.archived; }).sort(function (a, b) { return DR().norm(a.name).localeCompare(DR().norm(b.name)); });
    var body = rows.map(function (r) {
      var cur = lk.picks[r.vehicleId] === undefined ? '' : lk.picks[r.vehicleId];
      var opts = [['', t('lk_skip')], ['__clear', t('lk_clear')]].concat(act.map(function (d) { return [d.id, d.name + (d.plate ? ' · ' + t('lk_busy').replace('{plate}', d.plate) : '')]; }));
      var st = r.state === 'ok' ? chip('ok', 'check', t('lk_ok')) : r.state === 'dup' ? chip('warn', 'alert', t('lk_dupl')) : chip('warn', 'alert', t('lk_need'));
      return '<div class="lkrow"><div><b class="plate">' + esc(r.plate) + '</b> ' + st + '<div class="mut">' + esc(t('lk_text')) + ': ' + esc(r.text) + '</div></div>' +
        '<select data-v="' + esc(r.vehicleId) + '" aria-label="' + esc(r.plate) + '">' + opts.map(function (o) { return opt(o[0], o[1], cur); }).join('') + '</select></div>';
    }).join('');
    var who = WHO.map(function (w) { return '<label class="chk"><input type="radio" name="lkwho" data-w="1" value="' + w + '"' + (lk.who === w ? ' checked' : '') + '>' + w + '</label>'; }).join('');
    return head + '<p class="lead">' + t('lk_desc') + '</p><div class="lklist" id="lklist">' + body + '</div>' +
      '<div class="field"><span class="flabel">' + t('as_who') + '</span><div class="who" id="lkwho">' + who + '</div></div>' +
      '<p id="lkmsg" class="msg" role="alert"></p><div class="ebtns"><button type="button" class="btn solid" id="lksave">' + t('lk_save') + '</button><a class="link" href="#/fleet">' + t('e_cancel') + '</a></div></div>';
  }
  function bindLink() {
    var list = document.getElementById('lklist');
    if (!list || !lk) return;
    list.addEventListener('change', function (e) { var el = e.target, vid = el && el.getAttribute && el.getAttribute('data-v'); if (vid) lk.picks[vid] = el.value; });
    document.getElementById('lkwho').addEventListener('change', function (e) { if (e.target && e.target.value) lk.who = e.target.value; });
    document.getElementById('lksave').addEventListener('click', doLink);
  }
  function doLink() {
    var fb = window.TSL_FB, fs = fb.fs, msg = document.getElementById('lkmsg'), dup = AS().dupPicks(lk.picks), n = 0, ts = fs.serverTimestamp();
    if (dup.length) { msg.textContent = t('lk_err_dup').replace('{names}', dup.map(function (id) { var d = drById(id); return d ? d.name : id; }).join(', ')); return; }
    if (!lk.who) { msg.textContent = t('as_req_who'); return; }
    var busy = Object.keys(lk.picks).filter(function (vid) { var d = drById(lk.picks[vid]); return d && d.vehicleId && d.vehicleId !== vid; });
    if (busy.length) { msg.textContent = t('lk_err_busy').replace('{names}', busy.map(function (vid) { return drById(lk.picks[vid]).name; }).join(', ')); return; }
    var b = fs.writeBatch(fb.db);
    Object.keys(lk.picks).forEach(function (vid) {
      var p = lk.picks[vid], v = vById(vid);
      if (!p || !v || v.driverId) return;
      if (p === '__clear') {
        b.update(fs.doc(fb.db, 'vehicles', v.id), { driverName: '', updatedAt: ts, updatedBy: user.email });
        b.set(histRef(fb, v.id), { at: ts, by: user.email, plate: v.plate, changes: { driverName: [v.driverName || '', ''] } });
        n++; return;
      }
      var d = drById(p);
      if (!d) return;
      var ref = asRef(fb);
      b.set(ref, { vehicleId: v.id, plate: v.plate, driverId: d.id, driverName: d.name, from: '', fromUnknown: true, to: '', source: 'start', who: lk.who, by: user.email, createdAt: ts });
      b.update(fs.doc(fb.db, 'vehicles', v.id), { driverId: d.id, driverName: d.name, assignId: ref.id, assignFrom: '', updatedAt: ts, updatedBy: user.email });
      b.update(fs.doc(fb.db, 'drivers', d.id), { vehicleId: v.id, plate: v.plate, assignId: ref.id, assignFrom: '' });
      if (d.name !== v.driverName) b.set(histRef(fb, v.id), { at: ts, by: user.email, plate: v.plate, changes: { driverName: [v.driverName || '', d.name] } });
      n++;
    });
    if (!n) { msg.textContent = t('lk_nothing'); return; }
    saveWho(lk.who);
    document.getElementById('lksave').disabled = true;
    b.commit().then(function () { lk = null; flashNext = ''; flash = 'lk_done'; render(); }, function () { document.getElementById('lksave').disabled = false; msg.textContent = t('e_err'); });
  }

  /* ---- однократный импорт автопарка ---- */
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function importView() {
    return '<div class="page"><h1><span class="ico">' + svg('fleet') + '</span>' + t('imp_title') + '</h1><p class="lead">' + t('imp_desc') + '</p>' +
      '<p><label class="btn pick">' + t('imp_pick') + '<input id="impf" type="file" accept=".json,application/json" hidden></label></p>' +
      '<div id="impr"></div><p><a class="back" href="#/fleet">' + t('s_fleet') + '</a></p></div>';
  }
  function bindImport() {
    var inp = document.getElementById('impf'), out = document.getElementById('impr');
    function note(k, ok) { out.innerHTML = '<p class="msg' + (ok ? ' ok' : '') + '">' + t(k) + '</p>'; }
    function more(k) { out.insertAdjacentHTML('beforeend', '<p class="msg">' + t(k) + '</p>'); }
    inp.addEventListener('change', function () {
      var f = inp.files[0];
      if (!f) return;
      var rd = new FileReader();
      rd.onload = function () { check(rd.result); };
      rd.onerror = function () { note('imp_file_err'); };
      rd.readAsText(f);
    });
    function check(text) {
      var data, I = window.TSL_IMPORT, fb = window.TSL_FB;
      try { data = JSON.parse(text); } catch (e) { return note('imp_file_err'); }
      var errs = I.validate(data), vs = Array.isArray(data.vehicles) ? data.vehicles : [];
      var sum = I.summarize(vs), exp = data.expected || {}, same = true, seen = {};
      Object.keys(sum).concat(Object.keys(exp)).forEach(function (k) { seen[k] = 1; });
      var rows = Object.keys(seen).sort().map(function (k) {
        var has = k in exp, got = sum[k] || 0, ok = !has || exp[k] === got;
        if (!ok) same = false;
        return '<tr' + (ok ? '' : ' class="bad"') + '><td>' + esc(k) + '</td><td>' + got + '</td><td>' + (has ? exp[k] : '—') + '</td><td>' + (has ? (ok ? '✔' : '✖') : '') + '</td></tr>';
      });
      var html = '<h2>' + t('imp_report') + '</h2><div class="tablewrap"><table class="rep"><tr><th>' + t('imp_c1') + '</th><th>' + t('imp_c2') + '</th><th>' + t('imp_c3') + '</th><th></th></tr>' + rows.join('') + '</table></div>';
      if (errs.length) html += '<p class="msg">' + t('imp_errors') + '</p><ul class="errs">' + errs.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>';
      else html += same ? '<p class="msg ok">' + t('imp_match') + '</p>' : '<p class="msg">' + t('imp_mismatch') + '</p>';
      out.innerHTML = html;
      if (errs.length || !same) return;
      if (!fb || !fb.fs) return more('imp_err');
      fb.fs.getDoc(fb.fs.doc(fb.db, 'meta', 'import')).then(function (s) {
        if (s.exists()) return more('imp_already');
        out.insertAdjacentHTML('beforeend', '<p><button type="button" class="btn" id="impw">' + t('imp_write') + '</button></p><p id="impm" class="msg"></p>');
        document.getElementById('impw').addEventListener('click', function () { write(data); });
      }, function () { more('imp_err'); });
    }
    function write(data) {
      var fb = window.TSL_FB, fs = fb.fs, b = document.getElementById('impw'), m = document.getElementById('impm');
      if (!window.confirm(t('imp_confirm').replace('{n}', data.vehicles.length))) return;
      b.disabled = true; m.className = 'msg'; m.textContent = t('imp_wait');
      var batch = fs.writeBatch(fb.db);
      data.vehicles.forEach(function (v) {
        var d = {};
        Object.keys(v).forEach(function (k) { d[k] = v[k]; });
        d.updatedAt = fs.serverTimestamp();
        batch.set(fs.doc(fb.db, 'vehicles', 'v' + v.internalNo), d);
      });
      batch.set(fs.doc(fb.db, 'meta', 'import'), { done: true, count: data.vehicles.length, exportedAt: data.exportedAt || '', at: fs.serverTimestamp() });
      batch.commit().then(function () { m.className = 'msg ok'; m.textContent = t('imp_done'); },
        function () { b.disabled = false; m.className = 'msg'; m.textContent = t('imp_err'); });
    }
  }

  /* ---- водители: список, карточка, добавление, изменение, архив ---- */
  var drivers = [], drState = '', unsubD = null;
  var dl = { q: '', open: false, arch: false, sort: 'name', f: {} };
  var dEditId = null, dDraft = null, dFlash = '', dFlashNext = '', dArchId = null, dArchDraft = null;
  var DFIELDS = ['name', 'phone', 'hireDate', 'citizenship', 'status', 'notes'];
  var DLBL = { name: 'dr_name', phone: 'dr_phone', hireDate: 'dr_hire', citizenship: 'dr_cit', status: 'dr_status', notes: 'dr_notes', archived: 'l_archive', archiveReason: 'dr_reason', dismissalDate: 'dr_dismiss', archiveNote: 'ar_note' };
  function DR() { return window.TSL_DRIVERS; }
  function startDrivers() {
    var fb = window.TSL_FB;
    if (unsubD || !fb || !fb.fs) return;
    unsubD = fb.fs.onSnapshot(fb.fs.collection(fb.db, 'drivers'), function (snap) {
      drivers = snap.docs.map(function (x) { var d = x.data(); d.id = x.id; return d; });
      drState = 'ok'; refreshDrivers();
    }, function () { drState = 'error'; refreshDrivers(); });
  }
  function stopDrivers() { if (unsubD) unsubD(); unsubD = null; drivers = []; drState = ''; dEditId = null; dDraft = null; dArchId = null; dArchDraft = null; }
  function refreshDrivers() {
    if (!user) return;
    var r = route();
    if ((dEditId || dArchId) && (r === 'drivers/' + dEditId || r === 'drivers/' + dArchId)) return;   // не стираем форму
    if (r === 'drivers' && document.activeElement && document.activeElement.id === 'dq') paintDrivers();   // не мешаем набирать поиск
    else if (r.indexOf('drivers') === 0 || r === 'link-drivers' || (r.indexOf('fleet/') === 0 && !editId && !asg) || (r === 'fleet' && !(document.activeElement && document.activeElement.id === 'fq'))) render();   // напоминание о связке и имена-ссылки зависят от водителей
  }
  function fmtDate(s) {
    if (!DR().isDate(s)) return '';
    var p = s.split('-').map(Number);
    return new Intl.DateTimeFormat(lang, { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(p[0], p[1] - 1, p[2]));
  }
  function senText(d) {
    var m = DR().months(d.hireDate, d.archived ? d.dismissalDate : '');
    if (m === null) return '—';
    if (m < 1) return t('dr_lt1');
    var y = Math.floor(m / 12), mo = m % 12, out = [];
    if (y) out.push(y + ' ' + plural(y, t('dr_yr')));
    if (mo) out.push(mo + ' ' + plural(mo, t('dr_mo')));
    return out.join(' ');
  }
  function drArchLabel(d) { return t('dr_ar_banner') + (d.archiveReason ? ': ' + t('dr_ar_' + d.archiveReason) : ''); }
  function drChips(d) {
    return '<div class="chips' + (d.archived ? ' arch' : '') + '">' + (d.archived ? slot(chip('warn', 'alert', drArchLabel(d))) : '') +
      slot(chip({ active: 'ok', sick: 'warn' }[d.status] || '', 'check', t('dr_st_' + d.status))) + slot(chip('', 'pin', d.citizenship || '—')) + slot(chip('', 'clock', t('dr_sen') + ': ' + senText(d))) + slot(d.plate ? chip('', 'fleet', d.plate) : '') + '</div>';
  }
  function drRow(d) {
    return '<a class="row drow' + (d.archived ? ' darch' : '') + '" href="#/drivers/' + d.id + '"><div class="r1"><b class="dname">' + esc(d.name) + '</b></div><div class="drv">' + esc(DR().phoneShow(d.phone)) + '</div>' + drChips(d) + '</a>';
  }
  function drShown() { return drivers.filter(function (d) { return !!d.archived === dl.arch; }); }
  function dsel(key, label, options) {
    var c = dl.f[key] || '';
    return '<label class="fsel"><span>' + label + '</span><select data-f="' + key + '">' + opt('', t('f_all'), c) + options.map(function (o) { return opt(o[0], o[1], c); }).join('') + '</select></label>';
  }
  function driversView() {
    var arN = drivers.filter(function (d) { return d.archived; }).length;
    if (dl.arch && !arN) dl.arch = false;
    var head = '<div class="page"><div class="phead"><h1><span class="ico">' + svg('drivers') + '</span>' + t(dl.arch ? 'dr_archive' : 's_drivers') + '</h1><div class="pact">' +
      (dl.arch ? '<button type="button" class="btn small" id="darch">' + t('dr_back_active') + '</button>'
        : '<a class="btn small" href="#/drivers/new" id="dadd">+ ' + t('dr_add') + '</a>' + (arN ? '<button type="button" class="link" id="darch">' + t('dr_archive') + ' (' + arN + ')</button>' : '')) + '</div></div>' + dFlashHtml();
    if (drState === '') return head + '<div class="splash"><p>' + t('loading') + '</p></div></div>';
    if (drState === 'error') return head + '<p class="msg">' + t('dr_error') + '</p></div>';
    if (!drivers.length) return head + '<p class="lead">' + t('dr_nodata') + '</p><p><a class="link" href="#/import-drivers">' + t('dr_load_file') + '</a></p></div>';
    var bar = '<div class="bar"><label class="search">' + svg('search') + '<input id="dq" type="search" autocomplete="off" placeholder="' + esc(t('dr_search')) + '"></label>' +
      '<button type="button" class="fbtn" id="dopen" aria-expanded="' + dl.open + '">' + svg('filter') + t('f_filters') + '<span class="badge" id="dbadge"></span></button></div>';
    var panel = '<div class="panel" id="dpanel"' + (dl.open ? '' : ' hidden') + '>' + dsel('cit', t('dr_cit'), DR().CIT.map(function (c) { return [c, c + ' · ' + t('c_' + c)]; })) +
      dsel('status', t('dr_status'), DR().STATUS.map(function (s) { return [s, t('dr_st_' + s)]; })) +
      '<label class="fsel"><span>' + t('f_sort') + '</span><select id="dsort">' + opt('name', t('dr_sort_name'), dl.sort) + opt('sen_desc', t('dr_sort_desc'), dl.sort) + opt('sen_asc', t('dr_sort_asc'), dl.sort) + '</select></label>' +
      '<button type="button" class="link" id="dreset">' + t('f_reset') + '</button></div>';
    return head + bar + panel + '<p class="count" id="dcount"></p><div id="dlist" class="rows"></div></div>';
  }
  function paintDrivers() {
    var out = document.getElementById('dlist');
    if (!out) return;
    var Dl = DR(), base = drShown(), list = Dl.sorted(base.filter(function (d) { return Dl.matches(d, dl); }), dl.sort), n = 0;
    Object.keys(dl.f).forEach(function (k) { if (dl.f[k]) n++; });
    document.getElementById('dbadge').textContent = n ? String(n) : '';
    document.getElementById('dcount').textContent = t('f_count').replace('{n}', list.length).replace('{m}', base.length);
    out.innerHTML = list.length ? list.map(drRow).join('') : '<p class="lead">' + t('f_empty') + '</p>';
  }
  function bindDrivers() {
    var da = document.getElementById('darch');
    if (da) da.addEventListener('click', function () { dl.arch = !dl.arch; render(); });
    var q = document.getElementById('dq');
    if (!q) return;
    q.value = dl.q;
    q.addEventListener('input', function () { dl.q = q.value; paintDrivers(); });
    var panel = document.getElementById('dpanel'), fo = document.getElementById('dopen');
    fo.addEventListener('click', function () { dl.open = !dl.open; panel.hidden = !dl.open; fo.setAttribute('aria-expanded', String(dl.open)); });
    panel.addEventListener('change', function (e) {
      var el = e.target;
      if (el.hasAttribute('data-f')) dl.f[el.getAttribute('data-f')] = el.value;
      else if (el.id === 'dsort') dl.sort = el.value;
      paintDrivers();
    });
    document.getElementById('dreset').addEventListener('click', function () { dl.f = {}; dl.q = ''; dl.sort = 'name'; render(); });
    paintDrivers();
  }
  function dFlashHtml() { return dFlash ? '<p class="msg' + (dFlash === 'e_err' ? '' : ' ok') + '" role="status">' + t(dFlash) + '</p>' : ''; }
  function isMobile() {
    var ua = String((window.navigator || navigator || {}).userAgent || '');
    var mm = function (q) { try { return !!(window.matchMedia && window.matchMedia(q).matches); } catch (e) { return false; } };
    return /Android|iPhone|iPad|iPod/i.test(ua) || (mm('(pointer: coarse)') && mm('(hover: none)'));
  }
  function phoneBlock(d) {
    if (!d.phone) return '';
    return '<span class="phone"><b>' + esc(DR().phoneShow(d.phone)) + '</b></span><span class="phact"><button type="button" class="btn small" id="dcopy">' + t('dr_copy') + '</button>' +
      (isMobile() ? '<a class="btn small" id="dcall" href="tel:' + esc(DR().cleanPhone(d.phone)) + '">' + t('dr_call') + '</a>' : '') + '</span><span id="dcmsg" class="msg" role="status"></span>';
  }
  function driverView(id) {
    var back = '<p><a class="back" href="#/drivers">' + t('s_drivers') + '</a></p>';
    if (drState === '') return '<div class="page">' + back + '<div class="splash"><p>' + t('loading') + '</p></div></div>';
    var d = drivers.filter(function (x) { return x.id === id; })[0];
    if (!d) return '<div class="page">' + back + '<p class="lead">' + t('dr_none') + '</p></div>';
    function kv(label, html) { return '<div class="kv"><dt>' + label + '</dt><dd>' + (html || '<span class="mut">—</span>') + '</dd></div>'; }
    return '<div class="page vehicle">' + back + dFlashHtml() + drArchBanner(d) + '<h1 class="dname">' + esc(d.name) + '</h1>' + drChips(d) +
      (dEditId === id ? '' : '<p class="ebar"><button type="button" class="btn small" id="debtn">' + t('e_edit') + '</button></p>') +
      (dEditId === id ? dForm() : '<dl class="kvs">' + kv(t('dr_phone'), phoneBlock(d)) + kv(t('dr_cit'), d.citizenship ? esc(d.citizenship + ' · ' + t('c_' + d.citizenship)) : '') +
        kv(t('dr_status'), esc(t('dr_st_' + d.status))) + kv(t('as_car'), d.vehicleId ? '<a href="#/fleet/' + esc(d.vehicleId) + '"><b class="plate">' + esc(d.plate || '') + '</b></a>' : '') + kv(t('dr_hire'), esc(fmtDate(d.hireDate))) + kv(t('dr_sen') + (d.archived ? ' (' + t('dr_sen_to') + ')' : ''), esc(senText(d))) +
        (d.archived ? kv(t('dr_dismiss'), esc(fmtDate(d.dismissalDate))) : '') + kv(t('dr_notes'), esc(d.notes)) + '</dl>' + asgHistBlock('d') + protoBlock() +
        '<details class="hist" id="dhist"><summary>' + t('h_title') + '</summary><div id="dhistbox" class="hbox"></div></details>' + drArchBlock(d)) + '</div>';
  }
  function dnext() {
    var d = dDraft, Dl = DR();
    return { name: Dl.tidy(d.name), phone: Dl.cleanPhone(d.phone), hireDate: d.hireDate, citizenship: d.citizenship, status: d.status, notes: multi(d.notes) };
  }
  function dcur(d, k) { return d[k] === undefined ? '' : d[k]; }
  function dChanged(d) { var n = dnext(); return DFIELDS.filter(function (k) { return n[k] !== dcur(d, k); }); }
  function dinp(k, type, extra) { return '<input id="d_' + k + '" data-k="' + k + '" type="' + type + '" value="' + esc(dDraft[k]) + '"' + (extra || '') + '>'; }
  function dselect(k, options) { return '<select id="d_' + k + '" data-k="' + k + '">' + options.map(function (o) { return opt(o[0], o[1], dDraft[k]); }).join('') + '</select>'; }
  function dfld(k, label, html, cls) { return '<div class="field' + (cls ? ' ' + cls : '') + '"><label for="d_' + k + '">' + label + '</label>' + html + '</div>'; }
  function dForm(mode) {
    var cits = [['', '—']].concat(DR().CIT.map(function (c) { return [c, c + ' · ' + t('c_' + c)]; }));
    return '<div class="eform" id="dform"><section class="esec"><h2>' + t('dr_name') + '</h2>' +
      dfld('name', t('dr_name'), dinp('name', 'text', ' autocomplete="off"')) +
      dfld('phone', t('dr_phone'), dinp('phone', 'tel', ' inputmode="tel" autocomplete="off"') + '<small class="mut">' + t('dr_phone_hint') + '</small>') +
      dfld('hireDate', t('dr_hire'), dinp('hireDate', 'date')) + dfld('citizenship', t('dr_cit'), dselect('citizenship', cits)) +
      dfld('status', t('dr_status'), dselect('status', DR().STATUS.map(function (s) { return [s, t('dr_st_' + s)]; })) + '<small class="mut">' + t('dr_status_hint') + '</small>') +
      dfld('notes', t('dr_notes'), '<textarea id="d_notes" data-k="notes" rows="3">' + esc(dDraft.notes) + '</textarea>', 'wide') + '</section>' +
      '<p id="demsg" class="msg" role="alert"></p><div class="ebtns"><button type="button" class="btn" id="desave">' + t(mode === 'new' ? 'dr_save_new' : 'e_save') + '</button><button type="button" class="link" id="decancel">' + t('e_cancel') + '</button></div></div>';
  }
  function dCheck(n, selfId) {
    // Возвращает ключ ошибки или ''. Ничего не угадывает: плохие значения просто отклоняются.
    var Dl = DR(), self = selfId || '';
    if (!n.name) return 'dr_req_name';
    var same = drivers.filter(function (x) { return x.id !== self && Dl.alnum(x.name) === Dl.alnum(n.name); })[0];
    if (same) return same.archived ? 'dr_dup_arch' : 'dr_dup';
    if (!Dl.phoneOk(n.phone)) return 'dr_req_phone';
    var dig = n.phone.replace(/\D/g, '');
    if (drivers.some(function (x) { return x.id !== self && String(x.phone || '').replace(/\D/g, '') === dig; })) return 'dr_dup_phone';
    if (!Dl.isDate(n.hireDate) || n.hireDate < '1990-01-01' || n.hireDate > '2100-12-31') return 'dr_req_hire';
    if (Dl.CIT.indexOf(n.citizenship) < 0) return 'dr_req_cit';
    return '';
  }
  function onDField(e) {
    var el = e.target, k = el && el.getAttribute && el.getAttribute('data-k');
    if (k) dDraft[k] = el.value;
  }
  function dHistRef(fb, id) { return fb.fs.doc(fb.fs.collection(fb.db, 'drivers', id, 'history')); }
  function saveDriver(d) {
    var n = dnext(), keys = dChanged(d), fb = window.TSL_FB, fs = fb.fs, msg = document.getElementById('demsg'), er = dCheck(n, d.id);
    if (er) { msg.textContent = t(er); return; }
    if (!keys.length) { msg.textContent = t('e_nochange'); return; }
    var patch = {}, changes = {}, b = fs.writeBatch(fb.db);
    keys.forEach(function (k) { patch[k] = n[k]; changes[k] = [dcur(d, k), n[k]]; });
    patch.updatedAt = fs.serverTimestamp(); patch.updatedBy = user.email;
    b.update(fs.doc(fb.db, 'drivers', d.id), patch);
    b.set(dHistRef(fb, d.id), { at: fs.serverTimestamp(), by: user.email, name: n.name, changes: changes });
    if (patch.name && vById(d.vehicleId)) b.update(fs.doc(fb.db, 'vehicles', d.vehicleId), { driverName: n.name });
    dEditId = null; dDraft = null; dFlash = 'e_saved';
    b.commit().catch(function () { dFlash = 'e_err'; render(); });
    render();
  }
  function dValText(k, x) {
    if (k === 'status') return x ? t('dr_st_' + x) : '—';
    if (k === 'archived') return t(x ? 'dr_ar_banner' : 'ar_active');
    if (k === 'archiveReason') return x ? t('dr_ar_' + x) : '—';
    if (k === 'hireDate' || k === 'dismissalDate') return fmtDate(x) || '—';
    return x === '' || x === undefined || x === null ? '—' : String(x);
  }
  function loadDrHistory(id) {
    var fb = window.TSL_FB, fs = fb.fs, box = document.getElementById('dhistbox');
    if (!box) return;
    box.textContent = t('loading');
    fs.getDocs(fs.query(fs.collection(fb.db, 'drivers', id, 'history'), fs.orderBy('at', 'desc'), fs.limit(20))).then(function (snap) {
      var el = document.getElementById('dhistbox');
      if (!el) return;
      if (snap.empty) { el.textContent = t('h_empty'); return; }
      el.innerHTML = snap.docs.map(function (x) {
        var h = x.data(), at = h.at && h.at.toDate ? h.at.toDate() : new Date();
        var items = h.created ? '<li>' + esc(t('dr_added')) + '</li>' : Object.keys(h.changes || {}).map(function (k) {
          var c = h.changes[k];
          return '<li><b>' + esc(t(DLBL[k] || 'dr_notes')) + ':</b> ' + esc(dValText(k, c[0])) + ' → ' + esc(dValText(k, c[1])) + '</li>';
        }).join('');
        return '<div class="he"><div class="hd">' + esc(new Intl.DateTimeFormat(lang, { dateStyle: 'medium', timeStyle: 'short' }).format(at)) + ' · ' + esc(h.by || '') + '</div><ul>' + items + '</ul></div>';
      }).join('');
    }, function () { var el = document.getElementById('dhistbox'); if (el) el.textContent = t('e_err'); });
  }
  function copyPhone(d) {
    var txt = DR().cleanPhone(d.phone), m = document.getElementById('dcmsg');
    function say(k, ok) { if (m) { m.className = 'msg' + (ok ? ' ok' : ''); m.textContent = t(k); } }
    function legacy() {
      try {
        var ta = document.createElement('textarea'); ta.value = txt; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select(); var ok = document.execCommand('copy'); document.body.removeChild(ta);
        say(ok ? 'dr_copied' : 'dr_copy_fail', ok);
      } catch (e) { say('dr_copy_fail'); }
    }
    var nav = window.navigator || navigator;
    if (nav && nav.clipboard && nav.clipboard.writeText) nav.clipboard.writeText(txt).then(function () { say('dr_copied', true); }, legacy);
    else legacy();
  }
  function bindDriver(id) {
    var d = drivers.filter(function (x) { return x.id === id; })[0];
    if (!d) return;
    var eb = document.getElementById('debtn'), hd = document.getElementById('dhist'), cp = document.getElementById('dcopy');
    if (eb) eb.addEventListener('click', function () { dEditId = id; dDraft = {}; DFIELDS.forEach(function (k) { dDraft[k] = dcur(d, k); }); dFlash = ''; render(); });
    if (hd) hd.addEventListener('toggle', function () { if (hd.open) loadDrHistory(id); });
    bindAsgHist('d', id); bindProtoBlock('driverId', id);
    if (cp) cp.addEventListener('click', function () { copyPhone(d); });
    var ea = document.getElementById('dearch'), er = document.getElementById('derestore'), ap = document.getElementById('darpanel');
    if (ea) ea.addEventListener('click', function () { dArchId = id; dArchDraft = { reason: '', date: DR().iso(new Date()), note: '' }; render(); });
    if (er) er.addEventListener('click', function () { restoreDriver(d); });
    if (ap && dArchId === id) {
      var onA = function (e) { var el = e.target, a = el && el.getAttribute && el.getAttribute('data-a'); if (a) dArchDraft[a] = el.value; };
      ap.addEventListener('input', onA); ap.addEventListener('change', onA);
      document.getElementById('darno').addEventListener('click', function () { dArchId = null; dArchDraft = null; render(); });
      document.getElementById('darok').addEventListener('click', function () { archiveDriver(d); });
    }
    if (dEditId !== id) return;
    var form = document.getElementById('dform');
    form.addEventListener('input', onDField);
    form.addEventListener('change', onDField);
    document.getElementById('decancel').addEventListener('click', function () {
      if (dChanged(d).length && !window.confirm(t('e_confirm_cancel'))) return;
      dEditId = null; dDraft = null; render();
    });
    document.getElementById('desave').addEventListener('click', function () { saveDriver(d); });
  }
  function nextDriverNo() { return drivers.reduce(function (m, d) { var n = parseInt(String(d.id).slice(1), 10); return n > m ? n : m; }, 0) + 1; }
  function dNewDraft() { return { name: '', phone: '+48', hireDate: '', citizenship: '', status: 'active', notes: '' }; }
  function drAddView() {
    var back = '<p><a class="back" href="#/drivers">' + t('s_drivers') + '</a></p>';
    if (drState === '') return '<div class="page">' + back + '<div class="splash"><p>' + t('loading') + '</p></div></div>';
    if (dEditId !== 'new' || !dDraft) { dEditId = 'new'; dDraft = dNewDraft(); }
    return '<div class="page">' + back + '<h1>' + t('dr_add_title') + '</h1>' + dForm('new') + '</div>';
  }
  function bindDrAdd() {
    var form = document.getElementById('dform');
    if (!form || dEditId !== 'new') return;
    form.addEventListener('input', onDField);
    form.addEventListener('change', onDField);
    document.getElementById('decancel').addEventListener('click', function () {
      if (JSON.stringify(dDraft) !== JSON.stringify(dNewDraft()) && !window.confirm(t('e_confirm_cancel'))) return;
      dEditId = null; dDraft = null; location.hash = '#/drivers';
    });
    document.getElementById('desave').addEventListener('click', addDriver);
  }
  function addDriver() {
    var n = dnext(), fb = window.TSL_FB, fs = fb.fs, er = dCheck(n, '');
    function bad(k) { var m = document.getElementById('demsg'); if (m) m.textContent = t(k); }
    if (er) return bad(er);
    var id = 'd' + nextDriverNo(), ref = fs.doc(fb.db, 'drivers', id);
    document.getElementById('desave').disabled = true;
    fs.getDoc(ref).then(function (s) {
      if (s.exists()) { document.getElementById('desave').disabled = false; return bad('e_err'); }
      var b = fs.writeBatch(fb.db);
      b.set(ref, { name: n.name, phone: n.phone, hireDate: n.hireDate, citizenship: n.citizenship, status: n.status, notes: n.notes, createdAt: fs.serverTimestamp(), createdBy: user.email });
      b.set(dHistRef(fb, id), { at: fs.serverTimestamp(), by: user.email, name: n.name, created: true, changes: {} });
      dEditId = null; dDraft = null; dFlashNext = 'dr_added';
      b.commit().catch(function () { dFlash = 'e_err'; render(); });
      location.hash = '#/drivers/' + id;
    }, function () { document.getElementById('desave').disabled = false; bad('e_err'); });
  }
  function drArchBanner(d) {
    if (!d.archived) return '';
    var at = d.archivedAt && d.archivedAt.toDate ? d.archivedAt.toDate() : null;
    var meta = [d.dismissalDate ? t('dr_dismiss') + ': ' + fmtDate(d.dismissalDate) : '', at ? new Intl.DateTimeFormat(lang, { dateStyle: 'medium' }).format(at) : '', d.archivedBy || '', d.archiveNote || ''].filter(Boolean).map(esc).join(' · ');
    return '<div class="archbox"><b>' + esc(drArchLabel(d)) + '</b>' + (meta ? '<p>' + meta + '</p>' : '') + '<button type="button" class="btn small" id="derestore">' + t('dr_ar_restore') + '</button></div>';
  }
  function drArchBlock(d) {
    if (d.archived) return '';
    if (dArchId !== d.id) return '<p class="dz"><button type="button" class="btn danger small" id="dearch">' + t('dr_arch_btn') + '</button></p>';
    var reasons = [['', t('dr_pick')]].concat(DR().REASONS.map(function (r) { return [r, t('dr_ar_' + r)]; }));
    return '<section class="esec archp" id="darpanel"><h2>' + t('dr_arch_title') + '</h2><p class="wide">' + t('dr_arch_text').replace('{name}', '<b>' + esc(d.name) + '</b>') + '</p><p class="wide mut">' + t('dr_arch_hint') + '</p>' +
      '<div class="field"><label for="dar_reason">' + t('dr_reason') + '</label><select id="dar_reason" data-a="reason">' + reasons.map(function (o) { return opt(o[0], o[1], dArchDraft.reason); }).join('') + '</select></div>' +
      '<div class="field"><label for="dar_date">' + t('dr_ar_date') + '</label><input id="dar_date" data-a="date" type="date" value="' + esc(dArchDraft.date) + '"></div>' +
      '<div class="field"><label for="dar_note">' + t('ar_note') + '</label><textarea id="dar_note" data-a="note" rows="2">' + esc(dArchDraft.note) + '</textarea></div>' +
      '<p id="darmsg" class="msg wide" role="alert"></p><div class="ebtns wide"><button type="button" class="btn danger solid" id="darok">' + t('dr_ar_confirm').replace('{name}', esc(d.name)) +
      '</button><button type="button" class="link" id="darno">' + t('e_cancel') + '</button></div></section>';
  }
  function archiveDriver(d) {
    var fb = window.TSL_FB, fs = fb.fs, msg = document.getElementById('darmsg'), Dl = DR();
    if (!dArchDraft.reason) { msg.textContent = t('ar_req'); return; }
    var date = dArchDraft.date;
    if (!Dl.isDate(date) || date > '2100-12-31' || (Dl.isDate(d.hireDate) && date < d.hireDate)) { msg.textContent = t('dr_ar_req_date'); return; }
    if (d.vehicleId && !AS().canClose(d.assignFrom, date)) { msg.textContent = t('as_req_after').replace('{date}', fmtDate(d.assignFrom)); return; }
    var note = multi(dArchDraft.note), b = fs.writeBatch(fb.db), ov = vById(d.vehicleId);
    if (d.vehicleId) {   // уволенный водитель снимается с авто датой увольнения
      if (d.assignId) closeA(b, fb, d.assignId, date, '');
      if (ov && ov.driverId === d.id) {
        b.update(fs.doc(fb.db, 'vehicles', ov.id), unlinkVehicle(fs));
        b.set(histRef(fb, ov.id), { at: fs.serverTimestamp(), by: user.email, plate: ov.plate, changes: { driverName: [ov.driverName || '', ''] } });
      }
    }
    b.update(fs.doc(fb.db, 'drivers', d.id), Object.assign(d.vehicleId ? unlinkDriver(fs) : {}, { archived: true, archivedAt: fs.serverTimestamp(), archivedBy: user.email, archiveReason: dArchDraft.reason, dismissalDate: date, archiveNote: note, updatedAt: fs.serverTimestamp(), updatedBy: user.email }));
    b.set(dHistRef(fb, d.id), { at: fs.serverTimestamp(), by: user.email, name: d.name, changes: { archived: [false, true], archiveReason: ['', dArchDraft.reason], dismissalDate: ['', date], archiveNote: ['', note] } });
    dArchId = null; dArchDraft = null; dFlash = 'dr_ar_done';
    b.commit().catch(function () { dFlash = 'e_err'; render(); });
    render();
  }
  function restoreDriver(d) {
    var fb = window.TSL_FB, fs = fb.fs;
    if (!window.confirm(t('dr_ar_restore_confirm').replace('{name}', d.name))) return;
    var b = fs.writeBatch(fb.db), del = fs.deleteField();
    b.update(fs.doc(fb.db, 'drivers', d.id), { archived: del, archivedAt: del, archivedBy: del, archiveReason: del, archiveNote: del, dismissalDate: del, updatedAt: fs.serverTimestamp(), updatedBy: user.email });
    b.set(dHistRef(fb, d.id), { at: fs.serverTimestamp(), by: user.email, name: d.name, changes: { archived: [true, false], dismissalDate: [dcur(d, 'dismissalDate'), ''] } });
    dFlash = 'dr_ar_restored';
    b.commit().catch(function () { dFlash = 'e_err'; render(); });
    render();
  }

  /* ---- однократный импорт водителей ---- */
  function importDriversView() {
    return '<div class="page"><h1><span class="ico">' + svg('drivers') + '</span>' + t('dr_imp_title') + '</h1><p class="lead">' + t('dr_imp_desc') + '</p>' +
      '<p><label class="btn pick">' + t('imp_pick') + '<input id="impf" type="file" accept=".json,application/json" hidden></label></p>' +
      '<div id="impr"></div><p><a class="back" href="#/drivers">' + t('s_drivers') + '</a></p></div>';
  }
  function bindImportDrivers() {
    var inp = document.getElementById('impf'), out = document.getElementById('impr');
    function note(k, ok) { out.innerHTML = '<p class="msg' + (ok ? ' ok' : '') + '">' + t(k) + '</p>'; }
    function more(k) { out.insertAdjacentHTML('beforeend', '<p class="msg">' + t(k) + '</p>'); }
    inp.addEventListener('change', function () {
      var f = inp.files[0];
      if (!f) return;
      var rd = new FileReader();
      rd.onload = function () { check(rd.result); };
      rd.onerror = function () { note('imp_file_err'); };
      rd.readAsText(f);
    });
    function check(text) {
      var data, Dl = DR(), fb = window.TSL_FB;
      try { data = JSON.parse(text); } catch (e) { return note('imp_file_err'); }
      var errs = Dl.validate(data), ds = Array.isArray(data.drivers) ? data.drivers : [];
      var sum = Dl.summarize(ds), exp = data.expected || {}, same = true, seen = {};
      Object.keys(sum).concat(Object.keys(exp)).forEach(function (k) { seen[k] = 1; });
      var rows = Object.keys(seen).sort().map(function (k) {
        var has = k in exp, got = sum[k] || 0, ok = !has || exp[k] === got;
        if (!ok) same = false;
        return '<tr' + (ok ? '' : ' class="bad"') + '><td>' + esc(k) + '</td><td>' + got + '</td><td>' + (has ? exp[k] : '—') + '</td><td>' + (has ? (ok ? '✔' : '✖') : '') + '</td></tr>';
      });
      var html = '<h2>' + t('imp_report') + '</h2><div class="tablewrap"><table class="rep"><tr><th>' + t('imp_c1') + '</th><th>' + t('imp_c2') + '</th><th>' + t('imp_c3') + '</th><th></th></tr>' + rows.join('') + '</table></div>';
      if (errs.length) html += '<p class="msg">' + t('imp_errors') + '</p><ul class="errs">' + errs.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>';
      else html += same ? '<p class="msg ok">' + t('imp_match') + '</p>' : '<p class="msg">' + t('imp_mismatch') + '</p>';
      out.innerHTML = html;
      if (errs.length || !same) return;
      if (!fb || !fb.fs) return more('imp_err');
      fb.fs.getDoc(fb.fs.doc(fb.db, 'meta', 'importDrivers')).then(function (s) {
        if (s.exists()) return more('dr_imp_already');
        out.insertAdjacentHTML('beforeend', '<p><button type="button" class="btn" id="impw">' + t('imp_write') + '</button></p><p id="impm" class="msg"></p>');
        document.getElementById('impw').addEventListener('click', function () { write(data); });
      }, function () { more('imp_err'); });
    }
    function write(data) {
      var fb = window.TSL_FB, fs = fb.fs, b = document.getElementById('impw'), m = document.getElementById('impm');
      if (!window.confirm(t('dr_imp_confirm').replace('{n}', data.drivers.length))) return;
      b.disabled = true; m.className = 'msg'; m.textContent = t('imp_wait');
      var batch = fs.writeBatch(fb.db);
      data.drivers.forEach(function (d) {
        batch.set(fs.doc(fb.db, 'drivers', d.id), { name: d.name, phone: d.phone, hireDate: d.hireDate, citizenship: d.citizenship, status: d.status, notes: '',
          sheetRow: d.sheetRow || null, importRaw: d.importRaw || {}, source: 'Tabela', createdAt: fs.serverTimestamp(), createdBy: user.email, updatedAt: fs.serverTimestamp() });
      });
      batch.set(fs.doc(fb.db, 'meta', 'importDrivers'), { done: true, count: data.drivers.length, exportedAt: data.exportedAt || '', at: fs.serverTimestamp() });
      batch.commit().then(function () { m.className = 'msg ok'; m.textContent = t('dr_imp_done'); },
        function () { b.disabled = false; m.className = 'msg'; m.textContent = t('imp_err'); });
    }
  }

  /* ---- сервисы: визитки Polska / Zagranica, карточка с картой, звёзды, отзыв, ремонты ---- */
  var services = [], svState = '', unsubS = null;
  var sv = { q: '', tab: 'pl', open: false, arch: false, sort: 'name', f: {} };
  var sEditId = null, sDraft = null, sFlash = '', sFlashNext = '';
  var SFIELDS = ['name', 'legalName', 'country', 'city', 'address', 'nip', 'coords', 'web', 'services', 'contacts', 'review', 'repairs'];
  var SLBL = { name: 'sv_name', legalName: 'sv_legal', country: 'sv_country', city: 'sv_city', address: 'sv_address', nip: 'sv_nip', coords: 'sv_coords', web: 'sv_web', services: 'sv_services',
    contacts: 'sv_contacts', review: 'sv_review', repairs: 'sv_repairs', rating: 'sv_rating', archived: 'l_archive' };
  function SV() { return window.TSL_SERVICES; }
  function startServices() {
    var fb = window.TSL_FB;
    if (unsubS || !fb || !fb.fs) return;
    unsubS = fb.fs.onSnapshot(fb.fs.collection(fb.db, 'services'), function (snap) {
      services = snap.docs.map(function (x) { var s = x.data(); s.id = x.id; return s; });
      svState = 'ok'; refreshServices();
    }, function () { svState = 'error'; refreshServices(); });
  }
  function stopServices() { if (unsubS) unsubS(); unsubS = null; services = []; svState = ''; sEditId = null; sDraft = null; }
  function refreshServices() {
    if (!user) return;
    var r = route();
    if (sEditId && (r === 'services/' + sEditId || r === 'services/new')) return;   // не стираем форму
    if (r === 'services' && document.activeElement && document.activeElement.id === 'sq') paintServices();   // не мешаем набирать поиск
    else if (r.indexOf('services') === 0) render();
  }
  function svById(id) { return services.filter(function (x) { return x.id === id; })[0]; }
  function cname(c) {
    try { if (typeof Intl.DisplayNames === 'function') return new Intl.DisplayNames([lang], { type: 'region' }).of(c) || c; } catch (e) {}
    return c;
  }
  function countryText(c) { return c ? c + ' · ' + cname(c) : ''; }
  function starsRO(n) {
    n = SV().rating(n);
    var s = ''; for (var i = 1; i <= 5; i++) s += '<span class="st' + (i <= n ? ' on' : '') + '">★</span>';
    return '<span class="stars" role="img" aria-label="' + esc(n ? t('sv_stars_n').replace('{n}', n) : t('sv_stars_none')) + '">' + s + '</span>';
  }
  function starsRW(s) {
    var n = SV().rating(s.rating), out = '';
    for (var i = 1; i <= 5; i++) out += '<button type="button" class="st' + (i <= n ? ' on' : '') + '" data-star="' + i + '" aria-pressed="' + (i === n) + '" aria-label="' + esc(t('sv_stars_n').replace('{n}', i)) + '">★</button>';
    return '<span class="stars rw" id="sstars">' + out + '</span><small class="mut">' + t(n ? 'sv_stars_hint_clear' : 'sv_stars_hint') + '</small><span id="ssmsg" class="msg" role="status"></span>';
  }
  function firstPhone(s) { var c = (s.contacts || []).filter(function (x) { return x.phones && x.phones.length; })[0]; return c ? c.phones[0] : ''; }
  function placeText(s) { return [s.city, s.country && !SV().isPL(s) ? cname(s.country) : ''].filter(Boolean).join(', '); }
  function svCard(s) {
    var q = SV().mapQuery(s), ph = firstPhone(s), mob = isMobile();
    var act = (ph ? (mob ? '<a class="btn small" href="tel:' + esc(SV().cleanPhone(ph)) + '">' + t('dr_call') + '</a>' : '<button type="button" class="btn small" data-copy="' + esc(SV().cleanPhone(ph)) + '">' + t('dr_copy') + '</button>') : '') +
      (q ? '<a class="btn small ghost" href="' + esc(SV().navUrl(q)) + '" target="_blank" rel="noopener">' + t('sv_nav') + '</a>' : '');
    return '<article class="svc' + (s.archived ? ' sarch' : '') + '"><a class="svlink" href="#/services/' + esc(s.id) + '"><div class="svh"><b class="dname">' + esc(s.name) + '</b>' + starsRO(s.rating) + '</div>' +
      (s.legalName && s.legalName !== s.name ? '<div class="svlegal">' + esc(s.legalName) + '</div>' : '') +
      '<div class="chips">' + (s.archived ? chip('warn', 'alert', t('sv_ar_banner')) : '') + (placeText(s) ? chip('', 'pin', placeText(s)) : '') + (ph ? chip('', 'phone', SV().phoneShow(ph)) : '') + '</div>' +
      (s.services ? '<p class="svserv">' + esc(s.services) + '</p>' : '') + '</a>' + (act ? '<div class="svact">' + act + '</div>' : '') + '</article>';
  }
  function svBase() { return services.filter(function (s) { return !!s.archived === sv.arch; }); }
  function servicesView() {
    var arN = services.filter(function (s) { return s.archived; }).length;
    if (sv.arch && !arN) sv.arch = false;
    var head = '<div class="page"><div class="phead"><h1><span class="ico">' + svg('services') + '</span>' + t(sv.arch ? 'sv_archive' : 's_services') + '</h1><div class="pact">' +
      (sv.arch ? '<button type="button" class="btn small" id="sarch">' + t('sv_back_active') + '</button>'
        : '<a class="btn small" href="#/services/new" id="sadd2">+ ' + t('sv_add') + '</a>' + (arN ? '<button type="button" class="link" id="sarch">' + t('sv_archive') + ' (' + arN + ')</button>' : '')) + '</div></div>' + sFlashHtml();
    if (svState === '') return head + '<div class="splash"><p>' + t('loading') + '</p></div></div>';
    if (svState === 'error') return head + '<p class="msg">' + t('sv_error') + '</p></div>';
    if (!services.length) return head + '<p class="lead">' + t('sv_nodata') + '</p><p><a class="link" href="#/import-services">' + t('sv_load_file') + '</a></p></div>';
    var base = svBase(), nPL = base.filter(SV().isPL).length;
    var tabs = '<div class="seg tabs" id="stabs" role="group" aria-label="' + esc(t('s_services')) + '"><button type="button" data-tab="pl" aria-pressed="' + (sv.tab === 'pl') + '">🇵🇱 Polska <b>' + nPL + '</b></button>' +
      '<button type="button" data-tab="abroad" aria-pressed="' + (sv.tab === 'abroad') + '">🌍 ' + t('sv_abroad') + ' <b>' + (base.length - nPL) + '</b></button></div>';
    var bar = '<div class="bar"><label class="search">' + svg('search') + '<input id="sq" type="search" autocomplete="off" placeholder="' + esc(t('sv_search')) + '"></label>' +
      '<button type="button" class="fbtn" id="sopen" aria-expanded="' + sv.open + '">' + svg('filter') + t('f_filters') + '<span class="badge" id="sbadge"></span></button></div>';
    var cs = {}; base.forEach(function (s) { if (!SV().isPL(s) && s.country) cs[s.country] = 1; });
    var panel = '<div class="panel" id="spanel"' + (sv.open ? '' : ' hidden') + '>' +
      (sv.tab === 'abroad' ? '<label class="fsel"><span>' + t('sv_country') + '</span><select data-f="country">' + opt('', t('f_all'), sv.f.country || '') + Object.keys(cs).sort().map(function (c) { return opt(c, countryText(c), sv.f.country || ''); }).join('') + '</select></label>' : '') +
      '<label class="fsel"><span>' + t('sv_rating') + '</span><select data-f="stars">' + opt('', t('f_all'), sv.f.stars || '') + [5, 4, 3, 2, 1].map(function (n) { return opt(String(n), t('sv_min_stars').replace('{n}', n), sv.f.stars || ''); }).join('') + '</select></label>' +
      '<label class="fsel"><span>' + t('f_sort') + '</span><select id="ssort">' + opt('name', t('sv_sort_name'), sv.sort) + opt('rating', t('sv_sort_rating'), sv.sort) + '</select></label>' +
      '<button type="button" class="link" id="sreset">' + t('f_reset') + '</button></div>';
    return head + tabs + bar + panel + '<p class="count" id="scount"></p><div id="slist" class="svcs"></div></div>';
  }
  function paintServices() {
    var out = document.getElementById('slist');
    if (!out) return;
    var L = SV(), base = svBase().filter(function (s) { return sv.tab === 'pl' ? L.isPL(s) : !L.isPL(s); });
    var list = L.sorted(base.filter(function (s) { return L.matches(s, sv); }), sv.sort), n = 0;
    Object.keys(sv.f).forEach(function (k) { if (sv.f[k]) n++; });
    document.getElementById('sbadge').textContent = n ? String(n) : '';
    document.getElementById('scount').textContent = t('f_count').replace('{n}', list.length).replace('{m}', base.length);
    out.innerHTML = list.length ? list.map(svCard).join('') : '<p class="lead">' + t(base.length ? 'f_empty' : 'sv_tab_empty') + '</p>';
  }
  function bindServices() {
    var sa = document.getElementById('sarch');
    if (sa) sa.addEventListener('click', function () { sv.arch = !sv.arch; render(); });
    var q = document.getElementById('sq');
    if (!q) return;
    q.value = sv.q;
    q.addEventListener('input', function () { sv.q = q.value; paintServices(); });
    document.getElementById('stabs').addEventListener('click', function (e) {
      var b = e.target && e.target.closest ? e.target.closest('[data-tab]') : null, tb = b && b.getAttribute('data-tab');
      if (tb && tb !== sv.tab) { sv.tab = tb; delete sv.f.country; render(); }
    });
    var panel = document.getElementById('spanel'), fo = document.getElementById('sopen');
    fo.addEventListener('click', function () { sv.open = !sv.open; panel.hidden = !sv.open; fo.setAttribute('aria-expanded', String(sv.open)); });
    panel.addEventListener('change', function (e) {
      var el = e.target;
      if (el.hasAttribute('data-f')) sv.f[el.getAttribute('data-f')] = el.value;
      else if (el.id === 'ssort') sv.sort = el.value;
      paintServices();
    });
    document.getElementById('sreset').addEventListener('click', function () { sv.f = {}; sv.q = ''; sv.sort = 'name'; render(); });
    document.getElementById('slist').addEventListener('click', function (e) {
      var b = e.target && e.target.closest ? e.target.closest('[data-copy]') : null;
      if (b) copyText(b.getAttribute('data-copy'), function (ok) { b.textContent = t(ok ? 'sv_copied' : 'dr_copy_fail'); });
    });
    paintServices();
  }
  function copyText(txt, done) {
    function legacy() {
      try {
        var ta = document.createElement('textarea'); ta.value = txt; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select(); var ok = document.execCommand('copy'); document.body.removeChild(ta); done(!!ok);
      } catch (e) { done(false); }
    }
    var nav = window.navigator || navigator;
    if (nav && nav.clipboard && nav.clipboard.writeText) nav.clipboard.writeText(txt).then(function () { done(true); }, legacy);
    else legacy();
  }
  function sFlashHtml() { return sFlash ? '<p class="msg' + (sFlash === 'e_err' ? '' : ' ok') + '" role="status">' + t(sFlash) + '</p>' : ''; }

  // Карточка сервиса
  function contactsHtml(s) {
    var mob = isMobile(), L = SV();
    var list = (s.contacts || []).filter(function (c) { return c.name || c.role || c.email || (c.phones && c.phones.length); });
    if (!list.length) return '';
    return list.map(function (c) {
      return '<div class="contact">' + (c.name ? '<b>' + esc(c.name) + '</b>' : '') + (c.role ? '<span class="mut">' + esc(c.role) + '</span>' : '') +
        (c.phones || []).map(function (p) {
          var cp = L.cleanPhone(p);
          return '<div class="cph"><span class="phone">' + esc(L.phoneShow(p)) + '</span><span class="phact"><button type="button" class="btn small ghost" data-copy="' + esc(cp) + '">' + t('dr_copy') + '</button>' +
            (mob ? '<a class="btn small" href="tel:' + esc(cp) + '">' + t('dr_call') + '</a>' : '') + '</span></div>';
        }).join('') + (c.email ? '<a class="mail" href="mailto:' + esc(c.email) + '">' + esc(c.email) + '</a>' : '') + '</div>';
    }).join('');
  }
  function webHtml(s) {
    return SV().webList(s.web).map(function (w) { var u = SV().webUrl(w); return u ? '<a href="' + esc(u) + '" target="_blank" rel="noopener">' + esc(w.replace(/^https?:\/\//i, '')) + '</a>' : esc(w); }).join('<br>');
  }
  function mapBlock(s) {
    var q = SV().mapQuery(s);
    if (!q) return '<div class="svmap none"><p class="mut">' + t('sv_nomap') + '</p></div>';
    return '<div class="svmap"><iframe src="' + esc(SV().mapUrl(q, lang)) + '" title="' + esc(t('sv_map') + ': ' + s.name) + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>' +
      '<p class="maprow"><a class="btn small" href="' + esc(SV().navUrl(q)) + '" target="_blank" rel="noopener">' + svg('pin') + t('sv_nav') + '</a>' + (SV().coordsOk(s.coords) ? '<small class="mut">' + t('sv_by_coords') + '</small>' : '') + '</p></div>';
  }
  function serviceView(id) {
    var back = '<p><a class="back" href="#/services">' + t('s_services') + '</a></p>';
    if (svState === '') return '<div class="page">' + back + '<div class="splash"><p>' + t('loading') + '</p></div></div>';
    var s = svById(id);
    if (!s) return '<div class="page">' + back + '<p class="lead">' + t('sv_none') + '</p></div>';
    function kv(label, html) { return '<div class="kv"><dt>' + label + '</dt><dd>' + (html || '<span class="mut">—</span>') + '</dd></div>'; }
    var editing = sEditId === id;
    var top = (s.legalName ? '<p class="svlegal big">' + esc(s.legalName) + '</p>' : '') + '<h1 class="dname">' + esc(s.name) + '</h1>' +
      (placeText(s) ? '<div class="chips">' + chip('', 'pin', placeText(s)) + '</div>' : '');
    if (editing) return '<div class="page vehicle">' + back + sFlashHtml() + top + sForm() + '</div>';
    return '<div class="page vehicle">' + back + sFlashHtml() + (s.archived ? sArchBanner(s) : '') + top +
      '<div class="svrate">' + (s.archived ? starsRO(s.rating) : starsRW(s)) + '</div>' +
      '<p class="ebar"><button type="button" class="btn small" id="sebtn">' + t('e_edit') + '</button></p>' +
      '<div class="svgrid"><dl class="kvs">' + kv(t('sv_contacts'), contactsHtml(s)) + kv(t('sv_address'), esc([s.address, s.city].filter(Boolean).join(', '))) + kv(t('sv_country'), esc(countryText(s.country))) +
      kv(t('sv_nip'), esc(s.nip)) + kv(t('sv_web'), webHtml(s)) + kv(t('sv_services'), esc(s.services)) + '</dl>' + mapBlock(s) + '</div>' +
      '<section class="note"><h2>' + t('sv_review') + '</h2>' + (s.review ? '<p>' + esc(s.review) + '</p>' : '<p class="mut">' + t('sv_review_empty') + '</p>') + '</section>' +
      (SV().isPL(s) ? '' : '<section class="note"><h2>' + t('sv_repairs') + '</h2>' + (s.repairs ? '<p>' + esc(s.repairs) + '</p>' : '<p class="mut">' + t('sv_repairs_empty') + '</p>') + '</section>') +
      '<span id="scmsg" class="msg" role="status"></span>' +
      '<details class="hist" id="shist"><summary>' + t('h_title') + '</summary><div id="shistbox" class="hbox"></div></details>' + sArchBlock(s) + '</div>';
  }
  // Черновик формы: контакты хранятся с телефонами одной строкой через запятую.
  function sDraftFrom(s) {
    var d = {};
    SFIELDS.forEach(function (k) { d[k] = k === 'contacts' ? (s.contacts || []).map(function (c) { return { name: c.name || '', role: c.role || '', phones: (c.phones || []).map(SV().phoneShow).join(', '), email: c.email || '' }; }) : s[k] === undefined ? '' : s[k]; });
    if (!d.contacts.length) d.contacts.push({ name: '', role: '', phones: '', email: '' });
    return d;
  }
  function snext() {
    var d = sDraft, L = SV();
    return { name: L.tidy(d.name), legalName: L.tidy(d.legalName), country: d.country, city: L.tidy(d.city), address: L.tidy(d.address), nip: L.tidy(d.nip), coords: L.cleanCoords(d.coords),
      web: L.webList(d.web).join('\n'), services: multi(d.services), review: multi(d.review), repairs: d.country === 'PL' && !multi(d.repairs) ? '' : multi(d.repairs),
      contacts: d.contacts.map(function (c) { return { name: L.tidy(c.name), role: L.tidy(c.role), phones: L.phoneList(c.phones), email: L.tidy(c.email) }; })
        .filter(function (c) { return c.name || c.role || c.email || c.phones.length; }) };
  }
  function scur(s, k) { return k === 'contacts' ? (s.contacts || []) : s[k] === undefined ? '' : s[k]; }
  function same(a, b) { return JSON.stringify(a) === JSON.stringify(b); }
  // База может вернуть поля контакта в другом порядке, поэтому контакты сравниваются по значениям.
  function canon(k, v) { return k === 'contacts' ? (v || []).map(function (c) { return [c.name || '', c.role || '', (c.phones || []).join(','), c.email || '']; }) : v; }
  function sChanged(s) { var n = snext(); return SFIELDS.filter(function (k) { return !same(canon(k, n[k]), canon(k, scur(s, k))); }); }
  function sCheck(n, selfId) {
    var L = SV(), self = selfId || '', key = function (x) { return L.norm(x).replace(/[^a-z0-9]/g, ''); };
    if (!n.name) return 'sv_req_name';
    if (services.some(function (x) { return x.id !== self && key(x.name) === key(n.name); })) return 'sv_dup';
    if (L.COUNTRIES.indexOf(n.country) < 0) return 'sv_req_country';
    if (n.coords && !L.coordsOk(n.coords)) return 'sv_req_coords';
    for (var i = 0; i < n.contacts.length; i++) {
      var c = n.contacts[i];
      for (var j = 0; j < c.phones.length; j++) if (!L.phoneOk(c.phones[j])) return 'sv_req_phone';
      if (c.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c.email)) return 'sv_req_email';
    }
    return '';
  }
  function sinp(k, type, extra) { return '<input id="s_' + k + '" data-k="' + k + '" type="' + type + '" value="' + esc(sDraft[k]) + '"' + (extra || '') + '>'; }
  function sfld(k, label, html, cls) { return '<div class="field' + (cls ? ' ' + cls : '') + '"><label for="s_' + k + '">' + label + '</label>' + html + '</div>'; }
  function sarea(k, rows) { return '<textarea id="s_' + k + '" data-k="' + k + '" rows="' + (rows || 3) + '">' + esc(sDraft[k]) + '</textarea>'; }
  function cRow(c, i) {
    function ci(k, type, label, extra) { return '<div class="field"><label for="c_' + i + '_' + k + '">' + label + '</label><input id="c_' + i + '_' + k + '" data-c="' + i + '" data-ck="' + k + '" type="' + type + '" value="' + esc(c[k]) + '"' + (extra || '') + '></div>'; }
    return '<div class="crow wide"><div class="chead"><b>' + t('sv_contact') + ' ' + (i + 1) + '</b>' + (sDraft.contacts.length > 1 ? '<button type="button" class="link" data-cdel="' + i + '">' + t('sv_contact_del') + '</button>' : '') + '</div>' +
      ci('name', 'text', t('sv_c_name'), ' autocomplete="off"') + ci('role', 'text', t('sv_c_role'), ' autocomplete="off"') +
      ci('phones', 'tel', t('sv_c_phones'), ' inputmode="tel" autocomplete="off"') + ci('email', 'email', t('sv_c_email'), ' inputmode="email" autocomplete="off"') + '</div>';
  }
  function sForm() {
    var mode = sEditId === 'new' ? 'new' : 'edit';
    var cs = [['', t('sv_pick')]].concat(SV().COUNTRIES.map(function (c) { return [c, countryText(c)]; }));
    return '<div class="eform" id="sform"><section class="esec"><h2>' + t('sv_sec_main') + '</h2>' +
      sfld('name', t('sv_name'), sinp('name', 'text', ' autocomplete="off"') + '<small class="mut">' + t('sv_name_hint') + '</small>') +
      sfld('legalName', t('sv_legal'), sinp('legalName', 'text', ' autocomplete="off"')) +
      sfld('country', t('sv_country'), '<select id="s_country" data-k="country">' + cs.map(function (o) { return opt(o[0], o[1], sDraft.country); }).join('') + '</select>') +
      sfld('nip', t('sv_nip'), sinp('nip', 'text', ' autocomplete="off"')) +
      sfld('address', t('sv_address'), sinp('address', 'text', ' autocomplete="off"')) + sfld('city', t('sv_city'), sinp('city', 'text', ' autocomplete="off"') + '<small class="mut">' + t('sv_city_hint') + '</small>') +
      sfld('coords', t('sv_coords'), sinp('coords', 'text', ' inputmode="decimal" autocomplete="off" placeholder="54.3520, 18.6466"') + '<small class="mut">' + t('sv_coords_hint') + '</small>', 'wide') +
      sfld('services', t('sv_services'), sarea('services', 2), 'wide') + sfld('web', t('sv_web'), sinp('web', 'text', ' autocomplete="off"') + '<small class="mut">' + t('sv_web_hint') + '</small>', 'wide') + '</section>' +
      '<section class="esec" id="scontacts"><h2>' + t('sv_contacts') + '</h2>' + sDraft.contacts.map(cRow).join('') + '<p class="wide mut small">' + t('sv_c_phones_hint') + '</p>' +
      '<p class="wide"><button type="button" class="btn small ghost" id="cadd">+ ' + t('sv_contact_add') + '</button></p></section>' +
      '<section class="esec"><h2>' + t('sv_sec_notes') + '</h2>' + sfld('review', t('sv_review'), sarea('review', 4) + '<small class="mut">' + t('sv_review_hint') + '</small>', 'wide') +
      (sDraft.country && sDraft.country !== 'PL' ? sfld('repairs', t('sv_repairs'), sarea('repairs', 5) + '<small class="mut">' + t('sv_repairs_hint') + '</small>', 'wide') : '') + '</section>' +
      '<p id="semsg" class="msg" role="alert"></p><div class="ebtns"><button type="button" class="btn" id="sesave">' + t(mode === 'new' ? 'sv_save_new' : 'e_save') + '</button><button type="button" class="link" id="secancel">' + t('e_cancel') + '</button></div></div>';
  }
  function onSField(e) {
    var el = e.target, k = el && el.getAttribute && el.getAttribute('data-k'), ci = el && el.getAttribute && el.getAttribute('data-c');
    if (ci !== null && ci !== undefined && ci !== '') { sDraft.contacts[+ci][el.getAttribute('data-ck')] = el.value; return; }
    if (!k) return;
    var was = sDraft.country;
    sDraft[k] = el.value;
    if (k === 'country' && e.type === 'change' && (was === 'PL') !== (el.value === 'PL')) render();   // окно «Ремонты» есть только у заграничных
  }
  function sHistRef(fb, id) { return fb.fs.doc(fb.fs.collection(fb.db, 'services', id, 'history')); }
  function bindSForm(s) {
    var form = document.getElementById('sform');
    if (!form) return;
    form.addEventListener('input', onSField);
    form.addEventListener('change', onSField);
    form.addEventListener('click', function (e) {
      var el = e.target, d = el && el.getAttribute ? el.getAttribute('data-cdel') : null;
      if (d !== null && d !== undefined && d !== '') { sDraft.contacts.splice(+d, 1); render(); }
    });
    document.getElementById('cadd').addEventListener('click', function () { sDraft.contacts.push({ name: '', role: '', phones: '', email: '' }); render(); });
    document.getElementById('secancel').addEventListener('click', function () {
      var dirty = s ? sChanged(s).length : !same(sDraft, sNewDraft());
      if (dirty && !window.confirm(t('e_confirm_cancel'))) return;
      sEditId = null; sDraft = null;
      if (s) render(); else location.hash = '#/services';
    });
    document.getElementById('sesave').addEventListener('click', function () { if (s) saveService(s); else addService(); });
  }
  function saveService(s) {
    var n = snext(), keys = sChanged(s), fb = window.TSL_FB, fs = fb.fs, msg = document.getElementById('semsg'), er = sCheck(n, s.id);
    if (er) { msg.textContent = t(er); return; }
    if (!keys.length) { msg.textContent = t('e_nochange'); return; }
    var patch = {}, changes = {}, b = fs.writeBatch(fb.db);
    keys.forEach(function (k) { patch[k] = n[k]; changes[k] = [scur(s, k), n[k]]; });
    patch.updatedAt = fs.serverTimestamp(); patch.updatedBy = user.email;
    b.update(fs.doc(fb.db, 'services', s.id), patch);
    b.set(sHistRef(fb, s.id), { at: fs.serverTimestamp(), by: user.email, name: n.name, changes: changes });
    sEditId = null; sDraft = null; sFlash = 'e_saved';
    b.commit().catch(function () { sFlash = 'e_err'; render(); });
    render();
  }
  function setRating(s, n) {
    var fb = window.TSL_FB, fs = fb.fs, old = SV().rating(s.rating), v = n === old ? 0 : n, b = fs.writeBatch(fb.db);
    b.update(fs.doc(fb.db, 'services', s.id), { rating: v, updatedAt: fs.serverTimestamp(), updatedBy: user.email });
    b.set(sHistRef(fb, s.id), { at: fs.serverTimestamp(), by: user.email, name: s.name, changes: { rating: [old, v] } });
    b.commit().catch(function () { var m = document.getElementById('ssmsg'); if (m) m.textContent = t('e_err'); });
  }
  function sValText(k, x) {
    if (k === 'contacts') return (x || []).map(function (c) { return [c.name, (c.phones || []).join(', '), c.email].filter(Boolean).join(' · '); }).join(' | ') || '—';
    if (k === 'rating') return x ? x + ' ★' : '—';
    if (k === 'country') return countryText(x) || '—';
    if (k === 'archived') return t(x ? 'sv_ar_banner' : 'ar_active');
    return x === '' || x === undefined || x === null ? '—' : String(x);
  }
  function loadSvHistory(id) {
    var fb = window.TSL_FB, fs = fb.fs, box = document.getElementById('shistbox');
    if (!box) return;
    box.textContent = t('loading');
    fs.getDocs(fs.query(fs.collection(fb.db, 'services', id, 'history'), fs.orderBy('at', 'desc'), fs.limit(20))).then(function (snap) {
      var el = document.getElementById('shistbox');
      if (!el) return;
      if (snap.empty) { el.textContent = t('h_empty'); return; }
      el.innerHTML = snap.docs.map(function (x) {
        var h = x.data(), at = h.at && h.at.toDate ? h.at.toDate() : new Date();
        var items = h.created ? '<li>' + esc(t('sv_added')) + '</li>' : Object.keys(h.changes || {}).map(function (k) {
          var c = h.changes[k];
          return '<li><b>' + esc(t(SLBL[k] || 'sv_review')) + ':</b> ' + esc(sValText(k, c[0])) + ' → ' + esc(sValText(k, c[1])) + '</li>';
        }).join('');
        return '<div class="he"><div class="hd">' + esc(new Intl.DateTimeFormat(lang, { dateStyle: 'medium', timeStyle: 'short' }).format(at)) + ' · ' + esc(h.by || '') + '</div><ul>' + items + '</ul></div>';
      }).join('');
    }, function () { var el = document.getElementById('shistbox'); if (el) el.textContent = t('e_err'); });
  }
  function bindService(id) {
    var s = svById(id);
    if (!s) return;
    if (sEditId === id) return bindSForm(s);
    var eb = document.getElementById('sebtn'), hd = document.getElementById('shist'), st = document.getElementById('sstars');
    if (eb) eb.addEventListener('click', function () { sEditId = id; sDraft = sDraftFrom(s); sFlash = ''; render(); });
    if (hd) hd.addEventListener('toggle', function () { if (hd.open) loadSvHistory(id); });
    if (st) st.addEventListener('click', function (e) { var b = e.target && e.target.closest ? e.target.closest('[data-star]') : null; if (b) setRating(s, +b.getAttribute('data-star')); });
    var ea = document.getElementById('searchive'), er = document.getElementById('srestore');
    if (ea) ea.addEventListener('click', function () { archiveService(s, true); });
    if (er) er.addEventListener('click', function () { archiveService(s, false); });
  }
  function svCopy(e) {
    if (route().indexOf('services/') !== 0) return;
    var b = e.target && e.target.closest ? e.target.closest('[data-copy]') : null, m = document.getElementById('scmsg');
    if (!b) return;
    copyText(b.getAttribute('data-copy'), function (ok) { b.textContent = t(ok ? 'sv_copied' : 'dr_copy'); if (m && !ok) { m.className = 'msg'; m.textContent = t('dr_copy_fail'); } });
  }
  function sNewDraft() { return { name: '', legalName: '', country: sv.tab === 'abroad' ? '' : 'PL', city: '', address: '', nip: '', coords: '', web: '', services: '', contacts: [{ name: '', role: '', phones: '', email: '' }], review: '', repairs: '' }; }
  function svAddView() {
    var back = '<p><a class="back" href="#/services">' + t('s_services') + '</a></p>';
    if (svState === '') return '<div class="page">' + back + '<div class="splash"><p>' + t('loading') + '</p></div></div>';
    if (sEditId !== 'new' || !sDraft) { sEditId = 'new'; sDraft = sNewDraft(); }
    return '<div class="page">' + back + '<h1>' + t('sv_add_title') + '</h1>' + sForm() + '</div>';
  }
  function nextServiceNo() { return services.reduce(function (m, s) { var n = parseInt(String(s.id).slice(1), 10); return n > m ? n : m; }, 0) + 1; }
  function addService() {
    var n = snext(), fb = window.TSL_FB, fs = fb.fs, er = sCheck(n, '');
    function bad(k) { var m = document.getElementById('semsg'); if (m) m.textContent = t(k); }
    if (er) return bad(er);
    var id = 's' + nextServiceNo(), ref = fs.doc(fb.db, 'services', id);
    document.getElementById('sesave').disabled = true;
    fs.getDoc(ref).then(function (x) {
      if (x.exists()) { document.getElementById('sesave').disabled = false; return bad('e_err'); }
      var b = fs.writeBatch(fb.db);
      b.set(ref, Object.assign({}, n, { rating: 0, createdAt: fs.serverTimestamp(), createdBy: user.email }));
      b.set(sHistRef(fb, id), { at: fs.serverTimestamp(), by: user.email, name: n.name, created: true, changes: {} });
      sEditId = null; sDraft = null; sFlashNext = 'sv_added'; sv.tab = n.country === 'PL' ? 'pl' : 'abroad';
      b.commit().catch(function () { sFlash = 'e_err'; render(); });
      location.hash = '#/services/' + id;
    }, function () { document.getElementById('sesave').disabled = false; bad('e_err'); });
  }
  // Архив вместо удаления: сервис пропадает из списка, но данные, отзыв и ремонты остаются.
  function sArchBanner(s) { return '<div class="archbox"><b>' + t('sv_ar_banner') + '</b><button type="button" class="btn small" id="srestore">' + t('sv_ar_restore') + '</button></div>'; }
  function sArchBlock(s) { return s.archived ? '' : '<p class="dz"><button type="button" class="btn danger small" id="searchive">' + t('sv_arch_btn') + '</button></p>'; }
  function archiveService(s, on) {
    var fb = window.TSL_FB, fs = fb.fs;
    if (!window.confirm(t(on ? 'sv_arch_confirm' : 'sv_ar_restore_confirm').replace('{name}', s.name))) return;
    var b = fs.writeBatch(fb.db), del = fs.deleteField();
    b.update(fs.doc(fb.db, 'services', s.id), on ? { archived: true, archivedAt: fs.serverTimestamp(), archivedBy: user.email, updatedAt: fs.serverTimestamp(), updatedBy: user.email }
      : { archived: del, archivedAt: del, archivedBy: del, updatedAt: fs.serverTimestamp(), updatedBy: user.email });
    b.set(sHistRef(fb, s.id), { at: fs.serverTimestamp(), by: user.email, name: s.name, changes: { archived: [!on, on] } });
    sFlash = on ? 'sv_ar_done' : 'sv_ar_restored';
    b.commit().catch(function () { sFlash = 'e_err'; render(); });
    render();
  }

  /* ---- однократный импорт сервисов (с визиток) ---- */
  function importServicesView() {
    return '<div class="page"><h1><span class="ico">' + svg('services') + '</span>' + t('sv_imp_title') + '</h1><p class="lead">' + t('sv_imp_desc') + '</p>' +
      '<p><label class="btn pick">' + t('imp_pick') + '<input id="impf" type="file" accept=".json,application/json" hidden></label></p>' +
      '<div id="impr"></div><p><a class="back" href="#/services">' + t('s_services') + '</a></p></div>';
  }
  function bindImportServices() {
    var inp = document.getElementById('impf'), out = document.getElementById('impr');
    function note(k) { out.innerHTML = '<p class="msg">' + t(k) + '</p>'; }
    function more(k) { out.insertAdjacentHTML('beforeend', '<p class="msg">' + t(k) + '</p>'); }
    inp.addEventListener('change', function () {
      var f = inp.files[0];
      if (!f) return;
      var rd = new FileReader();
      rd.onload = function () { check(rd.result); };
      rd.onerror = function () { note('imp_file_err'); };
      rd.readAsText(f);
    });
    function check(text) {
      var data, L = SV(), fb = window.TSL_FB;
      try { data = JSON.parse(text); } catch (e) { return note('imp_file_err'); }
      var errs = L.validate(data), ss = Array.isArray(data.services) ? data.services : [];
      var sum = L.summarize(ss), exp = data.expected || {}, ok = true, seen = {};
      Object.keys(sum).concat(Object.keys(exp)).forEach(function (k) { seen[k] = 1; });
      var rows = Object.keys(seen).sort().map(function (k) {
        var has = k in exp, got = sum[k] || 0, good = !has || exp[k] === got;
        if (!good) ok = false;
        return '<tr' + (good ? '' : ' class="bad"') + '><td>' + esc(k) + '</td><td>' + got + '</td><td>' + (has ? exp[k] : '—') + '</td><td>' + (has ? (good ? '✔' : '✖') : '') + '</td></tr>';
      });
      var html = '<h2>' + t('imp_report') + '</h2><div class="tablewrap"><table class="rep"><tr><th>' + t('imp_c1') + '</th><th>' + t('imp_c2') + '</th><th>' + t('imp_c3') + '</th><th></th></tr>' + rows.join('') + '</table></div>' +
        '<ul class="implist">' + ss.map(function (s) { return '<li><b>' + esc(s.name) + '</b> · ' + esc(countryText(s.country)) + (s.city ? ' · ' + esc(s.city) : '') + '</li>'; }).join('') + '</ul>';
      if (errs.length) html += '<p class="msg">' + t('imp_errors') + '</p><ul class="errs">' + errs.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>';
      else html += ok ? '<p class="msg ok">' + t('imp_match') + '</p>' : '<p class="msg">' + t('imp_mismatch') + '</p>';
      out.innerHTML = html;
      if (errs.length || !ok) return;
      if (!fb || !fb.fs) return more('imp_err');
      fb.fs.getDoc(fb.fs.doc(fb.db, 'meta', 'importServices')).then(function (x) {
        if (x.exists() || services.length) return more('sv_imp_already');
        out.insertAdjacentHTML('beforeend', '<p><button type="button" class="btn" id="impw">' + t('imp_write') + '</button></p><p id="impm" class="msg"></p>');
        document.getElementById('impw').addEventListener('click', function () { write(data); });
      }, function () { more('imp_err'); });
    }
    function write(data) {
      var fb = window.TSL_FB, fs = fb.fs, b = document.getElementById('impw'), m = document.getElementById('impm'), L = SV();
      if (!window.confirm(t('sv_imp_confirm').replace('{n}', data.services.length))) return;
      b.disabled = true; m.className = 'msg'; m.textContent = t('imp_wait');
      var batch = fs.writeBatch(fb.db);
      data.services.forEach(function (s) {
        batch.set(fs.doc(fb.db, 'services', s.id), { name: L.tidy(s.name), legalName: L.tidy(s.legalName), country: s.country, city: L.tidy(s.city), address: L.tidy(s.address), nip: L.tidy(s.nip),
          coords: s.coords || '', web: L.webList(s.web).join('\n'), services: s.services || '', review: '', repairs: '', rating: 0,
          contacts: (s.contacts || []).map(function (c) { return { name: L.tidy(c.name), role: L.tidy(c.role), phones: c.phones || [], email: L.tidy(c.email) }; }),
          source: 'wizytówki', createdAt: fs.serverTimestamp(), createdBy: user.email, updatedAt: fs.serverTimestamp() });
      });
      batch.set(fs.doc(fb.db, 'meta', 'importServices'), { done: true, count: data.services.length, at: fs.serverTimestamp() });
      batch.commit().then(function () { m.className = 'msg ok'; m.textContent = t('sv_imp_done'); },
        function () { b.disabled = false; m.className = 'msg'; m.textContent = t('imp_err'); });
    }
  }


  /* ---- протоколы выдачи и приёмки ---- */
  // Последние протоколы и черновики слушаются вживую (их немного); архив грузится по месяцам по запросу.
  // Протокол не удаляется; правка завершённого ставит отметку «исправлено».
  var protos = [], prDrafts = [], prState = '', unsubP = null, unsubPD = null, prCache = {};
  var pf = null;          // открытая форма протокола
  var pFlash = '', pFlashNext = '';
  var pa = { month: '', q: '', type: '', prob: false, list: [], state: '', wPlate: '', wDate: '', wOut: '' };
  var PR_FIRST = '2026-12';   // с этого месяца ведутся протоколы
  function PR() { return window.TSL_PROTO; }
  function startProtocols() {
    var fb = window.TSL_FB, fs = fb && fb.fs;
    if (unsubP || !fs) return;
    unsubP = fs.onSnapshot(fs.query(fs.collection(fb.db, 'protocols'), fs.orderBy('at', 'desc'), fs.limit(30)), function (snap) {
      protos = snap.docs.map(function (x) { var p = x.data(); p.id = x.id; prCache[p.id] = p; return p; });
      prState = 'ok'; refreshProtocols();
    }, function () { prState = 'error'; refreshProtocols(); });
    unsubPD = fs.onSnapshot(fs.query(fs.collection(fb.db, 'protocols'), fs.where('status', '==', 'draft')), function (snap) {
      prDrafts = snap.docs.map(function (x) { var p = x.data(); p.id = x.id; prCache[p.id] = p; return p; });
      refreshProtocols();
    }, function () {});
  }
  function stopProtocols() { if (unsubP) unsubP(); if (unsubPD) unsubPD(); unsubP = unsubPD = null; protos = []; prDrafts = []; prState = ''; prCache = {}; pf = null; }
  function refreshProtocols() {
    if (!user) return;
    var r = route();
    if (pf && r.indexOf('protocols/') === 0 && r !== 'protocols/archive') return;   // не стираем форму
    if (r === 'protocols' || (r.indexOf('protocols/') === 0 && r !== 'protocols/archive')) render();
  }
  function fmtAt(at) {
    if (!PR().isAt(at)) return '';
    var d = new Date(at);
    return new Intl.DateTimeFormat(lang, { day: 'numeric', month: 'short', year: 'numeric' }).format(d) + ', ' + at.slice(11, 16);
  }
  function kmText(n) { return n == null ? '' : new Intl.NumberFormat(lang).format(n) + ' km'; }
  function typeChip(type) { return '<span class="ptype ' + (type === 'odbior' ? 'odb' : 'wyd') + '">' + t(type === 'odbior' ? 'p_odbior' : 'p_wydanie') + '</span>'; }
  function sumChip(p) {
    if (p.status === 'draft') return chip('warn', 'clock', t('p_draft'));
    var s = PR().summary(p);
    if (s.problem) return chip('warn', 'alert', s.problem + ' ' + plural(s.problem, t('p_problems_n')));
    return chip(s.open ? '' : 'ok', 'check', (s.done + s.na) + '/' + s.total);
  }
  function protoRow(p) {
    var d = drById(p.driverId);
    return '<a class="row prow" href="#/protocols/' + esc(p.id) + '"><div class="r1">' + typeChip(p.type) + '<span class="pat">' + esc(fmtAt(p.at)) + '</span></div>' +
      '<div class="pmid"><b class="plate">' + esc(p.plate || '—') + '</b><span>' + esc(d ? d.name : p.driverName || '—') + '</span></div>' +
      '<div class="chips">' + (p.mileage != null ? chip('', 'clock', kmText(p.mileage)) : '') + sumChip(p) + (p.edited ? chip('', 'wrench', t('p_edited_short')) : '') + '</div></a>';
  }
  function protocolsView() {
    var head = '<div class="page"><div class="phead"><h1><span class="ico">' + svg('protocols') + '</span>' + t('s_protocols') + '</h1><div class="pact">' +
      '<a class="btn small" href="#/protocols/new">+ ' + t('p_new') + '</a><a class="link" href="#/protocols/archive">' + t('p_archive') + '</a></div></div>' + (pFlash ? '<p class="msg ok" role="status">' + t(pFlash) + '</p>' : '');
    if (prState === '') return head + '<div class="splash"><p>' + t('loading') + '</p></div></div>';
    if (prState === 'error') return head + '<p class="msg">' + t('e_err') + '</p></div>';
    var dr = PR().drafts(prDrafts), last = PR().latest(protos, 10);
    return head + (dr.length ? '<h2>' + t('p_drafts') + '</h2><div class="rows">' + dr.map(protoRow).join('') + '</div>' : '') +
      '<h2>' + t('p_latest') + '</h2>' + (last.length ? '<div class="rows">' + last.map(protoRow).join('') + '</div>' : '<p class="lead">' + t('p_none') + '</p>') +
      '<p><a class="btn small ghost" href="#/protocols/archive">' + t('p_archive_all') + '</a></p></div>';
  }

  // Форма: новый протокол, черновик или исправление завершённого.
  function newPf() { return { id: null, status: 'new', type: '', who: loadWho(), at: PR().atOf(new Date()), plate: '', vehicleId: '', driverId: '', driverTouched: false, mileage: '', items: {}, note: '', upd: null, makeAssigned: false }; }
  function pfFrom(p) {
    return { id: p.id, status: p.status, type: p.type || '', who: p.who || '', at: p.at || '', plate: p.plate || '', vehicleId: p.vehicleId || '', driverId: p.driverId || '', driverTouched: true,
      mileage: p.mileage == null ? '' : String(p.mileage), items: JSON.parse(JSON.stringify(p.items || {})), note: p.note || '', upd: null, makeAssigned: false };
  }
  function pfVehicle() { return vById(pf.vehicleId); }
  function initUpd(v) {
    // местоположение подсказываем по типу: выдача - «W trasie», приёмка - «Baza» (можно изменить, например на ASO)
    pf.upd = { on: false, location: pf.type === 'wydanie' ? 'W trasie' : pf.type === 'odbior' ? 'Baza' : v.location || '', workStatus: v.workStatus || '', plannedDeparture: v.plannedDeparture || '', noDeparture: !!v.noDeparture };
  }
  function itemRow(it) {
    var x = pf.items[it.k] || {}, s = x.s || '', locked = it.auto && pf.upd && pf.upd.on;
    var btn = function (val, icon) { return '<button type="button" class="pst ' + val + '" data-it="' + it.k + '" data-s="' + val + '" aria-pressed="' + (s === val || (locked && val === 'done')) + '"' + (locked ? ' disabled' : '') + '>' + svg(icon) + '<span>' + t('p_s_' + val) + '</span></button>'; };
    var note = s === 'problem' || it.text ? '<input type="text" class="pnote" data-note="' + it.k + '" value="' + esc(x.note || '') + '" placeholder="' + esc(t(s === 'problem' ? 'p_problem_ph' : it.text)) + '" aria-label="' + esc(t(s === 'problem' ? 'p_problem_ph' : it.text)) + '">' : '';
    return '<div class="pit' + (s ? ' s-' + s : '') + '"><div class="pitl">' + esc(t(it.k)) + (locked ? ' <small class="mut">(' + t('p_auto') + ')</small>' : '') + '</div><div class="psts">' + btn('done', 'check') + btn('na', 'minus') + btn('problem', 'alert') + '</div>' + note + '</div>';
  }
  function kmWarnText() {
    var v = pfVehicle(), now = PR().km(pf.mileage), w = PR().kmWarn(now, v && v.mileage != null ? v.mileage : null);
    return w ? t('p_km_' + w).replace('{km}', kmText(v.mileage)) : '';
  }
  function carLine(v) {
    var parts = [v.makeModel, v.driverName ? t('p_assigned') + ': ' + v.driverName : '', v.mileage != null ? t('p_last_km') + ': ' + kmText(v.mileage) : ''].filter(Boolean);
    var tr = v.trip ? '<p class="mut">' + esc(t('p_trip_open').replace('{date}', fmtAt(v.trip.at)).replace('{name}', v.trip.driverName || '')) + '</p>' : '';
    return '<p class="pcar">' + esc(parts.join(' · ')) + '</p>' + tr;
  }
  function protoForm() {
    var editing = pf.status === 'done', v = pfVehicle();
    var title = editing ? t('p_edit_title') : pf.status === 'draft' ? t('p_draft_title') : t('p_new');
    var types = ['wydanie', 'odbior'].map(function (x) { return '<button type="button" class="ptbtn ' + (x === 'odbior' ? 'odb' : 'wyd') + '" data-type="' + x + '" aria-pressed="' + (pf.type === x) + '">' + t('p_' + x) + '</button>'; }).join('');
    var who = WHO.map(function (w) { return '<label class="chk"><input type="radio" name="pwho" data-f="who" value="' + w + '"' + (pf.who === w ? ' checked' : '') + '>' + w + '</label>'; }).join('');
    var plates = fleet.filter(function (x) { return !x.archived; }).sort(function (a, b) { return (a.internalNo || 0) - (b.internalNo || 0); }).map(function (x) { return '<option value="' + esc(x.plate) + '">' + esc(x.makeModel || '') + '</option>'; }).join('');
    var act = drivers.filter(function (d) { return !d.archived || d.id === pf.driverId; }).sort(function (a, b) { return DR().norm(a.name).localeCompare(DR().norm(b.name)); });
    var dopts = [['', t('as_pick')]].concat(act.map(function (d) { return [d.id, d.name + (d.plate ? ' · ' + d.plate : '')]; }));
    var head = '<section class="esec pform"><h2>' + t('p_head') + '</h2>' +
      '<div class="field wide"><span class="flabel">' + t('p_type') + '</span><div class="ptypes">' + types + '</div></div>' +
      '<div class="field wide"><span class="flabel">' + t('as_who') + '</span><div class="who">' + who + '</div></div>' +
      '<div class="field"><label for="p_at">' + t('p_at') + '</label><input id="p_at" data-f="at" type="datetime-local" value="' + esc(pf.at) + '"></div>' +
      '<div class="field"><label for="p_plate">' + t('p_plate') + '</label><input id="p_plate" data-f="plate" type="text" list="p_plates" autocomplete="off" autocapitalize="characters" value="' + esc(pf.plate) + '"><datalist id="p_plates">' + plates + '</datalist></div>' +
      '<div class="wide" id="pcar">' + (v ? carLine(v) : pf.plate ? '<p class="msg">' + t('p_no_car') + '</p>' : '') + '</div>' +
      '<div class="field"><label for="p_driver">' + t('as_driver') + '</label><select id="p_driver" data-f="driverId">' + dopts.map(function (o) { return opt(o[0], o[1], pf.driverId); }).join('') + '</select></div>' +
      '<div class="field"><label for="p_km">' + t('p_km') + '</label><input id="p_km" data-f="mileage" type="text" inputmode="numeric" value="' + esc(pf.mileage) + '"><small class="msg" id="pkmw">' + esc(kmWarnText()) + '</small></div></section>';
    var list = pf.type ? '<section class="esec"><h2>' + t('p_check') + '</h2><div class="pits wide">' + PR().items(pf.type).map(itemRow).join('') + '</div></section>' : '<p class="lead">' + t('p_pick_type') + '</p>';
    var note = '<section class="esec"><div class="field wide"><label for="p_note">' + t('p_note') + '</label><textarea id="p_note" data-f="note">' + esc(pf.note) + '</textarea></div></section>';
    return '<div class="page" id="pform"><p><a class="back" href="#/protocols">' + t('s_protocols') + '</a></p><h1>' + title + '</h1>' +
      (editing ? '<p class="lead">' + t('p_edit_hint') + '</p>' : '') + head + list + note + (editing ? '' : carBlock(v)) +
      '<p id="pmsg" class="msg" role="alert"></p><div class="ebtns pbtns">' +
      (editing ? '<button type="button" class="btn" id="psave">' + t('p_save_edit') + '</button>'
        : '<button type="button" class="btn" id="pdone">' + t('p_finish') + '</button><button type="button" class="btn ghost" id="pdraft">' + t('p_save_draft') + '</button>') +
      '<a class="link" href="#/protocols">' + t('e_cancel') + '</a></div></div>';
  }
  // Блок «Обновить карточку авто» и «Сделать закреплённым» - применяются только по отметке.
  function carBlock(v) {
    if (!v || !pf.type) return '';
    if (!pf.upd) initUpd(v);
    var u = pf.upd, km = PR().km(pf.mileage), nd = drById(pf.driverId);
    var ws = [['', t('ws_none')], ['repair', t('ws_repair')], ['service', t('ws_service')], ['ready', t('ws_ready')]];
    var changes = [];
    if (km != null && km !== v.mileage) changes.push(t('p_km') + ': ' + (v.mileage != null ? kmText(v.mileage) : '—') + ' → ' + kmText(km));
    var asg = nd && nd.id !== v.driverId ? '<label class="chk wide"><input type="checkbox" id="p_assign"' + (pf.makeAssigned ? ' checked' : '') + '>' + esc(t('p_make_assigned').replace('{name}', nd.name).replace('{plate}', v.plate)) + '</label>' +
      (v.driverName ? '<small class="mut wide">' + esc(t('p_make_assigned_hint').replace('{name}', v.driverName)) + '</small>' : '') : '';
    return '<section class="esec"><h2>' + t('p_upd_title').replace('{plate}', esc(v.plate)) + '</h2>' +
      '<label class="chk wide"><input type="checkbox" id="p_upd"' + (u.on ? ' checked' : '') + '>' + t('p_upd_on') + '</label>' +
      (u.on ? (changes.length ? '<p class="wide">' + esc(changes.join(' · ')) + '</p>' : '') +
        '<div class="field"><label for="p_loc">' + t('l_loc') + '</label><input id="p_loc" data-u="location" type="text" list="pdl_loc" autocomplete="off" value="' + esc(u.location) + '">' + dlist('pdl_loc', 'location') + '</div>' +
        '<div class="field"><label for="p_ws">' + t('l_status') + '</label><select id="p_ws" data-u="workStatus">' + ws.map(function (o) { return opt(o[0], o[1], u.workStatus); }).join('') + '</select></div>' +
        '<div class="field"><label for="p_dep">' + t('l_dep') + '</label><input id="p_dep" data-u="plannedDeparture" type="date" value="' + esc(u.noDeparture ? '' : u.plannedDeparture) + '"' + (u.noDeparture ? ' disabled' : '') + '>' +
        '<label class="chk"><input type="checkbox" data-u="noDeparture"' + (u.noDeparture ? ' checked' : '') + '>' + t('dep_none') + '</label></div>' : '') + asg + '</section>';
  }
  function bindProtoForm() {
    function re() { render(); }
    var form = document.getElementById('pform');
    form.addEventListener('click', function (e) {
      var tb = up(e.target, 'data-type');
      if (tb) {
        var ty = tb.getAttribute('data-type');
        if (pf.type === ty) return;
        if (pf.type && Object.keys(pf.items).length && !window.confirm(t('p_type_change'))) return;
        pf.type = ty; pf.items = {}; if (pf.upd && !pf.upd.on) pf.upd = null;
        var v = pfVehicle(); if (v && !pf.driverTouched) pf.driverId = PR().defaultDriver(pf.type, v);
        return re();
      }
      var b = up(e.target, 'data-it');
      if (!b || b.disabled) return;
      var k = b.getAttribute('data-it'), s = b.getAttribute('data-s'), x = pf.items[k] || {};
      x.s = x.s === s ? '' : s;   // повторное нажатие снимает отметку
      pf.items[k] = x; re();
    });
    form.addEventListener('input', function (e) {
      var el = e.target, f = el.getAttribute('data-f'), n = el.getAttribute('data-note'), u = el.getAttribute('data-u');
      if (n) { (pf.items[n] = pf.items[n] || {}).note = el.value; return; }
      if (u && pf.upd) { pf.upd[u] = el.type === 'checkbox' ? el.checked : el.value; return; }
      if (!f) return;
      if (f === 'mileage') { pf.mileage = el.value; var w = document.getElementById('pkmw'); if (w) w.textContent = kmWarnText(); return; }
      if (f === 'plate') {
        pf.plate = el.value;
        var p = PR().plate(el.value), v = fleet.filter(function (x) { return !x.archived && PR().plate(x.plate) === p; })[0];
        if (v && v.id !== pf.vehicleId) { pickVehicle(v); re(); var km = document.getElementById('p_km'); if (km) km.focus(); }
        else if (!v && pf.vehicleId) { pf.vehicleId = ''; pf.upd = null; var c = document.getElementById('pcar'); if (c) c.innerHTML = ''; }
        return;
      }
      if (f === 'at' || f === 'note') pf[f] = el.value;
    });
    form.addEventListener('change', function (e) {
      var el = e.target, f = el.getAttribute('data-f'), u = el.getAttribute('data-u');
      if (f === 'who') { pf.who = el.value; return; }
      if (f === 'driverId') { pf.driverId = el.value; pf.driverTouched = true; pf.makeAssigned = false; re(); return; }
      if (f === 'mileage') { re(); return; }
      if (f === 'plate') { if (pf.plate && !pf.vehicleId) re(); return; }
      if (el.id === 'p_upd') { pf.upd.on = el.checked; re(); return; }
      if (el.id === 'p_assign') { pf.makeAssigned = el.checked; return; }
      if (u && pf.upd) { pf.upd[u] = el.type === 'checkbox' ? el.checked : el.value; if (u === 'noDeparture') re(); }
    });
    var dn = document.getElementById('pdone'), dr = document.getElementById('pdraft'), sv = document.getElementById('psave');
    if (dn) dn.addEventListener('click', function () { saveProto('done'); });
    if (dr) dr.addEventListener('click', function () { saveProto('draft'); });
    if (sv) sv.addEventListener('click', function () { saveProto('edit'); });
  }
  function up(el, attr) { while (el && el.getAttribute && !el.getAttribute(attr)) el = el.parentNode; return el && el.getAttribute ? el : null; }
  function pickVehicle(v) {
    pf.vehicleId = v.id; pf.plate = v.plate; pf.upd = null; pf.makeAssigned = false;
    if (!pf.driverTouched) pf.driverId = PR().defaultDriver(pf.type, v);
  }
  function pfData() {
    var d = drById(pf.driverId), v = pfVehicle(), items = {};
    PR().items(pf.type).forEach(function (it) {
      var x = pf.items[it.k];
      if (x && (x.s || (x.note || '').trim())) items[it.k] = { s: x.s || '', note: multi(x.note || '') };
    });
    var p = { type: pf.type, who: pf.who, at: pf.at, date: PR().dateOf(pf.at), month: PR().monthOf(pf.at), vehicleId: pf.vehicleId, plate: v ? v.plate : one(pf.plate),
      driverId: pf.driverId, driverName: d ? d.name : '', mileage: PR().km(pf.mileage), items: items, note: multi(pf.note) };
    var s = PR().summary(p); p.problems = s.problem; p.open = s.open;
    return p;
  }
  function saveProto(mode) {
    var fb = window.TSL_FB, fs = fb.fs, msg = document.getElementById('pmsg'), v = pfVehicle();
    function bad(k) { msg.textContent = t(k); }
    if (!pf.type) return bad('p_req_type');
    if (!v) return bad('p_req_car');
    if (mode !== 'draft') {
      if (!pf.who) return bad('as_req_who');
      if (!PR().isAt(pf.at)) return bad('p_req_at');
      if (!drById(pf.driverId)) return bad('as_req_driver');
      if (PR().km(pf.mileage) == null) return bad('p_req_km');
    }
    if (pf.mileage && PR().km(pf.mileage) == null) return bad('p_req_km');
    if (mode === 'draft' && !PR().isAt(pf.at)) return bad('p_req_at');
    var upd = mode === 'done' && pf.upd && pf.upd.on;
    if (upd && pf.type === 'odbior') pf.items.o_status = { s: 'done', note: (pf.items.o_status || {}).note || '' };
    var p = pfData(), ts = fs.serverTimestamp(), b = fs.writeBatch(fb.db);
    if (mode === 'done') {
      var open = PR().unchecked(p).map(function (k) { return '• ' + t(k); });
      if (open.length && !window.confirm(t('p_open_confirm') + '\n' + open.join('\n'))) return;
      if (pf.makeAssigned && pf.driverId !== v.driverId && !AS().canClose(v.assignFrom, p.date)) { msg.textContent = t('as_req_after').replace('{date}', fmtDate(v.assignFrom)); return; }
    }
    var ref = pf.id ? fs.doc(fb.db, 'protocols', pf.id) : fs.doc(fs.collection(fb.db, 'protocols')), id = ref.id;
    if (mode === 'edit') {
      p.edited = true; p.editedAt = ts; p.editedBy = user.email; p.updatedAt = ts;
      b.update(ref, p);
    } else {
      p.status = mode; p.updatedAt = ts; p.updatedBy = user.email;
      if (!pf.id) { p.createdAt = ts; p.createdBy = user.email; }
      if (mode === 'done') {
        p.finishedAt = ts;
        var vu = { lastProto: { id: id, type: p.type, at: p.at }, updatedAt: ts, updatedBy: user.email }, ch = {};
        if (p.type === 'wydanie') {
          vu.trip = { protoId: id, at: p.at, driverId: p.driverId, driverName: p.driverName, mileage: p.mileage };
        } else {
          var tr = PR().trip(v.trip, p.at, p.mileage);
          if (v.trip && v.trip.protoId) {
            p.tripFrom = v.trip.protoId; p.tripFromAt = v.trip.at || '';
            if (tr) { p.tripDays = tr.days; p.tripKm = tr.km; }
            b.update(fs.doc(fb.db, 'protocols', v.trip.protoId), { odbiorId: id, odbiorAt: p.at });
          }
          vu.trip = fs.deleteField();
        }
        if (upd) {
          var u = pf.upd, dep = u.noDeparture ? '' : (DR().isDate(u.plannedDeparture) ? u.plannedDeparture : '');
          var loc = one(u.location);
          p.carUpdate = { mileage: p.mileage, location: loc, workStatus: u.workStatus, plannedDeparture: dep, noDeparture: !!u.noDeparture };
          if (p.mileage !== v.mileage) { ch.mileage = [v.mileage == null ? '' : v.mileage, p.mileage]; vu.mileage = p.mileage; vu.mileageAt = p.date; }
          if (loc !== (v.location || '')) { ch.location = [v.location || '', loc]; vu.location = loc; }
          if (u.workStatus !== (v.workStatus || '')) { ch.workStatus = [v.workStatus || '', u.workStatus]; vu.workStatus = u.workStatus; }
          if (dep !== (v.plannedDeparture || '')) { ch.plannedDeparture = [v.plannedDeparture || '', dep]; vu.plannedDeparture = dep; }
          if (!!u.noDeparture !== !!v.noDeparture) { ch.noDeparture = [!!v.noDeparture, !!u.noDeparture]; vu.noDeparture = !!u.noDeparture; }
        }
        b.update(fs.doc(fb.db, 'vehicles', v.id), vu);
        if (Object.keys(ch).length) b.set(histRef(fb, v.id), { at: ts, by: user.email, plate: v.plate, proto: id, changes: ch });
        if (pf.makeAssigned && p.driverId !== v.driverId) protoAssign(b, fb, v, drById(p.driverId), p.date, p.who);
      }
      if (pf.id) b.update(ref, p); else b.set(ref, p);
    }
    if (pf.who) saveWho(pf.who);
    if (mode === 'edit') { var loc = Object.assign({}, prCache[id], p, { editedAt: { toDate: function () { return new Date(); } } }); loc.id = id; prCache[id] = loc; }
    pFlashNext = mode === 'draft' ? 'p_saved_draft' : mode === 'edit' ? 'p_saved_edit' : 'p_saved_done';
    pf = null;
    b.commit().catch(function () { pFlash = 'e_err'; render(); });
    var to = mode === 'edit' ? '#/protocols/' + id : '#/protocols';
    if (location.hash === to) { pFlash = pFlashNext; pFlashNext = ''; render(); } else location.hash = to;
  }
  // Смена закреплённого водителя из протокола - то же, что «Сменить водителя» в карточке авто.
  function protoAssign(b, fb, v, nd, date, who) {
    var fs = fb.fs, ts = fs.serverTimestamp();
    if (!nd) return;
    if (v.driverId) {
      if (v.assignId) closeA(b, fb, v.assignId, date, who);
      if (drById(v.driverId)) b.update(fs.doc(fb.db, 'drivers', v.driverId), unlinkDriver(fs));
    }
    var ov = nd.vehicleId && nd.vehicleId !== v.id ? vById(nd.vehicleId) : null;
    if (nd.assignId && ov) closeA(b, fb, nd.assignId, date, who);
    if (ov) { b.update(fs.doc(fb.db, 'vehicles', ov.id), unlinkVehicle(fs)); b.set(histRef(fb, ov.id), { at: ts, by: user.email, plate: ov.plate, changes: { driverName: [ov.driverName || '', ''] } }); }
    var ref = asRef(fb);
    b.set(ref, { vehicleId: v.id, plate: v.plate, driverId: nd.id, driverName: nd.name, from: date, fromUnknown: false, to: '', source: 'protocol', who: who, by: user.email, createdAt: ts });
    b.update(fs.doc(fb.db, 'vehicles', v.id), { driverId: nd.id, driverName: nd.name, assignId: ref.id, assignFrom: date });
    b.update(fs.doc(fb.db, 'drivers', nd.id), { vehicleId: v.id, plate: v.plate, assignId: ref.id, assignFrom: date });
    b.set(histRef(fb, v.id), { at: ts, by: user.email, plate: v.plate, changes: { driverName: [v.driverName || '', nd.name] } });
  }

  // Просмотр завершённого протокола.
  function protoRead(p) {
    var d = drById(p.driverId), s = PR().summary(p);
    function kv(label, html) { return '<div class="kv"><dt>' + label + '</dt><dd>' + (html || '<span class="mut">—</span>') + '</dd></div>'; }
    var rows = PR().items(p.type).map(function (it) {
      var x = (p.items || {})[it.k] || {}, st = x.s || '';
      var icon = st === 'done' ? 'check' : st === 'na' ? 'minus' : st === 'problem' ? 'alert' : 'clock';
      return '<li class="pli s-' + (st || 'open') + '">' + svg(icon) + '<div><span>' + esc(t(it.k)) + '</span><small class="mut"> · ' + t(st ? 'p_s_' + st : 'p_s_open') + '</small>' + (x.note ? '<div class="pln">' + esc(x.note) + '</div>' : '') + '</div></li>';
    }).join('');
    var trip = p.type === 'odbior' && p.tripFrom ? kv(t('p_trip'), esc([p.tripDays != null ? p.tripDays + ' ' + plural(p.tripDays, t('days')) : '', p.tripKm != null ? '+' + kmText(p.tripKm) : ''].filter(Boolean).join(' · ')) +
      ' <a href="#/protocols/' + esc(p.tripFrom) + '">' + t('p_trip_link') + '</a>') : '';
    var pair = p.type === 'wydanie' && p.odbiorId ? kv(t('p_odbior'), '<a href="#/protocols/' + esc(p.odbiorId) + '">' + esc(fmtAt(p.odbiorAt)) + '</a>') : '';
    var cu = p.carUpdate ? kv(t('p_car_updated'), esc([p.carUpdate.mileage != null ? kmText(p.carUpdate.mileage) : '', p.carUpdate.location || '', t(p.carUpdate.workStatus ? 'ws_' + p.carUpdate.workStatus : 'ws_none'),
      p.carUpdate.noDeparture ? t('dep_none') : p.carUpdate.plannedDeparture ? fmtDate(p.carUpdate.plannedDeparture) : ''].filter(Boolean).join(' · '))) : '';
    return '<div class="page"><p><a class="back" href="#/protocols">' + t('s_protocols') + '</a></p>' + (pFlash ? '<p class="msg ok" role="status">' + t(pFlash) + '</p>' : '') +
      '<div class="phead"><h1>' + typeChip(p.type) + ' <b class="plate">' + esc(p.plate) + '</b></h1><div class="pact"><button type="button" class="btn small ghost" id="pedit">' + t('p_edit') + '</button></div></div>' +
      (p.edited ? '<p class="mut">' + esc(t('p_edited').replace('{date}', p.editedAt && p.editedAt.toDate ? fmtAt(PR().atOf(p.editedAt.toDate())) : '')) + '</p>' : '') +
      '<dl class="kvs">' + kv(t('p_at'), esc(fmtAt(p.at))) + kv(t('p_plate'), '<a href="#/fleet/' + esc(p.vehicleId) + '"><b class="plate">' + esc(p.plate) + '</b></a>') +
      kv(t('as_driver'), p.driverId ? '<a href="#/drivers/' + esc(p.driverId) + '">' + esc(d ? d.name : p.driverName) + '</a>' : '') + kv(t('p_km'), esc(kmText(p.mileage))) +
      kv(t('as_who'), esc(p.who || '')) + trip + pair + cu + kv(t('p_note'), esc(p.note || '')) + '</dl>' +
      '<h2>' + t('p_check') + ' · ' + (s.done + s.na) + '/' + s.total + (s.problem ? ' · ' + s.problem + ' ' + plural(s.problem, t('p_problems_n')) : '') + '</h2><ul class="plist">' + rows + '</ul></div>';
  }
  function protoView(id) {
    if (id === 'new') { if (!pf || pf.id) pf = newPf(); return protoForm(); }
    var p = prCache[id];
    if (!p) { loadProto(id); return '<div class="page"><p><a class="back" href="#/protocols">' + t('s_protocols') + '</a></p><div class="splash"><p>' + t('loading') + '</p></div></div>'; }
    if (p.missing) return '<div class="page"><p><a class="back" href="#/protocols">' + t('s_protocols') + '</a></p><p class="msg">' + t('p_missing') + '</p></div>';
    if (p.status === 'draft' && (!pf || pf.id !== id)) pf = pfFrom(p);
    if (pf && pf.id === id) return protoForm();
    return protoRead(p);
  }
  function loadProto(id) {
    var fb = window.TSL_FB;
    fb.fs.getDoc(fb.fs.doc(fb.db, 'protocols', id)).then(function (s) {
      var exists = typeof s.exists === 'function' ? s.exists() : s.exists;
      var p = exists ? s.data() : { missing: true }; p.id = id; prCache[id] = p;
      if (route() === 'protocols/' + id) render();
    }, function () { prCache[id] = { id: id, missing: true }; if (route() === 'protocols/' + id) render(); });
  }
  function bindProto(id) {
    if (pf && (id === 'new' || pf.id === id)) return bindProtoForm();
    var e = document.getElementById('pedit');
    if (e) e.addEventListener('click', function () { pf = pfFrom(prCache[id]); render(); });
  }

  // Архив: протоколы за выбранный месяц, поиск и фильтры; «кто был на авто в дату».
  function archiveView() {
    var now = PR().monthOf(PR().atOf(new Date()));
    if (!pa.month) pa.month = now;
    var ms = PR().months(PR_FIRST < now ? PR_FIRST : now, now);
    if (ms.indexOf(pa.month) < 0) ms.push(pa.month);
    var mopts = ms.map(function (m) { var p = m.split('-'); return opt(m, new Intl.DateTimeFormat(lang, { month: 'long', year: 'numeric' }).format(new Date(+p[0], +p[1] - 1, 1)), pa.month); }).join('');
    var plates = fleet.filter(function (x) { return !x.archived; }).map(function (x) { return '<option value="' + esc(x.plate) + '"></option>'; }).join('');
    return '<div class="page"><p><a class="back" href="#/protocols">' + t('s_protocols') + '</a></p><h1>' + t('p_archive') + '</h1>' +
      '<div class="parch"><div class="field"><label for="pa_m">' + t('p_month') + '</label><select id="pa_m">' + mopts + '</select></div>' +
      '<div class="field"><label for="pa_q">' + t('p_search') + '</label><input id="pa_q" type="search" value="' + esc(pa.q) + '"></div>' +
      '<div class="field"><label for="pa_t">' + t('p_type') + '</label><select id="pa_t">' + [['', t('p_all')], ['wydanie', t('p_wydanie')], ['odbior', t('p_odbior')]].map(function (o) { return opt(o[0], o[1], pa.type); }).join('') + '</select></div>' +
      '<label class="chk"><input type="checkbox" id="pa_p"' + (pa.prob ? ' checked' : '') + '>' + t('p_only_prob') + '</label></div>' +
      '<p class="count" id="pa_c"></p><div class="rows" id="pa_l"></div>' +
      '<section class="esec pwho"><h2>' + t('p_who_title') + '</h2><div class="field"><label for="pw_p">' + t('p_plate') + '</label><input id="pw_p" type="text" list="pw_pl" autocomplete="off" value="' + esc(pa.wPlate) + '"><datalist id="pw_pl">' + plates + '</datalist></div>' +
      '<div class="field"><label for="pw_d">' + t('as_date') + '</label><input id="pw_d" type="date" value="' + esc(pa.wDate) + '"></div><div class="ebtns wide"><button type="button" class="btn small" id="pw_go">' + t('p_who_go') + '</button></div><div class="wide" id="pw_out">' + pa.wOut + '</div></section>' + backupBlock() + '</div>';
  }
  function paintArchive() {
    var l = document.getElementById('pa_l'), c = document.getElementById('pa_c');
    if (!l) return;
    if (pa.state === '') { l.innerHTML = ''; c.textContent = t('loading'); return; }
    if (pa.state === 'error') { l.innerHTML = ''; c.textContent = t('e_err'); return; }
    var list = PR().filter(pa.list, pa);
    c.textContent = t('p_found').replace('{n}', list.length).replace('{m}', pa.list.length);
    l.innerHTML = list.map(protoRow).join('') || '<p class="lead">' + t('p_none_month') + '</p>';
  }
  function loadArchive() {
    var fb = window.TSL_FB, fs = fb.fs, m = pa.month;
    pa.state = ''; paintArchive();
    fs.getDocs(fs.query(fs.collection(fb.db, 'protocols'), fs.where('month', '==', m))).then(function (snap) {
      if (pa.month !== m) return;
      pa.list = snap.docs.map(function (x) { var p = x.data(); p.id = x.id; prCache[p.id] = p; return p; });
      pa.state = 'ok'; paintArchive();
    }, function () { pa.state = 'error'; paintArchive(); });
  }
  function bindArchive() {
    var m = document.getElementById('pa_m');
    m.addEventListener('change', function () { pa.month = m.value; loadArchive(); });
    document.getElementById('pa_q').addEventListener('input', function (e) { pa.q = e.target.value; paintArchive(); });
    document.getElementById('pa_t').addEventListener('change', function (e) { pa.type = e.target.value; paintArchive(); });
    document.getElementById('pa_p').addEventListener('change', function (e) { pa.prob = e.target.checked; paintArchive(); });
    document.getElementById('pw_go').addEventListener('click', whoWasOn);
    bindBackup();
    loadArchive();
  }
  function whoWasOn() {
    var fb = window.TSL_FB, fs = fb.fs, out = document.getElementById('pw_out');
    pa.wPlate = document.getElementById('pw_p').value; pa.wDate = document.getElementById('pw_d').value;
    var p = PR().plate(pa.wPlate), v = fleet.filter(function (x) { return PR().plate(x.plate) === p; })[0];
    function say(h) { pa.wOut = h; out.innerHTML = h; }
    if (!v) return say('<p class="msg">' + t('p_no_car') + '</p>');
    if (!DR().isDate(pa.wDate)) return say('<p class="msg">' + t('as_req_date') + '</p>');
    out.textContent = t('loading');
    fs.getDocs(fs.query(fs.collection(fb.db, 'assignments'), fs.where('vehicleId', '==', v.id))).then(function (snap) {
      var hits = PR().whoOn(snap.docs.map(function (x) { var a = x.data(); a.id = x.id; return a; }), pa.wDate);
      if (!hits.length) return say('<p>' + esc(t('p_who_none').replace('{plate}', v.plate).replace('{date}', fmtDate(pa.wDate))) + '</p>');
      say(hits.map(function (a) {
        var d = drById(a.driverId);
        return '<p>' + esc(t('p_who_hit').replace('{plate}', v.plate).replace('{date}', fmtDate(pa.wDate))) + ' <a href="#/drivers/' + esc(a.driverId) + '"><b>' + esc(d ? d.name : a.driverName) + '</b></a> <small class="mut">(' +
          esc((a.fromUnknown ? t('as_start') : fmtDate(a.from)) + ' → ' + (a.to ? fmtDate(a.to) : t('as_now'))) + ')</small></p>';
      }).join(''));
    }, function () { say('<p class="msg">' + t('e_err') + '</p>'); });
  }

  // Протоколы в карточке авто и водителя (грузятся при открытии блока).
  function protoBlock() { return '<details class="hist" id="phist"><summary>' + t('s_protocols') + '</summary><div id="phistbox" class="hbox"></div></details>'; }
  function bindProtoBlock(field, id) {
    var hd = document.getElementById('phist');
    if (!hd) return;
    hd.addEventListener('toggle', function () {
      if (!hd.open) return;
      var fb = window.TSL_FB, fs = fb.fs, box = document.getElementById('phistbox');
      box.textContent = t('loading');
      fs.getDocs(fs.query(fs.collection(fb.db, 'protocols'), fs.where(field, '==', id))).then(function (snap) {
        var el = document.getElementById('phistbox');
        if (!el) return;
        var list = PR().filter(snap.docs.map(function (x) { var p = x.data(); p.id = x.id; prCache[p.id] = p; return p; }), {});
        el.innerHTML = list.length ? '<div class="rows">' + list.slice(0, 20).map(protoRow).join('') + '</div>' + (list.length > 20 ? '<p><a href="#/protocols/archive">' + t('p_archive_all') + '</a></p>' : '') : esc(t('p_none'));
      }, function () { var el = document.getElementById('phistbox'); if (el) el.textContent = t('e_err'); });
    });
  }

  // Копия всех протоколов одним файлом (бесплатные резервные копии Firebase недоступны). Кнопка - внизу архива.
  function backupBlock() { return '<section class="bkp"><div><b>' + t('bk_title') + '</b><p class="mut">' + t('bk_desc') + '</p></div><button type="button" class="btn small ghost" id="bkgo">' + t('bk_go') + '</button><p id="bkmsg" class="msg" role="status"></p></section>'; }
  function bindBackup() {
    var b = document.getElementById('bkgo');
    if (b) b.addEventListener('click', doBackup);
  }
  function plain(x) {
    if (x && typeof x.toDate === 'function') return x.toDate().toISOString();
    if (Array.isArray(x)) return x.map(plain);
    if (x && typeof x === 'object') { var o = {}; Object.keys(x).forEach(function (k) { o[k] = plain(x[k]); }); return o; }
    return x;
  }
  function doBackup() {
    var fb = window.TSL_FB, fs = fb.fs, btn = document.getElementById('bkgo'), msg = document.getElementById('bkmsg');
    btn.disabled = true; msg.className = 'msg ok'; msg.textContent = t('bk_busy');
    fs.getDocs(fs.collection(fb.db, 'protocols')).then(function (snap) {
      var list = snap.docs.map(function (x) { var d = plain(x.data()); d.id = x.id; return d; }).sort(function (a, b) { return a.at < b.at ? 1 : a.at > b.at ? -1 : 0; });
      var out = { app: C.name, kind: 'protocols', at: new Date().toISOString(), by: user.email, count: list.length, protocols: list };
      var blob = new Blob([JSON.stringify(out, null, 1)], { type: 'application/json' }), a = document.createElement('a');
      a.href = URL.createObjectURL(blob); a.download = 'protokoly-' + today() + '.json';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 5000);
      btn.disabled = false; msg.textContent = t('bk_done').replace('{n}', list.length);
    }, function () { btn.disabled = false; msg.className = 'msg'; msg.textContent = t('e_err'); });
  }

  function render() {
    var r = route();
    document.documentElement.lang = lang;
    document.title = C.name + ' — ' + t('app');
    renderLang();
    renderTheme();
    paintBar();
    document.body.classList.toggle('guest', !user);
    $out.hidden = !user;
    $out.setAttribute('aria-label', t('logout'));
    $out.title = t('logout');
    $view.className = user && (r === 'fleet' || r.indexOf('fleet/') === 0 || r === 'drivers' || r.indexOf('drivers/') === 0 || r === 'services' || r.indexOf('services/') === 0 || r.indexOf('protocols') === 0) ? 'wide' : '';
    if (!user) {
      $nav.innerHTML = '';
      $view.innerHTML = user === undefined ? (failed ? failView() : splash()) : loginView();
      bindGuest();
      return;
    }
    renderNav(r === 'import-drivers' ? 'drivers' : r === 'import-services' ? 'services' : r === 'link-drivers' ? 'fleet' : r.split('/')[0]);
    $view.innerHTML = (r === 'import' ? importView() : r === 'link-drivers' ? linkView() : r === 'import-drivers' ? importDriversView() : r === 'drivers' ? driversView() : r === 'drivers/new' ? drAddView() : r.indexOf('drivers/') === 0 ? driverView(r.slice(8)) : r === 'fleet' ? fleetView() : r === 'fleet/new' ? addView() : r.indexOf('fleet/') === 0 ? vehicleView(r.slice(6)) : r === 'import-services' ? importServicesView() : r === 'services' ? servicesView() : r === 'services/new' ? svAddView() : r.indexOf('services/') === 0 ? serviceView(r.slice(9)) : r === 'protocols' ? protocolsView() : r === 'protocols/archive' ? archiveView() : r.indexOf('protocols/') === 0 ? protoView(r.slice(10)) : r ? section(r) : home()) + (dbState ? '<p class="sync">' + t('db_' + dbState) + '</p>' : '');
    if (r === '') bindHome();
    if (r === 'import') bindImport();
    if (r === 'import-drivers') bindImportDrivers();
    if (r === 'link-drivers') bindLink();
    if (r === 'drivers') bindDrivers();
    if (r === 'drivers/new') bindDrAdd();
    else if (r.indexOf('drivers/') === 0) bindDriver(r.slice(8));
    if (r === 'import-services') bindImportServices();
    if (r === 'services') bindServices();
    if (r === 'services/new') bindSForm(null);
    else if (r.indexOf('services/') === 0) bindService(r.slice(9));
    if (r === 'protocols/archive') bindArchive();
    else if (r.indexOf('protocols/') === 0) bindProto(r.slice(10));
    if (r === 'fleet') bindFleet();
    if (r === 'fleet/new') bindAdd();
    else if (r.indexOf('fleet/') === 0) { bindVehicle(r.slice(6)); bindEdit(r.slice(6)); }
  }

  $view.addEventListener('click', svCopy);
  $out.innerHTML = svg('logout');
  $out.addEventListener('click', function () { if (window.TSL_FB) window.TSL_FB.signOut(); });
  if ($fbar) $fbar.addEventListener('click', function (e) {
    var a = e.target.closest('[data-now]');
    if (a) { e.preventDefault(); openNow(a.getAttribute('data-now')); }
  });
  if ($theme) $theme.addEventListener('click', function () {
    var m = theme() === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', m);
    try { localStorage.setItem('tsl.theme', m); } catch (e) {}
    renderTheme();
  });
  // Пока тему не выбирали вручную, она следует настройке системы
  if (window.matchMedia) { var mq = window.matchMedia('(prefers-color-scheme: dark)'), onSys = function () {
    var s; try { s = localStorage.getItem('tsl.theme'); } catch (e) {}
    if (s !== 'dark' && s !== 'light') { document.documentElement.setAttribute('data-theme', mq.matches ? 'dark' : 'light'); renderTheme(); }
  }; if (mq.addEventListener) mq.addEventListener('change', onSys); else if (mq.addListener) mq.addListener(onSys); }
  $lang.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (b) setLang(b.getAttribute('data-lang'));
  });
  window.addEventListener('tsl-auth', function (e) {
    clearTimeout(timer); failed = false; user = e.detail.user;
    if (user) { startFleet(); startDrivers(); startServices(); startProtocols(); startBoard(); } else { stopFleet(); stopDrivers(); stopServices(); stopProtocols(); stopBoard(); dbState = ''; }
    render();
  });
  window.addEventListener('tsl-db', function (e) { dbState = e.detail.state; if (user) render(); });
  window.addEventListener('hashchange', function () {
    flash = flashNext; flashNext = ''; dFlash = dFlashNext; dFlashNext = ''; sFlash = sFlashNext; sFlashNext = ''; pFlash = pFlashNext; pFlashNext = '';
    if (pf && route() !== (pf.id ? 'protocols/' + pf.id : 'protocols/new')) pf = null;
    if (sEditId && route() !== 'services/' + sEditId && !(sEditId === 'new' && route() === 'services/new')) { sEditId = null; sDraft = null; }
    if (dArchId && route() !== 'drivers/' + dArchId) { dArchId = null; dArchDraft = null; }
    if (dEditId && route() !== 'drivers/' + dEditId) { dEditId = null; dDraft = null; }
    if (archId && route() !== 'fleet/' + archId) { archId = null; archDraft = null; }
    if (editId && route() !== 'fleet/' + editId) { editId = null; draft = null; }
    if (asg && route() !== 'fleet/' + asg.vid) asg = null;
    if (lk && route() !== 'link-drivers') lk = null;
    render(); window.scrollTo(0, 0); $view.focus({ preventScroll: true });
  });
  var timer = setTimeout(function () { if (user === undefined) { failed = true; render(); } }, 10000);
  render();
  if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) navigator.serviceWorker.register('sw.js');
})();
