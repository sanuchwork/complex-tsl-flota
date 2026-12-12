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
    logout: '<path d="M9 4H5v16h4"/><path d="M16 8l4 4-4 4"/><path d="M20 12H9"/>'
  };
  var $nav = document.getElementById('nav'), $view = document.getElementById('view'), $lang = document.getElementById('lang'), $out = document.getElementById('out');
  var lang = getLang();
  var user;            // undefined = ещё проверяем вход, null = не вошли, объект = вошли
  var dbState = '', failed = false, draftEmail = '';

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
    var n = C.fleetCount, y = years();
    var since = t('sinceYear').replace('{y}', C.founded.split('-')[0]);
    return '<section class="hero"><div class="id"><img src="icons/emblem-white.png" alt=""><div><h1>' + C.name + '</h1><p>' + C.slogan + '</p></div></div>' +
      '<div class="stats"><div><div class="num">' + n + '</div><small>' + plural(n, t('cars')) + ' ' + t('inFleet') + '</small></div>' +
      '<div><div class="num">' + y + '</div><small>' + plural(y, t('years')) + ' ' + t('inBusiness') + '</small><small>' + since + '</small></div></div></section>' +
      '<div class="grid">' + SECTIONS.map(tile).join('') + '</div>';
  }
  function section(id) {
    return '<div class="page"><h1><span class="ico">' + svg(id) + '</span>' + t('s_' + id) + '</h1><p class="lead">' + t('d_' + id) + '</p>' +
      '<div class="soon">' + t('soon') + '</div>' + (id === 'fleet' ? '<p><a class="back" href="#/import">' + t('imp_link') + '</a></p>' : '') +
      '<p><a class="back" href="#/">' + t('back') + '</a></p></div>';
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
    if (!user) {
      $nav.innerHTML = '';
      $view.innerHTML = user === undefined ? (failed ? failView() : splash()) : loginView();
      bindGuest();
      return;
    }
    renderNav(r);
    $view.innerHTML = (r === 'import' ? importView() : r ? section(r) : home()) + (dbState ? '<p class="sync">' + t('db_' + dbState) + '</p>' : '');
    if (r === 'import') bindImport();
  }

  $out.innerHTML = svg('logout');
  $out.addEventListener('click', function () { if (window.TSL_FB) window.TSL_FB.signOut(); });
  $lang.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (b) setLang(b.getAttribute('data-lang'));
  });
  window.addEventListener('tsl-auth', function (e) {
    clearTimeout(timer); failed = false; user = e.detail.user;
    if (!user) dbState = '';
    render();
  });
  window.addEventListener('tsl-db', function (e) { dbState = e.detail.state; if (user) render(); });
  window.addEventListener('hashchange', function () { render(); window.scrollTo(0, 0); $view.focus({ preventScroll: true }); });
  var timer = setTimeout(function () { if (user === undefined) { failed = true; render(); } }, 10000);
  render();
  if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) navigator.serviceWorker.register('sw.js');
})();
