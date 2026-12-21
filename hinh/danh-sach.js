// Danh sách hình pixel đã có (ChatGPT thêm id khi vẽ xong hình mới; id phải trùng id trong THUOC / NGUYEN_LIEU).
// Hình đặt ở hinh/thuoc/<id>.png và hinh/nl/<id>.png, cỡ 256×256 (bản 32×32 gốc ở hinh/goc/).
// Id không có trong danh sách thì game vẫn vẽ hình cũ. Không dùng fetch để dò file vì game chạy bằng file://.
window.HINH_PX = {
  thuoc: [
    'thatBai', 'coBap', 'bangHoa', 'voCuc', 'nguGat', 'mucTangHinh',
    'caramen', 'suaDong', 'traChanh', 'tiHon', 'bay', 'tocAfro',
    'tocCauVong', 'phatSang', 'meoTai', 'rauDai', 'dongBang', 'giongChuot',
    'thongMinh', 'khongLo', 'tangHinh', 'nhayMua', 'cuoi', 'chuotTiHon',
    'nguoiKhong', 'dauThan', 'meoKhongLo', 'disco', 'phuThuy', 'gauBang',
    'maTroi', 'thienThan', 'hocGia', 'sieuSao', 'rongBay', 'phuongHoang',
    'thienHa', 'quayNguoc', 'vuaPhaLuoi', 'huyenThoai', 'bomSaHoang',
  ],
  nl: [
    'n-chanh', 'x-nam', 'x-long', 'r-cucquang', 'n-nuoc', 'n-sua',
    'n-duong', 'n-muoi', 'n-mat', 'n-trung', 'n-cacao', 'n-soda',
    'n-giam', 'x-tieu', 'x-sung', 'x-sao', 'x-khoi', 'x-matcv',
    'x-suameo', 'x-toc', 'x-bachha', 'x-rong', 'n-botmi', 'n-dau',
    'n-tra', 'n-gung', 'n-cafe', 'r-lua', 'r-cauvong', 'r-bot',
    'r-yen', 'r-tro', 'r-sam', 'r-bum', 'r-may', 'r-gio',
    'r-da', 'r-sualac', 'r-trang', 'r-muoitrang', 'r-vay', 'r-banh',
    'r-keo', 'r-hatdau', 'r-coi', 'r-kim', 'r-mong', 'r-quanco',
    'r-bong', 'r-giay', 'r-nuocmatliko', 'b-botset', 'b-keocv', 'b-thachmay',
    'b-luaxanh', 'b-botsieu', 'b-trasao', 'b-banhbay', 'b-dauthan', 'b-cafesam',
    'b-nuoctrang', 'b-vaysang', 'b-troam', 'b-botmong', 'b-mambum', 'b-sualaccb',
    'b-muoirang', 'b-botnguoc', 'b-yenlang', 'b-cochien', 'b-dauthanlon', 't-sieusao',
    't-banghoa', 't-maymo', 't-cuongphong', 't-phuong', 't-thienha', 't-thoigian',
    't-theluc', 't-bongvang', 't-tritue', 'r-vuongmien', 'r-sambac', 'r-phaohoa',
    'b-trungbum', 'b-vuongmienlua', 'b-phaohoasieu', 't-sahoang',
  ],
};
