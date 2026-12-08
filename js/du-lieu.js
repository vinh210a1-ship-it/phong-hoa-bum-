/* =========================================================================
   PHÒNG HÓA BÙM! — DỮ LIỆU
   Chất, phản ứng, sự cố, dụng cụ cấp cứu, câu mắng của Tiến sĩ Bảo Hộ.
   Nhãn nguồn: A = đã đọc trang nguồn; A-abs = chỉ đọc tóm tắt; B = nguồn thứ cấp;
   G = suy luận/kiến thức chuẩn của Claude, không phải số đo.
   Hiệu ứng trong game được PHÓNG ĐẠI có chủ ý. Không ghi lượng chất của phản ứng nguy hiểm.
   ========================================================================= */

const NGUON = {
  chemguide: { ten: 'Chemguide: kim loại nhóm 1 với nước', url: 'https://chemguide.co.uk/inorganic/group1/reacth2o.html' },
  coX818: { ten: 'ĐH Colorado, demo X818: kim loại kiềm + nước', url: 'https://www.colorado.edu/lab/lecture-demo-manual/x818-periodic-trends-alkali-metals-water' },
  mason2015: { ten: 'Mason và cs., Nature Chemistry 7:250–254 (2015) (chỉ đọc tóm tắt)', url: 'https://doi.org/10.1038/nchem.2161' },
  frostburg: { ten: 'ĐH Frostburg: vì sao luôn đổ axit vào nước', url: 'https://antoine.frostburg.edu/chem/senese/101/safety/faq/always-add-acid.shtml' },
  stanfordH2SO4: { ten: 'Stanford EHS: phiếu an toàn axit sulfuric', url: 'https://web.stanford.edu/dept/EHS/cgi-bin/lcst/lcss/lcss82.html' },
  rscDuong: { ten: 'RSC: than hóa đường bằng H₂SO₄ đặc (2007)', url: 'https://edu.rsc.org/exhibition-chemistry/the-dehydration-of-sucrose/2020073.article' },
  wiscVoi: { ten: 'ĐH Wisconsin: kem đánh răng voi', url: 'https://demolab.chem.wisc.edu/kinetics-elephants-toothpaste/' },
  carolinaVoi: { ten: 'Carolina: kem đánh răng voi, bản lớp học', url: 'https://knowledge.carolina.com/carolina-essentials/elephant-toothpaste/' },
  rscThanDen: { ten: 'RSC: thần đèn trong chai (2018)', url: 'https://edu.rsc.org/exhibition-chemistry/the-genie-in-the-bottle/3009156.article' },
  coX860: { ten: 'ĐH Colorado, demo X860: glycerol + KMnO₄', url: 'https://www.colorado.edu/lab/lecture-demo-manual/x860-oxidation-glycerol-permanganate' },
  coS128: { ten: 'ĐH Colorado, demo S128: Al + I₂', url: 'https://www.colorado.edu/lab/lecture-demo-manual/general-reactions/s128-chemical-rxns-synthesis-2als-3i2s-2ali3s' },
  rscThermite: { ten: 'RSC: phản ứng thermite', url: 'https://edu.rsc.org/experiments/the-thermite-reaction-between-aluminium-and-ironiii-oxide/724.article' },
  nsta: { ten: 'NSTA: các thí nghiệm không nên làm ở trường phổ thông', url: 'https://www.nsta.org/sites/default/files/NSTA-Safety-Issue-Paper_Chemistry-Demonstrations-That-Should-Not-Be-Done-in-the-K%E2%80%9312-Instructional-Space_FINAL.pdf' },
  coX862: { ten: 'ĐH Colorado, demo X862: Mg cháy trong đá khô', url: 'https://www.colorado.edu/lab/lecture-demo-manual/x862-burning-magnesium-and-dry-ice' },
  wiscMg: { ten: 'ĐH Wisconsin: dập lửa magie (nước, CO₂, cát)', url: 'https://demolab.chem.wisc.edu/groups-ia-iia-and-iiib-12-and-13-extinguishing-a-magnesium-fire/' },
  cambridgeDau: { ten: 'Sở Cứu hỏa Cambridge (2023): cháy chảo dầu', url: 'https://www.cambridgema.gov/cfd/News/2023/05/cookingfiresafety' },
  waJavel: { ten: 'Sở Y tế bang Washington: nguy hiểm khi trộn Javel', url: 'https://doh.wa.gov/community-and-environment/contaminants/bleach-mixing-dangers' },
  wiscCu: { ten: 'ĐH Wisconsin: axit nitric tác dụng với đồng', url: 'https://demolab.chem.wisc.edu/acids-and-bases-nitric-acid-acts-on-copper/' },
  wikiMentos: { ten: 'Wikipedia: Soda geyser (Mentos + nước ngọt)', url: 'https://en.wikipedia.org/wiki/Soda_geyser' },
  rscBapCai: { ten: 'RSC tiểu học: cầu vồng bắp cải tím', url: 'https://edu.rsc.org/primary-science/red-cabbage-rainbows/4011608.article' },
  rscLuminol: { ten: 'RSC: phát sáng hóa học của luminol (2010)', url: 'https://edu.rsc.org/exhibition-chemistry/chemiluminescence-the-oxidation-of-luminol/2020040.article' },
  rscLua: { ten: 'RSC: màu ngọn lửa', url: 'https://edu.rsc.org/resources/flame-colours-a-demonstration/760.article' },
  rscBui: { ten: 'RSC: nổ bụi đường bột, bột ngô', url: 'https://edu.rsc.org/exhibition-chemistry/dust-explosions-with-icing-sugar-and-other-combustible-powders/4016400.article' },
  coS140: { ten: 'ĐH Colorado, demo S140: bóng H₂ và He', url: 'https://www.colorado.edu/lab/lecture-demo-manual/general-reactions/s140-chemical-rxns-combustion-h2-and-he-balloon-explosions' },
  wiscH2O2: { ten: 'ĐH Wisconsin: bóng H₂ + O₂ nổ', url: 'https://demolab.chem.wisc.edu/stoichiometry-explosive-reaction-of-hydrogen-and-oxygen/' },
  rscKeo: { ten: 'RSC: kẹo dẻo gào thét (2021)', url: 'https://edu.rsc.org/exhibition-chemistry/the-screaming-jelly-baby/4012799.article' },
  rscVu: { ten: 'RSC: chai "vù" (whoosh bottle)', url: 'https://edu.rsc.org/experiments/the-whoosh-bottle-demonstration/708.article' },
  oshaBinh: { ten: 'OSHA: các loại bình chữa cháy', url: 'https://www.osha.gov/etools/evacuation-plans-procedures/emergency-standards/portable-extinguishers/about' },
  umnD: { ten: 'ĐH Minnesota: bình chữa cháy lớp D', url: 'https://hsrm.umn.edu/fire-extinguishers-class-d' },
  berkeleyBinh: { ten: 'UC Berkeley EHS: chọn đúng bình chữa cháy', url: 'https://ehs.berkeley.edu/using-right-type-fire-extinguisher' },
  lniMat: { ten: 'Sở Lao động bang Washington: vòi rửa mắt khẩn cấp', url: 'https://lni.wa.gov/safety-health/safety-topics/topics/eyewash' },
  kienThuc: { ten: 'Kiến thức hóa học chuẩn (Claude, chưa tra trang riêng)', url: '' }
};

/* Nhóm chất trên kệ */
const NHOM = [
  { id: 'kl', ten: 'Kim loại' },
  { id: 'ab', ten: 'Axit · Bazơ' },
  { id: 'oh', ten: 'Oxy hóa · Xúc tác' },
  { id: 'bep', ten: 'Nhà bếp' },
  { id: 'mau', ten: 'Muối màu lửa' },
  { id: 'khi', ten: 'Khí · Đá khô' }
];

/* Chất. mau = màu dung dịch/vật; loai: long | ran | kl (kim loại) | khi | bot
   khoa: điều kiện mở khóa (phản ứng đã khám phá, hoặc số khám phá tối thiểu) */
const CHAT = [
  // Kim loại
  { id: 'li', ct: 'Li', ten: 'Liti', nhom: 'kl', loai: 'kl', mau: '#d9dde6' },
  { id: 'na', ct: 'Na', ten: 'Natri', nhom: 'kl', loai: 'kl', mau: '#e9e4d3' },
  { id: 'k', ct: 'K', ten: 'Kali', nhom: 'kl', loai: 'kl', mau: '#e3dcef' },
  { id: 'rb', ct: 'Rb', ten: 'Rubiđi', nhom: 'kl', loai: 'kl', mau: '#efd9d9', khoa: { pu: 'k-nuoc', ghi: 'Thả Kali vào nước trước đã' } },
  { id: 'cs', ct: 'Cs', ten: 'Xesi', nhom: 'kl', loai: 'kl', mau: '#f3e2a6', khoa: { pu: 'rb-nuoc', ghi: 'Sống sót qua Rubiđi trước đã' } },
  { id: 'mg', ct: 'Mg', ten: 'Dải magie', nhom: 'kl', loai: 'kl', mau: '#cfd6de' },
  { id: 'al', ct: 'Al', ten: 'Bột nhôm', nhom: 'kl', loai: 'bot', mau: '#c4ccd6' },
  { id: 'fe2o3', ct: 'Fe₂O₃', ten: 'Bột gỉ sắt', nhom: 'kl', loai: 'bot', mau: '#b5452b', khoa: { pu: 'mg-lua', ghi: 'Đốt dải magie trước để có mồi lửa' } },
  { id: 'cu', ct: 'Cu', ten: 'Dây đồng', nhom: 'kl', loai: 'kl', mau: '#d27a3e' },
  { id: 'zn', ct: 'Zn', ten: 'Kẽm hạt', nhom: 'kl', loai: 'kl', mau: '#b8c2c9' },
  // Axit bazơ
  { id: 'h2so4', ct: 'H₂SO₄', ten: 'Axit sulfuric đặc', nhom: 'ab', loai: 'long', mau: '#f4f0c8' },
  { id: 'hcl', ct: 'HCl', ten: 'Axit clohiđric', nhom: 'ab', loai: 'long', mau: '#e6f6d8' },
  { id: 'hno3', ct: 'HNO₃', ten: 'Axit nitric đặc', nhom: 'ab', loai: 'long', mau: '#fbf1c4' },
  { id: 'naoh', ct: 'NaOH', ten: 'Xút ăn da', nhom: 'ab', loai: 'long', mau: '#eef3ff' },
  { id: 'nh3', ct: 'NH₃', ten: 'Nước amoniac', nhom: 'ab', loai: 'long', mau: '#e9f7ff' },
  { id: 'phenol', ct: 'PP', ten: 'Phenolphtalein', nhom: 'ab', loai: 'long', mau: '#f7f7f7' },
  // Oxy hóa, xúc tác
  { id: 'h2o2', ct: 'H₂O₂', ten: 'Oxy già 30%', nhom: 'oh', loai: 'long', mau: '#e4f4ff' },
  { id: 'ki', ct: 'KI', ten: 'Kali iođua', nhom: 'oh', loai: 'bot', mau: '#fff6e0' },
  { id: 'mno2', ct: 'MnO₂', ten: 'Mangan đioxit', nhom: 'oh', loai: 'bot', mau: '#3b3434' },
  { id: 'kmno4', ct: 'KMnO₄', ten: 'Thuốc tím', nhom: 'oh', loai: 'bot', mau: '#8a1fa8' },
  { id: 'kclo3', ct: 'KClO₃', ten: 'Kali clorat', nhom: 'oh', loai: 'bot', mau: '#f2f2f2', khoa: { so: 6, ghi: 'Khám phá đủ 6 phản ứng' } },
  { id: 'i2', ct: 'I₂', ten: 'Iốt tinh thể', nhom: 'oh', loai: 'bot', mau: '#4b2a52' },
  { id: 'luminol', ct: 'Lum', ten: 'Luminol', nhom: 'oh', loai: 'long', mau: '#f3f7d0' },
  // Nhà bếp
  { id: 'nuoc', ct: 'H₂O', ten: 'Nước', nhom: 'bep', loai: 'long', mau: '#6cc8ff' },
  { id: 'duong', ct: 'Đường', ten: 'Đường cát', nhom: 'bep', loai: 'bot', mau: '#fffaf0' },
  { id: 'soda', ct: 'NaHCO₃', ten: 'Baking soda', nhom: 'bep', loai: 'bot', mau: '#ffffff' },
  { id: 'giam', ct: 'Giấm', ten: 'Giấm ăn', nhom: 'bep', loai: 'long', mau: '#fff3d6' },
  { id: 'dau', ct: 'Dầu', ten: 'Dầu ăn', nhom: 'bep', loai: 'long', mau: '#ffd23f' },
  { id: 'xaphong', ct: 'Xà bông', ten: 'Nước rửa chén', nhom: 'bep', loai: 'long', mau: '#9be36b' },
  { id: 'men', ct: 'Men', ten: 'Men nở', nhom: 'bep', loai: 'bot', mau: '#e8cf9a' },
  { id: 'bapcai', ct: 'Bắp cải', ten: 'Nước bắp cải tím', nhom: 'bep', loai: 'long', mau: '#7b3fb0' },
  { id: 'mentos', ct: 'Mentos', ten: 'Kẹo Mentos', nhom: 'bep', loai: 'ran', mau: '#ffffff' },
  { id: 'coca', ct: 'Ngọt', ten: 'Nước ngọt có ga', nhom: 'bep', loai: 'long', mau: '#5a2d14' },
  { id: 'botmi', ct: 'Bột mì', ten: 'Bột mì', nhom: 'bep', loai: 'bot', mau: '#fbf3e2' },
  { id: 'javel', ct: 'Javel', ten: 'Nước tẩy Javel', nhom: 'bep', loai: 'long', mau: '#f6ffd9' },
  { id: 'keo', ct: 'Kẹo dẻo', ten: 'Kẹo dẻo', nhom: 'bep', loai: 'ran', mau: '#ff4f8b' },
  { id: 'glycerin', ct: 'Glyxerin', ten: 'Glyxerin', nhom: 'bep', loai: 'long', mau: '#f5f8ff' },
  { id: 'con', ct: 'Cồn', ten: 'Cồn etanol', nhom: 'bep', loai: 'long', mau: '#eaf7ff' },
  // Muối màu lửa
  { id: 'licl', ct: 'LiCl', ten: 'Liti clorua', nhom: 'mau', loai: 'bot', mau: '#ffd0d0', lua: '#ff2a4a' },
  { id: 'nacl', ct: 'NaCl', ten: 'Muối ăn', nhom: 'mau', loai: 'bot', mau: '#ffffff', lua: '#ffa51f' },
  { id: 'kcl', ct: 'KCl', ten: 'Kali clorua', nhom: 'mau', loai: 'bot', mau: '#f3e8ff', lua: '#c58cff' },
  { id: 'srcl2', ct: 'SrCl₂', ten: 'Stronti clorua', nhom: 'mau', loai: 'bot', mau: '#ffe2e8', lua: '#ff1744' },
  { id: 'cucl2', ct: 'CuCl₂', ten: 'Đồng(II) clorua', nhom: 'mau', loai: 'bot', mau: '#4fc3a1', lua: '#1de9b6' },
  { id: 'bacl2', ct: 'BaCl₂', ten: 'Bari clorua', nhom: 'mau', loai: 'bot', mau: '#f0ffe0', lua: '#9cff3a' },
  // Khí
  { id: 'bongh2', ct: 'H₂', ten: 'Bóng bay hiđro', nhom: 'khi', loai: 'khi', mau: '#ff6b9a' },
  { id: 'bongho', ct: 'H₂+O₂', ten: 'Bóng hiđro + oxy', nhom: 'khi', loai: 'khi', mau: '#ffb020', khoa: { pu: 'bong-h2', ghi: 'Đốt bóng hiđro trước đã' } },
  { id: 'daco2', ct: 'CO₂ rắn', ten: 'Đá khô', nhom: 'khi', loai: 'ran', mau: '#f2fbff' }
];

/* Nhóm chứa nước: dùng cho kim loại kiềm (giấm, nước ngọt, nước bắp cải đều có nước) */
const NHOM_NUOC = ['nuoc', 'coca', 'giam', 'bapcai'];

/* Loại sự cố */
const SU_CO = {
  'chay-kim-loai': { ten: 'Cháy kim loại (lớp D)', loai: 'lua', mau: '#ffb020', tang: 0.045,
    dung: 'Phủ cát khô hoặc bột lớp D. Nước, CO₂ và bột ABC đều không dùng được.',
    nguon: ['wiscMg', 'umnD', 'oshaBinh'] },
  'chay-dau': { ten: 'Cháy dầu ăn', loai: 'lua', mau: '#ff7a1a', tang: 0.05,
    dung: 'Đậy kín (chăn chống cháy hoặc nắp), tắt nguồn nhiệt. Tuyệt đối không tạt nước.',
    nguon: ['cambridgeDau', 'berkeleyBinh'] },
  'chay-thuong': { ten: 'Cháy chất thường, cồn', loai: 'lua', mau: '#ff9a2a', tang: 0.04,
    dung: 'Bình CO₂ hoặc bột ABC; đám nhỏ thì chăn chống cháy.',
    nguon: ['oshaBinh', 'berkeleyBinh'] },
  'khi-doc': { ten: 'Khí độc', loai: 'khi', mau: '#c7e04a', tang: 0.035,
    dung: 'Bật tủ hút, mở cửa, ra chỗ thoáng. Không cố "dập" khí.',
    nguon: ['waJavel', 'wiscCu'] },
  'axit-bam': { ten: 'Axit bắn vào mắt, mặt', loai: 'mat', mau: '#fff06a', tang: 0.05,
    dung: 'Rửa mắt bằng nước sạch liên tục 15 phút, rồi vòi sen nếu dính người. Không trung hòa trong mắt.',
    nguon: ['stanfordH2SO4', 'lniMat'] },
  'bot-tran': { ten: 'Bọt, nước ngọt tràn khắp phòng', loai: 'bot', mau: '#ffffff', tang: 0.02,
    dung: 'Không nguy hiểm, chỉ bẩn. Lau.',
    nguon: [] }
};

/* Dụng cụ cấp cứu */
const DUNG_CU = [
  { id: 'co2', ten: 'Bình CO₂' },
  { id: 'abc', ten: 'Bình bột ABC' },
  { id: 'cat', ten: 'Xô cát khô' },
  { id: 'chan', ten: 'Chăn chống cháy' },
  { id: 'nuoc', ten: 'Xô nước' },
  { id: 'ruamat', ten: 'Vòi rửa mắt' },
  { id: 'voisen', ten: 'Vòi sen khẩn cấp' },
  { id: 'tuhut', ten: 'Tủ hút + mở cửa' },
  { id: 'lau', ten: 'Cây lau nhà' }
];

/* Hiệu quả: tot (dập mạnh), duoc (đỡ được), khong (không ăn thua), te (làm tệ hơn) */
const HIEU_QUA = {
  'chay-kim-loai': { cat: 'tot', co2: 'te', nuoc: 'te', abc: 'te', chan: 'khong', voisen: 'te', tuhut: 'khong', lau: 'khong', ruamat: 'khong' },
  'chay-dau': { chan: 'tot', abc: 'duoc', co2: 'duoc', cat: 'duoc', nuoc: 'te', voisen: 'te', tuhut: 'khong', lau: 'khong', ruamat: 'khong' },
  'chay-thuong': { co2: 'tot', abc: 'tot', chan: 'duoc', nuoc: 'duoc', cat: 'duoc', voisen: 'duoc', tuhut: 'khong', lau: 'khong', ruamat: 'khong' },
  'khi-doc': { tuhut: 'tot', co2: 'khong', abc: 'te', nuoc: 'khong', cat: 'khong', chan: 'khong', voisen: 'khong', lau: 'khong', ruamat: 'khong' },
  'axit-bam': { ruamat: 'tot', voisen: 'tot', nuoc: 'duoc', co2: 'te', abc: 'te', cat: 'te', chan: 'khong', tuhut: 'khong', lau: 'khong' },
  'bot-tran': { lau: 'tot', nuoc: 'duoc', voisen: 'duoc', co2: 'khong', abc: 'te', cat: 'khong', chan: 'khong', tuhut: 'khong', ruamat: 'khong' }
};

/* Giải thích ngắn khi dùng dụng cụ (hiện cạnh tủ cấp cứu) */
const LY_DO = {
  'chay-kim-loai': {
    cat: 'Cát phủ kín, cắt oxy. Đúng bài! (ĐH Wisconsin dập lửa Mg bằng cát)',
    co2: 'Mg vẫn cháy trong CO₂: ĐH Wisconsin xịt CO₂ mà lửa không tắt. Trong game: bùng to hơn.',
    nuoc: 'Nước gặp kim loại đang cháy: ĐH Wisconsin xịt nước mà lửa vẫn cháy. Với Na, K còn sinh thêm H₂. Trong game: nổ thêm phát nữa!',
    abc: 'ĐH Minnesota: bình ABC không dùng cho cháy kim loại, có thể làm lửa lan và mạnh hơn.',
    voisen: 'Nước, lại là nước! Kim loại kiềm cháy mà gặp nước là thêm hiđro.',
    _: 'Không ăn thua. Cháy kim loại cần cát khô hoặc bột lớp D.'
  },
  'chay-dau': {
    chan: 'Đậy kín, cắt oxy. Sở Cứu hỏa Cambridge: trượt nắp lên chảo, để nguội rồi mới mở.',
    abc: 'Bột phủ được lửa. Đỡ, nhưng chuẩn cho dầu bếp là bình lớp K hoặc đậy nắp.',
    co2: 'Dập được phần nào nhưng dầu còn nóng dễ bùng lại.',
    cat: 'Cát phủ được, nhưng bẩn hết chảo. Tạm chấp nhận.',
    nuoc: 'QUẢ CẦU LỬA! Sở Cứu hỏa Cambridge: tạt nước vào chảo dầu cháy làm lửa mạnh và lan rộng hơn.',
    voisen: 'Nước vào dầu cháy, cùng một lỗi với xô nước.',
    _: 'Không ăn thua. Dầu cháy thì đậy kín.'
  },
  'chay-thuong': {
    co2: 'CO₂ đẩy oxy ra, dập tốt cháy chất lỏng (OSHA: lớp B).',
    abc: 'Bột ABC dùng được cho lớp A, B, C (OSHA).',
    chan: 'Chăn chống cháy chụp được đám cháy nhỏ.',
    nuoc: 'Nước dùng được cho cháy giấy, gỗ (lớp A), với cồn thì kém hơn.',
    cat: 'Cát phủ được đám nhỏ.',
    voisen: 'Ướt hết, nhưng cũng đỡ.',
    _: 'Không ăn thua.'
  },
  'khi-doc': {
    tuhut: 'Tủ hút kéo khí ra ngoài, mở cửa cho thoáng. Đúng!',
    abc: 'Phun bột vào khí độc chỉ thêm một đám bụi nữa để hít.',
    _: 'Khí không "dập" được. Phải hút ra và tránh xa.'
  },
  'axit-bam': {
    ruamat: 'Rửa mắt liên tục 15 phút bằng nước sạch (Stanford EHS). Game tua nhanh còn 3 giây.',
    voisen: 'Vòi sen rửa người, rửa mặt. Đúng.',
    nuoc: 'Có nước là tốt rồi, nhưng vòi rửa mắt chuẩn hơn.',
    co2: 'Xịt bình chữa cháy vào mặt người?!',
    abc: 'Bột vào mắt đang bỏng axit, tệ hơn nữa!',
    cat: 'Cát vào mắt. Thôi xong.',
    _: 'Không giúp gì. Mắt cần nước sạch, ngay lập tức.'
  },
  'bot-tran': {
    lau: 'Lau sạch bong. Thầy Bảo Hộ gật đầu (một chút).',
    nuoc: 'Xối nước cho trôi bớt.',
    voisen: 'Tắm luôn cả phòng.',
    abc: 'Phun bột vào bọt, giờ thành hồ bột.',
    _: 'Bọt vẫn còn đó.'
  }
};

/* Phản ứng
   can: chất cần (dùng '@nuoc' cho nhóm chứa nước); lua: cần bật đèn khí; thuTu: [a, b] = a phải vào trước b
   tucThi: tự chạy ngay khi đủ chất; fx: kiểu hiệu ứng; suCo: sự cố sau đó; doan: nhóm đoán (no, mau, bot, khong)
   nhan: nhãn nguồn của phần "Ngoài đời" */
const PHAN_UNG = [
  /* ---- KIM LOẠI KIỀM ---- */
  { id: 'li-nuoc', ten: 'Liti đi tắm', can: ['li', '@nuoc'], tucThi: true, fx: { k: 'kiem', p: 1, mau: '#ff2a4a' }, suCo: null, nguyHiem: 3, doan: 'bot',
    pt: '2Li + 2H₂O → 2LiOH + H₂↑',
    game: 'Liti nổi, xì xèo, tóe vài tia lửa đỏ.',
    ngoaiDoi: 'Liti nổi trên mặt nước, sủi nhẹ ra hiđro rồi tan dần, để lại dung dịch không màu.', nhan: 'A', nguon: ['chemguide', 'coX818'],
    phongDai: 'Ngoài đời Liti chỉ sủi êm, không tóe lửa.', goiY: 'Kim loại nhẹ nhất + thứ ai cũng uống mỗi ngày.' },
  { id: 'na-nuoc', ten: 'Natri nổ cái đùng', can: ['na', '@nuoc'], tucThi: true, fx: { k: 'kiem', p: 3, mau: '#ffb020' }, suCo: 'chay-kim-loai', nguyHiem: 4, doan: 'no',
    pt: '2Na + 2H₂O → 2NaOH + H₂↑',
    game: 'Viên Natri chạy vòng vòng, xì khói, rồi ĐÙNG! Lửa vàng cam bắn tung, cốc rung bần bật.',
    ngoaiDoi: 'Natri chảy thành viên bạc, chạy quanh mặt nước. Nếu bị kẹt một chỗ, hiđro có thể bắt lửa cháy màu cam. Miếng to có thể nổ: camera tốc độ cao cho thấy gai kim loại mọc ra trong chưa tới 1 mili giây ("nổ Coulomb").', nhan: 'A', nguon: ['chemguide', 'coX818', 'mason2015'],
    phongDai: 'Ngoài đời viên nhỏ thường chỉ chạy và xì, không nổ to như game.', goiY: 'Kim loại mềm, cắt bằng dao được + nước.',
    mang: ['Natri gặp nước! Natri! Gặp! Nước! Sách lớp 9 viết rành rành ra đấy!', 'Em muốn xem Natri bơi à? Giờ thì nó bay rồi đấy!'] },
  { id: 'na-nuoc-pp', ten: 'Natri vẽ vệt hồng', can: ['na', '@nuoc', 'phenol'], tucThi: true, fx: { k: 'kiem', p: 3, mau: '#ffb020', hong: true }, suCo: 'chay-kim-loai', nguyHiem: 4, doan: 'no',
    pt: '2Na + 2H₂O → 2NaOH + H₂↑ (NaOH làm phenolphtalein hồng)',
    game: 'Natri chạy tới đâu, nước hóa hồng tới đó, rồi nổ tung thành mưa hồng.',
    ngoaiDoi: 'Natri chạy quanh đĩa, để lại vệt hồng vì sinh ra NaOH (kiềm) làm phenolphtalein chuyển hồng.', nhan: 'A', nguon: ['coX818'],
    phongDai: 'Ngoài đời không có "mưa hồng", chỉ có vệt hồng trong đĩa.', goiY: 'Natri, nước, và một chất chỉ thị hóa hồng trong kiềm.' },
  { id: 'k-nuoc', ten: 'Kali lửa tím', can: ['k', '@nuoc'], tucThi: true, fx: { k: 'kiem', p: 4, mau: '#c58cff' }, suCo: 'chay-kim-loai', nguyHiem: 4, doan: 'no',
    pt: '2K + 2H₂O → 2KOH + H₂↑',
    game: 'Kali bốc lửa tím ngay lập tức rồi BÙM, nước bắn lên trần!',
    ngoaiDoi: 'Kali tỏa đủ nhiệt để đốt cháy hiđro, lửa màu tím nhạt (hơi hồng). Miếng lớn có thể bắn khỏi đĩa hoặc nổ.', nhan: 'A', nguon: ['chemguide', 'coX818'],
    phongDai: 'Mức nổ trong game to hơn nhiều so với miếng nhỏ dùng khi trình diễn.', goiY: 'Kim loại kiềm đứng ngay dưới Natri.',
    mang: ['Kali cháy tím đẹp lắm phải không? Đẹp y như cái hóa đơn sửa phòng!'] },
  { id: 'rb-nuoc', ten: 'Rubiđi phun trào', can: ['rb', '@nuoc'], tucThi: true, fx: { k: 'kiem', p: 5, mau: '#ff4f8b', vo: true }, suCo: 'chay-kim-loai', nguyHiem: 5, doan: 'no',
    pt: '2Rb + 2H₂O → 2RbOH + H₂↑',
    game: 'Rubiđi chìm xuống và nổ ngay, cốc vỡ tan, mọi thứ văng ra ngoài.',
    ngoaiDoi: 'Rubiđi chìm, phản ứng dữ dội và tức thì, mọi thứ trong bình bắn ra ngoài. Càng xuống dưới nhóm 1, kim loại càng mạnh với nước.', nhan: 'A', nguon: ['chemguide'],
    phongDai: 'Có thật là dữ dội; game cho thêm vỡ cốc và sóng xung kích.', goiY: 'Còn dưới cả Kali nữa.' },
  { id: 'cs-nuoc', ten: 'Xesi: ngày tận thế', can: ['cs', '@nuoc'], tucThi: true, fx: { k: 'kiem', p: 7, mau: '#7fd0ff', vo: true, sieu: true }, suCo: 'chay-kim-loai', nguyHiem: 5, doan: 'no',
    pt: '2Cs + 2H₂O → 2CsOH + H₂↑',
    game: 'ĐÙÙÙNG!!! Cả phòng rung, kính cửa sổ nứt, trần đen thui.',
    ngoaiDoi: 'Xesi nổ ngay khi chạm nước, rất có thể làm vỡ bình chứa.', nhan: 'A', nguon: ['chemguide'],
    phongDai: 'Nứt cửa sổ, đen trần là phóng đại. Nhưng "nổ khi chạm nước" là thật.', goiY: 'Kim loại kiềm nặng nhất mà bạn có được.',
    mang: ['XESI! Em dám thả cả Xesi! Cái cửa sổ kia tôi mới thay tháng trước!', 'Tôi nghe tiếng nổ từ tận căng tin đấy!'] },

  /* ---- AXIT SULFURIC ---- */
  { id: 'axit-vao-nuoc', ten: 'Pha loãng đúng bài', can: ['nuoc', 'h2so4'], thuTu: ['nuoc', 'h2so4'], tucThi: true, fx: { k: 'amLen' }, suCo: null, khen: true, nguyHiem: 3, doan: 'khong',
    pt: 'H₂SO₄ + nước → dung dịch loãng + nhiệt',
    game: 'Đổ axit vào nước: cốc ấm lên, bốc hơi nhẹ. Không có gì nổ. Thầy Bảo Hộ hài lòng!',
    ngoaiDoi: 'Đổ axit vào nước thì dung dịch luôn loãng, nhiệt tỏa ra không đủ làm sôi và bắn. Quy tắc: luôn đổ axit vào nước, không bao giờ làm ngược lại.', nhan: 'A', nguon: ['frostburg', 'stanfordH2SO4'],
    phongDai: 'Không phóng đại. Đây là cách làm đúng.', goiY: 'Thứ tự quan trọng: nước vào cốc trước.' },
  { id: 'nuoc-vao-axit', ten: 'Nước vào axit: BÙM', can: ['h2so4', 'nuoc'], thuTu: ['h2so4', 'nuoc'], tucThi: true, fx: { k: 'bungAxit' }, suCo: 'axit-bam', nguyHiem: 5, doan: 'no',
    pt: 'H₂SO₄ đặc + ít nước → nhiệt cục bộ, nước sôi tức thì',
    game: 'Nước vừa chạm axit đặc: sôi sùng sục, BÙM, axit bắn tung tóe vào mặt!',
    ngoaiDoi: 'Đổ nước vào axit đặc: lúc đầu tạo dung dịch rất đặc, nhiệt lớn đến mức có thể sôi dữ dội và bắn axit đặc ra ngoài. Axit sulfuric đặc gây bỏng sâu khi dính da.', nhan: 'A', nguon: ['frostburg', 'stanfordH2SO4'],
    phongDai: 'Có bắn thật, nhưng không thành "vụ nổ" có lửa như game.', goiY: 'Axit đặc vào cốc trước, rồi mới đổ nước.',
    mang: ['Axit vào nước! A-XÍT VÀO NƯỚC! Không phải nước vào axit! Tôi phải xăm câu này lên trán em à?', 'Câu này năm nào thi học kỳ cũng có, em vẫn làm ngược!'] },
  { id: 'cot-than', ten: 'Cột than đen', can: ['duong', 'h2so4'], fx: { k: 'cotThan' }, suCo: 'khi-doc', nguyHiem: 5, doan: 'bot',
    pt: 'C₁₂H₂₂O₁₁ → 12C + 11H₂O (axit hút nước; sinh thêm CO₂, SO₂)',
    game: 'Im lặng vài giây... rồi một cột than đen khổng lồ phồng lên, bốc khói nghi ngút.',
    ngoaiDoi: 'Trễ gần 1 phút rồi tăng tốc vì tỏa nhiệt; hơi nước làm than phồng thành cột đen xốp, bốc khói, có khí cay (SO₂). NSTA khuyên trường phổ thông không làm.', nhan: 'A', nguon: ['rscDuong', 'nsta'],
    phongDai: 'Cột than trong game cao hơn và nhanh hơn ngoài đời.', goiY: 'Thứ ngọt trong bếp + axit đặc nhất trên kệ.' },

  /* ---- BỌT ---- */
  { id: 'kem-voi', ten: 'Kem đánh răng voi', can: ['h2o2', 'ki', 'xaphong'], fx: { k: 'botKhongLo', p: 1 }, suCo: 'bot-tran', nguyHiem: 3, doan: 'bot',
    pt: '2H₂O₂ → 2H₂O + O₂↑ + nhiệt (I⁻ xúc tác)',
    game: 'PHỤT! Một cột bọt sặc sỡ bắn lên trần rồi đổ ụp xuống khắp phòng.',
    ngoaiDoi: 'Ba dung dịch trộn lại sinh rất nhiều bọt và đổi sang màu vàng (iốt). Phản ứng gần như tức thì, kéo dài khoảng 2 phút. Bọt nóng, oxy già đặc ăn da, cần kính và găng.', nhan: 'A', nguon: ['wiscVoi', 'carolinaVoi'],
    phongDai: 'Ngoài đời bọt trào khỏi ống đong, không bắn lên trần.', goiY: 'Oxy già + một muối kali làm xúc tác + thứ tạo bọt.',
    mang: ['Bọt! Bọt khắp nơi! Ai lau? EM lau!'] },
  { id: 'kem-voi-men', ten: 'Kem đánh răng mèo', can: ['h2o2', 'men', 'xaphong'], fx: { k: 'botKhongLo', p: 0.5 }, suCo: null, nguyHiem: 2, doan: 'bot',
    pt: '2H₂O₂ → 2H₂O + O₂↑ (catalase trong men xúc tác)',
    game: 'Bọt dâng lên ngoan ngoãn, tràn nhẹ khỏi miệng cốc.',
    ngoaiDoi: 'Men có enzyme catalase, hạ năng lượng hoạt hóa của phản ứng phân hủy H₂O₂ từ khoảng 75 xuống khoảng 8 kJ/mol.', nhan: 'A', nguon: ['carolinaVoi'],
    phongDai: 'Tương đối sát. Bản men nở hiền hơn bản KI.', goiY: 'Như kem đánh răng voi nhưng xúc tác lấy từ nhà bếp.' },
  { id: 'h2o2-ki', ten: 'Thiếu xà bông', can: ['h2o2', 'ki'], fx: { k: 'thanDen', p: 0.5 }, suCo: null, nguyHiem: 3, doan: 'bot',
    pt: '2H₂O₂ → 2H₂O + O₂↑',
    game: 'Xì một luồng hơi, chẳng có bọt. Hình như thiếu thứ giữ khí lại...',
    ngoaiDoi: 'Khí oxy thoát ra ngay; muốn có bọt cần chất hoạt động bề mặt (nước rửa chén) giữ khí lại.', nhan: 'G', nguon: ['wiscVoi'],
    phongDai: 'Gợi ý ghép tiếp, không phóng đại.', goiY: 'Oxy già + KI.' },
  { id: 'than-den', ten: 'Thần đèn hiện lên', can: ['h2o2', 'mno2'], fx: { k: 'thanDen', p: 1 }, suCo: null, nguyHiem: 3, doan: 'bot',
    pt: 'H₂O₂ → H₂O + ½O₂ (MnO₂ xúc tác)',
    game: 'VÙUU! Một cột "khói" trắng xoáy vút lên như thần đèn.',
    ngoaiDoi: 'Mở nắp bình thì một làn "khói" (giọt nước li ti bị nhiệt và oxy đẩy ra) phụt lên; chất lỏng có thể trên 80 °C.', nhan: 'A', nguon: ['rscThanDen'],
    phongDai: 'Cột khói trong game cao và xoáy hơn.', goiY: 'Oxy già + bột đen xúc tác.' },
  { id: 'nui-lua', ten: 'Núi lửa nhà bếp', can: ['giam', 'soda'], fx: { k: 'nuiLua' }, suCo: null, nguyHiem: 1, doan: 'bot',
    pt: 'NaHCO₃ + CH₃COOH → CH₃COONa + H₂O + CO₂↑',
    game: 'Sủi bọt ùng ục, trào khỏi miệng cốc như núi lửa.',
    ngoaiDoi: 'Axit trong giấm gặp baking soda sinh khí CO₂ làm sủi bọt. Đồ bếp, gần như vô hại.', nhan: 'G', nguon: ['kienThuc'],
    phongDai: 'Gần đúng.', goiY: 'Hai thứ chua và bột nở trong bếp.' },
  { id: 'mentos', ten: 'Mạch nước phun Mentos', can: ['mentos', 'coca'], tucThi: true, fx: { k: 'phunTrao' }, suCo: 'bot-tran', nguyHiem: 1, doan: 'bot',
    pt: 'CO₂(hòa tan) → CO₂(khí) (quá trình vật lý)',
    game: 'XÌÌÌ! Cột nước ngọt phụt thẳng lên trần, mưa nước ngọt dính khắp phòng.',
    ngoaiDoi: 'Đây là quá trình vật lý: bề mặt kẹo có hàng triệu hốc cỡ 1–3 μm làm khí CO₂ tạo bọt rất nhanh (tạo mầm), nước ngọt bị đẩy vọt lên.', nhan: 'B', nguon: ['wikiMentos'],
    phongDai: 'Ngoài đời phun vài mét ngoài trời, không phải trong cốc trên bàn.', goiY: 'Kẹo bạc hà + nước có ga.',
    mang: ['Sàn nhà dính như sàn rạp chiếu phim rồi kìa!', 'Đây là phòng lab chứ có phải quầy nước ngọt đâu!'] },

  /* ---- CHÁY ---- */
  { id: 'kmno4-gly', ten: 'Thuốc tím tự bốc cháy', can: ['kmno4', 'glycerin'], fx: { k: 'tuBocChay' }, suCo: 'chay-thuong', nguyHiem: 4, doan: 'no',
    pt: '14KMnO₄ + 4C₃H₅(OH)₃ → 7K₂CO₃ + 7Mn₂O₃ + 5CO₂ + 16H₂O',
    game: 'Không ai đốt cả. Khói bốc lên... rồi PHỪNG! Lửa tím tự bùng lên.',
    ngoaiDoi: 'Phản ứng có độ trễ, sau vài giây glyxerin bị oxy hóa dữ dội, tỏa nhiệt mạnh, bốc khói và lửa tím. Chỉ làm ở phòng thông gió, trên mặt chịu nhiệt.', nhan: 'A', nguon: ['coX860'],
    phongDai: 'Lửa trong game cao hơn.', goiY: 'Bột tím + chất lỏng sánh dùng trong mỹ phẩm.' },
  { id: 'may-tim', ten: 'Mây tím', can: ['al', 'i2', '@nuoc'], fx: { k: 'mayTim' }, suCo: 'khi-doc', nguyHiem: 3, doan: 'bot',
    pt: '2Al + 3I₂ → 2AlI₃ + nhiệt (nước xúc tác)',
    game: 'Một giọt nước... PHÙ! Mây tím bùng lên ngập phòng.',
    ngoaiDoi: 'Nhỏ vài giọt nước vào hỗn hợp bột thì nóng lên và bùng mây tím dày đặc (hơi iốt). Nước ở đây là chất xúc tác.', nhan: 'A', nguon: ['coS128'],
    phongDai: 'Mây không ngập cả phòng như game.', goiY: 'Bột kim loại nhẹ + tinh thể tím + một giọt nước.' },
  { id: 'thermite', ten: 'Thermite 2000 độ', can: ['fe2o3', 'al'], lua: true, fx: { k: 'thermite' }, suCo: 'chay-kim-loai', nguyHiem: 5, doan: 'no',
    pt: 'Fe₂O₃ + 2Al → Al₂O₃ + 2Fe',
    game: 'Mồi lửa xì xì... rồi một đài phun tia lửa trắng chói, sắt nóng chảy khoét thủng mặt bàn!',
    ngoaiDoi: 'Rất dữ dội, tia lửa bắn lên, sắt nóng chảy rơi xuống. RSC: nhanh chóng đạt khoảng 2000 °C; NSTA ghi hơn 2.200 °C. NSTA khuyên trường phổ thông dỡ bỏ thermite.', nhan: 'A', nguon: ['rscThermite', 'nsta'],
    phongDai: 'Khoét thủng bàn là có thể xảy ra ngoài đời; game làm to và lâu hơn.', goiY: 'Gỉ sắt + bột nhôm + lửa.',
    mang: ['Thermite! Hai nghìn độ! Em vừa khoan một cái lỗ xuyên qua bàn của tôi!', 'Cái bàn này tôi ngồi từ hồi còn là nghiên cứu sinh...'] },
  { id: 'mg-lua', ten: 'Magie chói lòa', can: ['mg'], lua: true, fx: { k: 'mgSang' }, suCo: null, nguyHiem: 4, doan: 'mau',
    pt: '2Mg + O₂ → 2MgO',
    game: 'CHÓI! Cả màn hình trắng xóa vài giây.',
    ngoaiDoi: 'Magie cháy sáng trắng rất chói, có thể hại mắt nếu nhìn thẳng; để lại bột trắng MgO.', nhan: 'A', nguon: ['coX862'],
    phongDai: 'Lóa trắng màn hình là phóng đại cho vui.', goiY: 'Dải kim loại bạc + lửa.' },
  { id: 'mg-dakho', ten: 'Magie cháy trong đá khô', can: ['mg', 'daco2'], lua: true, fx: { k: 'mgDaKho' }, suCo: null, nguyHiem: 4, doan: 'mau',
    pt: '2Mg + CO₂ → 2MgO + C',
    game: 'Khối đá khô phát sáng từ bên trong như đèn lồng, tóe lửa trắng.',
    ngoaiDoi: 'Mg nóng trắng kẹp giữa hai khối đá khô làm cả khối phát sáng, tóe lửa; còn đốm đen carbon và bột trắng MgO. Bài học: CO₂ không dập được lửa magie.', nhan: 'A', nguon: ['coX862', 'wiscMg'],
    phongDai: 'Gần đúng.', goiY: 'Magie đang cháy + thứ CO₂ ở dạng rắn.' },
  { id: 'dau-chay', ten: 'Chảo dầu bốc cháy', can: ['dau'], lua: true, fx: { k: 'dauChay' }, suCo: 'chay-dau', nguyHiem: 4, doan: 'no',
    pt: 'Dầu nóng quá điểm bốc cháy + O₂ → CO₂ + H₂O + nhiệt',
    game: 'Dầu sôi, bốc khói rồi bùng lửa. Nhanh tay chọn đúng dụng cụ!',
    ngoaiDoi: 'Cháy chảo dầu: đậy nắp để dập, tắt bếp, để nắp tới khi nguội. Không bao giờ đổ nước vào.', nhan: 'A', nguon: ['cambridgeDau'],
    phongDai: 'Ngoài đời cháy dầu cũng dữ như vậy.', goiY: 'Thứ dùng để chiên + lửa.' },
  { id: 'dau-nuoc', ten: 'Quả cầu lửa', can: ['dau', '@nuoc'], lua: true, tucThi: true, fx: { k: 'cauLua', p: 2 }, suCo: 'chay-dau', nguyHiem: 5, doan: 'no',
    pt: 'Nước chìm xuống dầu nóng → sôi tức thì → hơi nước hất dầu cháy lên',
    game: 'PHỪNGGG! Một quả cầu lửa khổng lồ cuộn lên trần nhà.',
    ngoaiDoi: 'Sở Cứu hỏa Cambridge (2023) ghi nhận hai vụ: tạt nước vào chảo dầu cháy làm lửa mạnh và lan rộng hơn. Đừng bao giờ làm thế.', nhan: 'A', nguon: ['cambridgeDau'],
    phongDai: 'Quả cầu lửa là có thật; game cho nó cao tới trần.', goiY: 'Dầu đang nóng trên lửa + nước.',
    mang: ['Ai dạy em dập lửa dầu bằng nước? Mẹ em nấu ăn chưa từng làm thế!', 'Em vừa phát minh ra món "phòng lab chiên giòn".'] },
  { id: 'no-bui', ten: 'Nổ bụi bột mì', can: ['botmi'], lua: true, fx: { k: 'cauLua', p: 1, bui: true }, suCo: 'chay-thuong', nguyHiem: 4, doan: 'no',
    pt: 'Bụi bột lơ lửng + O₂ → cháy lan cực nhanh',
    game: 'Đám mây bột trắng bay lên gặp lửa: BÙNG!',
    ngoaiDoi: 'Bột (đường bột, bột custard, bột ngô) thổi thành bụi bay lên trên ngọn nến trong hộp kín thì cháy nhanh, lóe sáng, nắp bật ra. Cùng một thứ bột: thành cục thì cháy âm ỉ, thành bụi thì nổ.', nhan: 'A', nguon: ['rscBui', 'nsta'],
    phongDai: 'Quả cầu lửa trong game to hơn bản hộp thiếc.', goiY: 'Thứ làm bánh + lửa.' },
  { id: 'bong-h2', ten: 'Bóng hiđro: phừng', can: ['bongh2'], lua: true, fx: { k: 'bongNo', p: 1 }, suCo: null, nguyHiem: 4, doan: 'no',
    pt: '2H₂ + O₂ → 2H₂O',
    game: 'Bóng nổ thành một quả cầu lửa cam, tiếng "phừng" trầm.',
    ngoaiDoi: 'Bóng hiđro cho tiếng nổ to và lửa; bóng heli thì không phản ứng. Bóng lớn hoặc phòng nhỏ có thể hại thính giác.', nhan: 'A', nguon: ['coS140'],
    phongDai: 'Gần đúng.', goiY: 'Bóng bay chứa khí nhẹ nhất + lửa.' },
  { id: 'bong-ho', ten: 'Bóng H₂ + O₂: ĐOÀNG', can: ['bongho'], lua: true, fx: { k: 'bongNo', p: 3 }, suCo: null, nguyHiem: 5, doan: 'no',
    pt: '2H₂ + O₂ → 2H₂O',
    game: 'ĐOÀNG!!! Chói tai, lóe trắng, cả phòng ù đi.',
    ngoaiDoi: 'ĐH Wisconsin đốt bóng chỉ có H₂, chỉ có O₂ và hỗn hợp H₂ + O₂ để so sánh; cảnh báo nguy cơ tiếng ồn cao, bắt buộc bảo vệ tai, trần trên 3 m.', nhan: 'A', nguon: ['wiscH2O2'],
    phongDai: 'Tiếng nổ thật rất to; game thêm rung và lóa.', goiY: 'Bóng hiđro, nhưng trộn sẵn thêm oxy.' },
  { id: 'keo-gao', ten: 'Kẹo dẻo gào thét', can: ['kclo3', 'keo'], lua: true, fx: { k: 'keoGao' }, suCo: 'chay-thuong', nguyHiem: 4, doan: 'no',
    pt: '2KClO₃ → 2KCl + 3O₂; C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O',
    game: 'ÉÉÉÉÉ! Kẹo dẻo hét lên, phun lửa tím rực.',
    ngoaiDoi: 'Kẹo cháy dữ dội trong KClO₃ nóng chảy, kèm tiếng rít. RSC: chỉ dùng lượng nhỏ, khán giả cách 3–4 m, có vách chắn, không tăng quy mô.', nhan: 'A', nguon: ['rscKeo'],
    phongDai: 'Kẹo không "hét" như người; tiếng rít là thật.', goiY: 'Chất oxy hóa mạnh (phải mở khóa) + đồ ngọt mềm + lửa.' },
  { id: 'con-vu', ten: 'Cồn: VÙ', can: ['con'], lua: true, fx: { k: 'vuXanh' }, suCo: 'chay-thuong', nguyHiem: 5, doan: 'no',
    pt: 'C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O',
    game: 'VÙ! Lửa xanh lam phụt khỏi miệng bình, rồi bén ra bàn.',
    ngoaiDoi: 'Hơi cồn trong bình lớn gặp lửa: tiếng "vù" lớn, lửa xanh lam phụt ra. RSC: không dùng bình thủy tinh, khán giả cách ít nhất 4 m. NSTA xếp vào danh sách nên tránh ở phổ thông.', nhan: 'A', nguon: ['rscVu', 'nsta'],
    phongDai: 'Gần đúng, chỉ cho to hơn.', goiY: 'Chất lỏng sát trùng dễ bay hơi + lửa.' },

  /* ---- KHÍ ĐỘC ---- */
  { id: 'javel-nh3', ten: 'Khí chloramine', can: ['javel', 'nh3'], fx: { k: 'khiMau', mau: '#d4f06a' }, suCo: 'khi-doc', nguyHiem: 5, doan: 'bot',
    pt: 'NaOCl + NH₃ → NH₂Cl (chloramine) + NaOH',
    game: 'Một đám khí vàng xanh bốc lên. Khụ khụ!',
    ngoaiDoi: 'Trộn Javel với amoniac sinh ra khí độc chloramine: ho, buồn nôn, khó thở, chảy nước mắt, đau ngực; nặng có thể viêm phổi.', nhan: 'A', nguon: ['waJavel'],
    phongDai: 'Khí chloramine không có màu vàng rực như game; màu là để bạn thấy nó.', goiY: 'Hai chai tẩy rửa trong nhà tắm.',
    mang: ['Javel trộn amoniac! Cái này đến cô lao công còn biết là không được!'] },
  { id: 'javel-axit', ten: 'Khí clo', can: ['javel', 'hcl'], fx: { k: 'khiMau', mau: '#b9e84a' }, suCo: 'khi-doc', nguyHiem: 5, doan: 'bot',
    pt: 'NaOCl + 2HCl → NaCl + Cl₂↑ + H₂O',
    game: 'Khí clo màu vàng lục cuộn lên khỏi cốc.',
    ngoaiDoi: 'Javel trộn với axit sinh khí clo; dù ở mức thấp, thời gian ngắn cũng gần như luôn gây kích ứng niêm mạc.', nhan: 'A', nguon: ['waJavel'],
    phongDai: 'Màu khí clo thật nhạt hơn.', goiY: 'Nước tẩy + axit.' },
  { id: 'javel-giam', ten: 'Clo từ giấm', can: ['javel', 'giam'], fx: { k: 'khiMau', mau: '#c9ec66' }, suCo: 'khi-doc', nguyHiem: 4, doan: 'bot',
    pt: 'Javel + axit (giấm) → khí clo',
    game: 'Tưởng giấm hiền, ai ngờ cũng ra khí clo.',
    ngoaiDoi: 'Javel trộn với bất kỳ axit nào (kể cả giấm) đều giải phóng khí clo.', nhan: 'A', nguon: ['waJavel'],
    phongDai: 'Màu khí là để bạn thấy nó.', goiY: 'Nước tẩy + thứ chua trong bếp.' },
  { id: 'cu-hno3', ten: 'Khói nâu đỏ NO₂', can: ['cu', 'hno3'], fx: { k: 'khiMau', mau: '#c2541f', dungDich: '#2f9be0' }, suCo: 'khi-doc', nguyHiem: 5, doan: 'bot',
    pt: 'Cu + 4HNO₃ → Cu(NO₃)₂ + 2NO₂↑ + 2H₂O',
    game: 'Dây đồng tan dần, nước hóa xanh lam, khói nâu đỏ cuồn cuộn.',
    ngoaiDoi: 'Axit nitric đặc hòa tan đồng thành dung dịch xanh lam và sinh khí NO₂ nâu đỏ, rất độc. ĐH Wisconsin xếp nguy hiểm cao, bắt buộc tủ hút.', nhan: 'A', nguon: ['wiscCu'],
    phongDai: 'Màu thật. Lượng khói trong game nhiều hơn.', goiY: 'Kim loại đỏ + axit đặc màu vàng nhạt.',
    mang: ['Khói nâu đỏ đó là NO₂, không phải khói thơm đâu, đừng hít!'] },

  /* ---- MÀU, SÁNG ---- */
  { id: 'bapcai-giam', ten: 'Bắp cải hóa hồng', can: ['bapcai', 'giam'], fx: { k: 'doiMau', mau: '#ff4f8b' }, suCo: null, nguyHiem: 1, doan: 'mau',
    pt: 'Anthocyanin + H⁺ → dạng màu đỏ hồng',
    game: 'Tím chuyển hồng rực, lấp lánh.',
    ngoaiDoi: 'Anthocyanin trong bắp cải tím đổi màu theo axit, kiềm. Thường hóa đỏ, hồng trong axit (trang RSC lỗi chữ ở chỗ này nên nhãn là G).', nhan: 'G', nguon: ['rscBapCai'],
    phongDai: 'Màu trong game rực hơn.', goiY: 'Nước bắp cải tím + thứ chua.' },
  { id: 'bapcai-soda', ten: 'Bắp cải hóa lam', can: ['bapcai', 'soda'], fx: { k: 'doiMau', mau: '#2ec4f1' }, suCo: null, nguyHiem: 1, doan: 'mau',
    pt: 'Anthocyanin trong môi trường kiềm nhẹ → màu lam',
    game: 'Tím chuyển xanh lam.',
    ngoaiDoi: 'RSC: dịch bắp cải tím gặp baking soda chuyển lam; gặp bột giặt chuyển lục.', nhan: 'A', nguon: ['rscBapCai'],
    phongDai: 'Gần đúng.', goiY: 'Nước bắp cải tím + bột nở.' },
  { id: 'bapcai-naoh', ten: 'Bắp cải hóa vàng lục', can: ['bapcai', 'naoh'], fx: { k: 'doiMau', mau: '#c6e83a' }, suCo: null, nguyHiem: 3, doan: 'mau',
    pt: 'Anthocyanin trong kiềm mạnh → lục, vàng',
    game: 'Tím chuyển xanh lục rồi vàng chanh.',
    ngoaiDoi: 'Trong kiềm mạnh hơn, anthocyanin chuyển lục rồi vàng. Trang RSC chỉ ghi bột giặt → lục; phần vàng là kiến thức chung, nhãn G.', nhan: 'G', nguon: ['rscBapCai'],
    phongDai: 'Thang màu chưa có nguồn đo pH.', goiY: 'Nước bắp cải tím + kiềm mạnh.' },
  { id: 'pp-naoh', ten: 'Hồng phấn', can: ['phenol', 'naoh'], fx: { k: 'doiMau', mau: '#ff3d9a' }, suCo: null, nguyHiem: 3, doan: 'mau',
    pt: 'Phenolphtalein + OH⁻ → dạng màu hồng',
    game: 'Không màu bỗng thành hồng phấn.',
    ngoaiDoi: 'Phenolphtalein không màu trong axit, hồng trong kiềm; chính là vệt hồng trong thí nghiệm Natri + nước.', nhan: 'A', nguon: ['coX818'],
    phongDai: 'Không phóng đại.', goiY: 'Chất chỉ thị + xút.' },
  { id: 'luminol', ten: 'Ánh sáng lạnh', can: ['luminol', 'h2o2'], fx: { k: 'phatSang' }, suCo: null, nguyHiem: 2, doan: 'mau',
    pt: 'Luminol (trong kiềm) + H₂O₂ → sản phẩm ở trạng thái kích thích → phát sáng',
    game: 'Phòng tối lại, dung dịch rực xanh lam, đom đóm bay lên.',
    ngoaiDoi: 'Trong kiềm, luminol bị H₂O₂ oxy hóa thành chất ở trạng thái kích thích; khi rơi về mức thấp thì phát ánh xanh lam. Sáng mạnh nhưng ngắn. Công thức thật cần thêm muối đồng làm xúc tác; game gộp lại.', nhan: 'A', nguon: ['rscLuminol'],
    phongDai: 'Đom đóm là trang trí.', goiY: 'Chất phát sáng + oxy già. Thử tắt đèn phòng.' },
  { id: 'lua-li', ten: 'Pháo hoa đỏ thẫm', can: ['licl'], lua: true, fx: { k: 'phaoHoa', mau: '#ff2a4a' }, suCo: null, nguyHiem: 4, doan: 'mau',
    pt: 'Li⁺ bị kích thích nhiệt → phát vạch đỏ',
    game: 'Ngọn lửa đỏ thẫm, ba quả pháo hoa nổ trên trần.',
    ngoaiDoi: 'Liti cho lửa đỏ thẫm. Nhiệt đẩy electron lên mức năng lượng cao, khi rơi xuống thì phát ánh sáng bước sóng đặc trưng.', nhan: 'A', nguon: ['rscLua'],
    phongDai: 'Pháo hoa trên trần là phóng đại; màu lửa là thật.', goiY: 'Muối của kim loại nhẹ nhất + lửa.' },
  { id: 'lua-na', ten: 'Pháo hoa vàng cam', can: ['nacl'], lua: true, fx: { k: 'phaoHoa', mau: '#ffa51f' }, suCo: null, nguyHiem: 4, doan: 'mau',
    pt: 'Na⁺ → vạch vàng cam',
    game: 'Lửa vàng cam như đèn đường.',
    ngoaiDoi: 'Natri cho lửa vàng cam, giống màu đèn đường.', nhan: 'A', nguon: ['rscLua'],
    phongDai: 'Như trên.', goiY: 'Muối ăn + lửa.' },
  { id: 'lua-k', ten: 'Pháo hoa tím hồng', can: ['kcl'], lua: true, fx: { k: 'phaoHoa', mau: '#c58cff' }, suCo: null, nguyHiem: 4, doan: 'mau',
    pt: 'K⁺ → vạch tím hồng',
    game: 'Lửa tím hồng mảnh mai.',
    ngoaiDoi: 'Kali cho lửa tím hồng (lilac), hay bị màu vàng của natri lẫn vào che mất.', nhan: 'A', nguon: ['rscLua'],
    phongDai: 'Như trên.', goiY: 'Muối kali + lửa.' },
  { id: 'lua-sr', ten: 'Pháo hoa đỏ rực', can: ['srcl2'], lua: true, fx: { k: 'phaoHoa', mau: '#ff1744' }, suCo: null, nguyHiem: 4, doan: 'mau',
    pt: 'Sr²⁺ → vạch đỏ',
    game: 'Đỏ rực như pháo hoa đêm giao thừa.',
    ngoaiDoi: 'Stronti cho lửa đỏ thẫm; đây cũng là chất tạo màu đỏ hay dùng trong pháo hoa (phần pháo hoa: kiến thức chung, nhãn G).', nhan: 'A', nguon: ['rscLua'],
    phongDai: 'Như trên.', goiY: 'Muối stronti + lửa.' },
  { id: 'lua-cu', ten: 'Pháo hoa xanh ngọc', can: ['cucl2'], lua: true, fx: { k: 'phaoHoa', mau: '#1de9b6' }, suCo: null, nguyHiem: 4, doan: 'mau',
    pt: 'Cu²⁺ → vạch lục lam',
    game: 'Lửa xanh ngọc ma mị.',
    ngoaiDoi: 'Đồng cho lửa lục, lam.', nhan: 'A', nguon: ['rscLua'],
    phongDai: 'Như trên.', goiY: 'Muối đồng + lửa.' },
  { id: 'lua-ba', ten: 'Pháo hoa xanh táo', can: ['bacl2'], lua: true, fx: { k: 'phaoHoa', mau: '#9cff3a' }, suCo: null, nguyHiem: 4, doan: 'mau',
    pt: 'Ba²⁺ → vạch lục táo',
    game: 'Lửa xanh táo chói mắt.',
    ngoaiDoi: 'Bari cho lửa lục táo.', nhan: 'A', nguon: ['rscLua'],
    phongDai: 'Như trên.', goiY: 'Muối bari + lửa.' },

  /* ---- KHÁC ---- */
  { id: 'trung-hoa', ten: 'Trung hòa', can: ['naoh', 'hcl'], fx: { k: 'amLen' }, suCo: null, nguyHiem: 3, doan: 'khong',
    pt: 'NaOH + HCl → NaCl + H₂O + nhiệt',
    game: 'Ấm lên một chút, thành nước muối. Bình yên.',
    ngoaiDoi: 'Axit mạnh gặp bazơ mạnh tạo muối và nước, tỏa nhiệt.', nhan: 'G', nguon: ['kienThuc'],
    phongDai: 'Không phóng đại.', goiY: 'Axit mạnh + bazơ mạnh.' },
  { id: 'naoh-nuoc', ten: 'Xút tan tỏa nhiệt', can: ['naoh', '@nuoc'], fx: { k: 'amLen' }, suCo: null, nguyHiem: 3, doan: 'khong',
    pt: 'NaOH(r) → Na⁺ + OH⁻ + nhiệt',
    game: 'Cốc nóng lên, bốc hơi nhẹ.',
    ngoaiDoi: 'Xút hòa tan trong nước tỏa nhiều nhiệt; dung dịch ăn da.', nhan: 'G', nguon: ['kienThuc'],
    phongDai: 'Không phóng đại.', goiY: 'Xút + nước.' },
  { id: 'zn-hcl', ten: 'Kẽm sủi hiđro', can: ['zn', 'hcl'], fx: { k: 'suiBot' }, suCo: null, nguyHiem: 3, doan: 'bot',
    pt: 'Zn + 2HCl → ZnCl₂ + H₂↑',
    game: 'Sủi lăn tăn, bọt nổ lách tách.',
    ngoaiDoi: 'Kẽm tan trong axit clohiđric, sủi khí hiđro.', nhan: 'G', nguon: ['kienThuc'],
    phongDai: 'Không phóng đại.', goiY: 'Kim loại xám + axit trong dạ dày.' },
  { id: 'zn-hcl-lua', ten: 'Hiđro lép bép', can: ['zn', 'hcl'], lua: true, fx: { k: 'suiBot', lep: true }, suCo: null, nguyHiem: 4, doan: 'no',
    pt: 'Zn + 2HCl → ZnCl₂ + H₂↑; 2H₂ + O₂ → 2H₂O',
    game: 'Bọt hiđro bay lên gặp lửa: lép bép, póc póc.',
    ngoaiDoi: 'Hiđro cháy với tiếng "póc" nhỏ khi đưa lửa lại gần (phép thử hiđro quen thuộc ở trường).', nhan: 'G', nguon: ['coS140'],
    phongDai: 'Gần đúng.', goiY: 'Kẽm + axit + lửa.' },
  { id: 'dakho-nuoc', ten: 'Sương mù ma quái', can: ['daco2', '@nuoc'], tucThi: true, fx: { k: 'suongMu' }, suCo: null, nguyHiem: 2, doan: 'bot',
    pt: 'CO₂(r) → CO₂(k), hơi nước ngưng thành sương',
    game: 'Sương trắng tràn khỏi cốc, chảy lan khắp mặt bàn.',
    ngoaiDoi: 'Đá khô thăng hoa trong nước, khí lạnh làm hơi nước ngưng thành sương. Đá khô rất lạnh, cầm tay trần bị bỏng lạnh.', nhan: 'G', nguon: ['kienThuc'],
    phongDai: 'Gần đúng.', goiY: 'CO₂ rắn + nước.' },
  { id: 'khoi-trang', ten: 'Khói trắng NH₄Cl', can: ['hcl', 'nh3'], fx: { k: 'khoiTrang' }, suCo: null, nguyHiem: 3, doan: 'bot',
    pt: 'NH₃ + HCl → NH₄Cl (khói rắn trắng)',
    game: 'Khói trắng dày đặc cuộn thành vòng.',
    ngoaiDoi: 'Hơi amoniac gặp hơi HCl tạo khói trắng amoni clorua (tinh thể rất nhỏ).', nhan: 'G', nguon: ['kienThuc'],
    phongDai: 'Vòng khói là trang trí.', goiY: 'Axit bay hơi + bazơ bay hơi.' },
  { id: 'ran-den', ten: 'Rắn đen', can: ['duong', 'soda'], lua: true, fx: { k: 'ranDen' }, suCo: null, nguyHiem: 2, doan: 'bot',
    pt: '2NaHCO₃ → Na₂CO₃ + CO₂ + H₂O; đường cháy thành carbon',
    game: 'Một con rắn than đen uốn éo mọc lên từ đĩa.',
    ngoaiDoi: 'Đường chảy, cháy thành carbon; CO₂ từ baking soda thổi phồng nó thành "rắn" vươn ra.', nhan: 'B', nguon: ['kienThuc'],
    phongDai: 'Rắn trong game dài và uốn nhiều hơn.', goiY: 'Đường + bột nở + lửa.' }
];

/* Câu mắng của Tiến sĩ Bảo Hộ. Hài, không tục, không nhắm vào nhóm người nào. */
const MANG = {
  chung: [
    'Trời đất quỷ thần thiên địa ơi! Em làm gì phòng lab của tôi thế này?!',
    'Tôi đi pha cốc cà phê có ba phút thôi đấy!',
    'Kính bảo hộ đeo trên trán là để làm đẹp à?!',
    'Cái bàn này mua bằng tiền đề tài cấp Bộ đấy, em biết không?!',
    'Em là sinh viên hay là đặc công gài mìn vậy?',
    'Tôi dạy hóa ba mươi năm, hôm nay mới gặp một ca như em!',
    'Muốn xem pháo hoa thì đợi Tết, đừng làm ở đây!',
    'Bảng nội quy to đùng trên tường kia, em đọc ngược à?',
    'Hiệu trưởng mà biết là tôi với em cùng đi viết bản kiểm điểm!',
    'Mai tôi lại phải đi giải trình với phòng Quản trị thiết bị rồi...',
    'Tôi không giận. Tôi chỉ đang... tính tiền đền.',
    'Tóc tôi bạc sẵn rồi, em định làm nó cháy luôn à?',
    'Nhật ký thí nghiệm đâu? Ghi vào: "Hôm nay em suýt thiêu rụi cả khoa"!',
    'Ai cho em vào đây? Ai? AI?!',
    'Phòng lab chứ có phải phim hành động đâu mà cháy nổ liên tục thế!',
    'Em làm thí nghiệm hay đang quay video câu view?',
    'Bình tĩnh. Hít thở. ...Không, tôi không bình tĩnh nổi!',
    'Nhìn cái trần nhà kìa! Sáng nay nó còn màu trắng!',
    'Cả lớp mà như em thì tôi xin về hưu sớm cho lành!',
    'Đây là lần thứ mấy rồi? Tôi hết ngón tay để đếm rồi!',
    'Em có biết bảo hiểm không chi trả cho mục "tò mò" không?',
    'Tôi vừa lau cái bàn này hôm qua đấy!',
    'Em định tốt nghiệp bằng cách cho nổ cả trường à?',
    'Thôi, lại phải đặt thêm một thùng bình chữa cháy nữa rồi.'
  ],
  'chay-kim-loai': [
    'Kim loại kiềm phải ngâm trong dầu hỏa, ai bảo em thả nó đi bơi?',
    'Đám cháy kim loại! Lấy cát! CÁT! Không phải nước!',
    'Lửa này không dập bằng nước được đâu, đừng có mà nghĩ tới!',
    'Hạt nhỏ bằng hạt đậu thôi, ai cho em thả cả cục to như viên kẹo?'
  ],
  'axit-bam': [
    'Chạy ra vòi rửa mắt ngay! Mắng sau, rửa trước!',
    'Mặt em suýt thành bản đồ địa hình rồi đấy, biết không!',
    'Em vừa tạo ra cơn mưa axit mini trong nhà. Rất KHÔNG ấn tượng.',
    'Rửa đủ mười lăm phút! Không phải vẩy vẩy hai giọt rồi thôi!'
  ],
  'chay-dau': [
    'Dầu cháy thì đậy kín! Đậy! Kín! Không phải tạt nước!',
    'Chăn chống cháy treo ngay cạnh tủ kia kìa, em không thấy à?',
    'Tắt lửa, đậy nắp, đứng yên. Ba việc thôi mà!'
  ],
  'chay-thuong': [
    'Cháy rồi! Bình CO₂ hay bột ABC, chọn nhanh lên!',
    'Lửa đang lan, em còn đứng ngắm à?!',
    'Đẹp không? Đẹp. Cháy không? CHÁY!'
  ],
  'khi-doc': [
    'Mùi gì thế này?! Em vừa chế khí độc trong phòng tôi à?!',
    'Bật tủ hút lên! Mở cửa sổ! Và nín thở giùm tôi!',
    'Tôi bảo em làm thí nghiệm, không bảo em làm bom thối!',
    'Khụ khụ... em... khụ... em sẽ phải nghe tôi mắng... khụ... sau!'
  ],
  'bot-tran': [
    'Đẹp lắm. Giờ thì cầm cây lau nhà lên, nghệ sĩ.',
    'Đây là phòng lab, không phải tiệc bọt ngoài bãi biển!',
    'Tôi vừa bước vào là trượt chân luôn rồi đấy!'
  ],
  sai: [
    'Bình CO₂ cho đám cháy kim loại?! Magie nó cháy cả trong CO₂ đấy em ơi!',
    'Nước vào kim loại đang cháy? Em đổ thêm dầu vào lửa theo đúng nghĩa đen luôn!',
    'Bột ABC không dùng cho kim loại cháy! Lấy cát! CÁT!',
    'Cây lau nhà không dập được lửa đâu! Sáng tạo đấy, nhưng KHÔNG!',
    'Đừng xịt bình chữa cháy vào mắt người! Mắt cần NƯỚC SẠCH!',
    'Quạt hút không dập được lửa đâu, nó chỉ cho lửa thêm gió thôi!',
    'Em định dập khí độc bằng cái gì? Bằng niềm tin à?',
    'Sai dụng cụ rồi! Đọc nhãn trên bình đi em!'
  ],
  gian: [
    'LẦN THỨ NĂM! Tôi sẽ treo ảnh em ở cửa: "CẤM VÀO"!',
    'Thôi tôi không mắng nữa. Tôi đi viết đơn xin nghỉ hưu đây.',
    'Từ mai em làm thí nghiệm trong... tưởng tượng thôi nhé!',
    'Có khi tôi nên gắn bình chữa cháy lên đầu em cho tiện.',
    'Tôi mua bảo hiểm nhân thọ rồi. Cảm ơn em đã nhắc.'
  ],
  khen: [
    'Hừm. Dập đúng cách đấy. Lần này tôi tạm tha.',
    'Được. Ít ra em còn biết dùng đúng dụng cụ.',
    'Nhanh đấy! Nhưng đừng tưởng tôi quên vụ vừa rồi.',
    'Đúng quy trình. Tôi suýt thì tự hào về em.',
    'Tốt. Giờ đi ghi biên bản sự cố đi.'
  ],
  khenDung: [
    'Đúng rồi! Axit vào nước, từ từ, khuấy đều. Con nhà ai mà ngoan thế!',
    'Thấy chưa, làm đúng thứ tự thì có gì đâu mà bùm.'
  ],
  tanHoang: [
    'Phòng lab của tôi... ba mươi năm cơ nghiệp... thành than rồi...',
    'Em ra ngoài. Đứng đó. Suy nghĩ về cuộc đời.',
    'Tôi sẽ đặt tên phòng mới theo tên em: "Phòng Tưởng Niệm Sự Cố".'
  ]
};

/* Câu khi trộn mà không có gì xảy ra */
const KHONG_GI = [
  'Không có gì xảy ra. Hỗn hợp chỉ lặng lẽ nhìn bạn.',
  'Im ắng. Có lẽ hai chất này không hợp nhau.',
  'Chẳng có gì. Thầy Bảo Hộ thở phào ở phòng bên.',
  'Hơi đục một chút. Thế thôi.',
  'Không phản ứng. Thử thêm lửa, hoặc một chất khác?'
];
