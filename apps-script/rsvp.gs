// Google Apps Script: nhận xác nhận tham dự từ thiệp và ghi vào Google Sheet.
// Dán vào một dự án Apps Script, điền SPREADSHEET_ID (phần giữa /d/ và /edit trong link Sheet),
// rồi Deploy > Web app (Execute as: Me, Who has access: Anyone).
const SPREADSHEET_ID = '';
const SHEET_NAME = 'Xác nhận tham dự';
const HEADERS = ['Thời gian', 'Họ tên', 'Số điện thoại', 'Khách bên', 'Tham dự', 'Số người', 'Lời nhắn'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const ss = SPREADSHEET_ID ? SpreadsheetApp.openById(SPREADSHEET_ID) : SpreadsheetApp.getActiveSpreadsheet();
    const sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    if (sh.getLastRow() === 0) {
      sh.appendRow(HEADERS);
      sh.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
      sh.setFrozenRows(1);
    }
    const p = (e && e.parameter) || {};
    // Cắt độ dài và chặn chèn công thức (=, +, -, @) vào ô.
    const clean = (v, n) => String(v || '').slice(0, n).replace(/^[=+\-@]/, "'$&");
    sh.appendRow([
      new Date(),
      clean(p.name, 100),
      clean(p.phone, 20),
      clean(p.side, 30),
      clean(p.attend, 30),
      clean(p.guests, 5),
      clean(p.message, 500),
    ]);
    return ContentService.createTextOutput('{"ok":true}').setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return ContentService.createTextOutput('RSVP endpoint OK');
}
