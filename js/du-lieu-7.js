/* PHÒNG HÓA BÙM! — DỮ LIỆU GÓI 2: Sách Thuốc, cửa ải theo bậc, gợi ý 3 nấc, món lạ của bàn ghép nhanh.
   Không đổi dữ liệu cũ: chỉ thêm hằng mới. Mọi thuốc và món lạ ở đây đều hư cấu (KHÔNG CÓ THẬT), trừ những thuốc
   đã ghi nhan: 'that' trong THUOC. Nạp sau du-lieu-6.js. */

/* Cửa ải: muốn chế thuốc bậc B lần đầu thì phải có đủ `so` thuốc bậc `bac`.
   Thuốc đã chế từ trước không bị khóa lại; admin bỏ qua; bom (bom: true) có cửa riêng là Trạm thử nghiệm. */
const CUA_AI = {
  5: { bac: 4, so: 3 },
  6: { bac: 5, so: 2 },
  7: { bac: 6, so: 2 },
  8: { bac: 7, so: 3 }
};

/* Giá gợi ý (Điểm lab) = hệ số × bậc của thuốc. Nấc 1 lộ một nguyên liệu, nấc 2 lộ hết, nấc 3 lộ cách nấu. */
const GIA_GOI_Y = [null, 20, 30, 10];

/* Câu đố một dòng cho trang chưa phục hồi. Gợi ý thành phần bằng hình ảnh, không ghi tên thẳng. */
const CAU_DO = {
  nguGat: 'Ly trắng ấm có giọt vàng ngọt, uống xong mắt díp lại.',
  mucTangHinh: 'Viết bằng thứ chua pha loãng; hơ nóng, chữ mới chịu hiện.',
  caramen: 'Chỉ một thứ trắng ngọt và ngọn lửa, nó hóa màu hổ phách.',
  suaDong: 'Ly trắng gặp thứ chua trên bếp nóng, vón thành cục mềm.',
  traChanh: 'Lá xanh ngâm nước, chua một chút, ngọt một chút, màu nhạt dần.',
  tiHon: 'Bụi trời rơi vào thứ chua chua: mọi thứ to ra, hay mình bé lại?',
  bay: 'Chiếc lông tích điện gặp bột sủi bọt, chân rời khỏi đất.',
  tocAfro: 'Lông sấm sét, một nhúm mặn, đun lên: tóc nổ như pháo.',
  tocCauVong: 'Mật bảy màu tan trong nước nóng, chảy ngược lên ngọn tóc.',
  phatSang: 'Cây nấm tự thắp đèn, ngâm trong ly trắng.',
  meoTai: 'Sữa của mây có mèo, thêm chút ngọt: tai ai dựng lên thế kia?',
  rauDai: 'Một sợi tóc của nàng tiên, một thìa mật, lửa riu riu: cằm thầy ngứa ngứa.',
  dongBang: 'Chiếc lá lạnh nhất vườn thả vào cốc nước trong.',
  giongChuot: 'Làn khói tròn vo rắc chút mặn: giọng ai bỗng chít chít?',
  thongMinh: 'Rồng khóc vào cốc ca cao nóng, bóng đèn trên đầu bật sáng.',
  coBap: 'Hạt tiêu biết tập tạ, nấu cùng ly trắng và quả tròn vỏ mỏng.',
  khongLo: 'Bột sừng của thú một sừng, nước, mật, lửa: trần nhà thấp hẳn.',
  tangHinh: 'Khói tròn, nước trong, chút chua: nhìn mãi chẳng thấy ai.',
  nhayMua: 'Bụi trời vừa ngọt vừa chua, chân tự gõ nhịp.',
  cuoi: 'Bột nâu, hạt ngọt, bụi trời, đun lên: cười không dừng được.',
  chuotTiHon: 'Bọt không bao giờ vỡ ôm lấy làn khói tròn: bé tí và chít chít.',
  nguoiKhong: 'Kẹo không chịu rơi, gió bị nhốt trong hộp: nhẹ như hạt bụi.',
  muaNguoc: 'Bụi trời rắc vào nước, giọt mưa quên mất đường xuống.',
  dauThan: 'Hạt đậu đã nảy mầm quấn tóc của nàng tiên, vươn lên mãi.',
  meoKhongLo: 'Mây đặc lại, sữa mèo, bột một sừng: tiếng meo to nhất thế giới.',
  disco: 'Keo bảy màu, bụi trời, chút chua: bật nhạc lên!',
  phuThuy: 'Trà có sao rơi, tóc nàng tiên, lệ rồng, đun to: ta là phù thủy.',
  gauBang: 'Sữa lắc của người tập tạ gặp chiếc lá lạnh nhất vườn.',
  maTroi: 'Vảy tự sáng và làn khói tròn: ngọn đèn lơ lửng không người cầm.',
  bangHoa: 'Tinh chất vừa lạnh vừa nóng, chỉ cần thêm nước trong.',
  thienThan: 'Tinh chất của mây mơ và chiếc lông sấm sét: mọc cánh.',
  hocGia: 'Tinh chất của bàn cờ, giọt lệ rồng, lửa: thấy trước hai mươi nước.',
  sieuSao: 'Tinh chất ngôi sao sân cỏ và hạt tiêu biết tập tạ, đun sôi: khán đài gọi tên.',
  rongBay: 'Tinh chất cơn bão, rồng khóc một giọt, lửa lớn: râu dài và bay cao.',
  phuongHoang: 'Tinh chất chim lửa tái sinh và chiếc lông sấm sét, trên lửa.',
  thienHa: 'Tinh chất cả dải ngân hà, thêm một cây nấm tự sáng.',
  quayNguoc: 'Tinh chất của thời gian pha vào ly trắng: tuổi thơ quay lại.',
  vuaPhaLuoi: 'Quả bóng vàng và sức bền đun cùng nhau: VÀOOO!',
  cucQuang: 'Bụi của bầu trời phương bắc tan trong nước.',
  voCuc: 'Bốn tinh chất lớn nhất và một ngọn lửa: mọi phép biến hình cùng lúc.',
  huyenThoai: 'Chim lửa, bóng vàng, cuồng phong, và nước mắt cười của một cậu bé.',
  bomSaHoang: 'Hai tinh chất mạnh nhất gặp lửa. Chỉ mở ở Trạm, đừng uống.'
};

/* Món lạ: cặp ghép không có trong sách, ra món hài. Chỉ dùng nguyên liệu có sẵn từ đầu để người chơi tình cờ gặp.
   ai: 'vinh' hoặc 'liko' (ai phản ứng). Tất cả KHÔNG CÓ THẬT. kiem/kiem-ghep-nhanh.mjs kiểm không cặp nào trùng công thức. */
const MON_LA = [
  { id: 'la-meogym', can: ['x-tieu', 'x-suameo'], ten: 'Mèo tập gym', mau: '#ff9a5a', ai: 'vinh', bc: 'ngacNhien', noi: 'Một con mèo vừa chống đẩy trên bàn tôi. Hai mươi cái. Không thở dốc.' },
  { id: 'la-trungdien', can: ['x-long', 'n-trung'], ten: 'Quả trứng tích điện', mau: '#ffe06a', ai: 'liko', bc: 'cuoiLon', noi: 'Em vừa cầm vào là tóc dựng đứng hết! Thầy ơi chụp ảnh em đi!' },
  { id: 'la-cafe-rong', can: ['n-cafe', 'x-rong'], ten: 'Cà phê rồng', mau: '#7a3a1e', ai: 'vinh', bc: 'tuHao', noi: 'Một ngụm thôi mà tôi thở ra khói. Khói thôi nhé, chưa ra lửa.' },
  { id: 'la-hatxi', can: ['x-khoi', 'n-gung'], ten: 'Bong bóng hắt hơi', mau: '#cfe8ff', ai: 'vinh', bc: 'soHai', noi: 'Hắt... XÌ! Cả xưởng đầy bong bóng. Ai đó mở cửa sổ giùm tôi.' },
  { id: 'la-banhsao', can: ['n-botmi', 'x-sao'], ten: 'Bánh mì sao chổi', mau: '#f2c27a', ai: 'liko', bc: 'ngacNhien', noi: 'Bánh mì có đuôi! Em đuổi mãi quanh bàn mà không bắt kịp!' },
  { id: 'la-dautoc', can: ['n-dau', 'x-toc'], ten: 'Dầu gội tiên bị rối', mau: '#e8d6ff', ai: 'vinh', bc: 'nghiNgo', noi: 'Tóc tôi tự tết thành ba bím. Tôi không hề yêu cầu chuyện này.' },
  { id: 'la-giamdoi', can: ['x-matcv', 'n-giam'], ten: 'Giấm cầu vồng hờn dỗi', mau: '#b48cff', ai: 'vinh', bc: 'gian', noi: 'Nó chua, nó đổi màu, và giờ nó không thèm nói chuyện với tôi.' },
  { id: 'la-socola', can: ['x-nam', 'n-cacao'], ten: 'Sô-cô-la đèn ngủ', mau: '#8a5a3a', ai: 'liko', bc: 'vui', noi: 'Em ăn một miếng, bụng em sáng đèn! Tối nay khỏi bật đèn học bài.' }
];
