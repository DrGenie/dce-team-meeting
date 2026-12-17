/* Optional: collect meeting notes from several devices in one Google Sheet.

   1. Create a new Google Sheet. Extensions > Apps Script. Paste this file, save.
   2. Deploy > New deployment > Web app.
      Execute as: Me. Who has access: Anyone.
   3. Copy the web app URL into js/config.js as endpoint, then commit.

   Each "Send to team sheet" adds a row to the Submissions tab and rewrites the
   Latest tab with one row per agenda item. "Load latest" returns the newest copy.
   Anyone with the site link can send notes, so keep the site link within the team. */

function doPost(e) {
  var data = JSON.parse(e.postData.contents);
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sub = ss.getSheetByName("Submissions") || ss.insertSheet("Submissions");
  if (sub.getLastRow() === 0) sub.appendRow(["Received", "Sent by", "Minutes", "Notes file (JSON)"]);
  sub.appendRow([new Date(), data.who || "", (data.minutes || "").slice(0, 49000), JSON.stringify(data.state).slice(0, 49000)]);

  var latest = ss.getSheetByName("Latest") || ss.insertSheet("Latest");
  latest.clear();
  var rows = [["Item", "Decision", "Agreed or changed", "Missing", "Notes", "Action", "Owner", "Due"]];
  var items = (data.state && data.state.items) || {};
  Object.keys(items).sort().forEach(function (id) {
    var v = items[id];
    rows.push([id, v._decision || "", v._changes || "", v._missing || "", v._notes || "",
      v._action === "Yes" ? v._act || "" : "", v._action === "Yes" ? v._owner || "" : "", v._action === "Yes" ? v._due || "" : ""]);
  });
  latest.getRange(1, 1, rows.length, rows[0].length).setValues(rows);
  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  var sub = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Submissions");
  var out = {};
  if (sub && sub.getLastRow() > 1) {
    var r = sub.getRange(sub.getLastRow(), 1, 1, 4).getValues()[0];
    out = { received: r[0], who: r[1], state: JSON.parse(r[3]) };
  }
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}
