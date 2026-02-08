
/**
 * SISTEM MANAJEMEN KLAIM DISTRIBUTOR - BACKEND V2.7
 * Author: Senior Developer
 * Spreadsheet ID: 1ZcUoQjZbMCuescf6L-11gEa0XyiL1F35yn11dGhCtZI
 */

const SS_ID = "1ZcUoQjZbMCuescf6L-11gEa0XyiL1F35yn11dGhCtZI";
const SS = SpreadsheetApp.openById(SS_ID);
const SH_USER = "Data_User";
const SH_KLAIM = "Data_Klaim";

function doGet(e) {
  const action = e.parameter.action;
  if (action === 'getClaims') return getClaims();
  if (action === 'getUsers') return getUsers();
  
  return HtmlService.createHtmlOutputFromFile('index')
    .setTitle('SMC Portal - Distributor System')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

function doPost(e) {
  try {
    const payload = JSON.parse(e.postData.contents);
    const action = payload.action;
    const data = payload.data;

    switch(action) {
      case 'loginAuth': return loginAuth(data);
      case 'addClaim': return addClaim(data);
      case 'processAction': return processAction(data);
      case 'saveUser': return saveUser(data);
      case 'deleteUser': return deleteUser(data);
      case 'updatePassword': return updatePassword(data);
      default: return createJsonResponse({ status: "error", message: "Action not recognized" });
    }
  } catch (err) {
    return createJsonResponse({ status: "error", message: err.toString() });
  }
}

function updatePassword(d) {
  const sheet = SS.getSheetByName(SH_USER);
  const data = sheet.getDataRange().getValues();
  let rowIndex = -1;

  const targetUser = String(d.username || "").trim();
  if (!targetUser) return createJsonResponse({ status: "error", message: "Username kosong" });

  for (let i = 1; i < data.length; i++) {
    const rowUsername = String(data[i][4] || "").trim(); // Kolom E
    if (rowUsername === targetUser) { 
      rowIndex = i + 1; 
      break; 
    }
  }

  if (rowIndex === -1) return createJsonResponse({ status: "error", message: "User '" + targetUser + "' tidak ditemukan di database" });

  sheet.getRange(rowIndex, 6).setValue(String(d.newPassword).trim()); // Kolom F (Index 6)
  return createJsonResponse({ status: "success", message: "Password berhasil diperbarui" });
}

/** LOGIKA OTENTIKASI **/
function loginAuth(d) {
  const sheet = SS.getSheetByName(SH_USER);
  const data = sheet.getDataRange().getValues();
  
  for (let i = 1; i < data.length; i++) {
    const row = data[i];
    const username = String(row[4] || "").trim(); // Kolom E (Username)
    const password = String(row[5] || "").trim(); // Kolom F (Password)
    
    if (username === String(d.username).trim() && password === String(d.password).trim()) {
      if (row[3] !== "Active") return createJsonResponse({ status: "error", message: "User status is Inactive" });
      
      return createJsonResponse({
        status: "success",
        user: {
          email: row[0],
          nama: row[1],
          role: row[2],
          status: row[3],
          username: username
        }
      });
    }
  }
  return createJsonResponse({ status: "error", message: "Username atau Password Salah!" });
}

function getClaims() {
  const sheet = SS.getSheetByName(SH_KLAIM);
  const rows = sheet.getDataRange().getValues();
  const headers = rows[0];
  const data = rows.slice(1).map(row => {
    let obj = {};
    headers.forEach((h, i) => obj[h] = row[i]);
    return obj;
  });
  return createJsonResponse(data);
}

function addClaim(d) {
  const sheet = SS.getSheetByName(SH_KLAIM);
  const newRow = [
    d.id, d.timestamp, d.emailDistributor, d.jenisKlaim, d.detailProgram, 
    d.nominal, d.linkDokumen, d.status, "", "", "", "", "", ""
  ];
  sheet.appendRow(newRow);
  return createJsonResponse({ status: "success", message: "Klaim berhasil disimpan" });
}

function processAction(d) {
  const sheet = SS.getSheetByName(SH_KLAIM);
  const data = sheet.getDataRange().getValues();
  let rowIndex = -1;
  
  for (let i = 1; i < data.length; i++) {
    if (data[i][0] === d.id) { rowIndex = i + 1; break; }
  }
  
  if (rowIndex === -1) return createJsonResponse({ status: "error", message: "ID Klaim tidak ditemukan" });
  sheet.getRange(rowIndex, 8).setValue(d.status);
  const roleMap = { "Admin": 9, "Trade_Deal": 10, "Manager_Sales": 11, "Manager_Finance": 12, "Direktur": 13 };
  if (roleMap[d.role]) {
    sheet.getRange(rowIndex, roleMap[d.role]).setValue(d.log);
  }
  if (d.reason) {
    sheet.getRange(rowIndex, 14).setValue(d.reason);
  }
  return createJsonResponse({ status: "success" });
}

function getUsers() {
  const sheet = SS.getSheetByName(SH_USER);
  const rows = sheet.getDataRange().getValues();
  const headers = rows[0];
  const data = rows.slice(1).map(row => {
    let obj = {};
    headers.forEach((h, i) => obj[h] = row[i]);
    return obj;
  });
  return createJsonResponse(data);
}

function saveUser(d) {
  const sheet = SS.getSheetByName(SH_USER);
  const data = sheet.getDataRange().getValues();
  let rowIndex = -1;
  for (let i = 1; i < data.length; i++) {
    if (data[i][4] === d.Username) { rowIndex = i + 1; break; }
  }
  const rowData = [d.Email, d.Nama_Lengkap, d.Role, d.Status, d.Username, d.Password];
  if (rowIndex > -1) {
    sheet.getRange(rowIndex, 1, 1, 6).setValues([rowData]);
  } else {
    sheet.appendRow(rowData);
  }
  return createJsonResponse({ status: "success" });
}

function deleteUser(d) {
  const sheet = SS.getSheetByName(SH_USER);
  const data = sheet.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    if (data[i][4] === d.Username) {
      sheet.deleteRow(i + 1);
      return createJsonResponse({ status: "success" });
    }
  }
  return createJsonResponse({ status: "error", message: "User tidak ditemukan" });
}

function createJsonResponse(data) {
  return ContentService.createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
