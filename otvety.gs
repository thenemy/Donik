/** Ответы гостей: сайт → Google Таблица → страница «С нами будут». */
var SHEET = 'Гости', HEAD = ['Дата', 'Имя', 'Ответ', 'ID'], YES = 'Придёт', NO = 'Не придёт', LIMIT = 1000;

/** Запусти один раз: создаст лист и попросит доступ. */
function setup() { sheet_(); }

/** Странице гостей отдаём только имена тех, кто придёт. */
function doGet() {
  var sh = sheet_(), n = sh.getLastRow() - 1;
  var rows = n > 0 ? sh.getRange(2, 1, n, HEAD.length).getValues() : [];
  return json_({ guests: rows.filter(function (r) { return r[1] && r[2] === YES; }).map(function (r) { return String(r[1]); }) });
}

function doPost(e) {
  try {
    var d = JSON.parse(e.postData.contents), id = clean_(d.id, 40), name = clean_(d.name, 22);
    if (!id || !name) return json_({ ok: false });
    var lock = LockService.getScriptLock(); lock.waitLock(15000);
    try {
      var sh = sheet_(), row = find_(sh, id), data = [new Date(), safe_(name), d.yes === true ? YES : NO, safe_(id)];
      if (row) sh.getRange(row, 1, 1, HEAD.length).setValues([data]);      // гость изменил ответ
      else if (sh.getLastRow() > LIMIT) return json_({ ok: false });
      else sh.appendRow(data);
      SpreadsheetApp.flush();
    } finally { lock.releaseLock(); }
    return json_({ ok: true });
  } catch (err) { console.error(err); return json_({ ok: false }); }
}

function sheet_() {
  var book = SpreadsheetApp.getActiveSpreadsheet(), sh = book.getSheetByName(SHEET);
  if (!sh) {
    sh = book.insertSheet(SHEET, 0);
    sh.getRange(1, 1, 1, HEAD.length).setValues([HEAD]).setFontWeight('bold').setBackground('#f0a92e');
    sh.setFrozenRows(1);
    sh.getRange('A2:A').setNumberFormat('dd.mm.yyyy hh:mm');
    sh.getRange('B2:B').setNumberFormat('@'); sh.getRange('D2:D').setNumberFormat('@');
    sh.hideColumns(HEAD.length);
  }
  return sh;
}
function find_(sh, id) {
  var n = sh.getLastRow(); if (n < 2) return 0;
  var ids = sh.getRange(2, HEAD.length, n - 1, 1).getValues();
  for (var i = 0; i < ids.length; i++) if (String(ids[i][0]) === id) return i + 2;
  return 0;
}
function clean_(v, max) { return String(v == null ? '' : v).replace(/[\u0000-\u001f]+/g, ' ').trim().slice(0, max); }
function safe_(v) { return /^[=+\-@]/.test(v) ? "'" + v : v; }
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
