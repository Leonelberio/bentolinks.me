/**
 * Google Apps Script for receiving waitlist signups into this spreadsheet.
 *
 * Setup:
 * 1. Open your Google Sheet: https://docs.google.com/spreadsheets/d/1t7EZ2rBoSWfuHDU2wRfLNpsInNJ0Aw2TLRFXO1wu_PI/
 * 2. Extensions → Apps Script
 * 3. Replace the default code with this file's contents, save
 * 4. Deploy → New deployment → Type: Web app
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. Copy the Web app URL and set GOOGLE_SHEETS_WEBHOOK_URL in your .env
 *
 * The sheet will get two columns: Email | Signed up at
 */

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    var data = e.postData ? JSON.parse(e.postData.contents) : {};
    var email = data.email || "";
    var timestamp = data.timestamp ? new Date(data.timestamp) : new Date();
    if (email) {
      sheet.appendRow([email, timestamp]);
    }
    return ContentService.createTextOutput(JSON.stringify({ success: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ success: false, error: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
