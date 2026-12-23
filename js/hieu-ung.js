/* PHÒNG HÓA BÙM! — HIỆU ỨNG THUỐC BẬC CAO (gói 7, phần hiệu ứng; nạp sau sach-thuoc.js)
   window.HieuUng = { chay(id, {xemLai}) -> Promise, coHieuUng(id), giamChop }
   Bậc 5 (Sử thi): khung chung, hào quang màu thuốc + hạt bay lên + tiếng chuông (~1,6 s).
   Bậc 6 (Huyền thoại): riêng từng thuốc, tia sáng xoay, tên khắc vàng hiện dần (~2,6 s).
   Bậc 7 (Thần thoại): riêng từng thuốc, phòng tối đi, vòng phù văn quay, chai bay lên giữa màn (~3,6 s).
   Bậc 8 (Vô cực): cảnh ngắn riêng ~5,8 s, thầy Vinh và Liko phản ứng.
   Luôn: nút "Giảm chớp" (lưu phb:giam-chop; mặc định bật nếu máy đặt giảm chuyển động), bấm bất kỳ đâu để bỏ qua,
   chỉ chạy đầy đủ lần đầu (phb:hu-da-xem), lần sau bản ngắn; trong Sách Thuốc có nút "Xem lại hiệu ứng".
   Chỉ vẽ bằng canvas 2D + SVG chai có sẵn, không thư viện, không ảnh. Mọi thuốc ở đây là hư cấu. */
window.HieuUng = (() => {
  const docLS = (k, md) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? md : v; } catch (e) { return md; } };
  const ghiLS = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* bỏ qua */ } };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const am = (k, ...a) => { try { if (typeof AmThanh !== 'undefined' && AmThanh[k]) AmThanh[k](...a); } catch (e) { /* không có tiếng */ } };
  const TAU = Math.PI * 2, sin = Math.sin, cos = Math.cos;
  const giamMay = matchMedia('(prefers-reduced-motion: reduce)');
  let giam = docLS('phb:giam-chop', null); if (giam === null) giam = giamMay.matches;
  const DA = new Set(docLS('phb:hu-da-xem', []));
  const THOI = { 5: 1.6, 6: 2.6, 7: 3.6, 8: 5.8 };

  /* ---------- cấu hình riêng (bậc 6–8); bậc 5 dùng khung chung ---------- */
  const RIENG = {
    bangHoa: { hat: ['tuyet', 'than'], mau2: '#7fd3ff', mau3: '#ff8a3a' },
    thienThan: { hat: ['long', 'sao'], mau2: '#fff6c8', vongSang: true },
    hocGia: { hat: ['co', 'sao'], mau2: '#f0d08a' },
    sieuSao: { hat: ['sao', 'giay'], mau2: '#fff1a8', den: true },
    rongBay: { hat: ['than', 'than', 'sao'], mau2: '#ff5a2a', lua: true },
    phuongHoang: { hat: ['than', 'long'], mau2: '#ffb030', canh: true },
    thienHa: { nen: 'thienHa', hat: ['sao'], mau2: '#b48cff' },
    quayNguoc: { nen: 'dongHo', hat: ['chấm'], mau2: '#f0d08a' },
    vuaPhaLuoi: { hat: ['bong', 'giay', 'giay'], mau2: '#ffd54a', den: true },
    cucQuang: { nen: 'cucQuang', hat: ['sao'], mau2: '#53efa0' },
    voCuc: { nen: 'voCuc', hat: ['sao', 'chấm'], gs: 'tuHao', lk: 'ngacNhien', lkNoi: 'Thầy ơi... thầy vừa biến thành TẤT CẢ mọi thứ cùng lúc!', bh: true },
    huyenThoai: { nen: 'sanCo', hat: ['sao', 'giay', 'bong'], gs: 'cuoiLon', lk: 'cuoiLon', lkNoi: 'Messi và Ronaldo chung một đội! Thầy trò mình vô địch rồi!', bh: true },
    bomSaHoang: { nen: 'bom', hat: ['than'], gs: 'soHai', lk: 'soHai', lkNoi: 'Thầy ơi, cái lọ nó... nó kêu tích tắc! Mang ra Trạm đi thầy!' }
  };
  const coHieuUng = (id) => !!(THUOC[id] && (THUOC[id].hiem || 1) >= 5);

  /* ---------- tiện ích vẽ ---------- */
  function hash(s) { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
  function ngauNhien(seed) { let a = seed || 1; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function hex(m, a) { const c = parseInt(String(m).slice(1, 7), 16); return `rgba(${(c >> 16) & 255},${(c >> 8) & 255},${c & 255},${a})`; }
  function sao4(c, x, y, r) { c.beginPath(); c.moveTo(x, y - r); c.quadraticCurveTo(x, y, x + r, y); c.quadraticCurveTo(x, y, x, y + r); c.quadraticCurveTo(x, y, x - r, y); c.quadraticCurveTo(x, y, x, y - r); c.fill(); }
  // phù văn tự vẽ (không dùng phông ký hiệu để khỏi ra ô vuông)
  function taoPhuVan(id, n) { const r = ngauNhien(hash(id)); return Array.from({ length: n }, () => Array.from({ length: 2 + Math.floor(r() * 3) }, () => [r() * 2 - 1, r() * 2 - 1, r() * 2 - 1, r() * 2 - 1])); }

  /* ---------- hạt ---------- */
  function sinhHat(kieu, W, H, cx, cy, m, m2, m3, r) {
    const h = { kieu, t: 0, song: 1.2 + r() * 1.6, x: cx + (r() - 0.5) * W * 0.5, y: cy + H * 0.25 + r() * H * 0.2, vx: (r() - 0.5) * 30, vy: -60 - r() * 90, s: 2 + r() * 4, g: r() * TAU, vg: (r() - 0.5) * 6, mau: r() < 0.5 ? m : m2 };
    if (kieu === 'tuyet') { h.mau = m2; h.y = -10; h.x = r() * W; h.vy = 40 + r() * 50; h.s = 4 + r() * 5; }
    if (kieu === 'than') { h.mau = m3 || (r() < 0.6 ? '#ffb347' : '#ff5a2a'); h.x = cx + (r() - 0.5) * W * 0.35; h.y = cy + H * 0.3; h.vy = -90 - r() * 120; }
    if (kieu === 'long') { h.mau = r() < 0.7 ? '#fffaf0' : m2; h.y = -20; h.x = r() * W; h.vy = 30 + r() * 30; h.s = 9 + r() * 7; h.vx = 20 * (r() - 0.5); }
    if (kieu === 'giay') { h.mau = ['#ff4a6a', '#ffd54a', '#4ab0ff', '#53ef8a', '#ffffff'][Math.floor(r() * 5)]; h.y = -10; h.x = r() * W; h.vy = 70 + r() * 80; h.s = 4 + r() * 4; }
    if (kieu === 'bong') { h.x = r() < 0.5 ? -20 : W + 20; h.y = cy + (r() - 0.5) * H * 0.5; h.vx = (h.x < 0 ? 1 : -1) * (160 + r() * 120); h.vy = -40 - r() * 60; h.s = 9 + r() * 5; h.song = 2.4; }
    if (kieu === 'co') { h.ky = '♞♜♝♛♚♟'[Math.floor(r() * 6)]; h.s = 16 + r() * 12; h.mau = r() < 0.5 ? '#f0d08a' : '#fff8e0'; }
    if (kieu === 'chấm') { h.x = cx + cos(h.g) * 40; h.y = cy + sin(h.g) * 40; h.vx = cos(h.g) * (60 + r() * 120); h.vy = sin(h.g) * (60 + r() * 120); }
    return h;
  }
  function veHat(c, h, aMax) {
    const a = Math.min(aMax, Math.sin(Math.PI * Math.min(1, h.t / h.song)));
    if (a <= 0) return;
    c.globalAlpha = a; c.fillStyle = h.mau; c.strokeStyle = h.mau;
    switch (h.kieu) {
      case 'sao': sao4(c, h.x, h.y, h.s * 1.6); break;
      case 'tuyet': c.lineWidth = 1.4; c.save(); c.translate(h.x, h.y); c.rotate(h.g); for (let i = 0; i < 3; i++) { c.rotate(TAU / 6); c.beginPath(); c.moveTo(-h.s, 0); c.lineTo(h.s, 0); c.stroke(); } c.restore(); break;
      case 'long': c.save(); c.translate(h.x, h.y); c.rotate(sin(h.t * 2 + h.g) * 0.8); c.beginPath(); c.ellipse(0, 0, h.s * 0.35, h.s, 0, 0, TAU); c.fill(); c.strokeStyle = 'rgba(0,0,0,.25)'; c.lineWidth = 1; c.beginPath(); c.moveTo(0, -h.s); c.lineTo(0, h.s); c.stroke(); c.restore(); break;
      case 'giay': c.save(); c.translate(h.x, h.y); c.rotate(h.g); c.scale(1, Math.abs(sin(h.t * 6 + h.g))); c.fillRect(-h.s, -h.s * 0.5, h.s * 2, h.s); c.restore(); break;
      case 'bong': c.save(); c.translate(h.x, h.y); c.rotate(h.g); c.fillStyle = '#fff'; c.beginPath(); c.arc(0, 0, h.s, 0, TAU); c.fill(); c.fillStyle = '#1a1a1a'; c.beginPath(); for (let i = 0; i < 5; i++) { const g = i * TAU / 5 - Math.PI / 2; c.lineTo(cos(g) * h.s * 0.42, sin(g) * h.s * 0.42); } c.fill(); c.strokeStyle = '#1a1a1a'; c.lineWidth = 1.2; c.beginPath(); c.arc(0, 0, h.s, 0, TAU); c.stroke(); c.restore(); break;
      case 'co': c.font = `${h.s}px "Segoe UI Symbol","DejaVu Sans",serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 4; c.fillText(h.ky, h.x, h.y); c.shadowBlur = 0; break;
      case 'than': { const g = c.createRadialGradient(h.x, h.y, 0, h.x, h.y, h.s * 2); g.addColorStop(0, '#fff6d0'); g.addColorStop(0.35, h.mau); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.beginPath(); c.arc(h.x, h.y, h.s * 2, 0, TAU); c.fill(); break; }
      default: { const g = c.createRadialGradient(h.x, h.y, 0, h.x, h.y, h.s * 2.2); g.addColorStop(0, '#fffbe8'); g.addColorStop(0.4, h.mau); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.beginPath(); c.arc(h.x, h.y, h.s * 2.2, 0, TAU); c.fill(); }
    }
    c.globalAlpha = 1;
  }

  /* ---------- nền riêng ---------- */
  function veNen(c, kieu, W, H, cx, cy, t, m, m2, r0) {
    if (kieu === 'thienHa') {
      for (let i = 0; i < 420; i++) { const k = i / 420, nhanh = i % 3, g = k * 9 + nhanh * TAU / 3 + t * 0.5, rr = 14 + k * Math.min(W, H) * 0.46;
        c.globalAlpha = (1 - k) * 0.85; c.fillStyle = i % 4 ? '#fff' : (i % 2 ? m : m2); c.fillRect(cx + cos(g) * rr + sin(i * 7.1) * 8, cy + sin(g) * rr * 0.45 + cos(i * 3.3) * 6, 2, 2); }
      c.globalAlpha = 1;
    } else if (kieu === 'dongHo') {
      const R = Math.min(W, H) * 0.36; c.strokeStyle = hex('#f0d08a', 0.7); c.lineWidth = 3; c.beginPath(); c.arc(cx, cy, R, 0, TAU); c.stroke();
      for (let i = 0; i < 12; i++) { const g = i * TAU / 12; c.lineWidth = i % 3 ? 2 : 4; c.beginPath(); c.moveTo(cx + cos(g) * R * 0.88, cy + sin(g) * R * 0.88); c.lineTo(cx + cos(g) * R, cy + sin(g) * R); c.stroke(); }
      const quay = -t * t * 3.2; // quay ngược, nhanh dần
      c.lineCap = 'round'; c.strokeStyle = '#f0d08a'; c.lineWidth = 6; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + cos(quay / 12 - Math.PI / 2) * R * 0.5, cy + sin(quay / 12 - Math.PI / 2) * R * 0.5); c.stroke();
      c.lineWidth = 3; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + cos(quay - Math.PI / 2) * R * 0.82, cy + sin(quay - Math.PI / 2) * R * 0.82); c.stroke(); c.lineCap = 'butt';
    } else if (kieu === 'cucQuang') {
      for (let d = 0; d < 4; d++) { const g = c.createLinearGradient(0, H * 0.05, 0, H * 0.6); const mm = [m2, m, '#b48cff', '#53c8ef'][d]; g.addColorStop(0, hex(mm, 0)); g.addColorStop(0.5, hex(mm, 0.42)); g.addColorStop(1, hex(mm, 0)); c.fillStyle = g; c.beginPath();
        for (let x = 0; x <= W; x += 16) c.lineTo(x, H * (0.18 + d * 0.06) + sin(x * 0.006 + t * (0.8 + d * 0.3) + d) * H * 0.07); for (let x = W; x >= 0; x -= 16) c.lineTo(x, H * (0.5 + d * 0.04) + sin(x * 0.008 + t + d * 2) * H * 0.05); c.fill(); }
    } else if (kieu === 'voCuc') {
      const A = Math.min(W * 0.36, H * 0.5);
      for (let i = 0; i < 160; i++) { const s = (i / 160) * TAU + t * 1.4, d = 1 + sin(s) ** 2, x = cx + A * cos(s) / d, y = cy + A * sin(s) * cos(s) / d;
        c.fillStyle = `hsl(${(i * 2.25 + t * 120) % 360} 90% 65%)`; c.globalAlpha = 0.85; c.beginPath(); c.arc(x, y, 3.2, 0, TAU); c.fill(); }
      c.globalAlpha = 1;
    } else if (kieu === 'sanCo') {
      c.fillStyle = 'rgba(30,110,50,.35)'; c.fillRect(0, H * 0.72, W, H * 0.28);
      c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 2; c.beginPath(); c.ellipse(cx, H * 0.86, W * 0.18, H * 0.06, 0, 0, TAU); c.stroke(); c.beginPath(); c.moveTo(cx, H * 0.72); c.lineTo(cx, H); c.stroke();
    } else if (kieu === 'bom') {
      const g = c.createRadialGradient(cx, cy, 10, cx, cy, Math.max(W, H) * 0.7); g.addColorStop(0, hex('#ff3a1a', 0.35 + (giam ? 0 : 0.15 * sin(t * 9)))); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    }
  }

  /* ---------- chạy một hiệu ứng ---------- */
  let dang = null;
  function chay(id, o = {}) {
    const t0 = THUOC[id]; if (!t0 || !coHieuUng(id)) return Promise.resolve();
    if (dang) dang.ket();
    const bac = Math.min(8, t0.hiem || 5), cf = RIENG[id] || {};
    const ngan = DA.has(id) && !o.xemLai;
    const D = ngan ? 1.1 : THOI[bac];
    const m = t0.mau, m2 = cf.mau2 || '#fff4c8', m3 = cf.mau3;
    const lop = document.createElement('div'); lop.className = `hu-lop b${bac}${ngan ? ' ngan' : ''}`; lop.style.setProperty('--m', m); lop.style.setProperty('--h', DO_HIEM[bac].mau);
    lop.setAttribute('role', 'dialog'); lop.setAttribute('aria-modal', 'true'); lop.setAttribute('aria-label', `${t0.ten}: hiệu ứng bậc ${DO_HIEM[bac].ten}. Bấm để bỏ qua.`);
    const coNV = bac >= 8 && !ngan && (typeof GiaoSu !== 'undefined');
    lop.innerHTML = `<canvas class="hu-ve" aria-hidden="true"></canvas>
<div class="hu-giua"><div class="hu-chai">${window.SachThuoc ? window.SachThuoc.chaiSVG(id) : ''}</div><b class="hu-ten" data-chu="${esc(t0.ten)}">${esc(t0.ten)}</b><small class="hu-bac">${DO_HIEM[bac].ten.toUpperCase()}</small></div>
${coNV ? `<div class="hu-nv"><div class="hu-ng hu-gs"><div class="hu-khung"></div><p class="hu-loi">${esc((t0.noi || [''])[0])}</p></div><div class="hu-ng hu-lk"><div class="hu-khung"></div><p class="hu-loi">${esc(cf.lkNoi || '')}</p></div></div>` : ''}
<div class="hu-nut"><button type="button" class="hu-giam" aria-pressed="${giam}">Giảm chớp: ${giam ? 'bật' : 'tắt'}</button><button type="button" class="hu-bo">Bỏ qua ›</button></div>`;
    document.body.appendChild(lop);
    const cv = lop.querySelector('canvas'), c = cv.getContext('2d');
    const giua = lop.querySelector('.hu-giua');
    let W = 0, H = 0, dpr = 1;
    const coGian = () => { dpr = Math.min(2, window.devicePixelRatio || 1); W = lop.clientWidth; H = lop.clientHeight; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); };
    coGian(); window.addEventListener('resize', coGian);
    if (coNV) {
      try {
        const gs = GiaoSu.tao(lop.querySelector('.hu-gs .hu-khung'), {}); gs.bieuCam(cf.gs || 'ngacNhien');
        const lkKhung = lop.querySelector('.hu-lk .hu-khung');
        if (typeof Liko !== 'undefined') { const lk = Liko.tao(lkKhung, {}); lk.bieuCam(cf.lk || 'ngacNhien'); } else lkKhung.parentElement.remove();
        if (cf.bh && t0.bh) { [].concat(t0.bh).slice(0, 3).forEach((b) => { try { gs.bienHinh(b, 6); } catch (e) { /* bỏ qua */ } }); }
      } catch (e) { lop.querySelector('.hu-nv')?.remove(); }
    }
    const r = ngauNhien(hash(id) ^ 99), phuVan = taoPhuVan(id, 18), phuVan2 = taoPhuVan(id + 'b', 12);
    const hat = []; let tiep = 0, truoc = performance.now(), batDau = truoc, xong = false, raf = 0, giaiXong;
    const loaiHat = cf.hat || ['chấm', 'sao'];
    // âm thanh theo bậc
    if (bac === 5) am('chuong'); else if (bac === 6) { am('khamPha'); setTimeout(() => am('chuong'), 600); } else if (bac === 7) { am('dinh'); setTimeout(() => am('khamPha'), 900); } else { am('vu'); setTimeout(() => am('khamPha'), 1200); setTimeout(() => am('chuong'), 2400); }
    function ket() {
      if (xong) return; xong = true; cancelAnimationFrame(raf); window.removeEventListener('resize', coGian);
      lop.classList.add('tat'); setTimeout(() => lop.remove(), giam ? 0 : 260);
      DA.add(id); ghiLS('phb:hu-da-xem', [...DA]); dang = null; if (giaiXong) giaiXong();
    }
    lop.addEventListener('click', (e) => {
      const g = e.target.closest('.hu-giam');
      if (g) { giam = !giam; ghiLS('phb:giam-chop', giam); g.setAttribute('aria-pressed', String(giam)); g.textContent = `Giảm chớp: ${giam ? 'bật' : 'tắt'}`; lop.classList.toggle('giam', giam); return; }
      ket();
    });
    lop.addEventListener('keydown', (e) => { if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') { e.preventDefault(); ket(); } });
    lop.classList.toggle('giam', giam);
    lop.querySelector('.hu-bo').focus({ preventScroll: true });

    function khung(now) {
      if (xong) return;
      const dt = Math.max(0, Math.min(0.05, (now - truoc) / 1000)); truoc = now;
      const t = Math.max(0, (now - batDau) / 1000), p = t / D; // khung đầu của rAF có thể sớm hơn batDau
      if (t >= D) { ket(); return; }
      c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, W, H);
      const cx = W / 2, cy0 = H * (bac >= 8 && coNV ? 0.34 : 0.42);
      // chai: bậc 7–8 bay lên từ dưới
      const len = bac >= 7 && !ngan ? Math.min(1, Math.max(0, (t - (bac === 8 ? 0.7 : 0.2)) / 1.1)) : 1;
      const deo = 1 - (1 - len) ** 3, cy = cy0 + (1 - deo) * H * 0.55;
      giua.style.transform = `translate(-50%, calc(-50% + ${((1 - deo) * H * 0.55).toFixed(1)}px))`;
      giua.style.opacity = String(Math.min(1, len * 1.5));
      // nền tối
      const toi = bac === 5 ? 0.55 : bac === 6 ? 0.72 : Math.min(0.93, 0.35 + t * 0.9);
      c.fillStyle = `rgba(6,3,1,${toi})`; c.fillRect(0, 0, W, H);
      if (cf.nen && !ngan) veNen(c, cf.nen, W, H, cx, cy0, t, m, m2, r);
      // đèn sân vận động
      if (cf.den && !ngan) { for (let i = 0; i < 4; i++) { const x0 = W * (0.1 + i * 0.27), g = sin(t * 1.3 + i) * 0.25; c.fillStyle = hex(m2, giam ? 0.08 : 0.14); c.beginPath(); c.moveTo(x0, 0); c.lineTo(cx + (g - 0.12) * W * 0.4, cy0 + H * 0.2); c.lineTo(cx + (g + 0.12) * W * 0.4, cy0 + H * 0.2); c.fill(); } }
      // tia sáng xoay (bậc 6; bậc 7–8 dùng phòng tối + phù văn + nền riêng)
      if (bac === 6 && !ngan) { const n = 18, a0 = t * (giam ? 0.25 : 0.6); c.save(); c.translate(cx, cy); for (let i = 0; i < n; i++) { const g = a0 + i * TAU / n, gr = c.createLinearGradient(0, 0, cos(g) * W, sin(g) * W); gr.addColorStop(0, hex(m2, giam ? 0.22 : 0.4)); gr.addColorStop(0.6, hex(m, 0)); c.fillStyle = gr; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, Math.max(W, H), g - 0.06, g + 0.06); c.fill(); } c.restore(); }
      // vòng phù văn (bậc ≥ 7)
      if (bac >= 7 && !ngan) {
        const hien = Math.min(1, t / 0.8), R1 = Math.min(W, H) * 0.3, R2 = R1 * 0.74;
        c.save(); c.translate(cx, cy0); c.strokeStyle = hex(m2, 0.75 * hien); c.lineWidth = 2;
        for (const [R, pv, quay] of [[R1, phuVan, t * 0.5], [R2, phuVan2, -t * 0.8]]) {
          c.beginPath(); c.arc(0, 0, R + 12, 0, TAU); c.stroke(); c.beginPath(); c.arc(0, 0, R - 12, 0, TAU); c.stroke();
          pv.forEach((nets, i) => { const g = quay + i * TAU / pv.length; c.save(); c.translate(cos(g) * R, sin(g) * R); c.rotate(g + Math.PI / 2); c.beginPath(); nets.forEach(([a, b, d, e]) => { c.moveTo(a * 7, b * 7); c.lineTo(d * 7, e * 7); }); c.stroke(); c.restore(); });
        }
        c.restore();
      }
      // hào quang
      const nhip = giam ? 1 : 1 + 0.08 * sin(t * 6), R0 = Math.min(W, H) * (bac >= 7 ? 0.26 : 0.2) * nhip * Math.min(1, t * 3) + 1;
      const ha = c.createRadialGradient(cx, cy, 0, cx, cy, R0 * 1.8); ha.addColorStop(0, hex(m2, 0.75)); ha.addColorStop(0.35, hex(m, 0.5)); ha.addColorStop(1, hex(m, 0)); c.fillStyle = ha; c.beginPath(); c.arc(cx, cy, R0 * 1.8, 0, TAU); c.fill();
      if (cf.vongSang) { c.strokeStyle = hex('#fff6c8', 0.8); c.lineWidth = 4; c.beginPath(); c.ellipse(cx, cy - 78, 34, 9, 0, 0, TAU); c.stroke(); }
      if (cf.canh && !ngan) { c.fillStyle = hex(m2, 0.35); for (const s of [-1, 1]) { c.beginPath(); c.moveTo(cx, cy); for (let i = 0; i <= 10; i++) { const k = i / 10; c.lineTo(cx + s * k * W * 0.32, cy - sin(k * Math.PI) * H * 0.22 - k * H * 0.05 + sin(t * 4) * 6 * k); } c.lineTo(cx + s * W * 0.2, cy + 10); c.fill(); } }
      // chớp sáng lúc chai tới giữa (không có khi Giảm chớp)
      if (!giam && bac >= 6 && !ngan) { const tc = bac === 6 ? 0.15 : bac === 7 ? 1.3 : 1.8, f = 1 - Math.abs(t - tc) / 0.25; if (f > 0) { c.fillStyle = `rgba(255,250,230,${0.35 * f})`; c.fillRect(0, 0, W, H); } }
      // hạt
      tiep += dt * (ngan ? 18 : bac === 5 ? 40 : 60) * (giam ? 0.6 : 1);
      while (tiep >= 1 && p < 0.85) { tiep -= 1; hat.push(sinhHat(loaiHat[Math.floor(r() * loaiHat.length)], W, H, cx, cy, m, m2, m3, r)); }
      for (let i = hat.length - 1; i >= 0; i--) { const h = hat[i]; h.t += dt; h.x += h.vx * dt; h.y += h.vy * dt; h.g += h.vg * dt; if (h.kieu === 'bong') h.vy += 120 * dt; if (h.t > h.song) hat.splice(i, 1); else veHat(c, h, giam ? 0.6 : 1); }
      // chữ tên hiện dần (bậc ≥ 6 khắc vàng), nhân vật bậc 8
      lop.style.setProperty('--chu', String(Math.min(1, Math.max(0, (t - (bac >= 7 ? 1.3 : 0.3)) / 1.0))));
      if (coNV && t > 2.2) lop.classList.add('nv-hien');
      if (p > 0.88) lop.style.setProperty('--mo', String(1 - (p - 0.88) / 0.12));
      raf = requestAnimationFrame(khung);
    }
    raf = requestAnimationFrame(khung);
    dang = { ket };
    return new Promise((ok) => { giaiXong = ok; });
  }

  return { chay, coHieuUng, get giamChop() { return giam; }, RIENG };
})();
