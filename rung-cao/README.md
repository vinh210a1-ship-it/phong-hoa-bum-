# Rừng Đại Thụ trong Hải trình 3D

Mở `index.html` của game, vào Hải trình 3D rồi chọn Rừng. Khi mở lần đầu, cảnh cũ vẫn chạy trong lúc dựng rừng và biên dịch vật liệu. Nút Nét cùng tên GPU xuất hiện khi dựng xong.

- Giữ E để lên khoảng 16 m, W để tiến về phía tinh thể, Q để hạ xuống. Kéo để đổi hướng, R để trở về điểm đầu.
- Nút ánh sáng chuyển từ bình minh sang đêm, ngày rồi về bình minh. Sau khi lấy mẫu, chọn Đèn trong lá và chạm ba đom đóm ngọc.
- Thêm `?thamquan&dem` vào địa chỉ trước khi vào Rừng để xem một vòng bay đêm khoảng 42 giây. Dùng `?thamquan` để bay lúc bình minh. Chọn Hiện bảng hoặc bấm phím lái để kết thúc sớm. Máy quay tham quan độc lập với vị trí người chơi.
- Dùng `?rung=classic` để so với rừng cũ. `?cl=thap`, `?cl=vua` và `?cl=cao` chọn mức dựng cảnh. Thêm `&do` để xem tốc độ, kích thước ảnh và độ phân giải phản chiếu. Mức Vừa và Cao chỉ đổi độ nét khi người chơi chọn. Mức điện thoại có thể giảm độ nét khi chạy chậm, tắt bằng `&codinh`.

## Mã nguồn

Cảnh phát triển từ mẫu rừng của Claude trong `docs/mau-3d-rung`. Dùng chung các mô-đun nước, trời, cây, đá, vật liệu, hậu kỳ và chẩn đoán ở `vinh-cao/js`. Giữ giấy phép Three.js trong `vinh-cao/lib` và thông tin tài nguyên tại `vinh-cao/tai-nguyen`.

`js/hai-trinh.js` ở thư mục game giữ điều khiển, lưu mẫu, thử thách và chuyển vùng. Gói `rung-cao/canh.js` chỉ nạp khi vào Rừng. Nếu nạp thất bại, game dùng cảnh cũ. Điểm lấy mẫu (0, 16, −9) trong Hải trình tương ứng (5, 16, −22) trong rừng.

Sau khi sửa mã trong `rung-cao/js`, chạy `node game/rung-cao/build.mjs` từ thư mục dự án có sẵn Three.js 0.187.0 và Rolldown. Nếu làm trong worktree, thay đường dẫn lệnh bằng đường dẫn tới `build.mjs` của worktree. Lưu cả `canh.js` đã đóng gói để có thể mở game bằng cách bấm đúp mà không cần máy chủ hay tải tài nguyên từ mạng.
