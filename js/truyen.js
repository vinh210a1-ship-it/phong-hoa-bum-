/* PHÒNG HÓA BÙM! — LỚP CỐT TRUYỆN (nạp sau ghep-nhanh.js và truyen-canh.js, trước thu-ngau-bien.js; lời và dữ liệu ở du-lieu-9.js)
   window.Truyen = { vao, vaoGS, su, viecLab, moChat, thuSai, ganDung, soChuong, moSo, choiLai, xoa, dien, S }
   Mỗi phản diện là một chương (vinh chốt 22/12); chương chia thành nhiều phần, mỗi phần có một hoặc vài câu hỏi.
   ARC1.chuong[] = các ĐOẠN theo thứ tự: so = phần số mấy, cau = câu hỏi số mấy, buoc = các bước thuộc đoạn đó.
   S.b là mốc đã lưu; buoc() là bước đang chơi, tính từ mốc và tình trạng thật (túi đồ, món đã chế):
     cho                 → 'cho' chưa đủ ARC1.canPU phản ứng · 'gs' đủ rồi, đợi vào phòng thầy
     lab                 → tìm vì sao sắt rỉ (phản ứng dinh-ri và dinh-dau)
     xuong               → chế Dầu Phủ Sương · 'dung' có chai trong túi
     xong (hết phần 1)   → 'gs2' hộp nhạc lại kêu, đợi vào phòng thầy
     lab2                → tìm thứ ăn được rỉ (phản ứng cola-gi)
     mua                 → màn Mưa rỉ (S.da.mua = số phòng đã cứu; 3 = xong, còn cảnh sau mưa)
     bien                → lau biển tên trên hộp nhạc
     giay                → mở mảnh giấy trong nắp hộp
     muc                 → chế mực nước chanh · 'ho' đã có mực, hơ mảnh giấy lên đèn bàn
     cua                 → 'cheMua' chế Thuốc Mưa Ngược · 'cuaSo' đã có, nhỏ lên cửa sổ để gặp Bá tước
     xong2 (hết phần 2)  → 'gs3' trang sách cháy rơi xuống, đợi vào phòng thầy
     lab3                → tìm kim loại mòn thay sắt (phản ứng dinh-magie)
     ba3                 → gom ba thứ: 'kim' chưa có Kim đồng hồ chạy ngược · 'mat' sang Vịnh hứng nước mắt cười (S.da.mat)
                           · 'che3' nấu Thuốc Hồi Âm · 'dua' có lọ trong túi, nhỏ lên cửa sổ
     chon                → Ferro đã uống, chờ người chơi chọn (đóng trang giữa chừng thì vào lại là chọn tiếp)
     xong3 (hết chương 1)→ S.ket = 'A' Ferro về phòng thầy · 'B' Ferro ở lại Cổng Triều
   Các phòng gọi vào đây: phong.js (vao, vaoGS, ganDung), che-tao.js (su), gon.js (viecLab, moChat), tro-choi.js (moChat, thuSai), ngau-bien.js (soChuong).
   Không hẹn giờ, không thua, không mất đồ. Lưu ở phb:arc1. Lớp CSS tiền tố tr-. */
window.Truyen = (() => {
  const $ = (id) => document.getElementById(id);
  const P = window.__phb, D = ARC1.chuong, GOC = document.documentElement;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const giam = matchMedia('(prefers-reduced-motion: reduce)');
  const am = (k, ...a) => { try { if (typeof AmThanh !== 'undefined' && AmThanh[k]) AmThanh[k](...a); } catch (e) { /* không có tiếng */ } };
  const cho = (ms) => new Promise((r) => setTimeout(r, ms));
  const THUOC_CAN = 'dauPhuSuong', MOC = ['cho', 'lab', 'xuong', 'xong', 'lab2', 'mua', 'bien', 'giay', 'muc', 'cua', 'xong2', 'lab3', 'ba3', 'chon', 'xong3'];
  const MANH = D.flatMap((c) => c.manhMoi), TAM = (b) => MOC.indexOf(b);

  /* ---------- trạng thái ---------- */
  const moi = () => ({ v: 1, b: 'cho', bc: [], da: {}, goi: {}, xong: [], lai: false, bao: false, truoc: null, ket: null });
  function doc() {
    let o; try { o = JSON.parse(localStorage.getItem('phb:arc1')); } catch (e) { /* hỏng thì làm mới */ }
    const s = moi(); if (!o || typeof o !== 'object') return s;
    if (MOC.includes(o.b)) s.b = o.b;
    if (Array.isArray(o.bc)) s.bc = o.bc.filter((x) => MANH.some((m) => m.id === x));
    if (Array.isArray(o.xong)) s.xong = [...new Set(o.xong.filter((n) => D.some((c) => c.so === n)))];
    for (const k of ['da', 'goi']) if (o[k] && typeof o[k] === 'object') s[k] = o[k];
    s.lai = !!o.lai; s.bao = !!o.bao; if (o.ket === 'A' || o.ket === 'B') s.ket = o.ket;
    if (s.b === 'xong3' && !s.ket) s.b = 'chon'; // lưu hỏng: thiếu lựa chọn thì cho chọn lại
    if (o.truoc && MOC.includes(o.truoc.b) && Array.isArray(o.truoc.bc)) s.truoc = { b: o.truoc.b, bc: o.truoc.bc.filter((x) => MANH.some((m) => m.id === x)), da: o.truoc.da && typeof o.truoc.da === 'object' ? o.truoc.da : {} };
    return s;
  }
  let S = doc();
  const luu = () => { try { localStorage.setItem('phb:arc1', JSON.stringify(S)); } catch (e) { /* bỏ qua */ } };
  const lo = (id) => Phong.TUI.find((m) => m.thuoc === id), chai = () => lo(THUOC_CAN);
  const coMon = (id) => !!window.CheTao && window.CheTao.coNL(id);
  const admin = () => !!(window.Tram && window.Tram.laAdmin());
  const du = () => S.lai || P.G.khamPha.size >= ARC1.canPU;
  // món từng chế lúc trước thì tính luôn; đang chơi lại thì phải chế lại cho đủ vị
  const daChe = (id) => !!S.da[id] || Phong.TUI.some((m) => m.thuoc === id) || (!S.lai && !!window.CheTao && window.CheTao.D.che.has(id));
  function buoc() {
    switch (S.b) {
      case 'cho': return du() ? 'gs' : 'cho';
      case 'xuong': return chai() ? 'dung' : 'xuong';
      case 'xong': return 'gs2';
      case 'muc': return S.da.mucTangHinh ? 'ho' : 'muc';
      case 'cua': return daChe('muaNguoc') ? 'cuaSo' : 'cheMua';
      case 'xong2': return 'gs3';
      case 'ba3': return !coMon('r-kim') ? 'kim' : !S.da.mat ? 'mat' : lo('hoiAm') ? 'dua' : 'che3';
      default: return S.b;
    }
  }
  const doan = (b = buoc()) => D.find((c) => c.buoc.includes(b)) || (b === 'xong3' ? D[3] : D[0]); // đoạn đang chơi
  const co = (id) => S.bc.includes(id);
  const duBC = () => doan().manhMoi.every((m) => !m.pu || m.phu || co(m.id));

  /* ---------- chờ lúc rảnh: không chen ngang phản ứng, sự cố hay hộp đang mở ---------- */
  let ban = false, dangCanh = false; // đang diễn cảnh thoại · đang ở một cảnh lớn (Mưa rỉ, hơ giấy, Cổng Triều)
  function ranh(o = {}) {
    const G = P.G;
    if (ban || dangCanh || !$('manDau').hidden || G.dangChay || G.suCo || !$('manThe').hidden || !$('manGram').hidden) return false;
    if (document.querySelector('.st-kp, .tr-nhat, #loi.hien, #xLoi.hien') || (Phong.phong === 'gs' && LuotLoi.dangNoi)) return false; // thầy, Liko nói xong đã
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
  const theHTML = () => `<div class="tr-the"><i class="tr-dinh"></i><i class="tr-dinh"></i><b>${esc(ARC1.the.ten)}</b><small>${esc(ARC1.the.tuoc)}</small><p>${esc(ARC1.the.chu)}</p></div>`;
  const giayHTML = () => `<div class="tr-giay">${D[2].loiGiay.map((t) => `<p>${esc(t)}</p>`).join('')}</div>`;
  const trangHTML = () => `<div class="tr-chay">${D[3].loiTrang.map((t) => `<p>${esc(t)}</p>`).join('')}</div>`;
  let idHoi = 0;
  // Huy chương dấu hỏi khắc đồng. day: 0 = rỗng, 1 = mới biết một nửa
  function hoiSVG(day) {
    const g = 'trDong' + (++idHoi);
    const vach = Array.from({ length: 36 }, (_, i) => `<path d="M60 10v${i % 3 ? 4 : 8}" transform="rotate(${i * 10} 60 60)"/>`).join('');
    return `<svg class="tr-huy" viewBox="0 0 120 120" aria-hidden="true"><defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6dca0"/><stop offset=".45" stop-color="#b9843a"/><stop offset="1" stop-color="#6a4316"/></linearGradient></defs>
<circle cx="60" cy="60" r="56" fill="url(#${g})" stroke="#2a1608" stroke-width="3"/><circle cx="60" cy="60" r="42" fill="#3a2210" stroke="#2a1608" stroke-width="2"/>${day ? '<path d="M18 60a42 42 0 0 0 84 0Z" fill="#8a5a22"/>' : ''}
<g stroke="#4a2c10" stroke-width="1.6">${vach}</g><text x="60" y="82" text-anchor="middle" font-family="Cormorant Garamond, serif" font-weight="700" font-size="68" fill="url(#${g})" stroke="#f6dca0" stroke-width=".6">?</text></svg>`;
  }
  // Bài hát trong hộp nhạc: nửa đầu hộp tự hát, nửa sau Liko ngân tiếp
  const NHAC = [[523.25, 659.25, 783.99, 659.25, 880, 783.99, 659.25], [698.46, 659.25, 587.33, 659.25, 587.33, 493.88, 523.25]];
  let henNhac = [];
  function hat(nua, nhip = 380) {
    henNhac.forEach(clearTimeout); const hn = $('trHopNhac');
    henNhac = NHAC[nua].map((f, i) => setTimeout(() => am('tiengVinh', f), i * nhip));
    if (hn) { hn.classList.remove('tr-ngan'); void hn.getBoundingClientRect(); hn.classList.add('tr-ngan'); }
  }
  const LAM = {
    tichTac() { [0, 0.5, 1.1, 1.9, 3].forEach((s, i) => setTimeout(() => am('tach', 0.55 - i * 0.07), s * 1000)); },
    dung() { GOC.dataset.tr = 'hong'; am('cong'); am('roRit', 0.7); },
    tinh() { am('tiengVinh', 1318.5); const h = $('trHopNhac'); if (h) { h.classList.remove('tr-ngan'); void h.getBoundingClientRect(); h.classList.add('tr-ngan'); } },
    hopMo() { GOC.dataset.trHop = 'mo'; am('tach', 0.6); am('leng', 4); },
    nhac1() { hat(0); },
    nhac2() { hat(1); },
    muaNguoc() { if (!lop.classList.contains('tr-ngoai')) $('trMua').innerHTML = window.TruyenCanh.mua(giam.matches ? 14 : 60, 5); am('suiBot', 1.4); },
    roi() { am('cong'); am('giay'); },
    nhin() { window.TruyenCanh.cong.nhin(); },
    // cảnh Cổng Triều bản khác (3D) không có hai hàm này thì bỏ qua
    yenMua() { const c = window.TruyenCanh.cong; if (c.yen) c.yen(); am('leng', 3); },
    doiMua() { const c = window.TruyenCanh.cong; if (c.doi) c.doi(); MFE.ri(0); am('suiBot', 1.6); am('leng', 6); hat(1, 520); },
    dem() { lop.classList.add('tr-dem'); }
  };
  const TEN_AI = { gs: 'Mr. Vinh Messi', lk: 'Liko Ronaldo', fe: 'Bá tước Ferro', the: 'Tấm danh thiếp bằng sắt', giay: 'Mảnh giấy nước chanh', trang: 'Trang sách cháy dở' };
  const GIONG = { gs: 1.1, lk: 1.7, fe: 0.72 };
  const KHI = { thieuKim: () => !coMon('r-kim') }; // câu chỉ nói khi đúng điều kiện
  // Diễn một danh sách câu. Bấm, Space, Enter: hiện hết câu rồi sang câu sau. Trả Promise khi xong.
  function dien(ds) {
    if (ban) return Promise.resolve(false);
    ds = ds.filter((d) => !d.khi || KHI[d.khi]());
    ban = true; dungMat(); LuotLoi.xoa(); const C = doan(); if (!dangCanh || !lop.classList.contains('tr-ngoai')) MFE.ri(S.b === 'xong3' ? 0 : 1); // hết chương thì Bá tước đã khỏi rỉ
    const truoc = document.activeElement;
    const chuEl = $('trChu'), tenEl = $('trTen'), giua = $('trGiua');
    lop.hidden = false; document.body.classList.add('tr-mo');
    let i = -1, go = 0, dangGo = false, daMat = false;
    return new Promise((xong) => {
      const tat = () => { clearInterval(go); dangGo = false; MGS.noi(false); MLK.noi(false); MFE.noi(false); };
      function het() {
        tat(); lop.hidden = true; giua.innerHTML = ''; $('trMua').innerHTML = ''; document.body.classList.remove('tr-mo'); lop.classList.remove('tr-dem');
        document.removeEventListener('keydown', phim, true); lop.onclick = null;
        ban = false; if (truoc && truoc.isConnected && truoc.focus) truoc.focus({ preventScroll: true });
        xong(true);
      }
      function cau() {
        i++; const d = ds[i]; if (!d) { het(); return; }
        tat(); const ai = d.ai;
        lop.dataset.ai = ai; giua.innerHTML = '';
        if (d.lam) LAM[d.lam]();
        if (GIONG[ai]) { if (!daMat) { daMat = true; lop.classList.add('tr-co-mat'); } }
        // người trong phòng cũng đổi nét mặt theo, để hết cảnh không còn cười toe
        if (ai === 'gs') { MGS.bieuCam(d.bc); Phong.GS2.bieuCam(d.bc); } if (ai === 'lk') { MLK.bieuCam(d.bc); if (window.CheTao.LK) window.CheTao.LK.bieuCam(d.bc); }
        if (ai === 'gs') lop.classList.remove('tr-co-fe'); if (ai === 'fe') { MFE.bieuCam(d.bc); lop.classList.add('tr-co-fe'); } // Bá tước và thầy đứng chung một chỗ, ai nói người đó hiện
        tenEl.textContent = ai === 'hoi' ? 'Câu hỏi ' + (d.cau || C.cau) : TEN_AI[ai] || '';
        if (ai === 'the') { giua.innerHTML = theHTML(); am('cong'); }
        if (ai === 'giay') { giua.innerHTML = giayHTML(); am('giay'); }
        if (ai === 'trang') { giua.innerHTML = trangHTML(); am('giay'); }
        if (ai === 'hoi') { giua.innerHTML = hoiSVG(0); am('leng', 5); }
        const chu = ai === 'the' ? 'Lạnh ngắt, mép đã rỉ. Ai đó đặt nó ngay ngắn trên bàn.' : ai === 'giay' ? 'Nét chữ trẻ con, nghiêng ngả, màu nâu như vỏ bánh mì.' : ai === 'trang' ? 'Mép giấy cháy sém. Chữ in, giống hệt chữ trong Sách Thuốc.' : ai === 'hoi' ? d.chu || C.hoi : d.chu;
        if (giam.matches) { chuEl.textContent = chu; return; }
        chuEl.textContent = ''; dangGo = true; let n = 0;
        if (GIONG[ai]) ({ gs: MGS, lk: MLK, fe: MFE })[ai].noi(true);
        go = setInterval(() => {
          chuEl.textContent = chu.slice(0, ++n);
          if (n % 2 === 0 && chu[n] !== ' ' && GIONG[ai]) am('noi', GIONG[ai]);
          if (n >= chu.length) tat();
        }, ai === 'ke' ? 34 : 24);
        dien.chu = chu;
      }
      const tiep = () => { if (dangGo) { tat(); chuEl.textContent = dien.chu; } else cau(); };
      const boQua = () => { while (++i < ds.length) if (['dung', 'hopMo', 'yenMua', 'doiMua'].includes(ds[i].lam)) LAM[ds[i].lam](); het(); };
      const phim = (e) => {
        if (e.key === 'Tab') { e.preventDefault(); (document.activeElement === $('trTiep') ? $('trQua') : $('trTiep')).focus(); return; }
        if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); boQua(); return; }
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); if (e.repeat) return; if (document.activeElement === $('trQua')) boQua(); else tiep(); }
      };
      document.addEventListener('keydown', phim, true);
      lop.onclick = (e) => { if (e.target.closest('#trQua')) boQua(); else tiep(); };
      lop.classList.remove('tr-co-mat', 'tr-co-fe');
      $('trTiep').focus({ preventScroll: true });
      cau();
    });
  }

  // Người chơi trả lời Bá tước. Không có câu sai, không hẹn giờ, không bỏ qua được. Trả 'A' hoặc 'B'.
  function chon(C) {
    ban = true; dungMat(); LuotLoi.xoa();
    lop.hidden = false; lop.dataset.ai = 'fe'; lop.classList.add('tr-co-mat', 'tr-co-fe', 'tr-chon'); document.body.classList.add('tr-mo');
    MFE.bieuCam('khoc'); $('trTen').textContent = TEN_AI.fe; $('trChu').textContent = C.chu;
    $('trGiua').innerHTML = `<div class="tr-hai" role="group" aria-label="Bạn trả lời" tabindex="-1">${['A', 'B'].map((k) => `<button type="button" data-tr-chon="${k}"><b>${esc(C[k].chu)}</b><small>${esc(C[k].nho)}</small></button>`).join('')}</div>`;
    $('trGiua').firstElementChild.focus({ preventScroll: true });
    return new Promise((xong) => $('trGiua').querySelectorAll('[data-tr-chon]').forEach((b) => (b.onclick = (e) => {
      e.stopPropagation(); am('giay'); $('trGiua').innerHTML = ''; lop.hidden = true; lop.classList.remove('tr-chon'); document.body.classList.remove('tr-mo'); ban = false; xong(b.dataset.trChon);
    })));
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
    // hộp nhạc trên kệ nhỏ dưới đồng hồ; biển tên bị rỉ che, lau sạch (phần 2) thì hiện chữ L và nắp mở (html[data-tr-hop])
    const hn = nhom(`<g transform="translate(0 -18)"><rect x="428" y="222" width="84" height="6" rx="1" fill="#4a2e18" stroke="#120a05"/><path d="M438 228l7 8M502 228l-7 8" stroke="#2a1a0e" stroke-width="3"/>
<g class="tr-hn-than"><g class="tr-hn-dong"><path d="M442 204L446 184H494L498 204Z" fill="#5a2416" stroke="#1e0a05" stroke-width="1.4"/><path d="M447.5 201L450.5 187H489.5L492.5 201Z" fill="none" stroke="url(#vang)" stroke-width="1.1"/><path d="M462 197q8-9 16 0M470 190v9" fill="none" stroke="#e2c47e" stroke-width="1.2" stroke-linecap="round"/></g>
<g class="tr-hn-mo"><path d="M442 197L446 164H494L498 197Z" fill="#5a2416" stroke="#1e0a05" stroke-width="1.4"/><path d="M447.5 194L450.5 168H489.5L492.5 194Z" fill="#7c2030" stroke="url(#vang)" stroke-width="1.1"/><rect x="442" y="196" width="56" height="8" fill="#1c0b06" stroke="#1e0a05" stroke-width="1"/><rect x="452" y="197.5" width="34" height="5.6" rx="2.6" fill="url(#vang)" stroke="#5a3a12" stroke-width=".6"/><path d="M458 198.4v1M463 200.6v1M469 198.6v1M474 201v1M480 199v1" stroke="#3a2208" stroke-width="1.2"/><path class="tr-hn-giay" d="M458 170h20l4 4v17h-24Z" fill="#fbf3dd" stroke="#8a6a40" stroke-width=".8" transform="rotate(-5 470 180)"/></g>
<rect x="440" y="203" width="60" height="19" rx="1.5" fill="#6e2e1c" stroke="#1e0a05" stroke-width="1.4"/><path d="M441 206H499" stroke="rgba(255,220,180,.55)" stroke-width="1"/><path d="M445 208v10M495 208v10" stroke="url(#vang)" stroke-width="2"/>
<rect x="455" y="208" width="30" height="9" rx="1" fill="#e2c47e" stroke="#2e0f05" stroke-width=".8"/><text x="461" y="215.6" font-size="9" font-weight="700" fill="#3a1c08" font-family="Cormorant Garamond, serif">L</text><path d="M467.5 213.5l3-2 2 2.4 3-2.8 2 2.6 3-2" fill="none" stroke="#9a7a40" stroke-width=".9"/><g class="tr-hn-ri"><rect x="455" y="208" width="30" height="9" rx="1" fill="#6e2a10"/><g fill="#b0541f"><circle cx="460" cy="211" r="1.8"/><circle cx="467" cy="214" r="2.2"/><circle cx="475" cy="211" r="1.6"/><circle cx="481" cy="214" r="1.7"/></g></g>
<path d="M500 212h7v-5" stroke="url(#vang)" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="507" cy="206" r="2.2" fill="url(#vang)" stroke="#5a3a12" stroke-width=".6"/>
<path class="tr-bong" d="M452 186l1.3 3 3 1.3-3 1.3-1.3 3-1.3-3-3-1.3 3-1.3Z" fill="#fffbe8"/></g><text class="tr-not" x="474" y="178" font-size="20" fill="#f3dc9c">♪</text></g>`, { class: 'dv', id: 'trHopNhac', 'aria-label': 'Hộp nhạc cũ' });
    svg.insertBefore(hn, kinh);
    bamDuoc(hn, () => {
      if (buoc() === 'bien') { KEO.bien.lam(); return; }
      if (co('baiHat')) { hat(0); Phong.noiGS(...ARC1.noiCho.hopMo); return; }
      const d = DO_VAT_PHONG.hopNhac; am('cong'); Phong.noiGS(d.noi, d.bc);
    });
    // danh thiếp sắt dựng trên bàn, chỉ hiện khi truyện đã bắt đầu
    const dt = nhom('<path d="M292 268L297 246L330 248L327 269Z" fill="#5d6269" stroke="#1a1c20" stroke-width="1.4"/><path d="M299 249L328 250.5" stroke="rgba(255,255,255,.5)"/><path d="M302 255H323M301 259.5H319" stroke="#23262b" stroke-width="1.3"/><path d="M292 268l4-15 3 4-2 5 5 1-2 5ZM327 269l1-8-5 3-3 5Z" fill="#a8461c"/>', { class: 'dv tr-dt', id: 'trDanhThiep', 'aria-label': 'Danh thiếp của Bá tước Ferro' });
    svg.insertBefore(dt, kinh);
    bamDuoc(dt, () => (S.b === 'xong3' && S.ket === 'B' ? thamVinh() : dien([{ ai: 'the' }])));
    // đang rỉ thì đồng hồ có lời riêng (chạy trước lời thường của phong.js)
    DH.addEventListener('click', (e) => {
      if (S.b !== 'lab' && S.b !== 'xuong') return;
      e.stopImmediatePropagation();
      if (buoc() === 'dung') { phu(); return; }
      am('cong'); Phong.noiGS(...ARC1.noiCho.dongHo);
    }, true);
    // đèn bàn và cửa sổ: đúng bước thì bấm thẳng vào cũng được, khỏi kéo
    for (const b of ['ho', 'cuaSo', 'mat', 'dua']) KEO[b].dich().addEventListener('click', (e) => { if (buoc() === b) { e.stopImmediatePropagation(); KEO[b].lam(); } }, true);
  }

  /* ---------- món cầm tay ở phòng thầy: kéo lên đúng chỗ, hoặc bấm thẳng vào chỗ đó ---------- */
  const dv = (id) => svg.querySelector(`[data-dv="${id}"]`);
  const chaiHinh = (id) => (window.SachThuoc ? window.SachThuoc.chaiSVG(id) : Phong.chaiHTML(THUOC[id].mau, id));
  const giaySVG = '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M10 12L46 6L56 16L54 54L14 58Z" fill="#fbf3dd" stroke="#6a4a24" stroke-width="2.4" stroke-linejoin="round"/><path d="M46 6L45 17L56 16Z" fill="#e2d2a8" stroke="#6a4a24" stroke-width="2" stroke-linejoin="round"/><path d="M12 34L54 31M33 9L35 56" stroke="#d9c79c" stroke-width="1.6"/></svg>';
  const KEO = { // cho = chỗ đứng (tọa độ tranh), dich = chỗ phải thả vào
    dung: { hinh: () => chaiHinh(THUOC_CAN), chu: 'Kéo lên đồng hồ', nhan: 'Chai Dầu Phủ Sương: phủ lên đồng hồ', cho: [396, 190], dich: () => DH, lam: () => phu() },
    bien: { hinh: () => window.TruyenCanh.bongSVG, chu: 'Kéo lên hộp nhạc', nhan: 'Miếng bông nước ngọt: lau biển tên trên hộp nhạc', cho: [396, 190], dich: () => $('trHopNhac'), lam: () => lauBien() },
    ho: { hinh: () => giaySVG, chu: 'Kéo lên đèn bàn', nhan: 'Mảnh giấy trắng: hơ lên đèn bàn', cho: [440, 250], dich: () => dv('den'), lam: () => hoGiay() },
    cuaSo: { hinh: () => chaiHinh('muaNguoc'), chu: 'Kéo lên cửa sổ', cham: 'Chạm để nhỏ lên cửa sổ', nhan: 'Thuốc Mưa Ngược: nhỏ lên cửa sổ', cho: [220, 190], dich: () => dv('rem'), lam: () => toiCong() },
    mat: { hinh: () => chaiHinh('muaNguoc'), chu: 'Kéo lên cửa sổ', cham: 'Chạm để nhỏ lên cửa sổ', nhan: 'Thuốc Mưa Ngược: nhỏ lên cửa sổ', cho: [220, 190], dich: () => dv('rem'), lam: () => hungNuocMat() },
    dua: { hinh: () => chaiHinh('hoiAm'), chu: 'Kéo lên cửa sổ', cham: 'Chạm để đem tới Cổng Triều', nhan: 'Thuốc Hồi Âm: đem tới Cổng Triều', cho: [220, 190], dich: () => dv('rem'), lam: () => duaHoiAm() }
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
    const b = buoc(), k = KEO[b], hien = !!k && Phong.phong === 'gs' && !dangPhu && !dangCanh;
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

  let dangPhu = false;
  async function phu() {
    const mon = chai(); if (dangPhu || ban || !mon || S.b !== 'xuong') return;
    const C = D[0]; dangPhu = true; chaiEl.hidden = true; Phong.xoaTui(mon);
    // Lưu ngay: đóng trang giữa chừng thì không mất chai mà đồng hồ vẫn rỉ
    S.b = 'xong'; S.lai = false; if (!co('tinh')) S.bc.push('tinh');
    veChoCu();
    const lanDau = !S.xong.includes(C.so); if (lanDau) S.xong.push(C.so); luu();
    const t = trenSan(470, 80); am('xit', 1.1);
    if (!giam.matches) for (let i = 0; i < 16; i++) {
      const m = document.createElement('i'); m.className = 'tr-suong';
      m.style.cssText = `left:${t.x + (Math.random() - 0.5) * 150}px;top:${t.y + (Math.random() - 0.5) * 130}px;animation-delay:${(i * 0.06).toFixed(2)}s`;
      san.appendChild(m); setTimeout(() => m.remove(), 3200);
    }
    await cho(giam.matches ? 200 : 1300);
    if (!giam.matches) { // vảy rỉ long ra, rơi xuống
      const r = Math.random; let v = '';
      for (let i = 0; i < 22; i++) v += `<g class="tr-vay" style="animation-delay:${(r() * 0.7).toFixed(2)}s">${domRi(r, 436 + r() * 68, 60 + r() * 55, 1.5 + r() * 2.6, r() > .5 ? '#8f3d17' : '#c96f2e')}</g>`;
      const g = nhom(v, { 'pointer-events': 'none' }); DH.appendChild(g); setTimeout(() => g.remove(), 2600);
    }
    GOC.dataset.tr = 'xong'; am('cong');
    for (let i = 0; i < 12; i++) setTimeout(() => am('tach', 0.5), 500 + i * 500);
    await cho(giam.matches ? 300 : 2600);
    await dien(C.cuoi);
    dangPhu = false; GOC.dataset.tr = 'xong'; capNhat();
    if (window.CheTao) window.CheTao.su('truyen', C.so); // để chip bánh răng vẽ lại
    ketChuong(C, lanDau);
  }

  function veChoCu() { // chơi lại một phần cũ xong thì về chỗ đang dở ở phần sau
    if (!S.truoc) return;
    S.b = S.truoc.b; S.bc = [...new Set([...S.bc, ...S.truoc.bc])]; S.da = { ...S.da, ...S.truoc.da }; S.truoc = null;
  }

  /* ================= PHẦN 2 ================= */
  function them(...ds) { ds.forEach((id) => { if (!co(id)) S.bc.push(id); }); luu(); }
  async function batDau2() { // hộp nhạc lại kêu
    if (S.b !== 'xong' || ban || dangCanh) return;
    await dien(D[1].moDau); S.b = 'lab2'; luu(); P.veKe(); capNhat();
    if (!S.lai && P.G.khamPha.has('cola-gi')) them('cola-gi');
    if (duBC2()) choRanh('du2', sangMua); else P.toast('Bột gỉ sắt đã nằm trong tủ Kim loại ở phòng lab.', 4500);
  }
  const duBC2 = () => S.b === 'lab2' && co('cola-gi');
  async function sangMua() {
    if (!duBC2() || ban) return;
    await dien(D[1].duBangChung); S.b = 'mua'; S.da.mua = 0; luu(); capNhat(); chayMua();
  }
  async function chayMua() {
    if (S.b !== 'mua' || ban || dangCanh) return;
    if ((S.da.mua || 0) < 3) {
      dangCanh = true; if (window.Kho) window.Kho.dong();
      const xong = await window.TruyenCanh.muaRi({ tu: S.da.mua || 0, ghi: (n) => { S.da.mua = n; luu(); } });
      dangCanh = false;
      if (!xong) { P.toast('Mưa còn rơi. Vào phòng thầy hoặc mở Sổ câu hỏi là cứu tiếp.', 4500); capNhat(); return; }
      if (Phong.phong !== 'gs') { Phong.diToi('gs'); return; } // vaoGS gọi lại đây để diễn cảnh sau mưa
    }
    await dien(D[1].sauMua); S.b = 'bien'; luu(); nhat('chan'); capNhat();
  }
  async function lauBien() {
    if (S.b !== 'bien' || ban || dangCanh || dangPhu) return;
    dangPhu = true; chaiEl.hidden = true; S.b = 'giay'; them('chuL', 'baiHat');
    if (window.CheTao) window.CheTao.moNL('r-giaidieu', 'che'); // cất lặng lẽ, dùng ở phần 3
    am('suiBot', 1.6); GOC.dataset.trHop = 'lau'; await cho(giam.matches ? 300 : 1700);
    GOC.dataset.trHop = 'L'; am('leng', 4); await cho(giam.matches ? 200 : 900);
    await dien(D[1].cuoi); dangPhu = false; moGiay();
  }
  async function moGiay() {
    if (S.b !== 'giay' || ban || dangCanh) return;
    capNhat(); await dien(D[2].moDau); S.b = 'muc'; luu();
    if (daChe('mucTangHinh')) { S.da.mucTangHinh = 1; luu(); await dien(D[2].daCoMuc); }
    capNhat();
  }
  async function hoGiay() {
    if (buoc() !== 'ho' || ban || dangCanh) return;
    dangCanh = true; veChai(); await window.TruyenCanh.hoGiay(D[2].loiGiay); them('giay');
    await dien(D[2].docGiay); S.b = 'cua'; luu(); dangCanh = false;
    if (buoc() === 'cuaSo') await dien(D[2].coThuocMua);
    capNhat();
  }
  async function toiCong() {
    if (buoc() !== 'cuaSo' || ban || dangCanh) return;
    const C = D[2]; let lanDau = false;
    await sangVinh(async () => {
      await dien(C.cong);
      S.b = 'xong2'; S.lai = false; S.bc = [...new Set([...S.bc, 'ferro', 'aoXam'])]; veChoCu();
      lanDau = !S.xong.includes(2); if (lanDau) S.xong.push(2); luu();
    });
    await dien(C.cuoi); dangCanh = false; capNhat();
    if (window.CheTao) window.CheTao.su('truyen', 2);
    ketChuong(C, lanDau);
  }
  // Mở Cổng Triều, diễn các cảnh trong lam(), rồi đóng cổng. khoi: Bá tước đã khỏi rỉ, mưa đã rơi xuống
  async function sangVinh(lam, khoi) {
    const canh = window.TruyenCanh.cong; dangCanh = true; veChai(); dungMat();
    am('nuoc'); dv('rem').classList.add('tr-nhan'); await cho(giam.matches ? 100 : 700); dv('rem').classList.remove('tr-nhan');
    document.body.classList.add('tr-mo'); canh.mo(); if (khoi && canh.doi) canh.doi(true); MFE.ri(khoi ? 0 : 1); await cho(giam.matches ? 100 : 1400);
    lop.classList.add('tr-ngoai'); await lam(); lop.classList.remove('tr-ngoai');
    await canh.dong();
  }

  /* ================= PHẦN 3 ================= */
  async function batDau3() { // trang sách cháy rơi xuống
    if (S.b !== 'xong2' || ban || dangCanh) return;
    await dien(D[3].moDau); S.b = 'lab3'; them('trangChay'); capNhat();
    if (!S.lai) for (const id of ['dinh-magie', 'dinh-dong']) if (P.G.khamPha.has(id)) them(id);
    if (duBC3()) choRanh('du3', sangBa);
  }
  const duBC3 = () => S.b === 'lab3' && co('dinh-magie');
  async function sangBa() {
    if (!duBC3() || ban) return;
    await dien(D[3].duBangChung); S.b = 'ba3'; luu(); capNhat(); kimRoi();
  }
  async function kimRoi() { // có cây kim rồi thì mới hỏi tới nước mắt
    if (buoc() !== 'mat' || S.da.kim || ban || dangCanh) return;
    S.da.kim = 1; luu(); await dien(D[3].coKim); capNhat();
  }
  async function hungNuocMat() {
    if (buoc() !== 'mat' || ban || dangCanh) return;
    await sangVinh(async () => { await dien(D[3].nuocMat); S.da.kim = S.da.mat = 1; them('giotAm'); if (window.CheTao) window.CheTao.moNL('r-nuocmatliko', 'nv'); });
    dangCanh = false; capNhat();
  }
  // Nồi hỏi trước khi báo "thuốc thất bại": đủ hai món đúng, món thứ ba gần đúng thì Ferro uống thử và nhớ sai. Không mất nguyên liệu.
  const DUNG3 = { 'x-rong': 'r-nuocmatliko', 'x-sao': 'r-kim', 'r-giay': 'r-giaidieu' };
  function ganDung(ids) {
    const bo = [...new Set(ids)], sai = bo.find((x) => DUNG3[x]);
    if (S.b !== 'ba3' || ban || dangCanh || bo.length !== 3 || !sai) return false;
    if (!Object.values(DUNG3).filter((x) => x !== DUNG3[sai]).every((x) => bo.includes(x))) return false;
    const G = D[3].ganDung;
    choRanh('gan', async () => {
      if (window.Kho) window.Kho.dong();
      await sangVinh(async () => { await dien([G.mo, ...G[sai]]); });
      if (sai === 'r-giay') { await dien(G.thayChoi); dangCanh = false; nhat('doiGiay'); }
      dangCanh = false; capNhat();
    }, { kho: true });
    return true;
  }
  async function duaHoiAm() {
    const mon = lo('hoiAm'); if (buoc() !== 'dua' || !mon || ban || dangCanh) return;
    let kq;
    await sangVinh(async () => {
      await dien(D[3].uong); Phong.xoaTui(mon); S.b = 'chon'; them('haiNguoi');
      kq = await chonKet();
    });
    await hetChuong(kq);
  }
  async function chonTiep() { // đóng trang lúc đang chọn: vào lại thì Ferro vẫn đứng đợi
    if (S.b !== 'chon' || ban || dangCanh) return;
    let kq; await sangVinh(async () => { kq = await chonKet(); }); await hetChuong(kq);
  }
  async function chonKet() {
    const k = await chon(D[3].chon); await dien(D[3]['ket' + k]);
    S.b = 'xong3'; S.ket = k; S.lai = false; const lanDau = !S.xong.includes(3); if (lanDau) S.xong.push(3); luu();
    if (window.CheTao) window.CheTao.moNL(D[3].qua, 'che');
    return { k, lanDau };
  }
  async function hetChuong({ k, lanDau }) {
    await dien([...D[3]['cuoi' + k], ...D[3].cuoi]); dangCanh = false; capNhat();
    if (window.CheTao) window.CheTao.su('truyen', 3);
    ketChuong(D[3], lanDau);
  }
  // sau chương 1
  let luotTham = 0;
  async function thamVinh() { if (ban || dangCanh) return; const ds = ARC1.thamB[luotTham++ % ARC1.thamB.length]; await sangVinh(() => dien(ds), true); dangCanh = false; capNhat(); }
  const feEl = document.createElement('div'); feEl.className = 'tr-fe-phong'; feEl.hidden = true; feEl.setAttribute('role', 'button'); feEl.setAttribute('tabindex', '0'); feEl.setAttribute('aria-label', 'Bá tước Ferro, người gác cửa');
  san.insertBefore(feEl, san.querySelector('.gs-khung, #gsKhung'));
  bamDuoc(feEl, () => { if (!ban && !dangCanh) dien(ARC1.thamA[luotTham++ % ARC1.thamA.length]); });
  function veFerro() { // cái kết A: Bá tước đứng gác trong phòng thầy
    const hien = S.b === 'xong3' && S.ket === 'A'; if (hien && !feEl.firstChild) rieng(Ferro, feEl, { bc: 'trangTrong', ri: 0 });
    feEl.hidden = !hien;
  }
  // Tủ hóa chất: bột gỉ của Liko có sẵn từ lúc phần 2 bắt đầu
  const moChat = (id) => id === 'fe2o3' && (S.xong.includes(2) || TAM(S.b) >= TAM('lab2') || (!!S.truoc && TAM(S.truoc.b) >= TAM('lab2')));
  // Trộn bột gỉ với thứ chưa đúng: trả câu nhắc thay câu "không có gì xảy ra"
  function thuSai(coc) {
    if (S.b === 'lab3' && coc.includes('dinhsat') && !coc.includes('nuoc')) return 'Liko: ' + D[3].thuSai.nuoc;
    if (buoc() !== 'lab2' || !coc.includes('fe2o3') || coc.length < 2) return null;
    const L = D[1].thuSai, k = ['nacl', 'giam', 'dau', 'nuoc'].find((x) => coc.includes(x)); return 'Liko: ' + L[k || 'khac'];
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
  // Admin: vào thẳng đầu phần 1, 2 hoặc 3, khỏi chơi lại từ đầu
  const nhayAdmin = () => (admin() ? `<div class="tr-hang"><small>Admin, vào thẳng:</small>${[1, 2, 3].map((n) => `<button class="nut" data-tr-nhay="${n}">Phần ${n}</button>`).join('')}</div>` : '');
  const noiNhay = (o) => o.h.querySelectorAll('[data-tr-nhay]').forEach((b) => (b.onclick = () => { o.dong(); choiLai(+b.dataset.trNhay); }));
  // trang: xem lại câu hỏi số mấy (0..2); bỏ trống = câu đang tìm
  function moSo(trang) {
    const b = buoc();
    if (b === 'cho') {
      const con = ARC1.canPU - P.G.khamPha.size;
      const o = hop(`<h2>Sổ câu hỏi</h2><div class="tr-dau">${hoiSVG(0)}<p>Trang đầu còn trắng. Tìm thêm <b>${con}</b> phản ứng ở phòng lab, chuyện lạ sẽ tới.</p></div>
<div class="hang-nut"><button class="tron" data-tr-dong>Đóng</button></div>${nhayAdmin()}`);
      noiNhay(o);
      return;
    }
    const TR = b === 'xong3' ? [...D, ARC1.cauSau] : D, nay = b === 'xong3' ? D.length : D.indexOf(doan(b)), t = Number.isInteger(trang) ? Math.min(nay, Math.max(0, trang)) : nay, C = TR[t];
    const v = t === nay ? C.viec[b] : null, n = v ? Math.min(S.goi[b] || 0, v.goiY.length) : 0, gia = v && v.goiY[n] ? ARC1.giaGoiY[n] : 0;
    const viec = v ? `<div class="tr-viec"><small>Việc đang làm</small><b>${esc(v.chu)}</b>${v.goiY.slice(0, n).map((g) => `<p>${esc(g)}</p>`).join('')}
<div class="tr-hang">${gia ? `<button class="nut" data-tr-goi ${P.G.diem < gia ? 'aria-disabled="true"' : ''}>Gợi ý ${n + 1}/${v.goiY.length} · ${gia} Điểm lab</button>` : ''}${b === 'mua' ? '<button class="nut" data-tr-mua>Vào cứu đồ sắt</button>' : Phong.phong !== v.phong ? `<button class="nut" data-tr-di>Tới ${TEN_PHONG[v.phong]}</button>` : ''}</div></div>`
      : `<div class="tr-viec"><small>Đã biết</small><b>${esc(C.dap)}</b></div>`;
    const moDau = b === 'gs' || ((b === 'gs2' || b === 'gs3') && t === nay), phan = C.so, ds = TR.filter((_, i) => i <= nay);
    const laiDuoc = S.xong.includes(phan) || admin();
    const o = hop(`<h2>Sổ câu hỏi</h2><small class="tr-arc">Chương ${ARC1.so}: ${esc(ARC1.ten)} · Phần ${phan}: ${esc(C.ten)}</small>
${ds.length > 1 ? `<div class="tr-trang" role="group" aria-label="Các câu hỏi">${ds.map((c, i) => `<button type="button" data-tr-trang="${i}" aria-pressed="${i === t}">Câu ${c.cau}</button>`).join('')}</div>` : ''}
<div class="tr-dau">${hoiSVG(v ? 0 : 1)}<p class="tr-cau">${moDau ? (b === 'gs' ? 'Có tiếng thầy kêu lên...' : b === 'gs2' ? 'Tinh... hộp nhạc lại tự kêu.' : 'Rầm! Có thứ gì rơi trong phòng thầy.') : esc(C.hoi)}</p></div>
${viec}${moDau || !C.manhMoi.length ? '' : `<ul class="tr-ds">${oManhMoi(C)}</ul>`}
<div class="hang-nut">${laiDuoc ? `<button class="nut" data-tr-lai>Chơi lại phần ${phan}</button>` : ''}<button class="tron" data-tr-dong>Đóng</button></div>${nhayAdmin()}`);
    noiNhay(o);
    o.h.querySelectorAll('[data-tr-trang]').forEach((x) => (x.onclick = () => { am('giay'); moSo(+x.dataset.trTrang); }));
    const g = o.h.querySelector('[data-tr-goi]');
    if (g) g.onclick = () => { if (P.G.diem < gia) { P.toast(`Cần ${gia} Điểm lab, bạn có ${P.G.diem}. Tìm thêm phản ứng để có điểm.`); return; } P.G.diem -= gia; P.luu(); P.capNhatSo(); S.goi[b] = n + 1; luu(); am('giay'); moSo(); };
    const d = o.h.querySelector('[data-tr-di]'); if (d) d.onclick = () => { o.dong(); if (window.Kho) window.Kho.dong(); Phong.diToi(v.phong); };
    const m = o.h.querySelector('[data-tr-mua]'); if (m) m.onclick = () => { o.dong(); chayMua(); };
    const l = o.h.querySelector('[data-tr-lai]'); if (l) l.onclick = () => { o.dong(); choiLai(phan); };
  }
  function ketChuong(C, lanDau) {
    am('khamPha'); const tiep = { xong: batDau2, xong2: batDau3 }[S.b];
    const o = hop(`<small class="tr-arc">Chương ${ARC1.so}: ${esc(ARC1.ten)}</small><h2>${C.so === 3 ? 'Hết chương 1' : `Hết phần ${C.so}`}</h2><div class="tr-dau">${hoiSVG(1)}<p class="tr-cau">${esc(C.so === 3 ? ARC1.cauSau.hoi : C.hoi)}</p></div>
<p>${esc(C.so === 3 ? C.sau[S.ket] : C.sau)}</p>
${lanDau ? `<p class="tr-thuong"><i class="tr-rang" aria-hidden="true"></i><b>+${C.banhRang}</b> bánh răng đồng cho Tủ Ngẫu Biến</p>${C.qua ? `<p class="tr-thuong"><b>${esc(Phong.NL[C.qua].ten)}</b> cho Xưởng bào chế</p>` : ''}` : ''}
<div class="hang-nut"><button class="nut" data-tr-so>Xem Sổ câu hỏi</button>${tiep ? `<button class="nut" data-tr-dong>Nghỉ một lát</button><button class="tron" data-tr-sang>Sang phần ${C.so + 1}</button>` : '<button class="tron" data-tr-dong>Đóng</button>'}</div>`, 'tr-ket');
    o.h.querySelector('[data-tr-so]').onclick = () => moSo();
    const s2 = o.h.querySelector('[data-tr-sang]'); if (s2) { s2.focus({ preventScroll: true }); s2.onclick = () => { o.dong(); choRanh('mo2', tiep); }; }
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
    const b = buoc();
    if (!ban && !dangPhu) { GOC.dataset.tr = S.b === 'cho' ? 'cho' : S.b === 'lab' || S.b === 'xuong' ? 'hong' : 'xong'; GOC.dataset.trHop = co('baiHat') ? 'mo' : 'ri'; }
    GOC.dataset.trBuoc = b;
    const C = doan(b), v = C.viec[b];
    document.querySelectorAll('.cua-phong').forEach((t) => t.classList.toggle('tr-day-ne', !!v && t.dataset.phong === v.phong && Phong.phong !== v.phong));
    ghim.hidden = !['xuong', 'dung', 'muc', 'cheMua', 'kim', 'che3'].includes(b);
    if (v) ghim.innerHTML = `<small>Câu hỏi ${C.cau}</small><b>${esc(v.chu)}</b>`;
    veFerro(); veChai();
    if (window.Gon) window.Gon.veViec();
  }
  function nhat(id) { // nhặt một manh mối
    if (co(id)) return; S.bc.push(id); luu();
    const m = MANH.find((x) => x.id === id);
    const d = document.createElement('div'); d.className = 'tr-nhat'; d.setAttribute('role', 'status');
    d.innerHTML = `${hoiSVG(0)}<div><small>Manh mối mới</small><b>${esc(m.ten)}</b><span>${esc(m.chu)}</span></div>`;
    document.body.appendChild(d); am('giay'); setTimeout(() => d.remove(), 5200);
  }
  async function sangXuong() { // đủ bằng chứng
    if (S.b !== 'lab' || !duBC()) return;
    await dien(D[0].duBangChung); S.b = 'xuong'; luu(); capNhat();
    if (chai()) capNhat();
  }
  async function batDau() {
    if (S.b !== 'cho' || !du() || ban) return;
    const C = D[0]; await dien(C.moDau);
    S.b = 'lab'; if (!co('the')) S.bc.push('the');
    // đã tìm ra phản ứng từ trước thì tính luôn (trừ khi chơi lại)
    if (!S.lai) C.manhMoi.forEach((m) => { if (m.pu && P.G.khamPha.has(m.id) && !co(m.id)) S.bc.push(m.id); });
    luu(); capNhat();
    if (duBC()) choRanh('du', sangXuong);
  }

  /* ---------- các phòng gọi vào ---------- */
  // Vào phòng thầy: trả true nếu truyện nói thay lời chào thường.
  function vaoGS() {
    const b = buoc();
    if (b === 'gs') {
      const banDo = !window.BanDo || window.BanDo.S.truyen.gt; // lần đầu vào phòng thì nhường chuyện tấm bản đồ kể trước
      setTimeout(() => choRanh('mo', batDau, { phong: 'gs' }), banDo ? 700 : 2500);
      return !!banDo;
    }
    const tuMo = { gs2: batDau2, mua: chayMua, giay: moGiay, gs3: batDau3, chon: chonTiep, mat: !S.da.kim && kimRoi }[b]; // bước tự diễn khi vào phòng
    if (tuMo) { setTimeout(() => choRanh('mo2', tuMo, { phong: 'gs' }), 700); return true; }
    const n = ARC1.noiCho[b]; if (!n) return false;
    setTimeout(() => { if (Phong.phong === 'gs' && !ban && !dangCanh) Phong.noiGS(...n, { cho: true }); }, 350);
    return true;
  }
  function vao(p) {
    capNhat();
    if (p === 'lab' && S.b === 'lab' && !S.da.lab) setTimeout(() => choRanh('lab', () => { S.da.lab = 1; luu(); dien(D[0].lab); }, { phong: 'lab' }), 700);
    if (p === 'lab' && S.b === 'lab2' && !S.da.lab2 && !co('cola-gi')) setTimeout(() => choRanh('lab2', () => { S.da.lab2 = 1; luu(); dien(D[1].lab); }, { phong: 'lab' }), 700);
    if (p === 'lab' && S.b === 'lab3' && !S.da.lab3 && !co('dinh-magie')) setTimeout(() => choRanh('lab3', () => { S.da.lab3 = 1; luu(); dien(D[3].lab); }, { phong: 'lab' }), 700);
  }
  function su(k, v) {
    if (k === 'pu') {
      const m = MANH.find((x) => x.pu && x.id === v), tu = { 'cola-gi': 'lab2', 'dinh-magie': 'lab3', 'dinh-dong': 'lab3' }[v] || 'lab', kip = TAM(S.b) >= TAM(tu);
      if (S.b === 'lab3' && v === 'dinh-ri') { const L = D[3].thuSai, k = P.G.coc.includes('zn') ? 'zn' : 'khac'; setTimeout(() => { if (S.b === 'lab3') P.toast('Liko: ' + L[k], 7000); }, 900); }
      if (m && kip && !co(v)) choRanh('nhat-' + v, () => { nhat(v); capNhat(); if (S.b === 'lab' && duBC()) setTimeout(() => choRanh('du', sangXuong), 900); if (duBC2()) setTimeout(() => choRanh('du2', sangMua), 900); if (duBC3()) setTimeout(() => choRanh('du3', sangBa), 900); });
      if (S.b === 'cho' && !S.bao) setTimeout(() => { if (du() && !S.bao) choRanh('bao', () => { S.bao = true; luu(); P.toast(ARC1.goiVao, 6000); capNhat(); }); }, 50);
    } else if (k === 'che' && v === THUOC_CAN) {
      setTimeout(() => { capNhat(); if (S.b === 'xuong' && !S.da.che) choRanh('che', async () => { S.da.che = 1; luu(); await dien(D[0].cheXong); if (window.Kho) window.Kho.dong(); }, { kho: true }); }, 60);
    } else if (k === 'che' && (v === 'mucTangHinh' && buoc() === 'muc' || v === 'muaNguoc' && S.b === 'cua' && !S.da.muaNguoc)) {
      S.da[v] = 1; luu(); // ghi ngay, đóng trang giữa chừng cũng không phải chế lại
      setTimeout(() => { capNhat(); choRanh('che', async () => { await dien(v === 'muaNguoc' ? D[2].cheMuaXong : D[2].cheXong); if (window.Kho) window.Kho.dong(); }, { kho: true }); }, 60);
    } else if (k === 'che' && v === 'hoiAm' && S.b === 'ba3') {
      setTimeout(() => { capNhat(); choRanh('che', async () => { await dien(D[3].cheXong); if (window.Kho) window.Kho.dong(); }, { kho: true }); }, 60);
    } else if (k === 'duaVinh' || k === 'duaLiko') setTimeout(() => { capNhat(); if (buoc() === 'mat' && !S.da.kim) choRanh('kim', kimRoi); }, 60);
  }
  // Thẻ "Việc đang làm" ở phòng lab (gon.js hỏi). null = để gon.js tự chọn việc.
  function viecLab() {
    if (S.b === 'lab2' && !co('cola-gi')) return { ten: 'Thứ gì ăn được rỉ sét?', so: 'Câu hỏi 2 · 0/1', pu: PHAN_UNG.find((p) => p.id === 'cola-gi'), cach: 'Bột gỉ sắt, cộng một thứ trong tủ Đồ bếp.' };
    if (S.b === 'lab3' && !co('dinh-magie')) return { ten: 'Thứ gì chịu mòn thay sắt?', so: 'Câu hỏi 4 · 0/1', pu: PHAN_UNG.find((p) => p.id === 'dinh-magie'), cach: 'Quấn quanh cái đinh một dải kim loại, rồi thả vào nước.' };
    if (S.b !== 'lab' || duBC()) return null;
    const C = D[0];
    const con = C.manhMoi.filter((m) => m.pu && !m.phu && !co(m.id)), m = con[0];
    const tong = C.manhMoi.filter((x) => x.pu && !x.phu).length;
    return { ten: 'Sắt rỉ vì nước hay vì không khí?', so: `Câu hỏi ${C.cau} · ${tong - con.length}/${tong}`, pu: PHAN_UNG.find((p) => p.id === m.id),
      cach: m.id === 'dinh-ri' ? 'Một cái đinh để trần, thả vào nước.' : 'Cái đinh thứ hai mặc áo dầu, rồi mới gặp nước.' };
  }
  function choiLai(phan = 1) {
    const cu = S; S = moi(); S.xong = cu.xong; S.lai = true; S.bao = true;
    const het = ['cho', 'xong', 'xong2', 'xong3']; // mốc hết từng phần
    S.b = het[phan - 1]; S.ket = cu.ket; S.bc = cu.bc.filter((id) => D.some((c) => c.so < phan && c.manhMoi.some((m) => m.id === id)));
    if (TAM(cu.b) > TAM(het[phan])) S.truoc = { b: cu.b, bc: cu.bc, da: cu.da }; else if (cu.truoc && TAM(cu.truoc.b) > TAM(het[phan])) S.truoc = cu.truoc;
    if (phan === 3 && window.CheTao) window.CheTao.moNL('r-giaidieu', 'che'); // nhảy cóc bằng admin thì chưa có lọ này
    luu(); capNhat(); const mo = [batDau, batDau2, batDau3][phan - 1];
    if (Phong.phong === 'gs') choRanh('mo', mo, { phong: 'gs' }); else Phong.diToi('gs');
  }
  function xoa() { S = moi(); luu(); capNhat(); }

  dungDoVat();
  if (S.b === 'cho' && du() && !S.bao) setTimeout(() => su('pu', ''), 1500); // người đã chơi từ trước: báo một lần
  // mở lại trang giữa chừng: nối tiếp bước còn dở
  if (S.b === 'lab') { if (duBC()) choRanh('du', sangXuong); else if (Phong.phong === 'lab') vao('lab'); }
  if (duBC2()) choRanh('du2', sangMua); else if (duBC3()) choRanh('du3', sangBa); else if (['lab2', 'lab3'].includes(S.b) && Phong.phong === 'lab') vao('lab');
  if (S.b === 'xong2' && !S.da.bao3) setTimeout(() => choRanh('bao3', () => { S.da.bao3 = 1; luu(); if (S.b === 'xong2' && Phong.phong !== 'gs') P.toast('Rầm! Có thứ gì vừa rơi trong phòng thầy...', 5000); }), 1500);
  if (S.b === 'xong' && !S.da.bao2) setTimeout(() => choRanh('bao2', () => { S.da.bao2 = 1; luu(); if (S.b === 'xong' && Phong.phong !== 'gs') P.toast('Từ phòng thầy lại có tiếng "tinh"...', 5000); }), 1500);
  setTimeout(() => { P.veKe(); capNhat(); }, 0);
  return { vao, vaoGS, su, viecLab, moChat, thuSai, ganDung, soChuong: () => S.xong.length, moSo, choiLai, xoa, dien, buoc, capNhat, get S() { return S; } };
})();
