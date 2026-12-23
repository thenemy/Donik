/** Ответы гостей: сайт → Google Таблица. */
var SHEET = 'Гости', HEAD = ['Дата', 'Имя', 'Ответ', 'ID', 'Гостей', 'Пожелание'], ID = 4, YES = 'Придёт', NO = 'Не придёт', LIMIT = 1000;

/** Запусти один раз: создаст лист и попросит доступ. */
function setup() { sheet_(); }

/** Имена наружу не отдаём: ответы видны только в таблице. */
function doGet() { return json_({ ok: true, v: 2 }); }

function doPost(e) {
  try {
    var d = JSON.parse(e.postData.contents), id = clean_(d.id, 40), name = clean_(d.name, 60);
    if (!id || !name) return json_({ ok: false });
    var lock = LockService.getScriptLock(); lock.waitLock(15000);
    try {
      var sh = sheet_(), row = find_(sh, id), data = [new Date(), safe_(name), d.yes === true ? YES : NO, safe_(id),
        d.yes === true ? Math.min(10, Math.max(1, Math.floor(Number(d.count)) || 1)) : 0, safe_(clean_(d.wish, 400))];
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
    sh.hideColumns(ID);
  } else if (sh.getRange(1, HEAD.length, 1, 1).getValues()[0][0] !== HEAD[HEAD.length - 1]) {
    sh.getRange(1, 1, 1, HEAD.length).setValues([HEAD]).setFontWeight('bold').setBackground('#f0a92e');   // таблица из прошлой версии
  }
  return sh;
}
function find_(sh, id) {
  var n = sh.getLastRow(); if (n < 2) return 0;
  var ids = sh.getRange(2, ID, n - 1, 1).getValues();
  for (var i = 0; i < ids.length; i++) if (String(ids[i][0]) === id) return i + 2;
  return 0;
}
function clean_(v, max) { return String(v == null ? '' : v).replace(/[\u0000-\u001f]+/g, ' ').trim().slice(0, max); }
function safe_(v) { return /^[=+\-@]/.test(v) ? "'" + v : v; }
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
