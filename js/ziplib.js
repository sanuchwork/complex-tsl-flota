// Архив ZIP и таблица Excel (.xlsx) прямо в браузере: без библиотек, бесплатно, работает офлайн.
// Чистые функции без доступа к странице (их проверяет tests/check.js).
(function (g) {
  var T = null;
  function crc32(b) {
    var i, k, c;
    if (!T) { T = []; for (i = 0; i < 256; i++) { c = i; for (k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; T[i] = c >>> 0; } }
    c = 0xFFFFFFFF;
    for (i = 0; i < b.length; i++) c = T[(c ^ b[i]) & 255] ^ (c >>> 8);
    return (c ^ 0xFFFFFFFF) >>> 0;
  }
  // Свой UTF-8, чтобы не зависеть от среды.
  function utf8(s) {
    var e = unescape(encodeURIComponent(String(s))), b = new Uint8Array(e.length);
    for (var i = 0; i < e.length; i++) b[i] = e.charCodeAt(i);
    return b;
  }
  // files: [{ name, data: Uint8Array | строка }]. Без сжатия: PDF с JPEG уже сжаты.
  function zip(files, now) {
    var d = now || new Date(), parts = [], cen = [], off = 0;
    var tm = (d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1), dt = ((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate();
    function rec(sig, f) { // общие поля локальной и центральной записи
      var n = f.n.length, c = sig === 0x02014b50, v = new DataView(new ArrayBuffer(c ? 46 : 30)), p = 0;
      function u16(x) { v.setUint16(p, x, true); p += 2; } function u32(x) { v.setUint32(p, x >>> 0, true); p += 4; }
      u32(sig); if (c) u16(20); u16(20); u16(0x0800); u16(0); u16(tm); u16(dt); u32(f.crc); u32(f.b.length); u32(f.b.length); u16(n); u16(0);
      if (c) { u16(0); u16(0); u16(0); u32(0); u32(f.off); }
      return new Uint8Array(v.buffer);
    }
    files.forEach(function (x) {
      var f = { n: utf8(x.name), b: typeof x.data === 'string' ? utf8(x.data) : x.data, off: off };
      f.crc = crc32(f.b);
      var h = rec(0x04034b50, f);
      parts.push(h, f.n, f.b); off += h.length + f.n.length + f.b.length; cen.push(f);
    });
    var start = off;
    cen.forEach(function (f) { var h = rec(0x02014b50, f); parts.push(h, f.n); off += h.length + f.n.length; });
    var e = new DataView(new ArrayBuffer(22));
    e.setUint32(0, 0x06054b50, true); e.setUint16(8, cen.length, true); e.setUint16(10, cen.length, true); e.setUint32(12, off - start, true); e.setUint32(16, start, true);
    parts.push(new Uint8Array(e.buffer));
    var out = new Uint8Array(off + 22), p = 0;
    parts.forEach(function (b) { out.set(b, p); p += b.length; });
    return out;
  }

  function xml(s) { return String(s).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g, '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function col(i) { var s = ''; i++; while (i) { var r = (i - 1) % 26; s = String.fromCharCode(65 + r) + s; i = (i - 1 - r) / 26; } return s; }
  // 'YYYY-MM-DDTHH:MM' -> число Excel (дни с 30.12.1899). Настоящая дата: сортируется и фильтруется как дата.
  function serial(at) {
    var m = /^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2}))?$/.exec(at || '');
    return m ? (Date.UTC(+m[1], m[2] - 1, +m[3], +(m[4] || 0), +(m[5] || 0)) - Date.UTC(1899, 11, 30)) / 864e5 : null;
  }
  // cols: [{ title, width, type: 'text' | 'num' | 'date' }], rows: [[значения]]. Шапка закреплена, автофильтр включён.
  function xlsx(sheet, cols, rows, now) {
    var last = col(cols.length - 1) + (rows.length + 1), H = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n', NS = 'http://schemas.openxmlformats.org/', name = xml(String(sheet).replace(/[\\\/?*\[\]:]/g, ' ').slice(0, 31));
    function cell(v, c, r, st) {
      var ref = ' r="' + col(c) + r + '"', ty = cols[c].type;
      if (st === 1) return '<c' + ref + ' s="1" t="inlineStr"><is><t>' + xml(v) + '</t></is></c>';
      if (v == null || v === '') return '<c' + ref + ' s="3"/>';
      if (ty === 'date') { var n = serial(v); if (n != null) return '<c' + ref + ' s="2"><v>' + n + '</v></c>'; }
      if (ty === 'num' && typeof v === 'number' && isFinite(v)) return '<c' + ref + ' s="4"><v>' + v + '</v></c>';
      return '<c' + ref + ' s="3" t="inlineStr"><is><t xml:space="preserve">' + xml(v) + '</t></is></c>';
    }
    function row(vals, r, st) { return '<row r="' + r + '">' + vals.map(function (v, c) { return cell(v, c, r, st); }).join('') + '</row>'; }
    var ws = H + '<worksheet xmlns="' + NS + 'spreadsheetml/2006/main"><dimension ref="A1:' + last + '"/><sheetViews><sheetView tabSelected="1" workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><sheetFormatPr defaultRowHeight="15"/>' +
      '<cols>' + cols.map(function (c, i) { return '<col min="' + (i + 1) + '" max="' + (i + 1) + '" width="' + (c.width || 14) + '" customWidth="1"/>'; }).join('') + '</cols>' +
      '<sheetData>' + row(cols.map(function (c) { return c.title; }), 1, 1) + rows.map(function (x, i) { return row(x, i + 2); }).join('') + '</sheetData><autoFilter ref="A1:' + last + '"/>' +
      '<pageMargins left="0.4" right="0.4" top="0.5" bottom="0.5" header="0.3" footer="0.3"/><pageSetup paperSize="9" orientation="landscape" fitToHeight="0"/></worksheet>';
    ws = ws.replace('<dimension', '<sheetPr><pageSetUpPr fitToPage="1"/></sheetPr><dimension');
    var styles = H + '<styleSheet xmlns="' + NS + 'spreadsheetml/2006/main"><numFmts count="1"><numFmt numFmtId="164" formatCode="yyyy\\-mm\\-dd\\ hh:mm"/></numFmts>' +
      '<fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font></fonts>' +
      '<fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF98101A"/><bgColor indexed="64"/></patternFill></fill></fills>' +
      '<borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>' +
      '<cellXfs count="5"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1" applyAlignment="1"><alignment vertical="center" wrapText="1"/></xf>' +
      '<xf numFmtId="164" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1" applyAlignment="1"><alignment horizontal="left" vertical="top"/></xf><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0" applyAlignment="1"><alignment vertical="top" wrapText="1"/></xf>' +
      '<xf numFmtId="3" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1" applyAlignment="1"><alignment vertical="top"/></xf></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>';
    return zip([
      { name: '[Content_Types].xml', data: H + '<Types xmlns="' + NS + 'package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>' },
      { name: '_rels/.rels', data: H + '<Relationships xmlns="' + NS + 'package/2006/relationships"><Relationship Id="rId1" Type="' + NS + 'officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>' },
      { name: 'xl/workbook.xml', data: H + '<workbook xmlns="' + NS + 'spreadsheetml/2006/main" xmlns:r="' + NS + 'officeDocument/2006/relationships"><sheets><sheet name="' + name + '" sheetId="1" r:id="rId1"/></sheets><definedNames><definedName name="_xlnm._FilterDatabase" localSheetId="0" hidden="1">\'' + name.replace(/'/g, "''") + "'!$A$1:$" + col(cols.length - 1) + '$' + (rows.length + 1) + '</definedName><definedName name="_xlnm.Print_Titles" localSheetId="0">\'' + name.replace(/'/g, "''") + "'!$1:$1</definedName></definedNames></workbook>" },
      { name: 'xl/_rels/workbook.xml.rels', data: H + '<Relationships xmlns="' + NS + 'package/2006/relationships"><Relationship Id="rId1" Type="' + NS + 'officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="' + NS + 'officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>' },
      { name: 'xl/styles.xml', data: styles },
      { name: 'xl/worksheets/sheet1.xml', data: ws }
    ], now);
  }

  g.TSL_ZIP = { crc32: crc32, utf8: utf8, zip: zip, xlsx: xlsx, serial: serial, col: col };
})(typeof window !== 'undefined' ? window : globalThis);
