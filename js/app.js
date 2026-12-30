(function () {
  'use strict';
  var C = window.TSL, D = window.TSL_I18N, LANGS = ['pl', 'en'];
  var SECTIONS = ['fleet', 'drivers', 'protocols', 'parts', 'services'];
  var ICONS = {
    home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>',
    fleet: '<path d="M2 6h11v10H2z"/><path d="M13 9h4l4 4v3h-8z"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
    drivers: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><path d="M16 5a3.5 3.5 0 010 6"/><path d="M18 14c2.2.6 3.5 2.5 3.5 6"/>',
    protocols: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4h6v3H9z"/><path d="M9 14l2 2 4-4"/>',
    parts: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9L7 7M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1"/>',
    services: '<path d="M12 21s7-6.2 7-11.5A7 7 0 005 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    settings: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
    logout: '<path d="M9 4H5v16h4"/><path d="M16 8l4 4-4 4"/><path d="M20 12H9"/>',
    bell: '<path d="M6 9.5a6 6 0 0112 0c0 5.5 2 7 2 7H4s2-1.5 2-7z"/><path d="M10 20a2.2 2.2 0 004 0"/>',
    alert: '<path d="M12 3l10 18H2z"/><path d="M12 10v5"/><path d="M12 18h.01"/>',
    calendar: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    check: '<path d="M5 12l5 5 9-10"/>',
    moon: '<path d="M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    back: '<path d="M19 12H5"/><path d="M11 18l-6-6 6-6"/>',
    camera: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
    crop: '<path d="M6 2v16h16"/><path d="M2 6h16v16"/>',
    trash: '<path d="M4 7h16"/><path d="M9 7V4h6v3"/><path d="M6 7l1 13h10l1-13"/>',
    doc: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/><path d="M9 12h6M9 16h6"/>',
    share: '<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.8l7.6-4.4M8.2 13.2l7.6 4.4"/>',
    download: '<path d="M12 4v11"/><path d="M7 10l5 5 5-5"/><path d="M5 20h14"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 00-1-1H5a1 1 0 00-1 1v10a1 1 0 001 1h3"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13 7l4 4"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    pin: '<path d="M12 21s7-6.2 7-11.5A7 7 0 005 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    wrench: '<path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
    filter: '<path d="M3 5h18l-7 8v6l-4-2v-4z"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13"/><path d="M3 6h.01M3 12h.01M3 18h.01"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2"/>',
    store: '<path d="M4 9l1.5-5h13L20 9"/><path d="M4 9h16v2a3 3 0 01-5.3 2 3 3 0 01-5.4 0A3 3 0 014 11z"/><path d="M5 13v7h14v-7"/>',
    ext: '<path d="M14 4h6v6"/><path d="M20 4l-9 9"/><path d="M18 14v6H4V6h6"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>'
  };
  var $nav = document.getElementById('nav'), $view = document.getElementById('view'), $lang = document.getElementById('lang'), $out = document.getElementById('out'), $theme = document.getElementById('theme'), $fbar = document.getElementById('fbar'), $bell = document.getElementById('bell'), $bbox = document.getElementById('bellbox');
  var lang = getLang();
  var user;            // undefined = ещё проверяем вход, null = не вошли, объект = вошли
  var dbState = '', failed = false, draftEmail = '';
  var fleet = [], fleetState = '', unsub = null, photoCache = {};   // fleetState: '' = грузим, 'ok', 'error'

  function getLang() {
    try { var s = localStorage.getItem('tsl.lang'); if (LANGS.indexOf(s) > -1) return s; } catch (e) {}
    var n = (navigator.language || '').slice(0, 2);
    return LANGS.indexOf(n) > -1 ? n : 'pl';
  }
  /* ---- роль аккаунта ---- */
  // Защищают данные правила базы (firestore.rules); здесь только прячем то, что этой роли всё равно запрещено.
  // Пока роль не пришла, берём последнюю известную этому устройству, иначе - «только просмотр».
  var ROLES = ['view', 'notes', 'editor', 'admin'], role = 'view';
  function isAdmin() { return role === 'admin'; }
  function canEdit() { return role === 'admin' || role === 'editor'; }
  function rw(html) { return canEdit() ? html : ''; }
  function mailKey(m) { return String(m || '').trim().toLowerCase(); }
  function savedRole() {
    try { var s = String(localStorage.getItem('tsl.role') || '').split('|'); if (user && s[0] === mailKey(user.email) && ROLES.indexOf(s[1]) > -1) return s[1]; } catch (e) {}
    return 'view';
  }
  function setRole(x) {
    var n = ROLES.indexOf(x) > -1 ? x : 'view';
    try { localStorage.setItem('tsl.role', mailKey(user.email) + '|' + n); } catch (e) {}
    if (n === role) return;
    role = n; render();
  }
  var EDIT_ROUTES = /^(settings|import.*|link-drivers|(fleet|drivers|services|parts|protocols)\/new|parts\/h\/.+)$/;
  function noAccessView() { return '<div class="page">' + backLink('') + '<p class="msg">' + t('ro_page') + '</p></div>'; }

  function setLang(l) {
    lang = l;
    try { localStorage.setItem('tsl.lang', l); } catch (e) {}
    render();
  }
  function t(k) { return D[lang][k]; }
  function impText(s) { return (window.TSL_IMPTEXT || []).reduce(function (r, x) { return r.split(x[0]).join(x[1]); }, String(s)); }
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
    if (p[0] === 'parts' && (p[1] === 'new' || /^p\d+$/.test(p[1] || ''))) return 'parts/' + p[1];
    if (p[0] === 'parts' && p[1] === 'h' && /^[a-z0-9-]+$/.test(p[2] || '')) return 'parts/h/' + p[2];
    if (p[0] === 'protocols' && /^[A-Za-z0-9]{12,40}$/.test(p[1] || '') && p[2] === 'zl') return 'protocols/' + p[1] + '/zl';
    if (p[0] === 'protocols' && (p[1] === 'new' || p[1] === 'archive' || /^[A-Za-z0-9]{12,40}$/.test(p[1] || ''))) return 'protocols/' + p[1];
    return h === 'import' || h === 'import-drivers' || h === 'import-services' || h === 'import-parts' || h === 'link-drivers' || h === 'settings' || SECTIONS.indexOf(h) > -1 ? h : '';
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
    }).join('') + rw('<a class="navset" href="#/settings"' + (r === 'settings' ? ' aria-current="page"' : '') + '>' + svg('settings') + '<span>' + t('st_title') + '</span></a>') + ourInfo();
  }
  // Контакты фирмы лежат в базе (meta/company), а не в коде: код открыт всем, а базу видно только после входа.
  var ours = [], oursState = '', unsubO = null, oursDraft = null, oursMsg = '', oursOk = false;
  function startOurs() {
    var fb = window.TSL_FB;
    if (unsubO || !fb || !fb.fs) return;
    unsubO = fb.fs.onSnapshot(fb.fs.doc(fb.db, 'meta', 'company'), function (d) {
      var x = d.exists() ? d.data() : null;
      ours = x && Array.isArray(x.info) ? x.info.map(String) : []; oursState = 'ok';
      if (!user) return;
      renderNav(navId(route()));
      if (zl && route() === 'protocols/' + zl.id + '/zl') zlSoon();
      if (route() === 'settings' && oursDraft === null) render();
    }, function () {});
  }
  function stopOurs() { if (unsubO) unsubO(); unsubO = null; ours = []; oursState = ''; oursDraft = null; oursMsg = ''; }
  function navId(r) { return r === 'import-drivers' ? 'drivers' : r === 'import-services' ? 'services' : r === 'import-parts' ? 'parts' : r === 'link-drivers' ? 'fleet' : r.split('/')[0]; }
  function oursLines(s) { return String(s || '').split('\n').map(one).filter(Boolean); }
  function oursHtml() {
    return '<section class="stsec"><h2>' + t('ours') + '</h2><p class="mut">' + t('ou_desc') + '</p><div class="field"><label for="ou_t">' + t('ou_label') + '</label><textarea id="ou_t" rows="5"' + (oursState === 'ok' ? '' : ' disabled') + '>' + esc(oursDraft === null ? ours.join('\n') : oursDraft) + '</textarea></div>' +
      '<p><button type="button" class="btn small" id="ou_go"' + (oursState === 'ok' ? '' : ' disabled') + '>' + t('e_save') + '</button></p><p class="msg' + (oursOk ? ' ok' : '') + '" role="status">' + (oursMsg ? t(oursMsg) : '') + '</p></section>';
  }
  function saveOurs() {
    var fb = window.TSL_FB, fs = fb.fs, b = fs.writeBatch(fb.db), list = oursLines(oursDraft === null ? ours.join('\n') : oursDraft);
    if (list.length > 8 || list.some(function (x) { return x.length > 60; })) { oursOk = false; oursMsg = 'ou_max'; render(); return; }
    b.set(fs.doc(fb.db, 'meta', 'company'), { info: list, updatedAt: fs.serverTimestamp(), updatedBy: user.email });
    ours = list; oursDraft = null; oursOk = true; oursMsg = 'e_saved';
    b.commit().catch(function () { oursOk = false; oursMsg = 'e_err'; stShow(); });
    render();
  }
  // Блок «Наши данные» внизу боковой панели (на телефоне скрыт: там вместо панели нижнее меню). Короткие строки сверху.
  function ourInfo() {
    var rows = ours.slice().sort(function (a, b) { return a.length - b.length; });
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
      '<div class="grid">' + SECTIONS.map(tile).join('') + '</div>' + boardHtml() + rw('<p class="setm"><a class="link" href="#/settings">' + t('st_title') + '</a></p>');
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
  function canAdd(list) { return canEdit() || (role === 'notes' && list === 'notes'); }
  function canDel(x) { return canEdit() || (role === 'notes' && x.list === 'notes' && x.by === user.email); }
  function boardItems(list) {
    return board.filter(function (x) { return x.list === list; }).sort(function (a, b) { return (a.ts || 0) - (b.ts || 0); });
  }
  function boardList(list) {
    var items = boardItems(list);
    if (!items.length) return '<li class="bempty">' + (boardState === 'error' ? t('e_err') : boardState ? t(list === 'tasks' ? 'b_empty_t' : 'b_empty_n') : t('loading')) + '</li>';
    return items.map(function (x) {
      var chk = list === 'tasks' ? '<button type="button" class="bchk" data-bchk="' + esc(x.id) + '" aria-pressed="' + !!x.done + '" aria-label="' + esc(t(x.done ? 'b_undone' : 'b_done')) + '" title="' + esc(t(x.done ? 'b_undone' : 'b_done')) + '"' + (canEdit() ? '' : ' disabled') + '>' + (x.done ? svg('check') : '') + '</button>' : '<span class="bdot" aria-hidden="true"></span>';
      return '<li class="bi' + (x.done ? ' done' : '') + '">' + chk + '<span class="btx">' + esc(x.text || '') + '</span>' +
        (canDel(x) ? '<button type="button" class="bdel" data-bdel="' + esc(x.id) + '" aria-label="' + esc(t('b_del')) + '" title="' + esc(t('b_del')) + '">' + svg('close') + '</button>' : '') + '</li>';
    }).join('');
  }
  function sheet(list) {
    var title = t(list === 'tasks' ? 'b_tasks' : 'b_notes');
    return '<section class="sheet s-' + list + '" aria-label="' + esc(title) + '"><span class="clip" aria-hidden="true"></span><h2>' + title + '</h2>' +
      '<ul class="blist" id="bl_' + list + '">' + boardList(list) + '</ul>' +
      (!canAdd(list) ? '' : '<form class="badd" data-list="' + list + '" novalidate><input type="text" id="bin_' + list + '" maxlength="300" autocomplete="off" aria-label="' + esc(t(list === 'tasks' ? 'b_add_task' : 'b_add_note')) + '" placeholder="' + esc(t(list === 'tasks' ? 'b_add_task' : 'b_add_note')) + '" value="' + esc(bDraft[list]) + '">' +
      '<button type="submit" class="badd-btn" aria-label="' + esc(t('b_add')) + '" title="' + esc(t('b_add')) + '">' + svg('plus') + '</button></form>') + '</section>';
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
      if (c && canEdit()) {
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

  /* ---- колокольчик: сроки техосмотра и огнетушителей ---- */
  // Прочитанное помнит устройство (у каждого своё): точка и обводка гаснут, когда список открыли, и загораются снова,
  // когда появился новый срок или старый перешёл на следующую ступень (62 дня -> 31 день -> просрочено).
  var bellOpen = false, bellNew = [];
  function seenKey() { return 'tsl.seen|' + mailKey(user.email); }
  function seenList() { try { var a = JSON.parse(localStorage.getItem(seenKey()) || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
  function noteRow(x) {
    var v = x.v, isNew = bellNew.indexOf(x.key) > -1;
    return '<a class="nrow ' + x.level + (isNew ? ' new' : '') + '" href="#/fleet/' + esc(v.id) + '">' + svg(x.level === 'yellow' ? 'clock' : 'alert') +
      '<span class="nb"><span class="n1"><b class="plate">' + esc(v.plate) + '</b> ' + esc(t('n_' + x.kind)) + (isNew ? ' <i>' + t('n_badge') + '</i>' : '') + '</span>' +
      '<span class="n2">' + esc(fmtDate(x.date)) + ' · <b>' + esc(dueText(x.days)) + '</b></span>' +
      (v.driverName || depInfo(v) ? '<span class="n3">' + esc(v.driverName || '') + depChip(v) + '</span>' : '') + '</span></a>';
  }
  function paintBell() {
    if (!$bell) return;
    var on = !!user && fleetState === 'ok', N = window.TSL_NOTES;
    $bell.hidden = !on;
    if (!on) { bellOpen = false; $bbox.hidden = true; $bbox.innerHTML = ''; return; }
    var items = N.list(fleet), fresh = N.fresh(items, seenList()), w = bellOpen ? '' : N.worst(fresh), label = t('n_title') + (w ? ', ' + t('n_new').replace('{n}', fresh.length) : '');
    $bell.className = 'out bell' + (w ? ' hot ' + w : '');
    $bell.innerHTML = svg('bell') + (w ? '<span class="belldot">' + (w === 'bad' ? '!' : '') + '</span>' : '');
    $bell.setAttribute('aria-label', label); $bell.title = label;
    $bell.setAttribute('aria-expanded', String(bellOpen));
    $bbox.hidden = !bellOpen;
    if (!bellOpen) { $bbox.innerHTML = ''; return; }
    $bbox.setAttribute('aria-label', t('n_title'));
    $bbox.innerHTML = '<h2>' + t('n_title') + '</h2>' + (items.length ? ['overdue', 'red', 'yellow'].map(function (L) {
      var g = items.filter(function (x) { return x.level === L; });
      return g.length ? '<h3 class="' + L + '">' + t('n_' + L) + ' (' + g.length + ')</h3>' + g.map(noteRow).join('') : '';
    }).join('') : '<p class="mut">' + t('n_none') + '</p>');
  }
  function openBell() {
    var items = window.TSL_NOTES.list(fleet);
    bellNew = window.TSL_NOTES.fresh(items, seenList()).map(function (x) { return x.key; });
    bellOpen = true;
    try { localStorage.setItem(seenKey(), JSON.stringify(items.map(function (x) { return x.key; }))); } catch (e) {}
    paintBell();
  }
  function closeBell() { if (bellOpen) { bellOpen = false; paintBell(); } }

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
    return '<div class="page">' + backLink('') + '<h1><span class="ico">' + svg(id) + '</span>' + t('s_' + id) + '</h1><p class="lead">' + t('d_' + id) + '</p>' +
      '<div class="soon">' + t('soon') + '</div></div>';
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
    paintBar(); paintBell();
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
  function inspChip(v) { return dueChip(v.inspectionDue, t('f_insp') + ': '); }
  // Огнетушители: в списке одна метка по ближайшей из двух дат; пока дат нет, метки нет.
  function extChip(v) { var d = window.TSL_FLEET.extDue(v); return d ? dueChip(d, t('f_ext') + ': ') : ''; }
  // Обратный отсчёт до даты: зелёный 63+, жёлтый 32-62, красный 0-31, тёмно-красный - просрочено.
  function dueText(n) { return n < 0 ? t('insp_over').replace('{n}', daysText(-n)) : n === 0 ? t('today') : t('insp_in').replace('{n}', daysText(n)); }
  function dueChip(date, label) {
    var I = window.TSL_IMPORT, L = I.level(date);
    if (L === 'none') return chip('', 'clock', label + '—');
    return chip({ green: 'ok', yellow: 'warn', red: 'bad', overdue: 'over' }[L], L === 'overdue' || L === 'red' ? 'alert' : 'clock', label + dueText(I.days(date)));
  }
  function adblueChip(v) { return v.adblue === 'ok' ? chip('ok', 'check', t('a_ok')) : v.adblue === 'missing' ? chip('warn', 'alert', t('a_missing')) : chip('', 'alert', t('a_unset')); }
  function locChip(v) { return chip('', 'pin', v.location || '—'); }
  function statusChip(v) { return v.workStatus ? chip('', 'wrench', t('ws_' + v.workStatus)) : ''; }
  // Каждый статус лежит в своей ячейке: на компьютере ячейки выстраиваются в ровные колонки, даже если какого-то статуса у машины нет.
  function slot(h) { return '<span class="slot">' + (h || '') + '</span>'; }
  function chips(v) { return '<div class="chips' + (v.archived ? ' arch' : '') + '">' + (v.archived ? slot(chip('warn', 'alert', archLabel(v))) : '') + slot(locChip(v)) + slot(statusChip(v)) + slot(adblueChip(v)) + slot(inspChip(v) + extChip(v)) + '</div>'; }
  function urgentBox(v) { return '<div class="urgent">' + svg('alert') + '<div><b>' + t('l_urgent') + '</b><p>' + esc(v.urgentNote) + '</p></div></div>'; }
  function driverText(v) { return v.driverId ? '<span class="dlink" data-go="' + esc(v.driverId) + '">' + esc(v.driverName) + '</span>' : v.driverName ? esc(v.driverName) : '<span class="mut">—</span>'; }
  // Дата выезда рядом с именем водителя: видна в списке и в карточках, не открывая авто. days - только «через N дней» (полная дата уже рядом).
  function depInfo(v) { return window.TSL_FLEET.depInfo(v, depOf(v)); }
  function depChip(v, days) {
    var x = depInfo(v);
    if (!x) return '';
    var p = x.date.split('-').map(Number), when = x.days < 0 ? t('insp_over').replace('{n}', daysText(-x.days)) : x.days === 0 ? t('today') : t('insp_in').replace('{n}', daysText(x.days));
    var txt = days ? esc(when) : esc(new Intl.DateTimeFormat(lang, { day: 'numeric', month: 'short' }).format(new Date(p[0], p[1] - 1, p[2]))) + '<span class="dw"> · ' + esc(when) + '</span>';   // .dw на узком телефоне скрыто, чтобы дата помещалась справа от имени
    return '<span class="chip dep ' + x.level + '" title="' + esc(t('l_dep')) + '"><span class="sr">' + esc(t('l_dep')) + ': </span>' + svg(x.days < 0 ? 'alert' : 'calendar') + '<span>' + txt + '</span></span>';
  }
  function row(v) {
    return '<a class="row frow' + (v.archived ? ' farch' : '') + '" href="#/fleet/' + v.id + '"><div class="r1"><b class="plate">' + esc(v.plate) + '</b><span class="mm">' + esc(v.makeModel) + '</span>' +
      (v.urgentNote ? '<span class="urg" role="img" aria-label="' + esc(t('l_urgent')) + '">' + svg('alert') + '</span>' : '') + '</div>' +
      '<div class="drv wdep"><span>' + driverText(v) + '</span>' + depChip(v) + '</div>' + chips(v) + '</a>';
  }
  function card(v) {
    return '<a class="card" href="#/fleet/' + v.id + '">' + cardPhoto(v) + '<div class="cb">' + (v.urgentNote ? urgentBox(v) : '') +
      '<div><b class="plate">' + esc(v.plate) + '</b><div class="mm">' + esc(v.makeModel) + ' · ' + esc(BODY[v.bodyType] || '') + '</div></div>' +
      '<div class="drv wdep"><span>' + driverText(v) + '</span>' + depChip(v) + '</div>' + chips(v) + '</div></a>';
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
    var head = '<div class="page flist">' + backLink('') + '<div class="phead"><h1><span class="ico">' + svg('fleet') + '</span>' + t(fl.arch ? 'f_archive' : 's_fleet') + '</h1><div class="pact">' +
      (fl.arch ? '<button type="button" class="btn small" id="farch">' + t('f_back_active') + '</button>'
        : rw('<a class="btn small" href="#/fleet/new" id="fadd">+ ' + t('a_add') + '</a>') + (arN ? '<button type="button" class="link" id="farch">' + t('f_archive') + ' (' + arN + ')</button>' : '')) + '</div></div>' + flashHtml();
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
      sel('ext', t('f_ext'), [['green', t('i_green')], ['yellow', t('i_yellow')], ['red', t('i_red')], ['overdue', t('i_overdue')], ['none', t('f_ext_none')]]) +
      sel('body', t('f_body'), body) + sel('fwd', t('f_fwd'), uniq('forwarder')) +
      sel('now', t('f_now'), [['route', t('fb_route')], ['idle', t('fb_idle')], ['none', t('fb_none')]]) +
      '<label class="fsel"><span>' + t('f_sort') + '</span><select id="fsort">' + opt('no', t('f_sort_no'), fl.sort) + opt('insp', t('f_sort_insp'), fl.sort) + opt('ext', t('f_sort_ext'), fl.sort) + opt('dep', t('f_sort_dep'), fl.sort) + '</select></label>' +
      chk('urgent', t('f_urgent')) + chk('nodriver', t('f_nodriver')) + '<button type="button" class="link" id="freset">' + t('f_reset') + '</button></div>';
    return head + linkBanner() + bar + panel + '<p class="count" id="fcount"></p><div id="fl"></div></div>';
  }
  function syncView() {
    document.querySelectorAll('[data-view]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-view') === fl.view)); });
  }
  function paintFleet() {
    var out = document.getElementById('fl');
    if (!out) return;
    var F = window.TSL_FLEET, base = shown(), list = F.sorted(base.filter(function (v) { return F.matches(v, fl); }), fl.sort, depOf), n = 0;
    Object.keys(fl.f).forEach(function (k) { if (fl.f[k]) n++; });
    document.getElementById('fbadge').textContent = n ? String(n) : '';
    document.getElementById('fcount').textContent = t('f_count').replace('{n}', list.length).replace('{m}', base.length);
    out.className = fl.view === 'cards' ? 'cards' : 'rows';
    out.innerHTML = list.length ? list.map(fl.view === 'cards' ? card : row).join('') : '<p class="lead">' + t('f_empty') + '</p>';
    watchCards();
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
    if (!v.servicePhone) return v.archived || !canEdit() ? '' : '<button type="button" class="btn small" id="sadd">' + t('s_add_phone') + '</button>';
    return phoneBlock({ phone: v.servicePhone });
  }
  function vehicleView(id) {
    var back = backLink('fleet');
    if (fleetState === '') return '<div class="page">' + back + '<div class="splash"><p>' + t('loading') + '</p></div></div>';
    var v = fleet.filter(function (x) { return x.id === id; })[0];
    if (!v) return '<div class="page">' + back + '<p class="lead">' + t('f_empty') + '</p></div>';
    function dt(iso) { var p = iso.split('-').map(Number); return new Intl.DateTimeFormat(lang, { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(p[0], p[1] - 1, p[2])); }
    function kv(label, html) { return '<div class="kv"><dt>' + label + '</dt><dd>' + (html || '<span class="mut">—</span>') + '</dd></div>'; }
    function due(x) { return x ? esc(dt(x)) + ' ' + dueChip(x, '') : ''; }
    var dd = depOf(v), dep = dd ? esc(dt(dd)) + ' ' + depChip(v, true) + depHint(v) : v.noDeparture ? esc(t('dep_none')) : '';
    return '<div class="page vehicle">' + back + flashHtml() + archBanner(v) + (v.urgentNote ? urgentBox(v) : '') +
      '<div class="vh"><div class="phcol">' + bigPhoto(v) + (editId === id ? '' : rw(photoControls(v))) + '</div><div><h1 class="plate">' + esc(v.plate) + '</h1><p class="lead">' + esc(v.makeModel) + ' · ' + esc(BODY[v.bodyType] || '') + '</p>' + chips(v) + (editId === id ? '' : rw('<p class="ebar"><button type="button" class="btn small ghost upd" id="ebtn">' + svg('edit') + t('e_update') + '</button><small class="mut">' + t('e_update_hint') + '</small></p>')) + '</div></div>' +
      (editId === id ? editForm() : '<dl class="kvs">' + kv(t('l_sphone'), servicePhoneBlock(v)) + kv(t('l_driver'), driverLink(v)) + kv(t('l_fwd'), esc(v.forwarder)) + kv(t('l_loc'), esc(v.location)) +
      kv(t('l_status'), v.workStatus ? esc(t('ws_' + v.workStatus)) : '') + kv(t('l_dep'), dep) + kv('AdBlue', v.adblue ? esc(t(v.adblue === 'ok' ? 'a_ok' : 'a_missing')) : '') +
      kv(t('l_insp'), v.inspectionDue ? esc(dt(v.inspectionDue)) : '') + kv(t('l_ext1'), due(v.ext1Due)) + kv(t('l_ext2'), due(v.ext2Due)) + kv(t('l_tacho'), v.tachoSeal ? esc(t('ts_' + v.tachoSeal)) : '') + kv(t('l_parts'), esc(v.onboardParts)) +
      kv(t('l_notes'), esc(v.notes)) + kv(t('l_no'), esc(v.internalNo)) + kv(t('p_last_km'), v.mileage != null ? esc(kmText(v.mileage) + (v.mileageAt ? ' · ' + fmtDate(v.mileageAt) : '')) : '') + '</dl>' + asgBlock(v) + asgHistBlock('v') + protoBlock() + historyBlock() + archBlock(v)) + '</div>';
  }

  /* ---- фото автомобиля: добавить, заменить, удалить ---- */
  function hasPhoto(v) { return window.TSL_PHOTO.isSafe(v.photoThumb); }
  function cardPhoto(v) {
    return '<div class="ph' + (hasPhoto(v) ? ' hasimg' : '') + '">' + (hasPhoto(v) ? photoBg(v) + '<img class="phm" data-cp="' + esc(v.id) + '" src="' + esc(cardSrc(v)) + '" alt="">' : svg('fleet')) + '</div>';
  }
  // Фото показывается целиком, ничего не обрезая; если форма снимка другая, поля закрывает его же размытая копия.
  function photoBg(v) { return '<img src="' + esc(v.photoThumb) + '" alt="" class="phbg">'; }
  // Чёткий снимок для карточек (960 px) лежит отдельно, photos/{авто}_k, и берётся только для видимых карточек:
  // сначала из памяти устройства, потом из базы. Если его ещё нет (фото до v40), редактор делает его из большого фото один раз.
  var cardPh = {}, cpQ = [], cpBusy = {}, cpN = 0, cpObs = null;
  function cardSrc(v) { var c = cardPh[v.id]; return c && c.thumb === v.photoThumb && c.url ? c.url : v.photoThumb; }
  function watchCards() {
    if (cpObs) { cpObs.disconnect(); cpObs = null; }
    cpQ = [];
    if (fl.view !== 'cards' || typeof IntersectionObserver === 'undefined') return;
    cpObs = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (!e.isIntersecting) return; cpObs.unobserve(e.target); cpQ.push(e.target.getAttribute('data-cp')); });
      nextCard();
    }, { rootMargin: '300px' });
    document.querySelectorAll('[data-cp]').forEach(function (el) {
      var v = vById(el.getAttribute('data-cp')), c = v && cardPh[v.id];
      if (v && !(c && c.thumb === v.photoThumb)) cpObs.observe(el);
    });
  }
  function nextCard() {
    while (cpN < 3 && cpQ.length) {
      var id = cpQ.shift();
      if (cpBusy[id]) continue;
      cpBusy[id] = true; cpN++;
      loadCard(id).catch(function () {}).then(function (i) { delete cpBusy[i]; cpN--; nextCard(); }.bind(null, id));
    }
  }
  function loadCard(id) {
    var v = vById(id), fb = window.TSL_FB, fs = fb.fs, P = window.TSL_PHOTO;
    if (!v || !hasPhoto(v)) return Promise.resolve();
    if (cardPh[id] && cardPh[id].thumb === v.photoThumb && cardPh[id].url) return Promise.resolve();
    var thumb = v.photoThumb, of = P.tag(thumb), ref = fs.doc(fb.db, 'photos', id + '_k');
    function url(s) { var d = s && s.exists() ? s.data() : null; return d && d.of === of && P.isSafe(d.dataUrl) ? d.dataUrl : ''; }
    function show(u) {
      cardPh[id] = { thumb: thumb, url: u };
      var el = document.querySelector('[data-cp="' + id + '"]'), now = vById(id);
      if (u && el && now && now.photoThumb === thumb) el.src = u;
    }
    return (fs.getDocFromCache ? fs.getDocFromCache(ref).then(url, function () { return ''; }) : Promise.resolve('')).then(function (u) { return u || fs.getDoc(ref).then(url); }).then(function (u) {
      if (u || !canEdit()) return show(u);
      return fs.getDoc(fs.doc(fb.db, 'photos', id)).then(function (s) {
        var full = s.exists() ? s.data().dataUrl : '';
        if (!P.isSafe(full)) return show('');
        return P.toCard(full, v.photoCrop).then(function (r) {
          var now = vById(id);
          if (!now || now.photoThumb !== thumb) return;   // пока делали, фото заменили
          var c = r.card; show(c);
          var b = fs.writeBatch(fb.db); b.set(ref, { vehicleId: id, of: of, dataUrl: c, updatedAt: fs.serverTimestamp() });
          b.commit().catch(function () {});   // не записалось - сделаем в другой раз
        });
      });
    });
  }
  function bigPhoto(v) {
    return hasPhoto(v) ? '<div class="ph big hasimg">' + photoBg(v) + '<img class="phm" id="vph" src="' + esc(v.photoCrop ? cardSrc(v) : v.photoThumb) + '" alt="' + esc(v.plate) + '"></div>'
      : '<div class="ph big">' + svg('fleet') + '<span>' + t('l_photo') + '</span></div>';
  }
  // Кнопки фото: маленькие и неяркие. С фото - два значка в углу снимка, без фото - тихая ссылка под заглушкой.
  function photoControls(v) {
    var has = hasPhoto(v);
    function ib(id, icon, k) { return '<button type="button" class="picon" id="' + id + '" title="' + esc(t(k)) + '" aria-label="' + esc(t(k)) + '">' + svg(icon) + '</button>'; }
    return '<div class="pctl' + (has ? ' over' : '') + '"><input id="pf" type="file" accept="image/*" hidden>' +
      (has ? '<button type="button" class="picon pcrop" id="pcrop">' + svg('crop') + t('ph_crop') + '</button>' + ib('padd', 'camera', 'ph_replace') + ib('pdel', 'trash', 'ph_del') : '<button type="button" class="link padd0" id="padd">+ ' + t('ph_add') + '</button>') +
      '</div><p id="pmsg" class="msg pmsg" role="status"></p>';
  }
  // Фото крупно (на компьютере и на телефоне): полное фото из базы, закрытие кликом, крестиком или Esc.
  function openLightbox(id, v) {
    var c = photoCache[id], src = c && c.thumb === v.photoThumb ? c.url : v.photoThumb;
    if (!window.TSL_PHOTO.isSafe(src) || !document.createElement || !document.body.appendChild) return;
    var box = document.createElement('div');
    box.className = 'lbox'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', v.plate);
    box.innerHTML = '<button type="button" class="lbx" aria-label="' + esc(t('ph_close')) + '">' + svg('close') + '</button><img src="' + esc(src) + '" alt="' + esc(v.plate) + '">';
    function key(e) { if (e.key === 'Escape') close(); }
    function close() { document.removeEventListener('keydown', key); if (box.parentNode) box.parentNode.removeChild(box); document.documentElement.classList.remove('noscroll'); }
    box.tslClose = close;
    box.addEventListener('click', close);
    document.addEventListener('keydown', key);
    document.body.appendChild(box); document.documentElement.classList.add('noscroll');
    var x = box.querySelector('.lbx'); if (x) x.focus();
    if (!c || c.thumb !== v.photoThumb) {   // полное фото ещё не загружено - покажем миниатюру и подменим
      var fb = window.TSL_FB;
      fb.fs.getDoc(fb.fs.doc(fb.db, 'photos', id)).then(function (s) {
        var u = s.exists() ? s.data().dataUrl : '', im = box.querySelector('img');
        if (window.TSL_PHOTO.isSafe(u) && im) { photoCache[id] = { thumb: v.photoThumb, url: u }; im.src = u; }
      }, function () {});
    }
  }
  // Кадрирование: двигаем и приближаем фото в рамке карточки. Исходное фото не меняется, кадр можно выбрать заново.
  // У авто хранится photoCrop {s, cx, cy}; миниатюра и снимок для карточек пересобираются по нему.
  function openCrop(id) {
    var v = vById(id), fb = window.TSL_FB, fs = fb.fs, P = window.TSL_PHOTO;
    if (!v || !hasPhoto(v) || !canEdit() || !document.createElement || !document.body.appendChild) return;
    closeLightbox();
    var thumb = v.photoThumb, c = photoCache[id], full = '', iw = 0, ih = 0, st = Object.assign({ s: 1, cx: 0.5, cy: 0.5 }, v.photoCrop || {}), pts = {}, busy = false, back = document.activeElement;
    var box = document.createElement('div');
    box.className = 'lbox cbox'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', t('ph_crop') + ' ' + v.plate);
    box.innerHTML = '<div class="cwin"><h2>' + t('ph_crop') + ' · ' + esc(v.plate) + '</h2><div class="cfr" tabindex="0" aria-label="' + esc(t('ph_crop_hint')) + '"><img class="cbg" alt=""><img class="cim" alt="" draggable="false"><span class="cwait">' + t('loading') + '</span></div>' +
      '<p class="mut">' + t('ph_crop_hint') + '</p><label class="czr"><span>' + t('ph_zoomlvl') + '</span><input type="range" min="1" max="' + P.MAXZ + '" step="0.01" value="1"></label>' +
      '<p class="msg" role="alert"></p><div class="cbt"><button type="button" class="btn" data-c="save" disabled>' + t('e_save') + '</button><button type="button" class="btn ghost" data-c="all">' + t('ph_whole') + '</button><button type="button" class="link" data-c="no">' + t('e_cancel') + '</button></div></div>';
    var fr = box.querySelector('.cfr'), im = box.querySelector('.cim'), rg = box.querySelector('input'), msg = box.querySelector('.msg'), sv = box.querySelector('[data-c=save]');
    function paint() {
      if (!iw) return;
      var r = P.cropRect(iw, ih, st), k = fr.clientWidth / r.fw;
      st = { s: r.s, cx: r.cx, cy: r.cy };
      im.style.width = iw * k + 'px'; im.style.height = ih * k + 'px';
      im.style.left = fr.clientWidth / 2 - r.cx * iw * k + 'px'; im.style.top = fr.clientHeight / 2 - r.cy * ih * k + 'px';
      rg.value = r.s;
    }
    function unit() { return fr.clientWidth / P.cropRect(iw, ih, st).fw; }
    function pan(dx, dy) { var k = unit(); st.cx -= dx / (iw * k); st.cy -= dy / (ih * k); paint(); }
    function zoomAt(s, x, y) {   // точка под пальцем или курсором остаётся на месте
      var k = unit(), dx = x - fr.clientWidth / 2, dy = y - fr.clientHeight / 2, ux = st.cx + dx / (iw * k), uy = st.cy + dy / (ih * k);
      st.s = Math.min(P.MAXZ, Math.max(1, s)); k = unit();
      st.cx = ux - dx / (iw * k); st.cy = uy - dy / (ih * k); paint();
    }
    function at(e) { var b = fr.getBoundingClientRect(); return { x: e.clientX - b.left, y: e.clientY - b.top }; }
    function key(e) {
      var a = { ArrowLeft: [20, 0], ArrowRight: [-20, 0], ArrowUp: [0, 20], ArrowDown: [0, -20] }[e.key];
      if (e.key === 'Escape') close();
      else if (iw && document.activeElement === fr && a) { e.preventDefault(); pan(a[0], a[1]); }
      else if (e.key === 'Tab') {   // фокус не уходит под окно
        var f = [].slice.call(box.querySelectorAll('.cfr,input,button:not(:disabled)')), i = f.indexOf(document.activeElement);
        e.preventDefault(); f[(i + (e.shiftKey ? f.length - 1 : 1) + (i < 0 && e.shiftKey ? 1 : 0)) % f.length].focus();
      }
    }
    function close() {
      document.removeEventListener('keydown', key); window.removeEventListener('resize', paint);
      if (box.parentNode) box.parentNode.removeChild(box);
      document.documentElement.classList.remove('noscroll');
      if (back && back.focus && document.contains(back)) back.focus();
    }
    box.tslClose = close;
    function say(k) { msg.textContent = t(k); }
    function save() {
      if (busy || !iw) return;
      busy = true; sv.disabled = true; msg.textContent = '';
      var crop = st.s > 1.005 ? { s: +st.s.toFixed(3), cx: +st.cx.toFixed(4), cy: +st.cy.toFixed(4) } : null;
      P.toCard(full, crop).then(function (r) {
        var now = vById(id);
        if (!now || now.photoThumb !== thumb) { say('ph_changed'); return; }
        var b = fs.writeBatch(fb.db);
        b.update(fs.doc(fb.db, 'vehicles', id), { photoThumb: r.thumb, photoCrop: crop || fs.deleteField(), photoUpdatedAt: fs.serverTimestamp() });
        b.set(fs.doc(fb.db, 'photos', id + '_k'), { vehicleId: id, of: P.tag(r.thumb), dataUrl: r.card, updatedAt: fs.serverTimestamp() });
        cardPh[id] = { thumb: r.thumb, url: r.card }; photoCache[id] = { thumb: r.thumb, url: full };
        close();
        b.commit().then(function () { pstat('ph_crop_done', true); }, function () { delete cardPh[id]; delete photoCache[id]; pstat('ph_err'); });
      }).catch(function () { busy = false; sv.disabled = false; say('ph_err'); });
    }
    box.addEventListener('click', function (e) {
      var a = e.target.getAttribute('data-c');
      if (a === 'save') save(); else if (a === 'no') close(); else if (a === 'all') { st = { s: 1, cx: 0.5, cy: 0.5 }; paint(); }
    });
    rg.addEventListener('input', function () { if (iw) zoomAt(+rg.value, fr.clientWidth / 2, fr.clientHeight / 2); });
    fr.addEventListener('wheel', function (e) { e.preventDefault(); if (iw) { var p = at(e); zoomAt(st.s * Math.exp(-e.deltaY * 0.0015), p.x, p.y); } }, { passive: false });
    fr.addEventListener('pointerdown', function (e) { if (!iw) return; try { fr.setPointerCapture(e.pointerId); } catch (x) {} pts[e.pointerId] = at(e); });
    fr.addEventListener('pointermove', function (e) {
      var old = pts[e.pointerId], n, o;
      if (!old) return;
      n = at(e);
      var ids = Object.keys(pts).filter(function (i) { return i !== String(e.pointerId); });
      if (!ids.length) pan(n.x - old.x, n.y - old.y);
      else {   // два пальца: расстояние - увеличение, середина - сдвиг
        o = pts[ids[0]];
        var d0 = Math.hypot(old.x - o.x, old.y - o.y) || 1, d1 = Math.hypot(n.x - o.x, n.y - o.y);
        pan((n.x - old.x) / 2, (n.y - old.y) / 2); zoomAt(st.s * d1 / d0, (n.x + o.x) / 2, (n.y + o.y) / 2);
      }
      pts[e.pointerId] = n;
    });
    ['pointerup', 'pointercancel'].forEach(function (k) { fr.addEventListener(k, function (e) { delete pts[e.pointerId]; }); });
    document.addEventListener('keydown', key); window.addEventListener('resize', paint);
    document.body.appendChild(box); document.documentElement.classList.add('noscroll'); fr.focus();
    (c && c.thumb === thumb ? Promise.resolve(c.url) : fs.getDoc(fs.doc(fb.db, 'photos', id)).then(function (s) { return s.exists() ? s.data().dataUrl : ''; })).then(function (u) {
      if (!P.isSafe(u)) return say('ph_err');
      im.onload = function () { full = u; iw = im.naturalWidth; ih = im.naturalHeight; sv.disabled = false; box.querySelector('.cwait').hidden = true; paint(); };
      im.onerror = function () { say('ph_err'); };
      im.src = u; box.querySelector('.cbg').src = u;
    }).catch(function () { say('ph_err'); });
  }
  function pstat(k, ok) { var m = document.getElementById('pmsg'); if (m) { m.className = 'msg' + (ok ? ' ok' : ''); m.textContent = k ? t(k) : ''; } }
  function pbusy(b) { ['padd', 'pdel', 'pcrop'].forEach(function (x) { var el = document.getElementById(x); if (el) el.disabled = b; }); }
  function loadFull(id, v) {
    var img = document.getElementById('vph'), fb = window.TSL_FB, c = photoCache[id];
    if (!img || !hasPhoto(v)) return;
    if (v.photoCrop) {   // выбран кадр: на странице авто он же, а целое фото открывается кликом
      loadCard(id).then(function () { var el = document.getElementById('vph'), now = vById(id); if (el && now && route() === 'fleet/' + id) el.src = cardSrc(now); }, function () {});
      return;
    }
    if (c && c.thumb === v.photoThumb) { img.src = c.url; return; }
    fb.fs.getDoc(fb.fs.doc(fb.db, 'photos', id)).then(function (s) {
      var u = s.exists() ? s.data().dataUrl : '', cur = document.getElementById('vph');
      if (!window.TSL_PHOTO.isSafe(u)) return;
      photoCache[id] = { thumb: v.photoThumb, url: u };
      if (cur) cur.src = u;
    }, function () {});
  }
  function bindVehicle(id) {
    var v = fleet.filter(function (x) { return x.id === id; })[0], inp = document.getElementById('pf'), ph = document.getElementById('vph');
    if (v && ph && hasPhoto(v)) { ph.title = t('ph_zoom'); ph.addEventListener('click', function () { openLightbox(id, v); }); }
    if (v && !inp) loadFull(id, v);   // без кнопок фото (просмотр) полный снимок всё равно нужен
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
        b.update(fs.doc(fb.db, 'vehicles', id), { photoThumb: r.thumb, photoCrop: fs.deleteField(), photoUpdatedAt: fs.serverTimestamp() });
        b.set(fs.doc(fb.db, 'photos', id), { vehicleId: id, plate: v.plate, dataUrl: r.full, updatedAt: fs.serverTimestamp() });
        if (r.card) { b.set(fs.doc(fb.db, 'photos', id + '_k'), { vehicleId: id, of: window.TSL_PHOTO.tag(r.thumb), dataUrl: r.card, updatedAt: fs.serverTimestamp() }); cardPh[id] = { thumb: r.thumb, url: r.card }; }
        photoCache[id] = { thumb: r.thumb, url: r.full };
        return b.commit();
      }).then(function () { pbusy(false); pstat('ph_done', true); if (route() === 'fleet/' + id && editId !== id) openCrop(id); }, fail);   // сразу предлагаем выбрать кадр
    });
    var cr = document.getElementById('pcrop');
    if (cr) cr.addEventListener('click', function () { openCrop(id); });
    var del = document.getElementById('pdel');
    if (del) del.addEventListener('click', function () {
      if (!window.confirm(t('ph_confirm_del'))) return;
      pbusy(true); pstat('ph_wait');
      var b = fs.writeBatch(fb.db);
      b.update(fs.doc(fb.db, 'vehicles', id), { photoThumb: fs.deleteField(), photoCrop: fs.deleteField(), photoUpdatedAt: fs.deleteField() });
      b.delete(fs.doc(fb.db, 'photos', id));
      b.delete(fs.doc(fb.db, 'photos', id + '_k'));
      delete photoCache[id]; delete cardPh[id];
      b.commit().then(function () { pbusy(false); pstat('ph_deleted', true); }, fail);
    });
    loadFull(id, v);
  }

  /* ---- редактирование карточки автомобиля ---- */
  var FIELDS = ['plate', 'makeModel', 'bodyType', 'servicePhone', 'forwarder', 'location', 'workStatus', 'plannedDeparture', 'noDeparture', 'adblue', 'inspectionDue', 'ext1Due', 'ext2Due', 'tachoSeal', 'onboardParts', 'notes', 'urgentNote'];
  var LBL = { plate: 'l_plate', servicePhone: 'l_sphone', makeModel: 'l_model', bodyType: 'l_body', driverName: 'l_driver', forwarder: 'l_fwd', location: 'l_loc', workStatus: 'l_status', plannedDeparture: 'l_dep', noDeparture: 'l_dep',
    inspectionDue: 'l_insp', ext1Due: 'l_ext1', ext2Due: 'l_ext2', tachoSeal: 'l_tacho', onboardParts: 'l_parts', notes: 'l_notes', urgentNote: 'l_urgent', archived: 'l_archive', archiveReason: 'ar_reason', archiveNote: 'ar_note', internalNo: 'l_no' };
  var editId = null, draft = null, flash = '', flashNext = '', archId = null, archDraft = null;
  function dflt(k) { return k === 'noDeparture' ? false : ''; }
  function cur(v, k) { return k === 'plannedDeparture' ? depOf(v) : k === 'noDeparture' ? noDepOf(v) : v[k] === undefined ? dflt(k) : v[k]; }
  function draftFrom(v) { var d = {}; FIELDS.forEach(function (k) { d[k] = cur(v, k); }); d.was = { plannedDeparture: d.plannedDeparture, noDeparture: d.noDeparture }; return d; }
  function one(s) { return String(s || '').replace(/\s+/g, ' ').trim(); }
  function multi(s) { return String(s || '').replace(/[ \t]+/g, ' ').replace(/ *\n */g, '\n').trim(); }
  function nextFrom() {
    var d = draft, n = {};
    n.plate = one(d.plate).replace(/\s+/g, '').toUpperCase();
    n.servicePhone = window.TSL_DRIVERS.cleanPhone(d.servicePhone);
    n.makeModel = one(d.makeModel); n.driverName = one(d.driverName); n.forwarder = one(d.forwarder); n.location = one(d.location);
    n.bodyType = d.bodyType; n.workStatus = d.workStatus; n.adblue = d.adblue; n.tachoSeal = d.tachoSeal;
    n.noDeparture = !!d.noDeparture; n.plannedDeparture = n.noDeparture ? '' : d.plannedDeparture; n.inspectionDue = d.inspectionDue; n.ext1Due = d.ext1Due || ''; n.ext2Due = d.ext2Due || '';
    n.onboardParts = multi(d.onboardParts); n.notes = multi(d.notes); n.urgentNote = multi(d.urgentNote);
    return n;
  }
  // Дату сравниваем с той, что была при открытии формы: если её тем временем изменили из протокола, форма не вернёт старую.
  function changedKeys(v) { var n = nextFrom(), w = draft.was || {}; return FIELDS.filter(function (k) { return n[k] !== (k in w ? w[k] : cur(v, k)); }); }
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
        fld('plannedDeparture', t('l_dep'), einp('plannedDeparture', 'date', d.noDeparture ? ' disabled' : '') + '<label class="chk"><input type="checkbox" data-k="noDeparture"' + (d.noDeparture ? ' checked' : '') + '>' + t('dep_none') + '</label>' + depHint(mode === 'new' ? null : vById(editId))) +
        fld('adblue', 'AdBlue', esel('adblue', [['', '—'], ['ok', t('a_ok')], ['missing', t('a_missing')]]))) +
      sec(t('e_sec_docs'), fld('inspectionDue', t('l_insp'), einp('inspectionDue', 'date')) + fld('ext1Due', t('l_ext1'), einp('ext1Due', 'date')) + fld('ext2Due', t('l_ext2'), einp('ext2Due', 'date')) + fld('tachoSeal', t('l_tacho'), esel('tachoSeal', [['', '—'], ['yes', t('ts_yes')], ['no', t('ts_no')], ['na', t('ts_na')]]))) +
      sec(t('e_sec_notes'), fld('onboardParts', t('l_parts'), earea('onboardParts'), 'wide') + fld('notes', t('l_notes'), earea('notes'), 'wide') + fld('urgentNote', t('l_urgent'), earea('urgentNote'), 'wide')) +
      '<p id="emsg" class="msg" role="alert"></p><div class="ebtns"><button type="button" class="btn" id="esave">' + t(mode === 'new' ? 'a_save' : 'e_save') + '</button><button type="button" class="link" id="ecancel">' + t('e_cancel') + '</button></div></div>';
  }
  function depHint(v) { var d = v && drById(v.driverId); return d ? '<small class="mut">' + esc(t('dep_own').replace('{name}', d.name)) + '</small>' : ''; }
  function historyBlock() { return '<details class="hist" id="hist"><summary>' + t('h_title') + '</summary><div id="histbox" class="hbox"></div></details>'; }
  function valText(k, x) {
    if (k === 'bodyType') return BODY[x] || x;
    if (k === 'workStatus') return t(x ? 'ws_' + x : 'ws_none');
    if (k === 'adblue') return t(x === 'ok' ? 'a_ok' : 'a_missing');
    if (k === 'tachoSeal') return t('ts_' + x);
    if (k === 'archived') return t(x ? 'ar_banner' : 'ar_active');
    if (k === 'archiveReason') return x ? t('ar_' + x) : '—';
    if (k === 'noDeparture') return x ? t('dep_none') : '—';
    if (k === 'ext1Due' || k === 'ext2Due') return fmtDate(x) || '—';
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
          var c = hv(h.changes[k]);
          return '<li><b>' + esc(k === 'adblue' ? 'AdBlue' : t(LBL[k] || 'l_notes')) + ':</b> ' + esc(valText(k, c[0])) + ' → ' + esc(valText(k, c[1])) + '</li>';
        }).join('');
        return '<div class="he"><div class="hd">' + esc(new Intl.DateTimeFormat(lang, { dateStyle: 'medium', timeStyle: 'short' }).format(at)) + ' · ' + esc(h.by || '') + '</div><ul>' + items + '</ul></div>';
      }).join('');
    }, function () { var el = document.getElementById('histbox'); if (el) el.textContent = t('e_err'); });
  }
  function dueOk(x) { return !x || (/^\d{4}-\d{2}-\d{2}$/.test(x) && x >= '2000-01-01' && x <= '2100-12-31'); }
  // Чей это номер. Две машины или два водителя с одним номером - нельзя. Номер машины у водителя (и наоборот) бывает
  // намеренно, поэтому там предупреждение с «Сохранить всё равно»; неизменённый номер не проверяется.
  var phForce = '', stash = null;
  function phoneClash(num, kind, selfId, was) {
    var F = window.TSL_FLEET, dig = num.replace(/\D/g, ''), car = kind === 'v';
    var x = car ? F.phoneOwner(num, fleet, 'servicePhone', selfId) : F.phoneOwner(num, drivers, 'phone', selfId);
    if (x) return { x: x, car: car, cross: false };
    if (!dig || dig === phForce || dig === String(was || '').replace(/\D/g, '')) return null;
    x = car ? F.phoneOwner(num, drivers, 'phone', '') : F.phoneOwner(num, fleet, 'servicePhone', '');
    return x ? { x: x, car: !car, cross: true } : null;
  }
  // Сообщение со ссылкой на карточку, где записан номер. Введённое в форму ждёт возврата (stash).
  function clashMsg(el, c, num, again) {
    var who = c.car ? c.x.plate : c.x.name, to = (c.car ? 'fleet/' : 'drivers/') + c.x.id;
    el.innerHTML = '<span class="dup"><b>' + esc(t(c.car ? 'dup_v' : 'dup_d').replace('{who}', who)) + (c.x.archived ? ' ' + esc(t('dup_arch')) : '') + '</b><span class="dupb"><a class="btn small ghost" id="dupgo" href="#/' + esc(to) + '">' + esc(t('dup_open').replace('{who}', who)) + '</a>' +
      (c.cross ? '<button type="button" class="link" id="dupok">' + t('dup_force') + '</button>' : '') + '</span><small class="mut">' + t('dup_hint') + '</small></span>';
    document.getElementById('dupgo').addEventListener('click', function () { stash = { r: route(), to: to, car: !!editId, id: editId || dEditId, draft: editId ? draft : dDraft }; });
    if (c.cross) document.getElementById('dupok').addEventListener('click', function () { phForce = num.replace(/\D/g, ''); again(); });
  }
  function unstash() {
    if (!stash) return;
    if (route() === stash.r) { if (stash.car) { editId = stash.id; draft = stash.draft; } else { dEditId = stash.id; dDraft = stash.draft; } stash = null; }
    else if (route() !== stash.to) stash = null;
  }
  // Служебный номер: пустой можно; иначе обязателен «+» и цифры.
  function spCheck(n) {
    if (!n.servicePhone) return '';
    if (!window.TSL_DRIVERS.phoneOk(n.servicePhone)) return 'e_req_sphone';
    return '';
  }
  function save(v) {
    var n = nextFrom(), keys = changedKeys(v), fb = window.TSL_FB, fs = fb.fs, msg = document.getElementById('emsg'), F = window.TSL_FLEET;
    function bad(k) { msg.textContent = t(k); }
    if (!n.plate) return bad('e_req_plate');
    if (fleet.some(function (x) { return x.id !== v.id && F.alnum(x.plate) === F.alnum(n.plate); })) return bad('e_dup');
    if (!dueOk(n.inspectionDue)) return bad('e_req_insp');
    if (!dueOk(n.ext1Due) || !dueOk(n.ext2Due)) return bad('e_req_ext');
    if (keys.indexOf('plannedDeparture') > -1 && !depOk(n.plannedDeparture)) return bad('dep_req');
    var sp = spCheck(n); if (sp) return bad(sp);
    var cl = phoneClash(n.servicePhone, 'v', v.id, v.servicePhone); if (cl) return clashMsg(msg, cl, n.servicePhone, function () { save(v); });
    if (!keys.length) return bad('e_nochange');
    var patch = {}, changes = {}, b = fs.writeBatch(fb.db);
    keys.forEach(function (k) { patch[k] = n[k]; changes[k] = hp(cur(v, k), n[k]); });
    if ('plannedDeparture' in patch) {   // дата записывается водителю, у авто без водителя - в само авто
      var now = vById(v.id) || v, od = drById(now.driverId);
      if (now.driverId && drState !== 'ok') return bad('loading');
      if (n.plannedDeparture && now.noDeparture) patch.noDeparture = false;
      if (od) { writeDep(b, fb, od, n.plannedDeparture); patch.plannedDeparture = ''; }
    }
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
    var back = backLink('fleet');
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
    if (!dueOk(n.inspectionDue)) return bad('e_req_insp');
    if (!dueOk(n.ext1Due) || !dueOk(n.ext2Due)) return bad('e_req_ext');
    if (!depOk(n.plannedDeparture)) return bad('dep_req');
    var sp = spCheck(n); if (sp) return bad(sp);
    var cl = phoneClash(n.servicePhone, 'v', '', ''); if (cl) return clashMsg(document.getElementById('emsg'), cl, n.servicePhone, addVehicle);
    var id = 'v' + no, ref = fs.doc(fb.db, 'vehicles', id);
    document.getElementById('esave').disabled = true;
    fs.getDoc(ref).then(function (s) {
      if (s.exists()) { unlock(); return bad('e_no'); }
      var d = { internalNo: no, plate: n.plate, makeModel: n.makeModel, driverName: n.driverName, location: n.location, workStatus: n.workStatus, notes: n.notes, urgentNote: n.urgentNote,
        bodyType: n.bodyType, forwarder: n.forwarder, onboardParts: n.onboardParts, plannedDeparture: n.plannedDeparture, noDeparture: n.noDeparture, adblue: n.adblue,
        inspectionDue: n.inspectionDue, ext1Due: n.ext1Due, ext2Due: n.ext2Due, tachoSeal: n.tachoSeal, servicePhone: n.servicePhone, photos: [], createdAt: fs.serverTimestamp(), createdBy: user.email };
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
    return '<div class="archbox"><b>' + esc(archLabel(v)) + '</b>' + (meta ? '<p>' + meta + '</p>' : '') + rw('<button type="button" class="btn small" id="erestore">' + t('ar_restore') + '</button>') + '</div>';
  }
  function archBlock(v) {
    if (v.archived || !canEdit()) return '';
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
      if (drById(v.driverId)) b.update(fs.doc(fb.db, 'drivers', v.driverId), unlinkDriver(fs, drById(v.driverId)));
      b.update(fs.doc(fb.db, 'vehicles', v.id), unlinkVehicle(fs, v));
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
  // Дата планового выезда принадлежит водителю (drivers.plannedDeparture), авто показывает дату закреплённого водителя.
  // В самом авто дата живёт, только пока у него нет водителя. Даты до v38 записаны в авто: пока у водителя поля нет, берём их оттуда,
  // а при первом изменении даты или закрепления они сами переезжают к водителю.
  function driverDep(d) {
    if (!d) return '';
    if (d.plannedDeparture !== undefined) return d.plannedDeparture || '';
    var v = vById(d.vehicleId);
    return v && v.driverId === d.id ? v.plannedDeparture || '' : '';
  }
  function depOf(v) { var d = drById(v.driverId); return d ? driverDep(d) : v.plannedDeparture || ''; }
  function noDepOf(v) { return !!v.noDeparture && !depOf(v); }   // есть дата - значит выезд запланирован
  function depOk(x) { return !x || (DR().isDate(x) && x >= '2000-01-01' && x <= '2100-12-31'); }
  // Какая дата будет у водителя nd после закрепления за v: своя; если своей нет, а авто стояло без водителя - дата авто.
  function depAfter(nd, v) { return driverDep(nd) || (!v.driverId && (!v.driverName || AS().key(v.driverName) === AS().key(nd.name)) ? v.plannedDeparture || '' : ''); }
  function depPatch(v, dep) { var o = { plannedDeparture: '' }; if (dep && v.noDeparture) o.noDeparture = false; return o; }   // авто, у которого дата теперь у водителя
  function depCh(v, dep, ch) { if (depOf(v) !== dep) ch.plannedDeparture = [depOf(v), dep]; return ch; }
  // Записать дату водителю (и в его историю).
  function writeDep(b, fb, d, dep) {
    var was = driverDep(d);
    if (d.plannedDeparture === dep || (!was && !dep)) return;
    b.update(fb.fs.doc(fb.db, 'drivers', d.id), { plannedDeparture: dep });
    if (was !== dep) b.set(dHistRef(fb, d.id), { at: fb.fs.serverTimestamp(), by: user.email, name: d.name, changes: { plannedDeparture: [was, dep] } });
  }
  // Снять водителя с авто: дата уходит вместе с водителем.
  function unlinkVehicle(fs, v) {
    var del = fs.deleteField(), o = { driverId: del, driverName: '', assignId: del, assignFrom: del, updatedAt: fs.serverTimestamp(), updatedBy: user.email };
    if (drById(v.driverId)) o.plannedDeparture = '';
    return o;
  }
  function unlinkDriver(fs, d) { var del = fs.deleteField(); return { vehicleId: del, plate: del, assignId: del, assignFrom: del, plannedDeparture: driverDep(d) }; }
  function closeA(b, fb, id, date, who) { b.update(asRef(fb, id), { to: date, closedAt: fb.fs.serverTimestamp(), closedBy: user.email, closedWho: who || '' }); }
  function driverLink(v) { return v.driverId ? '<a href="#/drivers/' + esc(v.driverId) + '">' + esc(v.driverName || '—') + '</a>' : v.driverName ? esc(v.driverName) + ' <small class="mut">(' + esc(t('as_unlinked')) + ')</small>' : ''; }
  function asgBlock(v) {
    if (v.archived || !canEdit()) return '';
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
    var od = drById(v.driverId), keep = driverDep(od), dep = nd ? depAfter(nd, v) : '';
    if (keep) out.push(t('as_dep_keep').replace('{name}', od.name).replace('{date}', fmtDate(keep)));
    if (dep) out.push(t('as_dep_move').replace('{name}', nd.name).replace('{plate}', v.plate).replace('{date}', fmtDate(dep)));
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
      if (drById(v.driverId)) b.update(fs.doc(fb.db, 'drivers', v.driverId), unlinkDriver(fs, drById(v.driverId)));
    }
    if (!nd) {
      b.update(fs.doc(fb.db, 'vehicles', v.id), unlinkVehicle(fs, v));
      b.set(histRef(fb, v.id), { at: ts, by: user.email, plate: v.plate, changes: depCh(v, '', { driverName: [oldName, ''] }) });
    } else {
      var ov = nd.vehicleId && nd.vehicleId !== v.id ? vById(nd.vehicleId) : null;
      if (nd.assignId && ov) closeA(b, fb, nd.assignId, date, asg.who);
      if (ov) {
        b.update(fs.doc(fb.db, 'vehicles', ov.id), unlinkVehicle(fs, ov));
        b.set(histRef(fb, ov.id), { at: ts, by: user.email, plate: ov.plate, changes: depCh(ov, '', { driverName: [ov.driverName || '', ''] }) });
      }
      var ref = asRef(fb);
      b.set(ref, { vehicleId: v.id, plate: v.plate, driverId: nd.id, driverName: nd.name, from: date, fromUnknown: false, to: '', source: 'manual', who: asg.who, by: user.email, createdAt: ts });
      var dep = depAfter(nd, v);
      b.update(fs.doc(fb.db, 'vehicles', v.id), Object.assign({ driverId: nd.id, driverName: nd.name, assignId: ref.id, assignFrom: date, updatedAt: ts, updatedBy: user.email }, depPatch(v, dep)));
      b.update(fs.doc(fb.db, 'drivers', nd.id), { vehicleId: v.id, plate: v.plate, assignId: ref.id, assignFrom: date, plannedDeparture: dep });
      b.set(histRef(fb, v.id), { at: ts, by: user.email, plate: v.plate, changes: depCh(v, dep, { driverName: [oldName, nd.name] }) });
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
      (a.void || !canEdit() ? '' : '<button type="button" class="link" data-void="' + esc(a.id) + '">' + t('as_void') + '</button>') + '</div>';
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
      b.update(fs.doc(fb.db, 'vehicles', v.id), unlinkVehicle(fs, v));
      b.set(histRef(fb, v.id), { at: ts, by: user.email, plate: v.plate, changes: depCh(v, '', { driverName: [v.driverName || '', ''] }) });
    }
    if (!a.to && d && d.assignId === a.id) b.update(fs.doc(fb.db, 'drivers', d.id), unlinkDriver(fs, d));
    a.void = true;
    b.commit().then(function () { loadAsg(kind, id); }, function () { var el = document.getElementById('ahistbox'); if (el) el.textContent = t('e_err'); });
    var el = document.getElementById('ahistbox'); if (el) el.textContent = t('loading');
  }

  // Однократная связка: водители, вписанные в авто текстом, -> записи раздела «Водители».
  var lk = null;   // { picks: { vehicleId: driverId | '' | '__clear' }, who }
  function linkRows() { return AS().autoLink(fleet, drivers); }
  function unlinkedCount() { return fleet.filter(function (v) { return !v.archived && !v.driverId && String(v.driverName || '').trim(); }).length; }
  function linkBanner() {
    var n = fleetState === 'ok' && drState === 'ok' && !fl.arch && canEdit() ? unlinkedCount() : 0;
    return n ? '<div class="lkban">' + svg('alert') + '<span>' + esc(t('lk_banner').replace('{n}', n)) + '</span><a class="btn small" href="#/link-drivers">' + t('lk_go') + '</a></div>' : '';
  }
  function linkView() {
    var back = backLink('fleet'), head = '<div class="page">' + back + '<h1>' + t('lk_title') + '</h1>' + flashHtml();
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
      b.update(fs.doc(fb.db, 'vehicles', v.id), { driverId: d.id, driverName: d.name, assignId: ref.id, assignFrom: '', plannedDeparture: '', updatedAt: ts, updatedBy: user.email });
      b.update(fs.doc(fb.db, 'drivers', d.id), { vehicleId: v.id, plate: v.plate, assignId: ref.id, assignFrom: '', plannedDeparture: depAfter(d, v) });
      if (d.name !== v.driverName) b.set(histRef(fb, v.id), { at: ts, by: user.email, plate: v.plate, changes: { driverName: [v.driverName || '', d.name] } });
      n++;
    });
    if (!n) { msg.textContent = t('lk_nothing'); return; }
    saveWho(lk.who);
    document.getElementById('lksave').disabled = true;
    b.commit().then(function () { lk = null; flashNext = ''; flash = 'lk_done'; render(); }, function () { document.getElementById('lksave').disabled = false; msg.textContent = t('e_err'); });
  }

  /* ---- однократный импорт автопарка ---- */
  // История изменений: Firestore не принимает массив внутри массива, поэтому для списков (контакты, группы, где покупали)
  // пара «было → стало» пишется как { from, to }. Старые записи [было, стало] читаются как раньше.
  function hp(a, b) { return Array.isArray(a) || Array.isArray(b) ? { from: a === undefined ? null : a, to: b === undefined ? null : b } : [a, b]; }
  function hv(c) { return Array.isArray(c) ? c : [c ? c.from : '', c ? c.to : '']; }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function importView() {
    return '<div class="page"><h1><span class="ico">' + svg('fleet') + '</span>' + t('imp_title') + '</h1><p class="lead">' + t('imp_desc') + '</p>' +
      '<p><label class="btn pick">' + t('imp_pick') + '<input id="impf" type="file" accept=".json,application/json" hidden></label></p>' +
      '<div id="impr"></div>' + backLink('fleet') + '</div>';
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
        return '<tr' + (ok ? '' : ' class="bad"') + '><td>' + esc(impText(k)) + '</td><td>' + got + '</td><td>' + (has ? exp[k] : '—') + '</td><td>' + (has ? (ok ? '✔' : '✖') : '') + '</td></tr>';
      });
      var html = '<h2>' + t('imp_report') + '</h2><div class="tablewrap"><table class="rep"><tr><th>' + t('imp_c1') + '</th><th>' + t('imp_c2') + '</th><th>' + t('imp_c3') + '</th><th></th></tr>' + rows.join('') + '</table></div>';
      if (errs.length) html += '<p class="msg">' + t('imp_errors') + '</p><ul class="errs">' + errs.map(function (x) { return '<li>' + esc(impText(x)) + '</li>'; }).join('') + '</ul>';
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
  var DFIELDS = ['name', 'phone', 'hireDate', 'citizenship', 'status', 'plannedDeparture', 'notes'];
  var DLBL = { plannedDeparture: 'l_dep', name: 'dr_name', phone: 'dr_phone', hireDate: 'dr_hire', citizenship: 'dr_cit', status: 'dr_status', notes: 'dr_notes', archived: 'l_archive', archiveReason: 'dr_reason', dismissalDate: 'dr_dismiss', archiveNote: 'ar_note' };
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
    else if (r === 'fleet' && document.activeElement && document.activeElement.id === 'fq') paintFleet();   // даты выезда приходят от водителей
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
    var head = '<div class="page">' + backLink('') + '<div class="phead"><h1><span class="ico">' + svg('drivers') + '</span>' + t(dl.arch ? 'dr_archive' : 's_drivers') + '</h1><div class="pact">' +
      (dl.arch ? '<button type="button" class="btn small" id="darch">' + t('dr_back_active') + '</button>'
        : rw('<a class="btn small" href="#/drivers/new" id="dadd">+ ' + t('dr_add') + '</a>') + (arN ? '<button type="button" class="link" id="darch">' + t('dr_archive') + ' (' + arN + ')</button>' : '')) + '</div></div>' + dFlashHtml();
    if (drState === '') return head + '<div class="splash"><p>' + t('loading') + '</p></div></div>';
    if (drState === 'error') return head + '<p class="msg">' + t('dr_error') + '</p></div>';
    if (!drivers.length) return head + '<p class="lead">' + t('dr_nodata') + '</p>' + rw('<p><a class="link" href="#/import-drivers">' + t('dr_load_file') + '</a></p>') + '</div>';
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
    return '<span class="phline"><b class="phone">' + esc(DR().phoneShow(d.phone)) + '</b><button type="button" class="btn small ghost cpy" id="dcopy">' + svg('copy') + t('dr_copy') + '</button>' +
      (isMobile() ? '<a class="btn small cpy" id="dcall" href="tel:' + esc(DR().cleanPhone(d.phone)) + '">' + svg('phone') + t('dr_call') + '</a>' : '') + '</span><span id="dcmsg" class="msg" role="status"></span>';
  }
  function driverView(id) {
    var back = backLink('drivers');
    if (drState === '') return '<div class="page">' + back + '<div class="splash"><p>' + t('loading') + '</p></div></div>';
    var d = drivers.filter(function (x) { return x.id === id; })[0];
    if (!d) return '<div class="page">' + back + '<p class="lead">' + t('dr_none') + '</p></div>';
    function kv(label, html) { return '<div class="kv"><dt>' + label + '</dt><dd>' + (html || '<span class="mut">—</span>') + '</dd></div>'; }
    return '<div class="page vehicle">' + back + dFlashHtml() + drArchBanner(d) + '<h1 class="dname">' + esc(d.name) + '</h1>' + drChips(d) +
      (dEditId === id ? '' : rw('<p class="ebar"><button type="button" class="btn small" id="debtn">' + t('e_edit') + '</button></p>')) +
      (dEditId === id ? dForm() : '<dl class="kvs">' + kv(t('dr_phone'), phoneBlock(d)) + kv(t('dr_cit'), d.citizenship ? esc(d.citizenship + ' · ' + t('c_' + d.citizenship)) : '') +
        kv(t('dr_status'), esc(t('dr_st_' + d.status))) + kv(t('as_car'), d.vehicleId ? '<a href="#/fleet/' + esc(d.vehicleId) + '"><b class="plate">' + esc(d.plate || '') + '</b></a>' : '') + (d.archived ? '' : kv(t('l_dep'), esc(fmtDate(driverDep(d))))) + kv(t('dr_hire'), esc(fmtDate(d.hireDate))) + kv(t('dr_sen') + (d.archived ? ' (' + t('dr_sen_to') + ')' : ''), esc(senText(d))) +
        (d.archived ? kv(t('dr_dismiss'), esc(fmtDate(d.dismissalDate))) : '') + kv(t('dr_notes'), esc(d.notes)) + '</dl>' + asgHistBlock('d') + protoBlock() +
        '<details class="hist" id="dhist"><summary>' + t('h_title') + '</summary><div id="dhistbox" class="hbox"></div></details>' + drArchBlock(d)) + '</div>';
  }
  function dnext() {
    var d = dDraft, Dl = DR();
    return { name: Dl.tidy(d.name), phone: Dl.cleanPhone(d.phone), hireDate: d.hireDate, citizenship: d.citizenship, status: d.status, plannedDeparture: d.plannedDeparture || '', notes: multi(d.notes) };
  }
  function dcur(d, k) { return k === 'plannedDeparture' ? driverDep(d) : d[k] === undefined ? '' : d[k]; }
  function dChanged(d) { var n = dnext(), w = dDraft.was || {}; return DFIELDS.filter(function (k) { return n[k] !== (k in w ? w[k] : dcur(d, k)); }); }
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
      dfld('plannedDeparture', t('l_dep'), dinp('plannedDeparture', 'date') + '<small class="mut">' + t('dep_dr_hint') + '</small>') +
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
    if (!Dl.isDate(n.hireDate) || n.hireDate < '1990-01-01' || n.hireDate > '2100-12-31') return 'dr_req_hire';
    if (Dl.CIT.indexOf(n.citizenship) < 0) return 'dr_req_cit';
    if (!depOk(n.plannedDeparture)) return 'dep_req';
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
    var cl = phoneClash(n.phone, 'd', d.id, d.phone); if (cl) return clashMsg(msg, cl, n.phone, function () { saveDriver(d); });
    if (!keys.length) { msg.textContent = t('e_nochange'); return; }
    var patch = {}, changes = {}, b = fs.writeBatch(fb.db);
    keys.forEach(function (k) { patch[k] = n[k]; changes[k] = hp(dcur(d, k), n[k]); });
    patch.updatedAt = fs.serverTimestamp(); patch.updatedBy = user.email;
    b.update(fs.doc(fb.db, 'drivers', d.id), patch);
    b.set(dHistRef(fb, d.id), { at: fs.serverTimestamp(), by: user.email, name: n.name, changes: changes });
    var dv = vById(d.vehicleId);
    if ('plannedDeparture' in patch && dv && dv.driverId === d.id) {   // та же дата сразу видна в карточке его авто
      b.update(fs.doc(fb.db, 'vehicles', dv.id), depPatch(dv, n.plannedDeparture));
      b.set(histRef(fb, dv.id), { at: fs.serverTimestamp(), by: user.email, plate: dv.plate, changes: { plannedDeparture: [driverDep(d), n.plannedDeparture] } });
    }
    if (patch.name && vById(d.vehicleId)) b.update(fs.doc(fb.db, 'vehicles', d.vehicleId), { driverName: n.name });
    dEditId = null; dDraft = null; dFlash = 'e_saved';
    b.commit().catch(function () { dFlash = 'e_err'; render(); });
    render();
  }
  function dValText(k, x) {
    if (k === 'status') return x ? t('dr_st_' + x) : '—';
    if (k === 'archived') return t(x ? 'dr_ar_banner' : 'ar_active');
    if (k === 'archiveReason') return x ? t('dr_ar_' + x) : '—';
    if (k === 'hireDate' || k === 'dismissalDate' || k === 'plannedDeparture') return fmtDate(x) || '—';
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
          var c = hv(h.changes[k]);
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
    if (eb) eb.addEventListener('click', function () { dEditId = id; dDraft = {}; DFIELDS.forEach(function (k) { dDraft[k] = dcur(d, k); }); dDraft.was = { plannedDeparture: dDraft.plannedDeparture }; dFlash = ''; render(); });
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
  function dNewDraft() { return { name: '', phone: '+48', hireDate: '', citizenship: '', status: 'active', plannedDeparture: '', notes: '' }; }
  function drAddView() {
    var back = backLink('drivers');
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
    var cl = phoneClash(n.phone, 'd', '', ''); if (cl) return clashMsg(document.getElementById('demsg'), cl, n.phone, addDriver);
    var id = 'd' + nextDriverNo(), ref = fs.doc(fb.db, 'drivers', id);
    document.getElementById('desave').disabled = true;
    fs.getDoc(ref).then(function (s) {
      if (s.exists()) { document.getElementById('desave').disabled = false; return bad('e_err'); }
      var b = fs.writeBatch(fb.db);
      b.set(ref, { name: n.name, phone: n.phone, hireDate: n.hireDate, citizenship: n.citizenship, status: n.status, plannedDeparture: n.plannedDeparture, notes: n.notes, createdAt: fs.serverTimestamp(), createdBy: user.email });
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
    return '<div class="archbox"><b>' + esc(drArchLabel(d)) + '</b>' + (meta ? '<p>' + meta + '</p>' : '') + rw('<button type="button" class="btn small" id="derestore">' + t('dr_ar_restore') + '</button>') + '</div>';
  }
  function drArchBlock(d) {
    if (d.archived || !canEdit()) return '';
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
        b.update(fs.doc(fb.db, 'vehicles', ov.id), unlinkVehicle(fs, ov));
        b.set(histRef(fb, ov.id), { at: fs.serverTimestamp(), by: user.email, plate: ov.plate, changes: depCh(ov, '', { driverName: [ov.driverName || '', ''] }) });
      }
    }
    b.update(fs.doc(fb.db, 'drivers', d.id), Object.assign(d.vehicleId ? unlinkDriver(fs, d) : {}, { plannedDeparture: '', archived: true, archivedAt: fs.serverTimestamp(), archivedBy: user.email, archiveReason: dArchDraft.reason, dismissalDate: date, archiveNote: note, updatedAt: fs.serverTimestamp(), updatedBy: user.email }));
    b.set(dHistRef(fb, d.id), { at: fs.serverTimestamp(), by: user.email, name: d.name, changes: { archived: [false, true], archiveReason: ['', dArchDraft.reason], dismissalDate: ['', date], archiveNote: ['', note], plannedDeparture: [driverDep(d), ''] } });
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
      '<div id="impr"></div>' + backLink('drivers') + '</div>';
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
        return '<tr' + (ok ? '' : ' class="bad"') + '><td>' + esc(impText(k)) + '</td><td>' + got + '</td><td>' + (has ? exp[k] : '—') + '</td><td>' + (has ? (ok ? '✔' : '✖') : '') + '</td></tr>';
      });
      var html = '<h2>' + t('imp_report') + '</h2><div class="tablewrap"><table class="rep"><tr><th>' + t('imp_c1') + '</th><th>' + t('imp_c2') + '</th><th>' + t('imp_c3') + '</th><th></th></tr>' + rows.join('') + '</table></div>';
      if (errs.length) html += '<p class="msg">' + t('imp_errors') + '</p><ul class="errs">' + errs.map(function (x) { return '<li>' + esc(impText(x)) + '</li>'; }).join('') + '</ul>';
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
  // «Поделиться» местом сервиса: на телефоне сразу системное окно «кому и куда», на компьютере - выбор под кнопкой.
  function shareBtn(s, cls) { return '<button type="button" class="btn small' + cls + '" data-svshare="' + esc(s.id) + '">' + svg('share') + t('zl_share') + '</button>'; }
  function shareMsg(s) {
    var d = SV().shareData(s, SV().isPL(s) || !s.country ? '' : cname(s.country));
    return { title: d.title, text: d.text, url: d.url, all: d.text + '\n' + d.url };
  }
  function shareMenuHtml(s) {
    var m = shareMsg(s), x = encodeURIComponent(m.all), nav = window.navigator;
    return '<a class="btn small ghost" href="https://wa.me/?text=' + esc(x) + '" target="_blank" rel="noopener">WhatsApp</a>' +
      '<a class="btn small ghost" href="mailto:?subject=' + esc(encodeURIComponent(m.title)) + '&amp;body=' + esc(encodeURIComponent(m.all.replace(/\n/g, '\r\n'))) + '">' + t('sv_sh_mail') + '</a>' +
      '<button type="button" class="btn small ghost" data-shcopy="' + esc(s.id) + '">' + svg('copy') + t('dr_copy') + '</button>' +
      (nav && nav.share ? '<button type="button" class="btn small ghost" data-shmore="' + esc(s.id) + '">' + t('sv_sh_more') + '</button>' : '');
  }
  function toggleShareMenu(btn, s) {
    var open = btn.nextElementSibling && btn.nextElementSibling.classList.contains('shmenu');
    Array.prototype.forEach.call(document.querySelectorAll('.shmenu'), function (x) { x.previousElementSibling.setAttribute('aria-expanded', 'false'); x.remove(); });
    if (open) return;
    btn.insertAdjacentHTML('afterend', '<div class="shmenu" role="group" aria-label="' + esc(t('zl_share')) + '">' + shareMenuHtml(s) + '</div>');
    btn.setAttribute('aria-expanded', 'true');
  }
  function sysShare(s, fail) {   // вызывать прямо из нажатия, иначе Safari не разрешит
    var m = shareMsg(s);
    window.navigator.share({ title: m.title, text: m.text, url: m.url }).catch(function (err) { if (!err || err.name !== 'AbortError') fail(); });
  }
  function onShare(e) {
    var el = e.target && e.target.closest ? e.target : null;
    var b = el && el.closest('[data-svshare]'), c = el && el.closest('[data-shcopy]'), o = el && el.closest('[data-shmore]');
    var s = b ? svById(b.getAttribute('data-svshare')) : c ? svById(c.getAttribute('data-shcopy')) : o ? svById(o.getAttribute('data-shmore')) : null;
    if (!s) return;
    if (b) {
      if (isMobile() && window.navigator.share) sysShare(s, function () { toggleShareMenu(b, s); });
      else toggleShareMenu(b, s);
    } else if (c) copyText(shareMsg(s).all, function (ok) { c.textContent = t(ok ? 'sv_copied' : 'dr_copy_fail'); });
    else sysShare(s, function () { o.textContent = t('sv_sh_fail'); });
  }
  function svCard(s) {
    var q = SV().mapQuery(s), ph = firstPhone(s);
    var act = q ? shareBtn(s, '') : '';   // телефон и навигация - внутри карточки
    return '<article class="svc' + (s.archived ? ' sarch' : '') + '"><a class="svlink" href="#/services/' + esc(s.id) + '"><div class="svh"><b class="dname">' + esc(s.name) + '</b>' + starsRO(s.rating) + '</div>' +
      (s.legalName && s.legalName !== s.name ? '<div class="svlegal">' + esc(s.legalName) + '</div>' : '') +
      '<div class="chips">' + (s.archived ? chip('warn', 'alert', t('sv_ar_banner')) : '') + (placeText(s) ? chip('', 'pin', placeText(s)) : '') + (ph ? chip('', 'phone', SV().phoneShow(ph)) : '') + '</div>' +
      (s.services ? '<p class="svserv">' + esc(s.services) + '</p>' : '') + '</a>' + (act ? '<div class="svact">' + act + '</div>' : '') + '</article>';
  }
  function svBase() { return services.filter(function (s) { return !!s.archived === sv.arch; }); }
  function servicesView() {
    var arN = services.filter(function (s) { return s.archived; }).length;
    if (sv.arch && !arN) sv.arch = false;
    var head = '<div class="page">' + backLink('') + '<div class="phead"><h1><span class="ico">' + svg('services') + '</span>' + t(sv.arch ? 'sv_archive' : 's_services') + '</h1><div class="pact">' +
      (sv.arch ? '<button type="button" class="btn small" id="sarch">' + t('sv_back_active') + '</button>'
        : rw('<a class="btn small" href="#/services/new" id="sadd2">+ ' + t('sv_add') + '</a>') + (arN ? '<button type="button" class="link" id="sarch">' + t('sv_archive') + ' (' + arN + ')</button>' : '')) + '</div></div>' + sFlashHtml();
    if (svState === '') return head + '<div class="splash"><p>' + t('loading') + '</p></div></div>';
    if (svState === 'error') return head + '<p class="msg">' + t('sv_error') + '</p></div>';
    if (!services.length) return head + '<p class="lead">' + t('sv_nodata') + '</p>' + rw('<p><a class="link" href="#/import-services">' + t('sv_load_file') + '</a></p>') + '</div>';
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
      '<p class="maprow"><a class="btn small" href="' + esc(SV().navUrl(q)) + '" target="_blank" rel="noopener">' + svg('pin') + t('sv_nav') + '</a>' + shareBtn(s, ' ghost') + (SV().coordsOk(s.coords) ? '<small class="mut">' + t('sv_by_coords') + '</small>' : '') + '</p></div>';
  }
  function serviceView(id) {
    var back = backLink('services');
    if (svState === '') return '<div class="page">' + back + '<div class="splash"><p>' + t('loading') + '</p></div></div>';
    var s = svById(id);
    if (!s) return '<div class="page">' + back + '<p class="lead">' + t('sv_none') + '</p></div>';
    function kv(label, html) { return '<div class="kv"><dt>' + label + '</dt><dd>' + (html || '<span class="mut">—</span>') + '</dd></div>'; }
    var editing = sEditId === id;
    var top = (s.legalName ? '<p class="svlegal big">' + esc(s.legalName) + '</p>' : '') + '<h1 class="dname">' + esc(s.name) + '</h1>' +
      (placeText(s) ? '<div class="chips">' + chip('', 'pin', placeText(s)) + '</div>' : '');
    if (editing) return '<div class="page vehicle">' + back + sFlashHtml() + top + sForm() + '</div>';
    return '<div class="page vehicle">' + back + sFlashHtml() + (s.archived ? sArchBanner(s) : '') + top +
      '<div class="svrate">' + (s.archived || !canEdit() ? starsRO(s.rating) : starsRW(s)) + '</div>' +
      rw('<p class="ebar"><button type="button" class="btn small" id="sebtn">' + t('e_edit') + '</button></p>') +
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
    keys.forEach(function (k) { patch[k] = n[k]; changes[k] = hp(scur(s, k), n[k]); });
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
          var c = hv(h.changes[k]);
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
    var back = backLink('services');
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
  function sArchBanner(s) { return '<div class="archbox"><b>' + t('sv_ar_banner') + '</b>' + rw('<button type="button" class="btn small" id="srestore">' + t('sv_ar_restore') + '</button>') + '</div>'; }
  function sArchBlock(s) { return s.archived || !canEdit() ? '' : '<p class="dz"><button type="button" class="btn danger small" id="searchive">' + t('sv_arch_btn') + '</button></p>'; }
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
      '<div id="impr"></div>' + backLink('services') + '</div>';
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
        return '<tr' + (good ? '' : ' class="bad"') + '><td>' + esc(impText(k)) + '</td><td>' + got + '</td><td>' + (has ? exp[k] : '—') + '</td><td>' + (has ? (good ? '✔' : '✖') : '') + '</td></tr>';
      });
      var html = '<h2>' + t('imp_report') + '</h2><div class="tablewrap"><table class="rep"><tr><th>' + t('imp_c1') + '</th><th>' + t('imp_c2') + '</th><th>' + t('imp_c3') + '</th><th></th></tr>' + rows.join('') + '</table></div>' +
        '<ul class="implist">' + ss.map(function (s) { return '<li><b>' + esc(s.name) + '</b> · ' + esc(countryText(s.country)) + (s.city ? ' · ' + esc(s.city) : '') + '</li>'; }).join('') + '</ul>';
      if (errs.length) html += '<p class="msg">' + t('imp_errors') + '</p><ul class="errs">' + errs.map(function (x) { return '<li>' + esc(impText(x)) + '</li>'; }).join('') + '</ul>';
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


  /* ---- części: wyszukiwarka po grupie aut, warianty, wspólna historia, hurtownie, karta części ---- */
  var parts = [], sups = [], pgroups = [], ptHist = [], ptLoad = { parts: '', suppliers: '', partGroups: '' }, unsubPt = [];
  var pt = { tab: 'search', group: '', q: '', hint: '', hintHtml: '', prz: false, all: false };
  var pEditId = null, pDraft = null, ptFlash = '', ptFlashNext = '', hEditId = null, hDraft = null;
  var PTFIELDS = ['name', 'type', 'number', 'producer', 'groups', 'offers', 'note', 'verify', 'przeglad'];
  var PTLBL = { name: 'pt_f_name', type: 'pt_f_type', number: 'pt_f_number', producer: 'pt_f_producer', groups: 'pt_f_groups', offers: 'pt_f_offers', note: 'pt_f_note', verify: 'pt_verify', przeglad: 'pt_prz', archived: 'l_archive', alt: 'pt_variants' };
  function PL() { return window.TSL_PARTS; }
  function ptState() {
    if (ptLoad.parts === 'error' || ptLoad.suppliers === 'error' || ptLoad.partGroups === 'error') return 'error';
    return ptLoad.parts === 'ok' && ptLoad.suppliers === 'ok' && ptLoad.partGroups === 'ok' ? 'ok' : '';
  }
  function startParts() {
    var fb = window.TSL_FB;
    if (unsubPt.length || !fb || !fb.fs) return;
    ['parts', 'suppliers', 'partGroups'].forEach(function (col) {
      unsubPt.push(fb.fs.onSnapshot(fb.fs.collection(fb.db, col), function (snap) {
        var list = snap.docs.map(function (x) { var d = x.data(); d.id = x.id; return d; });
        if (col === 'parts') parts = list; else if (col === 'suppliers') sups = list.sort(byOrder); else pgroups = list.sort(byOrder);
        ptLoad[col] = 'ok'; refreshParts();
      }, function () { ptLoad[col] = 'error'; refreshParts(); }));
    });
    unsubPt.push(fb.fs.onSnapshot(fb.fs.doc(fb.db, 'meta', 'partsHist'), function (d) {
      var x = d && d.exists && d.exists() ? d.data() : null;
      ptHist = x && Array.isArray(x.items) ? x.items : [];
      if (route() === 'parts' && pt.tab === 'search' && !PL().tidy(pt.q)) paintParts();
    }, function () {}));
  }
  function stopParts() { unsubPt.forEach(function (u) { u(); }); unsubPt = []; parts = []; sups = []; pgroups = []; ptHist = []; ptLoad = { parts: '', suppliers: '', partGroups: '' }; pEditId = null; pDraft = null; hEditId = null; hDraft = null; }
  function byOrder(a, b) { return (a.order == null ? 99 : a.order) - (b.order == null ? 99 : b.order) || String(a.name).localeCompare(String(b.name)); }
  function refreshParts() {
    if (!user) return;
    var r = route();
    if ((pEditId && (r === 'parts/' + pEditId || r === 'parts/new')) || (hEditId && r === 'parts/h/' + hEditId)) return;   // не стираем форму
    if (r === 'parts' && document.activeElement && document.activeElement.id === 'ptq') paintParts();   // не мешаем набирать
    else if (r.indexOf('parts') === 0) render();   // страницу импорта не перерисовываем: на ней отчёт и «Готово»
  }
  function supMap() { var m = {}; sups.forEach(function (s) { m[s.id] = s; }); return m; }
  function grById(id) { return pgroups.filter(function (x) { return x.id === id; })[0]; }
  function partById(id) { return parts.filter(function (x) { return x.id === id; })[0]; }
  function supById(id) { return sups.filter(function (x) { return x.id === id; })[0]; }
  function grShort(id) { var g = grById(id); return g ? (g.short || g.name) : id; }
  function livePartsIn(gid) { return parts.filter(function (p) { return !p.archived && PL().inGroup(p, gid); }); }
  function groupsText(p) {
    if (p.type === 'wyposazenie') return t('pt_wyp');
    var gs = (p.groups || []).filter(function (x) { return grById(x); });
    if (gs.length > 4 && gs.length >= pgroups.length - 1) return pgroups.length - gs.length === 1 ? t('pt_all_but').replace('{g}', grShort(pgroups.filter(function (x) { return gs.indexOf(x.id) < 0; })[0].id)) : t('pt_all_groups');
    return gs.map(grShort).join(' · ');
  }
  function supChip(o) {
    if (o && o.supplier) { var s = supById(o.supplier); return '<span class="sup s-' + esc(o.supplier) + '">' + esc(s ? s.name : o.supplier) + '</span>'; }
    return '<span class="sup other">' + esc(o && o.source || '—') + '</span>';
  }
  function ptDefaultGroup() {
    if (pt.group && (pt.group === 'all' || pt.group === 'wyp' || grById(pt.group))) return pt.group;
    var best = pgroups.slice().sort(function (a, b) { return livePartsIn(b.id).length - livePartsIn(a.id).length; })[0];
    pt.group = best ? best.id : 'all';
    return pt.group;
  }
  function ptFlashHtml() { return ptFlash ? '<p class="msg' + (ptFlash === 'e_err' ? '' : ' ok') + '" role="status">' + t(ptFlash) + '</p>' : ''; }

  function partsView() {
    var st = ptState(), head = '<div class="page">' + backLink('') + '<div class="phead"><h1><span class="ico">' + svg('parts') + '</span>' + t('s_parts') + '</h1>' +
      (st === 'ok' && parts.length && canEdit() ? '<div class="pact">' + (pt.tab === 'sup' ? '<a class="btn small" href="#/parts/h/new" id="ptaddh">+ ' + t('pt_add_sup') + '</a>' : '<a class="btn small" href="#/parts/new" id="ptadd">+ ' + t('pt_add') + '</a>') + '</div>' : '') + '</div>' + ptFlashHtml();
    if (st === '') return head + '<div class="splash"><p>' + t('loading') + '</p></div></div>';
    if (st === 'error') return head + '<p class="msg">' + t('pt_error') + '</p></div>';
    if (!parts.length) return head + '<p class="lead">' + t('pt_nodata') + '</p>' + rw('<p><a class="link" href="#/import-parts">' + t('pt_load_file') + '</a></p>') + '</div>';
    var tabs = '<div class="seg tabs ptabs" id="pttabs" role="group" aria-label="' + esc(t('s_parts')) + '"><button type="button" data-tab="search" aria-pressed="' + (pt.tab === 'search') + '">' + svg('search') + '<span>' + t('pt_tab_search') + '</span></button>' +
      '<button type="button" data-tab="sup" aria-pressed="' + (pt.tab === 'sup') + '">' + svg('store') + '<span>' + t('pt_tab_sup') + '</span><b>' + sups.length + '</b></button></div>';
    return head + '<p class="lead ptlead">' + t('d_parts_long') + '</p>' + tabs + (pt.tab === 'sup' ? supCardsHtml() : searchHtml()) + '</div>';
  }
  function searchHtml() {
    var gid = ptDefaultGroup();
    function gchip(id, label, n, cls) { return '<button type="button" class="gchip' + (cls || '') + '" data-g="' + esc(id) + '" aria-pressed="' + (gid === id) + '">' + esc(label) + '<small>' + n + '</small></button>'; }
    var chipsH = pgroups.map(function (g) { return gchip(g.id, g.short || g.name, livePartsIn(g.id).length); }).join('') +
      gchip('wyp', t('pt_wyp'), livePartsIn('wyp').length, ' wyp') + gchip('all', t('pt_all'), livePartsIn('all').length);
    return '<span class="pflabel" id="ptgl">' + t('pt_vehicle') + '</span><div class="gchips" id="ptgroups" role="group" aria-labelledby="ptgl">' + chipsH + '</div>' +
      '<div class="psbar"><label class="search">' + svg('search') + '<input id="ptq" type="search" autocomplete="off" enterkeyhint="search" placeholder="' + esc(t('pt_search_ph')) + '" aria-label="' + esc(t('pt_search')) + '"></label></div>' +
      '<div id="pthint" class="phint" role="status">' + (pt.hintHtml || '') + '</div><div id="ptbody"></div>';
  }
  function cap(s) { s = String(s || ''); return s.charAt(0).toUpperCase() + s.slice(1); }
  function gName(gid) { return gid === 'all' ? t('pt_in_all') : gid === 'wyp' ? t('pt_in_wyp') : t('pt_in_group').replace('{g}', grShort(gid)); }
  function offerRow(p, o, first, noEdit) {
    var s = o.supplier ? supById(o.supplier) : null, url = s ? PL().shopUrl(s, p.number) : '', nr = PL().tidy(p.number);
    var btns = (nr ? '<button type="button" class="btn small ghost" data-ptcopy="' + esc(p.id) + '" data-sup="' + esc(o.supplier || '') + '">' + svg('copy') + '<span>' + t('dr_copy') + '</span></button>' : '') +
      (url ? '<a class="btn small" href="' + esc(url) + '" target="_blank" rel="noopener" data-ptopen="' + esc(p.id) + '" data-sup="' + esc(o.supplier) + '">' + svg('ext') + '<span>' + esc(t('pt_open_in').replace('{s}', s.name)) + '</span></a>' : '') +
      (noEdit ? '' : '<a class="picon2" href="#/parts/' + esc(p.id) + '" aria-label="' + esc(t('pt_details') + ': ' + p.name) + '" title="' + esc(t('pt_details')) + '">' + svg(canEdit() ? 'edit' : 'doc') + '</a>');
    return '<div class="poff' + (first ? ' first' : '') + '"><div class="pnr">' + (nr ? esc(nr) : '<span class="mut">' + t('pt_nonum') + '</span>') + '</div>' +
      '<div class="pmeta">' + (p.producer ? '<span>' + esc(p.producer) + '</span>' : '') + supChip(o) + (p.verify ? chip('warn', 'alert', t('pt_verify')) : '') + (p.type === 'plyn' ? '<span class="chip ok">' + t('pt_type_plyn') + '</span>' : '') +
      (p.przeglad ? '<span class="chip">' + t('pt_prz') + '</span>' : '') + '</div><div class="pbtns2">' + btns + '</div></div>';
  }
  function clusterCard(c) {
    var p0 = c[0], rows = [], notes = [];
    c.forEach(function (p) {
      (p.offers && p.offers.length ? p.offers : [{ source: '—' }]).forEach(function (o) { rows.push(offerRow(p, o, rows.length === 0)); });
      if (p.note && notes.indexOf(p.note) < 0) notes.push(p.note);
    });
    return '<article class="pcard"><div class="pch"><h3 class="pname">' + esc(PL().clusterTitle(c)) + '</h3><span class="pgr">' + esc(groupsText(p0)) + '</span></div>' +
      (c.length > 1 ? '<span class="alttag">' + esc(t('pt_n_variants').replace('{n}', c.length)) + '</span>' : '') +
      '<div class="poffs">' + rows.join('') + '</div>' + notes.map(function (n) { return '<div class="pnote2">' + svg('doc') + '<span>' + esc(n) + '</span></div>'; }).join('') + '</article>';
  }
  function histHtml() {
    var items = ptHist.map(function (h) { var p = partById(h.p); return p && !p.archived ? { h: h, p: p } : null; }).filter(Boolean);
    if (!items.length) return '<h2>' + t('pt_hist') + '</h2><p class="mut">' + t('pt_hist_empty') + '</p>';
    return '<h2>' + t('pt_hist') + ' <span class="mut hcnt">' + esc(t('pt_hist_n').replace('{n}', items.length)) + '</span></h2><ul class="hlist">' + items.map(function (x) {
      var o = x.h.s ? { supplier: x.h.s } : (x.p.offers || [])[0];
      return '<li><button type="button" class="hli" data-hp="' + esc(x.p.id) + '"><span class="hn">' + esc(x.p.name) + '</span>' + supChip(o) +
        '<span class="hm"><span class="hnr">' + esc(x.p.number || '—') + '</span> · ' + esc(groupsText(x.p)) + '</span></button></li>';
    }).join('') + '</ul>';
  }
  function paintParts() {
    var out = document.getElementById('ptbody');
    if (!out) return;
    var gid = ptDefaultGroup(), q = PL().tidy(pt.q), sm = supMap(), prz = livePartsIn(gid).filter(function (p) { return p.przeglad; });
    if (pt.prz && !prz.length) pt.prz = false;
    var przBtn = prz.length && gid !== 'all' && gid !== 'wyp' ? '<button type="button" class="btn small ghost" id="ptprz" aria-pressed="' + pt.prz + '">' + svg('list') + esc(t('pt_prz_set').replace('{n}', prz.length)) + '</button>' : '';
    if (pt.prz) {
      var pc = PL().clusters(prz, gid, '', sm);
      out.innerHTML = '<div class="prz">' + przBtn + '</div><p class="count">' + esc(t('pt_prz_title').replace('{g}', grShort(gid))) + '</p><div class="pres">' + pc.map(clusterCard).join('') + '</div>';
      return;
    }
    if (!q) {
      var n = livePartsIn(gid).length, full = gid === 'wyp' || pt.all;   // «Wyposażenie» - сразу весь список, группа машин - по кнопке
      var allBtn = gid !== 'wyp' && n ? '<button type="button" class="btn small ghost" id="ptall" aria-expanded="' + !!pt.all + '">' + svg('list') + esc(t(pt.all ? 'pt_hide_all' : 'pt_show_all').replace('{n}', n)) + '</button>' : '';
      var list = full ? PL().clusters(parts, gid, '', sm).sort(function (a, b) { return PL().fold(PL().clusterTitle(a)).localeCompare(PL().fold(PL().clusterTitle(b))); }) : [];
      out.innerHTML = '<p class="phint">' + esc(t('pt_in_count').replace('{g}', cap(gName(gid))).replace('{n}', n)) + '</p>' + (przBtn || allBtn ? '<div class="prz">' + przBtn + allBtn + '</div>' : '') +
        (full ? '<div class="pres">' + list.map(clusterCard).join('') + '</div>' : histHtml());
      return;
    }
    var cl = PL().clusters(parts, gid, q, sm);
    if (cl.length) { out.innerHTML = '<p class="count">' + esc(t('pt_found').replace('{n}', cl.length).replace('{g}', gName(gid))) + '</p><div class="pres">' + cl.map(clusterCard).join('') + '</div>'; return; }
    var other = gid !== 'all' ? PL().clusters(parts, 'all', q, sm).length : 0;
    out.innerHTML = '<div class="pempty"><b>' + esc(t('pt_none').replace('{q}', q).replace('{g}', gName(gid))) + '</b><span>' + t('pt_none_hint') + '</span><div class="pbtns2">' +
      rw('<a class="btn small" href="#/parts/new" id="ptaddq">' + svg('plus') + t('pt_add') + '</a>') + (other ? '<button type="button" class="btn small ghost" data-g="all">' + esc(t('pt_search_all').replace('{n}', other)) + '</button>' : '') + '</div></div>';
  }
  // Номер машины в поиске: выбираем её группу. Машину без группы (например Movano bez nadwozia kurnik) можно сразу приписать к группе.
  function ptPlate(v) {
    var gid = PL().vehicleGroup(v, pgroups);
    if (gid) {
      pt.group = gid; pt.q = ''; pt.prz = false;
      pt.hintHtml = '<b>' + esc(v.plate) + '</b> → ' + esc((grById(gid) || {}).name || gid) + '. ' + esc(t('pt_plate_next'));
      render(); var q = document.getElementById('ptq'); if (q) q.focus();
      return true;
    }
    pt.hintHtml = '<span class="ptassign"><b>' + esc(v.plate) + '</b> (' + esc(v.makeModel || '') + ') ' + esc(t('pt_plate_nogroup')) + (!canEdit() ? '' : ' <select id="ptag" aria-label="' + esc(t('pt_f_groups')) + '">' + opt('', t('sv_pick'), '') +
      pgroups.map(function (g) { return opt(g.id, g.name, ''); }).join('') + '</select> <button type="button" class="btn small" id="ptagsave" data-plate="' + esc(v.plate) + '">' + t('pt_assign') + '</button>') + '</span>';
    var h = document.getElementById('pthint'); if (h) h.innerHTML = pt.hintHtml;
    return false;
  }
  function assignPlate(plate, gid) {
    var fb = window.TSL_FB, fs = fb.fs, g = grById(gid), b = fs.writeBatch(fb.db);
    if (!g) return;
    var pk = PL().plateKey(plate), plates = (g.plates || []).filter(function (x) { return PL().plateKey(x) !== pk; }).concat([plate]);
    pgroups.forEach(function (o) { if (o.id !== gid && (o.plates || []).some(function (x) { return PL().plateKey(x) === pk; })) b.update(fs.doc(fb.db, 'partGroups', o.id), { plates: o.plates.filter(function (x) { return PL().plateKey(x) !== pk; }) }); });
    b.update(fs.doc(fb.db, 'partGroups', gid), { plates: plates, updatedAt: fs.serverTimestamp(), updatedBy: user.email });
    b.commit().catch(function () { pt.hintHtml = '<span class="msg">' + esc(t('e_err')) + '</span>'; render(); });
    g.plates = plates;
    pt.group = gid; pt.q = ''; pt.hintHtml = '<b>' + esc(plate) + '</b> → ' + esc(g.name) + '. ' + esc(t('pt_plate_saved'));
    render();
  }
  function ptRemember(pid, sid) {
    var fb = window.TSL_FB, fs = fb && fb.fs;
    ptHist = PL().pushHist(ptHist, pid, sid, Date.now());
    if (fs && canEdit()) { var b = fs.writeBatch(fb.db); b.set(fs.doc(fb.db, 'meta', 'partsHist'), { items: ptHist, updatedAt: fs.serverTimestamp(), updatedBy: user.email }); b.commit().catch(function () {}); }
  }
  function bindParts() {
    var tb = document.getElementById('pttabs');
    if (!tb) return;
    tb.addEventListener('click', function (e) {
      var b = e.target && e.target.closest ? e.target.closest('[data-tab]') : null, k = b && b.getAttribute('data-tab');
      if (k && k !== pt.tab) { pt.tab = k; render(); }
    });
    ['ptgroups', 'pthint', 'ptbody', 'pthc'].forEach(function (x) { var el = document.getElementById(x); if (el) el.addEventListener('click', onPartsClick); });
    var q = document.getElementById('ptq');
    if (!q) return;
    q.value = pt.q;
    q.addEventListener('input', function () {
      pt.q = q.value; pt.prz = false;
      var v = PL().findVehicle(fleet, q.value);
      if (v) { q.value = ''; pt.q = ''; if (ptPlate(v)) return; }
      else if (pt.hintHtml) { pt.hintHtml = ''; document.getElementById('pthint').innerHTML = ''; }
      paintParts();
    });
    paintParts();
  }
  function onPartsClick(e) {
    var el = e.target && e.target.closest ? e.target : null;
    if (!el) return;
    var dc = el.closest('[data-copy]');
    if (dc) { copyText(dc.getAttribute('data-copy'), function (ok) { dc.textContent = t(ok ? 'sv_copied' : 'dr_copy_fail'); }); return; }
    var g = el.closest('[data-g]'), cp = el.closest('[data-ptcopy]'), op = el.closest('[data-ptopen]'), hp = el.closest('[data-hp]'), sq = el.closest('[data-sq]');
    if (g) { pt.group = g.getAttribute('data-g'); pt.prz = false; pt.all = false; pt.hintHtml = ''; render(); var q = document.getElementById('ptq'); if (q && pt.q) q.focus(); return; }
    if (el.closest('#ptprz')) { pt.prz = !pt.prz; paintParts(); return; }
    if (el.closest('#ptall')) { pt.all = !pt.all; paintParts(); return; }
    if (el.closest('#ptagsave')) { var s = document.getElementById('ptag'); if (s && s.value) assignPlate(el.closest('#ptagsave').getAttribute('data-plate'), s.value); return; }
    if (cp) {
      var p = partById(cp.getAttribute('data-ptcopy'));
      if (!p) return;
      copyText(PL().tidy(p.number), function (ok) { cp.innerHTML = svg(ok ? 'check' : 'alert') + '<span>' + t(ok ? 'sv_copied' : 'dr_copy_fail') + '</span>'; });
      ptRemember(p.id, cp.getAttribute('data-sup'));
      return;
    }
    if (op) {   // ссылка открывается сама (новая вкладка); номер заодно копируем, чтобы вставить, если поиск хуртовни не сработает
      var p2 = partById(op.getAttribute('data-ptopen'));
      if (p2) { copyText(PL().tidy(p2.number), function () {}); ptRemember(p2.id, op.getAttribute('data-sup')); }
      return;
    }
    if (hp) {
      var p3 = partById(hp.getAttribute('data-hp'));
      if (!p3) return;
      pt.group = p3.type === 'wyposazenie' ? 'wyp' : PL().inGroup(p3, pt.group) ? pt.group : (p3.groups || [])[0] || 'all';
      pt.q = PL().tidy(p3.number) || p3.name; pt.hintHtml = ''; render();
      return;
    }
    if (sq) { pt.tab = 'search'; pt.group = 'all'; pt.q = sq.getAttribute('data-sq'); pt.hintHtml = ''; render(); }
  }

  /* hurtownie: wizytówki */
  function supCardsHtml() {
    var mob = isMobile();
    return '<div class="hcards" id="pthc">' + sups.map(function (s) {
      var n = parts.filter(function (p) { return !p.archived && (p.offers || []).some(function (o) { return o.supplier === s.id; }); }).length;
      var c = (s.contacts || [])[0], ph = c && (c.phones || [])[0], web = PL().webUrl(s.web);
      var who = c && (c.name || ph || c.email) ? '<b>' + esc(c.name || '') + '</b>' + (c.role ? ' <span class="mut">' + esc(c.role) + '</span>' : '') +
        (ph ? '<div class="cph"><span class="phone">' + esc(SV().phoneShow(ph)) + '</span><span class="phact"><button type="button" class="btn small ghost" data-copy="' + esc(SV().cleanPhone(ph)) + '">' + t('dr_copy') + '</button>' +
          (mob ? '<a class="btn small" href="tel:' + esc(SV().cleanPhone(ph)) + '">' + t('dr_call') + '</a>' : '') + '</span></div>' : '') + (c.email ? '<a class="mail" href="mailto:' + esc(c.email) + '">' + esc(c.email) + '</a>' : '') : '';
      function kv(label, html, emptyKey) { return '<div class="kv"><dt>' + label + '</dt><dd>' + (html || '<span class="mut">' + t(emptyKey || 'pt_fill') + '</span>') + '</dd></div>'; }
      return '<article class="hcard"><div class="hch"><span class="hav sup s-' + esc(s.id) + '">' + esc(supIni(s.name)) + '</span><div><h3 class="pname">' + esc(s.name) + '</h3><span class="pgr">' +
        esc((s.note ? s.note.split('\n')[0] + ' · ' : '') + t('pt_n_parts').replace('{n}', n)) + '</span></div></div>' +
        '<dl class="kvs">' + kv(t('sv_web'), web ? '<a class="mail" href="' + esc(web) + '" target="_blank" rel="noopener">' + esc(web.replace(/^https?:\/\//, '')) + '</a>' : '') +
        kv(t('pt_client_no'), s.clientNo ? '<span class="pnr small">' + esc(s.clientNo) + '</span>' : '') + kv(t('pt_keeper'), who) + '</dl>' +
        '<div class="pbtns2"><button type="button" class="btn small ghost" data-sq="' + esc(s.name) + '">' + svg('list') + t('pt_sup_parts') + '</button>' + rw('<a class="btn small ghost" href="#/parts/h/' + esc(s.id) + '">' + svg('edit') + t('e_edit') + '</a>') + '</div></article>';
    }).join('') + '</div><p class="phint">' + t('pt_sup_other') + '</p>';
  }
  function supIni(n) { var w = String(n || '').match(/[A-ZĄĆĘŁŃÓŚŹŻ]/g); return (w && w.length > 1 ? w.slice(0, 2).join('') : String(n || '?').slice(0, 1)).toUpperCase(); }
  function supEditView(id) {
    var back = backLink('parts'), isNew = id === 'new', s = isNew ? { name: '', contacts: [] } : supById(id);
    if (ptState() === '') return '<div class="page">' + back + '<div class="splash"><p>' + t('loading') + '</p></div></div>';
    if (!s) return '<div class="page">' + back + '<p class="lead">' + t('pt_missing') + '</p></div>';
    if (hEditId !== id || !hDraft) {
      var c = (s.contacts || [])[0] || {};
      hEditId = id; hDraft = { name: s.name || '', web: s.web || '', clientNo: s.clientNo || '', note: s.note || '', cname: c.name || '', crole: c.role || '', cphones: (c.phones || []).map(SV().phoneShow).join(', '), cemail: c.email || '' };
    }
    function f(k, label, extra, hint, cls) { return '<div class="field' + (cls ? ' ' + cls : '') + '"><label for="h_' + k + '">' + label + '</label><input id="h_' + k + '" data-k="' + k + '" type="text" autocomplete="off" value="' + esc(hDraft[k]) + '"' + (extra || '') + '>' + (hint ? '<small class="mut">' + hint + '</small>' : '') + '</div>'; }
    return '<div class="page">' + back + ptFlashHtml() + '<h1 class="dname">' + esc(isNew ? t('pt_sup_new') : s.name) + '</h1><div class="eform" id="hform">' +
      '<section class="esec"><h2>' + t('pt_sup_main') + '</h2>' + f('name', t('sv_name')) + f('clientNo', t('pt_client_no')) + f('web', t('sv_web'), ' inputmode="url"', '', 'wide') +
      '<div class="field wide"><label for="h_note">' + t('pt_f_note') + '</label><textarea id="h_note" data-k="note" rows="3">' + esc(hDraft.note) + '</textarea><small class="mut">' + t('pt_sup_note_hint') + '</small></div></section>' +
      '<section class="esec"><h2>' + t('pt_keeper') + '</h2>' + f('cname', t('sv_c_name')) + f('crole', t('sv_c_role')) + f('cphones', t('sv_c_phones'), ' inputmode="tel"', t('pt_c_phones_hint')) + f('cemail', t('sv_c_email'), ' inputmode="email"') + '</section>' +
      '<p id="hmsg" class="msg" role="alert"></p><div class="ebtns"><button type="button" class="btn" id="hsave">' + t(isNew ? 'pt_add_sup' : 'e_save') + '</button><button type="button" class="link" id="hcancel">' + t('e_cancel') + '</button></div></div></div>';
  }
  function supNext() {
    var d = hDraft, L = SV(), T = PL().tidy, c = { name: T(d.cname), role: T(d.crole), phones: L.phoneList(d.cphones).map(PL().plPhone), email: T(d.cemail) };
    return { name: T(d.name), web: T(d.web), clientNo: T(d.clientNo), note: multi(d.note), contacts: c.name || c.role || c.email || c.phones.length ? [c] : [] };
  }
  function bindSupEdit(id) {
    var isNew = id === 'new', form = document.getElementById('hform'), s = isNew ? null : supById(id);
    if (!form || (!isNew && !s)) return;
    function on(e) { var k = e.target && e.target.getAttribute && e.target.getAttribute('data-k'); if (k) hDraft[k] = e.target.value; }
    form.addEventListener('input', on); form.addEventListener('change', on);
    document.getElementById('hcancel').addEventListener('click', function () { hEditId = null; hDraft = null; pt.tab = 'sup'; location.hash = '#/parts'; });
    document.getElementById('hsave').addEventListener('click', function () {
      var n = supNext(), m = document.getElementById('hmsg'), L = SV(), fb = window.TSL_FB, fs = fb.fs, key = function (x) { return PL().fold(x).replace(/[^a-z0-9]/g, ''); };
      function bad(k) { m.textContent = t(k); }
      if (!n.name) return bad('sv_req_name');
      if (sups.some(function (x) { return x.id !== id && key(x.name) === key(n.name); })) return bad('pt_sup_dup');
      if (n.web && !PL().webUrl(n.web)) return bad('pt_req_web');
      if (n.contacts.length && n.contacts[0].phones.some(function (p) { return !L.phoneOk(p); })) return bad('sv_req_phone');
      if (n.contacts.length && n.contacts[0].email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(n.contacts[0].email)) return bad('sv_req_email');
      var b = fs.writeBatch(fb.db);
      try {
        if (isNew) {
          var nid = PL().supId(n.name, sups);
          b.set(fs.doc(fb.db, 'suppliers', nid), Object.assign({}, n, { order: sups.reduce(function (mx, x) { return Math.max(mx, x.order == null ? 0 : x.order); }, -1) + 1, createdAt: fs.serverTimestamp(), createdBy: user.email }));
          b.set(fs.doc(fs.collection(fb.db, 'suppliers', nid, 'history')), { at: fs.serverTimestamp(), by: user.email, name: n.name, created: true, changes: {} });
          ptFlashNext = 'pt_sup_added';
        } else {
          var changes = {}, patch = {};
          Object.keys(n).forEach(function (k) { if (JSON.stringify(n[k]) !== JSON.stringify(s[k] === undefined ? (k === 'contacts' ? [] : '') : s[k])) { patch[k] = n[k]; changes[k] = hp(s[k] === undefined ? '' : s[k], n[k]); } });
          if (!Object.keys(patch).length) return bad('e_nochange');
          patch.updatedAt = fs.serverTimestamp(); patch.updatedBy = user.email;
          b.update(fs.doc(fb.db, 'suppliers', id), patch);
          b.set(fs.doc(fs.collection(fb.db, 'suppliers', id, 'history')), { at: fs.serverTimestamp(), by: user.email, name: n.name, changes: changes });
          ptFlashNext = 'e_saved';
        }
      } catch (e) { return bad('e_err'); }
      hEditId = null; hDraft = null; pt.tab = 'sup';
      b.commit().catch(function () { ptFlash = 'e_err'; render(); });
      location.hash = '#/parts';
    });
  }

  /* karta części: podgląd, edycja, wariant, archiwum, historia */
  function partView(id) {
    var back = backLink('parts');
    if (ptState() === '') return '<div class="page">' + back + '<div class="splash"><p>' + t('loading') + '</p></div></div>';
    var p = partById(id);
    if (!p) return '<div class="page">' + back + '<p class="lead">' + t('pt_missing') + '</p></div>';
    if (pEditId === id) return '<div class="page">' + back + ptFlashHtml() + '<h1 class="dname">' + esc(p.name) + '</h1>' + partForm() + '</div>';
    var sib = p.alt ? parts.filter(function (x) { return x.alt === p.alt && x.id !== p.id && !x.archived; }) : [];
    function kv(label, html) { return '<div class="kv"><dt>' + label + '</dt><dd>' + (html || '<span class="mut">—</span>') + '</dd></div>'; }
    return '<div class="page vehicle ptpage">' + back + ptFlashHtml() + (p.archived ? '<div class="archbox"><b>' + t('pt_ar_banner') + '</b>' + rw('<button type="button" class="btn small" id="ptrestore">' + t('sv_ar_restore') + '</button>') + '</div>' : '') +
      '<h1 class="dname">' + esc(p.name) + '</h1><p class="lead">' + esc(t('pt_type_' + (p.type || 'czesc')) + ' · ' + groupsText(p)) + '</p>' +
      '<div class="poffs">' + (p.offers && p.offers.length ? p.offers : [{ source: '—' }]).map(function (o, i) { return offerRow(p, o, i === 0, true); }).join('') + '</div>' +
      (p.note ? '<div class="pnote2 pnbig">' + svg('doc') + '<span>' + esc(p.note) + '</span></div>' : '') +
      rw('<p class="ebar"><button type="button" class="btn small" id="ptebtn">' + svg('edit') + t('e_edit') + '</button>' + (p.archived ? '' : '<a class="btn small ghost" href="#/parts/new" id="ptvar">' + svg('plus') + t('pt_add_variant') + '</a>') + '</p>') +
      '<dl class="kvs">' + kv(t('pt_f_number'), p.number ? '<span class="pnr small">' + esc(p.number) + '</span>' : '') + kv(t('pt_f_producer'), esc(p.producer)) + kv(t('pt_f_groups'), esc(groupsText(p))) +
      kv(t('pt_variants'), sib.map(function (x) { return '<a class="dlink" href="#/parts/' + esc(x.id) + '">' + esc(x.name + (x.number ? ' — ' + x.number : '')) + '</a>'; }).join('<br>')) +
      kv(t('pt_src'), p.srcRows && p.srcRows.length ? esc(t('pt_src_rows').replace('{r}', p.srcRows.join(', '))) : '') + '</dl>' +
      '<details class="hist" id="pthist"><summary>' + t('h_title') + '</summary><div id="pthistbox" class="hbox"></div></details>' +
      (p.archived || !canEdit() ? '' : '<p class="dz"><button type="button" class="btn danger small" id="ptarch">' + t('pt_arch_btn') + '</button></p>') + '</div>';
  }
  function pDraftFrom(p) {
    return { name: p.name || '', type: p.type || 'czesc', number: p.number || '', producer: p.producer || '', groups: (p.groups || []).slice(), note: p.note || '', verify: !!p.verify, przeglad: !!p.przeglad,
      offers: (p.offers && p.offers.length ? p.offers : [{ supplier: (sups[0] || {}).id || '' }]).map(function (o) { return o.supplier ? { supplier: o.supplier, source: '' } : { supplier: '', source: o.source || '' }; }), alt: p.alt || '' };
  }
  function pNewDraft(base) {
    if (base) { var d = pDraftFrom(base); d.number = ''; d.producer = ''; d.note = ''; d.verify = false; d.altBase = base.id; return d; }
    var gid = ptDefaultGroup(), isW = gid === 'wyp';
    return { name: pt.q && !PL().findVehicle(fleet, pt.q) && !/\d{3,}/.test(pt.q) ? PL().tidy(pt.q) : '', type: isW ? 'wyposazenie' : 'czesc', number: /\d{3,}/.test(pt.q) ? PL().tidy(pt.q) : '', producer: '',
      groups: isW || gid === 'all' ? [] : [gid], note: '', verify: false, przeglad: false, offers: [{ supplier: (sups[0] || {}).id || '', source: '' }], alt: '' };
  }
  function pNext() {
    var d = pDraft, T = PL().tidy;
    return { name: T(d.name), type: d.type, number: T(d.number), producer: T(d.producer), groups: d.type === 'wyposazenie' ? [] : pgroups.map(function (g) { return g.id; }).filter(function (x) { return d.groups.indexOf(x) > -1; }),
      offers: d.offers.map(function (o) { return o.supplier ? { supplier: o.supplier } : { source: T(o.source) }; }).filter(function (o) { return o.supplier || o.source; }),
      note: multi(d.note), verify: !!d.verify, przeglad: !!d.przeglad };
  }
  function pCheck(n, selfId) {
    if (!n.name) return 'pt_req_name';
    if (!n.number && n.type !== 'wyposazenie') return 'pt_req_number';
    if (n.type !== 'wyposazenie' && !n.groups.length) return 'pt_req_groups';
    if (!n.offers.length) return 'pt_req_offer';
    var k = PL().nkey(n.number);
    if (k && parts.some(function (x) { return x.id !== selfId && !x.archived && PL().nkey(x.number) === k; })) return 'pt_dup';
    return '';
  }
  function partForm() {
    var d = pDraft, isNew = pEditId === 'new';
    function inp(k, label, extra, hint, cls) { return '<div class="field' + (cls ? ' ' + cls : '') + '"><label for="pf_' + k + '">' + label + '</label><input id="pf_' + k + '" data-k="' + k + '" type="text" autocomplete="off" value="' + esc(d[k]) + '"' + (extra || '') + '>' + (hint ? '<small class="mut">' + hint + '</small>' : '') + '</div>'; }
    var groupsH = d.type === 'wyposazenie' ? '<p class="mut wide">' + t('pt_wyp_nogroups') + '</p>' : '<div class="field wide"><span class="flabel">' + t('pt_f_groups') + '</span><div class="gpick">' +
      pgroups.map(function (g) { return '<label class="chk"><input type="checkbox" data-grp="' + esc(g.id) + '"' + (d.groups.indexOf(g.id) > -1 ? ' checked' : '') + '>' + esc(g.name) + '</label>'; }).join('') + '</div></div>';
    var offersH = d.offers.map(function (o, i) {
      return '<div class="orow"><select data-oi="' + i + '" data-ok="supplier" aria-label="' + esc(t('pt_f_offers')) + '">' + sups.map(function (s) { return opt(s.id, s.name, o.supplier); }).join('') + opt('', t('pt_other_src'), o.supplier) + '</select>' +
        (o.supplier ? '' : '<input type="text" data-oi="' + i + '" data-ok="source" value="' + esc(o.source) + '" placeholder="' + esc(t('pt_other_ph')) + '" aria-label="' + esc(t('pt_other_src')) + '">') +
        (d.offers.length > 1 ? '<button type="button" class="link" data-odel="' + i + '">' + t('sv_contact_del') + '</button>' : '') + '</div>';
    }).join('');
    return '<div class="eform" id="ptform">' + (d.altBase ? '<p class="lkban">' + svg('alert') + '<span>' + esc(t('pt_variant_of').replace('{n}', (partById(d.altBase) || {}).name || '')) + '</span></p>' : '') +
      '<section class="esec"><h2>' + t('pt_sec_main') + '</h2>' + inp('name', t('pt_f_name'), '', t('pt_name_hint'), 'wide') +
      '<div class="field"><label for="pf_type">' + t('pt_f_type') + '</label><select id="pf_type" data-k="type">' + PL().TYPES.map(function (x) { return opt(x, t('pt_type_' + x), d.type); }).join('') + '</select></div>' +
      inp('number', t('pt_f_number'), ' autocapitalize="characters"', t('pt_number_hint')) + inp('producer', t('pt_f_producer')) + groupsH + '</section>' +
      '<section class="esec"><h2>' + t('pt_f_offers') + '</h2><div class="wide orows">' + offersH + '</div><p class="wide"><button type="button" class="btn small ghost" id="ptoadd">+ ' + t('pt_offer_add') + '</button></p></section>' +
      '<section class="esec"><h2>' + t('pt_sec_notes') + '</h2><div class="field wide"><label for="pf_note">' + t('pt_f_note') + '</label><textarea id="pf_note" data-k="note" rows="3">' + esc(d.note) + '</textarea><small class="mut">' + t('pt_note_hint') + '</small></div>' +
      '<label class="chk wide"><input type="checkbox" data-kb="verify"' + (d.verify ? ' checked' : '') + '>' + t('pt_verify_long') + '</label>' +
      '<label class="chk wide"><input type="checkbox" data-kb="przeglad"' + (d.przeglad ? ' checked' : '') + '>' + t('pt_prz_long') + '</label></section>' +
      '<p id="ptmsg2" class="msg" role="alert"></p><div class="ebtns"><button type="button" class="btn" id="ptsave">' + t(isNew ? 'pt_save_new' : 'e_save') + '</button><button type="button" class="link" id="ptcancel">' + t('e_cancel') + '</button></div></div>';
  }
  function onPField(e) {
    var el = e.target;
    if (!el || !el.getAttribute) return;
    var k = el.getAttribute('data-k'), kb = el.getAttribute('data-kb'), gr = el.getAttribute('data-grp'), oi = el.getAttribute('data-oi');
    if (k) { var was = pDraft[k]; pDraft[k] = el.value; if (k === 'type' && e.type === 'change' && (was === 'wyposazenie') !== (el.value === 'wyposazenie')) render(); return; }
    if (kb) { pDraft[kb] = !!el.checked; return; }
    if (gr) { var i = pDraft.groups.indexOf(gr); if (el.checked && i < 0) pDraft.groups.push(gr); if (!el.checked && i > -1) pDraft.groups.splice(i, 1); return; }
    if (oi !== null && oi !== undefined && oi !== '') {
      var ok = el.getAttribute('data-ok'); pDraft.offers[+oi][ok] = el.value;
      if (ok === 'supplier' && e.type === 'change') render();
    }
  }
  function pHistRef(fb, id) { return fb.fs.doc(fb.fs.collection(fb.db, 'parts', id, 'history')); }
  function bindPartForm(p) {
    var form = document.getElementById('ptform');
    if (!form) return;
    form.addEventListener('input', onPField); form.addEventListener('change', onPField);
    form.addEventListener('click', function (e) { var d = e.target && e.target.getAttribute ? e.target.getAttribute('data-odel') : null; if (d !== null && d !== '') { pDraft.offers.splice(+d, 1); render(); } });
    document.getElementById('ptoadd').addEventListener('click', function () { pDraft.offers.push({ supplier: (sups[0] || {}).id || '', source: '' }); render(); });
    document.getElementById('ptcancel').addEventListener('click', function () {
      if (!window.confirm(t('e_confirm_cancel'))) return;
      pEditId = null; pDraft = null;
      if (p) render(); else location.hash = '#/parts';
    });
    document.getElementById('ptsave').addEventListener('click', function () { if (p) savePart(p); else addPart(); });
  }
  function pcur(p, k) { var v = p[k]; if (v === undefined) return k === 'groups' || k === 'offers' ? [] : k === 'verify' || k === 'przeglad' ? false : ''; return v; }
  function savePart(p) {
    var n = pNext(), fb = window.TSL_FB, fs = fb.fs, m = document.getElementById('ptmsg2'), er = pCheck(n, p.id);
    if (er) { m.textContent = t(er); return; }
    var patch = {}, changes = {};
    PTFIELDS.forEach(function (k) { if (JSON.stringify(n[k]) !== JSON.stringify(pcur(p, k))) { patch[k] = n[k]; changes[k] = hp(pcur(p, k), n[k]); } });
    if (!Object.keys(patch).length) { m.textContent = t('e_nochange'); return; }
    patch.updatedAt = fs.serverTimestamp(); patch.updatedBy = user.email;
    var b = fs.writeBatch(fb.db);
    b.update(fs.doc(fb.db, 'parts', p.id), patch);
    b.set(pHistRef(fb, p.id), { at: fs.serverTimestamp(), by: user.email, name: n.name, changes: changes });
    pEditId = null; pDraft = null; ptFlash = 'e_saved';
    b.commit().catch(function () { ptFlash = 'e_err'; render(); });
    render();
  }
  function addPart() {
    var n = pNext(), fb = window.TSL_FB, fs = fb.fs, er = pCheck(n, ''), btn = document.getElementById('ptsave');
    function bad(k) { var m = document.getElementById('ptmsg2'); if (m) m.textContent = t(k); }
    if (er) return bad(er);
    var id = PL().nextId(parts), ref = fs.doc(fb.db, 'parts', id), base = pDraft.altBase ? partById(pDraft.altBase) : null, alt = base ? (base.alt || 'alt-' + base.id) : '';
    btn.disabled = true;
    fs.getDoc(ref).then(function (x) {
      if (x.exists()) { btn.disabled = false; return bad('e_err'); }
      var b = fs.writeBatch(fb.db);
      b.set(ref, Object.assign({}, n, { alt: alt || null, archived: false, createdAt: fs.serverTimestamp(), createdBy: user.email }));
      b.set(pHistRef(fb, id), { at: fs.serverTimestamp(), by: user.email, name: n.name, created: true, changes: {} });
      if (base && !base.alt) { b.update(fs.doc(fb.db, 'parts', base.id), { alt: alt }); b.set(pHistRef(fb, base.id), { at: fs.serverTimestamp(), by: user.email, name: base.name, changes: { alt: ['', alt] } }); }
      pEditId = null; pDraft = null; ptFlashNext = 'pt_added';
      b.commit().catch(function () { ptFlash = 'e_err'; render(); });
      location.hash = '#/parts/' + id;
    }, function () { btn.disabled = false; bad('e_err'); });
  }
  function ptAddView() {
    var back = backLink('parts');
    if (ptState() === '') return '<div class="page">' + back + '<div class="splash"><p>' + t('loading') + '</p></div></div>';
    if (pEditId !== 'new' || !pDraft) { pEditId = 'new'; pDraft = pNewDraft(null); }
    return '<div class="page">' + back + '<h1>' + t(pDraft.altBase ? 'pt_add_variant' : 'pt_add_title') + '</h1>' + partForm() + '</div>';
  }
  function archivePart(p, on) {
    var fb = window.TSL_FB, fs = fb.fs;
    if (!window.confirm(t(on ? 'pt_arch_confirm' : 'sv_ar_restore_confirm').replace('{name}', p.name))) return;
    var b = fs.writeBatch(fb.db), del = fs.deleteField();
    b.update(fs.doc(fb.db, 'parts', p.id), on ? { archived: true, archivedAt: fs.serverTimestamp(), archivedBy: user.email, updatedAt: fs.serverTimestamp(), updatedBy: user.email }
      : { archived: false, archivedAt: del, archivedBy: del, updatedAt: fs.serverTimestamp(), updatedBy: user.email });
    b.set(pHistRef(fb, p.id), { at: fs.serverTimestamp(), by: user.email, name: p.name, changes: { archived: [!on, on] } });
    ptFlash = on ? 'pt_ar_done' : 'sv_ar_restored';
    b.commit().catch(function () { ptFlash = 'e_err'; render(); });
    render();
  }
  function ptValText(k, x) {
    if (k === 'groups') return (x || []).map(grShort).join(', ') || '—';
    if (k === 'offers') return (x || []).map(function (o) { return PL().supName(o, supMap()); }).join(', ') || '—';
    if (k === 'type') return t('pt_type_' + (x || 'czesc'));
    if (k === 'verify' || k === 'przeglad' || k === 'archived') return t(x ? 'pt_yes' : 'pt_no');
    return x === '' || x === undefined || x === null ? '—' : String(x);
  }
  function loadPtHistory(id) {
    var fb = window.TSL_FB, fs = fb.fs, box = document.getElementById('pthistbox');
    if (!box) return;
    box.textContent = t('loading');
    fs.getDocs(fs.query(fs.collection(fb.db, 'parts', id, 'history'), fs.orderBy('at', 'desc'), fs.limit(20))).then(function (snap) {
      var el = document.getElementById('pthistbox');
      if (!el) return;
      if (snap.empty) { el.textContent = t('pt_hist_import'); return; }
      el.innerHTML = snap.docs.map(function (x) {
        var h = x.data(), at = h.at && h.at.toDate ? h.at.toDate() : new Date();
        var items = h.created ? '<li>' + esc(t('pt_added')) + '</li>' : Object.keys(h.changes || {}).map(function (k) {
          var c = hv(h.changes[k]);
          return '<li><b>' + esc(t(PTLBL[k] || 'pt_f_note')) + ':</b> ' + esc(ptValText(k, c[0])) + ' → ' + esc(ptValText(k, c[1])) + '</li>';
        }).join('');
        return '<div class="he"><div class="hd">' + esc(new Intl.DateTimeFormat(lang, { dateStyle: 'medium', timeStyle: 'short' }).format(at)) + ' · ' + esc(h.by || '') + '</div><ul>' + items + '</ul></div>';
      }).join('');
    }, function () { var el = document.getElementById('pthistbox'); if (el) el.textContent = t('e_err'); });
  }
  function bindPart(id) {
    var p = partById(id);
    if (!p) return;
    if (pEditId === id) return bindPartForm(p);
    var page = document.querySelector('#view .page');
    if (page) page.addEventListener('click', onPartsClick);
    var eb = document.getElementById('ptebtn'), hd = document.getElementById('pthist'), va = document.getElementById('ptvar'), ar = document.getElementById('ptarch'), rs = document.getElementById('ptrestore');
    if (eb) eb.addEventListener('click', function () { pEditId = id; pDraft = pDraftFrom(p); ptFlash = ''; render(); });
    if (va) va.addEventListener('click', function () { pEditId = 'new'; pDraft = pNewDraft(p); });
    if (hd) hd.addEventListener('toggle', function () { if (hd.open) loadPtHistory(id); });
    if (ar) ar.addEventListener('click', function () { archivePart(p, true); });
    if (rs) rs.addEventListener('click', function () { archivePart(p, false); });
  }

  /* ---- однократный импорт części (z tabeli «Tabela») ---- */
  function importPartsView() {
    return '<div class="page"><h1><span class="ico">' + svg('parts') + '</span>' + t('pt_imp_title') + '</h1><p class="lead">' + t('pt_imp_desc') + '</p>' +
      '<p><label class="btn pick">' + t('imp_pick') + '<input id="impf" type="file" accept=".json,application/json" hidden></label></p>' +
      '<div id="impr"></div>' + backLink('parts') + '</div>';
  }
  function bindImportParts() {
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
      var data, L = PL(), fb = window.TSL_FB;
      try { data = JSON.parse(text); } catch (e) { return note('imp_file_err'); }
      var errs = L.validate(data);
      if (errs.length) { out.innerHTML = '<p class="msg">' + t('imp_errors') + '</p><ul class="errs">' + errs.map(function (x) { return '<li>' + esc(impText(x)) + '</li>'; }).join('') + '</ul>'; return; }
      var sum = L.summarize(data);
      out.innerHTML = '<h2>' + t('imp_report') + '</h2><div class="tablewrap"><table class="rep"><tr><th>' + t('imp_c1') + '</th><th>' + t('imp_c2') + '</th></tr>' +
        Object.keys(sum).map(function (k) { return '<tr><td>' + esc(impText(k)) + '</td><td>' + sum[k] + '</td></tr>'; }).join('') + '</table></div>';
      if (!fb || !fb.fs) return more('imp_err');
      fb.fs.getDoc(fb.fs.doc(fb.db, 'meta', 'importParts')).then(function (x) {
        if (x.exists() || parts.length) return more('pt_imp_already');
        out.insertAdjacentHTML('beforeend', '<p><button type="button" class="btn" id="impw">' + t('imp_write') + '</button></p><p id="impm" class="msg"></p>');
        document.getElementById('impw').addEventListener('click', function () { write(data); });
      }, function () { more('imp_err'); });
    }
    function write(data) {
      var fb = window.TSL_FB, fs = fb.fs, b = document.getElementById('impw'), m = document.getElementById('impm'), T = PL().tidy;
      if (!window.confirm(t('pt_imp_confirm').replace('{n}', data.parts.length))) return;
      b.disabled = true; m.className = 'msg'; m.textContent = t('imp_wait');
      var batch = fs.writeBatch(fb.db), now = fs.serverTimestamp();
      data.suppliers.forEach(function (s, i) {
        batch.set(fs.doc(fb.db, 'suppliers', s.id), { name: T(s.name), web: T(s.web), clientNo: T(s.clientNo), note: s.note || '', contacts: s.contacts || [], order: s.order == null ? i : s.order, createdAt: now, createdBy: user.email });
      });
      data.groups.forEach(function (gr, i) {
        batch.set(fs.doc(fb.db, 'partGroups', gr.id), { name: T(gr.name), short: T(gr.short), desc: T(gr.desc), plates: gr.plates || [], order: gr.order == null ? i : gr.order, createdAt: now });
      });
      data.parts.forEach(function (p) {
        batch.set(fs.doc(fb.db, 'parts', p.id), { name: T(p.name), type: p.type, number: T(p.number), producer: T(p.producer), groups: p.groups || [], offers: p.offers, alt: p.alt || null,
          note: p.note || '', verify: !!p.verify, przeglad: !!p.przeglad, archived: false, srcRows: p.srcRows || [], source: 'Tabela', createdAt: now, createdBy: user.email });
      });
      batch.set(fs.doc(fb.db, 'meta', 'importParts'), { done: true, count: data.parts.length, at: now });
      batch.commit().then(function () { m.className = 'msg ok'; m.innerHTML = esc(t('pt_imp_done')) + ' <a class="link" href="#/parts">' + esc(t('s_parts')) + ' →</a>'; },
        function () { b.disabled = false; m.className = 'msg'; m.textContent = t('imp_err'); });
    }
  }

  /* ---- протоколы выдачи и приёмки ---- */
  // Последние протоколы и черновики слушаются вживую (их немного); архив грузится по месяцам по запросу.
  // Протокол не удаляется; правка завершённого ставит отметку «исправлено».
  var protos = [], prDrafts = [], prState = '', unsubP = null, unsubPD = null, prCache = {};
  var pf = null;          // открытая форма протокола
  var prList = {}, unsubPL = null;   // настроенный чек-лист (meta/protoList): { wydanie: [{k, t}], odbior: [...] }
  var held = null;        // форма, из которой ушли с несохранёнными данными: ждёт ответа на вопрос
  var pFlash = '', pFlashNext = '';
  var pa = { from: '', to: '', q: '', type: '', prob: false, list: [], state: '', wPlate: '', wDate: '', wOut: '' };
  function PR() { return window.TSL_PROTO; }
  function startProtocols() {
    var fb = window.TSL_FB, fs = fb && fb.fs;
    if (unsubP || !fs) return;
    unsubP = fs.onSnapshot(fs.query(fs.collection(fb.db, 'protocols'), fs.orderBy('at', 'desc'), fs.limit(30)), function (snap) {
      protos = snap.docs.map(function (x) { var p = x.data(); p.id = x.id; prCache[p.id] = p; return p; });
      prState = 'ok'; refreshProtocols();
    }, function () { prState = 'error'; refreshProtocols(); });
    unsubPL = fs.onSnapshot(fs.doc(fb.db, 'meta', 'protoList'), function (d) {
      prList = (d.exists() && d.data()) || {};
      var r = route();
      if (user && r.indexOf('protocols/') === 0 && r !== 'protocols/archive' && !/\/zl$/.test(r) && !(pf && pf.ed)) render();
    }, function () {});
    unsubPD = fs.onSnapshot(fs.query(fs.collection(fb.db, 'protocols'), fs.where('status', '==', 'draft')), function (snap) {
      prDrafts = snap.docs.map(function (x) { var p = x.data(); p.id = x.id; prCache[p.id] = p; return p; });
      refreshProtocols();
    }, function () {});
  }
  function stopProtocols() { if (unsubP) unsubP(); if (unsubPD) unsubPD(); if (unsubPL) unsubPL(); unsubP = unsubPD = unsubPL = null; prList = {}; dropLeave(); protos = []; prDrafts = []; prState = ''; prCache = {}; pf = null; }
  function refreshProtocols() {
    if (!user) return;
    var r = route();
    if (pf && r.indexOf('protocols/') === 0 && r !== 'protocols/archive') return;   // не стираем форму
    if (zl && r === 'protocols/' + zl.id + '/zl') return;   // не мешаем править zlecenie
    if (r === 'protocols' || (r.indexOf('protocols/') === 0 && r !== 'protocols/archive')) render();
  }
  function fmtAt(at) {
    if (!PR().isAt(at)) return '';
    var d = new Date(at);
    return new Intl.DateTimeFormat(lang, { day: 'numeric', month: 'short', year: 'numeric' }).format(d) + ', ' + at.slice(11, 16);
  }
  function kmText(n) { return n == null ? '' : new Intl.NumberFormat(lang).format(n) + ' km'; }
  function typeChip(type) { if (!type) return '<span class="ptype">—</span>'; return '<span class="ptype ' + (type === 'odbior' ? 'odb' : 'wyd') + '">' + t(type === 'odbior' ? 'p_odbior' : 'p_wydanie') + '</span>'; }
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
    var head = '<div class="page">' + backLink('') + '<div class="phead"><h1><span class="ico">' + svg('protocols') + '</span>' + t('s_protocols') + '</h1><div class="pact">' +
      rw('<a class="btn small" href="#/protocols/new">+ ' + t('p_new') + '</a>') + '<a class="link" href="#/protocols/archive">' + t('p_archive') + '</a></div></div>' + (pFlash ? '<p class="msg ok" role="status">' + t(pFlash) + '</p>' : '');
    if (prState === '') return head + '<div class="splash"><p>' + t('loading') + '</p></div></div>';
    if (prState === 'error') return head + '<p class="msg">' + t('e_err') + '</p></div>';
    var dr = PR().drafts(prDrafts), last = PR().latest(protos, 10);
    return head + (dr.length ? '<h2>' + t('p_drafts') + '</h2><div class="rows">' + dr.map(protoRow).join('') + '</div>' : '') +
      '<h2>' + t('p_latest') + '</h2>' + (last.length ? '<div class="rows">' + last.map(protoRow).join('') + '</div>' : '<p class="lead">' + t('p_none') + '</p>') +
      '<p><a class="btn small ghost" href="#/protocols/archive">' + t('p_archive_all') + '</a></p></div>';
  }

  // Форма: новый протокол, черновик или исправление завершённого.
  var DEF_REPAIRS = ['Olej + filtry', 'Hamulce sprawdzić/wymienić'];   // с этого начинается zlecenie в новой приёмке
  function newPf() { var x = { id: null, status: 'new', type: '', who: loadWho(), at: PR().atOf(new Date()), plate: '', vehicleId: '', driverId: '', driverTouched: false, mileage: '', items: {}, note: '', upd: null, makeAssigned: false, fuel: '', repairs: DEF_REPAIRS.map(function (z) { return { z: z, u: '' }; }) }; sig0(x); return x; }
  function pfFrom(p) {
    var x = { id: p.id, status: p.status, type: p.type || '', who: p.who || '', at: p.at || '', plate: p.plate || '', vehicleId: p.vehicleId || '', driverId: p.driverId || '', driverTouched: true,
      mileage: p.mileage == null ? '' : String(p.mileage), items: JSON.parse(JSON.stringify(p.items || {})), note: p.note || '', upd: null, makeAssigned: false,
      fuel: p.fuel || '', repairs: (function (r) { return r.length ? r : [{ z: '', u: '' }]; })(window.TSL_ZL.rowsFrom(p)), saved: p.list || null };
    sig0(x); return x;
  }
  // Отпечаток введённого: по нему понятно, есть ли что терять. У нового протокола тип, «кто» и время сами по себе не считаются.
  function sig(f) {
    var it = Object.keys(f.items).sort().map(function (k) { var v = f.items[k]; return v.s || (v.note || '').trim() ? k + ':' + (v.s || '') + ':' + (v.note || '') : ''; }).filter(Boolean);
    return JSON.stringify([f.id ? [f.type, f.who, f.at] : 0, f.plate.trim(), f.driverTouched ? f.driverId : '', f.mileage.trim(), it, f.note.trim(), f.fuel.trim(),
      f.repairs.map(function (r) { return [r.z, r.u]; }), !!(f.upd && f.upd.on), !!f.makeAssigned]);
  }
  function sig0(f) { f.sig = sig(f); }
  function dirty(f) { return !!f && sig(f) !== f.sig; }
  function formHash(f) { return '#/protocols/' + (f.id || 'new'); }
  function dropLeave() { held = null; var m = document.querySelector && document.querySelector('.pleave'); if (m && m.remove) m.remove(); }
  function askLeave() {
    var m = document.createElement('div'), edit = held.status === 'done';
    m.className = 'pleave';
    m.innerHTML = '<div class="pleave-box" role="alertdialog" aria-modal="true" aria-label="' + esc(t('p_leave_title')) + '"><h2>' + t('p_leave_title') + '</h2><p>' + t(edit ? 'p_leave_text_edit' : 'p_leave_text') + '</p>' +
      '<button type="button" class="btn" data-leave="save">' + t(edit ? 'p_leave_save' : 'p_save_draft') + '</button>' +
      '<button type="button" class="btn ghost" data-leave="drop">' + t('p_leave_discard') + '</button>' +
      '<button type="button" class="link" data-leave="back">' + t('p_leave_back') + '</button></div>';
    m.addEventListener('click', function (e) { var b = e.target.closest('[data-leave]'); if (b) leave(b.getAttribute('data-leave')); });
    document.body.appendChild(m);
  }
  function leave(what) {
    var f = held;
    dropLeave();
    if (!f || what === 'drop') return;
    pf = f;
    if (what === 'save') {
      var err = saveProto(f.status === 'done' ? 'edit' : 'draft', true);
      if (!err) return;
      pf.err = err;   // не сохранилось - возвращаемся в форму и показываем почему
    }
    if (location.hash === formHash(f)) render(); else location.hash = formHash(f);
  }
  // Свой чек-лист
  function listFor(type) { var c = prList[type]; return c && c.length ? PR().merge(type, c) : PR().items(type); }
  function curList() { return pf.status === 'done' ? PR().of({ type: pf.type, list: pf.saved }) : listFor(pf.type); }
  function itLabel(it) { return it.t || t(it.k) || it.k; }
  function edRow(x, i) {
    function b(a, icon, label, off) { return '<button type="button" class="picon" data-led="' + a + '" data-i="' + i + '" title="' + esc(t(label)) + '" aria-label="' + esc(t(label) + ' ' + (i + 1)) + '"' + (off ? ' disabled' : '') + '>' + icon + '</button>'; }
    return '<div class="pledrow"><span class="zno">' + (i + 1) + '.</span><input type="text" class="pled" data-led-t="' + i + '" maxlength="120" value="' + esc(x.v) + '" placeholder="' + esc(t('p_list_new_ph')) + '" aria-label="' + esc(t('p_list_new_ph') + ' ' + (i + 1)) + '" autocomplete="off">' +
      b('up', '↑', 'p_list_up', !i) + b('down', '↓', 'p_list_down', i === pf.ed.length - 1) + b('del', svg('close'), 'p_list_del') + '</div>';
  }
  function checkBlock() {
    if (!pf.type) return '<p class="lead">' + t('p_pick_type') + '</p>';
    var pen = pf.status === 'done' || pf.ed ? '' : '<button type="button" class="pledbtn" data-led="open" title="' + esc(t('p_list_edit')) + '" aria-label="' + esc(t('p_list_edit')) + '">' + svg('edit') + '</button>';
    var head = '<section class="esec"><h2>' + t('p_check') + pen + '</h2>';
    if (!pf.ed) return head + '<div class="pits wide">' + curList().map(itemRow).join('') + '</div></section>';
    return head + '<p class="mut wide">' + t('p_list_hint') + '</p><div class="pledrows wide">' + pf.ed.map(edRow).join('') + '</div>' +
      '<p class="wide"><button type="button" class="btn small ghost" data-led="add">' + svg('plus') + t('p_list_add') + '</button></p>' +
      '<p class="msg wide" id="pledmsg" role="alert"></p><div class="ebtns wide"><button type="button" class="btn small" data-led="save">' + t('p_list_save') + '</button>' +
      '<button type="button" class="btn small ghost" data-led="cancel">' + t('e_cancel') + '</button><button type="button" class="link" data-led="reset">' + t('p_list_reset') + '</button></div></section>';
  }
  function edFrom(list) { return list.map(function (it) { return { k: it.k, v: itLabel(it) }; }); }
  function onListEdit(el) {
    var a = el.getAttribute('data-led'), i = +el.getAttribute('data-i');
    if (a === 'open') pf.ed = edFrom(listFor(pf.type));
    else if (a === 'cancel') pf.ed = null;
    else if (a === 'reset') pf.ed = edFrom(PR().items(pf.type));
    else if (a === 'add') pf.ed.push({ k: 'c_' + Date.now().toString(36) + pf.ed.length, v: '' });
    else if (a === 'del') pf.ed.splice(i, 1);
    else if (a === 'up' || a === 'down') { var j = a === 'up' ? i - 1 : i + 1, x = pf.ed[i]; if (j >= 0 && j < pf.ed.length) { pf.ed[i] = pf.ed[j]; pf.ed[j] = x; } }
    else if (a === 'save') return saveList();
    render();
  }
  function saveList() {
    var list = [];
    pf.ed.forEach(function (x) {
      var v = one(x.v), o = { k: x.k };
      if (!v) return;
      if (v !== D.pl[x.k] && v !== D.en[x.k]) o.t = v;   // исходный текст не дублируем: он сам переводится PL/EN
      list.push(o);
    });
    if (!list.length) { var m = document.getElementById('pledmsg'); if (m) m.textContent = t('p_list_empty'); return; }
    var def = PR().items(pf.type), same = list.length === def.length && list.every(function (x, i) { return !x.t && x.k === def[i].k; });
    var fb = window.TSL_FB, fs = fb.fs, b = fs.writeBatch(fb.db), next = {};
    ['wydanie', 'odbior'].forEach(function (ty) { if (prList[ty]) next[ty] = prList[ty]; });
    if (same) delete next[pf.type]; else next[pf.type] = list;
    prList = next; pf.ed = null;
    b.set(fs.doc(fb.db, 'meta', 'protoList'), Object.assign({ updatedAt: fs.serverTimestamp(), updatedBy: user.email }, next));
    b.commit().catch(function () { var m = document.getElementById('pmsg'); if (m) m.textContent = t('e_err'); });
    render();
  }
  function pfVehicle() { return vById(pf.vehicleId); }
  function initUpd(v) {
    // местоположение подсказываем по типу: выдача - «W trasie», приёмка - «Baza» (можно изменить, например на ASO)
    pf.upd = { on: false, location: pf.type === 'wydanie' ? 'W trasie' : pf.type === 'odbior' ? 'Baza' : v.location || '', workStatus: v.workStatus || '' };   // дата выезда: см. updDep
  }
  // Дата выезда в протоколе - это дата водителя из протокола. Пока её не трогали, подставляется сама:
  // приёмка - его текущий план (прошедшая дата уже не план), выдача - пусто: водитель выехал, план выполнен.
  function planOf() { return driverDep(drById(pf.driverId)); }
  function updDep() {
    if (pf.upd.plannedDeparture !== undefined) return pf.upd.plannedDeparture;
    var x = planOf();
    return pf.type === 'odbior' && x >= PR().dateOf(pf.at) ? x : '';
  }
  function ownCar(v) { return pf.driverId === v.driverId || !!pf.makeAssigned; }   // авто протокола - его авто (или станет им)
  function updNo(v) { return ownCar(v) && (pf.upd.noDeparture !== undefined ? pf.upd.noDeparture : !!v.noDeparture && !updDep()); }
  function updHint(v) {
    var d = drById(pf.driverId), x = planOf(), out = [];
    if (!d) return '';
    if (pf.type === 'wydanie' && x && pf.upd.plannedDeparture === undefined) out.push(t('dep_was').replace('{date}', fmtDate(x)));
    out.push(t(ownCar(v) ? 'dep_own' : 'dep_other').replace('{name}', d.name).replace('{plate}', v.plate));
    return out.map(function (h) { return '<small class="mut">' + esc(h) + '</small>'; }).join('');
  }
  function itemRow(it) {
    var x = pf.items[it.k] || {}, s = x.s || '', locked = it.auto && pf.upd && pf.upd.on;
    var btn = function (val, icon) { return '<button type="button" class="pst ' + val + '" data-it="' + it.k + '" data-s="' + val + '" aria-pressed="' + (s === val || (locked && val === 'done')) + '"' + (locked ? ' disabled' : '') + '>' + svg(icon) + '<span>' + t('p_s_' + val) + '</span></button>'; };
    var note = s === 'problem' || it.text ? '<input type="text" class="pnote" data-note="' + it.k + '" value="' + esc(x.note || '') + '" placeholder="' + esc(t(s === 'problem' ? 'p_problem_ph' : it.text)) + '" aria-label="' + esc(t(s === 'problem' ? 'p_problem_ph' : it.text)) + '">' : '';
    return '<div class="pit' + (s ? ' s-' + s : '') + '"><div class="pitl">' + esc(itLabel(it)) + (locked ? ' <small class="mut">(' + t('p_auto') + ')</small>' : '') + '</div><div class="psts">' + btn('done', 'check') + btn('na', 'minus') + btn('problem', 'alert') + '</div>' + note + '</div>';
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
      '<div class="field"><label for="p_km">' + t('p_km') + '</label><input id="p_km" data-f="mileage" type="text" inputmode="numeric" value="' + esc(pf.mileage) + '"><small class="msg" id="pkmw">' + esc(kmWarnText()) + '</small></div>' +
      (pf.type === 'odbior' ? '<div class="field"><label for="p_fuel">' + t('p_fuel') + '</label><input id="p_fuel" data-f="fuel" type="text" inputmode="decimal" autocomplete="off" value="' + esc(pf.fuel) + '" placeholder="' + esc(t('p_fuel_ph')) + '"></div>' : '') + '</section>';
    var list = checkBlock();
    var note = '<section class="esec"><div class="field wide"><label for="p_note">' + t('p_note') + '</label><textarea id="p_note" data-f="note">' + esc(pf.note) + '</textarea></div></section>';
    return '<div class="page" id="pform">' + backLink('protocols') + '<h1>' + title + '</h1>' +
      (editing ? '<p class="lead">' + t('p_edit_hint') + '</p>' : '') + head + list + note + (editing ? '' : carBlock(v)) + repairsBlock() +
      '<p id="pmsg" class="msg" role="alert">' + (pf.err ? t(pf.err) : '') + '</p><div class="ebtns pbtns">' +
      (editing ? '<button type="button" class="btn" id="psave">' + t('p_save_edit') + '</button>'
        : '<button type="button" class="btn" id="pdone">' + t('p_finish') + '</button><button type="button" class="btn ghost" id="pdraft">' + t('p_save_draft') + '</button>') +
      '<a class="link" href="#/protocols">' + t('e_cancel') + '</a></div></div>';
  }
  // Zlecenie naprawy (только приёмка): строки «что сделать» + «uwagi». Из них потом печатается zlecenie.
  function repRow(r, i) {
    return '<div class="zrow"><span class="zno">' + (i + 1) + '.</span>' +
      '<input type="text" class="zz" data-rz="' + i + '" value="' + esc(r.z) + '" placeholder="' + esc(t('p_zl_z')) + '" aria-label="' + esc(t('p_zl_z') + ' ' + (i + 1)) + '" autocomplete="off">' +
      '<input type="text" class="zu" data-ru="' + i + '" value="' + esc(r.u) + '" placeholder="' + esc(t('p_zl_u')) + '" aria-label="' + esc(t('p_zl_u') + ' ' + (i + 1)) + '" autocomplete="off">' +
      '<button type="button" class="picon zdel" data-rdel="' + i + '" title="' + esc(t('p_zl_del')) + '" aria-label="' + esc(t('p_zl_del') + ' ' + (i + 1)) + '">' + svg('close') + '</button></div>';
  }
  function repairsBlock() {
    if (pf.type !== 'odbior') return '';
    var max = window.TSL_ZL.MAX_ROWS;
    return '<section class="esec zsec"><h2>' + t('p_zl_title') + '</h2><p class="mut wide">' + t('p_zl_hint') + '</p><div class="zrows wide" id="zrows">' + pf.repairs.map(repRow).join('') + '</div>' +
      (pf.repairs.length < max ? '<p class="wide"><button type="button" class="btn small ghost" id="zadd">' + svg('plus') + t('p_zl_add') + '</button></p>' : '<p class="mut wide">' + t('p_zl_max').replace('{n}', max) + '</p>') + '</section>';
  }
  function kmChange(v) {
    var km = PR().km(pf.mileage);
    return km != null && km !== v.mileage ? t('p_km') + ': ' + (v.mileage != null ? kmText(v.mileage) : '—') + ' → ' + kmText(km) : '';
  }
  // Блок «Обновить карточку авто» и «Сделать закреплённым» - применяются только по отметке.
  function carBlock(v) {
    if (!v || !pf.type) return '';
    if (!pf.upd) initUpd(v);
    var u = pf.upd, nd = drById(pf.driverId);
    var ws = [['', t('ws_none')], ['repair', t('ws_repair')], ['service', t('ws_service')], ['ready', t('ws_ready')]];
    var asg = nd && nd.id !== v.driverId ? '<label class="chk wide"><input type="checkbox" id="p_assign"' + (pf.makeAssigned ? ' checked' : '') + '>' + esc(t('p_make_assigned').replace('{name}', nd.name).replace('{plate}', v.plate)) + '</label>' +
      (v.driverName ? '<small class="mut wide">' + esc(t('p_make_assigned_hint').replace('{name}', v.driverName)) + '</small>' : '') : '';
    return '<section class="esec"><h2>' + t('p_upd_title').replace('{plate}', esc(v.plate)) + '</h2>' +
      '<label class="chk wide"><input type="checkbox" id="p_upd"' + (u.on ? ' checked' : '') + '>' + t('p_upd_on') + '</label>' +
      (u.on ? '<p class="wide" id="pchg">' + esc(kmChange(v)) + '</p>' +
        '<div class="field"><label for="p_loc">' + t('l_loc') + '</label><input id="p_loc" data-u="location" type="text" list="pdl_loc" autocomplete="off" value="' + esc(u.location) + '">' + dlist('pdl_loc', 'location') + '</div>' +
        '<div class="field"><label for="p_ws">' + t('l_status') + '</label><select id="p_ws" data-u="workStatus">' + ws.map(function (o) { return opt(o[0], o[1], u.workStatus); }).join('') + '</select></div>' +
        '<div class="field"><label for="p_dep">' + t('l_dep') + '</label><input id="p_dep" data-u="plannedDeparture" type="date" value="' + esc(updNo(v) ? '' : updDep()) + '"' + (updNo(v) ? ' disabled' : '') + '>' +
        (ownCar(v) ? '<label class="chk"><input type="checkbox" data-u="noDeparture"' + (updNo(v) ? ' checked' : '') + '>' + t('dep_none') + '</label>' : '') + updHint(v) + '</div>' : '') + asg + '</section>';
  }
  function bindProtoForm() {
    function re() { render(); }
    var form = document.getElementById('pform');
    form.addEventListener('click', function (e) {
      var le = up(e.target, 'data-led');
      if (le) { if (!le.disabled) onListEdit(le); return; }
      if (e.target.closest && e.target.closest('#zadd')) { pf.repairs.push({ z: '', u: '' }); re(); focusRow(pf.repairs.length - 1); return; }
      var zd = up(e.target, 'data-rdel');
      if (zd) { pf.repairs.splice(+zd.getAttribute('data-rdel'), 1); if (!pf.repairs.length) pf.repairs.push({ z: '', u: '' }); re(); return; }
      var tb = up(e.target, 'data-type');
      if (tb) {
        var ty = tb.getAttribute('data-type');
        if (pf.type === ty) return;
        if (pf.type && Object.keys(pf.items).length && !window.confirm(t('p_type_change'))) return;
        pf.type = ty; pf.items = {}; pf.ed = null; if (pf.upd && !pf.upd.on) pf.upd = null;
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
      var lt = el.getAttribute('data-led-t');
      if (lt !== null && lt !== undefined && pf.ed) { if (pf.ed[+lt]) pf.ed[+lt].v = el.value; return; }
      if (n) { (pf.items[n] = pf.items[n] || {}).note = el.value; return; }
      var rz = el.getAttribute('data-rz'), ru = el.getAttribute('data-ru');
      if (rz !== null && pf.repairs[+rz]) { pf.repairs[+rz].z = el.value; return; }
      if (ru !== null && pf.repairs[+ru]) { pf.repairs[+ru].u = el.value; return; }
      if (u && pf.upd) { pf.upd[u] = el.type === 'checkbox' ? el.checked : el.value; return; }
      if (!f) return;
      if (f === 'mileage') { pf.mileage = el.value; var w = document.getElementById('pkmw'); if (w) w.textContent = kmWarnText(); var c2 = document.getElementById('pchg'); if (c2 && pfVehicle()) c2.textContent = kmChange(pfVehicle()); return; }
      if (f === 'plate') {
        pf.plate = el.value;
        var p = PR().plate(el.value), v = fleet.filter(function (x) { return !x.archived && PR().plate(x.plate) === p; })[0];
        if (v && v.id !== pf.vehicleId) { pickVehicle(v); re(); var km = document.getElementById('p_km'); if (km) km.focus(); }
        else if (!v && pf.vehicleId) { pf.vehicleId = ''; pf.upd = null; var c = document.getElementById('pcar'); if (c) c.innerHTML = ''; }
        return;
      }
      if (f === 'at' || f === 'note' || f === 'fuel') pf[f] = el.value;
    });
    form.addEventListener('change', function (e) {
      var el = e.target, f = el.getAttribute('data-f'), u = el.getAttribute('data-u');
      if (f === 'who') { pf.who = el.value; return; }
      if (f === 'driverId') { pf.driverId = el.value; pf.driverTouched = true; pf.makeAssigned = false; re(); return; }
      // здесь не перерисовываем всю форму: иначе пропадает первое нажатие на кнопку после ввода
      if (f === 'mileage') return;
      if (f === 'plate') { if (pf.plate && !pf.vehicleId) { var pc = document.getElementById('pcar'); if (pc) pc.innerHTML = '<p class="msg">' + t('p_no_car') + '</p>'; } return; }
      if (el.id === 'p_upd') { pf.upd.on = el.checked; re(); return; }
      if (el.id === 'p_assign') { pf.makeAssigned = el.checked; if (pf.upd && pf.upd.on) re(); return; }
      if (u && pf.upd) { pf.upd[u] = el.type === 'checkbox' ? el.checked : el.value; if (u === 'noDeparture') re(); }
    });
    // Enter в строке «что сделать» - сразу новая строка (быстро вписывать по очереди).
    form.addEventListener('keydown', function (e) {
      var el = e.target, rz = el && el.getAttribute && el.getAttribute('data-rz');
      if (e.key !== 'Enter' || rz === null || rz === undefined) return;
      e.preventDefault();
      var i = +rz;
      if (i === pf.repairs.length - 1 && pf.repairs.length < window.TSL_ZL.MAX_ROWS && (pf.repairs[i].z || '').trim()) { pf.repairs.push({ z: '', u: '' }); re(); }
      focusRow(Math.min(i + 1, pf.repairs.length - 1));
    });
    var dn = document.getElementById('pdone'), dr = document.getElementById('pdraft'), sv = document.getElementById('psave');
    if (dn) dn.addEventListener('click', function () { saveProto('done'); });
    if (dr) dr.addEventListener('click', function () { saveProto('draft'); });
    if (sv) sv.addEventListener('click', function () { saveProto('edit'); });
  }
  function focusRow(i) { var el = document.querySelector && document.querySelector('[data-rz="' + i + '"]'); if (el && el.focus) el.focus(); }
  function up(el, attr) { while (el && el.getAttribute && !el.getAttribute(attr)) el = el.parentNode; return el && el.getAttribute ? el : null; }
  function pickVehicle(v) {
    pf.vehicleId = v.id; pf.plate = v.plate; pf.upd = null; pf.makeAssigned = false;
    if (!pf.driverTouched) pf.driverId = PR().defaultDriver(pf.type, v);
  }
  function pfData() {
    var d = drById(pf.driverId), v = pfVehicle(), items = {};
    var list = pf.type ? curList() : [];
    list.forEach(function (it) {
      var x = pf.items[it.k];
      if (x && (x.s || (x.note || '').trim())) items[it.k] = { s: x.s || '', note: multi(x.note || '') };
    });
    var p = { type: pf.type, who: pf.who, at: pf.at, date: PR().dateOf(pf.at), month: PR().monthOf(pf.at), vehicleId: pf.vehicleId, plate: v ? v.plate : one(pf.plate),
      driverId: pf.driverId, driverName: d ? d.name : '', mileage: PR().km(pf.mileage), items: items, note: multi(pf.note) };
    // чек-лист сохраняется вместе с протоколом: потом его можно менять, старые протоколы не изменятся
    if (pf.type && (pf.status !== 'done' || pf.saved)) p.list = list.map(function (it) { var o = { k: it.k }; var s = it.t || (D.pl[it.k] ? '' : it.k); if (s) o.t = s; return o; });
    if (pf.type === 'odbior') {
      p.fuel = one(pf.fuel);
      p.repairs = pf.repairs.map(function (r) { return { z: one(r.z), u: one(r.u) }; }).filter(function (r) { return r.z || r.u; });
      // есть строки zlecenia, а пункт не отмечен - отмечаем «сделано»
      if (p.repairs.length && list.some(function (it) { return it.k === 'o_repair'; }) && !(items.o_repair && items.o_repair.s)) items.o_repair = { s: 'done', note: items.o_repair ? items.o_repair.note : '' };
    }
    var s = PR().summary(p); p.problems = s.problem; p.open = s.open;
    return p;
  }
  // stay: сохранить и остаться там, куда уже перешли (вопрос при уходе из формы). Возвращает ключ ошибки или undefined.
  function saveProto(mode, stay) {
    var fb = window.TSL_FB, fs = fb.fs, msg = document.getElementById('pmsg'), v = pfVehicle();
    function bad(k) { if (msg) msg.textContent = t(k); return k; }
    pf.err = '';
    // черновик можно сохранить с любой частью данных; всё обязательное проверяется при завершении
    if (mode !== 'draft' && !pf.type) return bad('p_req_type');
    if (mode !== 'draft' && !v) return bad('p_req_car');
    if (mode !== 'draft') {
      if (!pf.who) return bad('as_req_who');
      if (!PR().isAt(pf.at)) return bad('p_req_at');
      if (!drById(pf.driverId)) return bad('as_req_driver');
      if (PR().km(pf.mileage) == null) return bad('p_req_km');
      if (mode === 'done' && pf.upd && pf.upd.on && !updNo(v) && !depOk(updDep())) return bad('dep_req');
    }
    if (mode !== 'draft' && pf.mileage && PR().km(pf.mileage) == null) return bad('p_req_km');
    if (mode === 'draft' && !PR().isAt(pf.at)) pf.at = PR().atOf(new Date());
    var upd = mode === 'done' && pf.upd && pf.upd.on;
    if (upd && pf.type === 'odbior') pf.items.o_status = { s: 'done', note: (pf.items.o_status || {}).note || '' };
    var p = pfData(), ts = fs.serverTimestamp(), b = fs.writeBatch(fb.db);
    if (mode === 'done') {
      var open = curList().filter(function (it) { return !PR().st(p, it.k); }).map(function (it) { return '• ' + itLabel(it); });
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
          var u = pf.upd, own = ownCar(v), no = updNo(v), dep = no ? '' : updDep(), pd = drById(p.driverId);
          var loc = one(u.location);
          p.carUpdate = { mileage: p.mileage, location: loc, workStatus: u.workStatus, plannedDeparture: dep, noDeparture: no };
          if (p.mileage !== v.mileage) { ch.mileage = [v.mileage == null ? '' : v.mileage, p.mileage]; vu.mileage = p.mileage; vu.mileageAt = p.date; }
          if (loc !== (v.location || '')) { ch.location = [v.location || '', loc]; vu.location = loc; }
          if (u.workStatus !== (v.workStatus || '')) { ch.workStatus = [v.workStatus || '', u.workStatus]; vu.workStatus = u.workStatus; }
          writeDep(b, fb, pd, dep);   // дата - водителю; его авто покажет её само
          if (p.driverId === v.driverId) { depCh(v, dep, ch); if (v.plannedDeparture) vu.plannedDeparture = ''; }
          if (own && no !== !!v.noDeparture) { ch.noDeparture = [!!v.noDeparture, no]; vu.noDeparture = no; }
        }
        b.update(fs.doc(fb.db, 'vehicles', v.id), vu);
        if (Object.keys(ch).length) b.set(histRef(fb, v.id), { at: ts, by: user.email, plate: v.plate, proto: id, changes: ch });
        if (pf.makeAssigned && p.driverId !== v.driverId) protoAssign(b, fb, v, drById(p.driverId), p.date, p.who, upd ? dep : undefined);
      }
      if (pf.id) b.update(ref, p); else b.set(ref, p);
    }
    if (pf.who) saveWho(pf.who);
    if (mode === 'edit') { var loc = Object.assign({}, prCache[id], p, { editedAt: { toDate: function () { return new Date(); } } }); loc.id = id; prCache[id] = loc; }
    pFlashNext = mode === 'draft' ? 'p_saved_draft' : mode === 'edit' ? 'p_saved_edit' : 'p_saved_done';
    pf = null;
    b.commit().catch(function () { pFlash = 'e_err'; render(); });
    if (stay) { pFlash = pFlashNext; pFlashNext = ''; render(); return; }
    var to = mode === 'edit' ? '#/protocols/' + id : '#/protocols';
    if (location.hash === to) { pFlash = pFlashNext; pFlashNext = ''; render(); } else location.hash = to;
  }
  // Смена закреплённого водителя из протокола - то же, что «Сменить водителя» в карточке авто.
  function protoAssign(b, fb, v, nd, date, who, newDep) {
    var fs = fb.fs, ts = fs.serverTimestamp();
    if (!nd) return;
    var dep = newDep === undefined ? depAfter(nd, v) : newDep;
    if (v.driverId) {
      if (v.assignId) closeA(b, fb, v.assignId, date, who);
      if (drById(v.driverId)) b.update(fs.doc(fb.db, 'drivers', v.driverId), unlinkDriver(fs, drById(v.driverId)));
    }
    var ov = nd.vehicleId && nd.vehicleId !== v.id ? vById(nd.vehicleId) : null;
    if (nd.assignId && ov) closeA(b, fb, nd.assignId, date, who);
    if (ov) { b.update(fs.doc(fb.db, 'vehicles', ov.id), unlinkVehicle(fs, ov)); b.set(histRef(fb, ov.id), { at: ts, by: user.email, plate: ov.plate, changes: depCh(ov, '', { driverName: [ov.driverName || '', ''] }) }); }
    var ref = asRef(fb);
    b.set(ref, { vehicleId: v.id, plate: v.plate, driverId: nd.id, driverName: nd.name, from: date, fromUnknown: false, to: '', source: 'protocol', who: who, by: user.email, createdAt: ts });
    b.update(fs.doc(fb.db, 'vehicles', v.id), Object.assign({ driverId: nd.id, driverName: nd.name, assignId: ref.id, assignFrom: date }, depPatch(v, dep)));
    b.update(fs.doc(fb.db, 'drivers', nd.id), { vehicleId: v.id, plate: v.plate, assignId: ref.id, assignFrom: date, plannedDeparture: dep });
    b.set(histRef(fb, v.id), { at: ts, by: user.email, plate: v.plate, changes: depCh(v, dep, { driverName: [v.driverName || '', nd.name] }) });
  }

  // Просмотр завершённого протокола.
  function protoRead(p) {
    var d = drById(p.driverId), s = PR().summary(p);
    function kv(label, html) { return '<div class="kv"><dt>' + label + '</dt><dd>' + (html || '<span class="mut">—</span>') + '</dd></div>'; }
    var rows = PR().of(p).map(function (it) {
      var x = (p.items || {})[it.k] || {}, st = x.s || '';
      var icon = st === 'done' ? 'check' : st === 'na' ? 'minus' : st === 'problem' ? 'alert' : 'clock';
      return '<li class="pli s-' + (st || 'open') + '">' + svg(icon) + '<div><span>' + esc(itLabel(it)) + '</span><small class="mut"> · ' + t(st ? 'p_s_' + st : 'p_s_open') + '</small>' + (x.note ? '<div class="pln">' + esc(x.note) + '</div>' : '') + '</div></li>';
    }).join('');
    var trip = p.type === 'odbior' && p.tripFrom ? kv(t('p_trip'), esc([p.tripDays != null ? p.tripDays + ' ' + plural(p.tripDays, t('days')) : '', p.tripKm != null ? '+' + kmText(p.tripKm) : ''].filter(Boolean).join(' · ')) +
      ' <a href="#/protocols/' + esc(p.tripFrom) + '">' + t('p_trip_link') + '</a>') : '';
    var pair = p.type === 'wydanie' && p.odbiorId ? kv(t('p_odbior'), '<a href="#/protocols/' + esc(p.odbiorId) + '">' + esc(fmtAt(p.odbiorAt)) + '</a>') : '';
    var cu = p.carUpdate ? kv(t('p_car_updated'), esc([p.carUpdate.mileage != null ? kmText(p.carUpdate.mileage) : '', p.carUpdate.location || '', t(p.carUpdate.workStatus ? 'ws_' + p.carUpdate.workStatus : 'ws_none'),
      p.carUpdate.noDeparture ? t('dep_none') : p.carUpdate.plannedDeparture ? fmtDate(p.carUpdate.plannedDeparture) : ''].filter(Boolean).join(' · '))) : '';
    return '<div class="page">' + backLink('protocols') + (pFlash ? '<p class="msg ok" role="status">' + t(pFlash) + '</p>' : '') +
      '<div class="phead"><h1>' + typeChip(p.type) + ' <b class="plate">' + esc(p.plate) + '</b></h1><div class="pact">' + (p.type === 'odbior' && p.status === 'done' ? '<a class="btn small" id="pzl" href="#/protocols/' + esc(p.id) + '/zl">' + svg('doc') + t('p_zl_btn') + '</a>' : '') +
      (p.status === 'done' ? '<button type="button" class="btn small ghost" id="ppdf">' + svg('download') + 'PDF</button>' : '') +
      rw('<button type="button" class="btn small ghost" id="pedit">' + t('p_edit') + '</button>') + '</div></div><p id="ppmsg" class="msg" role="status"></p>' +
      (p.edited ? '<p class="mut">' + esc(t('p_edited').replace('{date}', p.editedAt && p.editedAt.toDate ? fmtAt(PR().atOf(p.editedAt.toDate())) : '')) + '</p>' : '') +
      '<dl class="kvs">' + kv(t('p_at'), esc(fmtAt(p.at))) + kv(t('p_plate'), '<a href="#/fleet/' + esc(p.vehicleId) + '"><b class="plate">' + esc(p.plate) + '</b></a>') +
      kv(t('as_driver'), p.driverId ? '<a href="#/drivers/' + esc(p.driverId) + '">' + esc(d ? d.name : p.driverName) + '</a>' : '') + kv(t('p_km'), esc(kmText(p.mileage))) +
      (p.type === 'odbior' ? kv(t('p_fuel'), esc(p.fuel ? p.fuel + ' ON' : '')) : '') +
      kv(t('as_who'), esc(p.who || '')) + trip + pair + cu + kv(t('p_note'), esc(p.note || '')) +
      (p.type === 'odbior' ? kv(t('p_zl_title'), (function (r) { return r.length ? '<ol class="zlist">' + r.map(function (x) { return '<li>' + esc(x.z) + (x.u ? ' <small class="mut">· ' + esc(x.u) + '</small>' : '') + '</li>'; }).join('') + '</ol>' : ''; })(window.TSL_ZL.rowsFrom(p))) : '') + '</dl>' +
      '<h2>' + t('p_check') + ' · ' + (s.done + s.na) + '/' + s.total + (s.problem ? ' · ' + s.problem + ' ' + plural(s.problem, t('p_problems_n')) : '') + '</h2><ul class="plist">' + rows + '</ul></div>';
  }
  function protoView(id) {
    if (id === 'new') { if (!pf || pf.id) pf = newPf(); return protoForm(); }
    var p = prCache[id];
    if (!p) { loadProto(id); return '<div class="page">' + backLink('protocols') + '<div class="splash"><p>' + t('loading') + '</p></div></div>'; }
    if (p.missing) return '<div class="page">' + backLink('protocols') + '<p class="msg">' + t('p_missing') + '</p></div>';
    if (!canEdit()) return protoRead(p);
    if (p.status === 'draft' && (!pf || pf.id !== id)) pf = pfFrom(p);
    if (pf && pf.id === id) return protoForm();
    return protoRead(p);
  }
  function loadProto(id) {
    var fb = window.TSL_FB;
    fb.fs.getDoc(fb.fs.doc(fb.db, 'protocols', id)).then(function (s) {
      var exists = typeof s.exists === 'function' ? s.exists() : s.exists;
      var p = exists ? s.data() : { missing: true }; p.id = id; prCache[id] = p;
      if (route().indexOf('protocols/' + id) === 0) render();
    }, function () { prCache[id] = { id: id, missing: true }; if (route().indexOf('protocols/' + id) === 0) render(); });
  }
  function bindProto(id) {
    if (pf && (id === 'new' || pf.id === id)) return bindProtoForm();
    var e = document.getElementById('pedit'), pd = document.getElementById('ppdf');
    if (pd) pd.addEventListener('click', function () { onePdf(prCache[id]); });
    if (e) e.addEventListener('click', function () { pf = pfFrom(prCache[id]); render(); });
  }

  /* ---- Zlecenie naprawy: проверка, просмотр листа A4, «Поделиться» и «Скачать PDF» ---- */
  // Поля здесь меняют только документ (протокол не меняется). Лист рисуется на canvas, PDF собирается в браузере.
  var zl = null, zlLogo = null, zlTimer = null;
  var ZLF = ['plate', 'date', 'make', 'km', 'fuel', 'driver', 'dep'];
  var ZLL = { plate: 'nr rejestracyjny', date: 'data przyjazdu', make: 'marka pojazdu', km: 'stan licznika (km)', fuel: 'tankowanie (ON)', driver: 'imię i nazwisko kierowcy', dep: 'planowany wyjazd' };
  function ZL() { return window.TSL_ZL; }
  function canShareFiles() {
    try { var n = window.navigator; return !!(n && n.share && n.canShare && typeof File === 'function' && n.canShare({ files: [new File(['x'], 'x.pdf', { type: 'application/pdf' })] })); } catch (e) { return false; }
  }
  function zlView(id) {
    var back = backLink('protocols/' + id), p = prCache[id];
    if (!p) { loadProto(id); return '<div class="page">' + back + '<div class="splash"><p>' + t('loading') + '</p></div></div>'; }
    if (p.missing || p.type !== 'odbior') return '<div class="page">' + back + '<p class="msg">' + t(p.missing ? 'p_missing' : 'zl_only_odbior') + '</p></div>';
    if (!zl || zl.id !== id) { var d = drById(p.driverId); zl = { id: id, d: ZL().data(p, vById(p.vehicleId), d ? d.name : ''), file: null, url: '', photos: [] }; if (!zl.d.rows.length) zl.d.rows.push({ z: '', u: '' }); }
    var f = ZLF.map(function (k) { return '<div class="field"><label for="zf_' + k + '">' + ZLL[k] + '</label><input id="zf_' + k + '" data-zf="' + k + '" type="text" autocomplete="off" value="' + esc(zl.d[k]) + '"></div>'; }).join('');
    var rows = zl.d.rows.map(function (r, i) {
      return '<div class="zrow"><span class="zno">' + (i + 1) + '.</span><input type="text" class="zz" data-zr="' + i + '" data-zk="z" value="' + esc(r.z) + '" aria-label="Zakres naprawy ' + (i + 1) + '">' +
        '<input type="text" class="zu" data-zr="' + i + '" data-zk="u" value="' + esc(r.u) + '" aria-label="Uwagi ' + (i + 1) + '"><button type="button" class="picon zdel" data-zrdel="' + i + '" aria-label="' + esc(t('p_zl_del')) + '">' + svg('close') + '</button></div>';
    }).join('');
    var share = canShareFiles();
    return '<div class="page zlpage">' + back + '<div class="phead"><h1><span class="ico">' + svg('doc') + '</span>Zlecenie naprawy · <b class="plate">' + esc(p.plate) + '</b></h1></div>' +
      zlActs(share, 'zlmsg') +
      '<div class="zlgrid"><div class="zlprev"><img id="zlimg" alt="Zlecenie naprawy ' + esc(p.plate) + '"><div id="zlpages" class="zlpages"></div></div>' +
      '<details class="zledit"' + (isMobile() ? '' : ' open') + '><summary>' + t('zl_edit') + '</summary><p class="mut">' + t('zl_edit_hint') + '</p><div class="zlf">' + f + '</div>' +
      '<h3>Zakres naprawy · Uwagi</h3><div class="zrows" id="zlrows">' + rows + '</div>' +
      (zl.d.rows.length < ZL().MAX_ROWS ? '<p><button type="button" class="btn small ghost" id="zladd">' + svg('plus') + t('p_zl_add') + '</button></p>' : '') + '</details></div>' +
      zlPhotosHtml() + zlActs(share, 'zlmsg2') + '</div>';
  }
  // Кнопки «Поделиться» / «Скачать PDF» - сверху и ещё раз внизу, под фото (закончил правки - сразу отправил).
  function zlActs(share, mid) {
    return '<div class="zlact">' + (share ? '<button type="button" class="btn" id="' + mid + '_s" data-zlact="share" disabled>' + svg('share') + t('zl_share') + '</button>' : '') +
      '<button type="button" class="btn' + (share ? ' ghost' : '') + '" id="' + mid + '_d" data-zlact="dl" disabled>' + svg('download') + t('zl_download') + '</button><span id="' + mid + '" class="msg zlm" role="status">' + t('zl_wait') + '</span></div>';
  }
  function zlMsg(txt, ok) { Array.prototype.forEach.call(document.querySelectorAll('.zlm'), function (m) { m.className = 'msg zlm' + (ok ? ' ok' : ''); m.textContent = txt; }); }
  function zlState(on) { Array.prototype.forEach.call(document.querySelectorAll('[data-zlact]'), function (b) { b.disabled = !on; }); }
  function zlFooter() { return ['Complex TSL Group sp. z o.o.'].concat(ours).join('  ·  '); }
  function zlLoadLogo() {
    if (zlLogo) return zlLogo;
    zlLogo = new Promise(function (ok) { var im = new Image(); im.onload = function () { ok(im); }; im.onerror = function () { ok(null); }; im.src = 'icons/logo.png'; });
    return zlLogo;
  }
  function jpegOf(c, q) {
    return new Promise(function (ok) { c.toBlob(function (b) { if (!b) return ok(null); b.arrayBuffer().then(function (x) { ok(new Uint8Array(x)); }, function () { ok(null); }); }, 'image/jpeg', q); });
  }
  // Лист zlecenia + страницы с фото (по 2 на лист) -> один PDF. seq отбрасывает устаревшие результаты, если правили быстро.
  function zlPaint() {
    var id = zl && zl.id, img = document.getElementById('zlimg');
    if (!img || !document.createElement) return;
    var seq = zl.seq = (zl.seq || 0) + 1;
    function live() { return zl && zl.id === id && zl.seq === seq; }
    var fonts = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('700 40px Inter'), document.fonts.load('500 40px Inter'), document.fonts.load('600 40px Inter')]).catch(function () {}) : Promise.resolve();
    Promise.all([zlLoadLogo(), fonts]).then(function (r) {
      if (!live()) return;
      var Z = ZL(), canv = [], c = document.createElement('canvas'); c.width = Z.W; c.height = Z.H;
      Z.draw(c.getContext('2d'), zl.d, r[0], zlFooter());
      canv.push(c);
      var ph = zl.photos || [], np = Z.photoPages(ph.length);
      for (var i = 0; i < np; i++) {
        var pc = document.createElement('canvas'); pc.width = Z.W; pc.height = Z.H;
        Z.drawPhotos(pc.getContext('2d'), ph.slice(i * Z.PER_PAGE, (i + 1) * Z.PER_PAGE), { plate: zl.d.plate, date: zl.d.date, page: i + 1, pages: np, startNo: i * Z.PER_PAGE + 1 });
        canv.push(pc);
      }
      var cur = document.getElementById('zlimg'); if (cur) cur.src = c.toDataURL('image/jpeg', 0.85);
      var more = document.getElementById('zlpages');
      if (more) more.innerHTML = canv.slice(1).map(function (x, k) { return '<img src="' + x.toDataURL('image/jpeg', 0.6) + '" alt="' + esc(t('zl_ph_title') + ' ' + (k + 1)) + '">'; }).join('');
      return Promise.all(canv.map(function (x, k) { return jpegOf(x, k ? 0.85 : 0.9); })).then(function (jp) {
        if (!live() || jp.some(function (x) { return !x; })) return;
        var bytes = Z.pdf(jp.map(function (x) { return { jpeg: x, w: Z.W, h: Z.H }; })), name = Z.fileName(zl.d);
        zl.file = new File([bytes], name, { type: 'application/pdf' });
        if (zl.url) URL.revokeObjectURL(zl.url);
        zl.url = URL.createObjectURL(zl.file);
        zlState(true);
        var ovr = zl.d.rows.length > Z.MAX_ROWS;
        zlMsg(ovr ? t('p_zl_max').replace('{n}', Z.MAX_ROWS) : np ? t('zl_ph_pages').replace('{n}', 1 + np) : '', !ovr);
      });
    });
  }
  // Фото уменьшаем на устройстве (до 1800 px) - PDF остаётся лёгким для Messenger/WhatsApp.
  function zlPhoto(file) {
    return new Promise(function (ok, no) {
      if (!/^image\//.test(file.type || '')) return no(new Error('format'));
      var u = URL.createObjectURL(file), im = new Image();
      im.onload = function () {
        URL.revokeObjectURL(u);
        var s = window.TSL_PHOTO.fitSize(im.naturalWidth, im.naturalHeight, 1800), c = document.createElement('canvas');
        c.width = s.w; c.height = s.h; var x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, s.w, s.h); x.drawImage(im, 0, 0, s.w, s.h);
        var ts = window.TSL_PHOTO.fitSize(s.w, s.h, 240), tc = document.createElement('canvas'); tc.width = ts.w; tc.height = ts.h; tc.getContext('2d').drawImage(c, 0, 0, ts.w, ts.h);
        ok({ img: c, thumb: tc.toDataURL('image/jpeg', 0.7), cap: '' });
      };
      im.onerror = function () { URL.revokeObjectURL(u); no(new Error('format')); };
      im.src = u;
    });
  }
  function zlPhotosHtml() {
    var ph = zl.photos || [], max = ZL().MAX_PHOTOS;
    var th = ph.map(function (x, i) {
      return '<div class="zlth"><div class="zlthi"><img src="' + esc(x.thumb) + '" alt=""><span class="zlthn">' + (i + 1) + '</span>' +
        '<button type="button" class="picon zlthdel" data-zphdel="' + i + '" title="' + esc(t('zl_ph_del')) + '" aria-label="' + esc(t('zl_ph_del') + ' ' + (i + 1)) + '">' + svg('trash') + '</button></div>' +
        '<input type="text" data-zphcap="' + i + '" value="' + esc(x.cap) + '" placeholder="' + esc(t('zl_ph_cap')) + '" aria-label="' + esc(t('zl_ph_cap') + ' ' + (i + 1)) + '" autocomplete="off"></div>';
    }).join('');
    var add = ph.length < max ? '<button type="button" class="zlphadd" id="zlphadd" aria-label="' + esc(t('zl_ph_add')) + '">' + svg('plus') + svg('camera') + '<span>' + t('zl_ph_add') + '</span></button>' : '';
    return '<section class="zlph"><h2>' + svg('camera') + t('zl_ph_title') + (ph.length ? ' <small class="mut">(' + ph.length + '/' + max + ')</small>' : '') + '</h2><p class="mut">' + t('zl_ph_hint') + '</p>' +
      '<input type="file" id="zlpf" accept="image/*" multiple hidden><div class="zlphs">' + th + add + '</div><p id="zlphmsg" class="msg" role="status"></p></section>';
  }
  function zlSoon() { clearTimeout(zlTimer); zlState(false); zlTimer = setTimeout(zlPaint, 250); }
  function bindZl(id) {
    if (!zl || zl.id !== id || !document.getElementById('zlimg')) return;
    var page = document.querySelector('.zlpage');
    page.addEventListener('input', function (e) {
      var el = e.target, k = el.getAttribute('data-zf'), r = el.getAttribute('data-zr');
      if (k) { zl.d[k] = el.value; zlSoon(); return; }
      var pc = el.getAttribute('data-zphcap');
      if (pc !== null && zl.photos[+pc]) { zl.photos[+pc].cap = el.value; zlSoon(); return; }
      if (r !== null && zl.d.rows[+r]) { zl.d.rows[+r][el.getAttribute('data-zk')] = el.value; zlSoon(); }
    });
    var pfi = document.getElementById('zlpf');
    if (pfi) pfi.addEventListener('change', function () {
      var files = Array.prototype.slice.call(pfi.files || []), room = ZL().MAX_PHOTOS - zl.photos.length, msg = document.getElementById('zlphmsg'), zid = zl.id;
      pfi.value = '';
      if (!files.length) return;
      if (msg) { msg.className = 'msg'; msg.textContent = t('zl_wait'); }
      var skipped = files.length > room;
      Promise.all(files.slice(0, Math.max(0, room)).map(function (f) { return zlPhoto(f).catch(function () { return null; }); })).then(function (list) {
        if (!zl || zl.id !== zid) return;
        var bad = list.filter(function (x) { return !x; }).length;
        list.forEach(function (x) { if (x) zl.photos.push(x); });
        render();
        var m = document.getElementById('zlphmsg');
        if (m) m.textContent = bad ? t('zl_ph_err') : skipped ? t('zl_ph_max').replace('{n}', ZL().MAX_PHOTOS) : '';
      });
    });
    page.addEventListener('click', function (e) {
      if (e.target.closest('#zlphadd')) { if (pfi) pfi.click(); return; }
      var pd = up(e.target, 'data-zphdel');
      if (pd) { zl.photos.splice(+pd.getAttribute('data-zphdel'), 1); render(); return; }
      var del = up(e.target, 'data-zrdel');
      if (del) { zl.d.rows.splice(+del.getAttribute('data-zrdel'), 1); render(); return; }
      if (e.target.closest('#zladd')) { zl.d.rows.push({ z: '', u: '' }); render(); var l = document.querySelectorAll('#zlrows .zz'); if (l.length) l[l.length - 1].focus(); return; }
      if (e.target.closest('[data-zlact="dl"]') && zl.url) {
        var a = document.createElement('a'); a.href = zl.url; a.download = zl.file.name; document.body.appendChild(a); a.click(); a.remove();
        return;
      }
      if (e.target.closest('[data-zlact="share"]') && zl.file) {
        // share вызывается сразу по нажатию (файл готов заранее) - иначе Safari не разрешит
        window.navigator.share({ files: [zl.file], title: zl.file.name }).catch(function (err) {
          if (err && err.name === 'AbortError') return;
          zlMsg(t('zl_share_fail'), false);
        });
      }
    });
    zlPaint();
  }

  // Архив: протоколы за период «с … по …», поиск и фильтры, выгрузка; «кто был на авто в дату».
  function archiveView() {
    var pr = PR().presets(today());
    if (!pa.from && !pa.to) { pa.from = pr.month[0]; pa.to = pr.month[1]; }
    var plates = fleet.filter(function (x) { return !x.archived; }).map(function (x) { return '<option value="' + esc(x.plate) + '"></option>'; }).join('');
    return '<div class="page">' + backLink('protocols') + '<h1>' + t('p_archive') + '</h1>' +
      '<div class="pquick" id="pa_quick" role="group" aria-label="' + esc(t('p_period')) + '">' + quickHtml(pr) + '</div>' +
      '<div class="parch"><div class="field"><label for="pa_from">' + t('p_from') + '</label><input id="pa_from" type="date" value="' + esc(pa.from) + '"></div>' +
      '<div class="field"><label for="pa_to">' + t('p_to') + '</label><input id="pa_to" type="date" value="' + esc(pa.to) + '"></div>' +
      '<div class="field"><label for="pa_q">' + t('p_search') + '</label><input id="pa_q" type="search" value="' + esc(pa.q) + '"></div>' +
      '<div class="field"><label for="pa_t">' + t('p_type') + '</label><select id="pa_t">' + [['', t('p_all')], ['wydanie', t('p_wydanie')], ['odbior', t('p_odbior')]].map(function (o) { return opt(o[0], o[1], pa.type); }).join('') + '</select></div>' +
      '<label class="chk"><input type="checkbox" id="pa_p"' + (pa.prob ? ' checked' : '') + '>' + t('p_only_prob') + '</label></div>' +
      '<p class="count" id="pa_c"></p>' +
      '<div class="pexp"><button type="button" class="btn small ghost" data-exp="xlsx" disabled>' + svg('download') + 'Excel</button>' +
      '<button type="button" class="btn small ghost" data-exp="zip" disabled>' + svg('download') + t('ex_zip') + '</button>' +
      '<button type="button" class="btn small ghost" data-exp="pdf" disabled>' + svg('doc') + t('ex_one') + '</button><p id="exmsg" class="msg" role="status"></p></div>' +
      '<div class="rows" id="pa_l"></div>' +
      '<section class="esec pwho"><h2>' + t('p_who_title') + '</h2><div class="field"><label for="pw_p">' + t('p_plate') + '</label><input id="pw_p" type="text" list="pw_pl" autocomplete="off" value="' + esc(pa.wPlate) + '"><datalist id="pw_pl">' + plates + '</datalist></div>' +
      '<div class="field"><label for="pw_d">' + t('as_date') + '</label><input id="pw_d" type="date" value="' + esc(pa.wDate) + '"></div><div class="ebtns wide"><button type="button" class="btn small" id="pw_go">' + t('p_who_go') + '</button></div><div class="wide" id="pw_out">' + pa.wOut + '</div></section>' + rw(backupBlock()) + '</div>';
  }
  function quickHtml(pr) {
    return ['month', 'prev', 'year'].map(function (k) {
      return '<button type="button" class="gchip" data-per="' + k + '" aria-pressed="' + (pa.from === pr[k][0] && pa.to === pr[k][1]) + '">' + t('p_per_' + k) + '</button>';
    }).join('');
  }
  function paintArchive() {
    var l = document.getElementById('pa_l'), c = document.getElementById('pa_c');
    if (!l) return;
    expState();
    if (pa.state !== 'ok') { l.innerHTML = ''; c.textContent = t(pa.state === 'error' ? 'e_err' : pa.state === 'bad' ? 'p_per_bad' : 'loading'); return; }
    var list = PR().filter(pa.list, pa);
    c.textContent = t('p_found').replace('{n}', list.length).replace('{m}', pa.list.length);
    l.innerHTML = list.map(protoRow).join('') || '<p class="lead">' + t('p_none_period') + '</p>';
  }
  function loadArchive() {
    var fb = window.TSL_FB, fs = fb.fs, a = pa.from, z = pa.to;
    pa.list = [];
    if (!PR().periodOk(a, z)) { pa.state = 'bad'; paintArchive(); return; }
    pa.state = ''; paintArchive();
    fs.getDocs(fs.query(fs.collection(fb.db, 'protocols'), fs.where('date', '>=', a), fs.where('date', '<=', z))).then(function (snap) {
      if (pa.from !== a || pa.to !== z) return;   // пока грузилось, период сменили
      pa.list = snap.docs.map(function (x) { var p = x.data(); p.id = x.id; prCache[p.id] = p; return p; });
      pa.state = 'ok'; paintArchive();
    }, function () { if (pa.from === a && pa.to === z) { pa.state = 'error'; paintArchive(); } });
  }
  function bindArchive() {
    var fr = document.getElementById('pa_from'), to = document.getElementById('pa_to'), qk = document.getElementById('pa_quick');
    function changed() { qk.innerHTML = quickHtml(PR().presets(today())); loadArchive(); }
    fr.addEventListener('change', function () { pa.from = fr.value; changed(); });
    to.addEventListener('change', function () { pa.to = to.value; changed(); });
    qk.addEventListener('click', function (e) {
      var b = up(e.target, 'data-per'), x = b && PR().presets(today())[b.getAttribute('data-per')];
      if (x) { pa.from = fr.value = x[0]; pa.to = to.value = x[1]; changed(); }
    });
    document.getElementById('pa_q').addEventListener('input', function (e) { pa.q = e.target.value; paintArchive(); });
    document.getElementById('pa_t').addEventListener('change', function (e) { pa.type = e.target.value; paintArchive(); });
    document.getElementById('pa_p').addEventListener('change', function (e) { pa.prob = e.target.checked; paintArchive(); });
    document.getElementById('pw_go').addEventListener('click', whoWasOn);
    Array.prototype.forEach.call(document.querySelectorAll('[data-exp]'), function (b) { b.addEventListener('click', function () { doExport(b.getAttribute('data-exp')); }); });
    bindBackup();
    loadArchive();
  }

  /* ---- выгрузка протоколов: Excel, отдельные PDF в ZIP, один PDF для печати ---- */
  // Выгружается то, что показано в архиве (период + поиск + фильтры), без черновиков, от старых к новым.
  var exBusy = false, EX_MAX = 300;
  function PD() { return window.TSL_PDOC; }
  function itPL(it) { return it.t || D.pl[it.k] || it.k; }
  function expInfo(p) { var v = vById(p.vehicleId), d = drById(p.driverId); return { make: v ? v.makeModel || '' : '', driver: d ? d.name : p.driverName || '' }; }
  function expList() { return pa.state === 'ok' ? PD().chrono(PR().filter(pa.list, pa).filter(function (p) { return p.status === 'done'; })) : []; }
  function expState() { var off = exBusy || !expList().length; Array.prototype.forEach.call(document.querySelectorAll('[data-exp]'), function (b) { b.disabled = off; }); }
  function exSay(id, txt, ok) { var m = document.getElementById(id); if (m) { m.className = 'msg' + (ok ? ' ok' : ''); m.textContent = txt; } }
  function saveFile(data, name, type) {
    var a = document.createElement('a'), u = URL.createObjectURL(new Blob([data], { type: type }));
    a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(u); }, 30000);
  }
  // Страницы одного протокола -> JPEG. Холсты сразу освобождаем: на телефоне мало памяти.
  function protoJpegs(p) {
    var fonts = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('400 30px Inter'), document.fonts.load('700 30px Inter')]).catch(function () {}) : Promise.resolve();
    return Promise.all([zlLoadLogo(), fonts]).then(function (r) {
      var Z = ZL(), cs = PD().draw(function () { var c = document.createElement('canvas'); c.width = Z.W; c.height = Z.H; return c; }, PD().data(p, itPL, expInfo(p)), r[0], zlFooter());
      return Promise.all(cs.map(function (c) { return jpegOf(c, 0.85); })).then(function (j) {
        cs.forEach(function (c) { c.width = c.height = 0; });
        if (j.some(function (x) { return !x; })) throw new Error('canvas');
        return j.map(function (x) { return { jpeg: x, w: Z.W, h: Z.H }; });
      });
    });
  }
  function onePdf(p) {
    var b = document.getElementById('ppdf');
    b.disabled = true; exSay('ppmsg', t('zl_wait'), true);
    protoJpegs(p).then(function (pg) { saveFile(ZL().pdf(pg), PD().base(p) + '.pdf', 'application/pdf'); b.disabled = false; exSay('ppmsg', ''); }, function () { b.disabled = false; exSay('ppmsg', t('ex_err')); });
  }
  function doExport(kind) {
    var list = expList(), files = PD().names(list), name = 'Protokoly_' + pa.from + '_' + pa.to;
    if (exBusy || !list.length) return;
    if (kind === 'xlsx') {
      saveFile(window.TSL_ZIP.xlsx('Protokoły', PD().COLS, list.map(function (p, i) { return PD().row(p, itPL, expInfo(p), files[i]); })), name + '.xlsx', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
      exSay('exmsg', t('ex_done').replace('{n}', list.length), true);
      return;
    }
    if (list.length > EX_MAX) { exSay('exmsg', t('ex_many').replace('{n}', EX_MAX)); return; }
    exBusy = true; expState();
    var out = [], i = 0;
    function next() {
      if (i >= list.length) return null;
      exSay('exmsg', t('ex_busy').replace('{i}', i + 1).replace('{n}', list.length), true);
      return protoJpegs(list[i]).then(function (pg) {
        if (kind === 'zip') out.push({ name: files[i], data: ZL().pdf(pg) }); else out = out.concat(pg);
        i++; return next();
      });
    }
    Promise.resolve().then(next).then(function () {
      if (kind === 'zip') saveFile(window.TSL_ZIP.zip(out), name + '_PDF.zip', 'application/zip');
      else saveFile(ZL().pdf(out), name + '_druk.pdf', 'application/pdf');
      exBusy = false; expState(); exSay('exmsg', t('ex_done').replace('{n}', list.length), true);
    }).catch(function () { exBusy = false; expState(); exSay('exmsg', t('ex_err')); });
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

  /* ---- Ustawienia: полная копия, восстановление, аккаунты ---- */
  var rs = null;       // восстановление: { name, file, now, diff, sel: {раздел: true}, over, msg, ok }
  var bkAll = { photos: true, busy: false, msg: '', ok: false };
  var acc = { list: null, err: '', mail: '', role: 'view' };
  function BK() { return window.TSL_BACKUP; }
  function kindName(k) { return SECTIONS.indexOf(k) > -1 ? t('s_' + k) : k === 'vehicles' ? t('s_fleet') : t('bk_k_' + k); }
  function lastBackup() { try { return localStorage.getItem('tsl.backup') || ''; } catch (e) { return ''; } }
  // Снимки для карточек (photos/…_k) в копию не входят: приложение само делает их из больших фото.
  // Вся база одним чтением с сервера: из кэша нельзя, там может быть не всё.
  function readAll(photos) {
    var fb = window.TSL_FB, fs = fb.fs, docs = {};
    function take(q) { return fs.getDocsFromServer(q).then(function (s) { s.docs.forEach(function (x) { if (BK().kind(x.ref.path) && !/^photos\/.*_k$/.test(x.ref.path)) docs[x.ref.path] = BK().enc(x.data({ serverTimestamps: 'estimate' })); }); }); }
    return Promise.all(BK().COLS.concat(photos ? ['photos'] : []).map(function (c) { return take(fs.collection(fb.db, c)); }).concat([take(fs.collectionGroup(fb.db, 'history'))])).then(function () { return docs; });
  }
  function stampName() { return PR().atOf(new Date()).replace('T', '_').replace(':', '-'); }
  function saveCopy(docs, photos, name) {
    var f = BK().make(C.name, user.email, new Date().toISOString(), photos, docs);
    saveFile(JSON.stringify(f), name + stampName() + '.json', 'application/json');
    return Object.keys(docs).length;
  }
  function countsHtml(c) { return BK().ALL.filter(function (k) { return c[k]; }).map(function (k) { return esc(kindName(k)) + ': <b>' + c[k] + '</b>'; }).join(' · '); }
  function settingsView() {
    var last = lastBackup();
    var h = '<div class="page stpage" id="stpage">' + backLink('') + '<h1>' + t('st_title') + '</h1>' +
      '<section class="stsec"><h2>' + t('bk_all_title') + '</h2><p class="mut">' + t('bk_all_desc') + '</p>' +
      '<label class="chk"><input type="checkbox" id="bka_ph"' + (bkAll.photos ? ' checked' : '') + '>' + t('bk_all_photos') + '</label>' +
      '<p><button type="button" class="btn small" id="bka_go"' + (bkAll.busy ? ' disabled' : '') + '>' + svg('download') + t('bk_go') + '</button></p>' +
      '<p id="bka_msg" class="msg' + (bkAll.ok ? ' ok' : '') + '" role="status">' + bkAll.msg + '</p>' + (last ? '<p class="mut">' + esc(t('bk_last').replace('{date}', fmtAt(last))) + '</p>' : '') + '</section>';
    return h + (isAdmin() ? restoreHtml() + accountsHtml() : '') + oursHtml() + '</div>';
  }
  function restoreHtml() {
    var h = '<section class="stsec"><h2>' + t('rs_title') + '</h2><p class="mut">' + t('rs_desc') + '</p><p><input type="file" id="rs_f" accept=".json,application/json" hidden><button type="button" class="btn small ghost" id="rs_pick"' + (rs && rs.busy ? ' disabled' : '') + '>' + t('rs_pick') + '</button></p>';
    if (rs && rs.diff) {
      var d = rs.diff, n = rsPaths(), nm = rsPaths(true);
      h += '<p><b>' + esc(rs.name) + '</b><br><span class="mut">' + esc(t('rs_made').replace('{date}', fmtAt(PR().atOf(new Date(rs.file.at)))).replace('{by}', rs.file.by || '—')) + (rs.file.photos ? '' : ' · ' + t('rs_nophotos')) + '</span></p>' +
        '<div class="rstab"><table><thead><tr><th>' + t('rs_c_sec') + '</th><th>' + t('rs_c_file') + '</th><th>' + t('rs_c_miss') + '</th><th>' + t('rs_c_chg') + '</th></tr></thead><tbody>' +
        BK().ALL.filter(function (k) { return d.by[k].file; }).map(function (k) {
          var b = d.by[k];
          return '<tr><td><label class="chk"><input type="checkbox" data-rsk="' + k + '"' + (rs.sel[k] ? ' checked' : '') + '>' + esc(kindName(k)) + '</label></td><td>' + b.file + '</td><td>' + (b.missing || '—') + '</td><td>' + (b.changed || '—') + '</td></tr>';
        }).join('') + '</tbody></table></div>' +
        (d.changed.length ? '<label class="chk"><input type="checkbox" id="rs_over"' + (rs.over ? ' checked' : '') + '>' + t('rs_over') + '</label><p class="mut">' + t('rs_over_hint') + '</p>' : '') +
        '<div class="ebtns"><button type="button" class="btn small" id="rs_go"' + (n.length && !rs.busy ? '' : ' disabled') + '>' + esc(t('rs_go').replace('{n}', nm.length).replace('{m}', n.length - nm.length)) + '</button><button type="button" class="link" id="rs_no"' + (rs.busy ? ' disabled' : '') + '>' + t('e_cancel') + '</button></div>';
    }
    return h + '<p id="rs_msg" class="msg' + (rs && rs.ok ? ' ok' : '') + '" role="status">' + esc(rs && rs.msg || '') + '</p></section>';
  }
  function rsPaths(missOnly) {
    function on(p) { return rs.sel[BK().kind(p)]; }
    return rs.diff.missing.filter(on).concat(rs.over && !missOnly ? rs.diff.changed.filter(on) : []);
  }
  function accountsHtml() {
    function ropts(cur) { return ROLES.map(function (x) { return opt(x, t('ac_r_' + x), cur); }).join(''); }
    var rows = acc.list === null ? '<p class="mut">' + t('loading') + '</p>' : !acc.list.length ? '<p class="mut">' + t('ac_none') + '</p>' : acc.list.map(function (a) {
      var me = a.id === mailKey(user.email);
      return '<div class="acrow"><span class="acm">' + esc(a.id) + (me ? ' <small class="mut">(' + t('ac_me') + ')</small>' : '') + '</span><select data-acr="' + esc(a.id) + '" aria-label="' + esc(t('ac_role') + ' ' + a.id) + '"' + (me ? ' disabled' : '') + '>' + ropts(a.role) + '</select>' +
        (me ? '' : '<button type="button" class="bdel" data-acd="' + esc(a.id) + '" title="' + esc(t('ac_del')) + '" aria-label="' + esc(t('ac_del') + ' ' + a.id) + '">' + svg('close') + '</button>') + '</div>';
    }).join('');
    return '<section class="stsec"><h2>' + t('ac_title') + '</h2><p class="mut">' + t('ac_desc') + '</p><div class="acrows">' + rows + '</div>' +
      '<form id="acf" class="acadd" novalidate><div class="field"><label for="ac_m">' + t('email') + '</label><input id="ac_m" type="email" autocomplete="off" value="' + esc(acc.mail) + '"></div>' +
      '<div class="field"><label for="ac_r">' + t('ac_role') + '</label><select id="ac_r">' + ropts(acc.role) + '</select></div><button type="submit" class="btn small">' + t('b_add') + '</button></form>' +
      '<p id="ac_msg" class="msg" role="alert">' + (acc.err ? t(acc.err) : '') + '</p><p class="mut">' + t('ac_first') + '</p></section>';
  }
  function stShow() { if (user && route() === 'settings') render(); }
  function loadAccounts() {
    var fb = window.TSL_FB, fs = fb.fs;
    fs.getDocs(fs.collection(fb.db, 'access')).then(function (s) {
      acc.list = s.docs.map(function (x) { return { id: x.id, role: x.data().role }; }).sort(function (a, b) { return a.id < b.id ? -1 : 1; }); stShow();
    }, function () { acc.list = []; acc.err = 'e_err'; stShow(); });
  }
  function accWrite(fn) {
    var fb = window.TSL_FB, fs = fb.fs, b = fs.writeBatch(fb.db);
    acc.err = ''; fn(b, fb, fs);
    b.commit().catch(function () { acc.err = 'e_err'; }).then(loadAccounts);
  }
  function setAccess(mail, x) { accWrite(function (b, fb, fs) { b.set(fs.doc(fb.db, 'access', mail), { role: x, updatedAt: fs.serverTimestamp(), updatedBy: user.email }); }); }
  function doFullBackup() {
    var ph = bkAll.photos;
    bkAll.busy = true; bkAll.ok = true; bkAll.msg = t('bk_all_busy'); stShow();
    readAll(ph).then(function (docs) {
      var n = saveCopy(docs, ph, 'kopia-tsl_');
      try { localStorage.setItem('tsl.backup', PR().atOf(new Date())); } catch (e) {}
      bkAll.busy = false; bkAll.msg = esc(t('bk_all_done').replace('{n}', n)) + '<br>' + countsHtml(BK().counts(docs)); stShow();
    }).catch(function () { bkAll.busy = false; bkAll.ok = false; bkAll.msg = t('bk_all_err'); stShow(); });
  }
  function rsFail(k) { rs = { msg: t(k), ok: false }; stShow(); }
  function pickRestore(f) {
    var rd = new FileReader();
    rs = { busy: true, msg: t('rs_reading'), ok: true }; stShow();
    rd.onerror = function () { rsFail('rs_bad'); };
    rd.onload = function () {
      var x; try { x = JSON.parse(rd.result); } catch (e) { return rsFail('rs_bad'); }
      var bad = BK().check(x);
      if (bad) return rsFail(bad);
      readAll(x.photos).then(function (now) {
        var d = BK().diff(x.docs, now), sel = {}, have = BK().counts(now);
        BK().ALL.forEach(function (k) { sel[k] = true; });
        if (have.board) sel.board = false;   // задачи и заметки обычно удалены нарочно - не возвращаем их без отметки
        rs = { name: f.name || '', file: x, now: now, diff: d, sel: sel, over: false, ok: true, msg: d.missing.length || d.changed.length ? '' : t('rs_same') };
        stShow();
      }).catch(function () { rsFail('bk_all_err'); });
    };
    rd.readAsText(f);
  }
  function doRestore() {
    var paths = rsPaths(), over = paths.length - rsPaths(true).length, fb = window.TSL_FB, fs = fb.fs, docs = rs.file.docs;
    if (!paths.length || !window.confirm(t(over ? 'rs_confirm_over' : 'rs_confirm').replace('{n}', paths.length - over).replace('{m}', over))) return;
    if (over) saveCopy(rs.now, rs.file.photos, 'kopia-przed-przywroceniem_');   // чтобы замену можно было отменить
    var bs = BK().batches(paths, docs, 300, 4e6), i = 0, done = 0;
    rs.busy = true; rs.ok = true;
    function next() {
      if (i >= bs.length) return null;
      rs.msg = t('rs_busy').replace('{i}', done).replace('{n}', paths.length); stShow();
      var b = fs.writeBatch(fb.db);
      bs[i].forEach(function (p) { b.set(fs.doc.apply(null, [fb.db].concat(p.split('/'))), BK().dec(docs[p], function (s, n) { return new fs.Timestamp(s, n); })); });
      return b.commit().then(function () { done += bs[i].length; i++; return next(); });
    }
    Promise.resolve().then(next).then(function () { rs = { msg: t('rs_done').replace('{n}', done), ok: true }; loadAccounts(); stShow(); },
      function () { rs = { msg: t('rs_err').replace('{i}', done).replace('{n}', paths.length), ok: false }; stShow(); });
  }
  function bindSettings() {
    var page = document.getElementById('stpage');
    if (!page) return;
    page.addEventListener('click', function (e) {
      var c = e.target.closest ? function (q) { return e.target.closest(q); } : function () { return null; }, x;
      if (c('#bka_go')) return doFullBackup();
      if (c('#ou_go')) return saveOurs();
      if (c('#rs_pick')) return document.getElementById('rs_f').click();
      if (c('#rs_go')) return doRestore();
      if (c('#rs_no')) { rs = null; return render(); }
      if ((x = c('[data-acd]'))) {
        var m = x.getAttribute('data-acd');
        if (window.confirm(t('ac_del_confirm').replace('{mail}', m))) accWrite(function (b, fb, fs) { b.delete(fs.doc(fb.db, 'access', m)); });
      }
    });
    page.addEventListener('change', function (e) {
      var el = e.target, k = el.getAttribute('data-rsk'), m = el.getAttribute('data-acr');
      if (el.id === 'bka_ph') bkAll.photos = el.checked;
      else if (el.id === 'rs_f') { var f = el.files && el.files[0]; el.value = ''; if (f) pickRestore(f); }
      else if (el.id === 'rs_over') { rs.over = el.checked; render(); }
      else if (k) { rs.sel[k] = el.checked; render(); }
      else if (m) setAccess(m, el.value);
      else if (el.id === 'ac_r') acc.role = el.value;
    });
    document.getElementById('ou_t').addEventListener('input', function (e) { oursDraft = e.target.value; });
    var f = document.getElementById('acf');
    if (!f) return;
    document.getElementById('ac_m').addEventListener('input', function (e) { acc.mail = e.target.value; });
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var m = mailKey(acc.mail);
      if (!/^[^\s@\/]+@[^\s@\/]+\.[^\s@\/]+$/.test(m)) { acc.err = 'ac_bad'; return render(); }
      if (m === mailKey(user.email)) { acc.err = 'ac_self'; return render(); }
      acc.mail = ''; setAccess(m, acc.role); acc.role = 'view';
    });
    if (acc.list === null) loadAccounts();
  }

  /* ---- «Назад»: стрелка на каждой странице, возврат на то же место списка ---- */
  // Каждая запись истории получает номер (tslI). Если перед нами есть своя запись, стрелка делает шаг назад
  // в истории (как кнопка «назад» телефона); если приложение открыли сразу на этой странице - идём в раздел выше.
  var navI = 1, curR = null, scrollMem = {}, touched = false;
  function backLink(to) {
    return '<p class="backrow"><a class="back" href="#/' + to + '" data-back="1">' + svg('back') + '<span>' + t('nav_back') + '</span></a></p>';
  }
  function hist() { try { return window.history && window.history.replaceState ? window.history : null; } catch (e) { return null; } }
  function stamp() {   // возвращает true, если это возврат к уже известной записи истории
    var h = hist(), st = h && h.state;
    if (st && st.tslI) { navI = st.tslI; return true; }
    navI = navI + 1;
    try { if (h) h.replaceState({ tslI: navI }, ''); } catch (e) {}
    return false;
  }
  function scrollY() { var d = document.documentElement; return window.pageYOffset || (d && d.scrollTop) || 0; }
  // Восстанавливаем прокрутку несколько раз: список может дорисоваться позже (данные из базы). Если человек сам
  // начал прокручивать - больше не трогаем.
  function restoreScroll(r, y, from) {
    touched = false;
    var marked = false;
    function mark() {
      if (marked || !from || !document.querySelector) return;
      var el = document.querySelector('#view [href="#/' + from + '"]');
      if (!el) return;
      marked = true;
      if (y == null && el.scrollIntoView) el.scrollIntoView({ block: 'center' });
      el.classList.add('seen'); setTimeout(function () { el.classList.remove('seen'); }, 2200);
    }
    [0, 80, 250, 600, 1200].forEach(function (ms) {
      setTimeout(function () {
        if (route() !== r) return;
        if (!touched && y != null) window.scrollTo(0, y);
        mark();
      }, ms);
    });
  }
  function closeLightbox() { var b = document.querySelector && document.querySelector('.lbox'); if (b && b.tslClose) b.tslClose(); }

  function render() {
    var r = route();
    document.documentElement.lang = lang;
    document.title = C.name + ' — ' + t('app');
    renderLang();
    renderTheme();
    paintBar();
    paintBell();
    document.body.classList.toggle('guest', !user);
    $out.hidden = !user;
    $out.setAttribute('aria-label', t('logout'));
    $out.title = t('logout');
    $view.className = user && (r === 'fleet' || r.indexOf('fleet/') === 0 || r === 'drivers' || r.indexOf('drivers/') === 0 || r === 'services' || r.indexOf('services/') === 0 || r.indexOf('protocols') === 0 || r.indexOf('parts') === 0) ? 'wide' : '';
    if (!user) {
      $nav.innerHTML = '';
      $view.innerHTML = user === undefined ? (failed ? failView() : splash()) : loginView();
      bindGuest();
      return;
    }
    renderNav(navId(r));
    if (!canEdit() && EDIT_ROUTES.test(r)) { $view.innerHTML = noAccessView(); return; }
    $view.innerHTML = (r === 'settings' ? settingsView() : r === 'import' ? importView() : r === 'link-drivers' ? linkView() : r === 'import-drivers' ? importDriversView() : r === 'drivers' ? driversView() : r === 'drivers/new' ? drAddView() : r.indexOf('drivers/') === 0 ? driverView(r.slice(8)) : r === 'fleet' ? fleetView() : r === 'fleet/new' ? addView() : r.indexOf('fleet/') === 0 ? vehicleView(r.slice(6)) : r === 'import-parts' ? importPartsView() : r === 'parts' ? partsView() : r === 'parts/new' ? ptAddView() : r.indexOf('parts/h/') === 0 ? supEditView(r.slice(8)) : r.indexOf('parts/') === 0 ? partView(r.slice(6)) : r === 'import-services' ? importServicesView() : r === 'services' ? servicesView() : r === 'services/new' ? svAddView() : r.indexOf('services/') === 0 ? serviceView(r.slice(9)) : r === 'protocols' ? protocolsView() : r === 'protocols/archive' ? archiveView() : /\/zl$/.test(r) ? zlView(r.slice(10, -3)) : r.indexOf('protocols/') === 0 ? protoView(r.slice(10)) : r ? section(r) : home()) + (dbState ? '<p class="sync">' + t('db_' + dbState) + (dbState === 'ok' && !canEdit() ? ' · ' + t('ac_r_' + role) : '') + '</p>' : '');
    if (r === '') bindHome();
    if (r === 'settings') bindSettings();
    if (r === 'import') bindImport();
    if (r === 'import-drivers') bindImportDrivers();
    if (r === 'link-drivers') bindLink();
    if (r === 'drivers') bindDrivers();
    if (r === 'drivers/new') bindDrAdd();
    else if (r.indexOf('drivers/') === 0) bindDriver(r.slice(8));
    if (r === 'import-services') bindImportServices();
    if (r === 'import-parts') bindImportParts();
    if (r === 'parts') bindParts();
    else if (r === 'parts/new') bindPartForm(null);
    else if (r.indexOf('parts/h/') === 0) bindSupEdit(r.slice(8));
    else if (r.indexOf('parts/') === 0) bindPart(r.slice(6));
    if (r === 'services') bindServices();
    if (r === 'services/new') bindSForm(null);
    else if (r.indexOf('services/') === 0) bindService(r.slice(9));
    if (r === 'protocols/archive') bindArchive();
    else if (/\/zl$/.test(r)) bindZl(r.slice(10, -3));
    else if (r.indexOf('protocols/') === 0) bindProto(r.slice(10));
    if (r === 'fleet') bindFleet();
    if (r === 'fleet/new') bindAdd();
    else if (r.indexOf('fleet/') === 0) { bindVehicle(r.slice(6)); bindEdit(r.slice(6)); }
  }

  $view.addEventListener('click', svCopy);
  $view.addEventListener('click', onShare);
  $out.innerHTML = svg('logout');
  $out.addEventListener('click', function () { if (window.TSL_FB) window.TSL_FB.signOut(); });
  if ($fbar) $fbar.addEventListener('click', function (e) {
    var a = e.target.closest('[data-now]');
    if (a) { e.preventDefault(); openNow(a.getAttribute('data-now')); }
  });
  if ($bell) {
    $bell.addEventListener('click', function () { if (bellOpen) closeBell(); else openBell(); });
    $bbox.addEventListener('click', function (e) { if (e.target.closest('a')) closeBell(); });
    if (document.addEventListener) {
      document.addEventListener('click', function (e) { if (bellOpen && e.target.closest && !e.target.closest('#bell') && !e.target.closest('#bellbox')) closeBell(); }, true);
      document.addEventListener('keydown', function (e) { if (bellOpen && e.key === 'Escape') { closeBell(); $bell.focus(); } });
      document.addEventListener('visibilitychange', function () { if (!document.hidden) paintBell(); });   // приложение не закрывали несколько дней
    }
  }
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
    clearTimeout(timer); failed = false; user = e.detail.user; role = savedRole();
    if (user) { startFleet(); startDrivers(); startServices(); startParts(); startProtocols(); startBoard(); startOurs(); } else { stopFleet(); stopDrivers(); stopServices(); stopParts(); stopProtocols(); stopBoard(); stopOurs(); dbState = ''; rs = null; acc = { list: null, err: '', mail: '', role: 'view' }; bkAll.msg = ''; }
    render();
  });
  window.addEventListener('tsl-role', function (e) { if (user) setRole(e.detail.role); });
  window.addEventListener('tsl-db', function (e) { dbState = e.detail.state; if (user) render(); });
  window.addEventListener('hashchange', function () {
    flash = flashNext; flashNext = ''; dFlash = dFlashNext; dFlashNext = ''; sFlash = sFlashNext; sFlashNext = ''; pFlash = pFlashNext; pFlashNext = ''; ptFlash = ptFlashNext; ptFlashNext = '';
    if (pEditId && route() !== 'parts/' + pEditId) { pEditId = null; pDraft = null; }
    if (hEditId && route() !== 'parts/h/' + hEditId) { hEditId = null; hDraft = null; }
    if (held && '#/' + route() === formHash(held)) { pf = held; dropLeave(); }
    if (pf && route() !== (pf.id ? 'protocols/' + pf.id : 'protocols/new')) {
      if (dirty(pf) && !held) { held = pf; held.ed = null; askLeave(); }
      pf = null;
    }
    if (zl && route() !== 'protocols/' + zl.id + '/zl') { if (zl.url) URL.revokeObjectURL(zl.url); zl = null; }
    if (sEditId && route() !== 'services/' + sEditId && !(sEditId === 'new' && route() === 'services/new')) { sEditId = null; sDraft = null; }
    if (dArchId && route() !== 'drivers/' + dArchId) { dArchId = null; dArchDraft = null; }
    if (dEditId && route() !== 'drivers/' + dEditId) { dEditId = null; dDraft = null; }
    if (archId && route() !== 'fleet/' + archId) { archId = null; archDraft = null; }
    if (editId && route() !== 'fleet/' + editId) { editId = null; draft = null; }
    unstash(); phForce = ''; closeBell();
    if (asg && route() !== 'fleet/' + asg.vid) asg = null;
    if (lk && route() !== 'link-drivers') lk = null;
    if (rs && !rs.busy && route() !== 'settings') rs = null;   // файл копии большой, в памяти его не держим
    if (route() !== 'settings') { acc.list = null; acc.err = ''; oursDraft = null; oursMsg = ''; }
    closeLightbox();
    var from = curR, back = stamp(), r = route();
    curR = r;
    render();
    // Возврат назад (или из карточки в её список через меню) - на прежнее место; в остальных случаях - наверх.
    var same = from != null && r !== '' && from.indexOf(r + '/') === 0;
    if ((back || same) && (scrollMem[r] != null || same)) restoreScroll(r, scrollMem[r], from);
    else window.scrollTo(0, 0);
    $view.focus({ preventScroll: true });
  });
  // Закрытие вкладки или обновление страницы: здесь может спросить только сам браузер
  window.addEventListener('beforeunload', function (e) { if (dirty(pf) || held) { e.preventDefault(); e.returnValue = ''; } });
  window.addEventListener('scroll', function () { if (curR != null) scrollMem[curR] = scrollY(); }, { passive: true });
  ['wheel', 'touchstart', 'keydown'].forEach(function (ev) { window.addEventListener(ev, function () { touched = true; }, { passive: true }); });
  $view.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('[data-back]') : null, h = hist();
    if (!a || !h || !(navI > 1)) return;   // первая страница сеанса - обычная ссылка на раздел выше
    e.preventDefault(); h.back();
  });
  (function () {
    var h = hist();
    try { if (h && 'scrollRestoration' in h) h.scrollRestoration = 'manual'; } catch (e) {}
    try { if (h) { if (h.state && h.state.tslI) navI = h.state.tslI; else h.replaceState({ tslI: 1 }, ''); } } catch (e) {}
    curR = route();
  })();
  var timer = setTimeout(function () { if (user === undefined) { failed = true; render(); } }, 10000);
  render();
  if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) navigator.serviceWorker.register('sw.js');
})();
