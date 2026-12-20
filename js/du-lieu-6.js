/* =========================================================================
   PHÒNG HÓA BÙM! — DỮ LIỆU GÓI 4: TRẠM THỬ NGHIỆM + BOM BÙM SA HOÀNG
   Bom và mọi nguyên liệu chế bom đều HƯ CẤU (KHÔNG CÓ THẬT): không tên vật liệu hạt nhân thật,
   không thông tin kỹ thuật về bom. Trạm mở khi ghép đủ 12 mảnh bản đồ (js/ban-do.js gọi Tram.mo()),
   hoặc sớm hơn bằng chế độ admin (js/tram.js).
   Thẻ "Ngoài đời" và Góc phóng xạ chỉ dùng số đã đối chiếu nguồn (khóa ở NGUON bên dưới).
   Nạp SAU du-lieu-5.js và TRƯỚC phong.js, che-tao.js (hai file này dựng bảng tra lúc nạp).
   ========================================================================= */

Object.assign(NGUON, {
  britTsar: { ten: 'Encyclopaedia Britannica: Tsar Bomba', url: 'https://www.britannica.com/topic/Tsar-Bomba' },
  wikiTsar: { ten: 'Wikipedia (tiếng Anh): Tsar Bomba', url: 'https://en.wikipedia.org/wiki/Tsar_Bomba' },
  rerfFAQ: { ten: 'RERF (Viện nghiên cứu ảnh hưởng phóng xạ, Nhật–Mỹ): câu hỏi thường gặp', url: 'https://www.rerf.or.jp/en/faq/' },
  archPTBT: { ten: 'Lưu trữ Quốc gia Hoa Kỳ: Hiệp ước cấm thử hạt nhân 1963', url: 'https://www.archives.gov/milestone-documents/test-ban-treaty' },
  iopMay: { ten: 'IOP (Viện Vật lý Anh): buồng mây', url: 'https://www.iop.org/explore-physics/physics-around-you/understanding-surroundings/cloud-chamber' },
  'os21-3': { ten: 'OpenStax Chemistry 2e, mục 21.3: phân rã phóng xạ', url: 'https://openstax.org/books/chemistry-2e/pages/21-3-radioactive-decay' },
  'os21-6': { ten: 'OpenStax Chemistry 2e, mục 21.6: tác động sinh học của bức xạ', url: 'https://openstax.org/books/chemistry-2e/pages/21-6-biological-effects-of-radiation' }
});

/* ---------- chuỗi chế bom (3 tầng + bom), mọi món HƯ CẤU ----------
   mo.tram: mở khi Trạm thử nghiệm mở lần đầu (che-tao.js kiemMo, tram.js) */
NGUYEN_LIEU.push(
  { id: 'r-vuongmien', ten: 'Vương miện băng', mau: '#cfefff', hinh: 'hop', hiem: 6, tang: 1, mo: { tram: true } },
  { id: 'r-sambac', ten: 'Sấm Bắc Cực', mau: '#9fd8ff', hinh: 'lo', hiem: 5, tang: 1, mo: { tram: true } },
  { id: 'r-phaohoa', ten: 'Pháo hoa đóng hộp', mau: '#ff6bd5', hinh: 'hop', hiem: 5, tang: 1, mo: { tram: true } }
);
const CHE_BOM = [
  { id: 'b-trungbum', ten: 'Trứng Bùm', mau: '#c8f05a', hinh: 'qua', hiem: 6, tang: 2, can: ['r-bum', 'r-sambac'], lua: true },
  { id: 'b-vuongmienlua', ten: 'Vương miện lửa', mau: '#ffb347', hinh: 'hop', hiem: 6, tang: 2, can: ['r-vuongmien', 'r-lua'], lua: true },
  { id: 'b-phaohoasieu', ten: 'Pháo hoa siêu cấp', mau: '#ff8ad8', hinh: 'nam', hiem: 6, tang: 2, can: ['r-phaohoa', 'b-botset'] },
  { id: 't-sahoang', ten: 'Tinh chất Sa Hoàng', mau: '#ffe08a', hinh: 'lo', hiem: 7, tang: 3, can: ['b-trungbum', 'b-vuongmienlua', 'b-phaohoasieu'], lua: true }
];
CHE_BOM.forEach((b) => {
  NGUYEN_LIEU.push({ id: b.id, ten: b.ten, mau: b.mau, hinh: b.hinh, hiem: b.hiem, tang: b.tang, that: false, che: true });
  CONG_THUC.push({ vat: b.id, can: b.can, lua: !!b.lua });
});
THUOC.bomSaHoang = {
  ten: 'Bom Bùm Sa Hoàng', mau: '#fff3b0', bh: null, bc: 'soHai', hiem: 8, nhan: 'khongThat', bom: true,
  noi: ['Bom! Đây là BOM! Mang ra Trạm, đừng mang vào miệng!']
};
CONG_THUC.push({ thuoc: 'bomSaHoang', can: ['t-sahoang', 't-phuong'], lua: true });

/* ---------- nhiệm vụ (tiến độ ở che-tao.js: che, tramNo, tramDoi, tramPX) ---------- */
NHIEM_VU.push(
  { id: 'tr-bom', ai: 'vinh', ten: 'Bom bịa to nhất', de: 'Chế ra Bom Bùm Sa Hoàng.', dk: { k: 'che', id: 'bomSaHoang' }, thuong: { diem: 1500 } },
  { id: 'tr-no', ai: 'vinh', an: true, ten: 'Nút đỏ', goiY: 'Thầy dặn đừng chạm vào một cái nút...', de: 'Nhấn nút đỏ ở Trạm thử nghiệm.', dk: { k: 'tramNo', so: 1 }, thuong: { diem: 500 } },
  { id: 'tr-doi', ai: 'liko', an: true, ten: 'Chuyện thật', goiY: 'Sau tiếng nổ, hỏi chuyện ngoài đời.', de: 'Đọc thẻ "Ngoài đời" ở Trạm thử nghiệm.', dk: { k: 'tramDoi', so: 1 }, thuong: { diem: 200 } },
  { id: 'tr-px', ai: 'liko', an: true, ten: 'Nhà vật lý nhí', goiY: 'Trạm có một góc đầy tiếng lách tách.', de: 'Thử đủ ba món ở Góc phóng xạ.', dk: { k: 'tramPX', so: 3 }, thuong: { diem: 250 } }
);

/* ---------- lời thoại ở Trạm (ngắn, theo yêu cầu bớt chữ) ---------- */
const TRAM = {
  chao: [
    ['gs', 'Trạm thử nghiệm! Quy tắc số 1: KHÔNG chạm vào nút đỏ.', 'tuHao'],
    ['lk', 'Thế nút đỏ để làm gì ạ?', 'nghiNgo'],
    ['gs', 'Để... không chạm vào.', 'ngai']
  ],
  chaoLai: [['gs', 'Lại là em. Tay để yên đấy nhé.', 'nghiNgo'], ['lk', 'Anh ơi, mình bấm nút đỏ đi!', 'vui'], ['gs', 'Trạm sạch sẽ, kính còn nguyên. Tạm thời.', 'binhThuong']],
  chuaBom: ['Ổ bom trống! Chế Bom Bùm Sa Hoàng ở Xưởng đã.', 'Bấm chay à? Không có bom thì chỉ có tiếng "tách".'],
  coBom: 'Có bom rồi. Bật đủ 3 công tắc, mở nắp, rồi... thôi được, bấm đi.',
  thieuCongTac: 'Bật đủ 3 công tắc đã!',
  congTac: { kinh: 'Kính chắn: bật.', quay: 'Máy quay: bật. Có phim để xem lại.', cafe: 'Cà phê: QUAN TRỌNG NHẤT.' },
  moNap: 'Nắp mở rồi. Chạm nhẹ thôi nhé...',
  dem: { 10: ['gs', 'Đếm ngược!', 'ngacNhien'], 6: ['lk', 'Em bịt tai đây!', 'soHai'], 3: ['gs', 'Nhắm mắt lại!', 'soHai'] },
  huy: 'Phù. Hủy rồi. Tim tôi vẫn đập thình thịch.',
  sauNo: [
    [3.6, 'gs', 'CÀ PHÊ CỦA TÔI!!!', 'bocHoa'],
    [8.5, 'lk', 'Em... em vừa ngủ quên ạ?', 'ngacNhien'],
    [11, 'gs', 'Bom Bùm Sa Hoàng! Chỉ có trong game thôi nhé.', 'meMan'],
    [17, 'gs', 'Ngoài đời, bom thật không vui chút nào. Bấm "Ngoài đời" xem chuyện thật.', 'buon']
  ],
  admin: 'Chế độ admin: nổ thử không cần bom.',
  xemLai: 'Máy quay ghi lại rồi. Xem lại nhé!',
  lkBom: 'Bom á?! Em không ăn bom đâu! Mang ra Trạm đi anh!',
  gsBom: 'KHÔNG! Đây là bom, không phải nước chanh! Mang ra Trạm thử nghiệm!',
  xuong: 'Bom Bùm Sa Hoàng?! Đừng lắc! Mang ra Trạm, nhẹ tay thôi!'
};

/* ---------- thẻ "Ngoài đời" (CÓ THẬT): mỗi dòng một nguồn đã đối chiếu ---------- */
const TRAM_DOI = {
  tieu: 'Bom Sa Hoàng (Tsar Bomba)',
  y: [
    { chu: 'Ngày 30/10/1961, Liên Xô thử quả bom này trên quần đảo Novaya Zemlya, Bắc Băng Dương.', nguon: ['wikiTsar', 'britTsar'] },
    { chu: 'Đây là vụ nổ mạnh nhất con người từng gây ra: khoảng 50 megaton (triệu tấn thuốc nổ TNT), gấp khoảng 3.800 lần quả bom ném xuống Hiroshima.', nguon: ['britTsar'] },
    { chu: 'Bom nổ cách mặt đất khoảng 4 km. Nấm mây cao hơn 60 km. Chớp sáng thấy được từ khoảng 1.000 km.', nguon: ['britTsar'] }
  ],
  thay: { chu: 'Trong game, bom chỉ là pháo hoa bịa. Ngoài đời, năm 1945, hai quả bom nhỏ hơn nhiều đã giết khoảng 90.000–166.000 người ở Hiroshima và 60.000–80.000 người ở Nagasaki, chỉ tính đến cuối năm đó.', nguon: ['rerfFAQ'] },
  hiepUoc: { chu: 'Năm 1963, Hiệp ước cấm thử một phần có hiệu lực: cấm thử hạt nhân trong khí quyển, ngoài vũ trụ và dưới nước.', nguon: ['archPTBT'] },
  game: 'Trong game: nấm mây, vành mây, sóng bụi được vẽ phóng đại và nén thời gian cho dễ xem. Tiếng nổ tới sau chớp sáng vì âm thanh đi chậm hơn ánh sáng rất nhiều.'
};

/* ---------- Góc phóng xạ: chú thích 1–2 dòng, có nguồn ---------- */
const TRAM_PX = {
  may: { ten: 'Buồng mây', chu: 'Hơi cồn đọng thành giọt dọc đường bay của hạt phóng xạ, nên mắt ta thấy được vệt.', nguon: ['iopMay'] },
  geiger: { ten: 'Máy Geiger', chu: 'Hạt bay vào ống làm khí bị ion hóa, sinh một xung điện: một tiếng "tách". Không có nguồn nào máy vẫn kêu: phóng xạ nền từ tia vũ trụ, khí radon, kali-40 trong thức ăn.', nguon: ['os21-6'] },
  banRa: { ten: 'Đồng hồ bán rã', chu: 'Chu kỳ bán rã: thời gian để một nửa số nguyên tử trong mẫu phân rã. Ở đây là mô phỏng: mỗi lần bấm, mỗi nguyên tử có 50% khả năng phân rã.', nguon: ['os21-3'] }
};

// Dịch chuyển cả phòng khi cất được lọ đầu tiên.
THUOC.muaNguoc = {ten:"Thuốc Mưa Ngược", mau:"#53efd9", hiem:4, bh:"bay", bc:"meMan", noi:["Ơ kìa, giọt nước trên kính đang rơi lên trời!"]};
CONG_THUC.push({thuoc:"muaNguoc",can:["n-nuoc","x-sao"],lua:false});

NHIEM_VU.push(
  {id:'ht-di',ai:'liko',ten:'Lên đường',de:'Chế Thuốc Mưa Ngược trong Xưởng.',dk:{k:'che',id:'muaNguoc'},thuong:{diem:60}},
  {id:'ht-mau',ai:'liko',ten:'Mẫu vật từ xa',de:'Trong Thám hiểm 3D, lái buồng kính qua một tinh thể lơ lửng.',dk:{k:'khaoSat',so:1},thuong:{diem:80}},
  {id:'ht-du',ai:'liko',ten:'Bốn phương trời',de:'Mang mẫu từ cả bốn thế giới 3D về Xưởng.',dk:{k:'khaoSat',so:4},thuong:{diem:250,nl:['r-trang']}}
);

// Phần thưởng độc nhất cho bốn thử thách phụ.
NGUYEN_LIEU.push({id:'r-cucquang',ten:'Bụi cực quang',mau:'#82ffe1',hinh:'bot',hiem:6,tang:1,mo:{nv:true}});
NHIEM_VU.push({id:'ht-dau',ai:'liko',ten:'Bốn ấn sao',de:'Thu mẫu rồi hoàn thành thử thách của từng thế giới 3D.',dk:{k:'dauSao',so:4},thuong:{diem:480,nl:['r-cucquang']}});
THUOC.cucQuang={ten:'Thuốc Cực Quang',mau:'#65f1d7',hiem:7,bh:['bay','phatSang','tocCauVong'],bc:'meMan',noi:['Em đem cả bầu trời về phòng thầy đấy à?','Chân tôi lơ lửng, còn tóc thì sáng cả bảy màu!']};
LIKO_THUOC.cucQuang='Anh nhìn kìa, cực quang từ bốn thế giới đang chạy trên tóc em!';
CONG_THUC.push({thuoc:'cucQuang',can:['r-cucquang','n-nuoc'],lua:false});
