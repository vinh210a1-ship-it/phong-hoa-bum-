/* PHÒNG HÓA BÙM! — DỮ LIỆU CỐT TRUYỆN, CHƯƠNG 1 "BÁ TƯỚC RỈ SÉT" (nạp ngay sau du-lieu-8.js, trước ngau-bien-loi.js)
   Kịch bản vinh duyệt 22/12/2026. Mỗi phản diện một chương. File này mới có PHẦN 1 "Đồng hồ đứng lúc sáng sớm".
   - 3 phản ứng rỉ sét có nguồn (đinh trần, đinh nước muối, đinh phủ dầu), vào vùng bản đồ Oxi hóa – khử.
   - 1 thuốc hư cấu bậc 2: Dầu Phủ Sương (ghép nhanh Dầu ăn + Khói bong bóng).
   - ARC1: lời thoại, câu hỏi, manh mối, gợi ý. Luật chạy truyện nằm ở js/truyen.js.
   Hóa học phải giữ đúng: dầu CHẶN rỉ mới, KHÔNG tẩy rỉ cũ (chuyện tẩy rỉ để dành phần 2). */

Object.assign(NGUON, {
  rscRi: { ten: 'RSC: bài thực hành về sự rỉ sét (nước, oxy, muối)', url: 'https://edu.rsc.org/download?ac=521027' },
  rscChongRi: { ten: 'RSC: chống rỉ sét (Preventing rusting)', url: 'https://edu.rsc.org/experiments/preventing-rust/1763.article' },
  'os17-6': { ten: 'OpenStax Chemistry 2e, mục 17.6: Ăn mòn', url: 'https://openstax.org/books/chemistry-2e/pages/17-6-corrosion' }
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
    phongDai: 'Trong game đinh tự nhúng qua dầu trước khi xuống nước. Ngoài đời phải phủ dầu trước, rồi mới thả vào nước.', goiY: 'Mặc cho cái đinh một chiếc áo trơn, rồi mới cho gặp nước.' }
);
VUNG.find((v) => v.id === 'oxh').ds.push('dinh-ri', 'dinh-muoi', 'dinh-dau');

Object.assign(THUOC, {
  dauPhuSuong: { ten: 'Dầu Phủ Sương', mau: '#cfe3c0', hiem: 2, bc: 'ngacNhien', nhan: 'khongThat',
    noi: ['Trơn quá! Tôi vừa nuốt vừa trượt. Thứ này để phủ sắt, không phải phủ thầy!', 'Giờ tôi chống được rỉ. Tiếc là tôi không làm bằng sắt.'] }
});
CONG_THUC.push({ thuoc: 'dauPhuSuong', can: ['n-dau', 'x-khoi'], lua: false });
CAU_DO.dauPhuSuong = 'Thứ vàng óng trong chảo rán, cưỡi lên làn hơi tròn vo: phủ kín cả khe kim đồng hồ.';
LIKO_THUOC.dauPhuSuong = 'Tay em trơn tuột! Em cầm quân mã mà nó tự nhảy đi mất!';

DO_VAT_PHONG.hopNhac = { ten: 'Hộp nhạc', noi: 'Hộp nhạc cũ thôi. Hỏng từ lâu rồi. Đừng mở, nó... kẹt.', bc: 'ngai' };

/* ai: 'gs' thầy · 'lk' Liko · 'ke' lời kể · 'the' tấm danh thiếp · 'hoi' câu hỏi hiện ra
   lam: tiếng động đi kèm (js/truyen.js hiểu: tichTac, dung, tinh) */
const ARC1 = {
  so: 1, // mỗi phản diện một chương; chuong[] bên dưới là các PHẦN của chương này
  ten: 'Bá tước Rỉ Sét',
  canPU: 5, // số phản ứng phải tìm được trước khi truyện bắt đầu
  goiVao: 'Từ phòng thầy vọng ra tiếng kêu: "Ơ kìa! Đồng hồ của tôi!"',
  the: { ten: 'Bá tước Ferro', tuoc: 'Người Gác Cổng Triều', chu: 'Xin lỗi vì cái đồng hồ. Ta ghét tiếng tích tắc.' },
  chuong: [{
    so: 1, ten: 'Đồng hồ đứng lúc sáng sớm', banhRang: 20,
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
    viec: {
      gs: { phong: 'gs', chu: 'Xem đồng hồ của thầy bị làm sao.', goiY: ['Bấm vào "Phòng thầy" ở thanh trên.'] },
      lab: { phong: 'lab', chu: 'Tìm xem sắt rỉ vì đâu.',
        goiY: ['Cần so hai cái đinh: một cái để trần, một cái được che kín.', 'Cả hai cái đều phải gặp nước. Thứ che kín nằm trong tủ đồ bếp.', 'Đinh sắt + Nước, rồi Đinh sắt + Dầu ăn + Nước. Không cần lửa.'] },
      xuong: { phong: 'xuong', chu: 'Chế thứ kín như dầu mà len vào khe như khói.',
        goiY: ['Hai nguyên liệu, ghép nhanh, không cần lửa. Đọc kỹ câu thầy nói.', 'Một thứ là Dầu ăn.', 'Dầu ăn + Khói bong bóng ra Dầu Phủ Sương.'] },
      dung: { phong: 'gs', chu: 'Phủ Dầu Phủ Sương lên đồng hồ của thầy.', goiY: ['Vào phòng thầy, kéo chai lên đồng hồ. Trên điện thoại chỉ cần bấm vào đồng hồ.'] }
    }
  }],
  giaGoiY: [10, 15, 20],
  noiCho: { // câu thầy nói khi người chơi ghé phòng giữa chừng
    lab: ['Tôi canh cái đồng hồ cho. Nó có chạy đi đâu được nữa đâu.', 'ngai'],
    xuong: ['Đồng hồ vẫn đứng. Tôi trễ họp mà có bằng chứng hẳn hoi đấy.', 'buon'],
    dung: ['Chai gì mà bay như sương thế? Phủ lên đồng hồ giúp tôi với.', 'ngacNhien'],
    dongHo: ['Đừng gõ vào kính! Rỉ rơi vào cà phê của tôi bây giờ.', 'soHai']
  }
};
