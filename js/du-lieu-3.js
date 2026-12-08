/* =========================================================================
   PHÒNG HÓA BÙM! — DỮ LIỆU ĐỢT 3: Xưởng bào chế, thuốc kỳ quặc, trò chuyện với Mr. Vinh Messi
   QUAN TRỌNG: mọi "thuốc" ở đây là HƯ CẤU (nhãn khongThat). Chỉ 3 món bếp có nhãn "Có thật".
   Công thức trong xưởng chỉ dùng nguyên liệu hư cấu hoặc đồ bếp an toàn; không có công thức hóa chất nguy hiểm.
   ========================================================================= */

/* Đổi tên chủ lab cũ sang Mr. Vinh Messi trong các câu có sẵn */
(function doiTen() {
  const doi = (t) => t.replace(/Tiến sĩ Bảo Hộ/g, 'Mr. Vinh Messi').replace(/Thầy Bảo Hộ/g, 'Thầy Vinh Messi')
    .replace('Tóc tôi bạc sẵn rồi, em định làm nó cháy luôn à?', 'Mái tóc vuốt keo của tôi mất 20 phút sáng nay đấy, em định đốt nó à?');
  for (const k of Object.keys(MANG)) MANG[k] = MANG[k].map(doi);
  for (let i = 0; i < KHONG_GI.length; i++) KHONG_GI[i] = doi(KHONG_GI[i]);
  PHAN_UNG.forEach((p) => { p.game = doi(p.game); if (p.mang) p.mang = p.mang.map(doi); });
  for (const bang of [LY_DO, HIEU_QUA, SU_CO]) for (const v of Object.values(bang)) if (v && typeof v === 'object') for (const k of Object.keys(v)) if (typeof v[k] === 'string') v[k] = doi(v[k]);
  MANG.chung.push(
    'Tôi sút phạt còn chuẩn hơn em đong hóa chất đấy!',
    'Mười năm đá bóng chưa bị thẻ đỏ, hôm nay em cho tôi muốn rút thẻ đỏ luôn!',
    'Em có biết vì sao tôi đeo kính bảo hộ cả lúc ăn cơm không? Vì có sinh viên như em!'
  );
})();

/* Nguyên liệu của xưởng. that = true: đồ thật trong bếp; false: hư cấu */
const NGUYEN_LIEU = [
  { id: 'n-nuoc', ten: 'Nước', mau: '#7fd0ff', that: true, hinh: 'giot' },
  { id: 'n-sua', ten: 'Sữa', mau: '#fffaf0', that: true, hinh: 'hop' },
  { id: 'n-duong', ten: 'Đường', mau: '#ffffff', that: true, hinh: 'bot' },
  { id: 'n-muoi', ten: 'Muối', mau: '#f2f2f2', that: true, hinh: 'bot' },
  { id: 'n-chanh', ten: 'Chanh', mau: '#c8f03c', that: true, hinh: 'qua' },
  { id: 'n-mat', ten: 'Mật ong', mau: '#ffb020', that: true, hinh: 'lo' },
  { id: 'n-trung', ten: 'Trứng', mau: '#fff3d6', that: true, hinh: 'qua' },
  { id: 'n-cacao', ten: 'Bột cacao', mau: '#6b3a1f', that: true, hinh: 'bot' },
  { id: 'n-soda', ten: 'Baking soda', mau: '#ffffff', that: true, hinh: 'bot' },
  { id: 'n-giam', ten: 'Giấm', mau: '#fff3d6', that: true, hinh: 'lo' },
  { id: 'x-tieu', ten: 'Hạt tiêu cơ bắp', mau: '#ff4a2a', that: false, hinh: 'bot' },
  { id: 'x-sung', ten: 'Bột sừng kỳ lân', mau: '#ffc0f0', that: false, hinh: 'bot' },
  { id: 'x-sao', ten: 'Bụi sao băng', mau: '#ffe14a', that: false, hinh: 'bot' },
  { id: 'x-khoi', ten: 'Khói bong bóng', mau: '#d9ecff', that: false, hinh: 'lo' },
  { id: 'x-long', ten: 'Lông vịt sấm sét', mau: '#ffd23f', that: false, hinh: 'long' },
  { id: 'x-matcv', ten: 'Mật ong cầu vồng', mau: '#ff6bd5', that: false, hinh: 'lo' },
  { id: 'x-nam', ten: 'Nấm phát sáng', mau: '#7fffd4', that: false, hinh: 'nam' },
  { id: 'x-suameo', ten: 'Sữa mèo mây', mau: '#e6e0ff', that: false, hinh: 'hop' },
  { id: 'x-toc', ten: 'Sợi tóc tiên', mau: '#c58cff', that: false, hinh: 'long' },
  { id: 'x-bachha', ten: 'Lá bạc hà băng giá', mau: '#8fe8ff', that: false, hinh: 'la' },
  { id: 'x-rong', ten: 'Nước mắt rồng', mau: '#ff8a1f', that: false, hinh: 'giot' }
];

/* Thuốc. bh = kiểu biến hình của giáo sư; bc = biểu cảm khi uống; nhan: 'khongThat' | 'that' */
const THUOC = {
  coBap: { ten: 'Thuốc Siêu Cơ Bắp', mau: '#ff4a2a', bh: 'coBap', bc: 'tuHao', nhan: 'khongThat',
    noi: ['ÔÔÔ! Cảm giác này... TÔI CÓ THỂ NÂNG CẢ TỦ HÚT!', 'Nhìn bắp tay này! Đá phạt bây giờ chắc thủng lưới luôn!', 'Áo blouse của tôi... rách rồi. Nhưng mà ĐẸP!'] },
  khongLo: { ten: 'Thuốc Khổng Lồ', mau: '#ffc0f0', bh: 'khongLo', bc: 'ngacNhien',
    noi: ['Ơ kìa, trần nhà thấp thế nhỉ?', 'Tôi to quá! Cẩn thận kẻo tôi giẫm phải em!'] },
  tiHon: { ten: 'Thuốc Tí Hon', mau: '#ffe14a', bh: 'tiHon', bc: 'soHai',
    noi: ['Sao mọi thứ to thế này?! Em ơi đừng dẫm vào tôi!', 'Giọng tôi có nhỏ đi không? Tôi đang hét to nhất rồi đấy!'] },
  tangHinh: { ten: 'Thuốc Tàng Hình', mau: '#d9ecff', bh: 'tangHinh', bc: 'nghiNgo',
    noi: ['Em có thấy tôi không? Tôi thấy em đấy. Tôi luôn thấy em.', 'Hay đấy... giờ tôi có thể theo dõi em làm thí nghiệm mà em không biết!'] },
  bay: { ten: 'Thuốc Bay Bổng', mau: '#ffd23f', bh: 'bay', bc: 'meMan',
    noi: ['Tôi đang BAY! Đây là lần đầu tôi cao hơn khung thành!', 'Wiii! Ai đó giữ chân tôi lại với!'] },
  tocAfro: { ten: 'Thuốc Tóc Xù', mau: '#2b1a4a', bh: 'tocAfro', bc: 'ngacNhien',
    noi: ['Tóc tôi! Mất 20 phút vuốt keo sáng nay đấy!', 'Hmm... nhìn cũng ngầu ra phết.'] },
  tocCauVong: { ten: 'Thuốc Tóc Cầu Vồng', mau: '#ff6bd5', bh: 'tocCauVong', bc: 'vui',
    noi: ['Tóc cầu vồng! Mai tôi đi họp khoa thế này luôn!', 'Đội cổ vũ sân vận động phải xin tôi kiểu tóc này!'] },
  phatSang: { ten: 'Thuốc Phát Sáng', mau: '#7fffd4', bh: 'phatSang', bc: 'meMan',
    noi: ['Tôi sáng như bóng đèn! Tiết kiệm tiền điện cho khoa rồi!', 'Tắt đèn đi, tôi tự chiếu sáng được.'] },
  meoTai: { ten: 'Thuốc Tai Mèo', mau: '#e6e0ff', bh: 'meoTai', bc: 'ngai',
    noi: ['Meo... À KHÔNG! Ý tôi là... ừm... meo.', 'Đừng chụp ảnh! Không được đăng lên nhóm lớp!'] },
  rauDai: { ten: 'Thuốc Râu Dài', mau: '#c58cff', bh: 'rauDai', bc: 'tuHao',
    noi: ['Bộ râu này... trông tôi thông thái hẳn ra.', 'Giờ tôi giống pháp sư hóa học thật rồi!'] },
  dongBang: { ten: 'Thuốc Băng Giá', mau: '#8fe8ff', bh: 'dongBang', bc: 'soHai',
    noi: ['L-l-l-lạnh quá! Em pha c-c-cái gì thế này?!', 'Tôi... đóng... băng... rồi...'] },
  nhayMua: { ten: 'Thuốc Nhảy Múa', mau: '#ff8a1f', bh: 'nhayMua', bc: 'cuoiLon',
    noi: ['Chân tôi tự nhảy! Không dừng được! Ha ha ha!', 'Điệu ăn mừng bàn thắng đây!'] },
  giongChuot: { ten: 'Thuốc Giọng Chuột', mau: '#d0f0ff', bh: 'giongChuot', bc: 'ngacNhien',
    noi: ['Chít chít! Ơ, sao giọng tôi thế này?!', 'Em đừng cười! Chít! Tôi vẫn đang mắng em đấy!'] },
  thongMinh: { ten: 'Thuốc Siêu Thông Minh', mau: '#ff8a1f', bh: 'thongMinh', bc: 'tuHao',
    noi: ['Ting! Tôi vừa nghĩ ra 47 phản ứng mới!', 'Bây giờ tôi hiểu mọi thứ... trừ việc vì sao em hay làm nổ cốc.'] },
  nguGat: { ten: 'Thuốc Ngủ Gật', mau: '#fff6d6', bh: null, bc: 'ngu',
    noi: ['Ưm... năm phút nữa thôi... khò...', 'Zzz... axit vào nước... zzz...'] },
  cuoi: { ten: 'Thuốc Cười', mau: '#6b3a1f', bh: null, bc: 'cuoiLon',
    noi: ['Ha ha ha! Cái cốc kia trông buồn cười quá! Ha ha!', 'Phụt ha ha! Không dừng được! Ha ha!'] },
  thatBai: { ten: 'Thuốc Thất Bại', mau: '#7a8a3a', bh: null, bc: 'choang',
    noi: ['Ọe... vị như tất thối ngâm giấm...', 'Đầu tôi quay mòng mòng... em pha theo công thức nào thế?'] },
  // ba món bếp CÓ THẬT
  mucTangHinh: { ten: 'Mực tàng hình nước chanh', mau: '#f4ffc8', bh: null, bc: 'meMan', nhan: 'that',
    that: 'Có thật: viết bằng nước chanh lên giấy, khô thì gần như không thấy; hơ nóng thì chữ hóa nâu hiện ra (axit và đường trong nước chanh làm giấy chỗ đó sẫm màu nhanh hơn). Kiến thức chuẩn, chưa ghi nguồn riêng.',
    noi: ['Để tôi viết thử: "Em là sinh viên giỏi"... hơ lửa... chữ hiện ra! Mà không, tôi viết đùa đấy.'] },
  caramen: { ten: 'Đường caramen', mau: '#c8741a', bh: null, bc: 'vui', nhan: 'that',
    that: 'Có thật: đun nóng đường thì nó chảy rồi chuyển vàng nâu, thơm (caramen hóa). Cẩn thận: đường chảy rất nóng, dính da gây bỏng nặng. Kiến thức chuẩn, chưa ghi nguồn riêng.',
    noi: ['Thơm quá! Đây là thí nghiệm duy nhất tôi cho phép ăn sau khi nguội.'] },
  suaDong: { ten: 'Sữa đông giấm', mau: '#fffaf0', bh: null, bc: 'nghiNgo', nhan: 'that',
    that: 'Có thật: cho giấm vào sữa ấm, sữa vón thành cục trắng vì protein casein đông tụ khi môi trường chua. Đây cũng là nguyên lý làm một số loại phô mai tươi. Kiến thức chuẩn, chưa ghi nguồn riêng.',
    noi: ['Sữa vón cục! Casein đông tụ khi chua. Phô mai tươi đấy, nhưng đừng ăn đồ trong phòng lab nhé.'] }
};
Object.values(THUOC).forEach((t) => { if (!t.nhan) t.nhan = 'khongThat'; });

/* Công thức: can = nguyên liệu (thứ tự không quan trọng), lua = cần lửa dưới nồi */
const CONG_THUC = [
  { thuoc: 'coBap', can: ['x-tieu', 'n-sua', 'n-trung'], lua: true },
  { thuoc: 'khongLo', can: ['x-sung', 'n-nuoc', 'n-mat'], lua: true },
  { thuoc: 'tiHon', can: ['x-sao', 'n-giam'], lua: false },
  { thuoc: 'tangHinh', can: ['x-khoi', 'n-nuoc', 'n-chanh'], lua: false },
  { thuoc: 'bay', can: ['x-long', 'n-soda'], lua: false },
  { thuoc: 'tocAfro', can: ['x-long', 'n-muoi'], lua: true },
  { thuoc: 'tocCauVong', can: ['x-matcv', 'n-nuoc'], lua: true },
  { thuoc: 'phatSang', can: ['x-nam', 'n-sua'], lua: false },
  { thuoc: 'meoTai', can: ['x-suameo', 'n-duong'], lua: false },
  { thuoc: 'rauDai', can: ['x-toc', 'n-mat'], lua: true },
  { thuoc: 'dongBang', can: ['x-bachha', 'n-nuoc'], lua: false },
  { thuoc: 'nhayMua', can: ['x-sao', 'n-duong', 'n-chanh'], lua: false },
  { thuoc: 'giongChuot', can: ['x-khoi', 'n-muoi'], lua: false },
  { thuoc: 'thongMinh', can: ['x-rong', 'n-cacao'], lua: true },
  { thuoc: 'nguGat', can: ['n-sua', 'n-mat'], lua: true },
  { thuoc: 'cuoi', can: ['n-cacao', 'n-duong', 'x-sao'], lua: true },
  { thuoc: 'mucTangHinh', can: ['n-chanh', 'n-nuoc'], lua: false },
  { thuoc: 'caramen', can: ['n-duong'], lua: true },
  { thuoc: 'suaDong', can: ['n-sua', 'n-giam'], lua: true }
];

/* Trò chuyện: chủ đề có sẵn + từ khóa cho ô gõ tự do */
const TRO_CHUYEN = [
  { hoi: 'Thầy là ai ạ?', bc: 'tuHao', tra: ['Tôi là Mr. Vinh Messi, giáo sư hóa học kiêm tiền đạo đội bóng giảng viên. Phòng lab này là nhà thứ hai của tôi.', 'Vinh Messi. Ghi bàn trên sân, ghi điểm trong lab. Nhưng chủ yếu là đi dọn hậu quả của sinh viên.'], tu: ['ai', 'ten', 'tên', 'gioi thieu', 'giới thiệu'] },
  { hoi: 'Sao thầy tên Messi?', bc: 'ngai', tra: ['Hồi sinh viên tôi đá bóng hơi hay, cả lớp gọi thế. Rồi gọi mãi thành tên luôn.', 'Vì tôi rê bóng qua năm hậu vệ khoa Vật lý. Chuyện cũ rồi... nhưng tôi nhớ rõ từng người.'], tu: ['messi', 'bong', 'bóng', 'da bong', 'đá bóng'] },
  { hoi: 'Kể chuyện cười hóa học đi thầy', bc: 'cuoiLon', tra: ['Hai nguyên tử gặp nhau. Một đứa bảo: "Tớ mất một electron rồi!" Đứa kia hỏi: "Chắc không?" "Chắc chắn, tớ đang DƯƠNG đây!" Ha ha ha!', 'Vì sao nhà hóa học không kể chuyện cười về natri? Vì Na... chẳng có gì buồn cười. Ha ha... không ai cười à?', 'Em biết gì về Argon không? Không à? Đúng rồi, nó trơ lắm, chẳng ai biết gì về nó cả!'], tu: ['cuoi', 'cười', 'hai', 'hài', 'chuyen cuoi', 'joke'] },
  { hoi: 'Phản ứng nào nguy hiểm nhất ạ?', bc: 'soHai', tra: ['Phản ứng nguy hiểm nhất là phản ứng em làm mà KHÔNG đọc phiếu an toàn trước. Thật đấy.', 'Kim loại kiềm gặp nước, axit đặc đổ sai thứ tự, và trộn nước tẩy Javel với thứ khác. Ba thứ đó tôi gặp sinh viên làm sai nhiều nhất. Ngoài đời, đừng thử.'], tu: ['nguy hiem', 'nguy hiểm', 'no', 'nổ', 'chay', 'cháy'] },
  { hoi: 'Thầy thích làm gì nhất?', bc: 'meMan', tra: ['Xem phản ứng tắc kè hoa đổi màu, nghe tiếng còi kết thúc trận, và... một buổi chiều KHÔNG có sự cố nào.', 'Đá bóng sáng Chủ nhật, cà phê sữa đá, và một cuốn sổ thí nghiệm ghi chép sạch sẽ.'], tu: ['thich', 'thích', 'so thich', 'sở thích'] },
  { hoi: 'Thầy cho em điểm cao nhé?', bc: 'nghiNgo', tra: ['Điểm cao à? Để xem... em làm nổ bao nhiêu cái cốc rồi nhỉ?', 'Được. Khi nào em pha loãng axit đúng thứ tự mười lần liền không sai.'], tu: ['diem', 'điểm', 'qua mon', 'qua môn'] },
  { hoi: 'Khen thầy đẹp trai', bc: 'ngai', tra: ['Ơ... ừm... cảm ơn em. Nhưng nịnh không được cộng điểm đâu nhé.', 'Tôi biết rồi. Nhưng cảm ơn em đã nhắc. Hôm nay tôi vuốt keo hơi kỹ.'], tu: ['dep trai', 'đẹp trai', 'dep', 'đẹp', 'khen'] },
  { hoi: 'Chọc thầy: "Thầy sút bóng dở lắm"', bc: 'bocHoa', tra: ['DỞ?! Tôi ghi 3 bàn vào lưới khoa Toán mùa trước đấy! Ra sân ngay!', 'Em nói lại xem nào?! Cái bắp chân này đã sút gãy cột dọc khung thành đấy!'], tu: ['do', 'dở', 'kem', 'kém', 'te', 'tệ'] },
  { hoi: 'Thầy có sợ gì không?', bc: 'soHai', tra: ['Tôi sợ ba thứ: sinh viên cầm Xesi, sinh viên cầm axit đặc, và sinh viên cầm Xesi đứng cạnh axit đặc.', 'Sợ nhất là lúc phòng lab im lặng quá. Im lặng nghĩa là có ai đó đang trộn thứ gì đó.'], tu: ['so', 'sợ'] },
  { hoi: 'Làm sao để an toàn trong lab ạ?', bc: 'tuHao', tra: ['Đeo kính, đeo găng, đọc phiếu an toàn, biết chỗ để bình chữa cháy và vòi rửa mắt. Và luôn có người hướng dẫn.', 'Quy tắc vàng: không chắc thì hỏi. Không có người hướng dẫn thì không làm. Game này phóng đại cho vui, ngoài đời thì nghiêm túc.'], tu: ['an toan', 'an toàn', 'bao ho', 'bảo hộ'] },
  { hoi: 'Thầy buồn không?', bc: 'buon', tra: ['Có chứ. Mỗi lần thấy chiếc cốc thủy tinh vỡ, tôi lại nhớ ngày nó mới về phòng lab...', 'Buồn nhất là mùa giải năm ngoái thua khoa Sinh trên chấm phạt đền.'], tu: ['buon', 'buồn'] },
  { hoi: 'Tạm biệt thầy!', bc: 'vui', tra: ['Tạm biệt! Nhớ rửa tay. Và đừng mang gì trong phòng lab ra ngoài!', 'Đi cẩn thận. Mai gặp lại, nhớ mang theo kính bảo hộ!'], tu: ['tam biet', 'tạm biệt', 'bye', 'chao', 'chào'] }
];
const TRA_LOI_KHAC = [
  { bc: 'nghiNgo', chu: 'Hmm... câu này tôi phải tra sổ đã. Em hỏi câu khác được không?' },
  { bc: 'choang', chu: 'Em nói gì cơ? Tai tôi vẫn còn ù từ vụ nổ Xesi hôm qua.' },
  { bc: 'binhThuong', chu: 'Thú vị đấy. Nhưng trước tiên, em đã đeo kính bảo hộ chưa?' },
  { bc: 'ngai', chu: 'Ừm... câu này khó quá, để tôi đi pha cà phê đã.' }
];

/* Đồ vật trong phòng giáo sư (bấm hoặc kéo) */
const DO_VAT_PHONG = {
  radio: { ten: 'Radio', noi: 'Bài này hay! Hồi trẻ tôi hay nghe khi chạy quanh sân bóng.', bc: 'vui' },
  den: { ten: 'Đèn bàn', noi: 'Tắt đèn rồi kìa. Đừng có lợi dụng bóng tối mà trộn hóa chất!', bc: 'nghiNgo' },
  ca: { ten: 'Bể cá', noi: 'Đừng gõ vào bể! Con cá vàng kia tên là Natri. Nó... không phản ứng với nước.', bc: 'gian' },
  cup: { ten: 'Cúp vàng', noi: 'Cúp vô địch giải bóng đá giảng viên. Tôi ghi bàn quyết định phút 89. Ừ, tôi kể chuyện này lần thứ 50 rồi.', bc: 'tuHao' },
  cay: { ten: 'Chậu cây', noi: 'Cây này tên là Diệp Lục. Nó là nhân viên duy nhất ở đây chưa từng làm nổ gì.', bc: 'vui' },
  sach: { ten: 'Giá sách', noi: '', bc: 'meMan' },
  dongho: { ten: 'Đồng hồ', noi: 'Khuya rồi... làm thêm một phản ứng nữa nhé! Vòng quanh đồng hồ là chỗ treo bản đồ của tôi đấy.', bc: 'vui' },
  rem: { ten: 'Rèm cửa', noi: 'Mở rèm cho thoáng. Không khí trong lành là bạn của mọi phòng thí nghiệm.', bc: 'binhThuong' },
  bong: { ten: 'Quả bóng', noi: 'Đưa bóng đây! Để tôi biểu diễn cho xem!', bc: 'meMan' },
  coc: { ten: 'Cốc cà phê', noi: 'Cà phê sữa đá! Đúng thứ tôi cần sau một ngày dập lửa.', bc: 'vui' }
};
