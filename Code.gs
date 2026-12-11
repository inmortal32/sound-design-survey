/**
 * Google Sheetsの「回答」シートにアンケート回答を保存します。
 *
 * 初回設定：
 * 1. Google Sheetsで「回答」という名前のシートを作成
 * 2. 拡張機能 > Apps Script にこのコードを貼り付け
 * 3. ウェブアプリとしてデプロイ
 * 4. 発行されたURLをscript.jsのCONFIG.appsScriptUrlへ設定
 */

const SHEET_NAME = "回答";
const HEADERS = [
  "送信日時",
  "参加者ID",
  "パート",
  "音源ID",
  "音源ラベル",
  "プロンプト",
  "評価項目キー",
  "評価項目",
  "評価値",
  "全体コメント"
];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);

  try {
    const payload = JSON.parse(e.postData.contents || "{}");

    if (!payload.participantId || !Array.isArray(payload.records) || payload.records.length === 0) {
      throw new Error("Required data is missing.");
    }

    const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = spreadsheet.getSheetByName(SHEET_NAME);

    if (!sheet) {
      throw new Error('Sheet "' + SHEET_NAME + '" was not found.');
    }

    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
    }

    const submittedAt = payload.submittedAt ? new Date(payload.submittedAt) : new Date();
    const participantId = safeCell_(payload.participantId);

    const rows = payload.records.map(record => [
      submittedAt,
      participantId,
      safeCell_(record.part),
      safeCell_(record.soundId),
      safeCell_(record.soundLabel),
      safeCell_(record.prompt),
      safeCell_(record.metric),
      safeCell_(record.metricLabel),
      Number(record.score),
      safeCell_(record.overallComment)
    ]);

    const startRow = sheet.getLastRow() + 1;
    sheet.getRange(startRow, 1, rows.length, HEADERS.length).setValues(rows);

    return jsonResponse_({ status: "success", savedRows: rows.length });
  } catch (error) {
    console.error(error);
    return jsonResponse_({ status: "error", message: String(error.message || error) });
  } finally {
    lock.releaseLock();
  }
}

function safeCell_(value) {
  const text = value === null || value === undefined ? "" : String(value);
  // Sheets上で入力値が数式として実行されることを防止
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function jsonResponse_(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}

/** Apps Scriptエディタから実行して、保存先シートを初期化できます。 */
function setupSheet() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = spreadsheet.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = spreadsheet.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) sheet.appendRow(HEADERS);
  sheet.setFrozenRows(1);
}
