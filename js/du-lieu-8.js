/* PHÒNG HÓA BÙM! — DỮ LIỆU GÓI 4: TỦ NGẪU BIẾN (gacha có rào) trong phòng thầy.
   Nạp ngay sau du-lieu-7.js (trước phong.js và che-tao.js vì hai file đó dựng bảng tra lúc nạp).
   Mọi thứ ở đây đều hư cấu (KHÔNG CÓ THẬT). Các con số là BẢN THỬ, chưa cân.

   Rào (vinh duyệt 20/12/2026, ghi ở thiet-ke-ghep-thuoc/BAN-GIAO-GOI-4-GACHA.md):
   1. Nguyên liệu cần cho truyện LUÔN có đường khác để có (mở dần như cũ); máy chỉ là lối tắt.
      Chất lạ (mo.ngauBien) chỉ dùng cho thuốc phụ (bonus: true), không chặn gì.
   2. Bảng tỉ lệ công khai ngay trên máy.
   3. Bảo đảm: lượt thứ 10 liên tiếp chưa ra Vàng trở lên thì chắc chắn Vàng trở lên;
      lượt thứ 50 liên tiếp chưa ra Huyền bí trở lên thì chắc chắn Huyền bí trở lên. Bộ đếm hiện cho người chơi.
   4. Không bán lượt bằng tiền thật, không quảng cáo, không đếm ngược, không "ưu đãi giờ chót".
   5. Tiền quay = bánh răng đồng, chỉ kiếm bằng chơi.
   Phép kiểm: node kiem/kiem-ngau-bien.mjs */

const NGAU_BIEN = {
  gia: 10,      // bánh răng đồng mỗi lượt. "Quay 10" = đúng 10 lượt lẻ: cùng giá, cùng bảo đảm.
  khoiDau: 40,  // người mới có sẵn 40 (4 lượt đầu)
  // Bánh răng tính thẳng từ tiến độ thật, nên tiến độ cũ cũng được tính (không sửa luật các phòng khác).
  thuong: [
    { k: 'kp', so: 3, ten: 'Khám phá 1 phản ứng mới ở phòng lab' },
    { k: 'che', so: 5, ten: 'Chế được 1 món mới lần đầu (thuốc, bán thành phẩm, tinh chất)' },
    { k: 'nv', so: 6, ten: 'Xong 1 nhiệm vụ' },
    { k: 'manh', so: 4, ten: 'Ghép 1 mảnh bản đồ Sphaera Chemica' },
    { k: 'chuong', so: 20, ten: 'Đi hết 1 chương cốt truyện' }
  ],
  // 5 bậc, tỉ lệ cơ bản (tổng 100). Đổi số ở đây thì bảng tỉ lệ trong game và phép kiểm tự theo.
  bac: [
    { id: 'dong', ten: 'Đồng', tl: 60, mau: '#c27a3a', sang: '#f3b77e', toi: '#5e3014' },
    { id: 'bac', ten: 'Bạc', tl: 25, mau: '#9fb2c6', sang: '#f1f6fb', toi: '#3c4a58' },
    { id: 'vang', ten: 'Vàng', tl: 10, mau: '#e2b23a', sang: '#fff1a6', toi: '#6a4a08' },
    { id: 'huyen', ten: 'Huyền bí', tl: 4, mau: '#8b5cf6', sang: '#ddd0ff', toi: '#2e1a63' },
    { id: 'dc', ten: 'Động cơ', tl: 1, mau: '#ff5a3c', sang: '#ffd8a8', toi: '#5a1206' }
  ],
  baoDamVang: 10,  // tối đa 10 lượt là có Vàng trở lên
  baoDamHuyen: 50, // tối đa 50 lượt là có Huyền bí trở lên
  tlChatLa: 0.5,   // trong bậc Vàng: một nửa là chất lạ, một nửa là nguyên liệu hiếm
  manhCan: 5,      // 5 mảnh bản vẽ ráp 1 động cơ (động cơ đã có thì thức tỉnh thêm 1 sao)
  saoToiDa: 3,
  doiDiem: { dong: 2, bac: 5, vang: 12 }, // trúng nguyên liệu đã có thì đổi thành Điểm lab
  hoan: { manh: 4, dc: 30 }                // động cơ đã đủ 3 sao: mảnh / động cơ trùng hoàn lại bánh răng
};

/* 10 động cơ = 10 máy của Hộp Máy = 10 bộ phận con tàu Sphaera (gói 5 mới ráp tàu; gói này chỉ cho nhận).
   Trong game CHỈ dùng tên hư cấu. goc = số thứ tự máy trong Hộp Máy (để gói 5 nối, không hiện ra).
   nang = năng lực dự kiến, hiện thành chữ trên thẻ; năng lực thật làm ở gói 5–6. Nhóm bộ là bản thử. */
const BO_DONG_CO = [
  { id: 'bePhong', ten: 'Bộ Bệ Phóng', ta: 'để con tàu rời mặt đất' },
  { id: 'danDuong', ten: 'Bộ Dẫn Đường', ta: 'để bay mà không lạc' },
  { id: 'duongXa', ten: 'Bộ Đường Xa', ta: 'để đi xa và mang đồ lạ về' }
];
const DONG_CO = [
  { id: 'phuongHoang', ten: 'Lõi đẩy Phượng Hoàng', bo: 'bePhong', goc: 4, mau: '#ff7a3a',
    ta: 'Trái tim lửa của con tàu. Lửa của nó cháy rồi lại tự nhóm lên.',
    nang: 'Đủ Bộ Bệ Phóng là con tàu cất cánh được. Mỗi sao, lửa đẩy cháy lâu thêm một chặng.' },
  { id: 'timTamNhip', ten: 'Tim Tám Nhịp', bo: 'bePhong', goc: 0, mau: '#e2b23a',
    ta: 'Tám nhịp đập đều như trống trận, không bao giờ lỡ nhịp.',
    nang: 'Dự kiến: nồi ở Xưởng khuấy nhanh gấp đôi.' },
  { id: 'loMatTroi', ten: 'Lò Mặt Trời Nhỏ', bo: 'bePhong', goc: 8, mau: '#ffb347',
    ta: 'Một mặt trời tí hon nằm ngoan trong lồng đồng, sưởi ấm cả con tàu.',
    nang: 'Dự kiến: lửa dưới nồi ở Xưởng không bao giờ tắt.' },
  { id: 'thienCau', ten: 'Thiên Cầu Dẫn Lộ', bo: 'danDuong', goc: 6, mau: '#6fb6ff',
    ta: 'Quả cầu các hành tinh xoay chậm, chỉ đường tới mọi vùng của bản đồ Sphaera Chemica.',
    nang: 'Dự kiến: hiện trước vùng sắp mở trên bản đồ của thầy.' },
  { id: 'dongHoSao', ten: 'Đồng Hồ Sao', bo: 'danDuong', goc: 1, mau: '#d9c27a',
    ta: 'Đếm giờ theo sao chứ không theo Mặt Trời. Thầy bảo nó chưa sai giây nào.',
    nang: 'Dự kiến: xem chậm lại hiệu ứng thuốc bậc cao.' },
  { id: 'laBanXoay', ten: 'La Bàn Xoáy', bo: 'danDuong', goc: 7, mau: '#9fe3c6',
    ta: 'Kim quay tròn không ngừng mà vẫn chỉ đúng hướng. Không ai hiểu vì sao.',
    nang: 'Dự kiến: gợi ý một cặp ghép nhanh em chưa thử.' },
  { id: 'hoaTieu', ten: 'Hoa Tiêu Đồng', bo: 'danDuong', goc: 3, mau: '#c9a25a',
    ta: 'Người máy đồng nhỏ, đọc bản đồ thay thầy (thầy hay cầm ngược).',
    nang: 'Dự kiến: tự lái những chặng bay đã quen.' },
  { id: 'buiSao', ten: 'Máy Rắc Bụi Sao', bo: 'duongXa', goc: 5, mau: '#fff0a6',
    ta: 'Biến thuốc lỏng thành bụi sao lấp lánh, nhẹ tênh, mang đi đâu cũng được.',
    nang: 'Dự kiến: đóng thuốc thành dạng bột để mang lên tàu.' },
  { id: 'hoaEther', ten: 'Máy Hòa Ether', bo: 'duongXa', goc: 2, mau: '#b9a7ff',
    ta: 'Ép hai thứ không chịu hòa phải hòa vào nhau, mịn như sương.',
    nang: 'Dự kiến: mở thêm công thức thuốc dạng nhũ tương.' },
  { id: 'anhLam', ten: 'Buồng Ánh Lam', bo: 'duongXa', goc: 9, mau: '#5fb8ff',
    ta: 'Ánh lam dịu giữ đồ ăn tươi suốt những chuyến đi dài.',
    nang: 'Dự kiến: nguyên liệu lạ mang về không bị hỏng trên tàu.' }
];

/* 8 chất lạ: chỉ có từ Tủ Ngẫu Biến (bậc Vàng). Mỗi món dùng cho ít nhất 1 thuốc phụ. KHÔNG CÓ THẬT.
   la: true để Xưởng xếp riêng nhóm "Chất lạ". ta = một dòng tả trên thẻ kết quả. */
NGUYEN_LIEU.push(
  { id: 'g-rangtho', ten: 'Bánh răng biết thở', mau: '#d9a441', hinh: 'qua', hiem: 5, tang: 1, that: false, la: true, mo: { ngauBien: true }, ta: 'Phồng lên, xẹp xuống, đều như người ngủ say.' },
  { id: 'g-bongsao', ten: 'Bông gòn sao băng', mau: '#fff0a6', hinh: 'bot', hiem: 5, tang: 1, that: false, la: true, mo: { ngauBien: true }, ta: 'Nhặt ở đuôi một ngôi sao chổi bay hơi chậm.' },
  { id: 'g-khoila', ten: 'Khói lạc đường', mau: '#b8a4ff', hinh: 'bot', hiem: 5, tang: 1, that: false, la: true, mo: { ngauBien: true }, ta: 'Bay ra khỏi lọ là quên luôn đường về.' },
  { id: 'g-dauhong', ten: 'Dầu máy hương hồng', mau: '#ff8fb8', hinh: 'lo', hiem: 5, tang: 1, that: false, la: true, mo: { ngauBien: true }, ta: 'Tra vào máy thì máy chạy êm, cả xưởng thơm như vườn hoa.' },
  { id: 'g-namgio', ten: 'Nấm đồng hồ', mau: '#79d6a4', hinh: 'nam', hiem: 5, tang: 1, that: false, la: true, mo: { ngauBien: true }, ta: 'Mũ nấm có kim giờ, cứ mỗi tiếng lại kêu tích một cái.' },
  { id: 'g-longmeo', ten: 'Lông mèo ngân hà', mau: '#6f7dff', hinh: 'long', hiem: 5, tang: 1, that: false, la: true, mo: { ngauBien: true }, ta: 'Rụng từ một chú mèo ngủ trên dải Ngân Hà.' },
  { id: 'g-laxoay', ten: 'Lá xoáy trôn ốc', mau: '#63cf86', hinh: 'la', hiem: 5, tang: 1, that: false, la: true, mo: { ngauBien: true }, ta: 'Thả ra là tự cuộn tròn, nhìn lâu thấy chóng mặt.' },
  { id: 'g-giotnguoc', ten: 'Giọt mưa chảy ngược', mau: '#8fe1ff', hinh: 'giot', hiem: 5, tang: 1, that: false, la: true, mo: { ngauBien: true }, ta: 'Rót ra cốc thì nó chảy ngược lên miệng chai.' }
);

/* 9 thuốc phụ (bonus): chỉ nấu được khi có chất lạ. Không nhiệm vụ, không công thức nào khác cần chúng,
   nên thiếu chúng không chặn gì. Sách Thuốc xếp vào "Phụ lục", không tính vào số trang chính. */
Object.assign(THUOC, {
  banhRangNhay: { ten: 'Thuốc Bánh Răng Nhảy', mau: '#e0a83a', hiem: 3, bh: 'nhayMua', bc: 'cuoiLon', nhan: 'khongThat', bonus: true,
    noi: ['Khớp gối tôi kêu tách tách như đồng hồ, mà chân thì cứ tự nhảy!', 'Một, hai, ba, xoay! Ai bật nhạc thế?'] },
  bongSaoSang: { ten: 'Thuốc Bông Sao Phát Sáng', mau: '#fff3b0', hiem: 3, bh: 'phatSang', bc: 'vui', nhan: 'khongThat', bonus: true,
    noi: ['Tôi đang tỏa sáng. Theo nghĩa đen. Ai tắt đèn thử xem!', 'Bông xốp, ngọt, sáng lấp lánh... cứ như nuốt một vì sao nhỏ.'] },
  huongHong: { ten: 'Thuốc Tóc Hương Hồng', mau: '#ff9cc4', hiem: 3, bh: 'tocCauVong', bc: 'tuHao', nhan: 'khongThat', bonus: true,
    noi: ['Tóc tôi mượt như lụa và thơm như vườn hồng. Cấm cười.', 'Ai cần lược nữa? Tóc tôi tự gợn sóng đủ bảy màu.'] },
  meoNganHa: { ten: 'Thuốc Mèo Ngân Hà', mau: '#7484ff', hiem: 3, bh: 'meoTai', bc: 'cuoiLon', nhan: 'khongThat', bonus: true,
    noi: ['Meo... Ơ? Tai tôi dựng lên, đầy sao lấp lánh!', 'Tôi nghe được tiếng một con mèo ở tận dải Ngân Hà.'] },
  rauXoanOc: { ten: 'Thuốc Râu Xoắn Ốc', mau: '#6cd48f', hiem: 3, bh: 'rauDai', bc: 'ngacNhien', nhan: 'khongThat', bonus: true,
    noi: ['Râu tôi mọc dài rồi tự cuộn thành con ốc. Đẹp mà hơi chóng mặt.', 'Đừng kéo râu tôi! Nó đang... xoay.'] },
  lacDuong: { ten: 'Thuốc Lạc Đường', mau: '#b9a7ff', hiem: 4, bh: 'tangHinh', bc: 'nghiNgo', nhan: 'khongThat', bonus: true,
    noi: ['Tôi đâu rồi? À, tôi ở đây. Mà "đây" là đâu?', 'Làn khói này dẫn tôi đi lòng vòng rồi giấu tôi luôn.'] },
  chamNhip: { ten: 'Thuốc Chậm Một Nhịp', mau: '#86d9ae', hiem: 4, bh: 'dongBang', bc: 'ngu', nhan: 'khongThat', bonus: true,
    noi: ['Mọi... thứ... chậm... lại... À không, chỉ có tôi chậm thôi.', 'Kim giây trong đầu tôi vừa ngủ gật mất một nhịp.'] },
  roiLenTran: { ten: 'Thuốc Rơi Lên Trần', mau: '#8fe1ff', hiem: 4, bh: 'bay', bc: 'choang', nhan: 'khongThat', bonus: true,
    noi: ['Tôi rơi... lên trên. Ai giữ giùm cái mũ!', 'Trần nhà gần quá, tôi thấy cả bụi trên bóng đèn.'] },
  ngauBien: { ten: 'Thuốc Ngẫu Biến', mau: '#ff7a3c', hiem: 5, bh: ['tocAfro', 'meoTai', 'phatSang'], bc: 'choang', nhan: 'khongThat', bonus: true,
    noi: ['Máy quay trong bụng tôi! Tóc nổ, tai mèo, người phát sáng... cùng một lúc!', 'Lần sau tôi sẽ đọc kỹ nhãn trước khi uống. Có lẽ vậy.'] }
});

CONG_THUC.push(
  { thuoc: 'banhRangNhay', can: ['g-rangtho', 'n-nuoc'], lua: false },
  { thuoc: 'bongSaoSang', can: ['g-bongsao', 'n-sua'], lua: false },
  { thuoc: 'huongHong', can: ['g-dauhong', 'n-mat'], lua: false },
  { thuoc: 'meoNganHa', can: ['g-longmeo', 'n-sua'], lua: false },
  { thuoc: 'rauXoanOc', can: ['g-laxoay', 'n-duong'], lua: false },
  { thuoc: 'lacDuong', can: ['g-khoila', 'n-nuoc'], lua: true },
  { thuoc: 'chamNhip', can: ['g-namgio', 'n-tra'], lua: true },
  { thuoc: 'roiLenTran', can: ['g-giotnguoc', 'n-chanh'], lua: false },
  { thuoc: 'ngauBien', can: ['g-rangtho', 'g-khoila', 'g-bongsao'], lua: true }
);

// Câu đố trang Sách (không ghi nguyên văn tên nguyên liệu)
Object.assign(CAU_DO, {
  banhRangNhay: 'Thứ kim loại biết hít vào thở ra, thả vào cốc nước trong: chân tự gõ nhịp.',
  bongSaoSang: 'Đám mây xốp rơi từ đuôi sao chổi, ngâm trong ly trắng: người uống thành ngọn đèn.',
  huongHong: 'Thứ dầu tra máy mà thơm như vườn hoa, thêm giọt vàng ngọt: tóc đổi bảy màu.',
  meoNganHa: 'Sợi lông của chú mèo ngủ giữa các vì sao, ngâm trong ly trắng: tai ai dựng lên lấp lánh?',
  rauXoanOc: 'Chiếc lá cuộn tròn như vỏ ốc, rắc chút hạt trắng ngọt: cằm thầy mọc vòng xoáy.',
  lacDuong: 'Làn khói không nhớ đường về, đun cùng nước trong: nhìn quanh chẳng thấy ai.',
  chamNhip: 'Cây nấm mọc kim giờ, đun cùng lá xanh: đứng im như tượng, chậm hơn cả thời gian.',
  roiLenTran: 'Giọt nước quên chiều rơi gặp quả chua vàng: người uống rơi lên phía trần.',
  ngauBien: 'Ba món chỉ máy may rủi mới nhả ra, gặp lửa: chính bạn cũng không đoán nổi mình thành gì.'
});

Object.assign(LIKO_THUOC, {
  banhRangNhay: 'Chân em tự nhảy như đồng hồ báo thức! Tích tắc, tích tắc!',
  bongSaoSang: 'Em phát sáng! Tối nay em làm đèn ngủ cho cả phòng!',
  huongHong: 'Tóc em thơm như vườn hồng, lại đủ bảy màu nữa! Cả đội bóng sẽ ghen tị.',
  meoNganHa: 'Meo! Tai em có sao lấp lánh! Em nghe được cả tiếng mèo ngoài vũ trụ!',
  rauXoanOc: 'Ơ, em có râu xoắn như vỏ ốc! Em thành ông cụ rồi!',
  lacDuong: 'Anh ơi, em đâu rồi? Em không thấy tay em luôn!',
  chamNhip: 'Em... nói... chậm... quá... anh... chờ... em... với...',
  roiLenTran: 'Em rơi lên trần! Anh ơi đỡ em... à mà em đang bay lên mà!',
  ngauBien: 'Tóc xù, tai mèo, người phát sáng cùng một lúc! Em là siêu anh hùng ngẫu nhiên!'
});
