# Cổng Triều 3D

Cảnh 3D cho đoạn gặp Bá tước Ferro ở cổng đá giữa biển (chương 1). Bấm đúp `index.html` của game là chạy, không cần máy chủ.

Bỏ hai dòng `cong-trieu.css` và `js/cong-trieu.js` trong `index.html` là game quay về tranh 2D cũ, không phải sửa gì khác.

## File nào làm gì

| File | Việc |
|---|---|
| `../js/cong-trieu.js` | Người nối cảnh với truyện: thay `window.TruyenCanh.cong`, chọn 3D hay ảnh, lái máy quay theo từng câu thoại, cho kéo để nhìn quanh |
| `../cong-trieu.css` | Kiểu dáng, lớp CSS mang tiền tố `ct-` |
| `canh.js` | Mã của cảnh, đã đóng gói cùng three.js 0.187.0. Đừng sửa tay |
| `da-nan.js`, `ferro-nan.js` | Khối đá và Bá tước đã nặn sẵn, nén thành chữ |
| `anh/` | Ảnh chụp từ chính cảnh này, dùng khi 3D chưa dựng xong hoặc máy yếu |
| `nguon/` | Mã nguồn chưa đóng gói, trang xem thử, công cụ dựng lại |
| `lib/` | Giấy phép MIT của three.js |

## 3D hay ảnh

1. Mở cổng là hiện ảnh ngay, người chơi không phải chờ.
2. Phía sau, game nạp ba file trên rồi dựng cảnh. Nếu đang đứng trong phòng thầy mà truyện sắp ra cổng thì dựng từ lúc đó.
3. Game vẽ thử 24 khung hình để đo. Từ 24 khung/giây trở lên thì sang câu thoại kế tiếp đổi thành 3D. Chậm thì hạ độ nét một nấc rồi đo lại, vẫn chậm thì giữ ảnh.
4. Không có card đồ họa thật, không có WebGL2 (bộ vẽ 3D của trình duyệt), hoặc máy đang bật "giảm chuyển động": giữ ảnh.

Khi có chuyện để chọn thì góc trái hiện nút "Xem cảnh 3D" hoặc "Để ảnh cho nhẹ". Trình duyệt nhớ ở khóa `phb:cong-3d`: `1` luôn 3D, `0` luôn ảnh, `yeu:<tên card>` đã đo và không đủ mượt. Xóa khóa này là game đo lại từ đầu.

## Truyện đổi thì sửa ở đâu

`truyen.js` chỉ gọi năm hàm: `mo()`, `nhin()`, `yen()`, `doi(ngay)`, `dong()`. Cần thêm động tác mới thì gọi thẳng cảnh trong `js/cong-trieu.js`, biến `May.c`:

| Hàm của cảnh | Việc |
|---|---|
| `den('xa' \| 'gap' \| 'mat' \| 'chon', giây)` | Máy quay đi tới: toàn cảnh, tầm trò chuyện, sát mặt, chỗ chọn câu trả lời. Góc khai ở `GOC_NHIN` trong `nguon/js/canh-cong.js`, có bản riêng cho màn hình dọc |
| `net('khoc')` | Đổi nét mặt, đủ 9 nét như Bá tước 2D |
| `noi(true)`, `cui(true)`, `uong()` | Mấp máy miệng, cúi người, đưa lọ thuốc lên uống |
| `nhin('mat')`, `nhinLiko()`, `nhin(null)` | Mắt nhìn người chơi, nhìn Liko, nhìn tự do |
| `mua.dat('len' \| 'dung' \| 'xuong')` | Mưa bay lên, đứng yên, rơi xuống |
| `doiMua()` | Mưa đổi chiều, rỉ bong ra, dải magie hiện trên cổ tay |
| `cho(giây)` | Hẹn theo đồng hồ của cảnh, máy chậm cũng không lệch |

Bước truyện nào cần dựng sẵn cảnh thì thêm tên bước vào `SAP`, bước nào Bá tước uống thuốc thì thêm vào `UONG` (đầu file `js/cong-trieu.js`).

## Dựng lại sau khi sửa `nguon/`

```bash
npm pack three@0.187.0 && tar -xzf three-0.187.0.tgz     # ra thư mục package/
npm i rolldown                                           # công cụ gói nhiều file thành một
node cong-trieu/nguon/cong-cu/dong-goi.mjs package cong-trieu/canh.js
```

Xem thử riêng cảnh này: mở một máy chủ tĩnh ở thư mục `cong-trieu/` rồi vào `/nguon/index.html` (trang này lấy three.js từ jsdelivr nên cần mạng).

Đổi hình của cảnh thì chụp lại ảnh thay thế: `chup-anh-thay.cjs` rồi `goi-anh.py`, và chép vị trí in ra vào hằng `ANH` ở `js/cong-trieu.js`. Đổi khối đá hay thân Bá tước thì chạy các file trong `nguon/cong-cu/nan/` (cần Python có `bpy`), rồi `goi.py`.

## Kiểm

```bash
NODE_PATH=$(npm root -g) node kiem/kiem-cong-trieu-trinh-duyet.mjs
```

Bài kiểm chơi ba đoạn ở cổng bằng 3D, kéo chuột nhìn quanh, và xem đóng cổng có dọn sạch không. Phần giữ ảnh nằm sẵn trong hai bài kiểm cốt truyện phần 2 và 3.
