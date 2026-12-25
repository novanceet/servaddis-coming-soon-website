/**
 * Servaddis Coming Soon — Google Sheets signup endpoint
 *
 * Deploy as a Web App:
 * 1. Create a new project at https://script.google.com/
 * 2. Paste this entire file into Code.gs.
 * 3. Deploy > New deployment > Web app.
 * 4. Execute as: Me. Who has access: Anyone.
 * 5. Copy the Web App URL into GOOGLE_SHEETS_ENDPOINT in index.html.
 *
 * The first signup automatically creates a spreadsheet named
 * "Servaddis Website Updates" in the deploying Google account's Drive.
 */
function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const payload = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    const email = String(payload.email || "").trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return json_({ ok: false, message: "Invalid email address." });
    }

    const props = PropertiesService.getScriptProperties();
    let spreadsheetId = props.getProperty("SERVADDIS_WAITLIST_SHEET_ID");
    let spreadsheet;

    if (spreadsheetId) {
      spreadsheet = SpreadsheetApp.openById(spreadsheetId);
    } else {
      spreadsheet = SpreadsheetApp.create("Servaddis Website Updates");
      spreadsheetId = spreadsheet.getId();
      props.setProperty("SERVADDIS_WAITLIST_SHEET_ID", spreadsheetId);
      const sheet = spreadsheet.getSheets()[0];
      sheet.setName("Email signups");
      sheet.appendRow(["Email", "Signup date (EAT)", "Source"]);
      sheet.setFrozenRows(1);
      sheet.getRange(1, 1, 1, 3).setFontWeight("bold");
    }

    const sheet = spreadsheet.getSheetByName("Email signups") || spreadsheet.getSheets()[0];
    const lastRow = sheet.getLastRow();
    if (lastRow > 1) {
      const existing = sheet.getRange(2, 1, lastRow - 1, 1).getValues().flat()
        .map(v => String(v).trim().toLowerCase());
      if (existing.includes(email)) {
        return json_({ ok: true, duplicate: true, spreadsheetUrl: spreadsheet.getUrl() });
      }
    }

    sheet.appendRow([email, new Date(), String(payload.source || "Website")]);
    return json_({ ok: true, spreadsheetUrl: spreadsheet.getUrl() });
  } catch (err) {
    return json_({ ok: false, message: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function json_(data) {
  return ContentService.createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
