/* PHÒNG HÓA BÙM! — LỚP CỐT TRUYỆN (nạp sau ghep-nhanh.js, trước thu-ngau-bien.js; lời và dữ liệu ở du-lieu-9.js)
   window.Truyen = { vao, vaoGS, su, viecLab, soChuong, moSo, choiLai, xoa, dien, S }
   Mỗi phản diện là một chương (vinh chốt 22/12); chương chia thành nhiều phần (mảng ARC1.chuong, tên khóa giữ nguyên cho bản lưu cũ).
   Phần 1 đi qua ba phòng, mỗi bước một giá trị S.b:
     cho   = chưa bắt đầu (đợi tìm đủ ARC1.canPU phản ứng)
     lab   = đã thấy đồng hồ rỉ, đang tìm vì sao sắt rỉ (phản ứng dinh-ri và dinh-dau)
     xuong = đã hiểu, cần chế Dầu Phủ Sương; có chai trong túi thì coi như bước "dung" (tính từ túi, không lưu)
     xong  = đồng hồ chạy lại
   Các phòng gọi vào đây: phong.js (vao, vaoGS), che-tao.js (su), gon.js (viecLab), ngau-bien.js (soChuong).
   Không hẹn giờ, không thua, không mất đồ. Lưu ở phb:arc1. Lớp CSS tiền tố tr-. */
window.Truyen = (() => {
  const $ = (id) => document.getElementById(id);
  const P = window.__phb, C = ARC1.chuong[0], GOC = document.documentElement;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const giam = matchMedia('(prefers-reduced-motion: reduce)');
  const am = (k, ...a) => { try { if (typeof AmThanh !== 'undefined' && AmThanh[k]) AmThanh[k](...a); } catch (e) { /* không có tiếng */ } };
  const cho = (ms) => new Promise((r) => setTimeout(r, ms));
  const THUOC_CAN = 'dauPhuSuong', BUOC = ['cho', 'lab', 'xuong', 'xong'];

  /* ---------- trạng thái ---------- */
  const moi = () => ({ v: 1, b: 'cho', bc: [], da: {}, goi: {}, xong: [], lai: false, bao: false });
  function doc() {
    let o; try { o = JSON.parse(localStorage.getItem('phb:arc1')); } catch (e) { /* hỏng thì làm mới */ }
    const s = moi(); if (!o || typeof o !== 'object') return s;
    if (BUOC.includes(o.b)) s.b = o.b;
    if (Array.isArray(o.bc)) s.bc = o.bc.filter((x) => C.manhMoi.some((m) => m.id === x));
    if (Array.isArray(o.xong)) s.xong = [...new Set(o.xong.filter((n) => ARC1.chuong.some((c) => c.so === n)))];
    for (const k of ['da', 'goi']) if (o[k] && typeof o[k] === 'object') s[k] = o[k];
    s.lai = !!o.lai; s.bao = !!o.bao; return s;
  }
  let S = doc();
  const luu = () => { try { localStorage.setItem('phb:arc1', JSON.stringify(S)); } catch (e) { /* bỏ qua */ } };
  const chai = () => Phong.TUI.find((m) => m.thuoc === THUOC_CAN);
  const admin = () => !!(window.Tram && window.Tram.laAdmin());
  const du = () => S.lai || P.G.khamPha.size >= ARC1.canPU;
  const buoc = () => (S.b === 'cho' ? (du() ? 'gs' : 'cho') : S.b === 'xuong' && chai() ? 'dung' : S.b);
  const co = (id) => S.bc.includes(id);
  const duBC = () => C.manhMoi.every((m) => !m.pu || m.phu || co(m.id));

  /* ---------- chờ lúc rảnh: không chen ngang phản ứng, sự cố hay hộp đang mở ---------- */
  let ban = false; // đang diễn cảnh thoại
  function ranh(o = {}) {
    const G = P.G;
    if (ban || !$('manDau').hidden || G.dangChay || G.suCo || !$('manThe').hidden || !$('manGram').hidden) return false;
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
<div class="tr-giua" id="trGiua"></div>
<div class="tr-day"><div class="tr-mat tr-gs" id="trGS" aria-hidden="true"></div><div class="tr-mat tr-lk" id="trLK" aria-hidden="true"></div>
<div class="tr-khung"><small id="trTen"></small><p id="trChu" aria-live="polite"></p><button type="button" class="tr-tiep" id="trTiep" aria-label="Tiếp">▾</button></div></div>`;
  document.body.appendChild(lop);
  const rieng = (K, khung, o) => { const n = K.tao(khung, o); const i = K.tatCa.indexOf(n); if (i >= 0) K.tatCa.splice(i, 1); return n; };
  let MGS = null, MLK = null;
  function dungMat() {
    if (MGS) return;
    MGS = rieng(GiaoSu, $('trGS'), { ghi: (bc) => P.ghiBC && P.ghiBC(bc) });
    MLK = rieng(Liko, $('trLK'));
  }
  const theHTML = () => `<div class="tr-the"><i class="tr-dinh"></i><i class="tr-dinh"></i><b>${esc(ARC1.the.ten)}</b><small>${esc(ARC1.the.tuoc)}</small><p>${esc(ARC1.the.chu)}</p></div>`;
  let idHoi = 0;
  // Huy chương dấu hỏi khắc đồng. day: 0 = rỗng, 1 = mới biết một nửa
  function hoiSVG(day) {
    const g = 'trDong' + (++idHoi);
    const vach = Array.from({ length: 36 }, (_, i) => `<path d="M60 10v${i % 3 ? 4 : 8}" transform="rotate(${i * 10} 60 60)"/>`).join('');
    return `<svg class="tr-huy" viewBox="0 0 120 120" aria-hidden="true"><defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6dca0"/><stop offset=".45" stop-color="#b9843a"/><stop offset="1" stop-color="#6a4316"/></linearGradient></defs>
<circle cx="60" cy="60" r="56" fill="url(#${g})" stroke="#2a1608" stroke-width="3"/><circle cx="60" cy="60" r="42" fill="#3a2210" stroke="#2a1608" stroke-width="2"/>${day ? '<path d="M18 60a42 42 0 0 0 84 0Z" fill="#8a5a22"/>' : ''}
<g stroke="#4a2c10" stroke-width="1.6">${vach}</g><text x="60" y="82" text-anchor="middle" font-family="Cormorant Garamond, serif" font-weight="700" font-size="68" fill="url(#${g})" stroke="#f6dca0" stroke-width=".6">?</text></svg>`;
  }
  const LAM = {
    tichTac() { [0, 0.5, 1.1, 1.9, 3].forEach((s, i) => setTimeout(() => am('tach', 0.55 - i * 0.07), s * 1000)); },
    dung() { GOC.dataset.tr = 'hong'; am('cong'); am('roRit', 0.7); },
    tinh() { am('tiengVinh', 1318.5); const h = $('trHopNhac'); if (h) { h.classList.remove('tr-ngan'); void h.getBoundingClientRect(); h.classList.add('tr-ngan'); } }
  };
  // Diễn một danh sách câu. Bấm, Space, Enter: hiện hết câu rồi sang câu sau. Trả Promise khi xong.
  function dien(ds) {
    if (ban) return Promise.resolve(false);
    ban = true; dungMat(); LuotLoi.xoa();
    const truoc = document.activeElement;
    const chuEl = $('trChu'), tenEl = $('trTen'), giua = $('trGiua');
    lop.hidden = false; document.body.classList.add('tr-mo');
    let i = -1, go = 0, dangGo = false, daMat = false;
    return new Promise((xong) => {
      const tat = () => { clearInterval(go); dangGo = false; MGS.noi(false); MLK.noi(false); };
      function het() {
        tat(); lop.hidden = true; giua.innerHTML = ''; document.body.classList.remove('tr-mo');
        document.removeEventListener('keydown', phim, true); lop.onclick = null;
        ban = false; if (truoc && truoc.isConnected && truoc.focus) truoc.focus({ preventScroll: true });
        xong(true);
      }
      function cau() {
        i++; const d = ds[i]; if (!d) { het(); return; }
        tat(); const ai = d.ai;
        lop.dataset.ai = ai; giua.innerHTML = '';
        if (d.lam) LAM[d.lam]();
        if (ai === 'gs' || ai === 'lk') { if (!daMat) { daMat = true; lop.classList.add('tr-co-mat'); } }
        // người trong phòng cũng đổi nét mặt theo, để hết cảnh không còn cười toe
        if (ai === 'gs') { MGS.bieuCam(d.bc); Phong.GS2.bieuCam(d.bc); } if (ai === 'lk') { MLK.bieuCam(d.bc); if (window.CheTao.LK) window.CheTao.LK.bieuCam(d.bc); }
        tenEl.textContent = ai === 'gs' ? 'Mr. Vinh Messi' : ai === 'lk' ? 'Liko Ronaldo' : ai === 'the' ? 'Tấm danh thiếp bằng sắt' : ai === 'hoi' ? 'Câu hỏi ' + C.so : '';
        if (ai === 'the') { giua.innerHTML = theHTML(); am('cong'); }
        if (ai === 'hoi') { giua.innerHTML = hoiSVG(0); am('leng', 5); }
        const chu = ai === 'the' ? 'Lạnh ngắt, mép đã rỉ. Ai đó đặt nó ngay ngắn trên bàn.' : ai === 'hoi' ? C.hoi : d.chu;
        if (giam.matches) { chuEl.textContent = chu; return; }
        chuEl.textContent = ''; dangGo = true; let n = 0;
        if (ai === 'gs') MGS.noi(true); if (ai === 'lk') MLK.noi(true);
        go = setInterval(() => {
          chuEl.textContent = chu.slice(0, ++n);
          if (n % 2 === 0 && chu[n] !== ' ' && (ai === 'gs' || ai === 'lk')) am('noi', ai === 'lk' ? 1.7 : 1.1);
          if (n >= chu.length) tat();
        }, ai === 'ke' ? 34 : 24);
        dien.chu = chu;
      }
      const tiep = () => { if (dangGo) { tat(); chuEl.textContent = dien.chu; } else cau(); };
      const boQua = () => { while (++i < ds.length) if (ds[i].lam === 'dung') LAM.dung(); het(); };
      const phim = (e) => {
        if (e.key === 'Tab') { e.preventDefault(); (document.activeElement === $('trTiep') ? $('trQua') : $('trTiep')).focus(); return; }
        if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); boQua(); return; }
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); if (e.repeat) return; if (document.activeElement === $('trQua')) boQua(); else tiep(); }
      };
      document.addEventListener('keydown', phim, true);
      lop.onclick = (e) => { if (e.target.closest('#trQua')) boQua(); else tiep(); };
      lop.classList.remove('tr-co-mat');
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
    // hộp nhạc trên kệ nhỏ dưới đồng hồ; biển tên bị rỉ che (để dành phần 2)
    const hn = nhom(`<g transform="translate(0 -18)"><rect x="428" y="222" width="84" height="6" rx="1" fill="#4a2e18" stroke="#120a05"/><path d="M438 228l7 8M502 228l-7 8" stroke="#2a1a0e" stroke-width="3"/>
<g class="tr-hn-than"><path d="M442 204L446 184H494L498 204Z" fill="#5a2416" stroke="#1e0a05" stroke-width="1.4"/><path d="M447.5 201L450.5 187H489.5L492.5 201Z" fill="none" stroke="url(#vang)" stroke-width="1.1"/><path d="M462 197q8-9 16 0M470 190v9" fill="none" stroke="#e2c47e" stroke-width="1.2" stroke-linecap="round"/>
<rect x="440" y="203" width="60" height="19" rx="1.5" fill="#6e2e1c" stroke="#1e0a05" stroke-width="1.4"/><path d="M441 206H499" stroke="rgba(255,220,180,.55)" stroke-width="1"/><path d="M445 208v10M495 208v10" stroke="url(#vang)" stroke-width="2"/>
<rect x="455" y="208" width="30" height="9" rx="1" fill="#6e2a10" stroke="#2e0f05" stroke-width=".8"/><g fill="#b0541f"><circle cx="460" cy="211" r="1.8"/><circle cx="467" cy="214" r="2.2"/><circle cx="475" cy="211" r="1.6"/><circle cx="481" cy="214" r="1.7"/></g>
<path d="M500 212h7v-5" stroke="url(#vang)" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="507" cy="206" r="2.2" fill="url(#vang)" stroke="#5a3a12" stroke-width=".6"/>
<path class="tr-bong" d="M452 186l1.3 3 3 1.3-3 1.3-1.3 3-1.3-3-3-1.3 3-1.3Z" fill="#fffbe8"/></g><text class="tr-not" x="474" y="178" font-size="20" fill="#f3dc9c">♪</text></g>`, { class: 'dv', id: 'trHopNhac', 'aria-label': 'Hộp nhạc cũ' });
    svg.insertBefore(hn, kinh);
    bamDuoc(hn, () => { const d = DO_VAT_PHONG.hopNhac; am('cong'); Phong.noiGS(d.noi, d.bc); });
    // danh thiếp sắt dựng trên bàn, chỉ hiện khi truyện đã bắt đầu
    const dt = nhom('<path d="M292 268L297 246L330 248L327 269Z" fill="#5d6269" stroke="#1a1c20" stroke-width="1.4"/><path d="M299 249L328 250.5" stroke="rgba(255,255,255,.5)"/><path d="M302 255H323M301 259.5H319" stroke="#23262b" stroke-width="1.3"/><path d="M292 268l4-15 3 4-2 5 5 1-2 5ZM327 269l1-8-5 3-3 5Z" fill="#a8461c"/>', { class: 'dv tr-dt', id: 'trDanhThiep', 'aria-label': 'Danh thiếp của Bá tước Ferro' });
    svg.insertBefore(dt, kinh);
    bamDuoc(dt, () => dien([{ ai: 'the' }]));
    // đang rỉ thì đồng hồ có lời riêng (chạy trước lời thường của phong.js)
    DH.addEventListener('click', (e) => {
      if (S.b === 'cho' || S.b === 'xong') return;
      e.stopImmediatePropagation();
      if (buoc() === 'dung') { phu(); return; }
      am('cong'); Phong.noiGS(...ARC1.noiCho.dongHo);
    }, true);
  }

  /* ---------- chai Dầu Phủ Sương: kéo lên đồng hồ, hoặc bấm thẳng vào đồng hồ ---------- */
  const chaiEl = document.createElement('div');
  chaiEl.className = 'tr-chai'; chaiEl.hidden = true; chaiEl.setAttribute('role', 'button'); chaiEl.setAttribute('tabindex', '0'); chaiEl.setAttribute('aria-label', 'Chai Dầu Phủ Sương: phủ lên đồng hồ');
  san.appendChild(chaiEl);
  const trenSan = (x, y) => { const p = svg.createSVGPoint(); p.x = x; p.y = y; const q = p.matrixTransform(svg.getScreenCTM()), s = san.getBoundingClientRect(); return { x: q.x - s.left, y: q.y - s.top }; };
  function datChai() { if (chaiEl.hidden) return; const p = trenSan(396, 190); chaiEl.style.left = p.x + 'px'; chaiEl.style.top = p.y + 'px'; }
  function veChai() {
    const hien = Phong.phong === 'gs' && buoc() === 'dung' && !dangPhu;
    if (hien && chaiEl.hidden) chaiEl.innerHTML = `${window.SachThuoc ? window.SachThuoc.chaiSVG(THUOC_CAN) : Phong.chaiHTML(THUOC[THUOC_CAN].mau, THUOC_CAN)}<small>Kéo lên đồng hồ</small>`;
    chaiEl.hidden = !hien; datChai();
  }
  Phong.keo(chaiEl, {
    khongCuon: true,
    batDau: () => { chaiEl.classList.add('tr-cam'); return null; },
    di: (x, y) => { const s = san.getBoundingClientRect(); chaiEl.style.left = (x - s.left) + 'px'; chaiEl.style.top = (y - s.top) + 'px'; DH.classList.toggle('tr-nhan', Phong.trong(DH, x, y)); },
    tha: (x, y) => { chaiEl.classList.remove('tr-cam'); DH.classList.remove('tr-nhan'); if (Phong.trong(DH, x, y)) phu(); else datChai(); }
  });
  chaiEl.addEventListener('click', () => { if (!chaiEl.dataset.vuaKeo) phu(); });
  chaiEl.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); phu(); } });
  window.addEventListener('resize', datChai);

  let dangPhu = false;
  async function phu() {
    const mon = chai(); if (dangPhu || ban || !mon || S.b !== 'xuong') return;
    dangPhu = true; chaiEl.hidden = true; Phong.xoaTui(mon);
    // Lưu ngay: đóng trang giữa chừng thì không mất chai mà đồng hồ vẫn rỉ
    S.b = 'xong'; S.lai = false; if (!co('tinh')) S.bc.push('tinh');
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
    dangPhu = false; capNhat();
    if (window.CheTao) window.CheTao.su('truyen', C.so); // để chip bánh răng vẽ lại
    ketChuong(lanDau);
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
  const oManhMoi = () => C.manhMoi.map((m) => co(m.id)
    ? `<li class="tr-mm"><b>${esc(m.ten)}</b><span>${esc(m.chu)}</span></li>`
    : `<li class="tr-mm tr-an"><b>?</b><span>${m.phu ? 'Manh mối phụ, có thì càng hay' : 'Chưa tìm thấy'}</span></li>`).join('');
  function moSo() {
    const b = buoc();
    if (b === 'cho') {
      const con = ARC1.canPU - P.G.khamPha.size;
      const o = hop(`<h2>Sổ câu hỏi</h2><div class="tr-dau">${hoiSVG(0)}<p>Trang đầu còn trắng. Tìm thêm <b>${con}</b> phản ứng ở phòng lab, chuyện lạ sẽ tới.</p></div>
<div class="hang-nut">${admin() ? '<button class="nut" data-tr-ngay>Admin: bắt đầu ngay</button>' : ''}<button class="tron" data-tr-dong>Đóng</button></div>`);
      const n = o.h.querySelector('[data-tr-ngay]'); if (n) n.onclick = () => { o.dong(); choiLai(); };
      return;
    }
    const v = C.viec[b], n = v ? Math.min(S.goi[b] || 0, v.goiY.length) : 0, gia = v && v.goiY[n] ? ARC1.giaGoiY[n] : 0;
    const viec = v ? `<div class="tr-viec"><small>Việc đang làm</small><b>${esc(v.chu)}</b>${v.goiY.slice(0, n).map((g) => `<p>${esc(g)}</p>`).join('')}
<div class="tr-hang">${gia ? `<button class="nut" data-tr-goi ${P.G.diem < gia ? 'aria-disabled="true"' : ''}>Gợi ý ${n + 1}/${v.goiY.length} · ${gia} Điểm lab</button>` : ''}${Phong.phong !== v.phong ? `<button class="nut" data-tr-di>Tới ${TEN_PHONG[v.phong]}</button>` : ''}</div></div>`
      : '<div class="tr-viec"><small>Mới biết một nửa</small><b>Ông ấy ghét tiếng tích tắc. Còn ai đã lau chiếc hộp nhạc?</b><p>Chuyện còn tiếp ở phần 2.</p></div>';
    const moDau = b === 'gs';
    const o = hop(`<h2>Sổ câu hỏi</h2><small class="tr-arc">Chương ${ARC1.so}: ${esc(ARC1.ten)} · Phần ${C.so}: ${esc(C.ten)}</small>
<div class="tr-dau">${hoiSVG(b === 'xong' ? 1 : 0)}<p class="tr-cau">${moDau ? 'Có tiếng thầy kêu lên...' : esc(C.hoi)}</p></div>
${viec}${moDau ? '' : `<ul class="tr-ds">${oManhMoi()}</ul>`}
<div class="hang-nut">${b === 'xong' || admin() ? '<button class="nut" data-tr-lai>Chơi lại phần 1</button>' : ''}<button class="tron" data-tr-dong>Đóng</button></div>`);
    const g = o.h.querySelector('[data-tr-goi]');
    if (g) g.onclick = () => { if (P.G.diem < gia) { P.toast(`Cần ${gia} Điểm lab, bạn có ${P.G.diem}. Tìm thêm phản ứng để có điểm.`); return; } P.G.diem -= gia; P.luu(); P.capNhatSo(); S.goi[b] = n + 1; luu(); am('giay'); moSo(); };
    const d = o.h.querySelector('[data-tr-di]'); if (d) d.onclick = () => { o.dong(); if (window.Kho) window.Kho.dong(); Phong.diToi(v.phong); };
    const l = o.h.querySelector('[data-tr-lai]'); if (l) l.onclick = () => { o.dong(); choiLai(); };
  }
  function ketChuong(lanDau) {
    am('khamPha');
    const o = hop(`<small class="tr-arc">Chương ${ARC1.so}: ${esc(ARC1.ten)}</small><h2>Hết phần ${C.so}</h2><div class="tr-dau">${hoiSVG(1)}<p class="tr-cau">${esc(C.hoi)}</p></div>
<p>Ông ấy ghét tiếng tích tắc, cái đó bạn biết rồi. Nhưng ai đã lau chiếc hộp nhạc?</p>
${lanDau ? `<p class="tr-thuong"><i class="tr-rang" aria-hidden="true"></i><b>+${C.banhRang}</b> bánh răng đồng cho Tủ Ngẫu Biến</p>` : ''}
<div class="hang-nut"><button class="nut" data-tr-so>Xem Sổ câu hỏi</button><button class="tron" data-tr-dong>Đóng</button></div>`, 'tr-ket');
    o.h.querySelector('[data-tr-so]').onclick = moSo;
  }

  /* ================= DẪN ĐƯỜNG ================= */
  const menu = document.querySelector('.so-tay');
  if (menu) {
    const b = document.createElement('button'); b.className = 'nut'; b.id = 'nCauHoi';
    b.innerHTML = '<i class="ic" data-ic="hoi" aria-hidden="true"></i><span class="chu-muc">Sổ câu hỏi</span>'; b.onclick = moSo; menu.prepend(b);
  }
  // mẩu giấy ghim trong Xưởng: nhắc đang tìm gì, bấm thì mở sổ (lab đã có thẻ việc của gon.js)
  const ghim = document.createElement('button'); ghim.type = 'button'; ghim.className = 'tr-ghim'; ghim.hidden = true; ghim.onclick = moSo;
  $('sanXuong').appendChild(ghim);
  function capNhat() {
    const b = buoc();
    if (!ban && !dangPhu) GOC.dataset.tr = S.b === 'xong' ? 'xong' : S.b === 'cho' ? 'cho' : 'hong';
    GOC.dataset.trBuoc = b;
    const v = C.viec[b];
    document.querySelectorAll('.cua-phong').forEach((t) => t.classList.toggle('tr-day-ne', !!v && t.dataset.phong === v.phong && Phong.phong !== v.phong));
    ghim.hidden = !(b === 'xuong' || b === 'dung');
    if (v) ghim.innerHTML = `<small>Câu hỏi ${C.so}</small><b>${esc(v.chu)}</b>`;
    veChai();
    if (window.Gon) window.Gon.veViec();
  }
  function nhat(id) { // nhặt một manh mối
    if (co(id)) return; S.bc.push(id); luu();
    const m = C.manhMoi.find((x) => x.id === id);
    const d = document.createElement('div'); d.className = 'tr-nhat'; d.setAttribute('role', 'status');
    d.innerHTML = `${hoiSVG(0)}<div><small>Manh mối mới</small><b>${esc(m.ten)}</b><span>${esc(m.chu)}</span></div>`;
    document.body.appendChild(d); am('giay'); setTimeout(() => d.remove(), 5200);
  }
  async function sangXuong() { // đủ bằng chứng
    if (S.b !== 'lab' || !duBC()) return;
    await dien(C.duBangChung); S.b = 'xuong'; luu(); capNhat();
    if (chai()) capNhat();
  }
  async function batDau() {
    if (S.b !== 'cho' || !du() || ban) return;
    await dien(C.moDau);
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
    const n = ARC1.noiCho[b]; if (!n) return false;
    setTimeout(() => { if (Phong.phong === 'gs' && !ban) Phong.noiGS(...n, { cho: true }); }, 350);
    return true;
  }
  function vao(p) {
    capNhat();
    if (p === 'lab' && S.b === 'lab' && !S.da.lab) setTimeout(() => choRanh('lab', () => { S.da.lab = 1; luu(); dien(C.lab); }, { phong: 'lab' }), 700);
  }
  function su(k, v) {
    if (k === 'pu') {
      const m = C.manhMoi.find((x) => x.pu && x.id === v);
      if (m && S.b !== 'cho' && !co(v)) choRanh('nhat-' + v, () => { nhat(v); capNhat(); if (S.b === 'lab' && duBC()) setTimeout(() => choRanh('du', sangXuong), 900); });
      if (S.b === 'cho' && !S.bao) setTimeout(() => { if (du() && !S.bao) choRanh('bao', () => { S.bao = true; luu(); P.toast(ARC1.goiVao, 6000); capNhat(); }); }, 50);
    } else if (k === 'che' && v === THUOC_CAN) {
      setTimeout(() => { capNhat(); if (S.b === 'xuong' && !S.da.che) choRanh('che', async () => { S.da.che = 1; luu(); await dien(C.cheXong); if (window.Kho) window.Kho.dong(); }, { kho: true }); }, 60);
    } else if (k === 'duaVinh' || k === 'duaLiko') setTimeout(capNhat, 60);
  }
  // Thẻ "Việc đang làm" ở phòng lab (gon.js hỏi). null = để gon.js tự chọn việc.
  function viecLab() {
    if (S.b !== 'lab' || duBC()) return null;
    const con = C.manhMoi.filter((m) => m.pu && !m.phu && !co(m.id)), m = con[0];
    const tong = C.manhMoi.filter((x) => x.pu && !x.phu).length;
    return { ten: 'Sắt rỉ vì nước hay vì không khí?', so: `Câu hỏi ${C.so} · ${tong - con.length}/${tong}`, pu: PHAN_UNG.find((p) => p.id === m.id),
      cach: m.id === 'dinh-ri' ? 'Một cái đinh để trần, thả vào nước.' : 'Cái đinh thứ hai mặc áo dầu, rồi mới gặp nước.' };
  }
  function choiLai() {
    const xong = S.xong; S = moi(); S.xong = xong; S.lai = true; S.bao = true; luu(); capNhat();
    if (Phong.phong === 'gs') choRanh('mo', batDau, { phong: 'gs' }); else Phong.diToi('gs');
  }
  function xoa() { S = moi(); luu(); capNhat(); }

  dungDoVat();
  if (S.b === 'cho' && du() && !S.bao) setTimeout(() => su('pu', ''), 1500); // người đã chơi từ trước: báo một lần
  // mở lại trang giữa chừng: nối tiếp bước còn dở
  if (S.b === 'lab') { if (duBC()) choRanh('du', sangXuong); else if (Phong.phong === 'lab') vao('lab'); }
  setTimeout(capNhat, 0);
  return { vao, vaoGS, su, viecLab, soChuong: () => S.xong.length, moSo, choiLai, xoa, dien, buoc, capNhat, get S() { return S; } };
})();
