# Thành Phố Trên Mây và Đại Dương Vực Sâu

Bấm đúp index.html của game, chọn Hải trình 3D rồi chọn Thành mây hoặc Vực sâu. Hai vùng nạp chung gói hai-vung/canh.js tại chỗ. Cảnh cũ vẫn dùng được khi chờ dựng, khi gói bị thiếu hoặc khi khung hình đầu bị đen.

- Thành Mây bắt đầu ở 22 m. Dùng E lên 30 m, W đi tới tinh thể ở cổng có vòng sáng. Nhiệm vụ Đường bay dùng chính vị trí ba cổng do js/hai-trinh.js quản lý.
- Vực Sâu bắt đầu ở 8 m. Bơi về phía vòng sáng dưới chuông. Khi hoàn thành Định vị, cá voi đáp lại qua đường âm của vùng, tôn trọng nút tắt âm.
- Chọn Ngắm cảnh để ẩn bảng. Nút đổi giờ chuyển lần lượt qua đêm, ngày rồi về nắng chiều hoặc chạng vạng. Nút Nét chuyển qua Siêu nét, Mượt và về Nét. Hai vùng dùng chung thiết lập độ nét đã có trong Vịnh.
- Thêm `?thamquan` vào địa chỉ rồi chọn vùng để máy quay đi một vòng khoảng 39 giây. Dùng thêm `&dem` hoặc `&ngay` để đổi ánh sáng. Bấm Hiện bảng hay dùng phím lái để kết thúc. Chuyến tham quan chỉ thay đổi máy quay, không tự nhặt mẫu. Thời gian sẽ dài hơn nếu bật chế độ giảm chuyển động.
- So sánh bằng `?may=classic` hoặc `?sau=classic`. Lựa chọn `?cl=cao`, `?cl=vua` và `?cl=thap` đặt độ chi tiết. Dùng `&do` để xem kích thước khung vẽ và FPS.

## Dựng lại

Từ thư mục dự án có sẵn Three.js 0.187.0, Rolldown và các gói của dự án, chạy `node game/hai-vung/build.mjs`. Thay game bằng thư mục worktree khi cần. Giữ cả canh.js để mở được bằng file://. Giấy phép Three.js ở vinh-cao/lib. Hai vùng dùng chung hàm tạo nhiễu và đọc card đồ họa trong vinh-cao/js.

Các mô hình và hiệu ứng được tạo bằng mã, không cần mạng. Cảnh dựa trên tranh trong docs/ban-sac-3d. Mây dùng các lớp ảnh có độ sáng tính từ bề mặt nhiều thùy, chuyển động ở các độ sâu khác nhau. Cá voi, sứa, đàn cá, vòm đá và chuông đều là hình học 3D. Tọa độ tính theo mét, trục Y hướng lên.

## Kiểm tra sau khi sửa

Mở cả hai vùng, đổi giờ và độ nét, chuyển sang Rừng rồi quay lại. Kiểm việc lấy mẫu, vượt cả ba cổng, dừng và mở lại Định vị, bắt hai lần tín hiệu, đổi vùng và xác nhận ấn sao còn nguyên. Với máy chậm có thể dùng mức Vừa hoặc Mượt.
