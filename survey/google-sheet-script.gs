/**
 * Receives answers from survey/index.html and adds them to a private Google Sheet.
 * Paste this into the Sheet: Extensions > Apps Script. Setup steps are in survey/README.md.
 */
const COLUMNS = ['response_id','survey_version','date','mode','system','last_use','times','came_for','finished',
  'stopped_where','stopped_why','ease','genuine','help','again','change','device','connection','experience',
  'knows_builder','filled_by','quote_ok','consent'];
const MAX_ROWS = 5000; // stops a flood of junk from filling the Sheet

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    const text = e.postData.contents;
    if (text.length > 6000) return reply(false);
    const data = JSON.parse(text);
    if (!/^[0-9a-f]{16}$/.test(data.response_id) || data.consent !== 'yes' || !data.system || !data.finished) return reply(false);

    const book = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = book.getSheetByName('answers') || book.insertSheet('answers');
    if (sheet.getLastRow() === 0) sheet.appendRow(COLUMNS);
    if (sheet.getLastRow() > MAX_ROWS) return reply(false);

    // The same answer sent twice is stored once.
    const last = sheet.getLastRow();
    if (last > 1) {
      const ids = sheet.getRange(2, 1, last - 1, 1).getDisplayValues();
      if (ids.some(function (r) { return r[0] === data.response_id; })) return reply(true);
    }
    const row = COLUMNS.map(function (c) { return clean(data[c]); });
    // Plain text format, so ids, dates and "2-5" are kept exactly as sent.
    sheet.getRange(last + 1, 1, 1, COLUMNS.length).setNumberFormat('@').setValues([row]);
    SpreadsheetApp.flush();
    return reply(true);
  } catch (err) {
    return reply(false);
  } finally {
    lock.releaseLock();
  }
}

function clean(v) {
  let s = String(v === undefined || v === null ? '' : v).slice(0, 700);
  if (/^\s*[=+\-@]/.test(s)) s = "'" + s; // never run an answer as a formula
  return s;
}

function reply(ok) {
  return ContentService.createTextOutput(JSON.stringify({ ok: ok })).setMimeType(ContentService.MimeType.JSON);
}
