// Вход и база данных (Firebase). Версия SDK зафиксирована в адресах.
// Ключи ниже публичные: данные защищены правилами доступа (firestore.rules) и входом по паролю.
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js';
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut, sendPasswordResetEmail } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js';
import { initializeFirestore, persistentLocalCache, persistentMultipleTabManager, doc, getDoc, getDocFromCache, writeBatch, serverTimestamp, collection, onSnapshot, deleteField, getDocs, getDocsFromServer, collectionGroup, Timestamp, query, orderBy, limit, where } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js';

var app = initializeApp({
  apiKey: 'AIzaSyCXN9RrQ0k226pPgru-5os2lVwyXeNdEIw',
  authDomain: 'complex-tsl-flota.firebaseapp.com',
  projectId: 'complex-tsl-flota',
  storageBucket: 'complex-tsl-flota.firebasestorage.app',
  messagingSenderId: '716386226579',
  appId: '1:716386226579:web:77501ac3e0383297bcd866'
});
var auth = getAuth(app);
// Кэш на устройстве: изменения сохраняются без связи и отправляются, когда она появится.
var db = initializeFirestore(app, { localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() }) });

function emit(name, detail) { window.dispatchEvent(new CustomEvent(name, { detail: detail })); }

window.TSL_FB = {
  db: db,
  auth: auth,
  fs: { doc: doc, getDoc: getDoc, getDocFromCache: getDocFromCache, writeBatch: writeBatch, serverTimestamp: serverTimestamp, collection: collection, onSnapshot: onSnapshot, deleteField: deleteField, getDocs: getDocs, getDocsFromServer: getDocsFromServer, collectionGroup: collectionGroup, Timestamp: Timestamp, query: query, orderBy: orderBy, limit: limit, where: where },
  signIn: function (email, pass) { return signInWithEmailAndPassword(auth, email, pass); },
  signOut: function () { return signOut(auth); },
  reset: function (email) { return sendPasswordResetEmail(auth, email); }
};

// Доступ к базе и роль аккаунта. Роль лежит в access/{почта}. Записи нет, а база открыта - значит это главный аккаунт
// из списка в правилах (или правила ещё старые, где у всех вошедших полные права).
function checkDb(u) {
  var mail = String(u.email || '').toLowerCase();
  Promise.all([getDoc(doc(db, 'meta', 'app')), getDoc(doc(db, 'access', mail))]).then(function (r) {
    if (auth.currentUser !== u) return;
    emit('tsl-role', { role: r[1].exists() ? r[1].data().role : 'admin' });
    emit('tsl-db', { state: 'ok' });
  }).catch(function (err) {
    if (auth.currentUser !== u) return;
    var denied = err && err.code === 'permission-denied';
    if (denied) emit('tsl-role', { role: 'view' });
    emit('tsl-db', { state: denied ? 'denied' : 'offline' });
  });
}
onAuthStateChanged(auth, function (u) {
  emit('tsl-auth', { user: u ? { uid: u.uid, email: u.email } : null });
  if (u) checkDb(u);
});
