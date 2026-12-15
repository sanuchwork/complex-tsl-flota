// Вход и база данных (Firebase). Версия SDK зафиксирована в адресах.
// Ключи ниже публичные: данные защищены правилами доступа (firestore.rules) и входом по паролю.
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js';
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut, sendPasswordResetEmail } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js';
import { initializeFirestore, persistentLocalCache, persistentMultipleTabManager, doc, getDoc, writeBatch, serverTimestamp, collection, onSnapshot, deleteField, getDocs, query, orderBy, limit, where } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js';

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
  fs: { doc: doc, getDoc: getDoc, writeBatch: writeBatch, serverTimestamp: serverTimestamp, collection: collection, onSnapshot: onSnapshot, deleteField: deleteField, getDocs: getDocs, query: query, orderBy: orderBy, limit: limit, where: where },
  signIn: function (email, pass) { return signInWithEmailAndPassword(auth, email, pass); },
  signOut: function () { return signOut(auth); },
  reset: function (email) { return sendPasswordResetEmail(auth, email); }
};

function checkDb() {
  getDoc(doc(db, 'meta', 'app')).then(function () { emit('tsl-db', { state: 'ok' }); }).catch(function (err) {
    emit('tsl-db', { state: err && err.code === 'permission-denied' ? 'denied' : 'offline' });
  });
}
onAuthStateChanged(auth, function (u) {
  emit('tsl-auth', { user: u ? { uid: u.uid, email: u.email } : null });
  if (u) checkDb();
});
