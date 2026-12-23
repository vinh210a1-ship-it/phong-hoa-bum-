/* PHÒNG HÓA BÙM! — DỮ LIỆU CỐT TRUYỆN, CHƯƠNG 1 "BÁ TƯỚC RỈ SÉT" (nạp ngay sau du-lieu-8.js, trước ngau-bien-loi.js)
   Kịch bản vinh duyệt 22/12/2026. Mỗi phản diện một chương. File này có trọn chương 1: PHẦN 1 "Đồng hồ đứng lúc sáng sớm",
   PHẦN 2 "Cái tên dưới lớp rỉ" (tìm tên trên hộp nhạc, rồi đọc mảnh giấy trắng và gặp Bá tước)
   và PHẦN 3 "Mưa đổi chiều" (chế Thuốc Hồi Âm cho Bá tước nhớ lại, rồi người chơi chọn cái kết A hoặc B).
   - 3 phản ứng rỉ sét có nguồn (đinh trần, đinh nước muối, đinh phủ dầu), vào vùng bản đồ Oxi hóa – khử.
   - 1 phản ứng nước ngọt có ga tẩy gỉ (phần 2), 1 nguyên liệu chỉ có qua truyện: Giai điệu đóng lọ.
   - 2 phản ứng kim loại quấn quanh đinh (phần 3): magie mòn thay sắt, đồng làm sắt rỉ nhiều hơn.
   - 1 thuốc hư cấu bậc 2: Dầu Phủ Sương (ghép nhanh Dầu ăn + Khói bong bóng). 1 thuốc hư cấu bậc 4: Thuốc Hồi Âm (nồi, 3 nguyên liệu).
   - ARC1: lời thoại, câu hỏi, manh mối, gợi ý. Luật chạy truyện nằm ở js/truyen.js.
   Hóa học phải giữ đúng: dầu CHẶN rỉ mới, KHÔNG tẩy rỉ cũ (tẩy rỉ là việc của nước ngọt có ga ở phần 2). */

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
  hoiAm: { ten: 'Thuốc Hồi Âm', mau: '#f0c878', bh: null, hiem: 4, bc: 'buon', nhan: 'khongThat',
    noi: ['Không cần đâu em. Có những chuyện tôi nhớ rõ quá rồi.', 'Tôi nghe thấy tiếng sóng. Và tiếng tôi chạy.'] }
});
CONG_THUC.push({ thuoc: 'dauPhuSuong', can: ['n-dau', 'x-khoi'], lua: false }, { thuoc: 'hoiAm', can: ['r-kim', 'r-nuocmatliko', 'r-giaidieu'], lua: false });
CAU_DO.dauPhuSuong = 'Thứ vàng óng trong chảo rán, cưỡi lên làn hơi tròn vo: phủ kín cả khe kim đồng hồ.';
CAU_DO.hoiAm = 'Một bài hát cất trong lọ, một giọt lệ rơi lúc đang cười, một cây kim quay lùi: nghe lại điều đã quên.';
LIKO_THUOC.hoiAm = 'Em nghe tiếng sóng... với tiếng ai chạy nhanh ơi là nhanh. Ủa, hết rồi.';
LIKO_THUOC.dauPhuSuong = 'Tay em trơn tuột! Em cầm quân mã mà nó tự nhảy đi mất!';

DO_VAT_PHONG.hopNhac = { ten: 'Hộp nhạc', noi: 'Hộp nhạc cũ thôi. Hỏng từ lâu rồi. Đừng mở, nó... kẹt.', bc: 'ngai' };

/* ai: 'gs' thầy · 'lk' Liko · 'ke' lời kể · 'the' tấm danh thiếp · 'hoi' câu hỏi hiện ra
   'fe' Bá tước Ferro · 'giay' mảnh giấy nước chanh
   'trang' trang sách cháy dở
   khi: chỉ nói khi đúng điều kiện (bảng KHI trong js/truyen.js)
   lam: việc đi kèm (js/truyen.js hiểu: tichTac, dung, tinh, hopMo, nhac1, nhac2, muaNguoc, nhin, yenMua, doiMua, dem) */
const ARC1 = {
  so: 1, // mỗi phản diện một chương; chuong[] bên dưới là các PHẦN của chương này
  ten: 'Bá tước Rỉ Sét',
  canPU: 5, // số phản ứng phải tìm được trước khi truyện bắt đầu
  goiVao: 'Từ phòng thầy vọng ra tiếng kêu: "Ơ kìa! Đồng hồ của tôi!"',
  the: { ten: 'Bá tước Ferro', tuoc: 'Người Gác Cổng Triều', chu: 'Xin lỗi vì cái đồng hồ. Ta ghét tiếng tích tắc.' },
  chuong: [{
    so: 1, cau: 1, ten: 'Đồng hồ đứng lúc sáng sớm', banhRang: 20,
    buoc: ['cho', 'gs', 'lab', 'xuong', 'dung'],
    hoi: 'Vì sao kẻ lạ phá đồng hồ mà chừa hộp nhạc?',
    moDau: [
      { ai: 'ke', chu: 'Tích... tắc... tích...', lam: 'tichTac' },
      { ai: 'ke', chu: 'Đồng hồ của thầy ngừng hẳn. Trên mặt kính, rỉ sét mọc ra như rêu.', lam: 'dung' },
      { ai: 'the' },
      { ai: 'gs', bc: 'ngacNhien', chu: 'Ai vào phòng tôi lúc nửa đêm? Lại còn xin lỗi lịch sự thế này?' },
      { ai: 'lk', bc: 'suyNghi', chu: 'Đồng hồ vàng mà cũng rỉ hả thầy?' },
      { ai: 'gs', bc: 'ngai', chu: 'Vàng là... màu sơn thôi. Ruột nó bằng sắt.' },
      { ai: 'lk', bc: 'nghiNgo', chu: 'Thầy ơi, cái hộp nhạc bên cạnh còn bóng loáng kìa. Như có ai lau.' },
      { ai: 'gs', bc: 'ngai', chu: 'Hộp nhạc đó hỏng từ lâu rồi. Không có gì đâu. Em ra lab xem đồ sắt có bị gì không.' },
      { ai: 'hoi' }
    ],
    lab: [
      { ai: 'lk', bc: 'ngacNhien', chu: 'Anh nhìn này! Đinh sắt với bùi nhùi thép trong tủ cũng lấm tấm đỏ rồi.' },
      { ai: 'lk', bc: 'suyNghi', chu: 'Sắt rỉ vì nước hay vì không khí ạ?' },
      { ai: 'gs', bc: 'nghiNgo', chu: 'Hỏi cái đinh ấy. Một cái để trần thả vào nước. Một cái mặc áo dầu rồi mới thả.' }
    ],
    duBangChung: [
      { ai: 'lk', bc: 'ngacNhien', chu: 'Đinh trần đỏ hoe! Đinh mặc áo dầu thì sáng nguyên, chỉ đỏ đúng chỗ áo rách.' },
      { ai: 'gs', bc: 'tuHao', chu: 'Vậy là sắt cần cả nước lẫn oxy mới rỉ. Che kín thì chặn được.' },
      { ai: 'lk', bc: 'suyNghi', chu: 'Nhưng đổ dầu lên đồng hồ thì nó chảy tuột xuống đất mất.' },
      { ai: 'gs', bc: 'nghiNgo', chu: 'Phải là thứ kín như dầu mà len được vào từng khe như khói. Sang Xưởng xem sao.' }
    ],
    cheXong: [
      { ai: 'lk', bc: 'vui', chu: 'Nó bay như sương, mà sờ vào thì trơn tuột!' },
      { ai: 'gs', bc: 'ngai', chu: 'Mang về phòng tôi đi. Nhẹ tay thôi. Cái đồng hồ đó... tôi quý lắm.' }
    ],
    cuoi: [
      { ai: 'gs', bc: 'tuHao', chu: 'Thấy chưa! Phòng tôi lại chạy như đồng hồ Thụy Sĩ. Ờ, đúng là đồng hồ thật.' },
      { ai: 'lk', bc: 'suyNghi', chu: 'Vết rỉ cũ vẫn còn kìa thầy.' },
      { ai: 'gs', bc: 'binhThuong', chu: 'Dầu chỉ chặn rỉ mới thôi. Chỗ đã rỉ thì phải tìm cách khác.' },
      { ai: 'ke', chu: 'Tinh.', lam: 'tinh' },
      { ai: 'lk', bc: 'ngacNhien', chu: 'Hộp nhạc... nó vừa hát à?' },
      { ai: 'gs', bc: 'ngai', chu: 'Gió thôi.' },
      { ai: 'ke', chu: 'Cửa sổ vẫn đóng kín.' }
    ],
    // manh mối gom vào Sổ câu hỏi; pu = có khi làm phản ứng này, phu = không bắt buộc
    manhMoi: [
      { id: 'the', ten: 'Tấm danh thiếp bằng sắt', chu: 'Bá tước Ferro ghét tiếng tích tắc. Người ta ghét đếm giờ khi nào nhỉ?' },
      { id: 'dinh-ri', pu: true, ten: 'Đinh trần', chu: 'Gặp nước và oxy trong không khí thì sắt rỉ.' },
      { id: 'dinh-dau', pu: true, ten: 'Đinh áo dầu', chu: 'Che kín thì chặn được rỉ. Chỗ hở vẫn rỉ.' },
      { id: 'dinh-muoi', pu: true, phu: true, ten: 'Đinh nước muối', chu: 'Muối làm rỉ nhanh hơn. Danh thiếp của Ferro cũng mằn mặn, như từng ở gần biển.' },
      { id: 'tinh', ten: 'Một nốt nhạc', chu: 'Hộp nhạc "hỏng từ lâu" tự kêu một tiếng, lúc cửa sổ đóng kín.' }
    ],
    // việc đang làm theo từng bước, và 3 nấc gợi ý (giá Điểm lab ở giaGoiY)
    dap: 'Ông ấy ghét tiếng tích tắc. Còn ai đã lau chiếc hộp nhạc?',
    sau: 'Ông ấy ghét tiếng tích tắc, cái đó bạn biết rồi. Nhưng ai đã lau chiếc hộp nhạc?',
    viec: {
      gs: { phong: 'gs', chu: 'Xem đồng hồ của thầy bị làm sao.', goiY: ['Bấm vào "Phòng thầy" ở thanh trên.'] },
      lab: { phong: 'lab', chu: 'Tìm xem sắt rỉ vì đâu.',
        goiY: ['Cần so hai cái đinh: một cái để trần, một cái được che kín.', 'Cả hai cái đều phải gặp nước. Thứ che kín nằm trong tủ đồ bếp.', 'Đinh sắt + Nước, rồi Đinh sắt + Dầu ăn + Nước. Không cần lửa.'] },
      xuong: { phong: 'xuong', chu: 'Chế thứ kín như dầu mà len vào khe như khói.',
        goiY: ['Hai nguyên liệu, ghép nhanh, không cần lửa. Đọc kỹ câu thầy nói.', 'Một thứ là Dầu ăn.', 'Dầu ăn + Khói bong bóng ra Dầu Phủ Sương.'] },
      dung: { phong: 'gs', chu: 'Phủ Dầu Phủ Sương lên đồng hồ của thầy.', goiY: ['Vào phòng thầy, kéo chai lên đồng hồ. Trên điện thoại chỉ cần bấm vào đồng hồ.'] }
    }
  },
  /* ---------- PHẦN 2, nửa đầu: tên ai trên hộp nhạc? ---------- */
  {
    so: 2, cau: 2, ten: 'Cái tên dưới lớp rỉ', buoc: ['gs2', 'lab2', 'mua', 'bien'],
    hoi: 'Tên ai trên hộp nhạc?',
    dap: 'Một cái tên bắt đầu bằng chữ L. Phần sau trầy mất rồi.',
    moDau: [
      { ai: 'ke', chu: 'Tinh. Hộp nhạc lại tự kêu, đúng một nốt.', lam: 'tinh' },
      { ai: 'lk', bc: 'nghiNgo', chu: 'Gió gì mà gió hoài vậy thầy? Trên nắp có tấm biển tên kìa, mà rỉ ăn kín mất rồi.' },
      { ai: 'gs', bc: 'ngai', chu: 'Nó kẹt rồi, cạy là gãy. Không ai được cạy.' },
      { ai: 'lk', bc: 'suyNghi', chu: 'Em đâu có cạy. Em lau thôi.' },
      { ai: 'gs', bc: 'ngai', chu: 'Lau bằng gì? Dầu chỉ chặn rỉ mới. Rỉ cũ thì... trơ ra đấy.' },
      { ai: 'lk', bc: 'tuHao', chu: 'Em gỡ được một nhúm bột rỉ ở mép này. Mang ra lab thử, thứ gì ăn được rỉ là lau được biển tên!' },
      { ai: 'hoi' }
    ],
    lab: [
      { ai: 'lk', bc: 'vui', chu: 'Bột rỉ em để trong tủ Kim loại rồi nha. Thử với từng thứ trong bếp xem!' },
      { ai: 'gs', bc: 'nghiNgo', chu: 'Đổ sai cũng không sao. Rỉ nó lì lắm, nó không giận đâu.' }
    ],
    thuSai: { // chất đi cùng bột rỉ mà chưa đúng → câu nhắc (js/tro-choi.js hỏi)
      nacl: 'Muối còn làm sắt rỉ nhanh hơn đó anh! Thử thứ khác đi.',
      giam: 'Giấm có chua thật mà bột rỉ còn nguyên. Cần một thứ chua kiểu khác.',
      dau: 'Dầu chỉ che thôi. Rỉ cũ vẫn trơ trơ bên dưới.',
      nuoc: 'Nước không thì chính là thứ làm ra rỉ mà anh.',
      khac: 'Bột rỉ vẫn đỏ au. Thử thứ gì có trong bếp xem, thứ thầy hay uống ấy.'
    },
    duBangChung: [
      { ai: 'gs', bc: 'choang', chu: 'Cái nước tôi uống mỗi ngày... ăn được gỉ sắt?' },
      { ai: 'lk', bc: 'cuoiLon', chu: 'Vậy bụng thầy sạch bong luôn!' },
      { ai: 'gs', bc: 'suyNghi', chu: 'Trong đó có axit photphoric. Nó đổi rỉ đỏ thành lớp đen, cọ là bong.' },
      { ai: 'ke', chu: 'Đèn chớp một cái. Ngoài cửa sổ, mưa bắt đầu rơi... ngược lên trời.', lam: 'muaNguoc' },
      { ai: 'lk', bc: 'soHai', chu: 'Thầy ơi! Mưa chạm vào đâu, đồ sắt đỏ lên tới đó!' }
    ],
    sauMua: [
      { ai: 'ke', chu: 'Gần sáng, mưa tạnh. Trên bậu cửa sổ có vệt chân sắt còn ướt, đi thẳng tới hộp nhạc.' },
      { ai: 'lk', bc: 'ngacNhien', chu: 'Ông ấy vào tận đây! Mà không lấy gì hết.' },
      { ai: 'gs', bc: 'buon', chu: 'Ông ấy chỉ đứng nghe thôi.' },
      { ai: 'lk', bc: 'nghiNgo', chu: 'Sao thầy biết?' },
      { ai: 'gs', bc: 'ngai', chu: 'Tôi... đoán. Lau cái biển tên đi, còn dư nước ngọt đấy.' }
    ],
    cuoi: [
      { ai: 'ke', chu: 'Lớp rỉ hóa đen rồi bong ra. Dưới đó hiện một chữ L. Phần sau trầy mất rồi.' },
      { ai: 'ke', chu: 'Cạch. Nắp hộp tự bật lên.', lam: 'hopMo' },
      { ai: 'ke', chu: 'Bài hát chạy được nửa chừng thì khựng lại.', lam: 'nhac1' },
      { ai: 'ke', chu: 'Liko ngân tiếp nửa sau. Không lệch một nốt.', lam: 'nhac2' },
      { ai: 'lk', bc: 'suyNghi', chu: 'Ơ... sao em biết bài này nhỉ?' },
      { ai: 'gs', bc: 'buon', chu: '...' },
      { ai: 'gs', bc: 'vui', chu: 'Bài này nổi tiếng lắm, đứa nào cũng biết! Đi ăn bánh mì không?' }
    ],
    manhMoi: [
      { id: 'cola-gi', pu: true, ten: 'Nước ngọt ăn gỉ', chu: 'Axit trong nước ngọt có ga đổi rỉ thành lớp đen dễ cọ.' },
      { id: 'chan', ten: 'Vệt chân sắt ướt', chu: 'Ông ấy vào phòng thầy lúc nửa đêm, chỉ để đứng cạnh hộp nhạc.' },
      { id: 'chuL', ten: 'Chữ L', chu: 'Tên trên hộp nhạc bắt đầu bằng chữ L.' },
      { id: 'baiHat', ten: 'Nửa bài hát', chu: 'Liko thuộc nửa sau của bài hát mà không biết vì sao.' }
    ],
    viec: {
      gs2: { phong: 'gs', chu: 'Hộp nhạc lại tự kêu. Sang phòng thầy xem.', goiY: [] },
      lab2: { phong: 'lab', chu: 'Tìm thứ ăn được rỉ sét.',
        goiY: ['Bột gỉ sắt nằm trong tủ Kim loại. Thứ cần tìm nằm trong tủ Đồ bếp.', 'Không phải giấm, không phải muối. Nó có ga.', 'Bột gỉ sắt + Nước ngọt có ga. Không cần lửa.'] },
      mua: { phong: 'gs', chu: 'Cứu đồ sắt khỏi Mưa rỉ.', goiY: ['Chỗ đã đỏ: lau bằng bông nước ngọt trước. Chỗ còn sáng: phủ dầu. Không phải sắt thì để yên.'] },
      bien: { phong: 'gs', chu: 'Lau biển tên trên hộp nhạc.', goiY: ['Vào phòng thầy, kéo miếng bông lên hộp nhạc. Trên điện thoại chỉ cần bấm vào hộp nhạc.'] }
    }
  },
  /* ---------- PHẦN 2, nửa sau: mảnh giấy trắng, rồi Cổng Triều ---------- */
  {
    so: 2, cau: 3, ten: 'Cái tên dưới lớp rỉ', buoc: ['giay', 'muc', 'ho', 'cheMua', 'cuaSo'],
    hoi: 'Mảnh giấy trắng giấu điều gì?', banhRang: 20,
    dap: 'Một lời hẹn. Người được hẹn vẫn đứng chờ ở Cổng Triều.',
    sau: 'Ferro chờ một đứa bé, nhưng quên mất mặt nó rồi. Có cách nào giúp ông ấy nhớ lại không?',
    moDau: [
      { ai: 'lk', bc: 'ngacNhien', chu: 'Khoan ăn đã thầy! Trong nắp hộp có mảnh giấy. Mà trắng trơn.' },
      { ai: 'gs', bc: 'ngai', chu: 'Giấy lót hộp thôi. Vứt đi em.' },
      { ai: 'lk', bc: 'nghiNgo', chu: 'Giấy lót gì mà thơm mùi chanh?' },
      { ai: 'hoi' }
    ],
    cheXong: [
      { ai: 'lk', bc: 'vui', chu: 'Em viết thử "Liko số 7" bằng mực này rồi nè. Ơ... chữ đâu mất tiêu?' },
      { ai: 'gs', bc: 'ngai', chu: 'Khô là nó trốn. Phải làm ấm lên nó mới chịu ra. Mà... tôi có nói gì đâu nhé.' },
      { ai: 'lk', bc: 'tuHao', chu: 'Phòng thầy có cái đèn bàn nóng hổi! Đem mảnh giấy tới đó!' }
    ],
    daCoMuc: [ // đã từng chế mực nước chanh trước khi tới đây
      { ai: 'lk', bc: 'suyNghi', chu: 'Mùi chanh... giống lọ mực tàng hình mình pha hôm trước! Hơ ấm là chữ hiện ra mà!' },
      { ai: 'gs', bc: 'ngai', chu: 'Đừng nhìn cái đèn bàn của tôi như thế.' }
    ],
    docGiay: [
      { ai: 'giay' },
      { ai: 'gs', bc: 'soHai', chu: 'L à... L là Lavoisier! Nhà hóa học vĩ đại. Ông ấy hay để lại lời nhắn lắm.' },
      { ai: 'lk', bc: 'nghiNgo', chu: 'Lavoisier viết chữ xấu giống em vậy hả thầy?' },
      { ai: 'ke', chu: 'Thầy không trả lời. Thầy nhìn ra cửa sổ rất lâu.' },
      { ai: 'lk', bc: 'suyNghi', chu: 'Mưa mà cũng đổi chiều được hả thầy?' },
      { ai: 'gs', bc: 'buon', chu: 'Có một nơi mưa rơi ngược lên trời, chưa từng đổi chiều. Người ta gọi nó là Vịnh Mưa Ngược.' }
    ],
    coThuocMua: [
      { ai: 'lk', bc: 'ngacNhien', chu: 'Vịnh Mưa Ngược! Mình có thuốc mà! Nhỏ lên cửa sổ là phòng bay tới đó!' }
    ],
    cheMuaXong: [
      { ai: 'lk', bc: 'ngacNhien', chu: 'Giọt thuốc rơi lên trần nhà luôn kìa!' },
      { ai: 'gs', bc: 'buon', chu: 'Nhỏ nó lên cửa sổ phòng tôi. Phòng sẽ tự biết đường.' }
    ],
    cong: [
      { ai: 'ke', chu: 'Biển phẳng như kính. Mưa bốc từ mặt nước lên trời. Giữa biển có một cổng đá, và một người đứng.', lam: 'muaNguoc' },
      { ai: 'gs', bc: 'soHai', chu: 'Hai em ra đi. Tôi... tôi trông phòng.' },
      { ai: 'fe', bc: 'trangTrong', chu: 'Dừng lại. Ta là Bá tước Ferro, Người Gác Cổng Triều, Hiệp sĩ của Mưa, Chủ nhân Tảng Đá Bên Trái.' },
      { ai: 'lk', bc: 'suyNghi', chu: 'Tảng đá bên trái có gì đặc biệt hả chú?' },
      { ai: 'fe', bc: 'tuHao', chu: 'Nó là tảng đá duy nhất ở đây.' },
      { ai: 'fe', bc: 'choDoi', chu: 'Ta chờ lâu quá, nên tự phong tước cho mình. Không ai phản đối. Không ai ở đây cả.' },
      { ai: 'lk', bc: 'buon', chu: 'Chú chờ ai vậy?' },
      { ai: 'fe', bc: 'buon', chu: 'Một đứa bé. Nó bảo ta đứng đây. Ta quên mặt nó rồi. Ta chỉ còn nhớ một bài hát.' },
      { ai: 'ke', chu: 'Hai ô kính mờ nhìn thẳng vào Liko.', lam: 'nhin' },
      { ai: 'fe', bc: 'nghiNgo', chu: '...Không. Đứa bé của ta nhỏ hơn.' },
      { ai: 'lk', bc: 'nghiNgo', chu: 'Rỉ kín chân chú rồi kìa. Sao chú không đi chỗ khác cho khô?' },
      { ai: 'fe', bc: 'trangTrong', chu: 'Ta cứng đầu là có lý do. Ta làm bằng sắt.' },
      { ai: 'fe', bc: 'choDoi', chu: 'Từng có một người áo xám đi ngang đây. Hắn bảo: cứ đứng yên mãi thì sẽ không ai bỏ đi nữa. Ta thấy hắn nói đúng.' },
      { ai: 'fe', bc: 'buon', chu: 'Về đi. Và... xin lỗi vì mưa. Ta buồn thì nó rơi, ta không giữ được.' }
    ],
    cuoi: [
      { ai: 'lk', bc: 'buon', chu: 'Chú ấy không xấu, thầy ạ. Chú ấy chỉ chờ lâu quá thôi.' },
      { ai: 'gs', bc: 'buon', chu: '...Ừ.' },
      { ai: 'lk', bc: 'suyNghi', chu: 'Người áo xám là ai vậy thầy?' },
      { ai: 'gs', bc: 'ngai', chu: 'Muộn rồi. Đi ngủ đi em.' },
      { ai: 'ke', chu: 'Đêm đó, thầy để đèn sáng tới sáng.' }
    ],
    loiGiay: ['Chú Ferro đứng đây nhé.', 'Cháu về trước khi mưa đổi chiều.', 'L.'],
    manhMoi: [
      { id: 'giay', ten: 'Lời nhắn nước chanh', chu: '"Chú Ferro đứng đây nhé. Cháu về trước khi mưa đổi chiều. L."' },
      { id: 'ferro', ten: 'Người gác cổng', chu: 'Ferro quên mặt đứa bé, chỉ còn nhớ bài hát. Có lẽ chính ông đã lau hộp nhạc.' },
      { id: 'aoXam', ten: 'Người áo xám', chu: 'Có người từng khuyên Ferro cứ đứng yên mãi.' }
    ],
    viec: {
      giay: { phong: 'gs', chu: 'Xem mảnh giấy trong nắp hộp nhạc.', goiY: [] },
      muc: { phong: 'xuong', chu: 'Chế thử thứ mực viết xong là biến mất.',
        goiY: ['Mảnh giấy thơm mùi gì, mực làm từ thứ đó.', 'Ghép nhanh, hai nguyên liệu, không cần lửa. Pha loãng cho dễ viết.', 'Chanh + Nước ra Mực tàng hình nước chanh.'] },
      ho: { phong: 'gs', chu: 'Hơ ấm mảnh giấy trắng.', goiY: ['Vào phòng thầy, kéo mảnh giấy lên đèn bàn. Trên điện thoại chỉ cần bấm vào đèn bàn.'] },
      cheMua: { phong: 'xuong', chu: 'Chế thuốc mở đường tới Vịnh Mưa Ngược.',
        goiY: ['Ghép nhanh, hai nguyên liệu, không cần lửa.', 'Một thứ rơi từ trên trời xuống, một thứ là nước.', 'Nước + Bụi sao băng ra Thuốc Mưa Ngược.'] },
      cuaSo: { phong: 'gs', chu: 'Nhỏ Thuốc Mưa Ngược lên cửa sổ phòng thầy.', goiY: ['Vào phòng thầy, kéo lọ thuốc lên cửa sổ. Trên điện thoại chỉ cần chạm vào lọ thuốc.'] }
    }
  },
  /* ---------- PHẦN 3: Thuốc Hồi Âm, rồi hai cái kết ---------- */
  {
    so: 3, cau: 4, ten: 'Mưa đổi chiều', buoc: ['gs3', 'lab3', 'kim', 'mat', 'che3', 'dua', 'chon'],
    hoi: 'Làm sao giúp Ferro nhớ lại?', banhRang: 20, qua: 'g-rangtho',
    dap: 'Nghe lại bài hát cũ, Ferro nhớ ra: đứa bé ông chờ tên là Liko.',
    sau: { A: 'Bá tước Ferro về ở trong phòng thầy. Bấm vào ông để trò chuyện.', B: 'Bá tước Ferro ở lại bên biển. Bấm vào tấm danh thiếp trên bàn thầy để ghé thăm ông.' },
    loiTrang: ['Muốn gọi lại điều đã quên, cần ba thứ:', 'tiếng của nó,', 'nước mắt của người được chờ,', 'và thời gian chạy ngược.'],
    moDau: [
      { ai: 'ke', chu: 'Rầm! Trên giá sách của thầy, một trang giấy cháy dở rơi xuống sàn.', lam: 'roi' },
      { ai: 'lk', bc: 'ngacNhien', chu: 'Trang này rách ra từ Sách Thuốc nè! Mà cháy mất cái tên rồi.' },
      { ai: 'trang' },
      { ai: 'gs', bc: 'ngai', chu: 'Trang đó... tôi lỡ làm rơi vào lò. Lâu rồi.' },
      { ai: 'lk', bc: 'vui', chu: 'Chế được thuốc này là chú Ferro nhớ lại đứa bé chú chờ đó thầy!' },
      { ai: 'lk', bc: 'suyNghi', chu: 'Mà chú ấy đứng dưới mưa hoài. Có thứ gì chịu mòn thay cho sắt không thầy?' },
      { ai: 'gs', bc: 'suyNghi', chu: 'Hỏi cái đinh ấy. Quấn quanh nó một dải kim loại khác, rồi thả vào nước.' },
      { ai: 'hoi' }
    ],
    lab: [
      { ai: 'lk', bc: 'suyNghi', chu: 'Đinh sắt, nước, thêm một thứ kim loại quấn quanh. Thứ nào chịu mòn thay ta?' }
    ],
    thuSai: { // thử với cái đinh mà chưa đúng
      nuoc: 'Chưa có nước thì đinh đâu có rỉ mà so. Thêm nước vào anh!',
      zn: 'Kẽm hạt không quấn quanh đinh được nên đinh vẫn rỉ. Lá kẽm quấn chặt thì mới giữ được sắt. Tìm thứ dạng dải xem anh!',
      khac: 'Đinh vẫn rỉ. Phải có một dải kim loại sáng bóng quấn quanh nó kìa anh!'
    },
    duBangChung: [
      { ai: 'lk', bc: 'ngacNhien', chu: 'Đinh sáng nguyên! Còn dải magie thì mòn đi rồi.' },
      { ai: 'gs', bc: 'tuHao', chu: 'Magie dễ nhường electron hơn sắt, nên nó bị ăn mòn trước. Người ta gọi đó là bảo vệ hy sinh.' },
      { ai: 'lk', bc: 'buon', chu: 'Hy sinh... Vậy là nó mòn để cái đinh khỏi mòn.' },
      { ai: 'ke', chu: 'Liko lặng lẽ cất một dải magie vào túi.' },
      { ai: 'lk', bc: 'suyNghi', chu: 'Giờ tới trang sách cháy. Tiếng thì có rồi, bài hát mình cất trong lọ đó!' },
      { ai: 'gs', bc: 'ngai', chu: 'Thời gian chạy ngược thì tôi có một cây kim cũ. Mà tôi khát quá. Cho tôi uống đủ ba lọ thuốc đã.', khi: 'thieuKim' }
    ],
    coKim: [
      { ai: 'lk', bc: 'ngacNhien', chu: 'Cây kim đồng hồ này quay lùi thiệt nè!' },
      { ai: 'gs', bc: 'buon', chu: 'Còn nước mắt của người được chờ thì... tôi chịu.' },
      { ai: 'lk', bc: 'suyNghi', chu: 'Người được chờ là ai ta? Sang Vịnh hỏi chú Ferro thử đi!' }
    ],
    nuocMat: [
      { ai: 'ke', chu: 'Mưa vẫn rơi ngược. Bá tước vẫn đứng đúng chỗ cũ.', lam: 'muaNguoc' },
      { ai: 'fe', bc: 'trangTrong', chu: 'Lại là các ngươi. Ta vừa thăng chức. Nay ta kiêm Đại sứ của Sóng Vỗ Bên Phải.', lam: 'nhin' },
      { ai: 'lk', bc: 'nghiNgo', chu: 'Ai thăng chức cho chú vậy?' },
      { ai: 'fe', bc: 'tuHao', chu: 'Ta. Buổi lễ rất long trọng. Ta đọc diễn văn, ta cảm động, rồi ta vỗ tay.' },
      { ai: 'lk', bc: 'buon', chu: 'Chú ơi, em cần nước mắt của người được chú chờ. Người đó giờ ở đâu hả chú?' },
      { ai: 'fe', bc: 'buon', chu: 'Nếu biết, ta đã chẳng đứng đây.' },
      { ai: 'fe', bc: 'choDoi', chu: 'Đừng buồn theo ta. Để ta kể chuyện này. Có một con cua tới xin làm lính gác.' },
      { ai: 'fe', bc: 'trangTrong', chu: 'Ta duyệt binh. Ta hô: tiến lên! Nó đi ngang.' },
      { ai: 'fe', bc: 'nghiNgo', chu: 'Ta phạt nó tội cãi lệnh. Hôm sau nó dẫn cả họ tới xin lỗi. Cả họ đi ngang.' },
      { ai: 'lk', bc: 'cuoiLon', chu: 'Ha ha ha! Thôi chú ơi! Em cười chảy cả nước mắt rồi nè!' },
      { ai: 'ke', chu: 'Một giọt rơi xuống bàn tay sắt của Ferro. Chỗ đó tự nhiên hết rỉ.', lam: 'tinh' },
      { ai: 'fe', bc: 'ngoNgang', chu: '...Lạ thật. Giọt này ấm.' },
      { ai: 'ke', chu: 'Bạn hứng được một lọ Nước mắt cười của Liko.' }
    ],
    // chế gần đúng: Ferro nhớ sai, mỗi lần sai cho thêm một gợi ý. Khóa = món đang thay cho món đúng
    ganDung: {
      mo: { ai: 'ke', chu: 'Lọ thuốc này gần đúng thôi. Bạn đem tới Cổng Triều, và Ferro uống thử một ngụm.', lam: 'muaNguoc' },
      'x-rong': [
        { ai: 'fe', bc: 'vui', chu: 'Ta nhớ rồi! Một con rồng con hay ngồi trên vai ta...' },
        { ai: 'fe', bc: 'nghiNgo', chu: '...Không. Rồng không biết hát.' },
        { ai: 'lk', bc: 'suyNghi', chu: 'Sai nước mắt rồi. Trang sách ghi là của người được chờ cơ.' }
      ],
      'x-sao': [
        { ai: 'fe', bc: 'vui', chu: 'Ta nhớ rồi! Hôm qua ta đứng đây.' },
        { ai: 'fe', bc: 'choDoi', chu: 'Hôm kia cũng thế. Hôm kìa nữa.' },
        { ai: 'lk', bc: 'suyNghi', chu: 'Chú chỉ nhớ được mấy hôm nay thôi. Phải có thứ làm thời gian chạy ngược.' }
      ],
      'r-giay': [
        { ai: 'fe', bc: 'ngoNgang', chu: 'Đôi giày này... Người đi đôi giày này đã bế một đứa bé chạy qua cổng.' },
        { ai: 'fe', bc: 'buon', chu: 'Hắn chạy rất nhanh. Hắn không ngoảnh lại.' },
        { ai: 'lk', bc: 'nghiNgo', chu: 'Giày đá bóng hả chú? Phòng thầy cũng có một đôi y vậy.' }
      ],
      thayChoi: [
        { ai: 'gs', bc: 'ngai', chu: 'Giày nào? Tôi có cả trăm đôi giày. Đôi nào cũng chạy nhanh.' }
      ]
    },
    cheXong: [
      { ai: 'lk', bc: 'ngacNhien', chu: 'Áp tai vào lọ là nghe được tiếng sóng luôn!' },
      { ai: 'gs', bc: 'buon', chu: 'Đem cho ông ấy đi. Đừng để ông ấy chờ thêm nữa.' }
    ],
    uong: [
      { ai: 'ke', chu: 'Ferro mở nút lọ. Bài hát bay ra trước, thuốc theo sau.', lam: 'nhac1' },
      { ai: 'fe', bc: 'choDoi', chu: 'Bài này... Ta giữ nó lâu lắm rồi.', lam: 'nhin' },
      { ai: 'ke', chu: 'Mưa quanh cổng khựng lại giữa trời.', lam: 'yenMua' },
      { ai: 'fe', bc: 'ngoNgang', chu: 'Nó má bụ bẫm. Nó mặc áo số 7. Nó hay ngân bài này mỗi khi sợ tối.' },
      { ai: 'lk', bc: 'ngacNhien', chu: 'Ơ, em cũng mặc áo số 7 nè chú!' },
      { ai: 'fe', bc: 'buon', chu: 'Đêm đó trời sáng rực. Có hai người đàn ông chạy qua cổng. Một người bế nó.' },
      { ai: 'fe', bc: 'nghiNgo', chu: 'Người kia đứng lại nhìn ngọn lửa, rồi không đi nữa.' },
      { ai: 'lk', bc: 'buon', chu: 'Bạn đó may ghê, có người chờ. Còn em thì chẳng nhớ gì hồi nhỏ hết.' },
      { ai: 'ke', chu: 'Ferro cúi xuống, ghé sát tai bạn, nói rất khẽ.' },
      { ai: 'fe', bc: 'khoc', chu: 'Đứa bé đó tên là Liko. Nó đang đứng kia. Mà nó không nhớ ta.' }
    ],
    chon: {
      chu: 'Ta nên nói cho nó biết, hay thôi?',
      A: { chu: 'Nói đi chú. Chú không cần chờ nữa.', nho: 'Liko sẽ biết. Ferro rời cổng.' },
      B: { chu: 'Khoan nói. Nó vẫn ổn, chú yên tâm.', nho: 'Liko chưa biết. Ferro ở lại bên biển.' }
    },
    ketA: [
      { ai: 'fe', bc: 'khoc', chu: 'Liko. Ta là người cháu bảo đứng đây.' },
      { ai: 'lk', bc: 'ngacNhien', chu: 'Dạ? Em... bảo chú đứng đây hả?' },
      { ai: 'lk', bc: 'khoc', chu: 'Em không nhớ chú. Em xin lỗi chú.' },
      { ai: 'fe', bc: 'vui', chu: 'Không sao. Ta nhớ phần của cả hai. Cháu lớn rồi.' },
      { ai: 'lk', bc: 'buon', chu: 'Vậy mình làm quen lại từ đầu được không? Em là Liko, áo số 7.' },
      { ai: 'fe', bc: 'trangTrong', chu: 'Ta là Ferro. Chỉ Ferro thôi.' },
      { ai: 'ke', chu: 'Liko lấy dải magie trong túi ra, buộc lên cổ tay ông.' },
      { ai: 'lk', bc: 'vui', chu: 'Cái này mòn thay chú. Khi nào hết, em thay dải mới.' },
      { ai: 'fe', bc: 'ngoNgang', chu: 'Cháu từng hứa, sẽ về trước khi mưa đổi chiều...' },
      { ai: 'ke', chu: 'Mưa đổi chiều. Lần đầu tiên, nó rơi xuống.', lam: 'doiMua' },
      { ai: 'lk', bc: 'cuoiLon', chu: 'Vậy là em về kịp nha chú!' }
    ],
    ketB: [
      { ai: 'fe', bc: 'choDoi', chu: 'Nó vẫn ổn... Ngươi chắc chứ?' },
      { ai: 'ke', chu: 'Bạn gật đầu.' },
      { ai: 'fe', bc: 'vui', chu: 'Vậy thì tốt. Chờ một người vẫn ổn thì chẳng có gì phải buồn.' },
      { ai: 'lk', bc: 'nghiNgo', chu: 'Hai người nói gì mà bí mật vậy?' },
      { ai: 'fe', bc: 'trangTrong', chu: 'Việc của người gác cổng. Cháu có muốn nghe nốt bài hát không?' },
      { ai: 'ke', chu: 'Liko ngồi xuống tảng đá bên trái. Hai người ngân cùng nhau, không lệch một nốt.', lam: 'nhac2' },
      { ai: 'lk', bc: 'vui', chu: 'Em cho chú dải magie nè. Đeo vào tay, nó mòn thay chú.' },
      { ai: 'fe', bc: 'khoc', chu: 'Từng có một đứa bé hứa với ta, sẽ về trước khi mưa đổi chiều.' },
      { ai: 'ke', chu: 'Mưa đổi chiều. Lần đầu tiên, nó rơi xuống.', lam: 'doiMua' },
      { ai: 'lk', bc: 'ngacNhien', chu: 'Vậy bạn đó có về kịp không chú?' },
      { ai: 'fe', bc: 'vui', chu: 'Kịp. Vừa kịp.' }
    ],
    cuoiA: [
      { ai: 'lk', bc: 'vui', chu: 'Thầy ơi, chú Ferro về ở với mình nha! Phòng mình khô, chú đỡ rỉ hơn.' },
      { ai: 'gs', bc: 'soHai', chu: 'Chào... chào Bá tước.' },
      { ai: 'fe', bc: 'nghiNgo', chu: 'Đôi giày kia... Ta thấy ở đâu rồi.' },
      { ai: 'gs', bc: 'ngai', chu: 'Giày mới mua! À, ngài cầm giúp tôi cái áo khoác. Ngài đứng đẹp lắm.' },
      { ai: 'ke', chu: 'Đêm. Bá tước ngủ đứng, tay vẫn cầm áo của thầy. Thầy ngồi một mình trước cái đồng hồ.', lam: 'dem' }
    ],
    cuoiB: [
      { ai: 'lk', bc: 'vui', chu: 'Thầy ơi, chú Ferro hết buồn rồi! Chú ấy lại xin lỗi thầy vụ cái đồng hồ.' },
      { ai: 'gs', bc: 'ngai', chu: 'Ông ấy... có nhắc gì tới tôi không?' },
      { ai: 'lk', bc: 'nghiNgo', chu: 'Không ạ. Sao phải nhắc tới thầy?' },
      { ai: 'lk', bc: 'suyNghi', chu: 'Mai mốt em sang nghe chú hát nữa nha. Em không biết vì sao, mà em thích lắm.' },
      { ai: 'ke', chu: 'Đêm. Liko ngủ rồi. Thầy ngồi một mình trước cái đồng hồ.', lam: 'dem' }
    ],
    cuoi: [ // chung cho cả hai cái kết
      { ai: 'gs', bc: 'buon', chu: 'Tôi biết, Ferro. Tôi biết từ đầu.' },
      { ai: 'gs', bc: 'khoc', chu: 'Tôi xin lỗi vì đã không quay lại.' },
      { ai: 'ke', chu: 'Tích... tắc... tích...', lam: 'tichTac' },
      { ai: 'hoi', cau: 5, chu: 'Đêm xảy ra tiếng BÙM, thầy đã làm gì?' }
    ],
    manhMoi: [
      { id: 'trangChay', ten: 'Trang sách cháy dở', chu: 'Ba thứ: tiếng của điều đã quên, nước mắt của người được chờ, thời gian chạy ngược.' },
      { id: 'dinh-magie', pu: true, ten: 'Magie mòn thay', chu: 'Có kim loại chịu mòn thay để sắt khỏi rỉ.' },
      { id: 'dinh-dong', pu: true, phu: true, ten: 'Đinh quấn đồng', chu: 'Quấn nhầm bạn thì sắt lại rỉ nhiều hơn.' },
      { id: 'giotAm', ten: 'Giọt nước mắt ấm', chu: 'Nước mắt của Liko rơi trúng đâu, rỉ tan tới đó. Vậy người được chờ là...' },
      { id: 'doiGiay', phu: true, ten: 'Đôi giày chạy rất nhanh', chu: 'Người bế đứa bé qua cổng đi giày đá bóng. Thầy đã ở Vịnh đêm đó?' },
      { id: 'haiNguoi', ten: 'Hai người đàn ông', chu: 'Một người bế Liko chạy. Người kia đứng lại nhìn ngọn lửa, rồi không đi nữa.' }
    ],
    viec: {
      gs3: { phong: 'gs', chu: 'Có thứ gì vừa rơi khỏi giá sách của thầy.', goiY: [] },
      lab3: { phong: 'lab', chu: 'Tìm kim loại chịu mòn thay cho sắt.',
        goiY: ['Cần ba thứ: cái đinh, nước, và một dải kim loại quấn quanh đinh.', 'Dải kim loại đó nằm trong tủ Kim loại, màu sáng bóng.', 'Đinh sắt + Dải magie + Nước. Không cần lửa.'] },
      kim: { phong: 'gs', chu: 'Mời thầy uống đủ 3 lọ thuốc để đổi lấy cây kim quay ngược.',
        goiY: ['Lọ thuốc nào cũng được, chế ở Xưởng.', 'Vào phòng thầy, bấm "Đưa thầy" trên lọ thuốc trong túi đồ.'] },
      mat: { phong: 'gs', chu: 'Sang Cổng Triều hỏi: người được chờ là ai?', goiY: ['Vào phòng thầy, kéo lọ Thuốc Mưa Ngược lên cửa sổ. Trên điện thoại chỉ cần chạm vào lọ thuốc.'] },
      che3: { phong: 'xuong', chu: 'Chế thứ thuốc trên trang sách cháy dở.',
        goiY: ['Nấu bằng nồi, ba nguyên liệu, không cần lửa. Đọc lại trang sách trong manh mối.', 'Tiếng của điều đã quên là Giai điệu đóng lọ. Thời gian chạy ngược là Kim đồng hồ chạy ngược.', 'Thêm Nước mắt cười của Liko. Khuấy 3 vòng rồi múc ra chai.'] },
      dua: { phong: 'gs', chu: 'Đem Thuốc Hồi Âm tới Cổng Triều.', goiY: ['Vào phòng thầy, kéo lọ thuốc lên cửa sổ. Trên điện thoại chỉ cần chạm vào lọ thuốc.'] },
      chon: { phong: 'gs', chu: 'Ferro đang chờ câu trả lời của bạn.', goiY: [] }
    }
  }],
  // trang cuối trong Sổ câu hỏi khi xong chương 1: câu hỏi mở sang chương sau
  cauSau: { so: 3, cau: 5, ten: 'Mưa đổi chiều', hoi: 'Đêm xảy ra tiếng BÙM, thầy đã làm gì?', dap: 'Chưa ai biết. Chuyện còn tiếp ở chương 2.', manhMoi: [], viec: {} },
  // sau cái kết A: bấm vào Bá tước trong phòng thầy · sau cái kết B: bấm danh thiếp để sang Vịnh thăm ông
  thamA: [
    [{ ai: 'fe', bc: 'trangTrong', chu: 'Dừng lại! Muốn vào phải lau chân. ...Cháu thì khỏi, Liko.' }, { ai: 'lk', bc: 'cuoiLon', chu: 'Em lau rồi mà chú!' }],
    [{ ai: 'fe', bc: 'nghiNgo', chu: 'Con cá vàng kia nhìn ta từ sáng tới giờ. Ta nghi nó muốn thăng chức.' }],
    [{ ai: 'fe', bc: 'vui', chu: 'Ở đây có tiếng tích tắc suốt ngày. Lạ thật. Ta hết ghét nó rồi.' }],
    [{ ai: 'fe', bc: 'tuHao', chu: 'Dải magie mòn thêm một chút. Ta thì không. Cháu ta quấn đấy.' }],
    [{ ai: 'gs', bc: 'tuHao', chu: 'Giá treo áo đứng thẳng nhất tôi từng có!' }, { ai: 'fe', bc: 'gian', chu: 'Ta nghe thấy đấy.' }]
  ],
  thamB: [
    [{ ai: 'fe', bc: 'vui', chu: 'Hôm nay biển lặng. Con cua đã biết đi thẳng. Được ba bước.' }, { ai: 'lk', bc: 'cuoiLon', chu: 'Ba bước là giỏi lắm rồi!' }],
    [{ ai: 'fe', bc: 'trangTrong', chu: 'Ta vẫn gác cổng. Nhưng giờ ta gác cho vui.' }, { ai: 'lk', bc: 'vui', chu: 'Chú hát lại bài đó đi! Em ngân nửa sau cho.', lam: 'nhac1' }],
    [{ ai: 'lk', bc: 'suyNghi', chu: 'Chú ơi, sao lần nào em về chú cũng nhìn theo lâu vậy?' }, { ai: 'fe', bc: 'vui', chu: 'Để nhớ mặt. Ta từng quên một lần rồi.' }]
  ],
  giaGoiY: [10, 15, 20],
  noiCho: { // câu thầy nói khi người chơi ghé phòng giữa chừng
    lab: ['Tôi canh cái đồng hồ cho. Nó có chạy đi đâu được nữa đâu.', 'ngai'],
    xuong: ['Đồng hồ vẫn đứng. Tôi trễ họp mà có bằng chứng hẳn hoi đấy.', 'buon'],
    dung: ['Chai gì mà bay như sương thế? Phủ lên đồng hồ giúp tôi với.', 'ngacNhien'],
    lab2: ['Tôi giữ hộp nhạc cho. Không, tôi không mở. Tôi chỉ giữ thôi.', 'ngai'],
    bien: ['Lau nhẹ thôi. Cái biển đó... mỏng lắm.', 'ngai'],
    muc: ['Mảnh giấy trắng ấy à? Tôi thấy nó trắng. Hết.', 'ngai'],
    ho: ['Đèn bàn nóng đấy, cẩn thận tay. Và cẩn thận... cả tờ giấy nữa.', 'ngai'],
    cheMua: ['Lâu rồi tôi không nhìn mưa. Mưa ở đây toàn rơi xuống.', 'buon'],
    cuaSo: ['Lọ thuốc đó... nhỏ lên cửa sổ là tới. Tôi biết. À không, tôi đoán.', 'ngai'],
    lab3: ['Trang sách đó tôi không đọc đâu. Tôi... thuộc rồi.', 'ngai'],
    kim: ['Khát quá. Có lọ thuốc nào cho tôi uống không? Đủ ba lọ là tôi lục ngăn kéo cho.', 'ngai'],
    mat: ['Lọ Mưa Ngược vẫn còn. Em nhỏ lên cửa sổ đi. Tôi ở lại trông phòng.', 'buon'],
    che3: ['Ba thứ đó mà gặp nhau thì... Em khuấy nhẹ tay thôi nhé.', 'buon'],
    dua: ['Đem cho ông ấy đi. Tôi đợi ở đây.', 'buon'],
    hopMo: ['Nghe đủ rồi, đậy lại đi. Mà thôi... thêm một lát cũng được.', 'buon'],
    dongHo: ['Đừng gõ vào kính! Rỉ rơi vào cà phê của tôi bây giờ.', 'soHai']
  }
};
