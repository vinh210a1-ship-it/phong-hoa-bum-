// Danh sách hình pixel đã có (ChatGPT thêm id khi vẽ xong hình mới; id phải trùng id trong THUOC / NGUYEN_LIEU).
// Hình đặt ở hinh/thuoc/<id>.png và hinh/nl/<id>.png, cỡ 256×256 (bản 32×32 gốc ở hinh/goc/).
// Id không có trong danh sách thì game vẫn vẽ hình cũ. Không dùng fetch để dò file vì game chạy bằng file://.
window.HINH_PX = {
  thuoc: ['thatBai', 'coBap', 'bangHoa', 'voCuc'],
  nl: ['n-chanh', 'x-nam', 'x-long', 'r-cucquang'],
};
