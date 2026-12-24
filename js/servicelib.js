// Сервисы: телефоны, адрес для карты, поиск, сортировка, проверка файла импорта. Чистые функции без доступа к странице (их проверяет tests/check.js).
(function (g) {
  // Страны для выбора в карточке. Чтобы добавить страну, допиши её код (ISO, две буквы). Название берётся из браузера на языке приложения.
  var COUNTRIES = ['PL', 'DE', 'FR', 'NL', 'BE', 'LU', 'AT', 'CH', 'CZ', 'SK', 'HU', 'SI', 'HR', 'RO', 'BG', 'LT', 'LV', 'EE', 'DK', 'SE', 'NO', 'FI', 'IT', 'ES', 'PT', 'GB', 'IE', 'UA', 'BY'];
  // Название страны по-английски нужно только для поиска адреса на карте.
  var EN = { PL: 'Poland', DE: 'Germany', FR: 'France', NL: 'Netherlands', BE: 'Belgium', LU: 'Luxembourg', AT: 'Austria', CH: 'Switzerland', CZ: 'Czechia', SK: 'Slovakia', HU: 'Hungary',
    SI: 'Slovenia', HR: 'Croatia', RO: 'Romania', BG: 'Bulgaria', LT: 'Lithuania', LV: 'Latvia', EE: 'Estonia', DK: 'Denmark', SE: 'Sweden', NO: 'Norway', FI: 'Finland', IT: 'Italy',
    ES: 'Spain', PT: 'Portugal', GB: 'United Kingdom', IE: 'Ireland', UA: 'Ukraine', BY: 'Belarus' };

  function norm(s) { return String(s || '').toLowerCase().replace(/ł/g, 'l').normalize('NFD').replace(/[̀-ͯ]/g, ''); }
  function tidy(s) { return String(s || '').replace(/\s+/g, ' ').trim(); }
  function isPL(s) { return s.country === 'PL'; }

  // Телефон: пробелы, дефисы, скобки и точки убираются, «00» в начале превращается в «+». Нужны «+» и 8-15 цифр.
  function cleanPhone(s) { var p = String(s || '').replace(/[\s\-().\/]/g, ''); return /^00[1-9]/.test(p) ? '+' + p.slice(2) : p; }
  function phoneOk(s) { return /^\+[1-9]\d{7,14}$/.test(cleanPhone(s)); }
  function phoneList(text) { return String(text || '').split(/[,;\n]+/).map(cleanPhone).filter(Boolean); }
  function phoneShow(s) {
    var p = cleanPhone(s), m;
    if (!phoneOk(p)) return String(s || '');
    if ((m = /^\+48(\d{9})$/.exec(p))) return '+48 ' + m[1].replace(/(\d{3})(?=\d)/g, '$1 ');
    if ((m = /^\+33(\d{9})$/.exec(p))) return '+33 ' + m[1].charAt(0) + ' ' + m[1].slice(1).replace(/(\d{2})(?=\d)/g, '$1 ');
    if ((m = /^\+49(\d+)$/.exec(p))) return '+49 ' + m[1].replace(/(\d{3,4})(\d+)/, '$1 $2');
    return p;
  }

  // Координаты «широта, долгота», например «54.3520, 18.6466». Пусто тоже допустимо.
  function coordsOk(s) {
    var m = /^\s*(-?\d{1,2}(?:\.\d+)?)\s*,\s*(-?\d{1,3}(?:\.\d+)?)\s*$/.exec(String(s || ''));
    return !!m && Math.abs(+m[1]) <= 90 && Math.abs(+m[2]) <= 180;
  }
  function cleanCoords(s) { return coordsOk(s) ? String(s).replace(/\s+/g, '').replace(',', ', ') : tidy(s); }
  // Что искать на карте: точные координаты, если есть, иначе адрес с городом и страной. Без адреса и города карты нет.
  function mapQuery(s) {
    if (coordsOk(s.coords)) return cleanCoords(s.coords).replace(' ', '');
    if (!tidy(s.address) && !tidy(s.city)) return '';
    return [tidy(s.address), tidy(s.city), EN[s.country] || s.country || ''].filter(Boolean).join(', ');
  }
  // Встроенная карта Google без ключа API и без оплаты; навигация открывает Google Maps (на телефоне - приложение).
  function mapUrl(q, lang) { return q ? 'https://maps.google.com/maps?q=' + encodeURIComponent(q) + '&z=15&hl=' + (lang || 'pl') + '&output=embed' : ''; }
  function navUrl(q) { return q ? 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(q) : ''; }
  // Метка места в Google Maps (без маршрута) - чтобы переслать водителю или коллеге.
  function pinUrl(q) { return q ? 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q) : ''; }
  // Сообщение «Поделиться»: название, адрес и ссылка на метку. Телефоны и личные заметки сюда не попадают.
  function shareData(s, country) {
    var place = [tidy(s.address), tidy(s.city), country || ''].filter(Boolean).join(', ');
    return { title: tidy(s.name), text: [tidy(s.name), place].filter(Boolean).join('\n'), url: pinUrl(mapQuery(s)) };
  }
  // Сайт: только http(s); без «http» в начале добавляется https://.
  function webUrl(w) {
    var s = tidy(w);
    if (!s || /\s/.test(s)) return '';
    if (!/^https?:\/\//i.test(s)) s = 'https://' + s;
    return /^https?:\/\/[^\/\s"'<>]+\.[^\/\s"'<>]+/i.test(s) ? s : '';
  }
  function webList(text) { return String(text || '').split(/[\s,;]+/).map(tidy).filter(Boolean); }
  function rating(n) { n = Number(n) || 0; return n >= 1 && n <= 5 ? Math.round(n) : 0; }

  // Поиск: название, полное название, город, адрес, услуги, отзыв, ремонты, имена и почта контактов; цифры - по телефонам.
  function hay(s) {
    var c = (s.contacts || []).map(function (x) { return [x.name, x.role, x.email].join(' '); }).join(' ');
    return norm([s.name, s.legalName, s.city, s.address, s.services, s.review, s.repairs, s.nip, c].join(' '));
  }
  function digits(s) { return (s.contacts || []).map(function (x) { return (x.phones || []).join(' '); }).join(' ').replace(/\D/g, ' ') + ' ' + String(s.nip || '').replace(/\D/g, ''); }
  function matches(s, st) {
    var f = st.f || {}, q = (st.q || '').trim();
    if (st.tab === 'pl' && !isPL(s)) return false;
    if (st.tab === 'abroad' && isPL(s)) return false;
    if (q) {
      var h = hay(s), d = digits(s).replace(/\s+/g, ''), qd = q.replace(/\D/g, '').replace(/^0+/, '');
      // Номер можно набрать как угодно: «639 98 15», «0639981523», «+33 6 39…». Ведущие нули не мешают.
      var ok = (qd.length > 4 && /^[\d\s+\-().\/]+$/.test(q) && d.indexOf(qd) > -1) ||
        norm(q).split(/\s+/).every(function (tok) { var n = tok.replace(/\D/g, '').replace(/^0+/, ''); return h.indexOf(tok) > -1 || (n.length > 2 && d.indexOf(n) > -1); });
      if (!ok) return false;
    }
    if (f.country && s.country !== f.country) return false;
    if (f.stars && rating(s.rating) < Number(f.stars)) return false;
    return true;
  }
  // sort: name (А-Я) или rating (больше звёзд сверху, без оценки в конце).
  function sorted(list, key) {
    function nm(a, b) { return norm(a.name).localeCompare(norm(b.name)) || String(a.name).localeCompare(String(b.name)); }
    return list.slice().sort(function (a, b) { return key === 'rating' ? (rating(b.rating) - rating(a.rating)) || nm(a, b) : nm(a, b); });
  }

  // Проверка файла services-import.json
  function validate(data) {
    var e = [], ids = {}, names = {};
    if (!data || data.version !== 1 || !Array.isArray(data.services) || !data.services.length) return ['формат файла'];
    data.services.forEach(function (s) {
      s = s || {};
      var id = String(s.name || s.id || '?');
      if (!/^s\d+$/.test(String(s.id))) e.push(id + ': код записи');
      else if (ids[s.id]) e.push(id + ': код ' + s.id + ' повторяется');
      ids[s.id] = 1;
      if (!tidy(s.name)) e.push(id + ': нет названия');
      var k = norm(s.name).replace(/[^a-z0-9]/g, '');
      if (k && names[k]) e.push(id + ': название повторяется'); names[k] = 1;
      if (COUNTRIES.indexOf(s.country) < 0) e.push(id + ': страна ' + s.country);
      if (!Array.isArray(s.contacts)) e.push(id + ': контакты');
      else s.contacts.forEach(function (c) { (c && c.phones || []).forEach(function (p) { if (!phoneOk(p) || p !== cleanPhone(p)) e.push(id + ': телефон ' + p); }); });
      if (s.coords && !coordsOk(s.coords)) e.push(id + ': координаты');
    });
    return e;
  }
  function summarize(ss) {
    var s = { 'всего': ss.length };
    function add(k) { s[k] = (s[k] || 0) + 1; }
    ss.forEach(function (x) {
      add('страна: ' + x.country);
      add('вкладка: ' + (x.country === 'PL' ? 'Polska' : 'Zagranica'));
      (x.contacts || []).forEach(function (c) { (c.phones || []).forEach(function () { add('телефонов'); }); if (c.email) add('email'); });
      if (mapQuery(x)) add('есть адрес для карты');
    });
    return s;
  }

  g.TSL_SERVICES = { COUNTRIES: COUNTRIES, EN: EN, norm: norm, tidy: tidy, isPL: isPL, cleanPhone: cleanPhone, phoneOk: phoneOk, phoneList: phoneList, phoneShow: phoneShow,
    coordsOk: coordsOk, cleanCoords: cleanCoords, mapQuery: mapQuery, mapUrl: mapUrl, navUrl: navUrl, pinUrl: pinUrl, shareData: shareData, webUrl: webUrl, webList: webList, rating: rating,
    matches: matches, sorted: sorted, validate: validate, summarize: summarize };
})(typeof window !== 'undefined' ? window : globalThis);
