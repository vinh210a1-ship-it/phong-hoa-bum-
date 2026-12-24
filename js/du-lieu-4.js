/* =========================================================================
   PHÒNG HÓA BÙM! — DỮ LIỆU ĐỢT 4: cây chế tạo nhiều tầng, 8 bậc độ hiếm, nhiệm vụ, Liko Ronaldo
   Mọi món mới đều HƯ CẤU (nhãn KHÔNG CÓ THẬT), trừ đồ bếp thật (that: true) và món "Trà chanh".
   Không có công thức hóa chất nguy hiểm. Số gram chỉ để chơi.
   ========================================================================= */

/* 8 bậc độ hiếm (độ hiếm trong game, không liên quan giá trị thật) */
const DO_HIEM = [
  null,
  { ten: 'Thường', mau: '#8f8aa3' },
  { ten: 'Phổ biến', mau: '#3fa52a' },
  { ten: 'Khá hiếm', mau: '#1f8fd6' },
  { ten: 'Hiếm', mau: '#6a48f0' },
  { ten: 'Sử thi', mau: '#e0337a' },
  { ten: 'Huyền thoại', mau: '#e57300' },
  { ten: 'Thần thoại', mau: '#d0102e' },
  { ten: 'Vô cực', mau: '#2b1a4a', cauVong: true }
];

/* gắn bậc hiếm và tầng cho nguyên liệu cũ: đồ bếp bậc 1, đồ bịa bậc 2 */
NGUYEN_LIEU.forEach((n) => { n.hiem = n.that ? 1 : 2; n.tang = 1; });

/* ---------- nguyên liệu thô mới (tầng 1) ----------
   mo: điều kiện mở. {doan, so}: khám phá đủ số phản ứng loại đó ở phòng lab; {kp}: tổng phản ứng đã khám phá;
   {dap}: dập đúng bao nhiêu sự cố; {diem}: đổi ở Chợ bằng Điểm lab; {nv}: phần thưởng nhiệm vụ (xem NHIEM_VU) */
NGUYEN_LIEU.push(
  { id: 'n-botmi', ten: 'Bột mì', mau: '#fff3d6', that: true, hinh: 'bot', hiem: 1, tang: 1 },
  { id: 'n-dau', ten: 'Dầu ăn', mau: '#ffd23f', that: true, hinh: 'lo', hiem: 1, tang: 1 },
  { id: 'n-tra', ten: 'Trà xanh', mau: '#8be33d', that: true, hinh: 'la', hiem: 1, tang: 1 },
  { id: 'n-gung', ten: 'Gừng', mau: '#e8b46a', that: true, hinh: 'qua', hiem: 1, tang: 1 },
  { id: 'n-cafe', ten: 'Cà phê', mau: '#5a3418', that: true, hinh: 'bot', hiem: 1, tang: 1 },

  { id: 'r-lua', ten: 'Tinh chất Lửa Bùm', mau: '#ff5a1f', hinh: 'lo', hiem: 3, tang: 1, mo: { doan: 'no', so: 3 } },
  { id: 'r-cauvong', ten: 'Tinh chất Cầu Vồng', mau: '#ff6bd5', hinh: 'lo', hiem: 3, tang: 1, mo: { doan: 'mau', so: 3 } },
  { id: 'r-bot', ten: 'Tinh chất Bọt Bong', mau: '#bfe9ff', hinh: 'lo', hiem: 3, tang: 1, mo: { doan: 'bot', so: 3 } },
  { id: 'r-yen', ten: 'Tinh chất Êm Ru', mau: '#e8e0ff', hinh: 'lo', hiem: 3, tang: 1, mo: { doan: 'khong', so: 2 } },
  { id: 'r-tro', ten: 'Tro Phượng Hoàng', mau: '#ff8a1f', hinh: 'bot', hiem: 4, tang: 1, mo: { dap: 3 } },
  { id: 'r-sam', ten: 'Hạt Sấm', mau: '#ffe14a', hinh: 'qua', hiem: 4, tang: 1, mo: { kp: 20 } },
  { id: 'r-bum', ten: 'Hạt giống Bùm', mau: '#8be33d', hinh: 'qua', hiem: 4, tang: 1, mo: { kp: 40 } },
  { id: 'r-may', ten: 'Mây kẹo bông', mau: '#ffd0ea', hinh: 'nam', hiem: 2, tang: 1, mo: { diem: 450 } },
  { id: 'r-gio', ten: 'Gió đóng hộp', mau: '#d9ecff', hinh: 'hop', hiem: 2, tang: 1, mo: { diem: 360 } },
  { id: 'r-da', ten: 'Đá nhảy cóc', mau: '#9aa0a6', hinh: 'qua', hiem: 2, tang: 1, mo: { diem: 600 } },
  { id: 'r-sualac', ten: 'Sữa lắc siêu tốc', mau: '#fff0c8', hinh: 'hop', hiem: 3, tang: 1, mo: { diem: 750 } },
  { id: 'r-trang', ten: 'Ánh trăng đóng chai', mau: '#f0f4ff', hinh: 'lo', hiem: 3, tang: 1, mo: { diem: 900 } },
  { id: 'r-muoitrang', ten: 'Muối mặt trăng', mau: '#ffd6e8', hinh: 'bot', hiem: 3, tang: 1, mo: { diem: 1050 } },
  { id: 'r-vay', ten: 'Vảy cá ngân hà', mau: '#7fd0ff', hinh: 'la', hiem: 3, tang: 1, mo: { diem: 1200 } },
  { id: 'r-banh', ten: 'Bánh mì biết hát', mau: '#e8b46a', hinh: 'hop', hiem: 3, tang: 1, mo: { nv: true } },
  { id: 'r-keo', ten: 'Kẹo mút trọng lực', mau: '#ff4f8b', hinh: 'qua', hiem: 3, tang: 1, mo: { nv: true } },
  { id: 'r-hatdau', ten: 'Hạt đậu thần tí hon', mau: '#5bc236', hinh: 'qua', hiem: 3, tang: 1, mo: { nv: true } },
  { id: 'r-coi', ten: 'Còi trọng tài thần', mau: '#ffd23f', hinh: 'long', hiem: 4, tang: 1, mo: { nv: true } },
  { id: 'r-kim', ten: 'Kim đồng hồ chạy ngược', mau: '#c0c8d8', hinh: 'long', hiem: 4, tang: 1, mo: { nv: true } },
  { id: 'r-mong', ten: 'Mộng mơ đóng lọ', mau: '#c58cff', hinh: 'lo', hiem: 4, tang: 1, mo: { nv: true } },
  { id: 'r-quanco', ten: 'Quân hậu pha lê', mau: '#e6f7ff', hinh: 'long', hiem: 5, tang: 1, mo: { nv: true } },
  { id: 'r-bong', ten: 'Bóng vàng tí hon', mau: '#ffd23f', hinh: 'qua', hiem: 5, tang: 1, mo: { nv: true } },
  { id: 'r-giay', ten: 'Giày đá bóng cũ của thầy', mau: '#2ec4f1', hinh: 'hop', hiem: 5, tang: 1, mo: { nv: true } },
  { id: 'r-nuocmatliko', ten: 'Nước mắt cười của Liko', mau: '#8fe8ff', hinh: 'giot', hiem: 5, tang: 1, mo: { nv: true } }
);

/* ---------- bán thành phẩm (tầng 2) và tinh chất (tầng 3): làm ra trong xưởng thì mở thành nguyên liệu dùng mãi ---------- */
const BAN_THANH_PHAM = [
  { id: 'b-botset', ten: 'Bột sét', mau: '#ffe14a', hinh: 'bot', hiem: 4, tang: 2, can: ['x-long', 'r-sam'], lua: true },
  { id: 'b-keocv', ten: 'Keo cầu vồng', mau: '#ff6bd5', hinh: 'lo', hiem: 4, tang: 2, can: ['r-cauvong', 'n-duong'], lua: true },
  { id: 'b-thachmay', ten: 'Thạch mây', mau: '#ffd0ea', hinh: 'hop', hiem: 3, tang: 2, can: ['r-may', 'n-nuoc', 'n-giam'] },
  { id: 'b-luaxanh', ten: 'Lửa xanh đóng chai', mau: '#4fd8ff', hinh: 'lo', hiem: 4, tang: 2, can: ['r-lua', 'x-bachha'] },
  { id: 'b-botsieu', ten: 'Bọt siêu bền', mau: '#bfe9ff', hinh: 'nam', hiem: 4, tang: 2, can: ['r-bot', 'n-soda', 'n-mat'] },
  { id: 'b-trasao', ten: 'Trà sao băng', mau: '#c8f03c', hinh: 'la', hiem: 3, tang: 2, can: ['n-tra', 'x-sao'], lua: true },
  { id: 'b-banhbay', ten: 'Bánh bông lan bay', mau: '#fff0c8', hinh: 'hop', hiem: 4, tang: 2, can: ['n-botmi', 'n-trung', 'r-gio'], lua: true },
  { id: 'b-dauthan', ten: 'Dầu thần tốc', mau: '#ffb020', hinh: 'lo', hiem: 4, tang: 2, can: ['n-dau', 'r-da', 'n-gung'] },
  { id: 'b-cafesam', ten: 'Cà phê sấm sét', mau: '#5a3418', hinh: 'lo', hiem: 4, tang: 2, can: ['n-cafe', 'r-sam'], lua: true },
  { id: 'b-nuoctrang', ten: 'Nước ánh trăng', mau: '#f0f4ff', hinh: 'giot', hiem: 3, tang: 2, can: ['r-trang', 'n-nuoc'] },
  { id: 'b-vaysang', ten: 'Vảy phát quang', mau: '#7fffd4', hinh: 'la', hiem: 4, tang: 2, can: ['r-vay', 'x-nam'] },
  { id: 'b-troam', ten: 'Tro ấm', mau: '#ff8a1f', hinh: 'bot', hiem: 5, tang: 2, can: ['r-tro', 'n-muoi'], lua: true },
  { id: 'b-botmong', ten: 'Bột mộng mơ', mau: '#c58cff', hinh: 'bot', hiem: 5, tang: 2, can: ['r-mong', 'x-suameo'] },
  { id: 'b-mambum', ten: 'Mầm Bùm', mau: '#8be33d', hinh: 'la', hiem: 5, tang: 2, can: ['r-bum', 'n-nuoc', 'n-duong'] },
  { id: 'b-sualaccb', ten: 'Sữa lắc cơ bắp', mau: '#ffb0a0', hinh: 'hop', hiem: 4, tang: 2, can: ['r-sualac', 'x-tieu'] },
  { id: 'b-muoirang', ten: 'Muối trăng rằm', mau: '#ffe6f0', hinh: 'bot', hiem: 5, tang: 2, can: ['r-muoitrang', 'r-trang'], lua: true },
  { id: 'b-botnguoc', ten: 'Bột thời gian ngược', mau: '#c0c8d8', hinh: 'bot', hiem: 5, tang: 2, can: ['r-kim', 'r-gio'] },
  { id: 'b-yenlang', ten: 'Siro yên lặng', mau: '#e8e0ff', hinh: 'lo', hiem: 3, tang: 2, can: ['r-yen', 'n-duong', 'n-nuoc'] },
  { id: 'b-cochien', ten: 'Bột chiến thuật cờ vua', mau: '#e6f7ff', hinh: 'bot', hiem: 5, tang: 2, can: ['r-quanco', 'n-tra'] },
  { id: 'b-dauthanlon', ten: 'Đậu thần nảy mầm', mau: '#5bc236', hinh: 'la', hiem: 4, tang: 2, can: ['r-hatdau', 'n-nuoc', 'n-mat'], lua: true },

  { id: 't-sieusao', ten: 'Tinh chất Siêu Sao', mau: '#ffd23f', hinh: 'lo', hiem: 6, tang: 3, can: ['b-botset', 'b-keocv', 'x-sao'], lua: true },
  { id: 't-banghoa', ten: 'Tinh chất Băng Hỏa', mau: '#4fd8ff', hinh: 'lo', hiem: 6, tang: 3, can: ['b-luaxanh', 'b-nuoctrang'] },
  { id: 't-maymo', ten: 'Tinh chất Mây Mơ', mau: '#e6c8ff', hinh: 'lo', hiem: 6, tang: 3, can: ['b-thachmay', 'b-botmong'] },
  { id: 't-cuongphong', ten: 'Tinh chất Cuồng Phong', mau: '#9fe0ff', hinh: 'lo', hiem: 6, tang: 3, can: ['b-banhbay', 'b-dauthan', 'r-coi'], lua: true },
  { id: 't-phuong', ten: 'Tinh chất Phượng Hoàng', mau: '#ff5a1f', hinh: 'lo', hiem: 7, tang: 3, can: ['b-troam', 'b-cafesam'], lua: true },
  { id: 't-thienha', ten: 'Tinh chất Thiên Hà', mau: '#3b2fa8', hinh: 'lo', hiem: 7, tang: 3, can: ['b-vaysang', 'b-muoirang'] },
  { id: 't-thoigian', ten: 'Tinh chất Thời Gian', mau: '#c0c8d8', hinh: 'lo', hiem: 7, tang: 3, can: ['b-botnguoc', 'b-mambum'] },
  { id: 't-theluc', ten: 'Tinh chất Thể Lực', mau: '#ff7a5a', hinh: 'lo', hiem: 6, tang: 3, can: ['b-sualaccb', 'b-botsieu', 'r-banh'] },
  { id: 't-bongvang', ten: 'Tinh chất Quả Bóng Vàng', mau: '#ffd23f', hinh: 'qua', hiem: 7, tang: 3, can: ['r-bong', 'r-giay', 'b-trasao'], lua: true },
  { id: 't-tritue', ten: 'Tinh chất Trí Tuệ Cờ Vua', mau: '#e6f7ff', hinh: 'lo', hiem: 6, tang: 3, can: ['b-cochien', 'b-yenlang'] }
];
BAN_THANH_PHAM.forEach((b) => {
  NGUYEN_LIEU.push({ id: b.id, ten: b.ten, mau: b.mau, hinh: b.hinh, hiem: b.hiem, tang: b.tang, that: false, che: true });
  CONG_THUC.push({ vat: b.id, can: b.can, lua: !!b.lua });
});

/* ---------- bậc hiếm cho thuốc cũ ---------- */
Object.entries({ coBap: 4, khongLo: 4, tiHon: 3, tangHinh: 4, bay: 3, tocAfro: 3, tocCauVong: 3, phatSang: 3, meoTai: 3, rauDai: 3, dongBang: 3, nhayMua: 4, giongChuot: 3, thongMinh: 3, nguGat: 2, cuoi: 4, thatBai: 1, mucTangHinh: 2, caramen: 2, suaDong: 2 })
  .forEach(([k, h]) => { THUOC[k].hiem = h; });

/* ---------- thuốc mới: biến hình KẾT HỢP (bh là mảng) ---------- */
Object.assign(THUOC, {
  traChanh: { ten: 'Trà chanh', mau: '#e8d86a', bh: null, bc: 'vui', nhan: 'that', hiem: 2,
    that: 'Có thật: nước trà nhạt màu đi khi vắt chanh vào, vì một số sắc tố của trà đổi màu theo độ chua. Kiến thức phổ thông, chưa ghi nguồn riêng.',
    noi: ['Trà chanh! Màu trà nhạt đi khi gặp chanh, em thấy chưa? Hóa học trong cốc trà đấy.'] },
  chuotTiHon: { ten: 'Thuốc Chuột Tí Hon', mau: '#d0f0ff', bh: ['tiHon', 'giongChuot'], bc: 'soHai', hiem: 4,
    noi: ['Chít! Tôi vừa nhỏ vừa kêu chít! Nhóc đừng cầm tôi lên!', 'Đây là ngày tệ nhất đời tôi. Chít.'] },
  nguoiKhong: { ten: 'Thuốc Không Trọng Lượng', mau: '#ff4f8b', bh: ['bay', 'tiHon'], bc: 'meMan', hiem: 4,
    noi: ['Tôi bé tí và đang bay như hạt bụi! Đừng ai hắt hơi nhé!'] },
  dauThan: { ten: 'Thuốc Đậu Thần', mau: '#5bc236', bh: ['khongLo', 'rauDai'], bc: 'ngacNhien', hiem: 5,
    noi: ['Tôi mọc cao như cây đậu thần, râu dài tới thắt lưng! Nhóc, leo lên vai tôi xem!'] },
  meoKhongLo: { ten: 'Thuốc Mèo Khổng Lồ', mau: '#e6e0ff', bh: ['meoTai', 'khongLo'], bc: 'ngai', hiem: 5,
    noi: ['MEOOO... à không, ý tôi là: chào em. Bằng giọng con mèo to nhất thế giới.'] },
  disco: { ten: 'Thuốc Đêm Disco', mau: '#ff6bd5', bh: ['nhayMua', 'tocCauVong', 'phatSang'], bc: 'cuoiLon', hiem: 5,
    noi: ['Bật nhạc lên! Tóc cầu vồng, người phát sáng, chân không dừng! Đêm nay là đêm disco!'] },
  phuThuy: { ten: 'Thuốc Phù Thủy Hóa Học', mau: '#c58cff', bh: ['rauDai', 'thongMinh', 'tocAfro'], bc: 'tuHao', hiem: 5,
    noi: ['Râu dài, tóc xù, đầu bật bóng đèn... Ta là phù thủy hóa học vĩ đại nhất!'] },
  gauBang: { ten: 'Thuốc Gấu Bắc Cực', mau: '#8fe8ff', bh: ['coBap', 'dongBang'], bc: 'tuHao', hiem: 5,
    noi: ['Cơ bắp đóng băng! Tôi là gấu Bắc Cực của khoa hóa!'] },
  maTroi: { ten: 'Thuốc Ma Trơi', mau: '#7fffd4', bh: ['tangHinh', 'phatSang'], bc: 'nghiNgo', hiem: 5,
    noi: ['Uuuu... tôi là ánh sáng lơ lửng... đùa thôi, tôi vẫn đứng đây.'] },
  bangHoa: { ten: 'Thuốc Băng Hỏa', mau: '#4fd8ff', bh: ['dongBang', 'phatSang'], bc: 'choang', hiem: 6,
    noi: ['Nửa người lạnh cóng, nửa người phát sáng! Cơ thể tôi đang cãi nhau!'] },
  thienThan: { ten: 'Thuốc Thiên Thần', mau: '#fff6a0', bh: ['bay', 'phatSang'], bc: 'meMan', hiem: 6,
    noi: ['Tôi có cánh và hào quang! Từ nay gọi tôi là Thiên thần Messi.'] },
  hocGia: { ten: 'Thuốc Đại Kiện Tướng', mau: '#e6f7ff', bh: ['thongMinh', 'rauDai'], bc: 'tuHao', hiem: 6,
    noi: ['Tôi thấy trước 20 nước cờ! Nhóc ơi, hôm nay thầy dạy em khai cuộc kiểu Messi!'] },
  sieuSao: { ten: 'Thuốc Siêu Sao Sân Cỏ', mau: '#ffd23f', bh: ['coBap', 'tocCauVong', 'phatSang'], bc: 'tuHao', hiem: 7,
    noi: ['Cơ bắp! Tóc cầu vồng! Hào quang! Khán đài đang gọi tên tôi: MESSI! MESSI!'] },
  rongBay: { ten: 'Thuốc Rồng Bay', mau: '#ff8a1f', bh: ['bay', 'rauDai', 'phatSang'], bc: 'bocHoa', hiem: 7,
    noi: ['Ta là rồng lửa của phòng lab! Râu ta dài, ta bay, ta... ơ, không phun lửa được à?'] },
  phuongHoang: { ten: 'Thuốc Phượng Hoàng', mau: '#ff5a1f', bh: ['bay', 'phatSang', 'tocAfro', 'coBap'], bc: 'tuHao', hiem: 7,
    noi: ['Từ tro tàn tôi tái sinh! Mạnh hơn! Sáng hơn! Tóc to hơn!'] },
  thienHa: { ten: 'Thuốc Thiên Hà', mau: '#3b2fa8', bh: ['phatSang', 'khongLo', 'thongMinh'], bc: 'meMan', hiem: 7,
    noi: ['Tôi to như thiên hà, sáng như sao, và hiểu cả vũ trụ. Trừ bài tập về nhà của nhóc.'] },
  quayNguoc: { ten: 'Thuốc Quay Ngược Thời Gian', mau: '#c0c8d8', bh: ['tiHon', 'giongChuot', 'nhayMua'], bc: 'cuoiLon', hiem: 7,
    noi: ['Tôi... thành trẻ con rồi! Nhóc ơi, chơi đá bóng với thầy không? Chít!'] },
  vuaPhaLuoi: { ten: 'Thuốc Vua Phá Lưới', mau: '#2ec4f1', bh: ['coBap', 'nhayMua', 'tocCauVong'], bc: 'cuoiLon', hiem: 7,
    noi: ['VÀOOOO! Tôi ăn mừng bàn thắng bằng điệu nhảy cơ bắp cầu vồng!'] },
  voCuc: { ten: 'Thuốc Vô Cực', mau: '#ffffff', bh: ['coBap', 'khongLo', 'bay', 'phatSang', 'tocCauVong', 'rauDai', 'meoTai', 'thongMinh'], bc: 'meMan', hiem: 8,
    noi: ['TẤT CẢ CÙNG LÚC! Tôi là thực thể hóa học tối thượng! Em... em đã làm được điều không tưởng!'] },
  huyenThoai: { ten: 'Thuốc Huyền Thoại Messi–Ronaldo', mau: '#ff2a4a', bh: ['coBap', 'bay', 'tocCauVong', 'phatSang', 'nhayMua'], bc: 'cuoiLon', hiem: 8,
    noi: ['Messi và Ronaldo trong một lọ thuốc! Nhóc, hai thầy trò mình vô địch thiên hà rồi!'] }
});
Object.values(THUOC).forEach((t) => { if (!t.nhan) t.nhan = 'khongThat'; });

CONG_THUC.push(
  { thuoc: 'traChanh', can: ['n-tra', 'n-chanh', 'n-duong'], lua: false },
  { thuoc: 'chuotTiHon', can: ['b-botsieu', 'x-khoi'], lua: false },
  { thuoc: 'nguoiKhong', can: ['r-keo', 'r-gio'], lua: false },
  { thuoc: 'dauThan', can: ['b-dauthanlon', 'x-toc'], lua: false },
  { thuoc: 'meoKhongLo', can: ['b-thachmay', 'x-suameo', 'x-sung'], lua: false },
  { thuoc: 'disco', can: ['b-keocv', 'x-sao', 'n-chanh'], lua: false },
  { thuoc: 'phuThuy', can: ['b-trasao', 'x-toc', 'x-rong'], lua: true },
  { thuoc: 'gauBang', can: ['b-sualaccb', 'x-bachha'], lua: false },
  { thuoc: 'maTroi', can: ['b-vaysang', 'x-khoi'], lua: false },
  { thuoc: 'bangHoa', can: ['t-banghoa', 'n-nuoc'], lua: false },
  { thuoc: 'thienThan', can: ['t-maymo', 'x-long'], lua: false },
  { thuoc: 'hocGia', can: ['t-tritue', 'x-rong'], lua: true },
  { thuoc: 'sieuSao', can: ['t-sieusao', 'x-tieu'], lua: true },
  { thuoc: 'rongBay', can: ['t-cuongphong', 'x-rong'], lua: true },
  { thuoc: 'phuongHoang', can: ['t-phuong', 'x-long'], lua: true },
  { thuoc: 'thienHa', can: ['t-thienha', 'x-nam'], lua: false },
  { thuoc: 'quayNguoc', can: ['t-thoigian', 'n-sua'], lua: false },
  { thuoc: 'vuaPhaLuoi', can: ['t-bongvang', 't-theluc'], lua: true },
  { thuoc: 'voCuc', can: ['t-sieusao', 't-thienha', 't-thoigian', 't-bongvang'], lua: true },
  { thuoc: 'huyenThoai', can: ['t-phuong', 't-bongvang', 't-cuongphong', 'r-nuocmatliko'], lua: true }
);

/* ---------- nhiệm vụ ----------
   ai: 'vinh' | 'liko'. an: true = nhiệm vụ ẩn (không hiện đề, chỉ hiện gợi ý mờ tới khi làm xong).
   dk.k: kp (tổng khám phá), doan (loại phản ứng), dap (dập sự cố đúng), tanHoang, che (làm ra món id), cheSo (số món khác nhau đã làm),
   cheHiem (làm ra món bậc >= hiem), duaVinh / duaLiko (id thuốc hoặc so lần), bc (số biểu cảm của thầy đã thấy), bcLiko,
   gram (một lần cho vào >= so gram), vat (bấm đồ trên tường lab), dv (bấm đồ id ở phòng thầy), chatVinh, chatLiko, bong, thatBai, tu (gõ chữ cho thầy), tuLiko, nv (số nhiệm vụ xong), coVua (số ván cờ với Liko) */
const NHIEM_VU = [
  // ----- Mr. Vinh Messi -----
  { id: 'v1', ai: 'vinh', ten: 'Buổi đầu ở lab', de: 'Khám phá 3 phản ứng ở phòng thí nghiệm.', dk: { k: 'kp', so: 3 }, thuong: { diem: 100 } },
  { id: 'v2', ai: 'vinh', ten: 'Lính cứu hỏa tập sự', de: 'Dập đúng 1 sự cố bằng tủ cấp cứu.', dk: { k: 'dap', so: 1 }, thuong: { diem: 150, nl: ['r-coi'] } },
  { id: 'v3', ai: 'vinh', ten: 'Pha chế viên', de: 'Làm ra 3 món khác nhau ở xưởng.', dk: { k: 'cheSo', so: 3 }, thuong: { diem: 150 } },
  { id: 'v4', ai: 'vinh', ten: 'Chuột thí nghiệm bất đắc dĩ', de: 'Đưa thầy uống 3 lọ thuốc.', dk: { k: 'duaVinh', so: 3 }, thuong: { diem: 200, nl: ['r-kim'] } },
  { id: 'v5', ai: 'vinh', ten: 'Nhà sưu tầm nét mặt', de: 'Thấy 8 biểu cảm của thầy.', dk: { k: 'bc', so: 8 }, thuong: { diem: 200 } },
  { id: 'v6', ai: 'vinh', ten: 'Thợ săn màu sắc', de: 'Khám phá 6 phản ứng đổi màu hoặc phát sáng.', dk: { k: 'doan', doan: 'mau', so: 6 }, thuong: { diem: 250 } },
  { id: 'v7', ai: 'vinh', ten: 'Đúng chất bùm', de: 'Khám phá 8 phản ứng cháy nổ.', dk: { k: 'doan', doan: 'no', so: 8 }, thuong: { diem: 300 } },
  { id: 'v8', ai: 'vinh', ten: 'Nghệ nhân bậc Sử thi', de: 'Làm ra một món bậc Sử thi trở lên.', dk: { k: 'cheHiem', hiem: 5 }, thuong: { diem: 400, nl: ['r-bong'] } },
  { id: 'v9', ai: 'vinh', ten: 'Siêu sao sân cỏ', de: 'Đưa thầy Thuốc Siêu Sao Sân Cỏ.', dk: { k: 'duaVinh', id: 'sieuSao' }, thuong: { diem: 600 } },
  { id: 'v10', ai: 'vinh', ten: 'Đội trưởng cứu hỏa', de: 'Dập đúng 6 sự cố.', dk: { k: 'dap', so: 6 }, thuong: { diem: 400 } },
  { id: 'v11', ai: 'vinh', ten: 'Bậc thầy Huyền thoại', de: 'Làm ra một món bậc Huyền thoại trở lên.', dk: { k: 'cheHiem', hiem: 6 }, thuong: { diem: 600 } },
  { id: 'v12', ai: 'vinh', ten: 'Vô cực', de: 'Làm ra Thuốc Vô Cực.', dk: { k: 'che', id: 'voCuc' }, thuong: { diem: 2000 } },
  // ẩn của thầy
  { id: 'va1', ai: 'vinh', an: true, ten: 'Bí mật đôi giày', goiY: 'Thầy hay nhắc chuyện đá bóng... thử chuyền cho thầy vài quả?', de: 'Chuyền bóng cho thầy đánh đầu 3 lần.', dk: { k: 'bong', so: 3 }, thuong: { diem: 300, nl: ['r-giay'] } },
  { id: 'va2', ai: 'vinh', an: true, ten: 'Kẻ thù truyền kiếp', goiY: 'Có một cái tên khiến thầy nổi máu ganh đua.', de: 'Gõ chữ "Ronaldo" khi trò chuyện với thầy.', dk: { k: 'tu', tu: 'ronaldo' }, thuong: { diem: 200 } },
  { id: 'va3', ai: 'vinh', an: true, ten: 'Bóng tối và âm nhạc', goiY: 'Phòng thầy có radio và đèn bàn...', de: 'Bật radio rồi tắt đèn trong phòng thầy.', dk: { k: 'dvCung', ds: ['radio', 'den'] }, thuong: { diem: 250 } },
  { id: 'va4', ai: 'vinh', an: true, ten: 'Tan hoang', goiY: 'Đôi khi phải thất bại thật to.', de: 'Để phòng lab tan hoang 1 lần.', dk: { k: 'tanHoang', so: 1 }, thuong: { diem: 100 } },
  { id: 'va5', ai: 'vinh', an: true, ten: 'Hũ vàng', goiY: 'Đổ một lượng thật khổng lồ vào cốc.', de: 'Cho một lần từ 5000 g trở lên vào cốc hoặc nồi.', dk: { k: 'gram', so: 5000 }, thuong: { diem: 200, nl: ['r-muoitrang'] } },
  { id: 'va6', ai: 'vinh', an: true, ten: 'Người tò mò', goiY: 'Mọi thứ trên tường lab đều có thể bấm.', de: 'Bấm 15 lần vào đồ vật trên tường phòng lab.', dk: { k: 'vat', so: 15 }, thuong: { diem: 150 } },
  { id: 'va7', ai: 'vinh', an: true, ten: 'Bếp hỏng', goiY: 'Ai rồi cũng nấu hỏng.', de: 'Nấu ra 3 lọ Thuốc Thất Bại.', dk: { k: 'thatBai', so: 3 }, thuong: { diem: 150 } },
  { id: 'va8', ai: 'vinh', an: true, ten: 'Huyền thoại sân cỏ', goiY: 'Hai cái tên lớn trong một lọ.', de: 'Đưa thầy Thuốc Huyền Thoại Messi–Ronaldo.', dk: { k: 'duaVinh', id: 'huyenThoai' }, thuong: { diem: 3000 } },
  // ----- Liko Ronaldo -----
  { id: 'l1', ai: 'liko', ten: 'Làm quen', de: 'Nói chuyện với Liko 3 lần.', dk: { k: 'chatLiko', so: 3 }, thuong: { diem: 50, nl: ['r-banh'] } },
  { id: 'l2', ai: 'liko', ten: 'Ván cờ đầu tiên', de: 'Đánh 1 ván cờ với Liko.', dk: { k: 'coVua', so: 1 }, thuong: { diem: 100, nl: ['r-hatdau'] } },
  { id: 'l3', ai: 'liko', ten: 'Đồ ngọt cho Liko', de: 'Đưa Liko một lọ Đường caramen.', dk: { k: 'duaLiko', id: 'caramen' }, thuong: { diem: 150, nl: ['r-keo'] } },
  { id: 'l4', ai: 'liko', ten: 'Liko muốn bay', de: 'Đưa Liko Thuốc Bay Bổng.', dk: { k: 'duaLiko', id: 'bay' }, thuong: { diem: 200 } },
  { id: 'l5', ai: 'liko', ten: 'Cao thủ nhí', de: 'Thắng hoặc hòa Liko 3 ván cờ.', dk: { k: 'coVuaThang', so: 3 }, thuong: { diem: 300, nl: ['r-quanco'] } },
  { id: 'l6', ai: 'liko', ten: 'Liko làm nhà khoa học', de: 'Đưa Liko 5 lọ thuốc bất kỳ.', dk: { k: 'duaLiko', so: 5 }, thuong: { diem: 300, nl: ['r-mong'] } },
  { id: 'l7', ai: 'liko', ten: 'Đại kiện tướng', de: 'Đưa thầy Thuốc Đại Kiện Tướng.', dk: { k: 'duaVinh', id: 'hocGia' }, thuong: { diem: 500 } },
  // ẩn của Liko
  { id: 'la1', ai: 'liko', an: true, ten: 'Bí mật trong cặp', goiY: 'Liko giấu gì đó... hỏi thẳng cậu bé xem.', de: 'Gõ chữ "bí mật" khi trò chuyện với Liko.', dk: { k: 'tuLiko', tu: 'bi mat' }, thuong: { diem: 200, nl: ['r-nuocmatliko'] } },
  { id: 'la2', ai: 'liko', an: true, ten: 'Liko tí hon', goiY: 'Liko lúc nào cũng muốn cao hơn. Hay... ngược lại?', de: 'Đưa Liko Thuốc Tí Hon.', dk: { k: 'duaLiko', id: 'tiHon' }, thuong: { diem: 200 } },
  { id: 'la3', ai: 'liko', an: true, ten: 'Bạn thân', goiY: 'Nói chuyện thật nhiều với Liko.', de: 'Nói chuyện với Liko 15 lần.', dk: { k: 'chatLiko', so: 15 }, thuong: { diem: 300 } },
  { id: 'la4', ai: 'liko', an: true, ten: 'Hai cầu thủ', goiY: 'Liko và thầy đều mê bóng đá.', de: 'Đưa cả thầy và Liko Thuốc Vua Phá Lưới.', dk: { k: 'caHai', id: 'vuaPhaLuoi' }, thuong: { diem: 800 } },
  { id: 'la5', ai: 'liko', an: true, ten: 'Gương mặt Liko', goiY: 'Liko có rất nhiều nét mặt.', de: 'Thấy 8 biểu cảm của Liko.', dk: { k: 'bcLiko', so: 8 }, thuong: { diem: 250 } },
  { id: 'la6', ai: 'liko', an: true, ten: 'Kẻ trộm bánh', goiY: 'Liko đói lắm rồi.', de: 'Đưa Liko 3 món ăn được (caramen, trà chanh, sữa đông giấm).', dk: { k: 'duaLikoAn', so: 3 }, thuong: { diem: 250 } }
];

/* ---------- Liko Ronaldo: trò chuyện ---------- */
const LIKO_CHUYEN = [
  { hoi: 'Em là ai thế?', bc: 'tuHao', tra: ['Em là Liko Ronaldo, 10 tuổi, học cờ vua với thầy Vinh mỗi tối! Sau này em làm kiện tướng kiêm cầu thủ.', 'Liko Ronaldo đây ạ! Tên Ronaldo là bố em đặt vì bố mê bóng đá. Thầy Vinh thì bảo tên đấy "nguy hiểm".'] },
  { hoi: 'Em đang học gì?', bc: 'nghiNgo', tra: ['Khai cuộc! Thầy bảo ra quân nhỏ trước, giành trung tâm, nhập thành sớm. Em toàn quên nhập thành.', 'Em đang học chiếu hết bằng hậu và xe. Khó lắm nhưng vui!'] },
  { hoi: 'Em có đói không?', bc: 'them', tra: ['Có ạ! Lúc nào em cũng đói. Anh có bánh không?', 'Đói lắm! Nếu anh nấu được đường caramen ở xưởng thì cho em một ít nhé.'] },
  { hoi: 'Thầy Vinh có nghiêm không?', bc: 'ngai', tra: ['Nghiêm lắm! Em đi sai nước là thầy nhíu mày. Nhưng thầy hay lén cho em kẹo.', 'Thầy mắng to nhưng không giận lâu đâu. Thầy chỉ giận khi có ai làm nổ cốc thôi.'] },
  { hoi: 'Em thích Messi hay Ronaldo?', bc: 'cuoiLon', tra: ['Ronaldo! Suỵt, đừng nói với thầy Vinh nhé, thầy sẽ dỗi cả tuần.', 'Em thích cả hai, nhưng nói "Ronaldo" trước mặt thầy là thầy đỏ mặt luôn, hi hi.'] },
  { hoi: 'Đánh cờ với anh không?', bc: 'vui', tra: ['Có! Bấm nút "Chơi cờ với Liko" nhé. Em không nương tay đâu!'] },
  { hoi: 'Em có sợ phòng lab không?', bc: 'soHai', tra: ['Hơi sợ. Hôm trước có tiếng BÙM từ phòng bên, em làm rơi cả quân hậu.', 'Không sợ! À... có. Một chút. Khi có khói tím.'] },
  { hoi: 'Kể chuyện vui đi Liko', bc: 'cuoiLon', tra: ['Tại sao quân mã đi hình chữ L? Vì nó Lười đi thẳng! Hi hi hi.', 'Hôm qua thầy uống nhầm thuốc tai mèo, cả buổi thầy kêu "meo". Em nhịn cười đau cả bụng!'] },
  { hoi: 'Em có muốn thử thuốc không?', bc: 'vui', tra: ['Muốn! Nhưng chỉ thuốc trong game thôi nhé, ngoài đời không được uống linh tinh. Thầy dặn thế.', 'Có! Kéo lọ thuốc thả vào em là được. Thuốc thật trong phòng lab thì em không uống đâu.'] },
  { hoi: 'Tạm biệt Liko', bc: 'buon', tra: ['Anh đi rồi à? Mai quay lại chơi cờ với em nhé!', 'Tạm biệt! Nhớ mang bánh lần sau ạ!'] }
];
const LIKO_KHAC = [
  { bc: 'nghiNgo', chu: 'Ơ... em không hiểu. Anh hỏi lại bằng chữ dễ hơn được không?' },
  { bc: 'ngai', chu: 'Câu này khó quá, để em hỏi thầy Vinh đã.' },
  { bc: 'them', chu: 'Anh nói gì em không nghe rõ, em đang nghĩ đến bánh mì.' }
];
/* Liko phản ứng khi uống thuốc (câu riêng cho vài thuốc, còn lại dùng câu chung) */
const LIKO_THUOC = {
  coBap: 'Woa! Tay em to như thầy! Giờ em đẩy được cả bàn cờ bằng một ngón!',
  bay: 'Em bay được rồi! Nhìn bàn cờ từ trên cao thấy hết nước đi luôn!',
  tiHon: 'Em bé bằng quân tốt! Đừng ai đi nhầm em lên bàn cờ nhé!',
  khongLo: 'Em to quá! Đầu em chạm trần rồi, thầy ơi!',
  caramen: 'Ngon quáaa! Caramen là món em thích nhất thế giới!',
  traChanh: 'Chua chua ngọt ngọt! Cảm ơn anh!',
  suaDong: 'Sữa vón cục... em hơi sợ nhưng mà... ăn được ạ?',
  meoTai: 'Meo! Em là mèo con biết đánh cờ!',
  nhayMua: 'Chân em tự nhảy! Thầy ơi nhảy với em!',
  thongMinh: 'Em thấy trước 10 nước cờ! Hôm nay em sẽ thắng thầy!',
  vuaPhaLuoi: 'VÀOOO! Liko Ronaldo ghi bàn! Siuuu!',
  thatBai: 'Ọe... vị như tất của thầy...'
};
const LIKO_CHUNG = ['Ơ ơ ơ! Em biến hình rồi! Hay quá!', 'Woa! Cảm giác lạ lắm, như uống mười lon nước ngọt!', 'Hi hi, nhìn em này anh ơi!'];
