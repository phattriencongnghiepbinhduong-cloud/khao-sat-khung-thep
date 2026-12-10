// Dán toàn bộ file này vào Google Apps Script (script.google.com > Dự án mới), sửa KEY, rồi Triển khai > Ứng dụng web.
const KEY = 'doi-ma-nay';            // mã khoá, nhập giống hệt trong nút "Drive" trên iPad
const FOLDER = 'Khao sat iPad';      // thư mục trên Google Drive

function getFolder_() {
  const it = DriveApp.getFoldersByName(FOLDER);
  return it.hasNext() ? it.next() : DriveApp.createFolder(FOLDER);
}

// iPad gọi để lấy lại toàn bộ hạng mục đã lưu trên Drive
function doGet(e) {
  if (KEY && (e.parameter.key || '') !== KEY) return ContentService.createTextOutput('[]').setMimeType(ContentService.MimeType.JSON);
  const out = [];
  const files = getFolder_().getFiles();
  while (files.hasNext()) {
    const f = files.next();
    if (!/\.json$/i.test(f.getName())) continue;
    try { out.push(JSON.parse(f.getBlob().getDataAsString())); } catch (err) {}
  }
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  if (KEY && d.key !== KEY) return ContentService.createTextOutput('sai ma khoa');
  const folder = getFolder_();
  const name = ((d.ct || 'Chua co ten cong trinh') + ' - ' + (d.ten || 'Hang muc') + ' - ' + d.id)
    .replace(/[\\\/:*?"<>|]/g, '_') + '.json';
  const body = JSON.stringify(d.data, null, 1);
  let file = null;
  const files = folder.getFiles();
  while (files.hasNext()) { const f = files.next(); if (f.getDescription() === d.id) { file = f; break; } }
  if (file) { file.setContent(body); file.setName(name); }
  else { file = folder.createFile(name, body, MimeType.PLAIN_TEXT); file.setDescription(d.id); }
  return ContentService.createTextOutput('ok');
}
