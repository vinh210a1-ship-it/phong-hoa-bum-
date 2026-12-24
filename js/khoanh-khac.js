/* PHÒNG HÓA BÙM! — KHOẢNH KHẮC CỦA THẦY (nạp ngay sau mat-thay.js, trước tro-choi.js)
   Ngoài truyện, mỗi lúc đáng cười thì mặt truyện tranh của thầy (js/mat-thay.js) bật ra chỗ thầy đứng, nửa giây sau thầy mới nói.
   window.KhoanhKhac = {
     cau(khi)          một câu cho khoảnh khắc đó: { chu, khoa, mat }. Nghe hết các câu cùng khoảnh khắc rồi mới lặp
     matCua(khoa)      mặt đi kèm một câu có sẵn trong MANG, theo nhóm của câu (khóa dạng 'nhóm:số')
     hien(mat, khung)  bật mặt trong một căn phòng (phần tử .san). Trả số ms thầy nên im trước khi nói; 0 = không bật
     tat()             cất mặt ngay
   }
   Thầy đang biến hình, hay truyện đang diễn, thì không bật mặt. Thêm câu mới = thêm một dòng vào CAU (chỉ thêm ở cuối: số thứ tự được lưu trong sổ). */
window.KhoanhKhac = (() => {
  const CAU = [
    { khi: 'chao', mat: 'heHe', chu: 'A, em tới rồi! Phòng lab còn nguyên. Tạm thời.' },
    { khi: 'chaoNo', mat: 'heHe', chu: 'Tôi mới sơn lại trần đó. Em ngắm đi, chắc không được lâu.' },
    { khi: 'chaoKhuya', mat: 'ngoNgo', chu: 'Em chưa ngủ hả? Tôi cũng vậy. Tôi ngủ lúc dạy rồi.' },
    { khi: 'chaoDau', mat: 'heHe', chu: 'Chào em! Phòng lab của tôi đó, cứ tự nhiên. Nổ thì nổ vừa vừa thôi, tôi mới sơn trần.' },
    { khi: 'sapNo', mat: 'nhinCuoi', chu: 'Không, không có gì. Em làm tiếp đi. Tôi lùi ra đây chút thôi.' },
    { khi: 'noDau', mat: 'tinhBo', chu: 'Ừ. Cũng được.' },
    { khi: 'no', mat: 'hutCola', chu: 'Đẹp hơn lần trước. Khói tròn hơn.' },
    { khi: 'no', mat: 'tinhBo', chu: 'Cái bàn này giá hai triệu tư. Em vừa làm nó còn hai trăm.' },
    { khi: 'noTo', mat: 'soc', chu: 'Em có thấy lông mày tôi đâu không?' },
    { khi: 'moi', mat: 'haoHung', chu: 'Làm lại! Làm lại cho tôi coi! Nãy tôi chớp mắt!' },
    { khi: 'moi', mat: 'tuMan', chu: 'Tôi dạy đấy.' },
    { khi: 'moi', mat: 'cuoiDeu', chu: 'Em giỏi hơn tôi hồi bằng tuổi em. À không, bằng. Thôi, thua tôi chút xíu.' },
    { khi: 'khongHop', mat: 'ngoNgo', chu: 'Hai đứa nó giận nhau rồi.' },
    { khi: 'saiBa', mat: 'chanDoi', chu: 'Em không sai. Em kiên định.' },
    { khi: 'dapSai', mat: 'gaiDau', chu: 'Khoan khoan khoan, cái đó là cho nó ăn thêm đó!' },
    { khi: 'dapXong', mat: 'cuoiPha', chu: 'Cứu được rồi! Cứu được bánh mì của tôi rồi!' },
    { khi: 'dungLau', mat: 'hutCola', chu: 'Cứ nghĩ đi. Tôi rảnh. Tôi bận lắm, nhưng tôi rảnh.' },
    { khi: 'uongDo', mat: 'lietLuoi', chu: 'Ngon. Đừng làm lại.' },
    { khi: 'uongHay', mat: 'haoHung', chu: 'Còn không? Tôi hỏi cho người khác.' },
    { khi: 'nhot', mat: 'bumMieng', chu: 'Nhột! Nhột!' }
  ];
  // Mặt cho các câu mắng, câu khen có từ trước, theo nhóm trong MANG
  const NHOM = {
    chung: ['soc', 'tinhBo', 'nghien'], gian: ['chanDoi', 'nghien'], pu: ['soc', 'tinhBo'], tanHoang: ['soc', 'tinhBo'], khen: ['cuoiDeu', 'cuoiPha'], khenDung: ['tuMan', 'haoHung'], sai: ['gaiDau', 'nghiNgo'],
    'chay-kim-loai': ['soc', 'gaiDau'], 'axit-bam': ['soc'], 'chay-dau': ['gaiDau', 'soc'], 'chay-thuong': ['tinhBo', 'soc'], 'khi-doc': ['lietLuoi'], 'bot-tran': ['hutCola', 'tinhBo']
  };
  if (typeof MANG !== 'undefined') MANG.teu = CAU.map((c) => c.chu); // để câu đã nghe được ghi vào Sổ câu mắng như mọi câu khác

  const giam = matchMedia('(prefers-reduced-motion: reduce)'), daNoi = {}, luot = {};
  function cau(khi) {
    const ds = CAU.map((c, i) => ({ ...c, khoa: 'teu:' + i })).filter((c) => c.khi === khi); if (!ds.length) return null;
    const roi = daNoi[khi] = daNoi[khi] || new Set(); if (roi.size >= ds.length) roi.clear();
    const con = ds.filter((c) => !roi.has(c.khoa)), c = con[Math.floor(Math.random() * con.length)]; roi.add(c.khoa); return c;
  }
  function matCua(khoa) {
    const [nhom, so] = String(khoa || '').split(':'); if (nhom === 'teu') return (CAU[+so] || {}).mat || '';
    const ds = NHOM[nhom]; if (!ds) return ''; luot[nhom] = ((luot[nhom] === undefined ? Math.floor(Math.random() * ds.length) : luot[nhom]) + 1) % ds.length; return ds[luot[nhom]];
  }

  let o = null, hen = 0;
  function tat() { clearTimeout(hen); if (!o) return; const cu = o; o = null; cu.parentNode.classList.remove('kk-co'); cu.classList.remove('hien'); setTimeout(() => cu.remove(), 260); }
  function hien(mat, khung) {
    if (!khung || !window.MatTruyen || !MatTruyen.BO[mat] || document.body.classList.contains('tr-mo') || khung.querySelector('.gs[class*="bh-"]')) return 0;
    tat(); o = document.createElement('div'); o.className = 'kk-mat'; o.setAttribute('aria-hidden', 'true'); o.innerHTML = MatTruyen.svg(mat); khung.appendChild(o); khung.classList.add('kk-co');
    void o.offsetWidth; o.classList.add('hien'); hen = setTimeout(tat, 2300); return giam.matches ? 0 : 460;
  }
  return { cau, matCua, hien, tat };
})();
