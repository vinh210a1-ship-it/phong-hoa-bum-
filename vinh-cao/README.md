# Vịnh Mưa Ngược trong Hải trình

Chạy node serve.mjs từ thư mục dự án, mở http://127.0.0.1:5174/ và chọn Hải trình 3D. Để so với cảnh cũ, mở http://127.0.0.1:5174/?vinh=classic trong thẻ khác.

Cảnh dựa trên docs/mau-3d-cao của Claude. Nút ánh sáng chuyển từ hoàng hôn sang đêm, ngày rồi về hoàng hôn. Giữ W để bay tới tinh thể. Nút Ngắm cảnh ẩn bảng điều khiển. Khi mở lần đầu, chờ góc dưới hiện FPS và tên GPU. Trình duyệt có thể khựng trong lúc biên dịch chương trình vẽ.

File js/hai-trinh.js của game giữ điều khiển, lưu mẫu và chuyển vùng. Riêng Vịnh nạp canh.js, một gói độc lập để thay đổi sương mù mà không ảnh hưởng bộ vẽ ở ba vùng khác. Nếu không nạp được gói, game tiếp tục dùng cảnh cũ.

Mã nguồn cảnh nằm trong js/ tại đây. Sau khi sửa, chạy node game/vinh-cao/build.mjs từ thư mục gốc dự án với các gói npm đã cài để tạo lại canh.js. Giữ giấy phép trong lib/ và tai-nguyen/.

## Độ nét trong Vịnh

Bấm nút ở cạnh FPS để chuyển Nét → Siêu nét → Mượt. Game ghi nhớ trên trình duyệt bằng khóa vinh:do-net. Trên máy tính, Nét và Siêu nét giữ độ phân giải khi tốc độ giảm. Mượt dùng tỉ lệ cố định 85% và tắt tia sáng. Màn hình rất lớn vẫn có giới hạn bộ nhớ 4,8 triệu điểm.

Cao dùng ảnh phản chiếu 1024×1024, Vừa dùng 512×512. Mở cửa sổ nhỏ trên máy tính mặc định dùng Vừa. Máy có con trỏ chính dạng cảm ứng mặc định dùng Điện thoại với ảnh phản chiếu 256×256. Chỉ trên Điện thoại, Nét tự giảm từ 100% xuống 85%, 72% rồi 60% khi hai lần đo liên tiếp đều dưới 27 FPS.

### Đo thử trong game

Mở http://127.0.0.1:5174/?do rồi vào Thám hiểm 3D. Góc dưới hiện tốc độ khung hình, GPU, mức đồ họa, kích thước khung 3D và cạnh ảnh phản chiếu theo pixel. Khi đo, game bắt đầu ở Nét cố định và không ghi đè lựa chọn đã lưu. Có thể thêm `&cl=cao`, `&cl=vua` hoặc `&cl=thap` để ép mức đồ họa, `&tuchinh` để thử tự giảm ở Nét (sàn 85% trên máy tính) hoặc `&codinh` để khóa tỉ lệ.

Khi đứng yên, js/nen-tinh.js giữ màu và độ sâu của đá, kiến trúc và cây xa. Nếu đủ ngân sách điểm ảnh thì lấy 4 mẫu mỗi điểm cho phần này. Khi bay hoặc quay, vẽ lại cảnh trực tiếp. Nước, mưa, sinh vật, tán cây gần, kim đồng hồ vẫn hoạt động. Chuyển ánh sáng, nhặt mẫu hay đổi cỡ khung đều làm mới nền.

Xem ảnh đối chiếu tại docs/Vinh-3D-v2/Do-net/so-sanh.html. Mã nguồn kế thừa phần tối ưu vân đá, lớp phản chiếu và tia sáng của Claude ngày 20/12.
