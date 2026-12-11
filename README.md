# Khảo sát khung thép (bản chạy không cần mạng)

Mở bằng Safari trên iPad, bấm Chia sẻ > "Thêm vào MH chính". Sau lần mở đầu tiên, ứng dụng chạy được khi không có mạng; số liệu lưu trên iPad.

## Tự đẩy số liệu lên Google Drive

1. Vào https://script.google.com > Dự án mới, xoá nội dung mẫu, dán file `apps_script.gs`, đổi `KEY`.
2. Triển khai > Tuỳ chọn triển khai mới > Loại: Ứng dụng web. Thực thi với tư cách: Tôi. Người có quyền truy cập: Bất kỳ ai. Bấm Triển khai, cho phép quyền Drive.
3. Chép địa chỉ "URL ứng dụng web" (đuôi `/exec`).
4. Trên iPad bấm nút "Drive", dán địa chỉ và mã khoá, bấm "Lưu và đẩy ngay".

Mỗi xưởng là một file JSON trong thư mục "Khao sat iPad" trên Drive. Cài Google Drive cho máy tính để thư mục này tự về máy.

## Nhà phố / văn phòng BTCT
Trang `btct.html` (nút **Nhà BTCT** trên thanh công cụ) là phần khảo sát riêng cho nhà bê tông cốt thép: lưới trục, tầng, cột, dầm, sàn, móng, tường, cầu thang, mái, vật liệu, hiện trạng; báo cáo và xuất Word. Dùng chung cài đặt Drive với phần nhà xưởng, lưu cùng thư mục "Khao sat iPad".
