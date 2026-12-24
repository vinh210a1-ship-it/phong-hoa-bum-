/* PHÒNG HÓA BÙM! — LỚP CỐT TRUYỆN (nạp sau ghep-nhanh.js, truyen-canh.js, lau-ri.js, co-that.js, phim.js; trước thu-ngau-bien.js; lời và dữ liệu ở du-lieu-9.js)
   window.Truyen = { vao, vaoGS, su, viecLab, moChat, thuSai, ganDung, soChuong, moSo, choiLai, xoa, dien, buoc, capNhat, S }
   Mỗi phản diện là một chương; chương chia thành ba phần, mỗi phần có một hoặc hai câu hỏi. Kịch bản bản 3 (24/12/2026): 13 cảnh, 5 phim, một cái kết.
   ARC1.chuong[] = các ĐOẠN theo thứ tự: so = phần số mấy, cau = câu hỏi số mấy, buoc = các bước thuộc đoạn đó.
   S.b là mốc đã lưu; buoc() là bước đang chơi, tính từ mốc và tình trạng thật (túi đồ, món đã chế):
     cho    → 'cho' chưa đủ ARC1.canPU phản ứng · 'gs' đủ rồi, đợi vào phòng thầy (Cảnh 1)
     lab    → tìm vì sao sắt rỉ: phản ứng dinh-ri và dinh-dau (Cảnh 2)
     xuong  → chế Dầu Phủ Sương · 'dung' có chai trong túi, lau đồng hồ bằng giẻ (Cảnh 3)
     chieu  → một buổi chiều không có gì: bấm quanh phòng, đánh cờ với Liko (Cảnh 4; S.da.co = ván cờ đã dở dang)
     lab2   → tìm thứ ăn được rỉ: phản ứng cola-gi (Cảnh 5)
     mua    → màn Mưa rỉ (S.da.mua = số phòng đã cứu)
     phim1  → PHIM 1 "Mưa trong nhà" → hết phần 1
     xong   → 'gs2' ghế của Liko trống (Cảnh 6)
     cua    → 'cheMua' chế Thuốc Mưa Ngược · 'cuaSo' đã có, nhỏ lên cửa sổ
     vinh   → Cảnh 7, 8, 9 ở Cổng Triều (S.da.vinh: 1 xem đồ xong · 2 nghe chuyện con cua xong)
     muc    → chế mực nước chanh · 'dua2' đã hiểu ra, đem tờ giấy qua cửa sổ
     phim2  → PHIM 2 "Đừng chờ con" → hết phần 2
     xong2  → 'gs3' thầy đưa trang sách kê chân bàn (Cảnh 10)
     bien   → lau biển tên trên hộp nhạc
     lab3   → tìm kim loại mòn thay sắt: phản ứng dinh-magie (Cảnh 11)
     ba3    → 'kim' xin thầy cây kim đồng hồ · 'che3' nấu Thuốc Hồi Âm · 'dua' có lọ trong túi (Cảnh 12)
     phim3, phim4, phim5 → ba phim liền nhau; đóng trang giữa chừng thì vào phòng thầy là xem tiếp phim đang dở
     ve     → Cảnh 13, nốt nước cờ, quà, hình cuối
     xong3  → hết chương 1
   Liko vắng mặt ở cả phòng thầy từ lúc hết PHIM 1 tới Cảnh 13: html[data-tr-liko="vang"].
   Các phòng gọi vào đây: phong.js (vao, vaoGS, ganDung), che-tao.js (su), gon.js (viecLab, moChat), tro-choi.js (moChat, thuSai), ngau-bien.js (soChuong).
   Không hẹn giờ, không thua, không mất đồ. Lưu ở phb:arc1 (v: 2; bản v: 1 cũ được chuyển sang trong doc()). Lớp CSS tiền tố tr-. */
window.Truyen = (() => {
  const $ = (id) => document.getElementById(id);
  const P = window.__phb, D = ARC1.chuong, GOC = document.documentElement;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const giam = matchMedia('(prefers-reduced-motion: reduce)');
  const am = (k, ...a) => { try { if (typeof AmThanh !== 'undefined' && AmThanh[k]) AmThanh[k](...a); } catch (e) { /* không có tiếng */ } };
  const tieng = (k, ...a) => { try { if (window.PhimTieng && PhimTieng[k]) return PhimTieng[k](...a); } catch (e) { /* không có tiếng */ } }; // nhạc và tiếng của phim (js/phim-tieng.js)
  const cho = (ms) => new Promise((r) => setTimeout(r, ms));
  const THUOC_CAN = 'dauPhuSuong';
  const MOC = ['cho', 'lab', 'xuong', 'chieu', 'lab2', 'mua', 'phim1', 'xong', 'cua', 'vinh', 'muc', 'phim2', 'xong2', 'bien', 'lab3', 'ba3', 'phim3', 'phim4', 'phim5', 've', 'xong3'];
  const HET = ['cho', 'xong', 'xong2', 'xong3']; // mốc đứng ở đầu phần 1, 2, 3 và lúc hết chương
  const MANH = D.flatMap((c) => c.manhMoi), TAM = (b) => MOC.indexOf(b);
  const [D1, D2, D3, D4] = D; // D1, D2: phần 1 · D3: phần 2 · D4: phần 3

  /* ---------- trạng thái ---------- */
  const moi = () => ({ v: 2, b: 'cho', bc: [], da: {}, goi: {}, xong: [], phim: [], lai: false, bao: false, truoc: null });
  // Bản lưu trước 24/12/2026 (v: 1) có các bước khác: ai đang dở thì về đầu phần tương ứng của truyện mới, ai xong chương 1 vẫn tính là xong và được mời chơi lại.
  const TU_CU = { xong: 'chieu', bien: 'phim1', giay: 'phim1', muc: 'phim1', cua: 'phim1', xong2: 'phim1', lab3: 'phim1', ba3: 'phim1', chon: 'phim1' };
  const locBC = (ds) => ds.filter((x) => MANH.some((m) => m.id === x));
  function doc() {
    let o; try { o = JSON.parse(localStorage.getItem('phb:arc1')); } catch (e) { /* hỏng thì làm mới */ }
    const s = moi(); if (!o || typeof o !== 'object') return s;
    const cu = o.v !== 2, b = cu ? TU_CU[o.b] || o.b : o.b;
    if (MOC.includes(b)) s.b = b;
    if (Array.isArray(o.bc)) s.bc = locBC(o.bc);
    if (Array.isArray(o.xong)) s.xong = [...new Set(o.xong.filter((n) => D.some((c) => c.so === n)))];
    if (Array.isArray(o.phim)) s.phim = [...new Set(o.phim.filter((n) => ARC1.phim[n]))];
    for (const k of ['da', 'goi']) if (o[k] && typeof o[k] === 'object') s[k] = { ...o[k] };
    s.lai = !!o.lai && !cu; s.bao = !!o.bao;
    if (cu) { s.goi = {}; s.da = { mua: s.da.mua, moiLai: s.b === 'xong3' ? 1 : 0 }; }
    if (!cu && o.truoc && MOC.includes(o.truoc.b) && Array.isArray(o.truoc.bc)) s.truoc = { b: o.truoc.b, bc: locBC(o.truoc.bc), da: o.truoc.da && typeof o.truoc.da === 'object' ? o.truoc.da : {} };
    return s;
  }
  let S = doc();
  const luu = () => { try { localStorage.setItem('phb:arc1', JSON.stringify(S)); } catch (e) { /* bỏ qua */ } };
  const lo = (id) => Phong.TUI.find((m) => m.thuoc === id), chai = () => lo(THUOC_CAN);
  const vat = (id) => Phong.TUI.find((m) => m.loai === 'vat' && m.vat === id);
  const coMon = (id) => !!window.CheTao && window.CheTao.coNL(id);
  const moNL = (id, cach) => { if (window.CheTao) window.CheTao.moNL(id, cach || 'che'); };
  const admin = () => !!(window.Tram && window.Tram.laAdmin());
  const du = () => S.lai || P.G.khamPha.size >= ARC1.canPU;
  // món từng chế lúc trước thì tính luôn; đang chơi lại thì phải chế lại cho đủ vị
  const daChe = (id) => !!S.da[id] || Phong.TUI.some((m) => m.thuoc === id) || (!S.lai && !!window.CheTao && window.CheTao.D.che.has(id));
  function buoc() {
    switch (S.b) {
      case 'cho': return du() ? 'gs' : 'cho';
      case 'xuong': return chai() ? 'dung' : 'xuong';
      case 'xong': return 'gs2';
      case 'cua': return daChe('muaNguoc') ? 'cuaSo' : 'cheMua';
      case 'muc': return S.da.mucTangHinh ? 'dua2' : 'muc';
      case 'xong2': return 'gs3';
      case 'ba3': return !coMon('r-kim') ? 'kim' : lo('hoiAm') ? 'dua' : 'che3';
      default: return S.b;
    }
  }
  const doan = (b = buoc()) => D.find((c) => c.buoc.includes(b)) || (b === 'xong3' ? D4 : D1); // đoạn đang chơi
  const co = (id) => S.bc.includes(id);
  const duBC = () => doan().manhMoi.every((m) => !m.pu || m.phu || co(m.id));
  const likoVang = () => TAM(S.b) >= TAM('xong') && TAM(S.b) < TAM('ve'); // em đang ở với Bá tước
  const cauHoi = (C, b) => (C.hoiTheo && C.hoiTheo[b]) || C.hoi;

  /* ---------- chờ lúc rảnh: không chen ngang phản ứng, sự cố hay hộp đang mở ---------- */
  let ban = false, dangCanh = false; // đang diễn cảnh thoại · đang ở một cảnh lớn (Mưa rỉ, phim, ván cờ, Cổng Triều)
  function ranh(o = {}) {
    const G = P.G;
    if (ban || dangCanh || !$('manDau').hidden || G.dangChay || G.suCo || !$('manThe').hidden || !$('manGram').hidden) return false;
    if (document.querySelector('.st-kp, .tr-nhat') || ['loi', 'xLoi'].some((id) => { const n = $(id); return n && n.classList.contains('hien') && n.getClientRects().length; })) return false; // thầy, Liko nói xong đã (câu dở ở phòng khác thì thôi)
    if (Phong.phong === 'gs' && LuotLoi.dangNoi) { if (o.ngat) LuotLoi.xoa(); return false; } // o.ngat: cảnh truyện mở đầu, khỏi đợi hết hàng lời khen nhiệm vụ
    if (!o.kho && document.body.classList.contains('kho-mo')) return false;
    return !o.phong || Phong.phong === o.phong;
  }
  const henCho = {};
  // Mỗi khóa chỉ một lượt chờ. Rời phòng thì bỏ, lần sau vào lại sẽ hẹn lại.
  function choRanh(khoa, fn, o = {}) {
    clearInterval(henCho[khoa]); let yen = 0; // phải rảnh liền 4 nhịp (~1 giây): thầy hay nói thêm một câu ngay sau khi đóng thẻ
    henCho[khoa] = setInterval(() => {
      if (o.phong && Phong.phong !== o.phong) { clearInterval(henCho[khoa]); return; }
      yen = ranh(o) ? yen + 1 : 0; if (yen < 4) return;
      clearInterval(henCho[khoa]); fn();
    }, 260);
  }

  /* ================= CẢNH THOẠI ================= */
  const lop = document.createElement('div');
  lop.className = 'tr-lop'; lop.hidden = true; lop.setAttribute('role', 'dialog'); lop.setAttribute('aria-modal', 'true'); lop.setAttribute('aria-label', 'Cảnh truyện');
  lop.innerHTML = `<button type="button" class="tr-qua" id="trQua">Bỏ qua</button>
<div class="tr-mua" id="trMua" aria-hidden="true"></div><div class="tr-giua" id="trGiua"></div>
<div class="tr-day"><div class="tr-mat tr-gs" id="trGS" aria-hidden="true"></div><div class="tr-mat tr-fe" id="trFE" aria-hidden="true"></div><div class="tr-mat tr-lk" id="trLK" aria-hidden="true"></div>
<div class="tr-omat" id="trOMat" aria-hidden="true"></div>
<div class="tr-khung"><small id="trTen"></small><p id="trChu" aria-live="polite"></p><button type="button" class="tr-tiep" id="trTiep" aria-label="Tiếp">▾</button></div></div>`;
  document.body.appendChild(lop);
  const rieng = (K, khung, o) => { const n = K.tao(khung, o); const i = K.tatCa.indexOf(n); if (i >= 0) K.tatCa.splice(i, 1); return n; };
  let MGS = null, MLK = null, MFE = null;
  function dungMat() {
    if (MGS) return;
    MGS = rieng(GiaoSu, $('trGS'), { ghi: (bc) => P.ghiBC && P.ghiBC(bc) });
    MLK = rieng(Liko, $('trLK'));
    MFE = rieng(Ferro, $('trFE'));
  }
  /* Ô mặt truyện tranh của thầy (js/mat-thay.js): bật ra trước chữ nửa giây, đứng chừng hai giây, rồi trả chỗ cho mặt tròn quen thuộc */
  let henMat = 0;
  function hienMat(ten) {
    const o = $('trOMat'); clearTimeout(henMat); if (!window.MatTruyen || !MatTruyen.BO[ten]) return false;
    o.innerHTML = MatTruyen.svg(ten); o.classList.remove('hien'); void o.offsetWidth; o.classList.add('hien'); lop.classList.add('tr-co-omat');
    am('tach', 0.35); henMat = setTimeout(anMat, 2100); return true;
  }
  function anMat() { clearTimeout(henMat); $('trOMat').classList.remove('hien'); lop.classList.remove('tr-co-omat'); }
  const theHTML = () => `<div class="tr-the"><i class="tr-dinh"></i><i class="tr-dinh"></i><b>${esc(ARC1.the.ten)}</b><small>${esc(ARC1.the.tuoc)}</small><p>${esc(ARC1.the.chu)}</p></div>`;
  const trangHTML = () => `<div class="tr-chay tr-ke">${D4.loiTrang.map((t) => `<p>${esc(t)}</p>`).join('')}</div>`;
  let idHoi = 0;
  // Huy chương dấu hỏi khắc đồng. day: 0 = rỗng, 1 = mới biết một nửa
  function hoiSVG(day) {
    const g = 'trDong' + (++idHoi);
    const vach = Array.from({ length: 36 }, (_, i) => `<path d="M60 10v${i % 3 ? 4 : 8}" transform="rotate(${i * 10} 60 60)"/>`).join('');
    return `<svg class="tr-huy" viewBox="0 0 120 120" aria-hidden="true"><defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6dca0"/><stop offset=".45" stop-color="#b9843a"/><stop offset="1" stop-color="#6a4316"/></linearGradient></defs>
<circle cx="60" cy="60" r="56" fill="url(#${g})" stroke="#2a1608" stroke-width="3"/><circle cx="60" cy="60" r="42" fill="#3a2210" stroke="#2a1608" stroke-width="2"/>${day ? '<path d="M18 60a42 42 0 0 0 84 0Z" fill="#8a5a22"/>' : ''}
<g stroke="#4a2c10" stroke-width="1.6">${vach}</g><text x="60" y="82" text-anchor="middle" font-family="Cormorant Garamond, serif" font-weight="700" font-size="68" fill="url(#${g})" stroke="#f6dca0" stroke-width=".6">?</text></svg>`;
  }
  // Bài hát trong hộp nhạc: nửa đầu hộp tự hát, nửa sau Liko ngân tiếp. Phim dùng lại đúng bài này.
  const NHAC = [[523.25, 659.25, 783.99, 659.25, 880, 783.99, 659.25], [698.46, 659.25, 587.33, 659.25, 587.33, 493.88, 523.25]];
  let henNhac = [];
  function hat(nua, nhip = 380, to = 1) {
    henNhac.forEach(clearTimeout); const hn = $('trHopNhac');
    henNhac = NHAC[nua].map((f, i) => setTimeout(() => { if (window.PhimTieng) tieng('not', f, { to }); else am('tiengVinh', f); }, i * nhip));
    if (hn) { hn.classList.remove('tr-ngan'); void hn.getBoundingClientRect(); hn.classList.add('tr-ngan'); }
  }
  /* Người áo xám: chỉ là một cái bóng đứng xa trên mặt nước, không nét mặt */
  let xam = null;
  const xamSVG = '<svg viewBox="0 0 80 190" aria-hidden="true"><g fill="#8d97a3"><path d="M40 6c7 0 11 6 11 13 0 5-2 9-5 11 12 3 18 12 20 26 3 20 6 58 7 76H7c1-18 4-56 7-76 2-14 8-23 20-26-3-2-5-6-5-11 0-7 4-13 11-13Z"/></g><path d="M34 34q6 5 12 0l-3 98h-6Z" fill="#6f7985"/><g opacity=".35" transform="translate(0 268) scale(1 -1)"><path d="M29 132h22l18-0H7Z" fill="#8d97a3"/><path d="M8 132h64c-1 14-4 30-8 42H16c-4-12-7-28-8-42Z" fill="#8d97a3"/></g><ellipse cx="40" cy="133" rx="44" ry="4" fill="#dfe6ee" opacity=".5"/></svg>';
  const themVat = (id) => { if (!vat(id)) Phong.themTui({ loai: 'vat', vat: id, g: 0 }); };
  const LAM = {
    tichTac() { [0, 0.5, 1.1, 1.9, 3].forEach((s, i) => setTimeout(() => am('tach', 0.55 - i * 0.07), s * 1000)); },
    dung() { GOC.dataset.tr = 'hong'; am('cong'); am('roRit', 0.7); },
    tinh() { am('tiengVinh', 1318.5); const h = $('trHopNhac'); if (h) { h.classList.remove('tr-ngan'); void h.getBoundingClientRect(); h.classList.add('tr-ngan'); } },
    hopMo() { GOC.dataset.trHop = 'mo'; am('tach', 0.6); am('leng', 4); },
    nhac1() { hat(0); },
    nhac2() { hat(1); },
    nganNho() { hat(1, 620, 0.32); }, // Liko ngân nửa sau lúc buồn ngủ, rất nhỏ; không ai nhắc tới
    chieu() { GOC.dataset.trTroi = 'chieu'; am('nhac', false); const r = $('dvRadio'); if (r) r.classList.remove('bat'); tieng('nhac', 'simplicity', { to: 0.5, vao: 2.5, lap: true }); },
    toi() { GOC.dataset.trTroi = ''; tieng('tatNhac', 3); },
    muaNguoc() { if (!lop.classList.contains('tr-ngoai')) { GOC.dataset.trTroi = 'mua'; $('trMua').innerHTML = window.TruyenCanh.mua(giam.matches ? 14 : 60, 5); } am('suiBot', 1.4); },
    roi() { am('cong'); am('giay'); },
    lonNuoc() { themVat('lonNuoc'); am('leng', 3); },
    nhin() { window.TruyenCanh.cong.nhin(); },
    giotAm() { am('leng', 3); if (window.CheTao) moNL('r-nuocmatliko', 'nv'); },
    ket() { tieng('tieng', 'ket'); }, // tiếng khuỷu tay trái: chỉ dùng ở PHIM 1, ở đây và ở PHIM 4
    xamToi() { if (xam) xam.remove(); xam = document.createElement('div'); xam.className = 'tr-xam'; xam.setAttribute('aria-hidden', 'true'); xam.innerHTML = xamSVG; document.body.appendChild(xam); am('gio', 1.2); },
    xamDi() { const x = xam; xam = null; if (x) { x.classList.add('tr-tan'); setTimeout(() => x.remove(), 1200); } },
    demVinh() { lop.classList.add('tr-khuya'); },
    toGiay() { am('giay'); $('trGiua').innerHTML = `<div class="tr-to">${giaySVG}</div>`; },
    giaiDieu() { moNL('r-giaidieu'); am('khamPha'); },
    beKim() { S.da.kimBe = 1; luu(); GOC.dataset.trKim = 'be'; am('cong'); am('tach', 0.7); },
    cuaMo() { am('cong'); am('roRit', 0.4); },
    dongHoSat() { themVat('dongHoSat'); am('leng', 5); },
    loMua() { S.da.loMua = 1; luu(); GOC.dataset.trLo = '1'; am('leng', 6); }
  };
  const PHAI_LAM = ['dung', 'hopMo', 'chieu', 'toi', 'lonNuoc', 'giotAm', 'xamDi', 'giaiDieu', 'beKim', 'dongHoSat', 'loMua']; // bấm Bỏ qua thì mấy việc này vẫn phải xảy ra
  const TEN_AI = { gs: 'Mr. Vinh Messi', lk: 'Liko Ronaldo', fe: 'Bá tước Ferro', xam: 'Người áo xám', ban: 'Bạn', the: 'Tấm danh thiếp bằng sắt', trang: 'Trang sách kê chân bàn' };
  const GIONG = { gs: 1.1, lk: 1.7, fe: 0.72, xam: 0.5 };
  // Diễn một danh sách câu. Bấm, Space, Enter: hiện hết câu rồi sang câu sau. Trả Promise khi xong.
  function dien(ds) {
    if (ban) return Promise.resolve(false);
    ds = ds.slice(); // câu người chơi chọn sẽ chèn thêm câu trả lời vào đây
    ban = true; dungMat(); LuotLoi.xoa(); const C = doan(); if (!dangCanh || !lop.classList.contains('tr-ngoai')) MFE.ri(TAM(S.b) >= TAM('ve') ? 0 : 1); // hết phim 5 thì Bá tước đã khỏi rỉ
    const truoc = document.activeElement, MAT = { gs: MGS, lk: MLK, fe: MFE };
    const chuEl = $('trChu'), tenEl = $('trTen'), giua = $('trGiua');
    lop.hidden = false; document.body.classList.add('tr-mo');
    let i = -1, go = 0, hen = 0, dangGo = false, daMat = false;
    return new Promise((xong) => {
      const tat = () => { clearInterval(go); clearTimeout(hen); dangGo = false; MGS.noi(false); MLK.noi(false); MFE.noi(false); };
      const boChon = () => { lop.classList.remove('tr-chon'); giua.innerHTML = ''; };
      function het() {
        tat(); anMat(); lop.hidden = true; giua.innerHTML = ''; $('trMua').innerHTML = ''; document.body.classList.remove('tr-mo'); lop.classList.remove('tr-khuya', 'tr-chon');
        if (xam) LAM.xamDi();
        document.removeEventListener('keydown', phim, true); lop.onclick = null;
        ban = false; if (truoc && truoc.isConnected && truoc.focus) truoc.focus({ preventScroll: true });
        xong(true);
      }
      function chon(d) { // người chơi chọn câu muốn hỏi; không có câu sai, không hẹn giờ
        lop.classList.add('tr-chon'); chuEl.textContent = '';
        giua.innerHTML = `<div class="tr-hoi-ds" role="group" aria-label="Bạn nói gì?">${d.chon.map((c, k) => `<button type="button" data-k="${k}">${esc(c.chu)}</button>`).join('')}</div>`;
        giua.querySelectorAll('button').forEach((b) => (b.onclick = (e) => { e.stopPropagation(); am('giay'); ds.splice(i + 1, 0, ...(d.chon[+b.dataset.k].tiep || [])); boChon(); $('trTiep').focus({ preventScroll: true }); cau(); }));
        giua.querySelector('button').focus({ preventScroll: true });
      }
      function cau() {
        i++; const d = ds[i]; if (!d) { het(); return; }
        tat(); const ai = d.ai;
        lop.dataset.ai = ai; giua.innerHTML = ''; chuEl.classList.toggle('tr-tham', !!d.tham);
        if (d.lam) LAM[d.lam]();
        if (MAT[ai] && !daMat) { daMat = true; lop.classList.add('tr-co-mat'); }
        // người trong phòng cũng đổi nét mặt theo, để hết cảnh không còn cười toe
        if (ai === 'gs') { MGS.bieuCam(d.bc); Phong.GS2.bieuCam(d.bc); } if (ai === 'lk') { MLK.bieuCam(d.bc); if (window.CheTao.LK) window.CheTao.LK.bieuCam(d.bc); }
        if (ai === 'gs') lop.classList.remove('tr-co-fe'); if (ai === 'fe') { MFE.bieuCam(d.bc); lop.classList.add('tr-co-fe'); } // Bá tước và thầy đứng chung một chỗ, ai nói người đó hiện
        tenEl.textContent = ai === 'hoi' ? 'Câu hỏi ' + (d.cau || C.cau) : TEN_AI[ai] || '';
        if (d.chon) { anMat(); chon(d); return; }
        if (ai === 'the') { giua.innerHTML = theHTML(); am('cong'); }
        if (ai === 'trang') { giua.innerHTML = trangHTML(); am('giay'); }
        if (ai === 'hoi') { giua.innerHTML = hoiSVG(0); am('leng', 5); }
        const chu = ai === 'the' ? 'Lạnh ngắt, mép đã rỉ. Ai đó đặt nó ngay ngắn trên bàn.' : ai === 'trang' ? 'Tờ giấy gấp tư, in vết chân bàn tròn vo ở chính giữa.' : ai === 'hoi' ? d.chu || cauHoi(C, buoc()) : d.chu;
        dien.chu = chu; const coMat = ai === 'gs' && d.mat ? hienMat(d.mat) : (anMat(), false);
        if (giam.matches) { chuEl.textContent = chu; return; }
        chuEl.textContent = ''; dangGo = true; let n = 0;
        hen = setTimeout(() => {
          if (MAT[ai]) MAT[ai].noi(true);
          go = setInterval(() => {
            chuEl.textContent = chu.slice(0, ++n);
            if (n % 2 === 0 && chu[n] !== ' ' && GIONG[ai] && !d.tham) am('noi', GIONG[ai]);
            if (n >= chu.length) tat();
          }, ai === 'ke' ? 34 : d.tham ? 44 : 24);
        }, (d.nghi || 0) + (coMat ? 460 : 0));
      }
      const tiep = () => { if (lop.classList.contains('tr-chon')) return; if (dangGo) { tat(); chuEl.textContent = dien.chu; } else cau(); };
      const boQua = () => { while (++i < ds.length) if (PHAI_LAM.includes(ds[i].lam)) LAM[ds[i].lam](); het(); };
      const phim = (e) => {
        const nut = lop.classList.contains('tr-chon') ? [...giua.querySelectorAll('button'), $('trQua')] : [$('trTiep'), $('trQua')];
        if (e.key === 'Tab') { e.preventDefault(); nut[(nut.indexOf(document.activeElement) + (e.shiftKey ? nut.length - 1 : 1)) % nut.length].focus(); return; }
        if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); boQua(); return; }
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); if (e.repeat) return; const n = document.activeElement; if (n === $('trQua')) boQua(); else if (lop.classList.contains('tr-chon')) { if (nut.includes(n)) n.click(); } else tiep(); }
      };
      document.addEventListener('keydown', phim, true);
      lop.onclick = (e) => { if (e.target.closest('#trQua')) boQua(); else tiep(); };
      lop.classList.remove('tr-co-mat', 'tr-co-fe', 'tr-chon');
      // Ai không có mặt thì đừng đứng ở đó: thầy không qua Cổng Triều, Liko đi vắng thì phòng thầy chỉ còn mình thầy
      const noi = new Set(ds.flatMap((d) => (d.chon ? d.chon.flatMap((c) => c.tiep || []) : [d])).map((d) => d.ai)), ngoai = lop.classList.contains('tr-ngoai');
      lop.classList.toggle('tr-vang-gs', ngoai && !noi.has('gs')); lop.classList.toggle('tr-vang-lk', !noi.has('lk') && (ngoai || likoVang()));
      $('trTiep').focus({ preventScroll: true });
      cau();
    });
  }

  /* ================= ĐỒ VẬT PHÒNG THẦY (vẽ thêm vào SVG) ================= */
  const san = $('sanGS'), svg = san.querySelector('svg.nen-gs'), DH = svg.querySelector('[data-dv="dongho"]');
  const NS = 'http://www.w3.org/2000/svg';
  const nhom = (html, thuoc) => { const g = document.createElementNS(NS, 'g'); Object.entries(thuoc || {}).forEach(([k, v]) => g.setAttribute(k, v)); g.innerHTML = html; return g; };
  function rngHat(h) { return () => { h = (h + 0x6D2B79F5) | 0; let t = Math.imul(h ^ (h >>> 15), 1 | h); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function domRi(r, x, y, co, mau) { // một đốm rỉ méo mó
    const n = 9, d = Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2, k = co * (0.6 + r() * 0.6); return [(x + Math.cos(a) * k).toFixed(1), (y + Math.sin(a) * k).toFixed(1)]; });
    const g = (p, q) => `${((+p[0] + +q[0]) / 2).toFixed(1)} ${((+p[1] + +q[1]) / 2).toFixed(1)}`;
    return `<path d="M${g(d[n - 1], d[0])}${d.map((p, i) => `Q${p[0]} ${p[1]} ${g(p, d[(i + 1) % n])}`).join('')}Z" fill="${mau}"/>`;
  }
  function veRi() {
    const r = rngHat(1912), M = ['#6e2a10', '#8f3d17', '#b0541f', '#c96f2e', '#4d1c0a'];
    let nang = '<circle cx="470" cy="80" r="43" fill="#7a3414" opacity=".72"/>', nhe = '';
    for (let i = 0; i < 210; i++) { const a = r() * 6.283, d = Math.sqrt(r()) * 41; nang += domRi(r, 470 + Math.cos(a) * d, 80 + Math.sin(a) * d, 1.2 + r() * r() * 6.5, M[Math.floor(r() * r() * 5)]); }
    for (let i = 0; i < 150; i++) { const a = r() * 6.283, d = Math.sqrt(r()) * 41; nang += `<circle cx="${(470 + Math.cos(a) * d).toFixed(1)}" cy="${(80 + Math.sin(a) * d).toFixed(1)}" r="${(0.3 + r() * 0.7).toFixed(1)}" fill="${r() > .5 ? '#e59a55' : '#2e0f05'}"/>`; }
    for (let i = 0; i < 44; i++) { const a = 0.35 + r() * 2.5, d = 37 + r() * 5; nhe += domRi(r, 470 + Math.cos(a) * d, 80 + Math.sin(a) * d, 0.9 + r() * 2.2, M[Math.floor(r() * 4)]); }
    let chay = ''; // vệt rỉ chảy xuống tường
    for (const [x, dai] of [[446, 20], [458, 34], [471, 26], [484, 40], [496, 18]]) { const y = 80 + Math.sqrt(Math.max(0, 41 * 41 - (x - 470) ** 2)); chay += `<path d="M${x - 1.8} ${y.toFixed(1)}q1.8 ${dai * 0.6} 1.8 ${dai}q0 -${dai * 0.4} 1.8 -${dai}Z" fill="#8f3d17" opacity=".62"/>`; }
    DH.appendChild(nhom(`<clipPath id="trKep"><circle cx="470" cy="80" r="43"/></clipPath><g class="tr-ri-nang" clip-path="url(#trKep)">${nang}</g><g class="tr-ri-chay">${chay}</g><g class="tr-ri-nhe" clip-path="url(#trKep)">${nhe}</g>`, { class: 'tr-ri', 'pointer-events': 'none' }));
  }
  function bamDuoc(g, fn) {
    g.setAttribute('role', 'button'); g.setAttribute('tabindex', '0');
    g.addEventListener('click', fn);
    g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(); } });
  }
  function dungDoVat() {
    veRi();
    const kinh = svg.lastElementChild; // lớp tối viền phòng, đồ mới phải nằm dưới nó
    // hộp nhạc trên kệ nhỏ dưới đồng hồ; biển tên bị rỉ che, lau sạch (phần 3) thì hiện chữ L và nắp mở (html[data-tr-hop])
    const hn = nhom(`<g transform="translate(0 -18)"><rect x="428" y="222" width="84" height="6" rx="1" fill="#4a2e18" stroke="#120a05"/><path d="M438 228l7 8M502 228l-7 8" stroke="#2a1a0e" stroke-width="3"/>
<g class="tr-hn-than"><g class="tr-hn-dong"><path d="M442 204L446 184H494L498 204Z" fill="#5a2416" stroke="#1e0a05" stroke-width="1.4"/><path d="M447.5 201L450.5 187H489.5L492.5 201Z" fill="none" stroke="url(#vang)" stroke-width="1.1"/><path d="M462 197q8-9 16 0M470 190v9" fill="none" stroke="#e2c47e" stroke-width="1.2" stroke-linecap="round"/></g>
<g class="tr-hn-mo"><path d="M442 197L446 164H494L498 197Z" fill="#5a2416" stroke="#1e0a05" stroke-width="1.4"/><path d="M447.5 194L450.5 168H489.5L492.5 194Z" fill="#7c2030" stroke="url(#vang)" stroke-width="1.1"/><rect x="442" y="196" width="56" height="8" fill="#1c0b06" stroke="#1e0a05" stroke-width="1"/><rect x="452" y="197.5" width="34" height="5.6" rx="2.6" fill="url(#vang)" stroke="#5a3a12" stroke-width=".6"/><path d="M458 198.4v1M463 200.6v1M469 198.6v1M474 201v1M480 199v1" stroke="#3a2208" stroke-width="1.2"/></g>
<rect x="440" y="203" width="60" height="19" rx="1.5" fill="#6e2e1c" stroke="#1e0a05" stroke-width="1.4"/><path d="M441 206H499" stroke="rgba(255,220,180,.55)" stroke-width="1"/><path d="M445 208v10M495 208v10" stroke="url(#vang)" stroke-width="2"/>
<rect x="455" y="208" width="30" height="9" rx="1" fill="#e2c47e" stroke="#2e0f05" stroke-width=".8"/><text x="461" y="215.6" font-size="9" font-weight="700" fill="#3a1c08" font-family="Cormorant Garamond, serif">L</text><path d="M467.5 213.5l3-2 2 2.4 3-2.8 2 2.6 3-2" fill="none" stroke="#9a7a40" stroke-width=".9"/><g class="tr-hn-ri"><rect x="455" y="208" width="30" height="9" rx="1" fill="#6e2a10"/><g fill="#b0541f"><circle cx="460" cy="211" r="1.8"/><circle cx="467" cy="214" r="2.2"/><circle cx="475" cy="211" r="1.6"/><circle cx="481" cy="214" r="1.7"/></g></g>
<path d="M500 212h7v-5" stroke="url(#vang)" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="507" cy="206" r="2.2" fill="url(#vang)" stroke="#5a3a12" stroke-width=".6"/>
<path class="tr-bong" d="M452 186l1.3 3 3 1.3-3 1.3-1.3 3-1.3-3-3-1.3 3-1.3Z" fill="#fffbe8"/></g><text class="tr-not" x="474" y="178" font-size="20" fill="#f3dc9c">♪</text></g>`, { class: 'dv', id: 'trHopNhac', 'aria-label': 'Hộp nhạc cũ' });
    svg.insertBefore(hn, kinh);
    bamDuoc(hn, () => {
      if (buoc() === 'bien') { KEO.bien.lam(); return; }
      if (buoc() === 'chieu' && bamChieu('hopNhac')) return;
      if (co('baiHat')) { hat(0); Phong.noiGS(...ARC1.noiCho.hopMo); return; }
      const d = DO_VAT_PHONG.hopNhac; am('cong'); Phong.noiGS(d.noi, d.bc);
    });
    // kệ nhỏ dưới giấy khen: ổ bánh mì của thầy; hết chương thì có thêm lọ đựng giọt mưa còn rơi ngược (html[data-tr-lo])
    const ke = nhom(`<rect x="292" y="191" width="88" height="6" rx="1" fill="#4a2e18" stroke="#120a05"/><path d="M302 197l7 7M370 197l-7 7" stroke="#2a1a0e" stroke-width="3"/>
<g class="tr-banh"><ellipse cx="322" cy="190" rx="25" ry="3.4" fill="#efe0bc" stroke="#5a3a12" stroke-width="1"/><path d="M300 187Q297 174 312 172Q330 168 340 174Q349 178 344 187Q322 191 300 187Z" fill="#d99a4e" stroke="#5a2f10" stroke-width="1.5"/><path d="M309 176q5 4 5 9M319 173q5 4 5 11M330 173q4 4 4 11" fill="none" stroke="#8a4f1c" stroke-width="1.5" stroke-linecap="round"/><path d="M305 179q3-4 9-4" fill="none" stroke="#f6cf92" stroke-width="1.6" stroke-linecap="round"/></g>`, { class: 'dv', id: 'trBanhMi', 'aria-label': 'Ổ bánh mì của thầy' });
    const loMua = nhom(`<path d="M354 191V168Q354 164 358 163V158H370V163Q374 164 374 168V191Z" fill="rgba(190,230,240,.22)" stroke="#d8f0f6" stroke-width="1.3"/><rect x="356.5" y="154" width="15" height="5" rx="1.5" fill="#9a6a34" stroke="#3a2010" stroke-width=".9"/><path d="M357 169v18" stroke="#fff" stroke-width="1.4" opacity=".6" stroke-linecap="round"/><path class="tr-giot" d="M364 171c3 4 4.4 6.4 4.4 8.600a4.4 4.4 0 0 1-8.8 0c0-2.2 1.4-4.6 4.4-8.600Z" fill="#9fe2f2" stroke="#2a6a80" stroke-width=".9"/>`, { class: 'dv tr-lo', id: 'trLoMua', 'aria-label': 'Giọt mưa rơi ngược trong lọ' });
    svg.insertBefore(ke, kinh); svg.insertBefore(loMua, kinh);
    bamDuoc(ke, () => { if (buoc() === 'chieu' && bamChieu('banhMi')) return; am('tach', 0.4); Phong.noiGS(...ARC1.noiCho.banhMi); });
    bamDuoc(loMua, () => { am('leng', 4); Phong.noiGS(...ARC1.noiCho.loMua); });
    // danh thiếp sắt dựng trên bàn, chỉ hiện khi truyện đã bắt đầu; hết chương thì bấm vào là sang thăm Cổng Triều
    const dt = nhom('<path d="M292 268L297 246L330 248L327 269Z" fill="#5d6269" stroke="#1a1c20" stroke-width="1.4"/><path d="M299 249L328 250.5" stroke="rgba(255,255,255,.5)"/><path d="M302 255H323M301 259.5H319" stroke="#23262b" stroke-width="1.3"/><path d="M292 268l4-15 3 4-2 5 5 1-2 5ZM327 269l1-8-5 3-3 5Z" fill="#a8461c"/>', { class: 'dv tr-dt', id: 'trDanhThiep', 'aria-label': 'Danh thiếp của Bá tước Ferro' });
    svg.insertBefore(dt, kinh);
    bamDuoc(dt, () => (S.b === 'xong3' ? thamVinh() : dien([{ ai: 'the' }])));
    // ngoài cửa sổ: trời chiều vàng (Cảnh 4), mưa rơi ngược (Cảnh 5). Nằm sau khung kính và rèm, trước trăng sao
    const kinhCS = dv('rem').querySelector('g[clip-path]'), r = rngHat(77);
    const giot = Array.from({ length: 34 }, () => { const x = 44 + r() * 134; return `<path d="M${x.toFixed(1)} 206v${(7 + r() * 9).toFixed(1)}" style="--t:${(0.8 + r() * 0.8).toFixed(2)}s;animation-delay:-${(r() * 2).toFixed(2)}s" stroke-width="${(0.8 + r()).toFixed(1)}"/>`; }).join('');
    kinhCS.appendChild(nhom(`<defs><linearGradient id="trChieu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8955a"/><stop offset=".55" stop-color="#f6c37c"/><stop offset="1" stop-color="#ffe3a6"/></linearGradient></defs><g class="tr-ngay"><path d="M42 200V102A69 58 0 0 1 180 102V200Z" fill="url(#trChieu)"/><circle cx="112" cy="158" r="17" fill="#fff3cf"/><path d="M42 186l18-10 14 6 16-12 20 8 14-10 20 8 14-6 22 10V200H42Z" fill="#6a4a4a"/><g fill="none" stroke="#7a4a3a" stroke-width="1.2" stroke-linecap="round"><path d="M70 96q4-4 7 0q3-4 7 0M92 84q3-3 6 0q3-3 6 0"/></g></g><g class="tr-mua-cs" stroke="#bfeaf0" stroke-linecap="round" fill="none">${giot}</g>`, { 'pointer-events': 'none' }));
    svg.insertBefore(nhom('<rect width="800" height="460" fill="#ffab52"/>', { class: 'tr-nang-chieu', 'pointer-events': 'none' }), kinh);
    // đang rỉ thì đồng hồ có lời riêng (chạy trước lời thường của phong.js)
    DH.addEventListener('click', (e) => {
      if (S.b !== 'lab' && S.b !== 'xuong') return;
      e.stopImmediatePropagation();
      if (buoc() === 'dung') { lauDongHo(); return; }
      am('cong'); Phong.noiGS(...ARC1.noiCho.dongHo);
    }, true);
    // cửa sổ: buổi chiều thì Liko kể chuyện giấc mơ; đúng bước thì bấm thẳng vào cũng được, khỏi kéo
    dv('rem').addEventListener('click', (e) => {
      const b = buoc(); if (b === 'chieu' && bamChieu('cuaSo')) { e.stopImmediatePropagation(); return; }
      if (KEO[b] && KEO[b].dich() === dv('rem')) { e.stopImmediatePropagation(); KEO[b].lam(); }
    }, true);
    // Liko và bàn cờ của em
    $('likoKhung').addEventListener('click', (e) => { if (buoc() === 'chieu' && bamChieu('hoiNho')) e.stopImmediatePropagation(); }, true);
    const bc = $('banCoLk');
    if (bc) { bc.addEventListener('click', (e) => { if (bamCo()) e.stopImmediatePropagation(); }, true); const s = bc.querySelector('svg'); if (s && window.CoThat) s.appendChild(nhom(CoThat.quanNho(), { class: 'tr-quan' })); }
    const nCo = $('nCo'); if (nCo) nCo.addEventListener('click', (e) => { if (bamCo()) e.stopImmediatePropagation(); }, true);
  }

  /* ---------- món cầm tay ở phòng thầy: kéo lên đúng chỗ, hoặc bấm thẳng vào chỗ đó ---------- */
  const dv = (id) => svg.querySelector(`[data-dv="${id}"]`);
  const chaiHinh = (id) => (window.SachThuoc ? window.SachThuoc.chaiSVG(id) : Phong.chaiHTML(THUOC[id].mau, id));
  const giaySVG = '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M10 12L46 6L56 16L54 54L14 58Z" fill="#fbf3dd" stroke="#6a4a24" stroke-width="2.4" stroke-linejoin="round"/><path d="M46 6L45 17L56 16Z" fill="#e2d2a8" stroke="#6a4a24" stroke-width="2" stroke-linejoin="round"/><path d="M12 34L54 31M33 9L35 56" stroke="#d9c79c" stroke-width="1.6"/></svg>';
  const KINH_CS = { cho: [220, 190], dich: () => dv('rem') };
  const KEO = { // cho = chỗ đứng (tọa độ tranh), dich = chỗ phải thả vào
    dung: { hinh: () => window.LauRi.gieSVG, chu: 'Kéo lên đồng hồ', nhan: 'Miếng giẻ thấm Dầu Phủ Sương: lau đồng hồ', cho: [396, 190], dich: () => DH, lam: () => lauDongHo() },
    bien: { hinh: () => window.LauRi.gieSVG, chu: 'Kéo lên hộp nhạc', nhan: 'Miếng giẻ thấm nước ngọt: lau biển tên trên hộp nhạc', cho: [396, 190], dich: () => $('trHopNhac'), lam: () => lauBien() },
    cuaSo: { ...KINH_CS, hinh: () => chaiHinh('muaNguoc'), chu: 'Kéo lên cửa sổ', cham: 'Chạm để nhỏ lên cửa sổ', nhan: 'Thuốc Mưa Ngược: nhỏ lên cửa sổ', lam: () => toiVinh() },
    vinh: { ...KINH_CS, hinh: () => chaiHinh('muaNguoc'), chu: 'Kéo lên cửa sổ', cham: 'Chạm để quay lại Vịnh', nhan: 'Thuốc Mưa Ngược: quay lại Vịnh', lam: () => toiVinh() },
    dua2: { ...KINH_CS, hinh: () => giaySVG, chu: 'Kéo lên cửa sổ', cham: 'Chạm để đem tới Cổng Triều', nhan: 'Tờ giấy trắng: đem tới bên ngọn đèn ở Cổng Triều', lam: () => docThu() },
    dua: { ...KINH_CS, hinh: () => chaiHinh('hoiAm'), chu: 'Kéo lên cửa sổ', cham: 'Chạm để đem tới Cổng Triều', nhan: 'Thuốc Hồi Âm: đem tới Cổng Triều', lam: () => duaHoiAm() }
  };
  const chaiEl = document.createElement('div');
  chaiEl.className = 'tr-chai'; chaiEl.hidden = true; chaiEl.setAttribute('role', 'button'); chaiEl.setAttribute('tabindex', '0');
  san.appendChild(chaiEl);
  let cam = ''; // bước của món đang bày ra
  const trenSan = (x, y) => { const p = svg.createSVGPoint(); p.x = x; p.y = y; const q = p.matrixTransform(svg.getScreenCTM()), s = san.getBoundingClientRect(); return { x: q.x - s.left, y: q.y - s.top }; };
  function datChai() { if (chaiEl.hidden) return; const p = trenSan(...KEO[cam].cho); chaiEl.style.left = Math.min(san.clientWidth - 64, Math.max(64, p.x)) + 'px'; chaiEl.style.top = p.y + 'px'; }
  // màn hình hẹp cắt mất mép tranh: chỗ phải thả nằm ngoài thì đổi lời, chạm vào món là dùng
  const khuat = (n) => { const r = n.getBoundingClientRect(), s = san.getBoundingClientRect(); return r.right < s.left + 30 || r.left > s.right - 30; };
  function veChai() {
    const b = buoc(), k = KEO[b], hien = !!k && Phong.phong === 'gs' && !dangCanh;
    if (hien && (chaiEl.hidden || cam !== b)) { cam = b; chaiEl.innerHTML = `${k.hinh()}<small>${khuat(k.dich()) ? k.cham || 'Chạm để dùng' : k.chu}</small>`; chaiEl.setAttribute('aria-label', k.nhan); chaiEl.dataset.mon = b; }
    chaiEl.hidden = !hien; datChai();
  }
  const dung1 = () => { const k = KEO[cam]; if (k && cam === buoc()) k.lam(); };
  Phong.keo(chaiEl, {
    khongCuon: true,
    batDau: () => { chaiEl.classList.add('tr-cam'); return null; },
    di: (x, y) => { const s = san.getBoundingClientRect(), n = KEO[cam].dich(); chaiEl.style.left = (x - s.left) + 'px'; chaiEl.style.top = (y - s.top) + 'px'; n.classList.toggle('tr-nhan', Phong.trong(n, x, y)); },
    tha: (x, y) => { const n = KEO[cam].dich(); chaiEl.classList.remove('tr-cam'); n.classList.remove('tr-nhan'); if (khuat(n) || Phong.trong(n, x, y)) dung1(); else datChai(); }
  });
  chaiEl.addEventListener('click', () => { if (!chaiEl.dataset.vuaKeo) dung1(); });
  chaiEl.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); dung1(); } });
  window.addEventListener('resize', datChai);

  /* ---------- việc dùng chung ---------- */
  function them(...ds) { ds.forEach((id) => { if (!co(id)) S.bc.push(id); }); luu(); }
  // Mở một cảnh lớn: khóa phòng lại, xong thì trả. fn trả false = người chơi để sau.
  async function canhLon(fn) { dangCanh = true; veChai(); if (window.Kho) window.Kho.dong(); try { return await fn(); } finally { dangCanh = false; capNhat(); } }
  // Mở Cổng Triều, diễn các cảnh trong lam(), rồi đóng cổng. o.khoi: Bá tước đã khỏi rỉ, mưa đã rơi xuống · o.truoc: việc làm trước khi cổng hiện · o.sangPhim: đóng cổng sau màn đen của phim
  async function sangVinh(lam, o = {}) {
    const canh = window.TruyenCanh.cong; dungMat();
    am('nuoc'); dv('rem').classList.add('tr-nhan'); await cho(giam.matches ? 100 : 700); dv('rem').classList.remove('tr-nhan');
    document.body.classList.add('tr-mo'); if (o.truoc) await o.truoc(); document.body.classList.add('tr-mo');
    canh.mo(); if (o.khoi && canh.doi) canh.doi(true); MFE.ri(o.khoi ? 0 : 1); await cho(giam.matches ? 100 : 1400);
    lop.classList.add('tr-ngoai'); await lam(); lop.classList.remove('tr-ngoai');
    if (o.sangPhim && window.Phim) await Phim.toi();
    await canh.dong();
  }
  // Một phim trong mạch truyện. Phim lỗi thì vẫn đi tiếp, không ai bị kẹt.
  async function xemPhim(n) {
    LuotLoi.xoa(); if (window.Kho) window.Kho.dong();
    try { if (window.Phim) await Phim.chay(n); } catch (e) { console.warn('Phim ' + n + ' không chạy được', e); }
    if (!S.phim.includes(n)) S.phim.push(n); luu();
  }
  function veChoCu() { // chơi lại một phần cũ xong thì về chỗ đang dở ở phần sau
    if (!S.truoc) return;
    S.b = S.truoc.b; S.bc = [...new Set([...S.bc, ...S.truoc.bc])]; S.da = { ...S.da, ...S.truoc.da }; S.truoc = null;
  }
  function xongPhan(C) { // S.b đã sang mốc hết phần
    const lanDau = !S.xong.includes(C.so); if (lanDau) S.xong.push(C.so);
    S.lai = false; veChoCu(); luu(); dangCanh = false; capNhat();
    if (C.qua) moNL(C.qua);
    if (window.CheTao) window.CheTao.su('truyen', C.so); // để chip bánh răng vẽ lại
    ketChuong(C, lanDau);
  }

  /* ================= PHẦN 1 ================= */
  async function batDau() { // Cảnh 1
    if (S.b !== 'cho' || !du() || ban || dangCanh) return;
    LuotLoi.boThongBao(ARC1.goiVao); await dien(D1.moDau);
    S.b = 'lab'; if (!co('the')) S.bc.push('the');
    // đã tìm ra phản ứng từ trước thì tính luôn (trừ khi chơi lại)
    if (!S.lai) D1.manhMoi.forEach((m) => { if (m.pu && P.G.khamPha.has(m.id) && !co(m.id)) S.bc.push(m.id); });
    luu(); capNhat();
    if (duBC()) choRanh('du', sangXuong);
  }
  async function sangXuong() { // đủ bằng chứng
    if (S.b !== 'lab' || !duBC()) return;
    await dien(D1.duBangChung); S.b = 'xuong'; luu(); capNhat();
  }
  // Mặt đồng hồ phóng to để lau: chép từ chính cái đồng hồ trên tường, bỏ lớp rỉ vẽ sẵn
  function dongHoTo() {
    const c = DH.cloneNode(true); c.querySelectorAll('.tr-ri').forEach((x) => x.remove());
    return `<svg viewBox="422 32 96 96" aria-hidden="true"><circle cx="470" cy="80" r="47" fill="#0b1226" opacity=".55"/>${c.innerHTML}</svg>`;
  }
  async function lauDongHo() { // Cảnh 3
    const mon = chai(); if (ban || dangCanh || !mon || S.b !== 'xuong') return;
    await canhLon(async () => {
      await dien(D1.lauDau);
      const xong = await window.LauRi.canh({ ten: 'Lau đồng hồ', nhac: 'Kéo miếng giẻ quanh mặt đồng hồ', hinh: dongHoTo(), W: 720, H: 720, vung: { x: 360, y: 360, r: 316 }, den: false, hat: 1912, khi: (p, khung) => { const kim = p > 0.6 ? 2 : p > 0.3 ? 1 : 0; if (+(khung.style.getPropertyValue('--kim') || 0) !== kim) { khung.style.setProperty('--kim', kim); am('tach', 0.8); } } }); // sạch tới đâu kim nhích tới đó
      if (!xong) return;
      Phong.xoaTui(mon); S.b = 'chieu'; S.da.chieu = S.da.co = 0; luu(); // lưu ngay: đóng trang giữa chừng thì đồng hồ vẫn sạch
      GOC.dataset.tr = 'xong'; am('cong'); for (let i = 0; i < 8; i++) setTimeout(() => am('tach', 0.5), 300 + i * 500);
      await cho(giam.matches ? 200 : 1500); await dien(D1.cuoi);
    });
    if (S.b === 'chieu') chieu();
  }

  /* ---------- Cảnh 4: một buổi chiều không có gì ---------- */
  async function chieu() {
    if (S.b !== 'chieu' || ban || dangCanh || Phong.phong !== 'gs') return;
    if (S.da.co) { toiDem(); return; }
    if (!S.da.chieu) { await dien(D1.chieu); S.da.chieu = 1; luu(); P.toast('Thích gì bấm nấy: Liko, ổ bánh mì, cửa sổ, hộp nhạc...', 5000); } else LAM.chieu();
    capNhat();
  }
  const daBam = () => Object.keys(D1.chieuBam).filter((k) => S.da['c-' + k]).length;
  function bamChieu(mon) {
    if (buoc() !== 'chieu' || ban || dangCanh || S.da.co) return false;
    if (GOC.dataset.trTroi !== 'chieu') LAM.chieu();
    S.da['c-' + mon] = 1; luu(); if (mon === 'hopNhac') am('cong');
    dien(D1.chieuBam[mon]).then(async () => { if (daBam() >= 3 && !S.da.moiCo) { S.da.moiCo = 1; luu(); await dien(D1.chieuMoi); } capNhat(); });
    return true;
  }
  // Bấm vào bàn cờ. Trả true nếu truyện lo, false thì để ván cờ nhanh cũ chạy
  function bamCo() {
    if (ban || dangCanh) return true;
    const b = buoc();
    if (b === 'chieu') { if (S.da.co) toiDem(); else vanCo(); return true; }
    if (likoVang()) { am('tach', 0.5); P.toast(ARC1.choCo[(bamCo.n = (bamCo.n || 0) + 1) % 2 ? 0 : 1], 3200); return true; }
    if (S.da.co && ['lab2', 'mua', 'phim1'].includes(S.b)) { if (window.CheTao) window.CheTao.noiLiko('Để nguyên đó nha! Mai đánh tiếp. Em sắp thắng rồi.', 'vui'); return true; }
    if (S.b === 've') { veNha(); return true; }
    return false;
  }
  async function vanCo() {
    if (GOC.dataset.trTroi !== 'chieu') LAM.chieu();
    const xong = await canhLon(() => window.CoThat.mo(1)); if (!xong) return;
    S.da.co = 1; luu(); toiDem();
  }
  async function toiDem() { // hết ván dở thì trời tối, rồi nửa đêm mưa tới (Cảnh 5)
    if (S.b !== 'chieu' || ban || dangCanh) return;
    await canhLon(async () => { await dien(D1.chieuToi); await cho(giam.matches ? 200 : 2600); await dien(D2.moDau); S.b = 'lab2'; luu(); });
    P.veKe(); if (!S.lai && P.G.khamPha.has('cola-gi')) them('cola-gi');
    if (duBC2()) choRanh('du2', sangMua); else P.toast('Bột gỉ sắt đã nằm trong tủ Kim loại ở phòng lab.', 4500);
  }
  const duBC2 = () => S.b === 'lab2' && co('cola-gi');
  async function sangMua() {
    if (!duBC2() || ban || dangCanh) return;
    await dien(D2.duBangChung); S.b = 'mua'; S.da.mua = 0; luu(); capNhat(); chayMua();
  }
  async function chayMua() {
    if (S.b !== 'mua' || ban || dangCanh) return;
    const xong = await canhLon(() => window.TruyenCanh.muaRi({ tu: S.da.mua || 0, ghi: (n) => { S.da.mua = n; luu(); } }));
    if (!xong) { P.toast('Mưa còn rơi. Vào phòng thầy hoặc mở Sổ câu hỏi là cứu tiếp.', 4500); return; }
    S.b = 'phim1'; them('muaNguoc'); phim1();
  }
  async function phim1() {
    if (S.b !== 'phim1' || ban || dangCanh) return;
    await canhLon(async () => { if (Phong.phong !== 'gs') Phong.diToi('gs'); await xemPhim(1); them('muaNguoc', 'doiLiko'); S.b = 'xong'; });
    xongPhan(D2);
  }

  /* ================= PHẦN 2 ================= */
  async function batDau2() { // Cảnh 6
    if (S.b !== 'xong' || ban || dangCanh) return;
    await dien(D3.moDau); S.b = 'cua'; luu(); capNhat();
  }
  async function toiVinh() { // Cảnh 7, 8, 9 liền nhau; S.da.vinh nhớ đã tới đâu
    if (!['cuaSo', 'vinh'].includes(buoc()) || ban || dangCanh) return;
    await canhLon(async () => {
      S.b = 'vinh'; luu(); const C = D3;
      await sangVinh(async () => {
        if ((S.da.vinh || 0) < 2) { await dien(C.baNguoi); S.da.vinh = 2; moNL('r-nuocmatliko', 'nv'); them('aoXam'); }
        await dien(C.toGiay);
      }, { truoc: async () => {
        if (S.da.vinh) return;
        if (window.Phim) await Phim.nhinQuanh(C.chanCong);
        S.da.vinh = 1; them('bayGiay', 'chaiDau');
      } });
      S.b = 'muc'; if (daChe('mucTangHinh')) S.da.mucTangHinh = 1; luu();
      if (S.da.mucTangHinh) await dien(C.daCoMuc);
    });
  }
  async function docThu() {
    if (buoc() !== 'dua2' || ban || dangCanh) return;
    S.b = 'phim2'; luu(); phim2();
  }
  async function phim2() {
    if (S.b !== 'phim2' || ban || dangCanh) return;
    await canhLon(async () => { await xemPhim(2); them('thu'); S.b = 'xong2'; });
    xongPhan(D3);
  }

  /* ================= PHẦN 3 ================= */
  async function batDau3() { // Cảnh 10
    if (S.b !== 'xong2' || ban || dangCanh) return;
    moNL('r-nuocmatliko', 'nv'); await dien(D4.moDau); S.b = 'bien'; them('trangChay'); capNhat();
  }
  // Biển tên phóng to: đồng khắc trên gỗ gụ, chữ L còn, phần sau trầy
  const bienTo = `<svg viewBox="0 0 640 300" aria-hidden="true"><defs><linearGradient id="trBienDong" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f7e3ab"/><stop offset=".5" stop-color="#d1a95c"/><stop offset="1" stop-color="#8f6a2c"/></linearGradient><linearGradient id="trBienGo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a3422"/><stop offset="1" stop-color="#43190f"/></linearGradient></defs>
<rect width="640" height="300" fill="url(#trBienGo)"/><g fill="none" stroke="#2c0f08" stroke-width="2" opacity=".45"><path d="M0 34q160-18 320 4t320-8M0 78q140 16 330-4t310 10M0 240q180-14 340 6t300-10M0 276q150 12 300-2t340 6"/></g>
<rect x="70" y="52" width="500" height="196" rx="14" fill="url(#trBienDong)" stroke="#2e0f05" stroke-width="5"/><rect x="86" y="68" width="468" height="164" rx="8" fill="none" stroke="#7a5520" stroke-width="3"/><rect x="93" y="75" width="454" height="150" rx="5" fill="none" stroke="#7a5520" stroke-width="1.2"/>
<g fill="#b08a44" stroke="#4a3010" stroke-width="2"><circle cx="104" cy="86" r="7"/><circle cx="536" cy="86" r="7"/><circle cx="104" cy="214" r="7"/><circle cx="536" cy="214" r="7"/></g><path d="M100 82l8 8M532 82l8 8M100 218l8-8M532 218l8-8" stroke="#4a3010" stroke-width="2"/>
<text x="142" y="204" font-family="Cormorant Garamond, Georgia, serif" font-weight="700" font-size="160" fill="#3a1c08">L</text><text x="140" y="202" font-family="Cormorant Garamond, Georgia, serif" font-weight="700" font-size="160" fill="none" stroke="#fff0c4" stroke-width="1" opacity=".5">L</text>
<g fill="none" stroke-linecap="round"><g stroke="#8a6428" stroke-width="7" opacity=".75"><path d="M262 186l70-62M296 196l92-84M352 190l78-70M402 194l86-78"/></g><g stroke="#f3dfae" stroke-width="3"><path d="M256 176l84-70M284 200l110-96M336 198l104-92M388 200l104-92M300 130l130 52M280 152l190 26"/></g><g stroke="#5a3c14" stroke-width="2"><path d="M270 188l96-88M318 200l88-82M374 196l96-88M264 164l210 16"/></g></g></svg>`;
  async function lauBien() {
    if (S.b !== 'bien' || ban || dangCanh) return;
    await canhLon(async () => {
      const xong = await window.LauRi.canh({ ten: 'Lau biển tên', nhac: 'Một giọt nước ngọt thôi. Lau thật nhẹ tay.', hinh: bienTo, W: 960, H: 450, vung: { x: 105, y: 78, w: 750, h: 294 }, den: true, hat: 33 });
      if (!xong) return;
      S.b = 'lab3'; them('chuL', 'baiHat'); moNL('r-giaidieu');
      if (!S.lai) for (const id of ['dinh-magie', 'dinh-dong']) if (P.G.khamPha.has(id)) them(id);
      GOC.dataset.trHop = 'L'; am('leng', 4); await dien(D4.lauXong);
    });
    if (duBC3()) choRanh('du3', sangBa);
  }
  const duBC3 = () => S.b === 'lab3' && co('dinh-magie');
  async function sangBa() { // Cảnh 11 xong, sang Cảnh 12
    if (!duBC3() || ban || dangCanh) return;
    await dien(D4.duBangChung); S.b = 'ba3'; luu(); if (buoc() !== 'kim') await dien(D4.kimCo); capNhat();
    if (buoc() === 'kim' && Phong.phong === 'gs') choRanh('kim', xinKim, { phong: 'gs' });
  }
  async function xinKim() {
    if (buoc() !== 'kim' || ban || dangCanh) return;
    await dien(D4.kim); moNL('r-kim'); luu(); capNhat();
  }
  // Nồi hỏi trước khi báo "thuốc thất bại": đủ hai món đúng, món thứ ba gần đúng thì Ferro uống thử và nhớ sai. Không mất nguyên liệu.
  const DUNG3 = { 'x-rong': 'r-nuocmatliko', 'x-sao': 'r-kim' };
  function ganDung(ids) {
    const bo = [...new Set(ids)], sai = bo.find((x) => DUNG3[x]);
    if (S.b !== 'ba3' || ban || dangCanh || bo.length !== 3 || !sai) return false;
    if (!['r-nuocmatliko', 'r-kim', 'r-giaidieu'].filter((x) => x !== DUNG3[sai]).every((x) => bo.includes(x))) return false;
    const G = D4.ganDung;
    choRanh('gan', () => canhLon(() => sangVinh(() => dien([G.mo, ...G[sai]]))), { kho: true });
    return true;
  }
  async function duaHoiAm() {
    const mon = lo('hoiAm'); if (buoc() !== 'dua' || !mon || ban || dangCanh) return;
    await canhLon(() => sangVinh(async () => { await dien(D4.uong); Phong.xoaTui(mon); S.b = 'phim3'; luu(); }, { sangPhim: true }));
    phim345();
  }
  async function phim345() { // ba phim liền nhau
    if (!['phim3', 'phim4', 'phim5'].includes(S.b) || ban || dangCanh) return;
    await canhLon(async () => {
      for (const n of [3, 4, 5]) {
        if (S.b !== 'phim' + n) continue;
        await xemPhim(n); if (n === 3) them('nguoiVoi'); if (n === 4) { const l = vat('lonNuoc'); if (l) Phong.xoaTui(l); }
        S.b = n === 5 ? 've' : 'phim' + (n + 1); luu();
      }
    });
    veNha();
  }
  async function veNha() { // Cảnh 13
    if (S.b !== 've' || ban || dangCanh) return;
    if (Phong.phong !== 'gs') { Phong.diToi('gs'); return; } // vaoGS gọi lại đây
    await canhLon(async () => {
      if (!S.da.ve) { await dien(D4.ve); S.da.ve = 1; luu(); }
      if (window.CoThat) await CoThat.mo(2);
      await dien(D4.thangCo); await dien(D4.qua3); S.da.kimBe = 0;
      try { if (window.Phim) await Phim.chay('ket'); } catch (e) { console.warn('Hình cuối không chạy được', e); }
      S.b = 'xong3';
    });
    xongPhan(D4);
  }
  let luotTham = 0;
  async function thamVinh() { if (ban || dangCanh) return; const ds = ARC1.tham[luotTham++ % ARC1.tham.length]; await canhLon(() => sangVinh(() => dien(ds), { khoi: true })); }

  // Tủ hóa chất: bột gỉ của Liko có sẵn từ lúc mưa tới
  const moChat = (id) => id === 'fe2o3' && (S.xong.includes(1) || TAM(S.b) >= TAM('lab2') || (!!S.truoc && TAM(S.truoc.b) >= TAM('lab2')));
  // Trộn thử mà chưa đúng: trả câu nhắc thay câu "không có gì xảy ra"
  function thuSai(coc) {
    if (S.b === 'lab3' && coc.includes('dinhsat') && !coc.includes('nuoc')) return 'Thầy: ' + D4.thuSai.nuoc;
    if (buoc() !== 'lab2' || !coc.includes('fe2o3') || coc.length < 2) return null;
    const L = D2.thuSai, k = ['nacl', 'giam', 'dau', 'nuoc'].find((x) => coc.includes(x)); return 'Liko: ' + L[k || 'khac'];
  }

  /* ================= SỔ CÂU HỎI ================= */
  const TEN_PHONG = { lab: 'Phòng lab', xuong: 'Xưởng', gs: 'Phòng thầy' };
  function hop(html, lopThem) {
    const h = $('hopThe'); h.className = 'hop tr-so ' + (lopThem || ''); h.innerHTML = html; h.scrollTop = 0;
    $('manThe').hidden = false;
    const dong = () => { $('manThe').hidden = true; h.className = 'hop'; };
    h.querySelectorAll('[data-tr-dong]').forEach((b) => (b.onclick = dong));
    const d = h.querySelector('[data-tr-dong]'); if (d) d.focus({ preventScroll: true });
    return { h, dong };
  }
  const oManhMoi = (C) => C.manhMoi.map((m) => co(m.id)
    ? `<li class="tr-mm"><b>${esc(m.ten)}</b><span>${esc(m.chu)}</span></li>`
    : `<li class="tr-mm tr-an"><b>?</b><span>${m.phu ? 'Manh mối phụ, có thì càng hay' : 'Chưa tìm thấy'}</span></li>`).join('');
  // Phim đã xem thì xem lại được; admin mở sẵn cả năm. Kèm dòng ghi công nhạc (giấy phép CC BY bắt buộc)
  function hangPhim() {
    const ds = Object.keys(ARC1.phim).map(Number).filter((n) => admin() || S.phim.includes(n)); if (!ds.length || !window.Phim) return '';
    return `<div class="tr-phim"><small>Xem lại phim</small><div class="tr-hang">${ds.map((n) => `<button class="nut" data-tr-phim="${n}"><span aria-hidden="true">▶</span> ${n}. ${esc(ARC1.phim[n])}</button>`).join('')}</div><p class="tr-cong">${esc(ARC1.nhacPhim)}</p></div>`;
  }
  // Admin: vào thẳng đầu phần 1, 2 hoặc 3, khỏi chơi lại từ đầu
  const nhayAdmin = () => (admin() ? `<div class="tr-hang"><small>Admin, vào thẳng:</small>${[1, 2, 3].map((n) => `<button class="nut" data-tr-nhay="${n}">Phần ${n}</button>`).join('')}</div>` : '');
  function noiNut(o) {
    o.h.querySelectorAll('[data-tr-nhay]').forEach((b) => (b.onclick = () => { o.dong(); choiLai(+b.dataset.trNhay); }));
    o.h.querySelectorAll('[data-tr-phim]').forEach((b) => (b.onclick = () => { if (ban || dangCanh) return; o.dong(); canhLon(() => Phim.chay(+b.dataset.trPhim, { xemLai: true })); }));
  }
  const DANG_DOI = { gs: 'Có tiếng thầy kêu lên...', gs2: 'Phòng thầy sáng nay im quá.', gs3: 'Bá tước đang đợi bạn tìm cách.' };
  // trang: xem lại câu hỏi số mấy (0..3); bỏ trống = câu đang tìm
  function moSo(trang) {
    const b = buoc();
    if (b === 'cho') {
      const con = ARC1.canPU - P.G.khamPha.size;
      noiNut(hop(`<h2>Sổ câu hỏi</h2><div class="tr-dau">${hoiSVG(0)}<p>Trang đầu còn trắng. Tìm thêm <b>${con}</b> phản ứng ở phòng lab, chuyện lạ sẽ tới.</p></div>
<div class="hang-nut"><button class="tron" data-tr-dong>Đóng</button></div>${hangPhim()}${nhayAdmin()}`));
      return;
    }
    const TR = b === 'xong3' ? [...D, ARC1.cauSau] : D, nay = b === 'xong3' ? D.length : D.indexOf(doan(b)), t = Number.isInteger(trang) ? Math.min(nay, Math.max(0, trang)) : nay, C = TR[t];
    const v = t === nay ? C.viec[b] : null, n = v ? Math.min(S.goi[b] || 0, v.goiY.length) : 0, gia = v && v.goiY[n] ? ARC1.giaGoiY[n] : 0;
    const viec = v ? `<div class="tr-viec"><small>Việc đang làm</small><b>${esc(v.chu)}</b>${v.goiY.slice(0, n).map((g) => `<p>${esc(g)}</p>`).join('')}
<div class="tr-hang">${gia ? `<button class="nut" data-tr-goi ${P.G.diem < gia ? 'aria-disabled="true"' : ''}>Gợi ý ${n + 1}/${v.goiY.length} · ${gia} Điểm lab</button>` : ''}${b === 'mua' ? '<button class="nut" data-tr-mua>Vào cứu đồ sắt</button>' : Phong.phong !== v.phong ? `<button class="nut" data-tr-di>Tới ${TEN_PHONG[v.phong]}</button>` : ''}</div></div>`
      : `<div class="tr-viec"><small>Đã biết</small><b>${esc(C.dap)}</b></div>`;
    const moDau = !!DANG_DOI[b] && t === nay, phan = C.so, ds = TR.filter((_, i) => i <= nay);
    const laiDuoc = S.xong.includes(phan) || admin();
    const o = hop(`<h2>Sổ câu hỏi</h2><small class="tr-arc">Chương ${ARC1.so}: ${esc(ARC1.ten)} · Phần ${phan}: ${esc(C.ten)}</small>
${ds.length > 1 ? `<div class="tr-trang" role="group" aria-label="Các câu hỏi">${ds.map((c, i) => `<button type="button" data-tr-trang="${i}" aria-pressed="${i === t}">Câu ${c.cau}</button>`).join('')}</div>` : ''}
<div class="tr-dau">${hoiSVG(v ? 0 : 1)}<p class="tr-cau">${moDau ? DANG_DOI[b] : esc(v ? cauHoi(C, b) : C.hoi)}</p></div>
${viec}${moDau || !C.manhMoi.length ? '' : `<ul class="tr-ds">${oManhMoi(C)}</ul>`}${hangPhim()}
<div class="hang-nut">${laiDuoc ? `<button class="nut" data-tr-lai>Chơi lại phần ${phan}</button>` : ''}<button class="tron" data-tr-dong>Đóng</button></div>${nhayAdmin()}`);
    noiNut(o);
    o.h.querySelectorAll('[data-tr-trang]').forEach((x) => (x.onclick = () => { am('giay'); moSo(+x.dataset.trTrang); }));
    const g = o.h.querySelector('[data-tr-goi]');
    if (g) g.onclick = () => { if (P.G.diem < gia) { P.toast(`Cần ${gia} Điểm lab, bạn có ${P.G.diem}. Tìm thêm phản ứng để có điểm.`); return; } P.G.diem -= gia; P.luu(); P.capNhatSo(); S.goi[b] = n + 1; luu(); am('giay'); moSo(); };
    const d = o.h.querySelector('[data-tr-di]'); if (d) d.onclick = () => { o.dong(); if (window.Kho) window.Kho.dong(); Phong.diToi(v.phong); };
    const m = o.h.querySelector('[data-tr-mua]'); if (m) m.onclick = () => { o.dong(); chayMua(); };
    const l = o.h.querySelector('[data-tr-lai]'); if (l) l.onclick = () => { o.dong(); choiLai(phan); };
  }
  function ketChuong(C, lanDau) {
    am('khamPha'); const tiep = { xong: batDau2, xong2: batDau3 }[S.b], het = C.so === 3;
    const o = hop(`<small class="tr-arc">Chương ${ARC1.so}: ${esc(ARC1.ten)}</small><h2>${het ? 'Hết chương 1' : `Hết phần ${C.so}`}</h2><div class="tr-dau">${hoiSVG(1)}<p class="tr-cau">${esc(het ? ARC1.cauSau.hoi : C.hoi)}</p></div>
<p>${esc(C.sau)}</p>
${lanDau ? `<p class="tr-thuong"><i class="tr-rang" aria-hidden="true"></i><b>+${C.banhRang}</b> bánh răng đồng cho Tủ Ngẫu Biến</p>${C.qua ? `<p class="tr-thuong"><b>${esc(Phong.NL[C.qua].ten)}</b> cho Xưởng bào chế</p>` : ''}` : ''}${het ? `<p class="tr-cong">${esc(ARC1.nhacPhim)}</p>` : ''}
<div class="hang-nut"><button class="nut" data-tr-so>Xem Sổ câu hỏi</button>${tiep ? `<button class="nut" data-tr-dong>Nghỉ một lát</button><button class="tron" data-tr-sang>Sang phần ${C.so + 1}</button>` : '<button class="tron" data-tr-dong>Đóng</button>'}</div>`, 'tr-ket');
    o.h.querySelector('[data-tr-so]').onclick = () => moSo();
    const s2 = o.h.querySelector('[data-tr-sang]'); if (s2) { s2.focus({ preventScroll: true }); s2.onclick = () => { o.dong(); if (Phong.phong !== 'gs') Phong.diToi('gs'); else choRanh('mo2', tiep); }; }
  }

  /* ================= DẪN ĐƯỜNG ================= */
  const menu = document.querySelector('.so-tay');
  if (menu) {
    const b = document.createElement('button'); b.className = 'nut'; b.id = 'nCauHoi';
    b.innerHTML = '<i class="ic" data-ic="hoi" aria-hidden="true"></i><span class="chu-muc">Sổ câu hỏi</span>'; b.onclick = () => moSo(); menu.prepend(b);
  }
  // mẩu giấy ghim trong Xưởng: nhắc đang tìm gì, bấm thì mở sổ (lab đã có thẻ việc của gon.js)
  const ghim = document.createElement('button'); ghim.type = 'button'; ghim.className = 'tr-ghim'; ghim.hidden = true; ghim.onclick = () => moSo();
  $('sanXuong').appendChild(ghim);
  function capNhat() {
    const b = buoc(), T = TAM(S.b);
    if (!ban && !dangCanh) {
      GOC.dataset.tr = S.b === 'cho' ? 'cho' : S.b === 'lab' || S.b === 'xuong' ? 'hong' : 'xong'; GOC.dataset.trHop = co('baiHat') ? 'mo' : 'ri';
      GOC.dataset.trTroi = S.b === 'chieu' && S.da.chieu && !S.da.co ? 'chieu' : ['lab2', 'mua', 'phim1'].includes(S.b) ? 'mua' : '';
    }
    GOC.dataset.trBuoc = b;
    GOC.dataset.trLiko = likoVang() ? 'vang' : '';                                  // ghế của em trống
    GOC.dataset.trCo = S.da.co && T < TAM('xong3') ? 'do' : '';                      // ván cờ dở dang còn nguyên trên bàn
    GOC.dataset.trKim = S.da.kimBe && T < TAM('ve') ? 'be' : '';                     // cây kim thầy bẻ
    GOC.dataset.trLo = S.da.loMua || S.b === 'xong3' ? '1' : '';                     // lọ đựng giọt mưa rơi ngược
    if (likoVang() && window.CheTao && window.CheTao.dangNoiLiko()) window.CheTao.choThay(); // đang trò chuyện với Liko thì chuyển về thầy
    const C = doan(b), v = C.viec[b];
    document.querySelectorAll('.cua-phong').forEach((t) => t.classList.toggle('tr-day-ne', !!v && t.dataset.phong === v.phong && Phong.phong !== v.phong));
    ghim.hidden = !['xuong', 'dung', 'cheMua', 'muc', 'che3'].includes(b);
    if (v) ghim.innerHTML = `<small>Câu hỏi ${C.cau}</small><b>${esc(v.chu)}</b>`;
    veChai();
    if (window.Gon) window.Gon.veViec();
  }
  function nhat(id) { // nhặt một manh mối
    if (co(id)) return; S.bc.push(id); luu();
    const m = MANH.find((x) => x.id === id);
    const d = document.createElement('div'); d.className = 'tr-nhat'; d.setAttribute('role', 'status');
    d.innerHTML = `${hoiSVG(0)}<div><small>Manh mối mới</small><b>${esc(m.ten)}</b><span>${esc(m.chu)}</span></div>`;
    document.body.appendChild(d); am('giay'); setTimeout(() => d.remove(), 5200);
  }

  /* ---------- các phòng gọi vào ---------- */
  // Bước nào tự diễn khi vừa vào phòng thầy
  const TU_MO = { gs2: batDau2, gs3: batDau3, chieu, mua: chayMua, phim1, phim2, phim3: phim345, phim4: phim345, phim5: phim345, kim: xinKim, ve: veNha };
  // Vào phòng thầy: trả true nếu truyện nói thay lời chào thường.
  function vaoGS() {
    const b = buoc();
    if (b === 'gs') {
      const banDo = !window.BanDo || window.BanDo.S.truyen.gt; // lần đầu vào phòng thì nhường chuyện tấm bản đồ kể trước
      setTimeout(() => choRanh('mo', batDau, { phong: 'gs', ngat: !!banDo }), banDo ? 700 : 2500);
      return !!banDo;
    }
    if (TU_MO[b]) { setTimeout(() => choRanh('mo2', TU_MO[b], { phong: 'gs', ngat: true }), 700); return true; }
    const n = ARC1.noiCho[b]; if (!n) return false;
    setTimeout(() => { if (Phong.phong === 'gs' && !ban && !dangCanh) Phong.noiGS(...n, { cho: true }); }, 350);
    return true;
  }
  function vao(p) {
    capNhat();
    if (p !== 'gs' && S.b === 'chieu') { tieng('tatNhac', 1.5); GOC.dataset.trTroi = ''; }
    const L = { lab: [D1, 'dinh-ri'], lab2: [D2, 'cola-gi'], lab3: [D4, 'dinh-magie'] }[S.b]; // vào lab lần đầu của mỗi câu đố thì có một câu gợi mở
    if (p === 'lab' && L && !S.da[S.b] && !(S.b !== 'lab' && co(L[1]))) { const b = S.b; setTimeout(() => choRanh('v-' + b, () => { if (S.b !== b || S.da[b]) return; S.da[b] = 1; luu(); dien(L[0].lab); }, { phong: 'lab' }), 700); }
  }
  function su(k, v) {
    if (k === 'pu') {
      const m = MANH.find((x) => x.pu && x.id === v), tu = { 'cola-gi': 'lab2', 'dinh-magie': 'lab3', 'dinh-dong': 'lab3' }[v] || 'lab', kip = TAM(S.b) >= TAM(tu);
      if (S.b === 'lab3' && v === 'dinh-ri') { const L = D4.thuSai, k = P.G.coc.includes('zn') ? 'zn' : 'khac'; setTimeout(() => { if (S.b === 'lab3') P.toast('Thầy: ' + L[k], 7000); }, 900); }
      if (m && kip && !co(v)) choRanh('nhat-' + v, () => { nhat(v); capNhat(); if (S.b === 'lab' && duBC()) setTimeout(() => choRanh('du', sangXuong), 900); if (duBC2()) setTimeout(() => choRanh('du2', sangMua), 900); if (duBC3()) setTimeout(() => choRanh('du3', sangBa), 900); });
      if (S.b === 'cho' && !S.bao) setTimeout(() => { if (du() && !S.bao) choRanh('bao', () => { S.bao = true; luu(); P.toast(ARC1.goiVao, 6000); capNhat(); }); }, 50);
    } else if (k === 'che') {
      const C = v === THUOC_CAN && S.b === 'xuong' && !S.da.che ? D1.cheXong : v === 'muaNguoc' && S.b === 'cua' && !S.da.muaNguoc ? D3.cheMuaXong : v === 'mucTangHinh' && buoc() === 'muc' ? D3.cheXong : v === 'hoiAm' && S.b === 'ba3' ? D4.cheXong : null;
      if (!C) { setTimeout(capNhat, 60); return; }
      S.da[v === THUOC_CAN ? 'che' : v] = 1; luu(); // ghi ngay, đóng trang giữa chừng cũng không phải chế lại
      setTimeout(() => { capNhat(); choRanh('che', async () => { await dien(C); if (window.Kho) window.Kho.dong(); capNhat(); }, { kho: true }); }, 60);
    } else if (k === 'duaVinh' || k === 'duaLiko') setTimeout(capNhat, 60);
  }
  // Thẻ "Việc đang làm" ở phòng lab (gon.js hỏi). null = để gon.js tự chọn việc.
  function viecLab() {
    if (S.b === 'lab2' && !co('cola-gi')) return { ten: 'Thứ gì ăn được rỉ sét?', so: 'Câu hỏi 2 · 0/1', pu: PHAN_UNG.find((p) => p.id === 'cola-gi'), cach: 'Bột gỉ sắt, cộng một thứ trong tủ Đồ bếp.' };
    if (S.b === 'lab3' && !co('dinh-magie')) return { ten: 'Thứ gì chịu mòn thay sắt?', so: 'Câu hỏi 4 · 0/1', pu: PHAN_UNG.find((p) => p.id === 'dinh-magie'), cach: 'Quấn quanh cái đinh một dải kim loại, rồi thả vào nước.' };
    if (S.b !== 'lab' || duBC()) return null;
    const con = D1.manhMoi.filter((m) => m.pu && !m.phu && !co(m.id)), m = con[0];
    const tong = D1.manhMoi.filter((x) => x.pu && !x.phu).length;
    return { ten: 'Sắt rỉ vì nước hay vì không khí?', so: `Câu hỏi ${D1.cau} · ${tong - con.length}/${tong}`, pu: PHAN_UNG.find((p) => p.id === m.id),
      cach: m.id === 'dinh-ri' ? 'Một cái đinh để trần, thả vào nước.' : 'Cái đinh thứ hai mặc áo dầu, rồi mới gặp nước.' };
  }
  function choiLai(phan = 1) {
    if (ban || dangCanh) return;
    const cu = S; S = moi(); S.xong = cu.xong; S.phim = cu.phim; S.lai = true; S.bao = true;
    S.b = HET[phan - 1]; S.bc = cu.bc.filter((id) => D.some((c) => c.so < phan && c.manhMoi.some((m) => m.id === id)));
    S.da = phan > 1 ? { co: 1 } : {}; if (cu.da.loMua) S.da.loMua = 1; // từ phần 2 trở đi trên bàn đã có ván cờ dở
    if (TAM(cu.b) > TAM(HET[phan])) S.truoc = { b: cu.b, bc: cu.bc, da: cu.da }; else if (cu.truoc && TAM(cu.truoc.b) > TAM(HET[phan])) S.truoc = cu.truoc;
    luu(); capNhat(); const mo = [batDau, batDau2, batDau3][phan - 1];
    if (Phong.phong === 'gs') choRanh('mo', mo, { phong: 'gs' }); else Phong.diToi('gs');
  }
  function xoa() { S = moi(); luu(); capNhat(); }

  dungDoVat();
  luu();
  if (S.b === 'cho' && du() && !S.bao) setTimeout(() => su('pu', ''), 1500); // người đã chơi từ trước: báo một lần
  if (S.da.moiLai) setTimeout(() => choRanh('moiLai', () => { S.da.moiLai = 0; luu(); P.toast(ARC1.moiLai, 9000); }), 2500);
  // mở lại trang giữa chừng: nối tiếp bước còn dở
  if (S.b === 'lab' && duBC()) choRanh('du', sangXuong); else if (duBC2()) choRanh('du2', sangMua); else if (duBC3()) choRanh('du3', sangBa); else if (Phong.phong === 'lab') vao('lab');
  const GOI = { xong: 'Phòng thầy sáng nay im quá...', xong2: 'Bá tước nhờ bạn về hỏi thầy một chuyện.', chieu: 'Liko đang rủ bạn sang phòng thầy chơi.' };
  if (GOI[S.b]) setTimeout(() => choRanh('bao2', () => { if (GOI[S.b] && Phong.phong !== 'gs') P.toast(GOI[S.b], 5000); }), 1500);
  setTimeout(() => { P.veKe(); capNhat(); }, 0);
  return { vao, vaoGS, su, viecLab, moChat, thuSai, ganDung, soChuong: () => S.xong.length, moSo, choiLai, xoa, dien, buoc, capNhat, likoVang, NHAC, get S() { return S; } };
})();
