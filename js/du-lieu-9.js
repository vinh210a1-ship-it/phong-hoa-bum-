/* PHÒNG HÓA BÙM! — DỮ LIỆU CỐT TRUYỆN, CHƯƠNG 1 "BÁ TƯỚC RỈ SÉT" (nạp ngay sau du-lieu-8.js, trước ngau-bien-loi.js)
   Kịch bản vinh duyệt 22/12/2026. Mỗi phản diện một chương. File này có PHẦN 1 "Đồng hồ đứng lúc sáng sớm"
   và PHẦN 2 "Cái tên dưới lớp rỉ" (hai nửa: tìm tên trên hộp nhạc, rồi đọc mảnh giấy trắng và gặp Bá tước).
   - 3 phản ứng rỉ sét có nguồn (đinh trần, đinh nước muối, đinh phủ dầu), vào vùng bản đồ Oxi hóa – khử.
   - 1 phản ứng nước ngọt có ga tẩy gỉ (phần 2), 1 nguyên liệu chỉ có qua truyện: Giai điệu đóng lọ.
   - 1 thuốc hư cấu bậc 2: Dầu Phủ Sương (ghép nhanh Dầu ăn + Khói bong bóng).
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
    phongDai: 'Game làm xong trong vài giây. Gỉ thật còn ngậm nước nên phương trình ở trên là viết gọn.', goiY: 'Thứ nước nâu sủi bọt thầy uống mỗi ngày, rót lên bột đỏ của sắt cũ.' }
);
VUNG.find((v) => v.id === 'oxh').ds.push('dinh-ri', 'dinh-muoi', 'dinh-dau');
VUNG.find((v) => v.id === 'axit').ds.push('cola-gi'); // axit ăn oxit, không đổi số oxi hóa của sắt

NGUYEN_LIEU.push({ id: 'r-giaidieu', ten: 'Giai điệu đóng lọ', mau: '#e8b84a', hinh: 'lo', hiem: 4, tang: 1, mo: { truyen: 2 } }); // mở ở phần 2, dùng ở phần 3

Object.assign(THUOC, {
  dauPhuSuong: { ten: 'Dầu Phủ Sương', mau: '#cfe3c0', hiem: 2, bc: 'ngacNhien', nhan: 'khongThat',
    noi: ['Trơn quá! Tôi vừa nuốt vừa trượt. Thứ này để phủ sắt, không phải phủ thầy!', 'Giờ tôi chống được rỉ. Tiếc là tôi không làm bằng sắt.'] }
});
CONG_THUC.push({ thuoc: 'dauPhuSuong', can: ['n-dau', 'x-khoi'], lua: false });
CAU_DO.dauPhuSuong = 'Thứ vàng óng trong chảo rán, cưỡi lên làn hơi tròn vo: phủ kín cả khe kim đồng hồ.';
LIKO_THUOC.dauPhuSuong = 'Tay em trơn tuột! Em cầm quân mã mà nó tự nhảy đi mất!';

DO_VAT_PHONG.hopNhac = { ten: 'Hộp nhạc', noi: 'Hộp nhạc cũ thôi. Hỏng từ lâu rồi. Đừng mở, nó... kẹt.', bc: 'ngai' };

/* ai: 'gs' thầy · 'lk' Liko · 'ke' lời kể · 'the' tấm danh thiếp · 'hoi' câu hỏi hiện ra
   'fe' Bá tước Ferro · 'giay' mảnh giấy nước chanh
   lam: việc đi kèm (js/truyen.js hiểu: tichTac, dung, tinh, hopMo, nhac1, nhac2, muaNguoc, nhin) */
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
  }],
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
    hopMo: ['Nghe đủ rồi, đậy lại đi. Mà thôi... thêm một lát cũng được.', 'buon'],
    dongHo: ['Đừng gõ vào kính! Rỉ rơi vào cà phê của tôi bây giờ.', 'soHai']
  }
};
