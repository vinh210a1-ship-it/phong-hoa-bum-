# Mặt Trăng Bạc 3D

Vùng thứ năm của phần Thám hiểm 3D: hồ bạc soi bóng Trái Đất, rừng cây bạc, cây đa của chú Cuội, Thỏ Ngọc máy giã thuốc. Người chơi thả dây đồng xuống hồ, cây bạc mọc thành bậc thang, leo lên lấy **Muối mặt trăng** mang về Xưởng. Bấm đúp `index.html` của game là chạy, không cần máy chủ.

Bỏ hai dòng `mat-trang.css` và `js/mat-trang.js` trong `index.html` là game về như cũ, không phải sửa gì khác.

## File nào làm gì

| File | Việc |
|---|---|
| `../js/mat-trang.js` | Người nối cảnh với game: thêm nút "Mặt trăng" vào hàng nút `#vRoutes`, mở cảnh trong khung phủ kín màn hình, mở khóa nguyên liệu, nhớ lựa chọn |
| `../mat-trang.css` | Kiểu của khung và lúc phòng phía sau nghỉ, tiền tố `mt-` |
| `index.html`, `trang.css` | Trang của cảnh: nút, chữ, bố cục máy tính và điện thoại |
| `vo.js` | Chọn 3D hay ảnh, đo độ mượt, chơi bằng ảnh, và **mọi lời trên nút, lời dẫn** (`NUT`, `LOI`). Sửa lời ở đây là xong, không phải đóng gói lại |
| `canh.js` | Mã của cảnh, đã đóng gói cùng three.js 0.187.0. Đừng sửa tay |
| `cay-da-nan.js`, `trai-dat.js` | Cây đa đã nặn sẵn (5 MB) và ảnh Trái Đất, chỉ nạp khi dựng 3D |
| `anh/` | Tám ảnh chụp từ chính cảnh này: `ngang-` cho máy tính, `doc-` cho điện thoại dọc |
| `nguon/` | Mã nguồn chưa đóng gói và công cụ dựng lại |
| `GHI-CONG.md`, `lib/` | Nguồn ảnh, dữ liệu và giấy phép |

## 3D hay ảnh

1. Mở vùng này là hiện ảnh ngay, đúng góc nhìn mở đầu của cảnh 3D. Thanh chờ nằm dưới, có nút "Chơi bằng ảnh" cho ai không muốn đợi.
2. Dựng xong thì vẽ thử 24 khung hình để đo. Từ 24 khung/giây trở lên thì ảnh tan ra thành 3D. Chậm thì hạ độ nét một nấc rồi đo lại, vẫn chậm thì chơi bằng ảnh: đủ các bước, vẫn lấy được muối.
3. Không có card đồ họa thật, chip Intel UHD (đã đo 9 đến 14 khung/giây), không có WebGL2 (bộ vẽ 3D của trình duyệt), hoặc máy đang bật "giảm chuyển động": chơi bằng ảnh, có nút "Xem cảnh 3D" cho ai vẫn muốn.

Trình duyệt nhớ ở `phb:trang-3d` (nghĩa từng giá trị ghi đầu `vo.js`), mức hình ở `phb:trang-muc`, đã lấy muối ở `phb:mat-trang`. Xóa khóa `phb:trang-3d` là game đo lại từ đầu.

Bật admin thì góc dưới bên phải hiện số khung/giây và tên card.

## Dựng lại sau khi sửa `nguon/`

```bash
npm pack three@0.187.0 && tar -xzf three-0.187.0.tgz     # ra thư mục package/
npm i rolldown                                           # công cụ gói nhiều file thành một
node mat-trang/nguon/cong-cu/dong-goi.mjs package mat-trang/canh.js
NODE_PATH=$(npm root -g) node mat-trang/nguon/cong-cu/chup-anh.mjs     # hình cảnh đổi thì chụp lại ảnh thay thế
```

Đổi cây đa hoặc ảnh Trái Đất: dựng lại file dạng module (`lam-den-dem.py`, `lam-tai-nguyen.py`; cây đa bằng Blender, kịch bản ở thư mục dự án `mau-3d-trang/`), rồi `tach-du-lieu.py`.

## Kiểm

```bash
NODE_PATH=$(npm root -g) node kiem/kiem-mat-trang-trinh-duyet.mjs
```

Chơi hết một vòng trong game bằng ảnh (1280 và 390 px) và bằng 3D, xem muối có mở ở Xưởng không, đóng cảnh có dọn sạch không.
