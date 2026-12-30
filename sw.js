// Сначала сеть, при отсутствии интернета - кэш. Смена версии V сбрасывает старый кэш.
var V = 'tsl-v41';
var A = ['index.html', 'css/style.css', 'js/config.js', 'js/polish.js', 'js/pl-words.txt', 'js/i18n.js', 'js/app.js', 'js/firebase.js', 'js/importlib.js', 'js/fleetlib.js', 'js/notelib.js', 'js/photolib.js', 'js/driverlib.js', 'js/assignlib.js', 'js/servicelib.js', 'js/partslib.js', 'js/protolib.js', 'js/zlecenielib.js', 'js/protodoc.js', 'js/ziplib.js', 'js/backuplib.js', 'icons/logo.png', 'manifest.webmanifest',
  'icons/emblem.png', 'icons/emblem-white.png', 'icons/icon-192.png', 'icons/icon-512.png'];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(V).then(function (c) { return c.addAll(A); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (k) {
    return Promise.all(k.filter(function (x) { return x !== V; }).map(function (x) { return caches.delete(x); }));
  }).then(function () { return self.clients.claim(); }));
});
function save(req, r) { var c = r.clone(); caches.open(V).then(function (x) { x.put(req, c); }); return r; }
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  var u = new URL(e.request.url);
  if (u.origin !== location.origin) {
    // Код Firebase (версия в адресе не меняется): кэш сначала, чтобы вход работал без интернета.
    if (u.hostname === 'www.gstatic.com' && u.pathname.indexOf('/firebasejs/') === 0) {
      e.respondWith(caches.match(e.request).then(function (m) { return m || fetch(e.request).then(function (r) { return save(e.request, r); }); }));
    }
    return;
  }
  e.respondWith(fetch(e.request).then(function (r) { return save(e.request, r); }).catch(function () {
    return caches.match(e.request).then(function (m) { return m || caches.match('index.html'); });
  }));
});
