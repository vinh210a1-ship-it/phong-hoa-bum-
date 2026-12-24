/* PHÒNG HÓA BÙM! — HƯỚNG DẪN NGƯỜI MỚI (nạp cuối, sau ngau-bien.js)
   window.HuongDan = { su, xoa, choiLai, tat, buoc, dangDay, S }
   Một dấu chấm than vàng đứng trên đúng thứ cần bấm tiếp theo, kèm vài chữ. Không chặn, không làm tối màn hình:
   người chơi làm gì khác cũng được, dấu tự tính lại theo tình trạng thật của phòng (đọc cốc, tủ, túi đồ).
   Hai phần:
     1. Bài mở đầu đi qua ba phòng: một phản ứng ở lab → một món ghép nhanh ở Xưởng → đưa thầy uống.
     2. Thứ hay ho chưa đụng tới (Sách Thuốc, Sổ tay, bản đồ...): mỗi lúc một dấu, bấm vào là hết.
   Cốt truyện đang chạy thì dấu chỉ theo truyện, phần 2 nhường. Người đã chơi từ trước không bị nhắc; muốn xem thì mở lại trong Sổ tay.
   Mỗi lúc chỉ có một dấu. Lưu ở phb:huong-dan. Lớp CSS tiền tố hd-. */
window.HuongDan = (() => {
  const $ = (id) => document.getElementById(id);
  const P = window.__phb;
  const PU_DAU = ['giam', 'soda'], THUOC_DAU = ['x-nam', 'n-sua']; // Núi lửa nhà bếp; Nấm phát sáng + Sữa = Thuốc Phát Sáng
  const CAN_PU = typeof ARC1 !== 'undefined' ? ARC1.canPU : 5;
  const CHAN = 45000; // một dấu ở phần 2 hiện đủ chừng này mà không ai bấm thì thôi, khỏi nhắc

  /* ---------- trạng thái ---------- */
  const moi = () => ({ v: 1, tat: false, lai: false, da: {}, thay: {} }); // lai: người chơi tự bấm mở lại từ Sổ tay
  function doc() {
    let o; try { o = JSON.parse(localStorage.getItem('phb:huong-dan')); } catch (e) { /* hỏng thì làm mới */ }
    const s = moi();
    if (o && typeof o === 'object') {
      s.tat = !!o.tat; s.lai = !!o.lai;
      for (const k of ['da', 'thay']) if (o[k] && typeof o[k] === 'object') s[k] = { ...o[k] };
      return s;
    }
    // chưa có bản lưu: ai đã chơi rồi thì không dạy lại từ đầu
    const che = window.CheTao ? window.CheTao.D.che.size : 0;
    if (P.G.khamPha.size >= CAN_PU) s.tat = true;
    else { if (P.G.khamPha.size) s.da.pu = 1; if (che) s.da.che = 1; }
    return s;
  }
  let S = doc();
  const luu = () => { try { localStorage.setItem('phb:huong-dan', JSON.stringify(S)); } catch (e) { /* bỏ qua */ } };
  luu();

  /* ---------- chỗ cần chỉ ---------- */
  const TEN = { lab: 'Vào phòng lab', xuong: 'Sang Xưởng', gs: 'Sang gặp thầy' };
  const cua = (p, chu) => ({ id: 'cua-' + p, el: document.querySelector(`.cua-phong[data-phong="${p}"]`), chu: chu || TEN[p] });
  const khoMo = (id) => { const k = $(id); return !!k && !k.hidden; };
  const nutXong = (id) => ({ id: 'xong-' + id, el: document.querySelector(`#${id} .kho-xong`), chu: 'Đủ rồi, đóng tủ' });

  function lab() {
    if (Phong.phong !== 'lab') return cua('lab');
    const G = P.G; if (G.dangChay || G.suCo) return null;
    const mo = khoMo('khoLab'), thieu = PU_DAU.filter((x) => !G.coc.includes(x)), la = G.coc.some((x) => !PU_DAU.includes(x));
    if (la) return mo ? nutXong('khoLab') : { id: 'do', el: $('nDo'), chu: 'Lạc chất khác rồi, đổ cốc làm lại' };
    if (!thieu.length) return mo ? nutXong('khoLab') : { id: 'tron', el: $('nTron'), chu: 'Bấm TRỘN xem sao!' };
    if (!mo) return { id: 'tu', el: $('nTuKho'), chu: 'Mở tủ hóa chất' };
    const ch = CHAT.find((c) => c.id === thieu[0]), lo = document.querySelector(`#khoLab .lo[data-id="${ch.id}"]`);
    if (lo) return { id: 'lo-' + ch.id, el: lo, chu: 'Cho ' + ch.ten + ' vào cốc' };
    const nhom = NHOM.find((n) => n.id === ch.nhom);
    return { id: 'nhom', el: [...$('tab').children].find((b) => b.textContent === nhom.ten), chu: 'Mở ngăn ' + nhom.ten };
  }
  function xuong() {
    if (Phong.phong !== 'xuong') return cua('xuong');
    if (!khoMo('khoXuong')) return { id: 'tuX', el: $('nTuKhoX'), chu: 'Mở tủ nguyên liệu' };
    if (window.GhepNhanh && window.GhepNhanh.cheDo !== 'ghep') return { id: 'cheDo', el: document.querySelector('[data-gn-cd="ghep"]'), chu: 'Bật Ghép nhanh' };
    const nl = (id) => document.querySelector(`#xNL .nl[data-nl="${id}"]`), chon = document.querySelector('#xNL .gn-chon');
    const [a, b] = THUOC_DAU; let c = a;
    if (chon) { if (chon === nl(a)) c = b; else if (chon !== nl(b)) return null; } // đang tự thử cặp khác thì để yên
    return { id: 'nl-' + c, el: nl(c), chu: (chon ? 'Rồi chạm ' : 'Chạm ') + Phong.NL[c].ten };
  }
  const coThuoc = () => Phong.TUI.find((m) => THUOC[m.thuoc] && !['dauPhuSuong', 'hoiAm'].includes(m.thuoc) && !THUOC[m.thuoc].bom); // đừng mời thầy uống chai để lau đồng hồ hay chai của Bá tước
  function thay() {
    if (Phong.phong !== 'gs') return khoMo('khoXuong') ? nutXong('khoXuong') : cua('gs', 'Đem thuốc sang cho thầy');
    const m = coThuoc();
    return { id: 'dua', el: document.querySelector(`#tuiGS .mon[data-ma="${m.ma}"] [data-dua], .mon[data-ma="${m.ma}"] [data-dua]`), chu: 'Mời thầy uống thử' };
  }
  // Phần 2: xếp theo thứ tự nên biết trước
  const KHAC = [
    { id: 'chi', p: 'lab', el: () => $('nChiToi'), chu: 'Bí thì bấm đây' },
    { id: 'sach', p: 'xuong', el: () => $('xSach'), chu: 'Sách Thuốc nhiều trang bí ẩn' },
    { id: 'banDo', p: 'gs', el: () => document.querySelectorAll('#bdVong .bd-mv')[8], vung: '#bdVong', chu: 'Bản đồ vỡ của thầy' },
    { id: 'liko', p: 'gs', el: () => $('likoKhung'), chu: 'Chào Liko một tiếng' },
    { id: 'tuNB', p: 'gs', el: () => $('nTuNB'), chu: 'Đủ bánh răng, mở thử đi', khi: () => window.NgauBien && window.NgauBien.soDu() >= NGAU_BIEN.gia },
    { id: 'soTay', el: () => $('nSoTay'), chu: 'Nhiệm vụ và sổ sách ở đây' }
  ];
  let doiUong = 0; // vừa đưa thuốc: chờ uống xong mới báo tới, đừng chỉ tiếp
  const truyen = () => (window.Truyen ? window.Truyen.buoc() : 'cho');
  // Truyện đang chạy: chỉ phòng cần tới và chỗ bắt đầu, còn câu đố để người chơi tự giải
  const CAM = { dung: ['Đem chai về lau đồng hồ', 'Lau giúp thầy nhé'], bien: ['Về lau biển tên hộp nhạc', 'Lau nhẹ thôi nhé'], cuaSo: ['Đem thuốc tới cửa sổ', 'Một giọt là đủ'], vinh: ['Quay lại Vịnh', 'Một giọt là tới'], dua2: ['Đem tờ giấy tới Cổng Triều', 'Đem tới bên ngọn đèn'], dua: ['Đem thuốc cho Bá tước', 'Bá tước đang đợi'] };
  const VE = { chieu: 'Liko rủ bạn sang chơi', mua: 'Mưa còn rơi, về cứu đồ sắt', phim1: 'Có tiếng gõ cửa bên phòng thầy', phim2: 'Lá thư còn đang đọc dở', kim: 'Còn thiếu một món, hỏi thầy xem', phim3: 'Bá tước vừa uống xong', phim4: 'Bá tước còn đang đợi', phim5: 'Cánh cổng sắp gãy rồi', ve: 'Có người sang chơi nhà' }; // vào phòng thầy là chuyện tự chạy tiếp
  let choiTu = 0; // buổi chiều: để người chơi tự ngó nghiêng một lúc rồi mới chỉ bàn cờ
  function theoTruyen(tr) {
    const ph = Phong.phong, o = (x) => ({ ...x, sau: true });
    if (tr === 'gs') return ph === 'gs' ? null : o(cua('gs', 'Thầy vừa kêu lên, sang xem!'));
    if (tr === 'chieu' && ph === 'gs') {
      const da = window.Truyen.S.da; choiTu = choiTu || performance.now();
      return da.moiCo || performance.now() - choiTu > 25000 ? { id: 'co', el: $('banCoLk'), chu: 'Đánh cờ với Liko', sau: true } : null;
    }
    if (tr === 'lab') return ph !== 'lab' ? o(cua('lab', 'Về lab hỏi mấy cái đinh')) : S.thay.chi || document.body.classList.contains('kho-mo') ? null : { id: 'chi', el: $('nChiToi'), chu: 'Bí thì bấm đây', khac: true };
    if (tr === 'xuong') return ph !== 'xuong' ? o(cua('xuong')) : S.da.che || khoMo('khoXuong') ? null : { id: 'tuX', el: $('nTuKhoX'), chu: 'Mở tủ nguyên liệu' };
    if (tr === 'lab2' || tr === 'lab3') return ph !== 'lab' ? o(cua('lab', tr === 'lab2' ? 'Bột rỉ nằm trong lab' : 'Về lab hỏi cái đinh')) : S.thay.chi || document.body.classList.contains('kho-mo') ? null : { id: 'chi', el: $('nChiToi'), chu: 'Bí thì bấm đây', khac: true };
    if (VE[tr]) return ph === 'gs' ? null : khoMo('khoXuong') ? nutXong('khoXuong') : o(cua('gs', VE[tr]));
    if (tr === 'muc' || tr === 'cheMua' || tr === 'che3') return ph !== 'xuong' ? o(cua('xuong')) : S.thay['tu-' + tr] || khoMo('khoXuong') ? null : { id: 'tu-' + tr, el: $('nTuKhoX'), chu: 'Mở tủ nguyên liệu', khac: true };
    if (CAM[tr]) return ph !== 'gs' ? (khoMo('khoXuong') ? nutXong('khoXuong') : o(cua('gs', CAM[tr][0]))) : { id: 'chai', el: document.querySelector('.tr-chai'), chu: CAM[tr][1], sau: true };
    return null;
  }
  function buoc() {
    if (S.tat || performance.now() < doiUong) return null;
    const tr = truyen(), dangTruyen = !['cho', 'gs2', 'gs3', 'xong3'].includes(tr); // gs2, gs3, xong3: hết một phần, người chơi đang rảnh
    if (!dangTruyen || S.lai) {
      if (!S.da.pu) return lab();
      if (!S.da.dua) return S.da.che && coThuoc() ? thay() : xuong();
    }
    if (dangTruyen) return theoTruyen(tr);
    if (P.G.khamPha.size < CAN_PU && Phong.phong !== 'lab') return { ...cua('lab', `Tìm thêm ${CAN_PU - P.G.khamPha.size} phản ứng nữa, chuyện lạ sẽ tới`), sau: true };
    if (document.body.classList.contains('kho-mo')) return null;
    const k = KHAC.find((x) => !S.thay[x.id] && (!x.p || x.p === Phong.phong) && (!x.khi || x.khi()));
    if (k) return { id: k.id, el: k.el(), chu: k.chu, vung: k.vung, khac: true };
    return (tr === 'gs2' || tr === 'gs3') && Phong.phong !== 'gs' ? { ...cua('gs', tr === 'gs2' ? 'Phòng thầy sáng nay im quá' : 'Hỏi thầy giúp Bá tước'), sau: true } : null;
  }

  /* ---------- dấu chấm than ---------- */
  const dau = document.createElement('div'); dau.className = 'hd-dau'; dau.hidden = true;
  dau.innerHTML = `<div class="hd-ghim" aria-hidden="true"><svg viewBox="0 0 48 60"><defs><linearGradient id="hdVang" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0b8"/><stop offset=".5" stop-color="#f0bd4a"/><stop offset="1" stop-color="#b87a1c"/></linearGradient></defs>
<path class="hd-giot" d="M24 58C20 49 5 40 5 23a19 19 0 0 1 38 0C43 40 28 49 24 58Z" fill="url(#hdVang)" stroke="#2a1608" stroke-width="2.6" stroke-linejoin="round"/><g class="hd-than"><circle cx="24" cy="23" r="14.5" fill="#a8261a" stroke="#5c120b" stroke-width="1.2"/><path d="M20.6 12.5h6.8l-1.5 13h-3.8Z" fill="#fff4d6"/><circle cx="24" cy="30.6" r="2.7" fill="#fff4d6"/></g></svg></div>
<div class="hd-chu"><span role="status"></span><button type="button" class="hd-tat" aria-label="Tắt hướng dẫn" title="Tắt hướng dẫn">×</button></div>`;
  document.body.appendChild(dau);
  const chuEl = dau.querySelector('.hd-chu'), loi = chuEl.querySelector('span');
  dau.querySelector('.hd-tat').onclick = (e) => { e.stopPropagation(); tat(); };

  // Đích có đang lộ ra không: thử vài điểm, có điểm nào bấm trúng đích là được
  function lo(el, r) {
    for (const [fx, fy] of [[0.5, 0.5], [0.5, 0.25], [0.25, 0.5], [0.75, 0.5], [0.5, 0.8]]) {
      const x = r.left + r.width * fx, y = r.top + r.height * fy;
      if (x < 0 || y < 0 || x > innerWidth || y > innerHeight) continue;
      const h = document.elementFromPoint(x, y); if (h && (el.contains(h) || h.contains(el) && h.closest('button') === el)) return true;
    }
    return false;
  }
  let dang = null, khoa = '', cuon = '', lauTu = 0, nhuong = 0, cho = null; // cho: chỗ đứng của dấu; đích tự nhún vài px thì dấu đứng yên, khỏi giật
  function dat() {
    const el = dang && dang.el, r = el && el.isConnected && $('manDau').hidden ? el.getBoundingClientRect() : null;
    if (!r || !r.width || !lo(el, r)) { dau.hidden = true; return false; }
    dau.hidden = false;
    const W = innerWidth, duoi = r.top < 96, x = Math.min(W - 28, Math.max(28, r.left + r.width / 2));
    const y = duoi ? r.bottom + 2 : r.top + Math.min(10, r.height * 0.12);
    if (!cho || cho.el !== el || Math.hypot(cho.x - x, cho.y - y) > 14) cho = { el, x, y };
    dau.classList.toggle('hd-duoi', duoi);
    dau.style.transform = `translate(${Math.round(cho.x)}px, ${Math.round(cho.y)}px)`;
    const w = chuEl.offsetWidth, l = Math.min(W - 8 - w, Math.max(8, cho.x - w / 2));
    chuEl.style.left = Math.round(l - cho.x) + 'px';
    if (deLen()) nhuong = performance.now() + 700; // khung kia vừa tắt thì chờ yên hẳn, khỏi nhấp nháy
    if (performance.now() < nhuong) { dau.hidden = true; return false; }
    return true;
  }
  // Dấu nhường mọi khung chữ khác: đang chồng lên lời nói hay thông báo thì ẩn, khung kia tắt thì hiện lại
  function deLen() {
    if (document.querySelector('.chuyen, .st-kp, .hu-lop')) return true; // cửa đang đóng mở, màn khám phá
    const o = [chuEl, dau.querySelector('.hd-ghim')].map((x) => x.getBoundingClientRect());
    return [...document.querySelectorAll('.loi.hien, .loi-nho.hien, #toast > div, .bang-bao, .tr-nhat')].some((e) => { const r = e.getBoundingClientRect(); return o.some((q) => q.left < r.right && r.left < q.right && q.top < r.bottom && r.top < q.bottom); });
  }
  const dangNoi = () => Phong.phong === 'gs' && LuotLoi.dangNoi;
  function nhip() {
    let b = buoc(); if (b && (b.sau || b.khac || b.id.startsWith('cua-')) && dangNoi()) b = null; // chờ thầy và Liko nói xong, đừng đè lên lời
    dang = b;
    const k = b ? b.id + '|' + b.chu : '';
    if (k !== khoa) {
      khoa = k; lauTu = 0; if (b) loi.textContent = b.chu;
      dau.classList.remove('hd-moi'); void dau.offsetWidth; dau.classList.add('hd-moi');
    }
    // đích nằm khuất trong vùng cuộn (tủ dài, túi đồ dài) thì cuộn tới một lần
    if (b && b.el && cuon !== k && (b.id.startsWith('lo-') || b.id.startsWith('nl-') || b.id === 'dua') && b.el.offsetParent) { cuon = k; b.el.scrollIntoView({ block: 'center', inline: 'center' }); }
    if (!b) cuon = '';
    if (dat() && b.khac && !document.hidden && (lauTu += 250) >= CHAN) { S.thay[b.id] = 1; luu(); }
  }
  setInterval(nhip, 250);
  window.addEventListener('resize', dat); document.addEventListener('scroll', dat, true);
  document.addEventListener('click', (e) => {
    if (dang && dang.khac && dang.el && (dang.el.contains(e.target) || (dang.vung && e.target.closest(dang.vung)))) { S.thay[dang.id] = 1; luu(); }
    if (e.target.closest('[data-dua], [data-dua-liko]') && !S.da.dua) doiUong = performance.now() + 7000;
    setTimeout(nhip, 40);
  }, true);

  /* ---------- các phòng báo tới (che-tao.js gọi su) ---------- */
  function su(k) {
    const m = { pu: 'pu', che: 'che', duaVinh: 'dua', duaLiko: 'dua' }[k]; if (!m || S.da[m]) return;
    if (m === 'dua' && !S.da.che) return; // đưa mẫu phản ứng thì chưa tính, còn món tự pha
    S.da[m] = 1; luu(); if (m === 'dua') doiUong = performance.now() + 5000; // để thầy diễn xong đã
    if (m === 'dua' && S.da.pu && !S.tat) setTimeout(() => P.toast('Thế là bạn đã biết cả ba phòng. Giờ cứ tự do quậy!', 4500), 3000);
  }
  function tat() { S.tat = true; luu(); capNut(); nhip(); P.toast('Đã tắt hướng dẫn. Muốn xem lại: Sổ tay → Hướng dẫn.', 4000); }
  function choiLai() { S = moi(); S.lai = true; luu(); capNut(); if (window.Kho) window.Kho.dong(); if (Phong.phong !== 'lab') Phong.diToi('lab'); nhip(); }
  function xoa() { S = moi(); luu(); capNut(); }

  /* ---------- mục trong Sổ tay ---------- */
  const nut = document.createElement('button'); nut.className = 'nut'; nut.id = 'nHuongDan';
  nut.innerHTML = '<b class="hd-ic" aria-hidden="true">!</b><span class="chu-muc"></span>';
  const con = () => !S.tat && (!S.da.dua || KHAC.some((x) => !S.thay[x.id]));
  function capNut() { nut.lastElementChild.textContent = con() ? 'Tắt hướng dẫn' : 'Hướng dẫn'; }
  nut.onclick = () => (con() ? tat() : choiLai());
  const menu = document.querySelector('.so-tay'); if (menu) menu.appendChild(nut);
  const nST = $('nSoTay'); if (nST) nST.addEventListener('click', capNut);
  capNut();

  const dangDay = () => !S.tat && !S.da.dua; // đang dạy thì các phòng bớt thông báo, khỏi chỉ hai hướng một lúc
  return { su, xoa, choiLai, tat, buoc, nhip, dangDay, get S() { return S; } };
})();
