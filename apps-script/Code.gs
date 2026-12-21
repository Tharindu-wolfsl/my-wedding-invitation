/**
 * Google Apps Script: stores wedding RSVP replies in the bound Google Sheet.
 * Deploy as: Web app, Execute as "Me", Who has access "Anyone".
 */
function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(["Time", "Name", "Invited as", "Attending", "Guests", "Note"]);
  }

  var d = JSON.parse(e.postData.contents);
  sheet.appendRow([
    new Date(),
    d.name || "",
    d.invitedAs || "",
    d.attending === "yes" ? "Yes" : "No",
    d.guests || 0,
    d.note || "",
  ]);

  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(
    ContentService.MimeType.JSON
  );
}

function doGet() {
  return ContentService.createTextOutput("RSVP endpoint is running.");
}
