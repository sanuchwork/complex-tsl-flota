// Części: поиск, варианты, группа машины, ссылка в хуртовню, проверка файла импорта. Чистые функции без доступа к странице (их проверяет tests/check.js).
(function (g) {
  var TYPES = ['czesc', 'plyn', 'wyposazenie'];
  var HIST_MAX = 10;
  // Синонимы для поиска: часть польского названия -> другие слова (RU, разговорные). Дописывать можно сюда.
  var SYN = [['zamachow', 'маховик dwumas dwumasa flywheel'], ['klocki', 'колодки тормозные pads'], ['tarcza ham', 'диски тормозные тормозной диск disc'],
    ['filtr oleju', 'масляный фильтр масла'], ['kabinow', 'салонный фильтр салона pylkowy'], ['filtr paliwa', 'топливный фильтр'], ['filtr powietrza', 'воздушный фильтр'],
    ['akumulator', 'аккумулятор акб battery'], ['olej', 'масло'], ['dpf', 'сажевый фильтр сажевик fap'], ['czujnik', 'датчик'], ['sprzeg', 'сцепление'],
    ['amortyzator', 'амортизатор'], ['pompa wody', 'помпа водяной насос'], ['alternator', 'генератор'], ['rozrusznik', 'стартер'], ['egr', 'егр клапан'],
    ['pioro', 'дворник щетка стеклоочиститель'], ['zarowka', 'лампочка лампа'], ['chlodnic', 'радиатор интеркулер'], ['plyn', 'антифриз охлаждающая жидкость'],
    ['zacisk', 'суппорт'], ['drazk', 'рулевая тяга наконечник'], ['lusterk', 'зеркало'], ['felga', 'диск колеса колесный'], ['opona', 'шина резина колесо'],
    ['pasek', 'ремень'], ['napinacz', 'натяжитель ролик'], ['poduszka silnika', 'подушка двигателя'], ['stabilizator', 'стойка стабилизатора'],
    ['nox', 'датчик nox мочевина adblue'], ['tachograf', 'тахограф бумага'], ['wozek', 'тележка рохля паллетная'], ['pas napinajacy', 'стяжной ремень стяжка'],
    ['bezpiecznik', 'предохранители'], ['przewody rozruchowe', 'провода прикуривания'], ['dmuchawa', 'вентилятор печки моторчик печки'], ['egr', 'клапан егр']];

  function fold(s) { return String(s == null ? '' : s).toLowerCase().replace(/ł/g, 'l').normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  function tidy(s) { return String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); }
  // Номер для сравнения: только буквы и цифры, большими. «415 1031 10» = «415103110», «OR 152093920R» = «OR152093920R».
  function nkey(s) { return String(s == null ? '' : s).toUpperCase().replace(/[^A-Z0-9]/g, ''); }
  function plateKey(s) { return String(s == null ? '' : s).toUpperCase().replace(/[^A-Z0-9]/g, ''); }

  function supName(o, sups) { if (!o) return ''; if (o.supplier) { var s = (sups || {})[o.supplier]; return s ? s.name : o.supplier; } return o.source || ''; }
  // Строка для поиска: название, синонимы, производитель, где покупали, заметка.
  function hay(p, sups) {
    var name = fold(p.name), syn = SYN.filter(function (x) { return name.indexOf(x[0]) > -1; }).map(function (x) { return x[1]; }).join(' ');
    return fold([p.name, syn, p.producer, (p.offers || []).map(function (o) { return supName(o, sups); }).join(' '), p.note].join(' '));
  }
  // Подходит ли деталь под запрос: номер (от 3 знаков, без пробелов и дефисов) или все слова запроса.
  function matches(p, q, sups) {
    q = tidy(q);
    if (!q) return true;
    var k = nkey(q);
    if (k.length >= 3 && nkey(p.number).indexOf(k) > -1) return true;
    var h = hay(p, sups);
    return fold(q).split(/\s+/).every(function (t) { return h.indexOf(t) > -1; });
  }
  function inGroup(p, gid) {
    if (gid === 'all') return true;
    if (gid === 'wyp') return p.type === 'wyposazenie';
    return (p.groups || []).indexOf(gid) > -1;
  }
  // Результаты: варианты одной детали (одинаковое поле alt) собираются в одну карточку. Если найден один вариант, показываются все варианты из этой группы.
  function clusters(parts, gid, q, sups) {
    var live = parts.filter(function (p) { return !p.archived && inGroup(p, gid); });
    var hits = live.filter(function (p) { return matches(p, q, sups); }), by = {}, out = [];
    hits.forEach(function (p) {
      var key = p.alt || p.id;
      if (!by[key]) { by[key] = []; out.push(by[key]); }
      if (by[key].indexOf(p) < 0) by[key].push(p);
    });
    out.forEach(function (c) {
      if (!c[0].alt) return;
      live.forEach(function (p) { if (p.alt === c[0].alt && c.indexOf(p) < 0) c.push(p); });
      c.sort(function (a, b) { return String(a.id).localeCompare(String(b.id)); });
    });
    return out;
  }
  // Короткое название карточки вариантов: общее начало («Końcówka drążka kierowniczego L / P / (bez strony)» -> «Końcówka drążka kierowniczego»).
  function clusterTitle(c) {
    if (c.length < 2) return c[0].name;
    var w = c.map(function (p) { return tidy(p.name).split(' '); }), n = 0;
    while (w.every(function (x) { return x[n] !== undefined && fold(x[n]) === fold(w[0][n]); })) n++;
    return n ? w[0].slice(0, n).join(' ') : c[0].name;
  }

  // Группа машины: сначала явный список номеров у группы, потом марка/модель из автопарка.
  // Movano без явного номера и не «Kurnik» остаётся без группы - её выбирает человек.
  function vehicleGroup(v, groups) {
    if (!v) return '';
    var pk = plateKey(v.plate), has = {}, m = fold(v.makeModel), hit = '';
    (groups || []).forEach(function (gr) { has[gr.id] = 1; if (!hit && (gr.plates || []).map(plateKey).indexOf(pk) > -1) hit = gr.id; });
    if (hit) return hit;
    var r = /master\s*(iv|4)\b/.test(m) ? 'master4' : /master/.test(m) ? 'master3' : /trafic/.test(m) ? 'trafic' : /proace\s*max/.test(m) ? 'proace-max' :
      /proace\s*city/.test(m) ? 'proace-city' : /daily/.test(m) ? 'iveco-daily' : /f-?\s*max/.test(m) ? 'fmax' : /movano/.test(m) && v.bodyType === 'kurnik' ? 'movano-kurnik' : '';
    return has[r] ? r : '';
  }
  function findVehicle(fleet, text) {
    var k = plateKey(text);
    if (k.length < 5) return null;
    return (fleet || []).filter(function (v) { return !v.archived && plateKey(v.plate) === k; })[0] || null;
  }

  // Ссылка в хуртовню: шаблон поиска с {nr}; без шаблона - главная страница сайта.
  function webUrl(w) {
    var s = tidy(w);
    if (!s || /\s/.test(s)) return '';
    if (!/^https?:\/\//i.test(s)) s = 'https://' + s;
    return /^https?:\/\/[^\/\s"'<>]+\.[^\/\s"'<>]+/i.test(s) ? s : '';
  }
  function shopUrl(sup, number, mode) {
    if (!sup) return '';
    return webUrl(sup.web);
  }

  // Общая история «Ostatnio wybierane»: новый выбор наверх, без повторов, не больше 10.
  function pushHist(items, partId, supId, at) {
    var list = (items || []).filter(function (h) { return h && !(h.p === partId && (h.s || '') === (supId || '')); });
    list.unshift({ p: partId, s: supId || '', at: at || 0 });
    return list.slice(0, HIST_MAX);
  }
  // Польский номер без кода страны (9 цифр) получает +48; остальное как ввели.
  function plPhone(p) { var d = String(p || '').replace(/[\s\-().\/]/g, ''); return /^[1-9]\d{8}$/.test(d) ? '+48' + d : p; }
  // Код новой хуртовни из названия: «Auto Partner» -> «auto-partner», без повторов.
  function supId(name, sups) {
    var base = fold(name).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 30) || 'h', id = base, i = 2;
    var has = {}; (sups || []).forEach(function (s) { has[s.id] = 1; });
    while (has[id] || id === 'new') id = base + '-' + (i++);
    return id;
  }
  function nextId(parts) { return 'p' + ('00' + ((parts || []).reduce(function (m, p) { var n = parseInt(String(p.id).slice(1), 10); return n > m ? n : m; }, 0) + 1)).slice(-3); }

  // Проверка файла parts-import.json
  function validate(d) {
    var e = [], ids = {}, gids = {}, sids = {};
    if (!d || d.version !== 1 || !Array.isArray(d.parts) || !Array.isArray(d.groups) || !Array.isArray(d.suppliers) || !d.parts.length) return ['формат файла'];
    d.suppliers.forEach(function (s) { if (!s || !/^[a-z0-9-]+$/.test(String(s.id)) || !tidy(s.name)) e.push('хуртовня: ' + (s && s.id)); else sids[s.id] = 1; if (s && s.web && !webUrl(s.web)) e.push(s.id + ': сайт'); });
    d.groups.forEach(function (gr) { if (!gr || !/^[a-z0-9-]+$/.test(String(gr.id)) || !tidy(gr.name)) e.push('группа: ' + (gr && gr.id)); else gids[gr.id] = 1; });
    d.parts.forEach(function (p) {
      p = p || {};
      var id = String(p.id || '?'), tag = id + ' ' + (p.name || '');
      if (!/^p\d{3,}$/.test(id)) e.push(tag + ': код записи');
      else if (ids[id]) e.push(tag + ': код повторяется');
      ids[id] = 1;
      if (!tidy(p.name)) e.push(tag + ': нет названия');
      if (TYPES.indexOf(p.type) < 0) e.push(tag + ': тип');
      if (!tidy(p.number) && p.type !== 'wyposazenie') e.push(tag + ': нет номера');
      if (!Array.isArray(p.groups) || p.groups.some(function (x) { return !gids[x]; })) e.push(tag + ': группа');
      if (p.type !== 'wyposazenie' && !(p.groups || []).length) e.push(tag + ': без группы');
      if (!Array.isArray(p.offers) || !p.offers.length || p.offers.some(function (o) { return !o || (o.supplier ? !sids[o.supplier] : !tidy(o.source)); })) e.push(tag + ': где покупали');
    });
    return e;
  }
  function summarize(d) {
    var s = { 'всего деталей': d.parts.length, 'групп': d.groups.length, 'хуртовень': d.suppliers.length };
    function add(k) { s[k] = (s[k] || 0) + 1; }
    d.parts.forEach(function (p) {
      add('тип: ' + p.type);
      (p.groups || []).forEach(function (x) { add('группа: ' + x); });
      if (p.alt) add('с вариантами');
      if (p.verify) add('do sprawdzenia');
      if (p.note) add('с заметкой');
    });
    return s;
  }

  g.TSL_PARTS = { TYPES: TYPES, HIST_MAX: HIST_MAX, SYN: SYN, fold: fold, tidy: tidy, nkey: nkey, plateKey: plateKey, supName: supName, hay: hay, matches: matches, inGroup: inGroup,
    clusters: clusters, clusterTitle: clusterTitle, vehicleGroup: vehicleGroup, findVehicle: findVehicle, webUrl: webUrl, shopUrl: shopUrl,
    pushHist: pushHist, nextId: nextId, plPhone: plPhone, supId: supId, validate: validate, summarize: summarize };
})(typeof window !== 'undefined' ? window : globalThis);
