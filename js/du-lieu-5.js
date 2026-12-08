/* PHÒNG HÓA BÙM! — DỮ LIỆU ĐỢT 5: BẢN ĐỒ SPHAERA CHEMICA (cốt truyện + bách khoa + câu hỏi của Liko)
   Cốt truyện: tấm bản đồ hóa học "Sphaera Chemica" của thầy Vinh nổ thành 12 mảnh. Mỗi mảnh là một vùng kiến thức.
   Khám phá 2 phản ứng của vùng thì Liko có câu hỏi "tại sao?"; trả lời đúng thì ghép mảnh. Đủ 12 mảnh mở Trạm thử nghiệm.
   Quy ước nguồn: "Bản chất" và "Cơ chế" lấy từ nguồn ghi ở mỗi vùng (đã kiểm 7/12/2026).
   "Gặp ở đâu" là kiến thức chung, hiện nhãn G. Không có số liệu nào ngoài các số trong nguồn. */

// nguồn mới (giữ khóa cũ, chỉ thêm)
Object.assign(NGUON, {
  'os4-2': { ten: 'OpenStax Chemistry 2e, mục 4.2: Phân loại phản ứng (kết tủa, axit–bazơ, oxi hóa–khử)', url: 'https://openstax.org/books/chemistry-2e/pages/4-2-classifying-chemical-reactions' },
  'os5-3': { ten: 'OpenStax Chemistry 2e, mục 5.3: Entanpi (tỏa nhiệt, thu nhiệt)', url: 'https://openstax.org/books/chemistry-2e/pages/5-3-enthalpy' },
  'os6-1': { ten: 'OpenStax Chemistry 2e, mục 6.1: Năng lượng điện từ (phổ vạch)', url: 'https://openstax.org/books/chemistry-2e/pages/6-1-electromagnetic-energy' },
  'os6-2': { ten: 'OpenStax Chemistry 2e, mục 6.2: Mô hình Bohr', url: 'https://openstax.org/books/chemistry-2e/pages/6-2-the-bohr-model' },
  'os12-2': { ten: 'OpenStax Chemistry 2e, mục 12.2: Các yếu tố ảnh hưởng tốc độ phản ứng', url: 'https://openstax.org/books/chemistry-2e/pages/12-2-factors-affecting-reaction-rates' },
  'os12-7': { ten: 'OpenStax Chemistry 2e, mục 12.7: Xúc tác', url: 'https://openstax.org/books/chemistry-2e/pages/12-7-catalysis' },
  'os13-3': { ten: 'OpenStax Chemistry 2e, mục 13.3: Dịch chuyển cân bằng, nguyên lí Le Chatelier', url: 'https://openstax.org/books/chemistry-2e/pages/13-3-shifting-equilibria-le-chateliers-principle' },
  'os14-7': { ten: 'OpenStax Chemistry 2e, mục 14.7: Chuẩn độ axit–bazơ (chất chỉ thị)', url: 'https://openstax.org/books/chemistry-2e/pages/14-7-acid-base-titrations' },
  'os18-1': { ten: 'OpenStax Chemistry 2e, mục 18.1: Tính tuần hoàn (kim loại kiềm)', url: 'https://openstax.org/books/chemistry-2e/pages/18-1-periodicity' },
  'os19-2': { ten: 'OpenStax Chemistry 2e, mục 19.2: Phức chất của kim loại chuyển tiếp', url: 'https://openstax.org/books/chemistry-2e/pages/19-2-coordination-chemistry-of-transition-metals' },
  rscChuaChay: { ten: 'RSC Education: Hóa học chữa cháy (tam giác lửa)', url: 'https://edu.rsc.org/feature/firefighting-chemistry/4017896.article' }
});

/* 12 vùng, xếp như mặt đồng hồ: I ở vị trí 1 giờ, XII ở 12 giờ.
   ds: phản ứng thuộc vùng (một phản ứng có thể thuộc nhiều vùng). hoi: 2 câu, d[0] là đáp án đúng (game tự xáo). */
const VUNG = [
  {
    id: 'kiem', ten: 'Kim loại kiềm', ic: 'kiem', mau: '#7d9fb0',
    ds: ['li-nuoc', 'na-nuoc', 'na-nuoc-pp', 'k-nuoc', 'rb-nuoc', 'cs-nuoc', 'na-cl2'],
    banChat: 'Nhóm 1 (Li, Na, K, Rb, Cs) chỉ có một electron lớp ngoài cùng và rất dễ nhường nó đi.',
    coChe: 'Gặp nước, kim loại nhường electron, sinh khí hiđro và dung dịch kiềm, tỏa nhiệt. Càng xuống dưới nhóm, electron càng dễ bứt nên phản ứng càng dữ.',
    doiThuong: 'Muối ăn NaCl chứa ion natri. Ở dạng ion, natri hiền khô, không nổ khi gặp nước.',
    thay: 'Li thì lững thững, Na chạy vòng vòng, K bốc lửa tím. Càng xuống dưới, cả nhà càng nóng tính.',
    manh: 'Mảnh nhóm 1 về rồi! Cầm cẩn thận, mảnh này mà ướt là... đùa thôi, giấy không nổ.',
    nguon: ['os18-1', 'chemguide'],
    hoi: [
      { h: 'Anh ơi, sao càng xuống dưới bảng tuần hoàn, kim loại kiềm gặp nước càng nổ to?',
        d: ['Electron lớp ngoài ở xa hạt nhân hơn nên dễ bứt ra hơn', 'Kim loại phía dưới có nhiều electron lớp ngoài hơn', 'Kim loại phía dưới nhẹ hơn nên nổi và xoay tít trên mặt nước'],
        g: 'Nghĩ xem electron lớp ngoài bị hạt nhân giữ chặt hay lỏng.',
        v: 'Năng lượng ion hóa giảm dần từ Li đến Cs: electron duy nhất ở lớp ngoài càng dễ nhường, phản ứng càng nhanh và dữ.' },
      { h: 'Thả natri vào nước có phenolphtalein, sao vệt nước lại hóa hồng?',
        d: ['Natri tạo ra xút NaOH, nước hóa kiềm nên chỉ thị đổi màu', 'Natri tạo ra axit, nước hóa chua nên chỉ thị đổi màu', 'Nhiệt của phản ứng làm phenolphtalein cháy thành màu hồng'],
        g: 'Phenolphtalein chỉ hồng khi dung dịch có tính kiềm.',
        v: '2Na + 2H₂O → 2NaOH + H₂. Xút đẩy pH lên trên khoảng 8,3, phenolphtalein chuyển từ không màu sang hồng.' }
    ]
  },
  {
    id: 'axit', ten: 'Axit, bazơ và chỉ thị', ic: 'ph', mau: '#c2508a',
    ds: ['bapcai-giam', 'bapcai-soda', 'bapcai-naoh', 'pp-naoh', 'na-nuoc-pp', 'trung-hoa', 'nui-lua', 'khoi-trang', 'voi-phun'],
    banChat: 'Axit cho ion H⁺, bazơ nhận nó. Độ pH cho biết dung dịch chua hay kiềm.',
    coChe: 'Chất chỉ thị có hai dạng, mỗi dạng một màu; pH đổi thì tỉ lệ hai dạng đổi nên màu đổi. Axit gặp bazơ thì H⁺ và OH⁻ thành nước.',
    doiThuong: 'Bếp nhà có đủ bộ: giấm là axit, baking soda là bazơ yếu, nước bắp cải tím là chất chỉ thị.',
    thay: 'Chua quá thì thêm bazơ, kiềm quá thì thêm axit. Tính tôi cũng vậy, cần người trung hòa.',
    manh: 'Mảnh pH! Ơ, nó đổi màu khi tôi cầm. Chắc tay tôi hơi... chua.',
    nguon: ['os14-7', 'os4-2', 'rscBapCai'],
    hoi: [
      { h: 'Sao nước bắp cải tím gặp giấm thì hồng, gặp baking soda lại ngả xanh?',
        d: ['Sắc tố anthocyanin đổi dạng theo pH, mỗi dạng một màu', 'Giấm và baking soda mỗi thứ mang sẵn một chất màu riêng', 'Bọt khí làm ánh sáng tán xạ nên ta thấy màu khác'],
        g: 'Nước bắp cải là một chất chỉ thị tự nhiên.',
        v: 'Anthocyanin có nhiều dạng: trong axit nghiêng về dạng đỏ hồng, trong kiềm chuyển sang xanh lục, vàng. Nhìn màu là đoán được pH.' },
      { h: 'Axit gặp bazơ thì sao lại "hết chua"?',
        d: ['H⁺ của axit gặp OH⁻ của bazơ thành nước', 'Axit bay hơi hết theo bọt khí sinh ra', 'Bazơ bọc lấy axit nên lưỡi không nếm ra'],
        g: 'Sản phẩm chính là một chất rất quen thuộc.',
        v: 'H⁺ + OH⁻ → H₂O, tỏa nhiệt. Đó là phản ứng trung hòa; phần còn lại là muối.' }
    ]
  },
  {
    id: 'khi', ten: 'Chất khí', ic: 'bot', mau: '#5fa8c8',
    ds: ['nui-lua', 'mentos', 'dakho-nuoc', 'dat-den', 'voi-phun', 'cot-than', 'ran-den', 'kem-voi', 'zn-hcl', 'cu-hno3', 'javel-nh3', 'javel-axit', 'javel-giam'],
    banChat: 'Nhiều phản ứng sinh khí. Khí chiếm chỗ rất lớn nên đẩy bọt, phun trào, thổi phồng.',
    coChe: 'Khí thoát ra nhanh ở chỗ có "mầm", như bề mặt sần của kẹo Mentos; xà phòng giữ khí lại thành bọt. Có khí rất độc, như khí clo.',
    doiThuong: 'Bánh mì nở nhờ khí CO₂, nước ngọt có ga, bọt bia: đều là chuyện của chất khí.',
    thay: 'Khí vô hình nên hay bị coi thường. Ngửi thấy mùi lạ khi pha chất tẩy là ra khỏi phòng ngay!',
    manh: 'Mảnh chất khí! Ơ kìa, nó định bay đi. Giữ chặt vào!',
    nguon: ['wikiMentos', 'waJavel', 'wiscVoi'],
    hoi: [
      { h: 'Thả Mentos vào nước ngọt, sao nó phun cao thế anh?',
        d: ['Hốc li ti trên kẹo làm CO₂ hòa tan thoát ra cực nhanh', 'Kẹo phản ứng với axit trong nước ngọt, sinh ra khí mới', 'Đường trong kẹo lên men tức thì thành khí CO₂'],
        g: 'Đây chủ yếu là quá trình vật lý, không phải phản ứng hóa học.',
        v: 'CO₂ hòa tan cần chỗ để tạo bọt. Hàng triệu hốc li ti trên kẹo là mầm tạo bọt, khí thoát ồ ạt đẩy nước vọt lên.' },
      { h: 'Sao không được trộn nước Javel với chất tẩy có amoniac hay có axit?',
        d: ['Chúng phản ứng sinh khí độc: cloramin hoặc khí clo', 'Hỗn hợp tạo bọt dính, bám chặt lên bồn rửa', 'Mùi hai thứ át nhau nên không biết đã sạch hay chưa'],
        g: 'Hãy nghĩ đến cái mũi và hai lá phổi.',
        v: 'Javel gặp amoniac sinh cloramin, gặp axit sinh khí clo. Cả hai gây ho, khó thở, hại phổi. Mỗi thứ dùng riêng, phòng thoáng.' }
    ]
  },
  {
    id: 'nhiet', ten: 'Nhiệt phản ứng', ic: 'nhietKe', mau: '#cf4a32',
    ds: ['naoh-nuoc', 'axit-vao-nuoc', 'nuoc-vao-axit', 'bang-nong', 'dong-bang', 'trung-hoa', 'coban-nong', 'thermite', 'cot-than'],
    banChat: 'Phản ứng nào cũng trao đổi nhiệt: tỏa ra (nóng lên) hoặc hút vào (lạnh đi).',
    coChe: 'Tỏa nhiệt có ΔH < 0, cốc nóng lên. Thu nhiệt có ΔH > 0, cốc lạnh đi. Pha loãng axit sunfuric đặc tỏa rất nhiều nhiệt nên phải đổ axit vào nước.',
    doiThuong: 'Túi chườm lạnh bẻ là lạnh (thu nhiệt), túi sưởi tay tự ấm (tỏa nhiệt).',
    thay: 'Cốc nóng là phản ứng tỏa nhiệt. Mặt tôi nóng là em vừa làm đổ axit.',
    manh: 'Mảnh nhiệt! Cầm nhẹ tay, mảnh này còn ấm.',
    nguon: ['os5-3', 'frostburg', 'rscLanh'],
    hoi: [
      { h: 'Hòa xút vào nước thì cốc nóng lên, còn trộn bari hiđroxit với amoni clorua thì cốc lạnh buốt. Vì sao vậy anh?',
        d: ['Cốc đầu tỏa nhiệt ra ngoài, cốc sau hút nhiệt vào', 'Cốc đầu nhận nhiệt từ tay, cốc sau nhả "hơi lạnh" ra', 'Chất rắn tan thì luôn nóng, trộn hai chất rắn thì luôn lạnh'],
        g: 'Nhiệt đi ra khỏi cốc hay đi vào cốc?',
        v: 'Quá trình tỏa nhiệt (ΔH < 0) làm xung quanh nóng lên; quá trình thu nhiệt (ΔH > 0) hút nhiệt nên cốc lạnh đi.' },
      { h: 'Sao phải đổ axit vào nước, mà không được đổ nước vào axit?',
        d: ['Chút nước gặp axit đặc sôi bùng lên, làm axit bắn ra', 'Nước rót vào axit sẽ đông đặc lại thành cục cứng', 'Nước đổ sau sẽ chìm xuống đáy nên không trộn được'],
        g: 'Nghĩ tới chỗ nhiệt sinh ra và lớp nước mỏng nằm trên mặt axit.',
        v: 'Đổ axit vào nhiều nước thì lượng nước lớn hấp thụ nhiệt. Ngược lại, chút nước đầu tiên gặp axit đặc nóng vọt, sôi và làm axit bắn tung tóe.' }
    ]
  },
  {
    id: 'xt', ten: 'Xúc tác', ic: 'xucTac', mau: '#8a6ad0',
    ds: ['kem-voi', 'kem-voi-men', 'h2o2-ki', 'than-den', 'may-tim'],
    banChat: 'Chất làm phản ứng chạy nhanh hơn mà cuối cùng không bị hao đi.',
    coChe: 'Xúc tác mở một "đường tắt" có năng lượng hoạt hóa thấp hơn. Enzyme là xúc tác của sinh vật: catalase trong men phân hủy H₂O₂ rất nhanh.',
    doiThuong: 'Enzyme trong bột giặt, men ủ bột, bộ xúc tác ở ống xả ô tô.',
    thay: 'Xúc tác giống tôi trong giờ học: không mất gì, chỉ làm các em hiểu nhanh hơn.',
    manh: 'Mảnh xúc tác về nhanh ghê. Đúng là có xúc tác có khác!',
    nguon: ['os12-7', 'carolinaVoi'],
    hoi: [
      { h: 'Men làm H₂O₂ sủi bọt ào ào. Xong rồi men có bị hết đi không anh?',
        d: ['Không, xúc tác không bị tiêu hao sau phản ứng', 'Có, men bị phân hủy hết thành khí oxi rồi bay đi', 'Có, men tan hẳn vào nước thành chất mới'],
        g: 'Khí oxi sinh ra từ đâu: từ H₂O₂ hay từ men?',
        v: '2H₂O₂ → 2H₂O + O₂. Oxi đến từ H₂O₂; xúc tác chỉ mở lối đi dễ hơn rồi trở lại như cũ.' },
      { h: 'Vì sao có xúc tác thì phản ứng nhanh hơn?',
        d: ['Nó mở lối đi có năng lượng hoạt hóa thấp hơn', 'Nó làm phản ứng tỏa ra nhiều nhiệt hơn hẳn', 'Nó cung cấp thêm năng lượng cho từng phân tử va chạm'],
        g: 'Hình dung ngọn đồi phân tử phải leo qua. Xúc tác làm gì với ngọn đồi?',
        v: 'Phân tử chỉ phản ứng khi vượt được "đồi" năng lượng hoạt hóa. Xúc tác tạo đường vòng thấp hơn nên nhiều phân tử vượt qua hơn.' }
    ]
  },
  {
    id: 'oxh', ten: 'Oxi hóa – khử', ic: 'electron', mau: '#b87333',
    ds: ['cay-bac', 'guong-bac', 'cu-hno3', 'tac-ke-hoa', 'xu-bac', 'zn-hcl', 'kmno4-gly', 'thermite', 'na-cl2', 'chai-xanh', 'den-giao-thong', 'tim-gali', 'nui-lua-crom', 'may-tim', 'mg-lua', 'mg-dakho', 'bui-nhui'],
    banChat: 'Phản ứng có electron chuyển từ chất này sang chất kia.',
    coChe: 'Chất khử nhường electron (bị oxi hóa), chất oxi hóa nhận electron (bị khử). Hai việc luôn đi cùng nhau, và không nhất thiết phải có oxi.',
    doiThuong: 'Sắt gỉ, táo cắt để lâu bị thâm, pin trong điều khiển đều là oxi hóa – khử.',
    thay: 'Mất electron là oxi hóa, được electron là khử. Tôi mất kiên nhẫn thì là... bị em oxi hóa.',
    manh: 'Mảnh oxi hóa – khử! Nhìn kìa, nó còn lấp lánh như cây bạc.',
    nguon: ['os4-2', 'wiscCayBac'],
    hoi: [
      { h: 'Trong phản ứng oxi hóa – khử, thứ gì chạy từ chất này sang chất kia hả anh?',
        d: ['Electron', 'Proton', 'Nguyên tử oxi'],
        g: 'Hạt mang điện âm, nhẹ nhất trong nguyên tử.',
        v: 'Oxi hóa là mất electron, khử là nhận electron. Tên có chữ "oxi" nhưng nhiều phản ứng loại này chẳng cần oxi.' },
      { h: 'Thả dây đồng vào dung dịch bạc nitrat, sao lại mọc ra "cây bạc"?',
        d: ['Đồng nhường electron, ion bạc nhận lấy thành bạc kim loại', 'Đồng nhận electron từ ion bạc rồi biến thành bạc', 'Bạc nitrat gặp kim loại lạnh nên đông lại trên dây'],
        g: 'Đồng hoạt động hơn bạc.',
        v: 'Cu + 2Ag⁺ → Cu²⁺ + 2Ag. Đồng tan thành ion (dung dịch ngả xanh), ion bạc nhận electron thành bạc kim loại.' }
    ]
  },
  {
    id: 'chay', ten: 'Cháy và nổ', ic: 'no', mau: '#e0782a',
    ds: ['dau-chay', 'dau-nuoc', 'no-bui', 'bong-h2', 'bong-ho', 'h2-chai', 'con-vu', 'keo-gao', 'cau-vong-metanol', 'bong-metan', 'tien-khong-chay', 'flash', 'ni3', 'cho-sua', 'hop-bay', 'bui-nhui', 'mg-lua', 'mg-dakho', 'zn-hcl-lua', 'ran-pharaoh', 'ran-den'],
    banChat: 'Cháy là oxi hóa nhanh, tỏa nhiệt và phát sáng. Nổ là cháy cực nhanh, khí nóng giãn nở đột ngột.',
    coChe: 'Lửa cần đủ ba thứ: chất cháy, oxi, nhiệt (tam giác lửa). Bột càng mịn càng tiếp xúc nhiều với oxi, cháy càng nhanh, có khi thành nổ.',
    doiThuong: 'Bếp gas, động cơ xe; nhà máy bột mì, đường phải phòng chống nổ bụi.',
    thay: 'Muốn dập lửa thì bỏ một cạnh của tam giác lửa. Muốn bị tôi mắng thì thêm cạnh thứ tư: làm bừa.',
    manh: 'Mảnh cháy nổ! Hơi xém mép, nhưng vẫn đọc được.',
    nguon: ['rscChuaChay', 'os12-2', 'rscBui'],
    hoi: [
      { h: 'Muốn có lửa thì cần đủ ba thứ gì hả anh?',
        d: ['Chất cháy, oxi và nhiệt', 'Chất cháy, khí CO₂ và nhiệt', 'Chất cháy, nước và oxi'],
        g: 'Bỏ một thứ đi là lửa tắt. Bình chữa cháy làm đúng việc đó.',
        v: 'Đó là tam giác lửa. Phủ cát hay CO₂ là cắt oxi, làm mát là hạ nhiệt, khóa van gas là bỏ chất cháy. Bỏ một cạnh, lửa tắt.' },
      { h: 'Đống bột mì chỉ cháy âm ỉ, sao bụi bột mì bay mù mịt lại nổ được?',
        d: ['Hạt bụi nhỏ có tổng bề mặt tiếp xúc oxi cực lớn', 'Bột mì bay lên thì biến thành chất khác dễ nổ', 'Bụi bay lên cao, nơi không khí có nhiều oxi hơn'],
        g: 'Cùng một lượng bột, chia càng nhỏ thì bề mặt càng...',
        v: 'Chia nhỏ chất rắn làm tăng diện tích bề mặt nên phản ứng nhanh hơn nhiều. Bụi bột cháy lan tức thì, khí nóng giãn ra thành vụ nổ.' }
    ]
  },
  {
    id: 'mau', ten: 'Màu ngọn lửa', ic: 'mau', mau: '#d43a5c',
    ds: ['lua-li', 'lua-na', 'lua-k', 'lua-sr', 'lua-cu', 'lua-ba', 'k-nuoc', 'cau-vong-metanol'],
    banChat: 'Mỗi kim loại nhuộm ngọn lửa một màu riêng, như chữ ký.',
    coChe: 'Nhiệt đẩy electron lên mức năng lượng cao; khi rơi về, electron phát ánh sáng có năng lượng đúng bằng phần chênh lệch. Mỗi nguyên tố có bộ vạch phổ riêng.',
    doiThuong: 'Pháo hoa nhiều màu; nồi canh mặn trào ra làm ngọn lửa bếp gas ngả vàng vì natri.',
    thay: 'Natri vàng, kali tím hoa cà, stronti đỏ thẫm, đồng xanh lục. Lửa cũng có thẻ căn cước.',
    manh: 'Mảnh màu lửa! Nó đổi màu theo góc nhìn kìa... hay tôi cần thay kính?',
    nguon: ['os6-1', 'os6-2', 'rscLua'],
    hoi: [
      { h: 'Sao muối đồng cháy xanh lục mà muối stronti lại cháy đỏ thẫm?',
        d: ['Mỗi nguyên tố có bộ mức năng lượng electron riêng', 'Màu lửa chính là màu của muối khi còn ở dạng bột', 'Muối nào cháy nóng hơn thì ngọn lửa ngả sang đỏ hơn'],
        g: 'Đồng sunfat màu xanh lam, nhưng lửa của nó lại xanh lục. Vậy màu lửa không do màu muối.',
        v: 'Electron bị kích thích nhảy lên mức cao rồi rơi về, phát ánh sáng có năng lượng xác định. Mỗi nguyên tố có bộ vạch phổ riêng.' },
      { h: 'Muốn ngọn lửa đỏ thẫm thì rắc muối của kim loại nào?',
        d: ['Stronti', 'Natri', 'Đồng'],
        g: 'Natri cho lửa vàng, đồng cho lửa xanh lục.',
        v: 'Stronti cho lửa đỏ thẫm, natri vàng cam, kali tím hoa cà, đồng xanh lục, bari xanh lá nhạt.' }
    ]
  },
  {
    id: 'tan', ten: 'Tan và kết tủa', ic: 'ketTua', mau: '#d4a72c',
    ds: ['pbi2', 'mua-vang', 'vuon-lam', 'vuon-cam', 'vuon-do', 'dong-ho-halloween', 'bang-nong', 'vo-cam'],
    banChat: 'Chất tan vào nước được, rồi lại tách ra thành chất rắn khi gặp "bạn" hợp hoặc khi quá đậm đặc.',
    coChe: 'Hai ion gặp nhau tạo chất không tan thì kết tủa. Dung dịch quá bão hòa chỉ chờ một mầm tinh thể là kết tinh ào ạt, và kết tinh thì tỏa nhiệt.',
    doiThuong: 'Mật ong để lâu bị "lại đường"; cặn trắng trong ấm đun nước là canxi cacbonat kết tủa.',
    thay: 'Tinh thể chì iođua lấp lánh đẹp lắm. Đẹp nhưng chì độc, cấm liếm!',
    manh: 'Mảnh kết tủa! Nó vừa rơi tõm xuống đáy... à không, vào bản đồ rồi.',
    nguon: ['os4-2', 'rscMuaVang', 'rscBangNong'],
    hoi: [
      { h: 'Trộn hai dung dịch trong veo, sao bỗng có "mưa vàng" lơ lửng?',
        d: ['Ion chì gặp ion iođua tạo chất rắn không tan màu vàng', 'Hai chất lỏng không hòa vào nhau nên tách thành lớp', 'Kali trong dung dịch cháy chậm, để lại bụi màu vàng'],
        g: 'Hai dung dịch trong suốt, nhưng sản phẩm thì không tan.',
        v: 'Pb²⁺ + 2I⁻ → PbI₂ (rắn, vàng). Chì iođua tan nhiều hơn khi nóng; nguội đi thì kết tinh lại thành vảy lấp lánh.' },
      { h: 'Băng nóng: chạm nhẹ là dung dịch đông cứng ngay mà còn ấm lên. Sao vậy anh?',
        d: ['Dung dịch quá bão hòa kết tinh ngay, kết tinh tỏa nhiệt', 'Ngón tay truyền nhiệt vào làm cả khối nóng lên', 'Chất tan phản ứng với không khí lọt vào, sinh ra nhiệt'],
        g: 'Dung dịch đang chứa nhiều chất tan hơn mức nó "nên" chứa.',
        v: 'Natri axetat quá bão hòa rất kém bền. Một tinh thể mồi là đủ khởi đầu kết tinh; nhiệt kết tinh tỏa ra nên khối "băng" ấm.' }
    ]
  },
  {
    id: 'phuc', ten: 'Phức chất và cân bằng', ic: 'phuc', mau: '#3f6fc4',
    ds: ['coban-hcl', 'coban-nong', 'cu-nh3', 'cu-hcl', 'coc-ma-thuat', 'guong-bac'],
    banChat: 'Ion kim loại có những "người bạn" bám quanh, gọi là phối tử. Đổi bạn là đổi màu.',
    coChe: 'Phối tử như H₂O, Cl⁻, NH₃ bám vào ion kim loại; mỗi phức hấp thụ ánh sáng khác nhau. Thêm chất hay đổi nhiệt độ thì cân bằng dịch chuyển (nguyên lí Le Chatelier).',
    doiThuong: 'Hemoglobin chở oxi trong máu là phức của sắt.',
    thay: 'Coban hồng khi nhiều nước, xanh khi nhiều clorua. Đổi phe còn nhanh hơn cổ động viên.',
    manh: 'Mảnh phức chất! Màu xanh đậm này, chắc có amoniac đi kèm.',
    nguon: ['os19-2', 'os13-3', 'rscCoban', 'rscCuNH3'],
    hoi: [
      { h: 'Coban clorua đang hồng, thêm axit HCl lại hóa xanh lam. Vì sao?',
        d: ['Thêm Cl⁻ đẩy cân bằng sang phức clorua màu lam', 'Axit biến coban thành một kim loại khác màu xanh', 'Ion H⁺ trong axit vốn có màu xanh lam nhạt'],
        g: 'Thêm một chất vào cân bằng thì cân bằng tìm cách "tiêu" bớt chất đó.',
        v: '[Co(H₂O)₆]²⁺ (hồng) + 4Cl⁻ ⇌ [CoCl₄]²⁻ (lam) + 6H₂O. Thêm Cl⁻ thì cân bằng dịch sang phải; thêm nước lại về hồng.' },
      { h: 'Thêm amoniac vào dung dịch đồng, sao màu xanh lam đậm hẳn lên?',
        d: ['NH₃ thế chỗ nước quanh ion đồng, tạo phức màu đậm', 'Amoniac làm bay hơi bớt nước nên dung dịch đặc lại', 'Amoniac vốn có màu xanh, cộng thêm vào màu đồng'],
        g: 'Thứ bám quanh ion kim loại quyết định màu của nó.',
        v: 'Phức đồng–amoniac hấp thụ ánh sáng khác phức cũ nên có màu lam rất đậm; thêm axit thì đảo ngược.' }
    ]
  },
  {
    id: 'quang', ten: 'Phát quang', ic: 'phatQuang', mau: '#3fbf8f',
    ds: ['luminol', 'que-do', 'que-cam', 'que-lam', 'huynh-quang'],
    banChat: 'Ánh sáng "lạnh": phân tử được kích thích rồi nhả năng lượng thành ánh sáng, không cần nóng.',
    coChe: 'Trong que phát sáng, phản ứng tạo CO₂ ở trạng thái kích thích; năng lượng truyền sang chất màu huỳnh quang và chất này phát sáng. Huỳnh quang thì kích thích bằng tia UV.',
    doiThuong: 'Que phát sáng, đom đóm, nước tonic phát xanh dưới đèn UV.',
    thay: 'Đom đóm làm trò này từ lâu lắm rồi. Mình chỉ đang học lại thôi.',
    manh: 'Mảnh phát quang! Tắt đèn đi, nó tự sáng đấy... đùa thôi, giấy thì không sáng.',
    nguon: ['rscQue', 'rscLuminol', 'rscHuynhQuang'],
    hoi: [
      { h: 'Que phát sáng sáng lên mà không nóng. Ánh sáng ấy từ đâu ra?',
        d: ['Phân tử bị kích thích nhả năng lượng ra thành ánh sáng', 'Que hút ánh nắng ban ngày rồi về đêm từ từ nhả ra', 'Chất lỏng bên trong cháy rất chậm nên không nóng'],
        g: 'Năng lượng của phản ứng không thoát ra thành nhiệt mà thành...',
        v: 'Phản ứng sinh CO₂ ở trạng thái kích thích; năng lượng truyền cho chất màu huỳnh quang, chất này phát ra ánh sáng.' },
      { h: 'Ngâm que phát sáng vào nước đá thì sao nó mờ đi?',
        d: ['Lạnh làm phản ứng chậm lại, mỗi giây ít ánh sáng hơn', 'Nước đá hút bớt ánh sáng truyền ra qua thành ống', 'Lạnh làm hóa chất trong que đông cứng, không trộn được'],
        g: 'Nhiệt độ ảnh hưởng thế nào tới tốc độ phản ứng?',
        v: 'Nhiệt độ thấp làm phản ứng chậm nên ánh sáng yếu đi. Ngâm vào nước ấm thì sáng lại.' }
    ]
  },
  {
    id: 'dongho', ten: 'Đồng hồ và dao động', ic: 'song', mau: '#4a4f9a',
    ds: ['dong-ho-iod', 'dong-ho-halloween', 'briggs', 'bz', 'chai-xanh', 'den-giao-thong'],
    banChat: 'Phản ứng "canh giờ": im lặng một lúc rồi đổi màu đột ngột, hoặc đổi màu qua lại nhiều lần.',
    coChe: 'Đồng hồ: một chất "canh cửa" ăn hết sản phẩm cho tới khi chính nó cạn. Dao động: chất trung gian lúc tăng lúc giảm theo nhịp, kéo màu đổi qua lại.',
    doiThuong: 'Trong giờ học, người ta dùng đồng hồ iot để đo tốc độ phản ứng bằng đồng hồ bấm giây.',
    thay: 'Đồng hồ iot đổi màu đúng giây. Chính xác hơn cả cái đồng hồ trên tường phòng tôi.',
    manh: 'Mảnh đồng hồ! Nó tích tắc... à không, tim tôi đập vì vui đấy.',
    nguon: ['purdueIod', 'rscBZ', 'ruoffBZ'],
    hoi: [
      { h: 'Đồng hồ iot: sao im re mấy giây rồi bỗng đen sì một phát?',
        d: ['Bisulfit khử iot đến khi cạn, rồi iot gặp tinh bột hóa xanh đen', 'Tinh bột cần vài giây ngấm nước rồi mới đổi màu đen', 'Iot chỉ sinh ra khi cốc đã hút đủ oxi từ không khí'],
        g: 'Có một chất đứng canh; chừng nào nó còn thì iot chưa xuất hiện.',
        v: 'Bisulfit khử iot ngay khi iot vừa sinh ra. Đến lúc bisulfit hết, iot tích lại và tạo màu xanh đen với tinh bột, đột ngột.' },
      { h: 'Phản ứng BZ đổi đỏ sang xanh rồi lại đỏ, nhiều lần. Vì sao?',
        d: ['Chỉ thị chứa sắt bị oxi hóa rồi bị khử qua lại theo nhịp', 'Hai lớp chất lỏng khác màu cứ đảo lên đảo xuống', 'Chất màu bị phân hủy dần rồi tự tạo lại từ không khí'],
        g: 'Màu đỏ và màu xanh là hai dạng của cùng một chất chứa sắt.',
        v: 'Bromat oxi hóa ferroin đỏ thành dạng sắt(III) xanh lam; bromua sinh ra kìm phản ứng lại nên màu quay về đỏ. Cứ thế lặp đến khi hết chất.' }
    ]
  }
];

/* Thầy Vinh nói một câu theo vùng sau khi em khám phá phản ứng mới (đóng thẻ thì nói, không phải lần nào cũng nói).
   Câu nói chỉ dùng kiến thức chung, không có số liệu. */
const NOI_VUNG = {
  kiem: ['Kim loại kiềm phải ngâm trong dầu. Để ngoài không khí là nó xỉn ngay.', 'Thấy chưa? Một electron lớp ngoài thôi mà quậy cả cốc nước.', 'Natri mềm tới mức cắt bằng dao được. Nhưng cấm cầm tay!'],
  axit: ['Đổi màu đẹp chưa? Chất chỉ thị là cái máy đo pH rẻ nhất thế giới.', 'Axit thì chua, bazơ thì nhờn tay. Nhưng tuyệt đối không nếm để thử!', 'Trung hòa xong nhớ đo lại pH. Mắt nhìn có khi lừa em đấy.'],
  khi: ['Khí không màu không có nghĩa là vô hại. Cứ mở cửa cho thoáng.', 'Bọt sủi ào ào thế kia là khí đang vội ra ngoài đấy.', 'Khí nóng thì giãn, khí lạnh thì co. Bóng bay để tủ lạnh sẽ xẹp bớt.'],
  nhiet: ['Cốc nóng lên là tỏa nhiệt, lạnh đi là thu nhiệt. Đừng sờ tay không!', 'Túi chườm lạnh tức thì cũng chạy bằng quá trình thu nhiệt đấy.', 'Năng lượng không tự mất đi, chỉ chuyền từ chỗ này sang chỗ khác. Như chuyền bóng.'],
  xt: ['Xúc tác như tiền vệ kiến tạo: không ghi bàn mà trận nào cũng cần.', 'Gan em cũng có men phân hủy H₂O₂ đấy. Cơ thể là phòng lab xịn nhất.', 'Xúc tác làm xong vẫn còn nguyên. Ước gì cà phê của tôi cũng thế.'],
  oxh: ['Một bên cho electron, một bên nhận. Có người chuyền mới có người nhận bóng.', 'Sắt gỉ, táo thâm, pin chạy: đều là oxi hóa – khử cả.', 'Kim loại mạnh đẩy kim loại yếu ra khỏi muối. Luật rừng đấy em.'],
  chay: ['Nhiều vụ nổ là cháy nhanh tới mức khí nóng không kịp thoát ra.', 'Chảo dầu bốc cháy thì úp vung, tuyệt đối không đổ nước!', 'Tôi đã dặn gì nhỉ? Đừng. Làm. Nổ. Gì. Cả. Thôi, ghi chép vào.'],
  mau: ['Pháo hoa rực rỡ là nhờ muối kim loại đấy. Mỗi nguyên tố một màu.', 'Đèn đường vàng cam ngày xưa là đèn hơi natri. Vẫn cái màu vàng ấy.', 'Nhìn màu lửa đoán nguyên tố. Thám tử cũng chỉ giỏi tới thế thôi.'],
  tan: ['Cặn trắng trong ấm đun nước chính là canxi cacbonat kết tủa đấy.', 'Hai dung dịch trong veo gặp nhau ra chất rắn. Như ảo thuật, mà là hóa học.', 'Muốn tinh thể to đẹp thì để nguội thật chậm. Vội là ra bột.'],
  phuc: ['Cân bằng như cái bập bênh: thêm bên này là nó nghiêng về bên kia.', 'Máu đỏ là nhờ phức sắt trong hemoglobin. Phức chất ở ngay trong người em.', 'Đổi phối tử là đổi màu. Ion kim loại cũng thay áo như cầu thủ đổi đội.'],
  quang: ['Đom đóm cũng phát sáng bằng phản ứng hóa học. Ánh sáng lạnh đấy.', 'Tắt đèn đi mới thấy đẹp. Mà nhớ bật lại trước khi đi lại!', 'Luminol giúp tìm vết máu đã lau. Phim trinh thám không bịa đâu.'],
  dongho: ['Phản ứng còn biết đếm giờ! Tôi thì chưa đúng giờ bao giờ.', 'Đồng hồ iot đổi màu đột ngột vì chất "lính gác" vừa hết.', 'Phản ứng dao động từng bị chê là không thể có. Rồi người ta phải tin.']
};
VUNG.forEach((v) => { v.noi = NOI_VUNG[v.id] || []; });

/* lời kể theo mốc (thầy nói khi ghép đủ số mảnh) */
const TRUYEN = {
  chaoGS: 'À, em đến rồi. Thấy vòng tròn quanh đồng hồ chứ? Đó là chỗ treo bản đồ Sphaera Chemica của tôi... trước khi nó nổ thành 12 mảnh.',
  likoGS: 'Thầy tự làm nổ đấy ạ! Em nhặt đủ 12 mảnh rồi. Anh trả lời được câu "tại sao" của em thì em trả từng mảnh!',
  moc: {
    3: 'Ba mảnh rồi. Mép bản đồ có dòng chữ "Sphaera Chemica". Tên tôi tự đặt đấy, hay chứ?',
    6: 'Nửa bản đồ! Ơ, giữa bản đồ vẽ một cánh cửa? Tôi... không nhớ đã vẽ nó.',
    9: 'Chín mảnh. Có mũi tên chỉ xuống dưới sàn. Không, phòng tôi không có tầng hầm nào hết. Đừng hỏi.',
    12: 'Đủ 12 mảnh! Thôi được, tôi thú thật: bản đồ chỉ đường tới Trạm thử nghiệm. Đi theo tôi. Và KHÔNG chạm vào nút đỏ.'
  },
  likoMoc12: 'Trạm thử nghiệm! Em đi với! Em hứa không chạm nút đỏ... chắc vậy.',
  likoHoi: ['Em hỏi nhé!', 'Câu này khó nè!', 'Đúng thì em trả mảnh bản đồ!'],
  likoDung: ['Đúng rồi! Anh giỏi quá!', 'Hay quá! Mảnh này của anh!', 'A ha, ra là vậy!'],
  likoSai: ['Hông phải đâu anh ơi...', 'Sai rồi, nhưng em cho anh đoán lại!', 'Hừm, em nghĩ không phải.'],
  likoChuaHoi: 'Em chưa có câu hỏi mới. Anh làm thêm thí nghiệm đi, em tò mò lắm!'
};

/* nhiệm vụ mới gắn với bản đồ (tiến độ tính ở che-tao.js: manh, hoiDung, vungMo) */
NHIEM_VU.push(
  { id: 'bd-1', ai: 'vinh', ten: 'Mảnh đầu tiên', de: 'Ghép 1 mảnh bản đồ Sphaera Chemica.', dk: { k: 'manh', so: 1 }, thuong: { diem: 80 } },
  { id: 'bd-6', ai: 'vinh', ten: 'Nửa tấm bản đồ', de: 'Ghép 6 mảnh bản đồ.', dk: { k: 'manh', so: 6 }, thuong: { diem: 200 } },
  { id: 'bd-12', ai: 'vinh', ten: 'Sphaera Chemica', de: 'Ghép đủ 12 mảnh bản đồ.', dk: { k: 'manh', so: 12 }, thuong: { diem: 500 } },
  { id: 'lk-hoi3', ai: 'liko', ten: 'Anh biết tuốt', de: 'Trả lời đúng ngay lần đầu 3 câu hỏi của Liko.', dk: { k: 'hoiDung', so: 3 }, thuong: { diem: 120 } },
  { id: 'bk-12', ai: 'vinh', an: true, ten: 'Mọt sách', goiY: 'Mở mọi trang bách khoa.', de: 'Mở đủ 12 trang bách khoa trên bản đồ.', dk: { k: 'vungMo', so: 12 }, thuong: { diem: 150 } }
);
