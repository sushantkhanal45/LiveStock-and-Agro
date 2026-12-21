/**
 * Enlighten Agro & Livestock — website inquiry webhook.
 * Receives JSON (sent as text/plain) from the website form and appends a row.
 */
const SHEET_NAME = 'Inquiries';
const HEADERS = [
  'Timestamp',
  'Full Name',
  'Phone',
  'Commodity / Product',
  'Commodity ID',
  'Inquiry Type',
  'Quantity / Message',
  'Page URL',
];

// Optional: put an email address here to get notified of every new inquiry.
const NOTIFY_EMAIL = '';

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000); // avoid two submissions writing the same row

  try {
    const data = JSON.parse((e && e.postData && e.postData.contents) || '{}');

    // Basic validation: name and phone are required.
    if (!data.name || !data.phone) {
      return json({ ok: false, error: 'Missing name or phone' });
    }

    const sheet = getSheet();
    const row = [
      data.timestamp ? new Date(data.timestamp) : new Date(),
      clean(data.name),
      clean(data.phone),
      clean(data.commodity),
      clean(data.commodityId),
      clean(data.inquiryType),
      clean(data.message),
      clean(data.source),
    ];
    sheet.appendRow(row);

    if (NOTIFY_EMAIL) {
      MailApp.sendEmail({
        to: NOTIFY_EMAIL,
        subject: 'New website inquiry: ' + row[3] + ' (' + row[5] + ')',
        body: HEADERS.map(function (h, i) { return h + ': ' + row[i]; }).join('\n'),
      });
    }

    return json({ ok: true });
  } catch (err) {
    return json({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

/** Visit the /exec URL in a browser to check the deployment is live. */
function doGet() {
  return json({ ok: true, service: 'Enlighten Agro inquiry webhook' });
}

function getSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length)
      .setFontWeight('bold')
      .setBackground('#14451D')
      .setFontColor('#F9F8F3');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

/** Trim, cap length and stop spreadsheet formula injection (=, +, -, @). */
function clean(value) {
  let s = String(value == null ? '' : value).trim().slice(0, 2000);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function json(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
