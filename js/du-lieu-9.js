/* PHÒNG HÓA BÙM! — DỮ LIỆU CỐT TRUYỆN, CHƯƠNG 1 "BÁ TƯỚC RỈ SÉT" (nạp ngay sau du-lieu-8.js, trước ngau-bien-loi.js)
   Theo kịch bản bản 3 (24/12/2026): 13 cảnh và 5 đoạn phim, một cái kết. Mỗi phản diện một chương.
   PHẦN 1 "Người tới đòi" (Cảnh 1–5, PHIM 1) · PHẦN 2 "Vịnh Mưa Ngược" (Cảnh 6–9, PHIM 2) · PHẦN 3 "Miếng giẻ" (Cảnh 10–13, PHIM 3, 4, 5).
   - 3 phản ứng rỉ sét có nguồn (đinh trần, đinh nước muối, đinh phủ dầu), vào vùng bản đồ Oxi hóa – khử.
   - 1 phản ứng nước ngọt có ga tẩy gỉ, 1 nguyên liệu chỉ có qua truyện: Giai điệu đóng lọ.
   - 2 phản ứng kim loại quấn quanh đinh: magie mòn thay sắt, đồng làm sắt rỉ nhiều hơn.
   - 1 thuốc hư cấu bậc 2: Dầu Phủ Sương (ghép nhanh Dầu ăn + Khói bong bóng). 1 thuốc hư cấu bậc 4: Thuốc Hồi Âm (nồi, 3 nguyên liệu).
   - ARC1: lời thoại, câu hỏi, manh mối, gợi ý. Luật chạy truyện nằm ở js/truyen.js. Lời và khung hình của năm phim nằm ở js/phim-du-lieu.js.
   Hóa học phải giữ đúng: dầu CHẶN rỉ mới, KHÔNG tẩy rỉ cũ (tẩy rỉ là việc của nước ngọt có ga); magie MÒN THAY sắt.
   Thoại của thầy: hài, tếu, gọi Liko là "nhóc". */

Object.assign(NGUON, {
  rscRi: { ten: 'RSC: bài thực hành về sự rỉ sét (nước, oxy, muối)', url: 'https://edu.rsc.org/download?ac=521027' },
  rscChongRi: { ten: 'RSC: chống rỉ sét (Preventing rusting)', url: 'https://edu.rsc.org/experiments/preventing-rust/1763.article' },
  'os17-6': { ten: 'OpenStax Chemistry 2e, mục 17.6: Ăn mòn', url: 'https://openstax.org/books/chemistry-2e/pages/17-6-corrosion' },
  acsCola: { ten: 'ACS: Chemistry cleaning hacks (cola tẩy gỉ)', url: 'https://www.acs.org/content/dam/acsorg/pressroom/reactions/infographics/chemistry-cleaning-hacks.pdf' }
});

PHAN_UNG.push(
  { id: 'dinh-ri', ten: 'Cái đinh đỏ mặt', can: ['dinhsat', 'nuoc'], fx: { k: 'dinh', kieu: 'nuoc' }, suCo: null, nguyHiem: 1, doan: 'mau',
    pt: '4Fe + 3O₂ + 2xH₂O → 2Fe₂O₃·xH₂O (gỉ sắt)',
    game: 'Tua nhanh một tuần: cái đinh sáng bóng lấm tấm đỏ, rồi đỏ cả người.',
    ngoaiDoi: 'Sắt rỉ khi gặp cả oxy lẫn nước; thiếu một trong hai thì không rỉ. Thí nghiệm thật với đinh phải để một tuần hoặc hơn mới thấy rõ. Số phân tử nước x trong gỉ thay đổi, nên công thức viết chữ x.', nhan: 'A', nguon: ['rscRi', 'os17-6'],
    phongDai: 'Game tua cả tuần thành vài giây.', goiY: 'Một cái đinh và thứ trong veo ai cũng uống.' },
  { id: 'dinh-muoi', ten: 'Đinh đi biển', can: ['dinhsat', 'nuoc', 'nacl'], fx: { k: 'dinh', kieu: 'muoi' }, suCo: null, nguyHiem: 1, doan: 'mau',
    pt: '4Fe + 3O₂ + 2xH₂O → 2Fe₂O₃·xH₂O (muối làm nhanh hơn)',
    game: 'Cùng một tuần, nhưng cái đinh này đỏ sớm hơn và đỏ dày hơn hẳn đinh ngâm nước thường.',
    ngoaiDoi: 'Muối làm sắt rỉ nhanh hơn. Muối không nằm trong gỉ sắt: nó giúp nước dẫn điện tốt hơn, nên electron và ion chạy nhanh hơn.', nhan: 'A', nguon: ['rscRi'],
    phongDai: 'Game tua cả tuần thành vài giây. Câu giải thích "nước dẫn điện tốt hơn" là kiến thức chuẩn, không trích từ trang nguồn.', goiY: 'Cho cái đinh đi tắm biển.' },
  { id: 'dinh-dau', ten: 'Đinh mặc áo dầu', can: ['dinhsat', 'dau', 'nuoc'], fx: { k: 'dinh', kieu: 'dau' }, suCo: null, nguyHiem: 1, doan: 'khong',
    pt: 'Lớp dầu ngăn O₂ và H₂O chạm vào Fe → không rỉ ở chỗ được phủ',
    game: 'Tua nhanh một tuần: đinh phủ dầu vẫn sáng nguyên. Chỉ đúng chỗ lớp dầu bị hở là đỏ lên.',
    ngoaiDoi: 'Phủ dầu, mỡ hay sơn chặn được rỉ vì nước và oxy không chạm tới sắt. Phủ không kín thì chỗ hở vẫn rỉ. Dầu chỉ chặn rỉ mới, không làm mất chỗ đã rỉ.', nhan: 'A', nguon: ['rscChongRi', 'os17-6'],
    phongDai: 'Trong game đinh tự nhúng qua dầu trước khi xuống nước. Ngoài đời phải phủ dầu trước, rồi mới thả vào nước.', goiY: 'Mặc cho cái đinh một chiếc áo trơn, rồi mới cho gặp nước.' },
  { id: 'cola-gi', ten: 'Nước ngọt ăn gỉ', can: ['fe2o3', 'coca'], fx: { k: 'tayGi' }, suCo: null, nguyHiem: 1, doan: 'mau',
    pt: 'Fe₂O₃ + 2H₃PO₄ → 2FePO₄ + 3H₂O (viết gọn)',
    game: 'Gỉ đỏ sẫm dần rồi hóa đen. Quẹt một cái, lớp đen bong ra, để lộ mặt sắt sáng.',
    ngoaiDoi: 'Nước ngọt loại cola có axit photphoric. Axit này đổi gỉ sắt (sắt oxit) thành sắt(III) photphat màu đen đen, dễ cọ đi. Ngoài đời phải ngâm rồi mới cọ. Sắt sạch gỉ mà để trần thì lại gỉ, nên cần che nó lại.', nhan: 'A', nguon: ['acsCola'],
    phongDai: 'Game làm xong trong vài giây. Gỉ thật còn ngậm nước nên phương trình ở trên là viết gọn.', goiY: 'Thứ nước nâu sủi bọt thầy uống mỗi ngày, rót lên bột đỏ của sắt cũ.' },
  { id: 'dinh-magie', ten: 'Magie mòn thay', can: ['dinhsat', 'mg', 'nuoc'], fx: { k: 'dinh', kieu: 'magie' }, suCo: null, nguyHiem: 1, doan: 'khong',
    pt: 'Mg → Mg²⁺ + 2e⁻ (magie nhường electron, sắt được giữ lại)',
    game: 'Tua nhanh một tuần: đinh quấn dải magie vẫn sáng. Dải magie thì mòn đi từng chút.',
    ngoaiDoi: 'Đinh quấn magie thường rỉ ít nhất. Magie nhường electron cho sắt nên bị ăn mòn trước, kể cả khi nó chỉ chạm một đoạn đinh. Cách này gọi là bảo vệ hy sinh, dùng để giữ các công trình bằng sắt.', nhan: 'A', nguon: ['rscChongRi', 'os17-6'],
    phongDai: 'Game tua cả tuần thành vài giây. Thí nghiệm gốc của RSC đặt đinh trong gel có chất chỉ thị màu.', goiY: 'Quấn quanh cái đinh một dải kim loại sáng bóng, rồi thả vào nước.' },
  { id: 'dinh-dong', ten: 'Đinh quấn đồng', can: ['dinhsat', 'cu', 'nuoc'], fx: { k: 'dinh', kieu: 'dong' }, suCo: null, nguyHiem: 1, doan: 'mau',
    pt: 'Fe → Fe²⁺ + 2e⁻ (sắt nhường electron cho đồng nên rỉ nhanh hơn)',
    game: 'Tua nhanh một tuần: đinh quấn dây đồng đỏ lòm. Dây đồng thì chẳng sao cả.',
    ngoaiDoi: 'Đinh quấn đồng rỉ nhiều nhất trong các cái đinh đem so. Sắt hoạt động mạnh hơn đồng, nên lần này chính sắt nhường electron và bị ăn mòn nhanh hơn.', nhan: 'A', nguon: ['rscChongRi'],
    phongDai: 'Game tua cả tuần thành vài giây.', goiY: 'Quấn quanh cái đinh một sợi kim loại màu cam đỏ, rồi thả vào nước.' }
);
VUNG.find((v) => v.id === 'oxh').ds.push('dinh-ri', 'dinh-muoi', 'dinh-dau', 'dinh-magie', 'dinh-dong');
VUNG.find((v) => v.id === 'axit').ds.push('cola-gi'); // axit ăn oxit, không đổi số oxi hóa của sắt

NGUYEN_LIEU.push({ id: 'r-giaidieu', ten: 'Giai điệu đóng lọ', mau: '#e8b84a', hinh: 'lo', hiem: 4, tang: 1, mo: { truyen: 2 } }); // mở ở phần 2, dùng ở phần 3

Object.assign(THUOC, {
  dauPhuSuong: { ten: 'Dầu Phủ Sương', mau: '#cfe3c0', hiem: 2, bc: 'ngacNhien', nhan: 'khongThat',
    noi: ['Trơn quá! Tôi vừa nuốt vừa trượt. Thứ này để phủ sắt, không phải phủ thầy!', 'Giờ tôi chống được rỉ. Tiếc là tôi không làm bằng sắt.'] },
  hoiAm: { ten: 'Thuốc Hồi Âm', mau: '#f0c878', bh: null, hiem: 4, bc: 'ngacNhien', nhan: 'khongThat',
    noi: ['Tôi nghe lại được tiếng bụng mình sôi hồi lớp ba. Rõ từng tiếng một!', 'Nhớ ra rồi! Cái chìa khóa tủ lạnh tôi giấu trong... ủa, quên nữa rồi.'] }
});
CONG_THUC.push({ thuoc: 'dauPhuSuong', can: ['n-dau', 'x-khoi'], lua: false }, { thuoc: 'hoiAm', can: ['r-kim', 'r-nuocmatliko', 'r-giaidieu'], lua: false });
CAU_DO.dauPhuSuong = 'Thứ vàng óng trong chảo rán, cưỡi lên làn hơi tròn vo: phủ kín cả khe kim đồng hồ.';
CAU_DO.hoiAm = 'Một bài hát cất trong lọ, một giọt lệ rơi lúc đang cười, một cây kim quay lùi: nghe lại điều đã quên.';
LIKO_THUOC.hoiAm = 'Em nghe tiếng sóng... với tiếng ai chạy nhanh ơi là nhanh. Ủa, hết rồi.';
LIKO_THUOC.dauPhuSuong = 'Tay em trơn tuột! Em cầm quân mã mà nó tự nhảy đi mất!';

DO_VAT_PHONG.hopNhac = { ten: 'Hộp nhạc', noi: 'Hộp nhạc đó tôi năn nỉ hoài mà nó không hát. Chắc nó chê giọng tôi.', bc: 'cuoiLon' };

/* ai: 'gs' thầy · 'lk' Liko · 'fe' Bá tước Ferro · 'xam' người áo xám (chỉ là một cái bóng) · 'ban' người chơi · 'ke' lời kể
   'the' tấm danh thiếp · 'trang' trang Sách Thuốc · 'hoi' câu hỏi hiện ra
   bc: nét mặt · mat: ô mặt truyện tranh của thầy (js/mat-thay.js), bật ra trước chữ nửa giây; không dùng trong cảnh buồn
   chon: người chơi bấm một trong các câu hỏi · nghi: im bao nhiêu mili giây trước khi câu hiện ra
   khi: chỉ nói khi đúng điều kiện (bảng KHI trong js/truyen.js)
   lam: việc đi kèm (bảng LAM trong js/truyen.js) */
const ARC1 = {
  so: 1, // mỗi phản diện một chương; chuong[] bên dưới là các ĐOẠN của chương này, so = phần số mấy
  ten: 'Bá tước Rỉ Sét',
  canPU: 5, // số phản ứng phải tìm được trước khi truyện bắt đầu
  goiVao: 'Từ phòng thầy vọng ra tiếng kêu: "Ơ kìa! Đồng hồ của tôi!"',
  the: { ten: 'Bá tước Ferro', tuoc: 'Người Gác Cổng Triều', chu: 'Trả lại cho ta.' },
  nhacPhim: 'Nhạc phim: “Simplicity”, “The Weight of Air – Katabasis I”, “Origami”, “In This Moment”, “Memories of Stone”, “With These Hands”, “A Kind of Hope” by Scott Buckley - released under CC-BY 4.0. www.scottbuckley.com.au (đã cắt ngắn). Tiếng động: BigSoundBank.com, CC0.',
  phim: { 1: 'Mưa trong nhà', 2: 'Đừng chờ con', 3: 'Bảy năm', 4: 'Khuỷu tay trái', 5: 'Mưa đổi chiều' },
  chuong: [
  /* ================= PHẦN 1, Cảnh 1–4 ================= */
  {
    so: 1, cau: 1, ten: 'Người tới đòi', buoc: ['cho', 'gs', 'lab', 'xuong', 'dung', 'chieu'],
    hoi: 'Vì sao đồng hồ của thầy đỏ lên?',
    dap: 'Sắt gặp cả nước lẫn oxy thì rỉ. Có ai đó đã đem mưa tới đây.',
    moDau: [
      { ai: 'ke', chu: 'Tích... tắc... tích...', lam: 'tichTac' },
      { ai: 'ke', chu: 'Đồng hồ của thầy ngừng hẳn. Rỉ mọc trên mặt kính như rêu.', lam: 'dung' },
      { ai: 'the' },
      { ai: 'gs', bc: 'ngacNhien', mat: 'ngoNgo', chu: 'Đòi nợ à? Tôi trả hết rồi mà. Trừ ông bán bánh mì. Với bà bán nước. Với...' },
      { ai: 'lk', bc: 'nghiNgo', chu: 'Với em. Năm viên kẹo.' },
      { ai: 'gs', bc: 'cuoiLon', mat: 'nhayMat', chu: 'Kẹo đó tôi gửi tiết kiệm rồi. Trong bụng! Thôi, ra lab hỏi mấy cái đinh xem sao nó đỏ. Dễ mà.' },
      { ai: 'hoi' }
    ],
    lab: [
      { ai: 'lk', bc: 'suyNghi', chu: 'Sắt rỉ vì nước hay vì không khí ạ?' },
      { ai: 'gs', bc: 'vui', mat: 'heHe', chu: 'Hỏi hay! Tôi cũng định hỏi câu đó. Một cái để trần, một cái mặc áo dầu, cho hai đứa đi tắm. Đứa nào đỏ thì đứa đó khai.' }
    ],
    duBangChung: [
      { ai: 'lk', bc: 'ngacNhien', chu: 'Đinh trần đỏ hoe! Đinh mặc áo thì chỉ đỏ đúng chỗ áo rách.' },
      { ai: 'gs', bc: 'tuHao', mat: 'tuMan', chu: 'Sắt cần cả nước lẫn oxy mới rỉ. Che kín là hai đứa kia đứng ngoài. Em giỏi hơn tôi hồi bằng tuổi em. À không, bằng. Thôi, thua tôi chút xíu.' },
      { ai: 'lk', bc: 'suyNghi', chu: 'Mà đổ dầu lên đồng hồ thì nó chảy tuột xuống đất mất.' },
      { ai: 'gs', bc: 'vui', mat: 'nhayMat', chu: 'Vậy kiếm thứ trơn như dầu mà bay như khói. Sang Xưởng! Tôi cầm miếng giẻ, em cầm hết phần còn lại.' }
    ],
    cheXong: [
      { ai: 'lk', bc: 'vui', chu: 'Nó bay như sương, mà sờ vào thì trơn tuột!' },
      { ai: 'gs', bc: 'vui', mat: 'heHe', chu: 'Thấm nó vô giẻ rồi về lau đồng hồ. Nhẹ tay nha, đồng hồ đó tôi mua trả góp.' }
    ],
    lauDau: [
      { ai: 'lk', bc: 'vui', chu: 'Để em lau phụ! Em lau giỏi lắm. Không hiểu sao em lau giỏi lắm luôn.' }
    ],
    cuoi: [
      { ai: 'gs', bc: 'tuHao', mat: 'haoHung', chu: 'Rỉ mới còn bở nên lau là trôi. Dầu thì ở lại gác cửa, đứa mới khỏi vào.' },
      { ai: 'gs', bc: 'cuoiLon', mat: 'cuoiPha', chu: 'Còn nhóc lau vậy là nhân tài! Nhóc ơi, đống cốc sau lưng tôi cũng nhớ nhóc lắm.' }
    ],
    /* Cảnh 4: một buổi chiều không có gì. Không nhiệm vụ, không manh mối. */
    chieu: [
      { ai: 'ke', chu: 'Chiều hôm đó, chẳng có chuyện gì xảy ra cả.', lam: 'chieu' },
      { ai: 'lk', bc: 'vui', chu: 'Rảnh quá anh ha! Đánh cờ với em không?' }
    ],
    chieuBam: { // bấm quanh phòng, thích gì bấm nấy
      banhMi: [{ ai: 'lk', bc: 'an', chu: 'Phần này của thầy. Mà thầy không đếm đâu.' }],
      hopNhac: [{ ai: 'lk', bc: 'suyNghi', chu: 'Hộp này hỏng rồi, mà em cứ thấy quen quen.' }],
      cuaSo: [{ ai: 'lk', bc: 'binhThuong', chu: 'Em hay mơ thấy tiếng mưa. Mà mưa nó đi lên cơ.' }],
      hoiNho: [
        { ai: 'ban', chu: 'Hồi nhỏ em ở đâu vậy Liko?' },
        { ai: 'lk', bc: 'binhThuong', chu: 'Em không nhớ hồi nhỏ. Thầy bảo em từ trên trời rơi xuống.' },
        { ai: 'gs', bc: 'vui', mat: 'heHe', chu: 'Rơi trúng ổ bánh mì của tôi. Bẹp dí. Tôi vẫn ăn. Bánh mì ấy.' }
      ]
    },
    chieuMoi: [{ ai: 'lk', bc: 'vui', chu: 'Anh ơi, bàn cờ em bày xong rồi nè! Vô đi anh!' }],
    chieuToi: [
      { ai: 'ke', chu: 'Trời tối lúc nào không hay. Ván cờ mới được nửa.', lam: 'toi' },
      { ai: 'lk', bc: 'vui', chu: 'Để nguyên đó nha! Mai đánh tiếp. Em sắp thắng rồi.' },
      { ai: 'ke', chu: 'Liko ngáp một cái rõ to.', lam: 'nganNho' }
    ],
    manhMoi: [
      { id: 'the', ten: 'Tấm danh thiếp bằng sắt', chu: 'Bá tước Ferro bảo thầy trả lại. Mà trả lại cái gì?' },
      { id: 'dinh-ri', pu: true, ten: 'Đinh trần', chu: 'Gặp nước và oxy trong không khí thì sắt rỉ.' },
      { id: 'dinh-dau', pu: true, ten: 'Đinh áo dầu', chu: 'Che kín thì chặn được rỉ. Chỗ hở vẫn rỉ.' },
      { id: 'dinh-muoi', pu: true, phu: true, ten: 'Đinh nước muối', chu: 'Muối làm rỉ nhanh hơn. Danh thiếp của Ferro cũng mằn mặn, như từng ở gần biển.' }
    ],
    viec: {
      gs: { phong: 'gs', chu: 'Xem đồng hồ của thầy bị làm sao.', goiY: ['Bấm vào "Phòng thầy" ở thanh trên.'] },
      lab: { phong: 'lab', chu: 'Hỏi hai cái đinh: sắt rỉ vì đâu?',
        goiY: ['Cần so hai cái đinh: một cái để trần, một cái được che kín.', 'Cả hai cái đều phải gặp nước. Thứ che kín nằm trong tủ đồ bếp.', 'Đinh sắt + Nước, rồi Đinh sắt + Dầu ăn + Nước. Không cần lửa.'] },
      xuong: { phong: 'xuong', chu: 'Chế thứ trơn như dầu mà bay như khói.',
        goiY: ['Hai nguyên liệu, ghép nhanh, không cần lửa. Đọc kỹ câu thầy nói.', 'Một thứ là Dầu ăn.', 'Dầu ăn + Khói bong bóng ra Dầu Phủ Sương.'] },
      dung: { phong: 'gs', chu: 'Lau đồng hồ cho thầy.', goiY: ['Vào phòng thầy, kéo miếng giẻ lên đồng hồ. Trên điện thoại chỉ cần chạm vào đồng hồ.'] },
      chieu: { phong: 'gs', chu: 'Nghỉ một buổi chiều. Đánh cờ với Liko.', goiY: ['Bàn cờ của Liko nằm ở góc phòng thầy.'] }
    }
  },
  /* ================= PHẦN 1, Cảnh 5 và PHIM 1 ================= */
  {
    so: 1, cau: 2, ten: 'Người tới đòi', buoc: ['lab2', 'mua', 'phim1'], banhRang: 20,
    hoi: 'Bá tước Ferro muốn đòi lại thứ gì?',
    dap: 'Ông tới tìm Liko. Em chọn đi với ông một chút.',
    sau: 'Liko đi với ông ấy rồi. Ghế trống, còn ván cờ thì dang dở.',
    moDau: [
      { ai: 'ke', chu: 'Nửa đêm, ngoài cửa sổ có tiếng mưa. Mưa rơi... ngược lên trời.', lam: 'muaNguoc' },
      { ai: 'ke', chu: 'Nước chạm tới đâu, đồ sắt đỏ tới đó.' },
      { ai: 'lk', bc: 'soHai', chu: 'Thầy ơi! Dầu chỉ chặn chỗ mới thôi, chỗ đỏ rồi thì sao?' },
      { ai: 'gs', bc: 'vui', mat: 'heHe', chu: 'Rỉ nó lì, nhưng nó mê đồ chua. Giống tôi! Lục bếp đi, thấy gì chua chua thì đem ra.' },
      { ai: 'hoi' }
    ],
    lab: [
      { ai: 'lk', bc: 'vui', chu: 'Em cạo được nhúm bột rỉ nè! Em để trong tủ Kim loại rồi, thử với từng thứ trong bếp xem!' }
    ],
    thuSai: { // chất đi cùng bột rỉ mà chưa đúng → câu nhắc (js/tro-choi.js hỏi)
      nacl: 'Muối còn làm sắt rỉ nhanh hơn đó anh! Thử thứ khác đi.',
      giam: 'Giấm có chua thật mà bột rỉ còn nguyên. Cần một thứ chua kiểu khác.',
      dau: 'Dầu chỉ che thôi. Rỉ cũ vẫn trơ trơ bên dưới.',
      nuoc: 'Nước không thì chính là thứ làm ra rỉ mà anh.',
      khac: 'Bột rỉ vẫn đỏ au. Thử thứ gì có trong bếp xem, thứ thầy hay uống ấy.'
    },
    duBangChung: [
      { ai: 'lk', bc: 'ngacNhien', chu: 'Rỉ hóa đen rồi bong ra kìa! Mình rót nước gì vậy anh?' },
      { ai: 'gs', bc: 'tuHao', mat: 'tuMan', chu: 'Trong đó có axit photphoric. Nó đổi rỉ đỏ thành lớp đen, cọ là rời. Tôi uống hằng ngày nên tôi...' },
      { ai: 'gs', bc: 'choang', mat: 'nghien', chu: 'Khoan! Nước ngọt của tôi! ...Thôi được. Mỗi phòng một ngụm. Ngụm nhỏ. NHỎ!' }
    ],
    manhMoi: [
      { id: 'muaNguoc', ten: 'Cơn mưa rơi ngược', chu: 'Mưa bay từ dưới lên. Chạm vào đâu, đồ sắt đỏ tới đó.' },
      { id: 'cola-gi', pu: true, ten: 'Nước ngọt ăn gỉ', chu: 'Axit trong nước ngọt có ga đổi rỉ thành lớp đen dễ cọ.' },
      { id: 'doiLiko', ten: 'Một đoạn nhạc', chu: 'Liko sợ quá, bật ra ngân mấy nốt. Bá tước nghe xong thì khựng lại.' }
    ],
    viec: {
      lab2: { phong: 'lab', chu: 'Tìm thứ ăn được rỉ sét.',
        goiY: ['Bột gỉ sắt nằm trong tủ Kim loại. Thứ cần tìm nằm trong tủ Đồ bếp.', 'Không phải giấm, không phải muối. Nó có ga.', 'Bột gỉ sắt + Nước ngọt có ga. Không cần lửa.'] },
      mua: { phong: 'gs', chu: 'Cứu đồ sắt khỏi Mưa rỉ.', goiY: ['Chỗ đã đỏ: lau bằng bông nước ngọt trước. Chỗ còn sáng: phủ dầu. Không phải sắt thì để yên.'] },
      phim1: { phong: 'gs', chu: 'Có tiếng gì ngoài cửa phòng thầy.', goiY: [] }
    }
  },
  /* ================= PHẦN 2, Cảnh 6–9 và PHIM 2 ================= */
  {
    so: 2, cau: 3, ten: 'Vịnh Mưa Ngược', buoc: ['gs2', 'cheMua', 'cuaSo', 'vinh', 'muc', 'dua2', 'phim2'], banhRang: 20,
    hoi: 'Dầu ở ngay bên cạnh, sao ông không tự lau?',
    hoiTheo: { gs2: 'Ghế của Liko trống. Em đang ở đâu?', cheMua: 'Liko đang ở đâu với Bá tước?', cuaSo: 'Liko đang ở đâu với Bá tước?' },
    dap: 'Vì ông đợi người từng lau cho ông. Lá thư đã dặn ông từ đầu, mà ông đọc không được.',
    sau: 'Cổng Triều nứt rồi. Bá tước cần nhớ lại, trước khi cổng sập.',
    moDau: [
      { ai: 'ke', chu: 'Ghế của Liko trống. Bàn cờ còn nguyên.' },
      { ai: 'gs', bc: 'vui', mat: 'heHe', chu: 'Bánh mì sáng nay còn nguyên. Không ai ăn vụng, ăn mất ngon. Em qua đón nó đi.' },
      { ai: 'ban', chon: [
        { chu: 'Sao thầy không qua đón?', tiep: [{ ai: 'gs', bc: 'cuoiLon', mat: 'cuoiPha', chu: 'Tôi qua là ổng giơ tay, tôi giơ tay, hai người lớn đầu giơ qua giơ lại như tập thể dục. Em qua thì ổng mới chịu nói chuyện.' }] },
        { chu: 'Dạ, em đi liền!' }
      ] },
      { ai: 'gs', bc: 'vui', mat: 'tinhBo', chu: 'Đường qua đó đi bằng cửa sổ. Em pha lọ Thuốc Mưa Ngược, nhỏ một giọt lên kính là tới.' },
      { ai: 'gs', bc: 'vui', mat: 'camDong', chu: 'Cầm lon nước ngọt của tôi theo. Lon cuối đó. Tôi không khóc đâu. Đi đi, dễ mà.', lam: 'lonNuoc' },
      { ai: 'hoi' }
    ],
    cheMuaXong: [
      { ai: 'gs', bc: 'ngacNhien', mat: 'haoHung', chu: 'Giọt thuốc rơi lên trần nhà luôn! Khoan nhỏ thêm, trần nhà tôi mới sơn.' }
    ],
    /* Cảnh 7: chân cổng, chưa thấy ai. Bấm quanh, mỗi món một dòng */
    chanCong: { // x, y, r = chỗ bấm trên tranh phim/7-1.webp (1600 × 900), z = máy quay lại gần bao nhiêu, lia = lướt từ x này tới x kia
      anh: '7-1', vao: 'Biển phẳng như kính. Dưới chân Cổng Triều, có người cất đồ rất ngay ngắn.',
      mon: [
        { id: 'giay', ten: 'Dãy giày trẻ con', x: 640, y: 700, r: 118, z: 1.42, lia: [300, 1010], chu: 'Một dãy giày trẻ con, bảy đôi, xếp từ nhỏ tới lớn. Đôi nào cũng được lau sạch.' },
        { id: 'mu', ten: 'Cái mũ rơm', x: 204, y: 236, r: 128, z: 2, chu: 'Một cái mũ rơm. Bên trong viết: "Của bá tước".' },
        { id: 'da', ten: 'Tảng đá', x: 1494, y: 610, r: 96, z: 1.9, chu: 'Một tảng đá. Mặt trên mòn vừa một chỗ ngồi nhỏ.' },
        { id: 'dau', ten: 'Chai dầu', x: 1210, y: 630, r: 108, z: 1.55, chu: 'Một chai dầu còn đầy. Bụi phủ kín nắp. Ngay cạnh nó, sắt rỉ đỏ.' }
      ],
      ra: 'Dầu ở ngay đây. Sao ông không lau?'
    },
    /* Cảnh 8: ba người ngồi */
    baNguoi: [
      { ai: 'lk', bc: 'vui', chu: 'Anh! Chú này kể chuyện dở lắm! Lại đây nghe!', lam: 'muaNguoc' },
      { ai: 'ke', chu: 'Liko ngồi trên tảng đá, chân đung đưa. Chẳng có sợi dây nào cả.' },
      { ai: 'fe', bc: 'trangTrong', chu: 'Ta là Bá tước Ferro, Người Gác Cổng Triều, Chủ nhân Tảng Đá Bên Trái.' },
      { ai: 'lk', bc: 'suyNghi', chu: 'Ai phong bá tước cho chú vậy?' },
      { ai: 'fe', bc: 'choDoi', chu: '...Ta không nhớ. Ta chỉ nhớ người đó cười rất to.' },
      { ai: 'fe', bc: 'trangTrong', chu: 'Có một con cua tới xin làm lính gác. Ta duyệt binh. Ta hô: tiến lên! Nó đi ngang.' },
      { ai: 'fe', bc: 'nghiNgo', chu: 'Ta phạt nó tội cãi lệnh. Hôm sau nó dẫn cả họ tới xin lỗi. Cả họ đi ngang.' },
      { ai: 'lk', bc: 'cuoiLon', chu: 'Dở quá trời dở! Kể nữa đi chú!' },
      { ai: 'ke', chu: 'Liko cười chảy nước mắt. Một giọt rơi trúng tay ông. Chỗ đó hết rỉ.', lam: 'giotAm' },
      { ai: 'fe', bc: 'ngoNgang', nghi: 1200, chu: '...Giọt này ấm.', lam: 'nhin' },
      { ai: 'ke', chu: 'Ông cử động. Khuỷu tay trái của ông kêu "két".', lam: 'ket' },
      { ai: 'ke', nghi: 900, chu: 'Liko nhìn khuỷu tay ông một lúc, không nói gì.' },
      { ai: 'ke', chu: 'Phía xa, có người áo xám đứng trên mặt nước. Liko không thấy hắn.', lam: 'xamToi' },
      { ai: 'xam', chu: 'Đem nó đi xa hơn nữa. Đừng để ai tìm ra.' },
      { ai: 'fe', bc: 'gian', chu: 'Đây là cổng của ta. Ta không trốn.' },
      { ai: 'xam', chu: 'Ngươi sẽ tiếc.' },
      { ai: 'ke', chu: 'Hắn biến mất. Mặt nước không một gợn.', lam: 'xamDi' }
    ],
    /* Cảnh 9: tờ giấy trắng */
    toGiay: [
      { ai: 'ke', chu: 'Trời tối. Liko ngủ, tựa vào chân sắt. Bá tước đứng yên tuyệt đối để em khỏi thức.', lam: 'demVinh' },
      { ai: 'fe', bc: 'buon', nghi: 900, chu: 'Ta biết nó nhờ bài hát. Nhưng ta quên mặt nó rồi.', tham: 1 },
      { ai: 'fe', bc: 'buon', nghi: 700, chu: 'Ngươi nhìn giùm ta. Nó có giống... nó không?', tham: 1 },
      { ai: 'fe', bc: 'choDoi', chu: 'Đêm đi, nó nhét vào tay ta tờ giấy này. Giấy trắng. Ta giữ mãi mà không hiểu vì sao nó cho ta một tờ giấy trắng.', tham: 1 },
      { ai: 'ke', chu: 'Bạn cầm tờ giấy. Nó thơm mùi chanh.', lam: 'toGiay' }
    ],
    cheXong: [
      { ai: 'gs', bc: 'vui', mat: 'cuoiDeu', chu: 'Mực chanh hả! Hồi đi học tôi viết nguyên bài kiểm tra bằng mực này. Được không điểm. Quên dặn cô giáo hơ lửa.' },
      { ai: 'ke', chu: 'Khô thì mực chanh biến mất. Hơ ấm thì nó hiện ra. Tờ giấy của Bá tước không trắng.' },
      { ai: 'gs', bc: 'binhThuong', mat: 'heHe', chu: 'À, bên đó nhóc có hát không? Hát đoạn nào? Hát dở thì cho tôi xin lỗi ông ấy giùm.' }
    ],
    daCoMuc: [ // đã từng chế mực nước chanh trước khi tới đây
      { ai: 'ke', chu: 'Mùi chanh... giống lọ mực tàng hình bạn từng pha! Khô thì biến mất, hơ ấm thì hiện ra.' },
      { ai: 'gs', bc: 'vui', mat: 'cuoiDeu', chu: 'Mực chanh hả! Hồi đi học tôi viết nguyên bài kiểm tra bằng mực này. Được không điểm. Quên dặn cô giáo hơ lửa.' },
      { ai: 'gs', bc: 'binhThuong', mat: 'heHe', chu: 'À, bên đó nhóc có hát không? Hát đoạn nào? Hát dở thì cho tôi xin lỗi ông ấy giùm.' }
    ],
    manhMoi: [
      { id: 'bayGiay', ten: 'Bảy đôi giày', chu: 'Bảy đôi giày trẻ con, xếp từ nhỏ tới lớn, đôi nào cũng sạch.' },
      { id: 'chaiDau', ten: 'Chai dầu phủ bụi', chu: 'Dầu còn đầy, ở ngay chân ông. Ông không đụng tới.' },
      { id: 'aoXam', ten: 'Người áo xám', chu: 'Hắn đứng trên mặt nước, bảo Bá tước đem Liko đi thật xa.' },
      { id: 'thu', ten: 'Lá thư nước chanh', chu: '"Chú ơi, con đi một chút. Chú tự lau nha. Đừng chờ con rồi mới lau. Để rỉ là đau đó. Liko."' }
    ],
    viec: {
      gs2: { phong: 'gs', chu: 'Ghế của Liko trống. Sang hỏi thầy.', goiY: [] },
      cheMua: { phong: 'xuong', chu: 'Chế thuốc mở đường tới Vịnh Mưa Ngược.',
        goiY: ['Ghép nhanh, hai nguyên liệu, không cần lửa.', 'Một thứ rơi từ trên trời xuống, một thứ là nước.', 'Nước + Bụi sao băng ra Thuốc Mưa Ngược.'] },
      cuaSo: { phong: 'gs', chu: 'Nhỏ Thuốc Mưa Ngược lên cửa sổ phòng thầy.', goiY: ['Vào phòng thầy, kéo lọ thuốc lên cửa sổ. Trên điện thoại chỉ cần chạm vào lọ thuốc.'] },
      vinh: { phong: 'gs', chu: 'Quay lại Vịnh Mưa Ngược.', goiY: ['Vào phòng thầy, kéo lọ thuốc lên cửa sổ.'] },
      muc: { phong: 'xuong', chu: 'Tờ giấy trắng thơm mùi chanh. Pha thử mực chanh xem.',
        goiY: ['Tờ giấy thơm mùi gì, mực làm từ thứ đó.', 'Ghép nhanh, hai nguyên liệu, không cần lửa. Pha loãng cho dễ viết.', 'Chanh + Nước ra Mực tàng hình nước chanh.'] },
      dua2: { phong: 'gs', chu: 'Đem tờ giấy tới bên ngọn đèn ở Cổng Triều.', goiY: ['Vào phòng thầy, kéo tờ giấy lên cửa sổ. Trên điện thoại chỉ cần chạm vào tờ giấy.'] },
      phim2: { phong: 'gs', chu: 'Bá tước đang đợi bạn đọc lá thư.', goiY: [] }
    }
  },
  /* ================= PHẦN 3, Cảnh 10–13 và PHIM 3, 4, 5 ================= */
  {
    so: 3, cau: 4, ten: 'Miếng giẻ', buoc: ['gs3', 'bien', 'lab3', 'kim', 'che3', 'dua', 'phim3', 'phim4', 'phim5', 've'], banhRang: 20, qua: 'g-rangtho',
    hoi: 'Làm sao để ông nhớ lại mặt em?',
    dap: 'Bài hát đưa ông về bảy năm trước. Còn tay Liko thì chưa quên bao giờ.',
    sau: 'Liko ở lại học cờ, tối về lau cho chú. Bấm vào tấm danh thiếp trên bàn thầy để ghé Cổng Triều.',
    loiTrang: ['Muốn gọi lại điều đã quên, cần ba thứ:', 'tiếng của nó,', 'nước mắt của người được chờ,', 'và thời gian chạy ngược.'],
    moDau: [
      { ai: 'ke', chu: 'Bản lề Cổng Triều lại nứt thêm. Bá tước nhờ bạn về tìm cách.' },
      { ai: 'gs', bc: 'vui', mat: 'gaiDau', chu: 'Quên mặt người ta thì có thuốc! Trang này nè. Tôi lấy nó kê chân bàn ba năm nay.', lam: 'roi' },
      { ai: 'trang' },
      { ai: 'gs', bc: 'suyNghi', mat: 'nghiNgo', chu: 'Nước mắt thì em hứng được rồi. Còn tiếng của nó... Cái hộp nhạc kia nín ba năm rồi đó. Hỏi nó thử coi.' },
      { ai: 'gs', bc: 'vui', mat: 'heHe', chu: 'Mà lau cái biển tên cho nó trước đã. Trong cốc tôi còn đúng một giọt nước ngọt. Tôi đếm rồi.' },
      { ai: 'hoi' }
    ],
    lauXong: [
      { ai: 'ke', nghi: 900, chu: 'Một chữ L. Phần sau trầy mất rồi.' },
      { ai: 'ke', chu: 'Cạch. Nắp hộp tự bật lên.', lam: 'hopMo' },
      { ai: 'ke', chu: 'Hộp nhạc hát được nửa bài thì nín.', lam: 'nhac1' },
      { ai: 'gs', bc: 'ngacNhien', mat: 'gaiDau', chu: 'Ơ, nó hát! Tôi năn nỉ nó ba năm nó không hát. Em lau có một cái. Tự ái ghê.' },
      { ai: 'ke', chu: 'Bạn cất nửa bài hát vào lọ.', lam: 'giaiDieu' },
      { ai: 'gs', bc: 'vui', mat: 'heHe', chu: 'Còn bản lề sắt mà ngâm nước biển suốt. Che kiểu gì cũng có ngày hở, y như áo mưa của tôi. Vậy mình kiếm đứa nào chịu mòn thay nó.' }
    ],
    lab: [
      { ai: 'ke', chu: 'Đinh sắt, nước, thêm một dải kim loại quấn quanh. Thứ nào chịu mòn thay?' }
    ],
    thuSai: { // thử với cái đinh mà chưa đúng
      nuoc: 'Chưa có nước thì đinh đâu có rỉ mà so. Cho nó tắm cái đã!',
      zn: 'Kẽm hạt không quấn quanh đinh được nên đinh vẫn rỉ. Lá kẽm quấn chặt thì mới giữ được sắt. Tìm thứ dạng dải coi.',
      khac: 'Đinh vẫn rỉ. Phải có dải kim loại sáng bóng quấn quanh nó kìa!'
    },
    duBangChung: [
      { ai: 'gs', bc: 'tuHao', mat: 'tuMan', chu: 'Magie nhường electron dễ hơn sắt, nên nó mòn trước. Người ta gọi là bảo vệ hy sinh. Kiểu tôi nhường nhóc miếng bánh cuối. Một lần. Năm ngoái.' },
      { ai: 'gs', bc: 'vui', mat: 'heHe', chu: 'Mòn hết thì nhớ thay miếng khác nha. Đừng để như bóng đèn nhà vệ sinh của tôi.' }
    ],
    kim: [
      { ai: 'ban', chu: 'Thầy ơi, em cần thời gian chạy ngược.' },
      { ai: 'gs', bc: 'vui', mat: 'huytSao', chu: 'Kim chạy ngược hả? Đây.', lam: 'beKim' },
      { ai: 'gs', bc: 'cuoiLon', mat: 'tinhBo', chu: 'Lắp lại được mà. Với lại tôi có coi giờ bao giờ đâu.' }
    ],
    kimCo: [
      { ai: 'gs', bc: 'vui', mat: 'nhayMat', chu: 'Thời gian chạy ngược thì em có cây kim của tôi rồi đó. Đủ ba món, vô bếp thôi!' }
    ],
    // chế gần đúng: Ferro nhớ sai, mỗi lần sai cho thêm một gợi ý. Khóa = món đang thay cho món đúng
    ganDung: {
      mo: { ai: 'ke', chu: 'Lọ thuốc này gần đúng thôi. Bạn đem tới Cổng Triều, và Ferro uống thử một ngụm.', lam: 'muaNguoc' },
      'x-rong': [
        { ai: 'fe', bc: 'vui', chu: 'Ta nhớ rồi! Một con rồng con hay ngồi trên vai ta...' },
        { ai: 'fe', bc: 'nghiNgo', chu: '...Không. Rồng không biết hát.' },
        { ai: 'ke', chu: 'Nhầm nước mắt rồi. Trang sách ghi là của người được chờ.' }
      ],
      'x-sao': [
        { ai: 'fe', bc: 'vui', chu: 'Ta nhớ rồi! Hôm qua ta đứng đây.' },
        { ai: 'fe', bc: 'choDoi', chu: 'Hôm kia cũng thế. Hôm kìa nữa.' },
        { ai: 'ke', chu: 'Ông chỉ nhớ được mấy hôm nay thôi. Phải có thứ làm thời gian chạy ngược.' }
      ]
    },
    cheXong: [
      { ai: 'gs', bc: 'ngacNhien', mat: 'haoHung', chu: 'Áp tai vào nghe được tiếng sóng luôn! Đem qua cho ông ấy đi. Tiện thể dắt nhóc về, bàn cờ bám bụi rồi.' }
    ],
    uong: [
      { ai: 'ke', chu: 'Bá tước mở nút lọ. Bài hát bay ra trước, thuốc theo sau.', lam: 'nhac1' },
      { ai: 'fe', bc: 'choDoi', nghi: 900, chu: 'Bài này... Ta giữ nó lâu lắm rồi.', lam: 'nhin' }
    ],
    /* Cảnh 13: mai đánh tiếp */
    ve: [
      { ai: 'ke', chu: 'Cửa phòng thầy lại mở. Liko kéo tay Bá tước vào. Ông cúi thật thấp mới lọt.', lam: 'cuaMo' },
      { ai: 'fe', bc: 'trangTrong', chu: 'Ta tới để xin lỗi vì cái cửa. Và cái đồng hồ.' },
      { ai: 'gs', bc: 'vui', mat: 'heHe', chu: 'Cửa đó tôi ghét lâu rồi. Nó kẹp áo tôi hoài.' },
      { ai: 'fe', bc: 'buon', chu: 'Có kẻ từng hứa đem nó về cho ta. Ta không nhớ mặt hắn. Nhưng ngươi thì đã nuôi nó. Cảm ơn ngươi.' },
      { ai: 'gs', bc: 'cuoiLon', mat: 'cuoiPha', nghi: 700, chu: 'Khoan cảm ơn. Ông chưa thấy nó ăn đâu. Tháng đầu tôi tưởng nhà có chuột.' },
      { ai: 'fe', bc: 'trangTrong', chu: 'Liko. Con muốn ở đâu?' },
      { ai: 'lk', bc: 'suyNghi', chu: 'Ban ngày con học cờ. Tối con về lau cho chú. Được cả hai không?' },
      { ai: 'fe', bc: 'vui', nghi: 900, chu: 'Được. Ta chờ được. Lần này ta biết giờ con về.' },
      { ai: 'lk', bc: 'vui', chu: 'Anh! Ván cờ còn nguyên kìa! Tới lượt em!' }
    ],
    thangCo: [
      { ai: 'lk', bc: 'tuHao', chu: 'Thấy chưa! Em nói em sắp thắng mà!' },
      { ai: 'gs', bc: 'tuHao', mat: 'tuMan', chu: 'Tôi dạy đấy.' }
    ],
    qua3: [
      { ai: 'fe', bc: 'vui', chu: 'Ta thôi đếm rồi. Cầm đi.' },
      { ai: 'ke', chu: 'Ông đặt vào tay bạn chiếc đồng hồ sắt ông đeo suốt mấy năm đứng chờ.', lam: 'dongHoSat' },
      { ai: 'gs', bc: 'vui', mat: 'cuoiDeu', chu: 'Còn tôi xin giọt mưa cuối cùng còn rơi ngược. Bỏ vô lọ, để lên kệ. Để cho đẹp.', lam: 'loMua' }
    ],
    manhMoi: [
      { id: 'trangChay', ten: 'Trang sách kê chân bàn', chu: 'Ba thứ: tiếng của điều đã quên, nước mắt của người được chờ, thời gian chạy ngược.' },
      { id: 'chuL', ten: 'Chữ L', chu: 'Tên trên hộp nhạc bắt đầu bằng chữ L. Phần sau trầy mất.' },
      { id: 'baiHat', ten: 'Nửa bài hát', chu: 'Hộp nhạc chỉ còn nhớ nửa đầu.' },
      { id: 'dinh-magie', pu: true, ten: 'Magie mòn thay', chu: 'Có kim loại chịu mòn thay để sắt khỏi rỉ.' },
      { id: 'dinh-dong', pu: true, phu: true, ten: 'Đinh quấn đồng', chu: 'Quấn nhầm bạn thì sắt lại rỉ nhiều hơn.' },
      { id: 'nguoiVoi', ten: 'Một người đi rất vội', chu: 'Đêm cổng sập, có người bế Liko đi. Bá tước không nhớ mặt.' }
    ],
    viec: {
      gs3: { phong: 'gs', chu: 'Về hỏi thầy cách giúp Bá tước nhớ lại.', goiY: [] },
      bien: { phong: 'gs', chu: 'Lau biển tên trên hộp nhạc.', goiY: ['Vào phòng thầy, kéo miếng giẻ lên hộp nhạc. Trên điện thoại chỉ cần chạm vào hộp nhạc.'] },
      lab3: { phong: 'lab', chu: 'Tìm kim loại chịu mòn thay cho sắt.',
        goiY: ['Cần ba thứ: cái đinh, nước, và một dải kim loại quấn quanh đinh.', 'Dải kim loại đó nằm trong tủ Kim loại, màu sáng bóng.', 'Đinh sắt + Dải magie + Nước. Không cần lửa.'] },
      kim: { phong: 'gs', chu: 'Hỏi thầy về thời gian chạy ngược.', goiY: ['Vào phòng thầy là được.'] },
      che3: { phong: 'xuong', chu: 'Chế thứ thuốc trên trang sách kê chân bàn.',
        goiY: ['Nấu bằng nồi, ba nguyên liệu, không cần lửa. Đọc lại trang sách trong manh mối.', 'Tiếng của điều đã quên là Giai điệu đóng lọ. Thời gian chạy ngược là Kim đồng hồ chạy ngược.', 'Thêm Nước mắt cười của Liko. Khuấy 3 vòng rồi múc ra chai.'] },
      dua: { phong: 'gs', chu: 'Đem Thuốc Hồi Âm tới Cổng Triều.', goiY: ['Vào phòng thầy, kéo lọ thuốc lên cửa sổ. Trên điện thoại chỉ cần chạm vào lọ thuốc.'] },
      phim3: { phong: 'gs', chu: 'Bá tước đang nhớ lại.', goiY: [] },
      phim4: { phong: 'gs', chu: 'Liko và Bá tước đang ở Cổng Triều.', goiY: [] },
      phim5: { phong: 'gs', chu: 'Cổng Triều sắp sập.', goiY: [] },
      ve: { phong: 'gs', chu: 'Có tiếng gõ cửa phòng thầy.', goiY: [] }
    }
  }],
  // trang cuối trong Sổ câu hỏi khi xong chương 1: câu hỏi mở sang chương sau
  cauSau: { so: 3, cau: 5, ten: 'Miếng giẻ', hoi: 'Người đi rất vội đêm đó là ai?', dap: 'Chưa ai biết. Chuyện còn tiếp ở chương 2.', manhMoi: [], viec: {} },
  // sau chương 1: bấm danh thiếp trên bàn thầy để ghé Cổng Triều
  tham: [
    [{ ai: 'fe', bc: 'vui', chu: 'Hôm nay biển lặng. Con cua đã biết đi thẳng. Được ba bước.' }, { ai: 'lk', bc: 'cuoiLon', chu: 'Ba bước là giỏi lắm rồi!' }],
    [{ ai: 'fe', bc: 'trangTrong', chu: 'Ta vẫn gác cổng. Nhưng giờ ta gác cho vui.' }, { ai: 'lk', bc: 'vui', chu: 'Chú hát lại bài đó đi! Con ngân nửa sau cho.', lam: 'nhac1' }],
    [{ ai: 'lk', bc: 'suyNghi', chu: 'Chú ơi, sao lần nào con về học cờ chú cũng nhìn theo lâu vậy?' }, { ai: 'fe', bc: 'vui', chu: 'Để nhớ mặt. Ta từng quên một lần rồi.' }],
    [{ ai: 'fe', bc: 'tuHao', chu: 'Vạch thứ chín. Nó đòi đo mỗi tuần. Nó ăn gian, nó nhón chân.' }, { ai: 'lk', bc: 'cuoiLon', chu: 'Có một chút xíu à chú!' }]
  ],
  choCo: ['Chưa tới lượt bạn. Đang đợi Liko.', 'Quân cờ vẫn nằm đúng chỗ em để.'],
  kyVat: { // kỷ vật nằm trong túi đồ: để ngắm, không phải thuốc nên không uống, không đưa ai được. thay, liko: hai người nói gì khi thấy
    lonNuoc: { ten: 'Lon nước ngọt của thầy', chu: 'Lon cuối cùng. Thầy không khóc đâu.', mau: '#c8402a',
      hinh: '<svg viewBox="0 0 40 52" aria-hidden="true"><path d="M8 9L11 4H29L32 9V44L29 49H11L8 44Z" fill="#c23a26" stroke="#2a1208" stroke-width="2.4" stroke-linejoin="round"/><path d="M8 9H32M8 44H32" stroke="#e9d9c4" stroke-width="2.4"/><path d="M9 32Q18 20 31 24V34Q20 28 9 40Z" fill="#f6ead2"/><ellipse cx="20" cy="5.5" rx="6" ry="1.6" fill="#d9dde0"/></svg>',
      thay: ['Cất đi, cất đi! Nhìn là tôi khát. Tôi đang cai mà. Cai từ lúc nãy.', 'buon'], liko: ['Lon của thầy đó anh. Thầy nhìn nó ba lần rồi.', 'cuoiLon'] },
    dongHoSat: { ten: 'Đồng hồ sắt của Bá tước', chu: '"Ta thôi đếm rồi. Cầm đi."', mau: '#7d848c',
      hinh: '<svg viewBox="0 0 48 52" aria-hidden="true"><path d="M20 8V4H28V8" fill="none" stroke="#2a2e33" stroke-width="3"/><circle cx="24" cy="29" r="20" fill="#7d848c" stroke="#1a1c20" stroke-width="2.4"/><circle cx="24" cy="29" r="14.5" fill="#f1e8d2" stroke="#474d55" stroke-width="2"/><path d="M24 29V19M24 29L31 32" stroke="#1a1c20" stroke-width="2.4" stroke-linecap="round"/><path d="M6 38q3 6 9 9M40 14q3 4 3.5 9" stroke="#a8461c" stroke-width="3" stroke-linecap="round" fill="none"/></svg>',
      thay: ['Chạy sai mười phút. Hợp với tôi ghê. Nhưng của em mà, giữ đi.', 'cuoiLon'], liko: ['Chú đeo cái đó lâu lắm rồi. Giờ chú không cần nữa.', 'vui'] }
  },
  co: { // Liko nói trong ván cờ (js/co-that.js); sau = nói ngay sau nước thứ mấy của người chơi, đếm từ 0
    nhuong: ['tuHao', 'Em nhường anh đi trước. Người giỏi phải biết nhường.'],
    sau: { 2: ['nghiNgo', 'Ngựa em nhảy vô giữa luôn. Thầy bảo phải can đảm.'], 3: ['ngai', '...Khoan, anh đi lại nước đó được không?'], 4: ['vui', 'Anh ham ăn y chang thầy!'], 5: ['tuHao', 'Chiếu! Khỏi suy nghĩ lâu, em chờ được.'] },
    nham: [['cuoiLon', 'Quân đó đang ngủ mà anh!'], ['vui', 'Quân đang sáng á anh. Nó vẫy tay nãy giờ.'], ['suyNghi', 'Ô sáng á anh. Ô đó tối thui à.']],
    toiLuot: ['tuHao', 'Tới lượt em nè. Anh ngồi xuống đi!'], chieuHet: ['cuoiLon', 'Chiếu hết!']
  },
  moiLai: 'Chương 1 đã được làm lại từ đầu, có thêm năm đoạn phim. Mở Sổ tay → Sổ câu hỏi để chơi lại nhé!',
  giaGoiY: [10, 15, 20],
  noiCho: { // câu thầy nói khi người chơi ghé phòng giữa chừng
    lab: ['Tôi canh đồng hồ cho. Nó mà chạy là tôi la lên liền.', 'vui'],
    xuong: ['Đồng hồ vẫn đứng. Nay tôi trễ họp mà có bằng chứng đàng hoàng.', 'cuoiLon'],
    dung: ['Giẻ đây, dầu đây, đồng hồ đây. Còn tôi đứng đây cổ vũ.', 'vui'],
    lab2: ['Mưa kiểu gì mà ướt trần nhà trước. Em lục bếp đi, tôi che bánh mì.', 'ngacNhien'],
    cheMua: ['Bánh mì hôm nay còn nguyên. Nó hỏi thăm nhóc đó. Tôi không hỏi. Nó hỏi.', 'vui'],
    cuaSo: ['Nhỏ một giọt lên kính thôi. Hai giọt là lạc qua nhà bà bán nước.', 'vui'],
    vinh: ['Về lấy đồ hả? Nhỏ thêm một giọt nữa là qua lại được liền.', 'vui'],
    muc: ['Giấy trắng mà thơm mùi chanh? Sang Xưởng pha thử mực chanh coi. Tôi chỉ ngửi thôi, chưa ăn.', 'nghiNgo'],
    dua2: ['Có mực chanh rồi thì đem giấy qua cho ông ấy coi. Nhớ hơ ấm thôi, đừng hơ cháy như tôi.', 'vui'],
    bien: ['Lau nhẹ thôi, hộp nhạc đó nhột lắm.', 'cuoiLon'],
    lab3: ['Ra hỏi cái đinh đi. Nó quen em rồi, nó khai hết.', 'vui'],
    che3: ['Khuấy đều tay nha. Kim đồng hồ của tôi trong đó, nhớ vớt trả... mà thôi, khỏi.', 'vui'],
    dua: ['Đem qua cho ông ấy đi. Tiện thể dắt nhóc về, bàn cờ bám bụi rồi.', 'vui'],
    hopMo: ['Hay ha! Tôi huýt sáo theo được luôn. Sai có bảy nốt.', 'cuoiLon'],
    dongHo: ['Đừng gõ vào kính! Rỉ rơi vô bánh mì của tôi bây giờ.', 'ngacNhien'],
    banhMi: ['Ổ này tôi để dành cho dịp đặc biệt. Là chiều nay.', 'tuHao'],
    loMua: ['Giọt mưa đó rơi hoài không tới. Tôi ngắm riết quên ăn. Quên có một bữa.', 'vui']
  }
};
