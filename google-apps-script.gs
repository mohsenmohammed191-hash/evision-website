/**
 * E-VISION — استقبال الليدز في Google Sheet
 * الصق الكود ده في: الشيت ← Extensions ← Apps Script
 * وبعدين Deploy ← New deployment ← Web app (التفاصيل في SETUP.md)
 */
const SHEET_NAME = "Leads";
const HEADERS = ["التاريخ", "الاسم", "الموبايل", "البلد", "المدينة", "نوع الوحدة", "المساحة", "السعر التقريبي", "تفاصيل", "الصفحة"];
const NOTIFY_EMAIL = ""; // (اختياري) اكتب إيميلك هنا لو عايز إشعار بكل ليد جديد

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sh = ss.getSheetByName(SHEET_NAME);
    if (!sh) sh = ss.insertSheet(SHEET_NAME);
    if (sh.getLastRow() === 0) {
      sh.appendRow(HEADERS);
      sh.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
      sh.setFrozenRows(1);
      sh.setRightToLeft(true);
    }
    const p = e.parameter || {};
    const clean = (v) => String(v || "").replace(/^[=+\-@]/, "'$&").slice(0, 1000); // يمنع حقن الفورمولات
    const row = [new Date(), p.name, p.phone, p.country, p.city, p.unitType, p.area, p.estimate, p.message, p.page].map(
      (v, i) => (i === 0 ? v : clean(v))
    );
    sh.appendRow(row);

    if (NOTIFY_EMAIL) {
      MailApp.sendEmail(NOTIFY_EMAIL, "ليد جديد من موقع E-VISION: " + p.name,
        HEADERS.map((h, i) => h + ": " + row[i]).join("\n"));
    }
    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err) })).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
