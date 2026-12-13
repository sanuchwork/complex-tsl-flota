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
    pin: '<path d="M12 21s7-6.2 7-11.5A7 7 0 005 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    wrench: '<path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
    filter: '<path d="M3 5h18l-7 8v6l-4-2v-4z"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13"/><path d="M3 6h.01M3 12h.01M3 18h.01"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>'
  };
  var $nav = document.getElementById('nav'), $view = document.getElementById('view'), $lang = document.getElementById('lang'), $out = document.getElementById('out');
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
    if (p[0] === 'fleet' && /^v\d+$/.test(p[1] || '')) return 'fleet/' + p[1];
    return h === 'import' || SECTIONS.indexOf(h) > -1 ? h : '';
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
    }).join('');
  }
  function tile(id) {
    return '<a class="tile" href="#/' + id + '"><span class="ico">' + svg(id) + '</span><b>' + t('s_' + id) + '</b><span class="desc">' + t('d_' + id) + '</span></a>';
  }
  function home() {
    var n = fleetState === 'ok' ? fleet.length : C.fleetCount, y = years();
    var since = t('sinceYear').replace('{y}', C.founded.split('-')[0]);
    return '<section class="hero"><div class="id"><img src="icons/emblem-white.png" alt=""><div><h1>' + C.name + '</h1><p>' + C.slogan + '</p></div></div>' +
      '<div class="stats"><div><div class="num">' + n + '</div><small>' + plural(n, t('cars')) + ' ' + t('inFleet') + '</small></div>' +
      '<div><div class="num">' + y + '</div><small>' + plural(y, t('years')) + ' ' + t('inBusiness') + '</small><small>' + since + '</small></div></div></section>' +
      '<div class="grid">' + SECTIONS.map(tile).join('') + '</div>';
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
  var fl = { q: '', open: false, sort: 'no', view: loadView(), f: {} };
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
  function stopFleet() { if (unsub) unsub(); unsub = null; fleet = []; fleetState = ''; }
  function refreshFleet() {
    if (!user) return;
    var r = route();
    if (r === 'fleet' && document.activeElement && document.activeElement.id === 'fq') paintFleet();   // не мешаем набирать поиск
    else if (r === '' || r.indexOf('fleet') === 0) render();
  }
  function chip(cls, icon, text) { return '<span class="chip ' + cls + '">' + svg(icon) + esc(text) + '</span>'; }
  function daysText(n) { return n + ' ' + plural(n, t('days')); }
  function inspChip(v) {
    var I = window.TSL_IMPORT, L = I.level(v.inspectionDue), n = I.days(v.inspectionDue), txt;
    if (L === 'none') return chip('', 'clock', t('f_insp') + ': —');
    txt = L === 'overdue' ? t('insp_over').replace('{n}', daysText(-n)) : n === 0 ? t('today') : t('insp_in').replace('{n}', daysText(n));
    return chip({ green: 'ok', yellow: 'warn', red: 'bad', overdue: 'over' }[L], L === 'overdue' || L === 'red' ? 'alert' : 'clock', t('f_insp') + ': ' + txt);
  }
  function adblueChip(v) { return v.adblue === 'ok' ? chip('ok', 'check', t('a_ok')) : chip('warn', 'alert', t('a_missing')); }
  function locChip(v) { return chip('', 'pin', v.location || '—'); }
  function statusChip(v) { return v.workStatus ? chip('', 'wrench', t('ws_' + v.workStatus)) : ''; }
  function chips(v) { return '<div class="chips">' + locChip(v) + statusChip(v) + adblueChip(v) + inspChip(v) + '</div>'; }
  function urgentBox(v) { return '<div class="urgent">' + svg('alert') + '<div><b>' + t('l_urgent') + '</b><p>' + esc(v.urgentNote) + '</p></div></div>'; }
  function driverText(v) { return v.driverName ? esc(v.driverName) : '<span class="mut">—</span>'; }
  function row(v) {
    return '<a class="row" href="#/fleet/' + v.id + '"><div class="r1"><b class="plate">' + esc(v.plate) + '</b><span class="mm">' + esc(v.makeModel) + '</span>' +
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
    var head = '<div class="page"><h1><span class="ico">' + svg('fleet') + '</span>' + t('s_fleet') + '</h1>';
    if (fleetState === '') return head + '<div class="splash"><p>' + t('loading') + '</p></div></div>';
    if (fleetState === 'error') return head + '<p class="msg">' + t('f_error') + '</p></div>';
    if (!fleet.length) return head + '<p class="lead">' + t('f_nodata') + '</p></div>';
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
      '<label class="fsel"><span>' + t('f_sort') + '</span><select id="fsort">' + opt('no', t('f_sort_no'), fl.sort) + opt('insp', t('f_sort_insp'), fl.sort) + '</select></label>' +
      chk('urgent', t('f_urgent')) + chk('nodriver', t('f_nodriver')) + '<button type="button" class="link" id="freset">' + t('f_reset') + '</button></div>';
    return head + bar + panel + '<p class="count" id="fcount"></p><div id="fl"></div></div>';
  }
  function syncView() {
    document.querySelectorAll('[data-view]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-view') === fl.view)); });
  }
  function paintFleet() {
    var out = document.getElementById('fl');
    if (!out) return;
    var F = window.TSL_FLEET, list = F.sorted(fleet.filter(function (v) { return F.matches(v, fl); }), fl.sort), n = 0;
    Object.keys(fl.f).forEach(function (k) { if (fl.f[k]) n++; });
    document.getElementById('fbadge').textContent = n ? String(n) : '';
    document.getElementById('fcount').textContent = t('f_count').replace('{n}', list.length).replace('{m}', fleet.length);
    out.className = fl.view === 'cards' ? 'cards' : 'rows';
    out.innerHTML = list.length ? list.map(fl.view === 'cards' ? card : row).join('') : '<p class="lead">' + t('f_empty') + '</p>';
  }
  function bindFleet() {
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
    syncView(); paintFleet();
  }
  function vehicleView(id) {
    var back = '<p><a class="back" href="#/fleet">' + t('s_fleet') + '</a></p>';
    if (fleetState === '') return '<div class="page">' + back + '<div class="splash"><p>' + t('loading') + '</p></div></div>';
    var v = fleet.filter(function (x) { return x.id === id; })[0];
    if (!v) return '<div class="page">' + back + '<p class="lead">' + t('f_empty') + '</p></div>';
    function dt(iso) { var p = iso.split('-').map(Number); return new Intl.DateTimeFormat(lang, { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(p[0], p[1] - 1, p[2])); }
    function kv(label, html) { return '<div class="kv"><dt>' + label + '</dt><dd>' + (html || '<span class="mut">—</span>') + '</dd></div>'; }
    var dep = v.noDeparture ? esc(t('dep_none')) : v.plannedDeparture ? esc(dt(v.plannedDeparture)) : '';
    return '<div class="page vehicle">' + back + (v.urgentNote ? urgentBox(v) : '') +
      '<div class="vh"><div class="phcol">' + bigPhoto(v) + photoControls(v) + '</div><div><h1 class="plate">' + esc(v.plate) + '</h1><p class="lead">' + esc(v.makeModel) + ' · ' + esc(BODY[v.bodyType] || '') + '</p>' + chips(v) + '</div></div>' +
      '<dl class="kvs">' + kv(t('l_driver'), esc(v.driverName)) + kv(t('l_fwd'), esc(v.forwarder)) + kv(t('l_loc'), esc(v.location)) +
      kv(t('l_status'), v.workStatus ? esc(t('ws_' + v.workStatus)) : '') + kv(t('l_dep'), dep) + kv('AdBlue', esc(t(v.adblue === 'ok' ? 'a_ok' : 'a_missing'))) +
      kv(t('l_insp'), v.inspectionDue ? esc(dt(v.inspectionDue)) : '') + kv(t('l_tacho'), esc(t('ts_' + v.tachoSeal))) + kv(t('l_parts'), esc(v.onboardParts)) +
      kv(t('l_notes'), esc(v.notes)) + kv(t('l_no'), esc(v.internalNo)) + '</dl></div>';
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

  function render() {
    var r = route();
    document.documentElement.lang = lang;
    document.title = C.name + ' — ' + t('app');
    renderLang();
    document.body.classList.toggle('guest', !user);
    $out.hidden = !user;
    $out.setAttribute('aria-label', t('logout'));
    $out.title = t('logout');
    $view.className = user && (r === 'fleet' || r.indexOf('fleet/') === 0) ? 'wide' : '';
    if (!user) {
      $nav.innerHTML = '';
      $view.innerHTML = user === undefined ? (failed ? failView() : splash()) : loginView();
      bindGuest();
      return;
    }
    renderNav(r.split('/')[0]);
    $view.innerHTML = (r === 'import' ? importView() : r === 'fleet' ? fleetView() : r.indexOf('fleet/') === 0 ? vehicleView(r.slice(6)) : r ? section(r) : home()) + (dbState ? '<p class="sync">' + t('db_' + dbState) + '</p>' : '');
    if (r === 'import') bindImport();
    if (r === 'fleet') bindFleet();
    if (r.indexOf('fleet/') === 0) bindVehicle(r.slice(6));
  }

  $out.innerHTML = svg('logout');
  $out.addEventListener('click', function () { if (window.TSL_FB) window.TSL_FB.signOut(); });
  $lang.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (b) setLang(b.getAttribute('data-lang'));
  });
  window.addEventListener('tsl-auth', function (e) {
    clearTimeout(timer); failed = false; user = e.detail.user;
    if (user) startFleet(); else { stopFleet(); dbState = ''; }
    render();
  });
  window.addEventListener('tsl-db', function (e) { dbState = e.detail.state; if (user) render(); });
  window.addEventListener('hashchange', function () { render(); window.scrollTo(0, 0); $view.focus({ preventScroll: true }); });
  var timer = setTimeout(function () { if (user === undefined) { failed = true; render(); } }, 10000);
  render();
  if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) navigator.serviceWorker.register('sw.js');
})();
