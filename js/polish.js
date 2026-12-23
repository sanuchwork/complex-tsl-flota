// Исправление польских слов при наборе: добавляет польские буквы и чинит простые ошибки (rz/ż, ó/u, ch/h).
// Работает без интернета и бесплатно, словарь лежит в js/pl-words.txt (по строке на слово, частые сверху).
// Словарь собран из FrequencyWords (H. Dave, CC BY-SA 4.0) и проверен по словарю sjp.pl (пакет dictionary-pl).
(function () {
  // Поля со свободным польским текстом. Поиск, номера, имена, телефоны и пароли сюда не входят.
  var FIELDS = 'textarea:not([readonly]), #bin_tasks, #bin_notes, #pf_name, .pnote, .pled, .zz, .zu, [data-zphcap]';
  var words = null, byPlain = null, bySound = null;

  function plain(w) { return w.replace(/[ąćęłńóśźż]/g, function (c) { return 'acelnoszz'.charAt('ąćęłńóśźż'.indexOf(c)); }); }
  function sound(w) { return plain(w.replace(/ó/g, 'u')).replace(/rz/g, 'z').replace(/ch/g, 'h'); }
  function load(text) {
    words = new Map(); byPlain = new Map(); bySound = new Map();
    text.split(/\r?\n/).forEach(function (w, i) {
      if (!w || words.has(w)) return;
      words.set(w, i + 1);
      var p = plain(w), s = sound(w);
      if (p !== w) { if (byPlain.has(p)) byPlain.get(p).push(w); else byPlain.set(p, [w]); }
      if (bySound.has(s)) bySound.get(s).push(w); else bySound.set(s, [w]);
    });
  }
  // Возвращает исправленное слово или null, если менять не надо или нет уверенности.
  function fix(word, sentenceStart) {
    if (!words || word.length < 2) return null;
    var low = word.toLowerCase();
    if (word.length > 1 && word === word.toUpperCase()) return null;           // DPF, ABS, номера
    var cap = word !== low;
    if (cap && (!sentenceStart || word.slice(1) !== low.slice(1))) return null; // имена, фирмы, AdBlue
    if (words.has(low)) return null;
    var best = null, c = byPlain.get(low);
    if (c) {
      if (c.length > 1 && words.get(c[1]) < words.get(c[0]) * 3 + 100) return null; // два равных варианта - не угадываем
      best = c[0];
    } else if (low.length >= 4) {
      c = bySound.get(sound(low));
      if (c && c.length === 1) best = c[0];
    }
    if (!best) return null;
    return cap ? best.charAt(0).toUpperCase() + best.slice(1) : best;
  }
  // Слово, которое заканчивается в позиции end. keep - слова, которые просили не трогать.
  function fixAt(value, end, keep) {
    var m = /\p{L}+$/u.exec(value.slice(0, end));
    if (!m) return null;
    var start = m.index, before = value.slice(0, start);
    if (/[\d@\/\\_#-]$/.test(before) || /\S\.$/.test(before)) return null;   // адреса, почта, номера
    if (keep && keep[m[0].toLowerCase()]) return null;
    var f = fix(m[0], /(^|[.!?\n])\s*$/.test(before));
    return f ? { start: start, end: end, from: m[0], to: f } : null;
  }

  var API = { load: load, fix: fix, fixAt: fixAt, plain: plain, FIELDS: FIELDS };
  if (typeof window !== 'undefined') window.TSL_POLISH = API;
  if (typeof document === 'undefined' || !document.addEventListener) return;

  var keep = {}, last = null, dirty = null, loading = false;
  try { keep = JSON.parse(localStorage.getItem('tsl.plkeep')) || {}; } catch (e) {}
  function isField(el) { return !!(el && el.matches && el.matches(FIELDS)); }
  function need() {
    if (words || loading || typeof fetch !== 'function') return;
    loading = true;
    fetch('js/pl-words.txt').then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(load).catch(function () { loading = false; });
  }
  function replace(el, a, b, text) {
    var s = el.selectionStart, e = el.selectionEnd, d = text.length - (b - a);
    el.value = el.value.slice(0, a) + text + el.value.slice(b);
    el.setSelectionRange(s >= b ? s + d : s, e >= b ? e + d : e);
    el.dispatchEvent(new Event('input', { bubbles: true }));                    // чтобы приложение запомнило новый текст
  }
  function apply(el, end) {
    var r = fixAt(el.value, end, keep);
    if (!r) return;
    replace(el, r.start, r.end, r.to);
    last = { el: el, at: r.start, from: r.from, to: r.to, caret: el.selectionStart, value: el.value };
  }
  document.addEventListener('focusin', function (e) {
    var el = e.target;
    if (!isField(el)) return;
    need();
    el.spellcheck = false;                        // без красного подчёркивания: исправляет само приложение
    el.setAttribute('lang', 'pl');
    el.setAttribute('autocapitalize', 'sentences');
  });
  document.addEventListener('input', function (e) {
    var el = e.target;
    if (!e.inputType || !isField(el) || e.isComposing && !/\s$/.test(e.data || '')) return;
    if (e.inputType !== 'insertText' && e.inputType !== 'insertLineBreak' && e.inputType !== 'insertCompositionText') { last = null; return; }
    dirty = el; last = null;
    var p = el.selectionStart;
    if (p > 1 && /[\s,.;:!?)]/.test(el.value.charAt(p - 1))) apply(el, p - 1);
  });
  // Backspace сразу после исправления возвращает как было, и это слово больше не меняется.
  document.addEventListener('beforeinput', function (e) {
    var el = e.target, l = last;
    if (!l || e.inputType !== 'deleteContentBackward' || el !== l.el || el.value !== l.value || el.selectionStart !== l.caret || el.selectionEnd !== l.caret) return;
    e.preventDefault();
    last = null;
    keep[l.from.toLowerCase()] = 1;
    try { localStorage.setItem('tsl.plkeep', JSON.stringify(keep)); } catch (err) {}
    replace(el, l.at, l.at + l.to.length, l.from);
  });
  // Последнее слово без пробела после него: при уходе из поля и по Enter.
  function finish(el) { if (el === dirty && el.selectionStart === el.selectionEnd) { apply(el, el.selectionStart); } }
  document.addEventListener('focusout', function (e) { if (isField(e.target)) { finish(e.target); dirty = null; } });
  document.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.isComposing && isField(e.target)) finish(e.target); }, true);
})();
