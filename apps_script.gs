// Dán toàn bộ file này vào Google Apps Script (script.google.com > Dự án mới), sửa KEY, rồi Triển khai > Ứng dụng web.
const KEY = 'doi-ma-nay';            // mã khoá, nhập giống hệt trong nút "Drive" trên iPad
const FOLDER = 'Khao sat iPad';      // thư mục trên Google Drive

function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  if (KEY && d.key !== KEY) return ContentService.createTextOutput('sai ma khoa');
  const it = DriveApp.getFoldersByName(FOLDER);
  const folder = it.hasNext() ? it.next() : DriveApp.createFolder(FOLDER);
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
