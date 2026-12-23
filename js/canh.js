/* PHÒNG HÓA BÙM! — CẢNH và HIỆU ỨNG (Canvas 2D)
   Toạ độ ảo: chiều cao cố định khoảng 540 đơn vị, chiều rộng theo khung. */
const Canh = (() => {
  let cv, c, dpr = 1, s = 1, VW = 620, VH = 540, cw = 0, ch = 0;
  let vet, vc; // lớp vết bẩn lâu dài (bồ hóng, axit, lỗ thủng)
  const P = []; // hạt
  const CHU = []; // chữ tượng thanh
  const LICH = []; // việc hẹn giờ theo thời gian hiệu ứng
  const PHAT = []; // bộ phát liên tục {het, fn}
  let tg = 0; // thời gian hiệu ứng (giây)
  let heSo = 1; // độ mạnh theo số gram trong cốc (0,5..2)
  const HOP = []; // vùng bấm được trên tường {id, x, y, w, h}
  const DV = { lacBien: 0, quayDH: 0, nhayLo: {}, chim: -1, sangO: -1, sangOT: 0, rungTuHut: 0 };
  let tocDo = 1;
  // Xung truyền đến từng vật theo khoảng cách. Đồng hồ dùng cùng thời gian với hiệu ứng.
  let vetMau = null;
  const giamDong = window.matchMedia('(prefers-reduced-motion: reduce)');
  let vaCham = -10, nguonX = 0, lucXung = 0, nhietLua = 0, matNuoc = -10;
  function xungTai(x) {
    const dx = x - nguonX, t = tg - vaCham - Math.abs(dx) / 1440;
    if (giamDong.matches || t <= 0 || t >= 1.6) return 0;
    return (dx < 0 ? -1 : 1) * lucXung * Math.exp(-t * 3.25) * Math.sin(t * 21) / (1 + Math.abs(dx) / 900);
  }
  let rung = 0, chop = 0, mauChop = '#fff', toi = 0, toiDich = 0, nong = 0;
  /* bảng màu phòng lab: 'atlas' = bản khắc tô màu nước (đợt 5), 'cu' = hoạt hình đợt 1-4 */
  const BANG = {
    cu: { tuong1: '#5fd6ff', tuong2: '#bff3ff', gach: 'rgba(255,255,255,0.45)', chanTuong: '#ff4f8b', vien: '#2a1c12', khung: '#fff', bo: 10, troi1: '#3fa9ff', troi2: '#a7e3ff', matTroi: '#ffe066', may: 'rgba(255,255,255,0.95)', thanhCua: '#fff', mauO: ['#ff4f8b', '#ffd23f', '#8be33d', '#2ec4f1', '#7b5cff', '#ff8a1f'], dongHo: '#7b5cff', ke: '#ff8a1f', lo: ['#ff4f8b', '#8be33d', '#ffd23f', '#7b5cff', '#2ec4f1'], bien: '#ffd23f', tuHut: '#e6e9ff', tuHutNhan: '#7b5cff', banTren: '#ffb020', banVien: '#ffd23f', ban1: '#7b5cff', ban2: '#5a3de0', banSang: 'rgba(255,255,255,0.25)', giaBaChan: '#3a2f5c', khac: false, den1: '#3a2f5c', den2: '#ff4f8b', vienBinh: '#2a1c12', vachBinh: 'rgba(42,28,18,0.5)' },
    giaKim: { giaKim: true, khac: false, vien: '#2a1c12', khung: '#e2cfa3', bo: 4, mauO: ['#b5523b', '#c99a45', '#6f9a7a', '#4f7fa0', '#7a64a8', '#a8743e'], lo: ['#3ddc84', '#ff5a6e', '#4ab0ff', '#c06bff', '#ffb43a'], tuHutNhan: '#c8834a', giaBaChan: '#b08a52', den1: '#a8793a', den2: '#5a3a20', vienBinh: 'rgba(245,232,205,0.85)', vachBinh: 'rgba(245,232,205,0.55)', tuong1: '#5c4a3c', tuong2: '#3a2e26', gach: 'rgba(0,0,0,0)', chanTuong: '#4a3a2e', troi1: '#1c2150', troi2: '#e8a25e', matTroi: '#f6e7b8', may: 'rgba(120,96,140,0.45)', thanhCua: '#2a1c12', dongHo: '#b8873a', ke: '#6b4426', bien: '#e0a83a', tuHut: '#b87333', banTren: '#8a5e38', banVien: '#a8793a', ban1: '#3c2614', ban2: '#1e130a', banSang: 'rgba(0,0,0,0)' },
    atlas: { tuong1: '#efe2c4', tuong2: '#e2cda0', gach: 'rgba(58,38,20,0.13)', chanTuong: '#8e2a1c', vien: '#3a2614', khung: '#f8eedb', bo: 3, troi1: '#86b3c6', troi2: '#e3e6cf', matTroi: '#e9c46a', may: 'rgba(250,243,226,0.95)', thanhCua: '#5a3a20', nui1: '#c9b48a', nui2: '#a9b79a', nuoc: '#7fa6b5', mauO: ['#c8553d', '#d9a441', '#7a9a58', '#4f8aa8', '#6d5a9a', '#c27a3a'], dongHo: '#8a5a2b', ke: '#7a4a24', lo: ['#c8553d', '#7a9a58', '#d9a441', '#6d5a9a', '#4f8aa8'], bien: '#d9a441', tuHut: '#e8dcc0', tuHutNhan: '#6d5a9a', banTren: '#9a6a3a', banVien: '#c49a62', ban1: '#6b4a2e', ban2: '#4e3320', banSang: 'rgba(248,238,219,0.16)', giaBaChan: '#3a2614', khac: true, den1: '#3a2614', den2: '#8e2a1c', vienBinh: '#3a2614', vachBinh: 'rgba(58,38,20,0.5)' }
  };
  let B = BANG.giaKim; let dtKhung = 1 / 60;
  let giotMan = []; // giọt bắn lên màn hình
  const st = {
    lua: false, binh: 'coc', binhVo: false, mau: 'rgba(191,233,255,0.0)', muc: 0, mauDich: null,
    sang: 0, mauSang: '#4fd8ff', // phát sáng dung dịch
    hoiNong: 0,
    chan: 0, // chăn chống cháy đang phủ (giây còn lại)
    lau: 0, quat: 0, vongMat: 0, mua: 0,
    cot: null, // cột than {h, max}
    ran: null, // rắn đen
    botDong: 0, // đống bọt trên bàn 0..1
    suCo: null, // {loai, cuong, mau}
    khiMu: 0, mauKhi: '#c7e04a',
    canhCua: 0, // cửa sổ nứt
    dangRoi: [] // chất đang rơi vào cốc
  };
  const sprites = {};

  /* ---------- khởi tạo, kích thước ---------- */
  function khoiTao(canvas) {
    cv = canvas; c = cv.getContext('2d');
    vet = document.createElement('canvas'); vc = vet.getContext('2d');
    doiCo();
    window.addEventListener('resize', doiCo);
    requestAnimationFrame(vong);
  }
  function doiCo() {
    const r = cv.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    cw = Math.max(200, r.width); ch = Math.max(200, r.height);
    cv.width = Math.round(cw * dpr); cv.height = Math.round(ch * dpr);
    s = Math.min(cw / 560, ch / 520);
    VW = cw / s; VH = ch / s;
    vet.width = Math.round(VW * 2); vet.height = Math.round(VH * 2); nenGK = null; banGK = null;
    vc.setTransform(2, 0, 0, 2, 0, 0);
  }
  const benY = () => VH * 0.74;
  const giaY = () => benY() - 58; // mặt giá ba chân, đáy cốc
  const cx = () => VW * 0.5;
  function kichBinh() {
    if (st.binh === 'ong') return { w: 62, h: 190 };
    if (st.binh === 'chai') return { w: 70, h: 165 };
    if (st.binh === 'dia') return { w: 150, h: 26 };
    return { w: 112, h: 118 };
  }
  const miengY = () => giaY() - kichBinh().h; // miệng cốc
  const mucY = () => giaY() - kichBinh().h * Math.max(0.05, st.muc) * 0.9;

  /* ---------- sprite mềm theo màu ---------- */
  function sprite(mau) {
    if (sprites[mau]) return sprites[mau];
    const k = document.createElement('canvas'); k.width = k.height = 64;
    const g = k.getContext('2d');
    const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, mau); gr.addColorStop(0.18, mau); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
    // làm mềm phần lõi
    g.globalCompositeOperation = 'destination-in';
    const gr2 = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr2.addColorStop(0, 'rgba(0,0,0,1)'); gr2.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr2; g.fillRect(0, 0, 64, 64);
    sprites[mau] = k; return k;
  }

  /* ---------- hạt ---------- */
  const R = (a, b) => a + Math.random() * (b - a);
  function hat(o) { if (P.length > 2600) P.splice(0, 200); P.push(Object.assign({ x: 0, y: 0, vx: 0, vy: 0, g: 0, keo: 0, song: 1, tuoi: 0, co: 8, lon: 0, mau: '#fff', kieu: 'mem', cong: false, xoay: 0, vxoay: 0, mo: 1 }, o)); }
  function lua(x, y, n, o = {}) { n = Math.max(1, Math.round(n * heSo));
    for (let i = 0; i < n; i++) hat(Object.assign({ x: x + R(-1, 1) * (o.rong || 10), y: y + R(-4, 4), vx: R(-40, 40) * (o.tan || 1), vy: R(-180, -60) * (o.manh || 1), g: -60, keo: 1.2, song: R(0.4, 0.9) * (o.dai || 1), co: R(10, 26) * (o.to || 1), lon: R(10, 40), kieu: 'lua', cong: false, mau: o.mau || null }, o.them || {}));
  }
  function tiaLua(x, y, n, o = {}) { n = Math.max(1, Math.round(n * heSo));
    for (let i = 0; i < n; i++) {
      const a = o.goc != null ? o.goc + R(-o.xoe || -0.5, o.xoe || 0.5) : R(0, Math.PI * 2);
      const v = R(150, 520) * (o.manh || 1);
      hat({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: o.g != null ? o.g : 420, keo: 0.6, song: R(0.4, 1.1) * (o.dai || 1), co: R(2.5, 4.8), kieu: 'tia', cong: false, mau: o.mau || '#ffc21f' });
    }
  }
  function khoi(x, y, n, o = {}) { n = Math.max(1, Math.round(n * heSo));
    for (let i = 0; i < n; i++) hat({ x: x + R(-1, 1) * (o.rong || 20), y: y + R(-6, 6), vx: R(-30, 30) * (o.tan || 1), vy: R(-70, -15) * (o.manh || 1), g: o.g != null ? o.g : -10, keo: 0.8, song: R(1.5, 3.2) * (o.dai || 1), co: R(18, 40) * (o.to || 1), lon: R(30, 70) * (o.to || 1), kieu: 'mem', mau: o.mau || '#8d8d97', mo: o.mo || 0.55, khoi: true });
  }
  function giot(x, y, n, o = {}) { n = Math.max(1, Math.round(n * heSo));
    for (let i = 0; i < n; i++) {
      const a = o.goc != null ? o.goc + R(-(o.xoe || 0.8), o.xoe || 0.8) : R(-Math.PI, 0);
      const v = R(120, 480) * (o.manh || 1);
      hat({ x: x + R(-8, 8), y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: 900, keo: 0.1, song: R(0.8, 1.6), co: R(2.5, 6) * (o.to || 1), kieu: 'giot', mau: o.mau || '#7fd6ff', dinh: o.dinh });
    }
  }
  function manh(x, y, n) {
    for (let i = 0; i < n; i++) {
      const a = R(-Math.PI, 0) + R(-0.3, 0.3); const v = R(200, 650);
      hat({ x: x + R(-30, 30), y: y + R(-40, 10), vx: Math.cos(a) * v, vy: Math.sin(a) * v - 120, g: 1100, keo: 0.05, song: R(1.2, 2.2), co: R(4, 12), kieu: 'manh', xoay: R(0, 6), vxoay: R(-14, 14), mau: 'rgba(210,240,255,0.85)', nay: true });
    }
  }
  function vong(t0) {
    requestAnimationFrame(vong);
    const now = t0 / 1000;
    let dt = Math.min(0.05, now - (vong.cu || now)); vong.cu = now;
    dt *= tocDo;
    dtKhung = dt || 1 / 60;
    tg += dt;
    capNhat(dt);
    if (!document.getElementById("vBay")?.open && cv.offsetParent) ve(now); // vẫn cập nhật thời gian khi bị che
  }
  function vongSong(x, y, o = {}) { hat({ x, y, kieu: 'vong', song: o.song || 0.6, co: 10, lon: o.lon || 520, mau: o.mau || 'rgba(255,255,255,0.9)', day: o.day || 10 }); }
  function chu(text, o = {}) {
    CHU.push({ text, x: o.x != null ? o.x : cx() + R(-60, 60), y: o.y != null ? o.y : miengY() - 60, co: o.co || 60, mau: o.mau || '#ffd23f', vien: o.vien || '#2a1c12', song: o.song || 1.3, tuoi: 0, goc: R(-0.18, 0.18) });
  }
  const VAT = []; // vật vẽ thêm theo phản ứng (cây, gương, hộp...)
  function vat(giay, fn) { VAT.push({ het: giay ? tg + giay : Infinity, fn }); }
  function veVat(now) { for (let i = 0; i < VAT.length; i++) { if (VAT[i].het < tg) { VAT.splice(i--, 1); continue; } c.save(); try { VAT[i].fn(now); } catch (e) { console.error(e); VAT.splice(i--, 1); } c.restore(); } }
  function hen(giay, fn) { LICH.push({ t: tg + giay, fn }); }
  function phat(giay, fn) { PHAT.push({ het: tg + giay, fn, bd: tg }); }

  /* ---------- cập nhật ---------- */
  let tichLuy = 0;
  function capNhat(dt) {
    for (let i = LICH.length - 1; i >= 0; i--) if (LICH[i].t <= tg) { const f = LICH[i].fn; LICH.splice(i, 1); try { f(); } catch (e) { console.error(e); } }
    for (let i = PHAT.length - 1; i >= 0; i--) { const e = PHAT[i]; if (tg > e.het) { PHAT.splice(i, 1); continue; } e.fn(dt, (tg - e.bd) / (e.het - e.bd)); }
    const by = benY();
    let nhiet = 0;
    for (let i = P.length - 1; i >= 0; i--) {
      const p = P[i]; p.tuoi += dt;
      if (p.tuoi >= p.song) { P.splice(i, 1); continue; }
      if (p.kieu === 'lua') nhiet += (1 - p.tuoi / p.song) * p.co / 20;
      p.vy += p.g * dt; p.vx *= 1 - p.keo * dt; p.vy *= 1 - p.keo * dt * (p.g ? 0.2 : 1);
      if (st.quat > 0 && p.khoi) { p.vx += 260 * dt; p.vy -= 160 * dt; }
      p.x += p.vx * dt; p.y += p.vy * dt; p.xoay += p.vxoay * dt;
      if ((p.kieu === 'giot' || p.kieu === 'manh' || p.kieu === 'botRoi') && p.y > by && p.vy > 0) {
        if (p.nay && Math.abs(p.vy) > 120) { p.vy *= -0.3; p.vx *= 0.5; p.y = by; }
        else if (p.kieu === 'botRoi') { st.botDong = Math.min(1, st.botDong + 0.0035); P.splice(i, 1); continue; }
        else if (p.kieu === 'giot') { if (p.dinh) vetGiot(p.x, by - R(0, 6), p.co, p.dinh); P.splice(i, 1); continue; }
        else { p.vy = 0; p.vx = 0; p.g = 0; p.y = by; }
      }
      if (p.kieu === 'giot' && p.dinh && p.y < 20 && p.vy < 0) { vetGiot(p.x, R(4, 30), p.co * 1.5, p.dinh); P.splice(i, 1); continue; }
    }
    for (let i = CHU.length - 1; i >= 0; i--) { CHU[i].tuoi += dt; if (CHU[i].tuoi > CHU[i].song) CHU.splice(i, 1); }
    nhietLua += (Math.min(1, nhiet / 42) - nhietLua) * (1 - Math.exp(-dt * 12));
    rung *= Math.pow(0.02, dt); if (rung < 0.3) rung = 0;
    chop *= Math.pow(0.03, dt);
    nong *= Math.pow(0.25, dt);
    toi += (toiDich - toi) * Math.min(1, dt * 3);
    st.chan = Math.max(0, st.chan - dt); st.lau = Math.max(0, st.lau - dt);
    st.quat = Math.max(0, st.quat - dt); st.vongMat = Math.max(0, st.vongMat - dt); st.mua = Math.max(0, st.mua - dt);
    st.hoiNong = Math.max(0, st.hoiNong - dt * 0.15);
    if (st.mauDich) { st.mau = st.mauDich; st.mauDich = null; }
    giotMan = giotMan.filter((g) => { g.tuoi += dt; g.y += g.chay * dt; return g.tuoi < g.song; });
    // sự cố liên tục
    tichLuy += dt;
    const sc = st.suCo;
    if (sc && sc.cuong > 0.01) {
      const k = sc.cuong;
      if (sc.loai === 'lua' && st.chan <= 0) {
        const rong = 40 + k * 230;
        if (tichLuy > 0.016) { lua(cx(), by - 4, Math.ceil(5 * k + 1), { rong, to: 0.8 + k, manh: 0.8 + k * 0.8, mau: sc.mau }); if (Math.random() < 0.25) khoi(cx() + R(-rong, rong), by - 80 - k * 60, 1, { to: 1 + k, mau: '#5d5560', mo: 0.35 }); if (Math.random() < 0.3 * k) tiaLua(cx() + R(-rong, rong), by - 10, 1, { goc: -Math.PI / 2, xoe: 0.6, manh: 0.6, mau: '#ffd27a' }); }
        nong = Math.max(nong, k * 0.7);
      }
      if (sc.loai === 'khi') { st.khiMu += (k * 0.55 - st.khiMu) * Math.min(1, dt * 2); st.mauKhi = sc.mau; if (tichLuy > 0.016 && Math.random() < 0.6) khoi(cx() + R(-160, 160), miengY() - R(0, 120), 1, { to: 1.6, mau: sc.mau, mo: 0.4, manh: 0.4 }); }
      if (sc.loai === 'bot') st.botDong += (Math.min(1, k) - st.botDong) * Math.min(1, dt * 2);
    } else { st.khiMu += (0 - st.khiMu) * Math.min(1, dt * 1.5); if (!sc) st.botDong = Math.max(0, st.botDong - dt * 0.12); }
    if (tichLuy > 0.016) {
      tichLuy = 0;
      if (st.lua && !st.binhVo) { /* ngọn lửa đèn khí vẽ trực tiếp */ }
      if (st.hoiNong > 0.05 && Math.random() < st.hoiNong) khoi(cx(), miengY() - 6, 1, { rong: 30, to: 0.6, mau: '#ffffff', mo: 0.35, manh: 0.6 });
      if (st.sang > 0.05 && Math.random() < 0.5) hat({ x: cx() + R(-45, 45), y: mucY() + R(0, 30), vx: R(-20, 20), vy: R(-60, -20), song: R(1, 2.2), co: R(2, 4), lon: 0, kieu: 'mem', cong: true, mau: st.mauSang, mo: 0.9 });
    }
  }

  /* ---------- vẽ ---------- */
  function ve(now) {
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.clearRect(0, 0, cw, ch);
    const lacMay = giamDong.matches ? 0 : Math.min(18, rung);
    const rx = lacMay ? lacMay * (Math.sin(tg * 53) * 0.6 + Math.sin(tg * 91 + 1.3) * 0.4) : 0, ry = lacMay ? lacMay * (Math.sin(tg * 61 + 2.1) * 0.6 + Math.sin(tg * 83) * 0.4) : 0;
    c.setTransform(dpr * s, 0, 0, dpr * s, rx * dpr, ry * dpr);
    veTuong(now);
    c.drawImage(vet, 0, 0, VW, VH);
    veBan(now);
    if (B.giaKim) hatSang();
    veDoVat(now);
    veVat(now);
    veHat(false);
    veBotDong(now);
    veHat(true);
    // phòng tối
    if (toi > 0.01) { c.fillStyle = `rgba(14,8,40,${toi * 0.82})`; c.fillRect(-20, -20, VW + 40, VH + 40); if (B.giaKim) veSangToiGK(now); if (st.sang > 0.05) veSang(); }
    if (st.khiMu > 0.01) { c.globalAlpha = st.khiMu; c.fillStyle = st.mauKhi; c.fillRect(-20, -20, VW + 40, VH + 40); c.globalAlpha = 1; }
    if (nong > 0.02) { const g = c.createRadialGradient(cx(), benY(), 10, cx(), benY(), VW * 0.8); g.addColorStop(0, `rgba(255,140,30,${nong * 0.45})`); g.addColorStop(1, 'rgba(255,60,0,0)'); c.fillStyle = g; c.fillRect(-20, -20, VW + 40, VH + 40); }
    // không gian màn hình
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    veGiotMan();
    if (st.vongMat > 0) veVoiRuaMat(now);
    if (st.mua > 0) veMua(now);
    if (chop > 0.01) { c.globalAlpha = Math.min(giamDong.matches ? 0.12 : 0.76, chop); c.fillStyle = mauChop; c.fillRect(0, 0, cw, ch); c.globalAlpha = 1; }
    // chữ vẽ sau cùng để chớp sáng không nuốt mất
    c.setTransform(dpr * s, 0, 0, dpr * s, rx * dpr, ry * dpr); veChu();
  }

  function veTuong(now) {
    const by = benY();
    HOP.length = 0;
    if (B.giaKim) { veTuongGK(now); return; }
    const g = c.createLinearGradient(0, 0, 0, by);
    g.addColorStop(0, B.tuong1); g.addColorStop(1, B.tuong2);
    c.fillStyle = g; c.fillRect(-20, -20, VW + 40, by + 20);
    // gạch men
    c.strokeStyle = B.gach; c.lineWidth = 1.2;
    for (let y = 30; y < by; y += 42) { c.beginPath(); c.moveTo(0, y); c.lineTo(VW, y); c.stroke(); }
    for (let x = 0; x < VW; x += 42) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, by); c.stroke(); }
    veKhac();
    // dải chân tường
    c.fillStyle = B.chanTuong; c.fillRect(0, by - 22, VW, 10); c.fillStyle = B.vien; c.fillRect(0, by - 22, VW, 1.5); c.fillRect(0, by - 13.5, VW, 1.5);
    // cửa sổ
    const wx = VW * 0.05, wy = VH * 0.07, ww = Math.min(170, VW * 0.22), wh = VH * 0.3;
    c.fillStyle = B.khung; rr(wx - 8, wy - 8, ww + 16, wh + 16, B.bo); c.fill(); c.strokeStyle = B.vien; c.lineWidth = 2; c.stroke();
    const sk = c.createLinearGradient(0, wy, 0, wy + wh); sk.addColorStop(0, B.troi1); sk.addColorStop(1, B.troi2);
    c.fillStyle = sk; c.fillRect(wx, wy, ww, wh);
    c.fillStyle = B.matTroi; c.beginPath(); c.arc(wx + ww * 0.75, wy + wh * 0.3, 18, 0, 7); c.fill(); if (B.khac) { c.strokeStyle = B.vien; c.lineWidth = 1; c.stroke(); for (let k = 0; k < 12; k++) { const a = k * 0.5236 + now * 0.05; c.beginPath(); c.moveTo(wx + ww * 0.75 + Math.cos(a) * 22, wy + wh * 0.3 + Math.sin(a) * 22); c.lineTo(wx + ww * 0.75 + Math.cos(a) * 28, wy + wh * 0.3 + Math.sin(a) * 28); c.stroke(); } }
    veNui(wx, wy, ww, wh);
    c.fillStyle = B.may;
    const mx = (now * 8) % (ww + 80) - 40;
    HOP.push({ id: 'cuaSo', x: wx - 8, y: wy - 8, w: ww + 16, h: wh + 16 });
    if (DV.chim >= 0) { const t = (tg - DV.chim) / 3; if (t > 1) DV.chim = -1; else { const bx = wx + t * (ww + 40) - 20, byc = wy + wh * 0.4 - Math.sin(t * 9) * 8; c.strokeStyle = '#2a1c12'; c.lineWidth = 2.5; const v = Math.sin(now * 20) * 5; c.beginPath(); c.moveTo(bx - 9, byc - v); c.quadraticCurveTo(bx - 4, byc - 4, bx, byc); c.quadraticCurveTo(bx + 4, byc - 4, bx + 9, byc - v); c.stroke(); } }
    may(wx + mx, wy + wh * 0.55, 1); may(wx + ((mx + ww * 0.6) % (ww + 80)) - 40, wy + wh * 0.25, 0.7);
    c.strokeStyle = B.thanhCua; c.lineWidth = B.khac ? 4 : 6; c.beginPath(); c.moveTo(wx + ww / 2, wy); c.lineTo(wx + ww / 2, wy + wh); c.moveTo(wx, wy + wh / 2); c.lineTo(wx + ww, wy + wh / 2); c.stroke();
    if (st.canhCua > 0) { c.strokeStyle = 'rgba(40,40,60,0.8)'; c.lineWidth = 1.5; nut(wx + ww * 0.3, wy + wh * 0.4, 9); nut(wx + ww * 0.7, wy + wh * 0.7, 7); }
    // bảng tuần hoàn
    const px = VW * 0.62, py = VH * 0.07, pw = Math.min(200, VW * 0.3), ph = VH * 0.24;
    c.fillStyle = B.khung; rr(px - 6, py - 6, pw + 12, ph + 12, B.bo); c.fill(); c.strokeStyle = B.vien; c.lineWidth = 2; c.stroke();
    const mauO = B.mauO;
    const cot = 18, hang = 7, ow = pw / cot, oh = ph / (hang + 2);
    for (let r = 0; r < hang; r++) for (let k = 0; k < cot; k++) {
      if (r === 0 && k > 0 && k < 17) continue;
      if ((r === 1 || r === 2) && k > 1 && k < 12) continue;
      c.fillStyle = mauO[(k < 2 ? 0 : k < 12 ? 3 : k < 17 ? 2 : 4) + (r % 2 ? 1 : 0)] || '#ffd23f';
      c.fillRect(px + k * ow + 0.5, py + r * oh + 0.5, ow - 1, oh - 1);
    }
    HOP.push({ id: 'bangTH', x: px - 6, y: py - 6, w: pw + 12, h: ph + 12 });
    if (DV.sangO >= 0 && tg - DV.sangOT < 2.2) { const k = DV.sangO % cot, r = Math.floor(DV.sangO / cot) % hang; c.save(); c.globalAlpha = 0.6 + 0.4 * Math.sin(now * 14); c.strokeStyle = '#fff'; c.lineWidth = 3; c.strokeRect(px + k * ow - 1, py + r * oh - 1, ow + 2, oh + 2); c.fillStyle = 'rgba(255,255,255,0.7)'; c.fillRect(px + k * ow, py + r * oh, ow, oh); c.restore(); }
    for (let r = 0; r < 2; r++) for (let k = 2; k < 16; k++) { c.fillStyle = r ? B.mauO[5] : B.mauO[1]; c.fillRect(px + k * ow + 0.5, py + (hang + 0.4 + r) * oh, ow - 1, oh - 1); }
    // đồng hồ
    const ox = VW * 0.45, oy = VH * 0.13;
    c.fillStyle = B.khung; c.beginPath(); c.arc(ox, oy, 24, 0, 7); c.fill(); c.strokeStyle = B.dongHo; c.lineWidth = 5; c.stroke(); if (B.khac) { c.strokeStyle = B.vien; c.lineWidth = 1; for (let k = 0; k < 12; k++) { const a = k * 0.5236; c.beginPath(); c.moveTo(ox + Math.cos(a) * 17, oy + Math.sin(a) * 17); c.lineTo(ox + Math.cos(a) * 21, oy + Math.sin(a) * 21); c.stroke(); } }
    HOP.push({ id: 'dongHo', x: ox - 28, y: oy - 28, w: 56, h: 56 });
    const quay = DV.quayDH > tg ? (DV.quayDH - tg) * 40 : 0; DV.gocDH = (DV.gocDH || 0) + quay * 0.016;
    const gio = now / 30 + DV.gocDH / 12, phut = now / 3 + DV.gocDH;
    c.strokeStyle = B.vien; c.lineWidth = 3; c.beginPath(); c.moveTo(ox, oy); c.lineTo(ox + Math.cos(gio) * 11, oy + Math.sin(gio) * 11); c.stroke();
    c.lineWidth = 2; c.beginPath(); c.moveTo(ox, oy); c.lineTo(ox + Math.cos(phut) * 17, oy + Math.sin(phut) * 17); c.stroke();
    // kệ trang trí
    const ky = VH * 0.47;
    c.fillStyle = B.ke; c.fillRect(VW * 0.03, ky, VW * 0.3, 7); c.fillRect(VW * 0.67, ky, VW * 0.3, 7); if (B.khac) { c.fillStyle = B.vien; c.fillRect(VW * 0.03, ky + 6, VW * 0.3, 1.5); c.fillRect(VW * 0.67, ky + 6, VW * 0.3, 1.5); }
    const lo = B.lo;
    for (let i = 0; i < 5; i++) {
      for (const [j, bx0, m, kk] of [[i, VW * 0.06 + i * VW * 0.055, lo[i], i % 2], [i + 5, VW * 0.7 + i * VW * 0.055, lo[(i + 2) % 5], (i + 1) % 2]]) {
        const t0 = DV.nhayLo[j]; let dy = 0, xo = 0;
        if (t0 != null) { const t = tg - t0; if (t > 0.9) delete DV.nhayLo[j]; else { dy = -Math.abs(Math.sin(t * 10.5)) * 26 * (1 - t); xo = Math.sin(t * 30) * 0.15 * (1 - t); } }
        c.save(); c.translate(bx0, ky + dy); c.rotate(xo); binhNho(0, 0, m, kk); c.restore();
        HOP.push({ id: 'lo:' + j, x: bx0 - 13, y: ky - 36, w: 26, h: 38 });
      }
    }
    // biển cảnh báo
    const bx = VW * 0.36, byy = VH * 0.3;
    HOP.push({ id: 'bienBao', x: bx - 32, y: byy - 30, w: 64, h: 56 });
    c.save();
    c.translate(bx, byy - 40); c.rotate(-xungTai(bx) * .65); c.translate(-bx, -(byy - 40));
    if (DV.lacBien > tg) { c.translate(bx, byy - 26); c.rotate(Math.sin(tg * 18) * 0.35 * (DV.lacBien - tg)); c.translate(-bx, -(byy - 26)); }
    c.fillStyle = B.bien; c.strokeStyle = B.vien; c.lineWidth = B.khac ? 2.5 : 4;
    c.beginPath(); c.moveTo(bx, byy - 26); c.lineTo(bx + 28, byy + 22); c.lineTo(bx - 28, byy + 22); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = B.vien; c.font = B.khac ? '700 28px "Cormorant Garamond", serif' : '900 26px "Baloo 2", system-ui'; c.textAlign = 'center'; c.fillText('!', bx, byy + 17); c.restore();
    // tủ hút bên phải
    const hx = VW - 70, hy = VH * 0.36;
    HOP.push({ id: 'tuHut', x: hx, y: hy, w: 62, h: by - hy - 22 });
    c.fillStyle = B.tuHut; rr(hx, hy, 62, by - hy - 22, B.bo); c.fill(); if (B.khac) { c.strokeStyle = B.vien; c.lineWidth = 2; c.stroke(); }
    c.fillStyle = st.quat > 0 ? B.lo[1] : B.tuHutNhan; rr(hx + 8, hy + 8, 46, 16, 4); c.fill();
    c.fillStyle = B.khac ? B.khung : '#2a1c12'; c.font = B.khac ? 'italic 700 11px "Cormorant Garamond", serif' : '700 10px "Be Vietnam Pro", system-ui'; c.fillText(B.khac ? 'Tủ hút' : 'TỦ HÚT', hx + 31, hy + 20);
    c.save(); c.translate(hx + 31, hy + 52); c.rotate(st.quat > 0 ? now * 18 : 0);
    c.fillStyle = B.tuHutNhan; for (let i = 0; i < 4; i++) { c.rotate(Math.PI / 2); c.beginPath(); c.ellipse(0, -9, 5, 10, 0, 0, 7); c.fill(); }
    c.restore();
  }
  function veNui(wx, wy, ww, wh) {
    if (!B.khac) return;
    c.save(); c.beginPath(); c.rect(wx, wy, ww, wh); c.clip();
    const day = wy + wh;
    c.fillStyle = B.nui2; c.beginPath(); c.moveTo(wx, day); c.lineTo(wx + ww * 0.18, wy + wh * 0.62); c.lineTo(wx + ww * 0.34, wy + wh * 0.74); c.lineTo(wx + ww * 0.58, wy + wh * 0.5); c.lineTo(wx + ww * 0.86, wy + wh * 0.7); c.lineTo(wx + ww, wy + wh * 0.64); c.lineTo(wx + ww, day); c.fill();
    c.fillStyle = B.nui1; c.beginPath(); c.moveTo(wx - 4, day); c.lineTo(wx + ww * 0.3, wy + wh * 0.42); c.lineTo(wx + ww * 0.42, wy + wh * 0.55); c.lineTo(wx + ww * 0.52, wy + wh * 0.47); c.lineTo(wx + ww * 0.78, day); c.fill();
    c.strokeStyle = B.vien; c.lineWidth = 1; c.stroke();
    c.globalAlpha = 0.55; c.fillStyle = khacVan(); c.fill(); c.globalAlpha = 1;
    c.fillStyle = B.nuoc; c.fillRect(wx, day - wh * 0.1, ww, wh * 0.1);
    c.restore();
  }
  let vanKhac = null;
  function khacVan() { // mẫu gạch chéo kiểu bản khắc đồng
    if (vanKhac) return vanKhac;
    const o = document.createElement('canvas'); o.width = o.height = 6; const q = o.getContext('2d');
    q.strokeStyle = B.vien; q.globalAlpha = 0.55; q.lineWidth = 0.7; q.beginPath(); q.moveTo(0, 6); q.lineTo(6, 0); q.stroke();
    vanKhac = c.createPattern(o, 'repeat'); return vanKhac;
  }
  function veKhac() { // phủ nét khắc mờ và tối góc cho tường
    if (!B.khac) return;
    const by = benY();
    c.save(); c.globalAlpha = 0.18; c.fillStyle = khacVan(); c.fillRect(-20, -20, VW + 40, by + 20); c.restore();
    const g = c.createRadialGradient(VW / 2, by * 0.45, Math.min(VW, by) * 0.3, VW / 2, by * 0.45, Math.max(VW, by) * 0.85);
    g.addColorStop(0, 'rgba(110,72,30,0)'); g.addColorStop(1, 'rgba(110,72,30,0.28)'); c.fillStyle = g; c.fillRect(-20, -20, VW + 40, by + 20);
  }
  function may(x, y, k) { c.beginPath(); c.arc(x, y, 12 * k, 0, 7); c.arc(x + 14 * k, y - 6 * k, 14 * k, 0, 7); c.arc(x + 30 * k, y, 11 * k, 0, 7); c.fill(); }
  function nut(x, y, n) { for (let i = 0; i < n; i++) { const a = (i / n) * 6.28 + 0.3; c.beginPath(); c.moveTo(x, y); let px = x, py = y; for (let j = 0; j < 3; j++) { px += Math.cos(a + R(-0.4, 0.4)) * 14; py += Math.sin(a + R(-0.4, 0.4)) * 14; c.lineTo(px, py); } c.stroke(); } }
  function binhNho(x, y, mau, kieu) {
    c.fillStyle = 'rgba(255,255,255,0.9)';
    if (kieu) { c.beginPath(); c.moveTo(x - 4, y - 34); c.lineTo(x + 4, y - 34); c.lineTo(x + 4, y - 22); c.lineTo(x + 12, y); c.lineTo(x - 12, y); c.lineTo(x - 4, y - 22); c.closePath(); c.fill(); c.fillStyle = mau; c.beginPath(); c.moveTo(x - 8, y - 9); c.lineTo(x + 8, y - 9); c.lineTo(x + 12, y); c.lineTo(x - 12, y); c.fill(); }
    else { c.fillRect(x - 9, y - 30, 18, 30); c.fillStyle = mau; c.fillRect(x - 9, y - 16, 18, 16); }
  }
  function rr(x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }

  /* ================= PHÒNG GIẢ KIM (đợt 5) =================
     Tường đá dưới ánh nến, cửa sổ vòm nhìn ra phố cổ lúc chạng vạng, kệ gỗ với bình phát sáng,
     bảng tuần hoàn chép tay trên giấy da, đồng hồ đồng có quả lắc, tủ hút bằng đồng, bàn gỗ sồi.
     Phần đứng yên vẽ một lần ra lớp phụ (nenGK, banGK); phần động vẽ mỗi khung. Vùng bấm (HOP) giữ nguyên tên. */
  const hr = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  let nenGK = null, banGK = null;
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { nenGK = null; banGK = null; });
  function rrq(q, x, y, w, h, r) { q.beginPath(); q.moveTo(x + r, y); q.arcTo(x + w, y, x + w, y + h, r); q.arcTo(x + w, y + h, x, y + h, r); q.arcTo(x, y + h, x, y, r); q.arcTo(x, y, x + w, y, r); q.closePath(); }
  function lopTinh(veLop) {
    const o = document.createElement('canvas');
    o.width = Math.ceil((VW + 40) * s * dpr); o.height = Math.ceil((VH + 40) * s * dpr);
    const q = o.getContext('2d'); q.setTransform(s * dpr, 0, 0, s * dpr, 20 * s * dpr, 20 * s * dpr);
    veLop(q); return o;
  }
  function viTriGK() {
    const by = benY(), ky = VH * 0.47;
    return {
      by, ky,
      cs: { x: VW * 0.05, y: VH * 0.07, w: Math.min(170, VW * 0.22), h: VH * 0.3 },
      bt: { x: VW * 0.62, y: VH * 0.07, w: Math.min(200, VW * 0.3), h: VH * 0.24 },
      dh: { x: VW * 0.45, y: VH * 0.13 },
      bb: { x: VW * 0.36, y: VH * 0.3 },
      th: { x: VW - 70, y: VH * 0.36, w: 62, h: by - VH * 0.36 - 22 },
      nen: [[VW * 0.31, ky, 1], [VW * 0.685, ky, 1], [VW * 0.548, VH * 0.215, 1.1], [VW * 0.17, by + 3, 1.3], [VW * 0.83, by + 3, 1.3]],
      lo: Array.from({ length: 10 }, (_, j) => j < 5 ? VW * 0.06 + j * VW * 0.055 : VW * 0.7 + (j - 5) * VW * 0.055)
    };
  }
  const KIEU_LO = [0, 1, 2, 3, 1, 2, 0, 3, 1, 0];

  /* --- lớp tường tĩnh --- */
  function veNenGK(q) {
    const V = viTriGK(), by = V.by;
    q.fillStyle = '#1b140f'; q.fillRect(-20, -20, VW + 40, by + 20);
    const hh = 32;
    for (let y = -20, r = 0; y < by; y += hh, r++) {
      let x = -20 - hr(r + 1) * 70, k = 0;
      while (x < VW + 20) {
        const w = 52 + hr(r * 31 + k * 3 + 7) * 74, sg = 0.8 + hr(r * 17 + k * 11) * 0.32;
        q.fillStyle = `rgb(${(88 * sg) | 0},${(71 * sg) | 0},${(56 * sg) | 0})`;
        rrq(q, x + 2, y + 2, w - 4, hh - 4, 6); q.fill();
        q.fillStyle = 'rgba(255,226,180,0.09)'; q.fillRect(x + 7, y + 3.5, w - 14, 2.5);
        q.fillStyle = 'rgba(0,0,0,0.22)'; q.fillRect(x + 7, y + hh - 6.5, w - 14, 2.5);
        if (hr(r * 7 + k * 13) > 0.62) { q.fillStyle = 'rgba(0,0,0,0.16)'; q.beginPath(); q.arc(x + 10 + (w - 20) * hr(k + r * 3), y + hh * 0.5, 1.6 + hr(k * 5 + r) * 2.6, 0, 7); q.fill(); }
        x += w; k++;
      }
    }
    // mạng nhện hai góc trên
    q.strokeStyle = 'rgba(235,225,205,0.2)'; q.lineWidth = 0.8;
    for (const [gx, sx] of [[-2, 1], [VW + 2, -1]]) {
      for (let a = 0; a < 5; a++) { const an = (a / 4) * Math.PI / 2; q.beginPath(); q.moveTo(gx, -2); q.lineTo(gx + sx * Math.cos(an) * 74, -2 + Math.sin(an) * 74); q.stroke(); }
      for (let rr2 = 15; rr2 <= 75; rr2 += 15) { q.beginPath(); for (let a = 0; a <= 4; a++) { const an = (a / 4) * Math.PI / 2, px = gx + sx * Math.cos(an) * rr2, py = -2 + Math.sin(an) * rr2; if (!a) q.moveTo(px, py); else { const am = an - Math.PI / 16; q.quadraticCurveTo(gx + sx * Math.cos(am) * rr2 * 0.86, -2 + Math.sin(am) * rr2 * 0.86, px, py); } } q.stroke(); }
    }
    // bó thảo mộc treo
    for (const [hx, dai, mau] of [[VW * 0.302, 58, '#6f7a3c'], [VW * 0.338, 46, '#8a5e3a'], [VW * 0.392, 64, '#5d6c44']]) {
      q.strokeStyle = '#2e2014'; q.lineWidth = 1.4; q.beginPath(); q.moveTo(hx, -2); q.lineTo(hx, dai * 0.32); q.stroke();
      for (let i = 0; i < 7; i++) { q.save(); q.translate(hx, dai * 0.34); q.rotate((i - 3) * 0.15); q.fillStyle = i % 2 ? mau : 'rgba(20,14,8,0.0)'; q.beginPath(); q.ellipse(0, dai * 0.36, 4, dai * 0.34, 0, 0, 7); q.fillStyle = mau; q.fill(); q.strokeStyle = 'rgba(18,12,6,0.55)'; q.lineWidth = 0.9; q.stroke(); q.restore(); }
      q.fillStyle = '#b98a46'; q.fillRect(hx - 4.5, dai * 0.3, 9, 4);
    }
    vienCuaSoGK(q, V);
    bangTuanHoanGK(q, V);
    dongHoGK(q, V);
    // giá nến gắn tường
    { const [sx, sy] = V.nen[2]; q.strokeStyle = '#17110c'; q.lineWidth = 3; q.lineCap = 'round';
      q.fillStyle = '#2a1f17'; rrq(q, sx - 5, sy + 6, 10, 24, 3); q.fill();
      q.beginPath(); q.moveTo(sx, sy + 18); q.quadraticCurveTo(sx + 16, sy + 16, sx + 2, sy + 2); q.stroke();
      q.fillStyle = '#b8873a'; q.beginPath(); q.ellipse(sx, sy + 1, 9, 3, 0, 0, 7); q.fill(); q.lineCap = 'butt'; }
    // kệ gỗ
    for (const [x0, x1] of [[VW * 0.03, VW * 0.33], [VW * 0.67, VW * 0.97]]) {
      q.strokeStyle = '#17110c'; q.lineWidth = 3;
      for (const xb of [x0 + 16, x1 - 16]) { const d = xb < (x0 + x1) / 2 ? 18 : -18; q.beginPath(); q.moveTo(xb, V.ky + 9); q.lineTo(xb, V.ky + 32); q.lineTo(xb + d, V.ky + 9); q.stroke(); }
      const g = q.createLinearGradient(0, V.ky - 1, 0, V.ky + 11); g.addColorStop(0, '#8e6038'); g.addColorStop(1, '#4b2f18');
      q.fillStyle = g; q.fillRect(x0, V.ky, x1 - x0, 11);
      q.fillStyle = 'rgba(255,220,170,0.22)'; q.fillRect(x0, V.ky, x1 - x0, 1.5);
      q.fillStyle = 'rgba(0,0,0,0.35)'; q.fillRect(x0, V.ky + 11, x1 - x0, 3);
    }
    for (const [nx, ny, k] of V.nen.slice(0, 3)) { const gm = q.createRadialGradient(nx, ny - 70 * k, 2, nx, ny - 70 * k, 34 * k); gm.addColorStop(0, 'rgba(10,6,3,0.32)'); gm.addColorStop(1, 'rgba(10,6,3,0)'); q.fillStyle = gm; q.fillRect(nx - 40 * k, ny - 110 * k, 80 * k, 80 * k); thanNen(q, nx, ny, k); }
    tuHutTinhGK(q, V);
    // gờ đá chân tường
    q.fillStyle = '#4a3a2e'; q.fillRect(-20, by - 24, VW + 40, 12); q.fillStyle = 'rgba(255,226,180,0.12)'; q.fillRect(-20, by - 24, VW + 40, 2); q.fillStyle = 'rgba(0,0,0,0.4)'; q.fillRect(-20, by - 12, VW + 40, 3);
    // ánh nến ấm ở giữa + tối dần ra mép
    const g1 = q.createRadialGradient(VW * 0.5, by * 0.82, 20, VW * 0.5, by * 0.82, Math.max(VW, by) * 0.72);
    g1.addColorStop(0, 'rgba(255,168,80,0.2)'); g1.addColorStop(0.5, 'rgba(255,140,60,0.06)'); g1.addColorStop(1, 'rgba(0,0,0,0)');
    q.fillStyle = g1; q.fillRect(-20, -20, VW + 40, by + 20);
    const g2 = q.createRadialGradient(VW * 0.5, by * 0.55, Math.min(VW, by) * 0.34, VW * 0.5, by * 0.55, Math.max(VW, by) * 0.86);
    g2.addColorStop(0, 'rgba(8,4,2,0)'); g2.addColorStop(1, 'rgba(8,4,2,0.68)');
    q.fillStyle = g2; q.fillRect(-20, -20, VW + 40, by + 20);
  }
  function vienCuaSoGK(q, V) {
    const { x: wx, y: wy, w: ww, h: wh } = V.cs; const r = ww / 2, tx = wx + r;
    q.save(); q.shadowColor = 'rgba(0,0,0,0.5)'; q.shadowBlur = 12;
    q.fillStyle = '#8b7560'; q.beginPath(); q.moveTo(wx - 13, wy + wh + 4); q.lineTo(wx - 13, wy + r); q.arc(tx, wy + r, r + 13, Math.PI, 0); q.lineTo(wx + ww + 13, wy + wh + 4); q.closePath(); q.fill(); q.restore();
    q.strokeStyle = 'rgba(30,20,12,0.6)'; q.lineWidth = 1.5;
    for (let i = 0; i <= 8; i++) { const a = Math.PI + (i / 8) * Math.PI; q.beginPath(); q.moveTo(tx + Math.cos(a) * r, wy + r + Math.sin(a) * r); q.lineTo(tx + Math.cos(a) * (r + 13), wy + r + Math.sin(a) * (r + 13)); q.stroke(); }
    for (let yy = wy + r + 20; yy < wy + wh; yy += 22) { q.beginPath(); q.moveTo(wx - 13, yy); q.lineTo(wx, yy); q.moveTo(wx + ww, yy); q.lineTo(wx + ww + 13, yy); q.stroke(); }
    q.fillStyle = '#a08a71'; q.fillRect(wx - 19, wy + wh + 2, ww + 38, 9);
    q.fillStyle = 'rgba(0,0,0,0.38)'; q.fillRect(wx - 19, wy + wh + 11, ww + 38, 3);
  }
  function bangTuanHoanGK(q, V) {
    const { x: px, y: py, w: pw, h: ph } = V.bt;
    q.save(); q.shadowColor = 'rgba(0,0,0,0.5)'; q.shadowBlur = 12; q.shadowOffsetY = 4;
    q.fillStyle = '#e2cfa3';
    q.beginPath(); q.moveTo(px - 10, py - 8); q.lineTo(px + pw + 9, py - 10); q.lineTo(px + pw + 11, py + ph + 2); q.lineTo(px + pw - 6, py + ph + 11); q.lineTo(px - 9, py + ph + 9); q.closePath(); q.fill(); q.restore();
    const g = q.createRadialGradient(px + pw / 2, py + ph / 2, Math.min(pw, ph) * 0.25, px + pw / 2, py + ph / 2, Math.max(pw, ph) * 0.72);
    g.addColorStop(0, 'rgba(120,80,30,0)'); g.addColorStop(1, 'rgba(120,80,30,0.38)'); q.fillStyle = g; q.fill();
    q.fillStyle = '#b9a072'; q.beginPath(); q.moveTo(px + pw + 11, py + ph + 2); q.lineTo(px + pw - 6, py + ph + 11); q.lineTo(px + pw - 2, py + ph - 3); q.closePath(); q.fill();
    const cot = 18, hang = 7, ow = pw / cot, oh = ph / (hang + 2), mauO = B.mauO;
    q.globalAlpha = 0.8; q.strokeStyle = 'rgba(60,35,15,0.5)'; q.lineWidth = 0.6;
    for (let r = 0; r < hang; r++) for (let k = 0; k < cot; k++) {
      if (r === 0 && k > 0 && k < 17) continue;
      if ((r === 1 || r === 2) && k > 1 && k < 12) continue;
      q.fillStyle = mauO[(k < 2 ? 0 : k < 12 ? 3 : k < 17 ? 2 : 4) + (r % 2 ? 1 : 0)] || mauO[1];
      q.fillRect(px + k * ow + 0.6, py + r * oh + 0.6, ow - 1.2, oh - 1.2); q.strokeRect(px + k * ow + 0.6, py + r * oh + 0.6, ow - 1.2, oh - 1.2);
    }
    for (let r = 0; r < 2; r++) for (let k = 2; k < 16; k++) { q.fillStyle = r ? mauO[5] : mauO[1]; q.fillRect(px + k * ow + 0.6, py + (hang + 0.4 + r) * oh, ow - 1.2, oh - 1.2); }
    q.globalAlpha = 1;
    q.fillStyle = '#c9a25a'; for (const [ax, ay] of [[px - 3, py - 3], [px + pw + 3, py - 4]]) { q.beginPath(); q.arc(ax, ay, 3.2, 0, 7); q.fill(); q.fillStyle = 'rgba(255,255,255,0.5)'; q.beginPath(); q.arc(ax - 1, ay - 1, 1, 0, 7); q.fill(); q.fillStyle = '#c9a25a'; }
  }
  function dongHoGK(q, V) {
    const { x: ox, y: oy } = V.dh;
    q.save(); q.shadowColor = 'rgba(0,0,0,0.55)'; q.shadowBlur = 9; q.shadowOffsetY = 3;
    const g = q.createLinearGradient(ox - 28, oy - 28, ox + 28, oy + 28); g.addColorStop(0, '#f2d27e'); g.addColorStop(0.5, '#b8873a'); g.addColorStop(1, '#6e4a1a');
    q.fillStyle = g; q.beginPath(); q.arc(ox, oy, 28, 0, 7); q.fill(); q.restore();
    q.fillStyle = '#b8873a'; q.beginPath(); q.moveTo(ox - 7, oy - 26); q.lineTo(ox, oy - 38); q.lineTo(ox + 7, oy - 26); q.closePath(); q.fill(); q.beginPath(); q.arc(ox, oy - 39, 2.6, 0, 7); q.fill();
    q.fillStyle = '#f3e6c4'; q.beginPath(); q.arc(ox, oy, 21.5, 0, 7); q.fill();
    q.strokeStyle = '#3a2614';
    for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6, r1 = k % 3 ? 17 : 14.5; q.lineWidth = k % 3 ? 1 : 2; q.beginPath(); q.moveTo(ox + Math.cos(a) * r1, oy + Math.sin(a) * r1); q.lineTo(ox + Math.cos(a) * 19.5, oy + Math.sin(a) * 19.5); q.stroke(); }
  }
  function thanNen(q, x, y, k) {
    const w = 8 * k, h = 22 * k;
    q.fillStyle = '#2a1f17'; q.beginPath(); q.ellipse(x, y, 9 * k, 3 * k, 0, 0, 7); q.fill();
    q.fillStyle = '#efe2c2'; rrq(q, x - w / 2, y - h, w, h, 2 * k); q.fill();
    q.fillStyle = 'rgba(255,255,255,0.4)'; q.fillRect(x - w / 2 + 1.4 * k, y - h + 3 * k, 1.4 * k, h - 6 * k);
    q.fillStyle = '#e4d1a8'; q.beginPath(); q.arc(x + w / 2 - 0.8, y - h + 6 * k, 1.7 * k, 0, 7); q.fill(); q.fillRect(x + w / 2 - 2.4 * k, y - h + 1, 1.6 * k, 6 * k);
    q.strokeStyle = '#21150c'; q.lineWidth = 1.2; q.beginPath(); q.moveTo(x, y - h); q.lineTo(x, y - h - 4 * k); q.stroke();
  }
  function tuHutTinhGK(q, V) {
    const { x, y, w, h } = V.th;
    q.fillStyle = '#5e3418'; q.fillRect(x + w / 2 - 9, -20, 18, y + 20); q.fillStyle = 'rgba(255,210,160,0.22)'; q.fillRect(x + w / 2 - 6, -20, 3, y + 20);
    q.save(); q.shadowColor = 'rgba(0,0,0,0.5)'; q.shadowBlur = 10;
    const g = q.createLinearGradient(x, 0, x + w, 0); g.addColorStop(0, '#6e3c1c'); g.addColorStop(0.45, '#c8834a'); g.addColorStop(1, '#62351a');
    q.fillStyle = g; rrq(q, x, y, w, h, 5); q.fill(); q.restore();
    q.strokeStyle = 'rgba(30,14,4,0.7)'; q.lineWidth = 1.5; rrq(q, x, y, w, h, 5); q.stroke();
    q.fillStyle = 'rgba(40,18,6,0.55)'; for (const yy of [y + 76, y + h * 0.7]) q.fillRect(x + 2, yy, w - 4, 1.5);
    q.fillStyle = '#ebbd84'; for (let yy = y + 8; yy < y + h - 4; yy += 16) { q.beginPath(); q.arc(x + 5, yy, 1.3, 0, 7); q.arc(x + w - 5, yy, 1.3, 0, 7); q.fill(); }
    q.fillStyle = '#26170c'; rrq(q, x + 7, y + 7, w - 14, 17, 3); q.fill();
    q.fillStyle = '#efcf96'; q.font = 'italic 700 12.5px "Cormorant Garamond", Georgia, serif'; q.textAlign = 'center'; q.fillText('Tủ hút', x + w / 2, y + 19.5);
    q.fillStyle = '#1a0f08'; q.beginPath(); q.arc(x + w / 2, y + 50, 16, 0, 7); q.fill();
    q.strokeStyle = '#8a5428'; q.lineWidth = 2; q.stroke();
  }

  /* --- lớp bàn tĩnh --- */
  function veBanTinhGK(q) {
    const V = viTriGK(), by = V.by;
    const g = q.createLinearGradient(0, by, 0, by + 22); g.addColorStop(0, '#8d603a'); g.addColorStop(1, '#5b3a20');
    q.fillStyle = g; q.fillRect(-20, by, VW + 40, 22);
    q.strokeStyle = 'rgba(40,24,12,0.45)'; q.lineWidth = 0.9;
    for (let i = 0; i < 8; i++) { const y = by + 3.5 + i * 2.4; q.beginPath(); q.moveTo(-20, y); for (let x = -20; x < VW + 20; x += 36) q.lineTo(x + 36, y + Math.sin(x * 0.045 + i * 1.7) * 0.9); q.stroke(); }
    q.fillStyle = 'rgba(255,220,170,0.28)'; q.fillRect(-20, by, VW + 40, 1.5);
    const g2 = q.createLinearGradient(0, by + 22, 0, VH + 20); g2.addColorStop(0, '#3e2715'); g2.addColorStop(1, '#1c1209');
    q.fillStyle = g2; q.fillRect(-20, by + 22, VW + 40, VH - by);
    q.fillStyle = 'rgba(0,0,0,0.55)'; q.fillRect(-20, by + 22, VW + 40, 3);
    q.fillStyle = 'rgba(0,0,0,0.32)'; for (let x = 60; x < VW; x += 130) q.fillRect(x, by + 25, 2, VH - by);
    for (const x of [VW * 0.24, VW * 0.76]) { rrq(q, x - 54, by + 36, 108, 34, 4); q.strokeStyle = 'rgba(0,0,0,0.5)'; q.lineWidth = 2; q.stroke(); q.strokeStyle = 'rgba(255,220,170,0.1)'; q.lineWidth = 1; rrq(q, x - 53, by + 37, 106, 32, 4); q.stroke(); q.fillStyle = '#b8873a'; q.beginPath(); q.arc(x, by + 53, 4.2, 0, 7); q.fill(); q.fillStyle = 'rgba(255,255,255,0.45)'; q.beginPath(); q.arc(x - 1.2, by + 51.8, 1.3, 0, 7); q.fill(); }
    // đồ trên bàn
    sachMoGK(q, VW * 0.085, by + 3);
    loMucGK(q, VW * 0.245, by + 3);
    cuonGiayGK(q, VW * 0.33, by + 4);
    coiChayGK(q, VW * 0.685, by + 3);
    for (const [nx, ny, k] of V.nen.slice(3)) thanNen(q, nx, ny, k);
  }
  function sachMoGK(q, x, y) {
    q.save(); q.translate(x, y);
    q.fillStyle = '#5a2418'; q.beginPath(); q.moveTo(-42, 1); q.lineTo(42, 1); q.lineTo(38, -9); q.lineTo(-38, -9); q.closePath(); q.fill();
    q.fillStyle = '#efe0bd'; q.beginPath(); q.moveTo(-37, -6); q.quadraticCurveTo(-18, -15, 0, -8); q.quadraticCurveTo(18, -15, 37, -6); q.lineTo(33, -14); q.quadraticCurveTo(16, -24, 0, -17); q.quadraticCurveTo(-16, -24, -33, -14); q.closePath(); q.fill();
    q.strokeStyle = 'rgba(90,60,30,0.55)'; q.lineWidth = 0.9; q.beginPath(); q.moveTo(0, -8); q.lineTo(0, -17); q.stroke();
    q.lineWidth = 0.7; for (let i = 0; i < 3; i++) { q.beginPath(); q.moveTo(-29, -14.5 + i * 2.6); q.quadraticCurveTo(-16, -19 + i * 2.6, -5, -13.5 + i * 2.6); q.stroke(); q.beginPath(); q.moveTo(5, -13.5 + i * 2.6); q.quadraticCurveTo(16, -19 + i * 2.6, 29, -14.5 + i * 2.6); q.stroke(); }
    q.fillStyle = '#8e2a1c'; q.fillRect(-2, -9, 4, 12);
    q.restore();
  }
  function loMucGK(q, x, y) {
    q.fillStyle = '#18202e'; rrq(q, x - 10, y - 15, 20, 15, 4); q.fill();
    q.fillStyle = '#2a3450'; q.fillRect(x - 5, y - 19, 10, 5);
    q.fillStyle = 'rgba(255,255,255,0.28)'; q.fillRect(x - 7, y - 12, 2, 9);
    q.strokeStyle = '#e8dfc8'; q.lineWidth = 1.4; q.beginPath(); q.moveTo(x + 1, y - 17); q.quadraticCurveTo(x + 10, y - 40, x + 26, y - 64); q.stroke();
    q.fillStyle = 'rgba(244,236,218,0.92)'; q.beginPath(); q.moveTo(x + 7, y - 30); q.quadraticCurveTo(x + 25, y - 44, x + 26, y - 64); q.quadraticCurveTo(x + 13, y - 52, x + 4, y - 37); q.closePath(); q.fill();
  }
  function cuonGiayGK(q, x, y) {
    q.fillStyle = '#e6d3a8'; rrq(q, x - 24, y - 12, 48, 10, 5); q.fill();
    q.fillStyle = '#c4ad7e'; q.beginPath(); q.ellipse(x + 24, y - 7, 3, 5, 0, 0, 7); q.fill();
    q.strokeStyle = '#8e2a1c'; q.lineWidth = 2; q.beginPath(); q.moveTo(x - 4, y - 12); q.lineTo(x - 4, y - 2); q.stroke();
  }
  function coiChayGK(q, x, y) {
    q.fillStyle = '#857a6c'; q.beginPath(); q.moveTo(x - 20, y - 16); q.quadraticCurveTo(x - 18, y, x, y); q.quadraticCurveTo(x + 18, y, x + 20, y - 16); q.closePath(); q.fill();
    q.fillStyle = '#5a5248'; q.beginPath(); q.ellipse(x, y - 16, 20, 4, 0, 0, 7); q.fill();
    q.strokeStyle = '#ab9f8c'; q.lineWidth = 5; q.lineCap = 'round'; q.beginPath(); q.moveTo(x + 4, y - 14); q.lineTo(x + 18, y - 40); q.stroke(); q.lineCap = 'butt';
  }

  /* --- phần động mỗi khung --- */
  function veTuongGK(now) {
    const V = viTriGK();
    if (!nenGK) nenGK = lopTinh(veNenGK);
    c.drawImage(nenGK, -20, -20, VW + 40, VH + 40);
    cuaSoGK(now, V);
    // bảng tuần hoàn: ô sáng khi bấm
    const { x: px, y: py, w: pw, h: ph } = V.bt;
    HOP.push({ id: 'bangTH', x: px - 10, y: py - 10, w: pw + 20, h: ph + 20 });
    if (DV.sangO >= 0 && tg - DV.sangOT < 2.2) { const cot = 18, hang = 7, ow = pw / cot, oh = ph / (hang + 2); const k = DV.sangO % cot, r = Math.floor(DV.sangO / cot) % hang; c.save(); c.globalAlpha = 0.6 + 0.4 * Math.sin(now * 14); c.strokeStyle = '#fff6d0'; c.lineWidth = 2; c.strokeRect(px + k * ow - 1, py + r * oh - 1, ow + 2, oh + 2); c.globalCompositeOperation = 'lighter'; c.drawImage(sprite('rgba(255,220,140,1)'), px + k * ow - ow, py + r * oh - oh, ow * 3, oh * 3); c.restore(); }
    // đồng hồ: quả lắc + kim
    const { x: ox, y: oy } = V.dh;
    HOP.push({ id: 'dongHo', x: ox - 30, y: oy - 40, w: 60, h: 100 });
    const quay = DV.quayDH > tg ? (DV.quayDH - tg) * 40 : 0; DV.gocDH = (DV.gocDH || 0) + quay * 0.016;
    const lac = -xungTai(ox) * .43 + Math.sin(now * 2.6) * 0.22 + (quay ? Math.sin(now * 20) * 0.3 : 0);
    c.save(); c.translate(ox, oy + 27); c.rotate(lac); c.strokeStyle = '#8a6430'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 40); c.stroke();
    c.fillStyle = '#d7aa58'; c.beginPath(); c.arc(0, 44, 6.5, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,0.5)'; c.beginPath(); c.arc(-2, 42, 1.8, 0, 7); c.fill(); c.restore();
    const gio = now / 30 + DV.gocDH / 12, phut = now / 3 + DV.gocDH;
    c.strokeStyle = '#2a1c12'; c.lineCap = 'round'; c.lineWidth = 3; c.beginPath(); c.moveTo(ox, oy); c.lineTo(ox + Math.cos(gio) * 11, oy + Math.sin(gio) * 11); c.stroke();
    c.lineWidth = 1.8; c.beginPath(); c.moveTo(ox, oy); c.lineTo(ox + Math.cos(phut) * 17, oy + Math.sin(phut) * 17); c.stroke(); c.lineCap = 'butt';
    c.fillStyle = '#b8873a'; c.beginPath(); c.arc(ox, oy, 2.6, 0, 7); c.fill();
    // bình phát sáng trên kệ
    for (let j = 0; j < 10; j++) {
      const bx0 = V.lo[j], m = B.lo[j < 5 ? j : (j - 3) % 5];
      const t0 = DV.nhayLo[j]; let dy = 0, xo = 0;
      if (t0 != null) { const t = tg - t0; if (t > 0.9) delete DV.nhayLo[j]; else { dy = -Math.abs(Math.sin(t * 10.5)) * 26 * (1 - t); xo = Math.sin(t * 30) * 0.15 * (1 - t); } }
      const lacLo = xungTai(bx0);
      c.save(); c.translate(bx0, V.ky + dy - Math.abs(lacLo) * 4); c.rotate(xo + lacLo * .21); binhGK(m, KIEU_LO[j], now, j); c.restore();
      HOP.push({ id: 'lo:' + j, x: bx0 - 14, y: V.ky - 40, w: 28, h: 42 });
    }
    // biển cảnh báo treo dây
    const bx = V.bb.x, byy = V.bb.y;
    HOP.push({ id: 'bienBao', x: bx - 32, y: byy - 42, w: 64, h: 70 });
    c.save(); if (DV.lacBien > tg) { c.translate(bx, byy - 40); c.rotate(Math.sin(tg * 18) * 0.35 * (DV.lacBien - tg)); c.translate(-bx, -(byy - 40)); }
    c.strokeStyle = '#2a1c12'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(bx - 22, byy - 22); c.lineTo(bx, byy - 40); c.lineTo(bx + 22, byy - 22); c.stroke();
    c.fillStyle = '#6b4a2c'; rr(bx - 30, byy - 24, 60, 50, 4); c.fill(); c.strokeStyle = '#21160d'; c.lineWidth = 2; c.stroke();
    c.strokeStyle = 'rgba(30,18,8,0.35)'; c.lineWidth = 1; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(bx - 26, byy - 15 + i * 11); c.lineTo(bx + 26, byy - 13 + i * 11); c.stroke(); }
    c.fillStyle = B.bien; c.strokeStyle = '#21160d'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(bx, byy - 17); c.lineTo(bx + 21, byy + 20); c.lineTo(bx - 21, byy + 20); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#21160d'; c.font = '700 24px "Cormorant Garamond", Georgia, serif'; c.textAlign = 'center'; c.fillText('!', bx, byy + 16);
    c.restore();
    c.fillStyle = '#c9a25a'; c.beginPath(); c.arc(bx, byy - 40, 2.6, 0, 7); c.fill();
    // tủ hút: cánh quạt trong lỗ thông gió
    const T = V.th;
    HOP.push({ id: 'tuHut', x: T.x, y: T.y, w: T.w, h: T.h });
    c.save(); c.translate(T.x + T.w / 2, T.y + 50); c.rotate(st.quat > 0 ? now * 18 : 0.3);
    c.fillStyle = '#c8834a'; for (let i = 0; i < 4; i++) { c.rotate(Math.PI / 2); c.beginPath(); c.ellipse(0, -7.5, 4, 8, 0, 0, 7); c.fill(); }
    c.fillStyle = '#2a1a0e'; c.beginPath(); c.arc(0, 0, 3, 0, 7); c.fill(); c.restore();
    if (st.quat > 0) { c.globalCompositeOperation = 'lighter'; c.globalAlpha = 0.7; c.drawImage(sprite('rgba(120,255,160,1)'), T.x + T.w - 16, T.y + 6, 12, 12); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; }
  }
  let trangAnh = null;
  function trangLuoiLiem() {
    if (trangAnh) return trangAnh;
    const o = document.createElement('canvas'); o.width = o.height = 64; const q = o.getContext('2d');
    q.fillStyle = '#f6e7b8'; q.beginPath(); q.arc(32, 32, 24, 0, 7); q.fill();
    q.globalCompositeOperation = 'destination-out'; q.beginPath(); q.arc(43, 25, 21, 0, 7); q.fill();
    trangAnh = o; return o;
  }
  function cuaSoGK(now, V) {
    const { x: wx, y: wy, w: ww, h: wh } = V.cs; const r = ww / 2, tx = wx + r;
    const vom = () => { c.beginPath(); c.moveTo(wx, wy + wh); c.lineTo(wx, wy + r); c.arc(tx, wy + r, r, Math.PI, 0); c.lineTo(wx + ww, wy + wh); c.closePath(); };
    HOP.push({ id: 'cuaSo', x: wx - 13, y: wy - 13, w: ww + 26, h: wh + 26 });
    c.save(); vom(); c.clip();
    const sk = c.createLinearGradient(0, wy, 0, wy + wh); sk.addColorStop(0, '#1b2050'); sk.addColorStop(0.5, '#463264'); sk.addColorStop(0.82, '#b4665c'); sk.addColorStop(1, '#eaa45e');
    c.fillStyle = sk; c.fillRect(wx, wy, ww, wh);
    for (let i = 0; i < 16; i++) { const sx = wx + hr(i * 3 + 1) * ww, sy = wy + hr(i * 5 + 2) * wh * 0.55; c.globalAlpha = 0.5 + 0.45 * Math.sin(now * (1.3 + hr(i) * 2.2) + i * 2.1); c.fillStyle = '#fff6d8'; c.fillRect(sx, sy, 1.7, 1.7); }
    c.globalAlpha = 1;
    const mx0 = wx + ww * 0.7, my0 = wy + wh * 0.28;
    c.globalCompositeOperation = 'lighter'; c.globalAlpha = 0.55; c.drawImage(sprite('rgba(255,236,190,1)'), mx0 - 34, my0 - 34, 68, 68); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
    c.drawImage(trangLuoiLiem(), mx0 - 13, my0 - 13, 26, 26);
    c.fillStyle = B.may; const mx = (now * 6) % (ww + 80) - 40;
    may(wx + mx, wy + wh * 0.5, 0.9); may(wx + ((mx + ww * 0.6) % (ww + 80)) - 40, wy + wh * 0.22, 0.6);
    // mái phố cổ
    c.fillStyle = '#18121f';
    const NHA = [[0, .8], [.07, .8], [.07, .71], [.13, .63], [.19, .71], [.19, .77], [.29, .77], [.29, .6], [.325, .5], [.36, .6], [.36, .75], [.47, .75], [.47, .67], [.55, .58], [.63, .67], [.63, .81], [.73, .81], [.73, .73], [.79, .67], [.85, .73], [.85, .79], [1, .79]];
    c.beginPath(); c.moveTo(wx, wy + wh); for (const [a, b] of NHA) c.lineTo(wx + a * ww, wy + b * wh); c.lineTo(wx + ww, wy + wh); c.closePath(); c.fill();
    c.fillStyle = '#ffc46a'; for (const [a, b] of [[.11, .75], [.32, .62], [.52, .71], [.555, .65], [.79, .76]]) { c.globalAlpha = 0.75 + 0.25 * Math.sin(now * 1.7 + a * 9); c.fillRect(wx + a * ww, wy + b * wh, 2.6, 3.2); }
    c.globalAlpha = 1;
    if (DV.chim >= 0) { const t = (tg - DV.chim) / 3; if (t > 1) DV.chim = -1; else { const bx = wx + t * (ww + 40) - 20, byc = wy + wh * 0.4 - Math.sin(t * 9) * 8; c.strokeStyle = '#120c16'; c.lineWidth = 2.5; const v = Math.sin(now * 20) * 5; c.beginPath(); c.moveTo(bx - 9, byc - v); c.quadraticCurveTo(bx - 4, byc - 4, bx, byc); c.quadraticCurveTo(bx + 4, byc - 4, bx + 9, byc - v); c.stroke(); } }
    // song kính hình thoi
    c.strokeStyle = 'rgba(22,15,10,0.85)'; c.lineWidth = 1.1;
    for (let k = -wh; k < ww + wh; k += 16) { c.beginPath(); c.moveTo(wx + k, wy); c.lineTo(wx + k - wh, wy + wh); c.moveTo(wx + k - wh, wy); c.lineTo(wx + k, wy + wh); c.stroke(); }
    c.fillStyle = 'rgba(255,255,255,0.05)'; c.beginPath(); c.moveTo(wx, wy + wh * 0.62); c.lineTo(wx + ww * 0.62, wy); c.lineTo(wx + ww * 0.8, wy); c.lineTo(wx, wy + wh * 0.88); c.closePath(); c.fill();
    if (st.canhCua > 0) { c.strokeStyle = 'rgba(235,235,255,0.75)'; c.lineWidth = 1.4; nut(wx + ww * 0.3, wy + wh * 0.4, 9); nut(wx + ww * 0.7, wy + wh * 0.7, 7); }
    c.restore();
    c.strokeStyle = '#21160d'; c.lineWidth = 4; c.beginPath(); c.moveTo(tx, wy + 3); c.lineTo(tx, wy + wh); c.moveTo(wx, wy + wh * 0.56); c.lineTo(wx + ww, wy + wh * 0.56); c.stroke();
    vom(); c.lineWidth = 3; c.stroke();
  }
  function binhGK(mau, kieu, now, j) {
    c.globalCompositeOperation = 'lighter'; c.globalAlpha = 0.32 + 0.1 * Math.sin(now * 2.1 + j * 1.3);
    c.drawImage(sprite(mau), -28, -48, 56, 56); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
    const than = () => {
      c.beginPath();
      if (kieu === 0) { c.moveTo(-3, -34); c.lineTo(3, -34); c.lineTo(3, -21); c.arc(0, -11, 11, -1.29, Math.PI + 1.29, false); c.lineTo(-3, -21); c.closePath(); }
      else if (kieu === 1) { rr(-10, -27, 20, 27, 3); }
      else if (kieu === 2) { c.moveTo(-4, -34); c.lineTo(4, -34); c.lineTo(4, -22); c.lineTo(12, 0); c.lineTo(-12, 0); c.lineTo(-4, -22); c.closePath(); }
      else { rr(-5, -36, 10, 36, 4); }
    };
    const muc = [-15, -17, -10, -23][kieu];
    than(); c.fillStyle = 'rgba(255,255,255,0.1)'; c.fill();
    c.save(); than(); c.clip(); c.fillStyle = mau; c.fillRect(-14, muc, 28, 40);
    c.globalCompositeOperation = 'lighter'; c.globalAlpha = 0.5; c.drawImage(sprite(mau), -12, muc - 2, 24, 24); c.restore();
    c.fillStyle = 'rgba(255,255,255,0.45)'; c.fillRect(-6, muc, 12, 1.4);
    than(); c.strokeStyle = 'rgba(245,232,205,0.75)'; c.lineWidth = 1.3; c.stroke();
    c.strokeStyle = 'rgba(255,255,255,0.55)'; c.lineWidth = 1.6; c.beginPath();
    if (kieu === 0) { c.arc(0, -11, 7.5, Math.PI * 1.1, Math.PI * 1.45); } else if (kieu === 1) { c.moveTo(-6.5, -22); c.lineTo(-6.5, -6); } else if (kieu === 2) { c.moveTo(-6, -12); c.lineTo(-2.4, -22); } else { c.moveTo(-2.2, -31); c.lineTo(-2.2, -8); }
    c.stroke();
    if (kieu === 1 || kieu === 3) { c.fillStyle = '#8a5a34'; c.fillRect(kieu === 1 ? -6.5 : -4, kieu === 1 ? -32 : -41, kieu === 1 ? 13 : 8, 5); }
  }
  function luaNenGK(x, y, k, now, i, manh) {
    const h = 22 * k, fy = y - h - 4 * k;
    const ch = 1 + Math.sin(now * 9 + i * 1.7) * 0.07 + Math.sin(now * 23 + i * 3.1) * 0.05;
    c.globalCompositeOperation = 'lighter';
    c.globalAlpha = (0.34 + Math.sin(now * 6.3 + i * 2.3) * 0.05) * manh;
    const R = 90 * k * ch; c.drawImage(sprite('rgba(255,166,70,1)'), x - R, fy - R * 0.85, R * 2, R * 2);
    c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
    c.save(); c.translate(x, fy); c.scale(1, ch); c.rotate(Math.sin(now * 5 + i) * 0.06 + xungTai(x) * 1.14);
    const g = c.createRadialGradient(0, -3.5 * k, 0, 0, -3.5 * k, 9 * k); g.addColorStop(0, '#fffbe8'); g.addColorStop(0.45, '#ffd45e'); g.addColorStop(1, 'rgba(255,120,30,0.15)');
    c.fillStyle = g; c.beginPath(); c.moveTo(0, -15 * k); c.quadraticCurveTo(5.2 * k, -5 * k, 0, 1.8 * k); c.quadraticCurveTo(-5.2 * k, -5 * k, 0, -15 * k); c.fill();
    c.restore();
  }
  function veBanGK(now) {
    const V = viTriGK();
    if (!banGK) banGK = lopTinh(veBanTinhGK);
    c.drawImage(banGK, -20, -20, VW + 40, VH + 40);
    V.nen.forEach(([nx, ny, k], i) => luaNenGK(nx, ny, k, now, i, 1));
    c.fillStyle = 'rgba(255,226,170,0.5)';
    for (let i = 0; i < 16; i++) { const t = (now * (0.012 + hr(i) * 0.02) + hr(i * 7)) % 1; const x = VW * (0.2 + hr(i * 3) * 0.6) + Math.sin(now * 0.6 + i) * 14, y = V.by - t * V.by * 0.8; c.globalAlpha = Math.sin(t * Math.PI) * 0.5; c.fillRect(x, y, 1.4, 1.4); }
    c.globalAlpha = 1;
  }
  function veSangToiGK(now) { // tắt đèn: nến và bình vẫn le lói
    const V = viTriGK();
    c.globalCompositeOperation = 'lighter';
    for (let j = 0; j < 10; j++) { c.globalAlpha = (0.3 + 0.1 * Math.sin(now * 2.1 + j * 1.3)) * toi; c.drawImage(sprite(B.lo[j < 5 ? j : (j - 3) % 5]), V.lo[j] - 26, V.ky - 46, 52, 52); }
    c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
    V.nen.forEach(([nx, ny, k], i) => luaNenGK(nx, ny, k, now, i, 0.55 * toi));
  }

  function veBan(now) {
    if (B.giaKim) { veBanGK(now); return; }
    const by = benY();
    c.fillStyle = B.banTren; c.fillRect(-20, by, VW + 40, 20);
    c.fillStyle = B.banVien; c.fillRect(-20, by, VW + 40, 5);
    const g = c.createLinearGradient(0, by + 20, 0, VH);
    g.addColorStop(0, B.ban1); g.addColorStop(1, B.ban2);
    c.fillStyle = g; c.fillRect(-20, by + 20, VW + 40, VH - by);
    if (B.khac) { c.fillStyle = B.vien; c.fillRect(-20, by + 19, VW + 40, 1.5); c.globalAlpha = 0.5; c.fillStyle = khacVan(); c.fillRect(-20, by + 20, VW + 40, VH - by); c.globalAlpha = 1; }
    c.fillStyle = B.banSang;
    const n = Math.max(2, Math.floor(VW / 190));
    for (let i = 0; i < n; i++) { const x = (i + 0.5) * VW / n; rr(x - 36, by + 40, 72, 10, 5); c.fill(); }
  }

  function veDoVat(now) {
    const x = cx(), gy = giaY(), by = benY();
    // giá ba chân
    c.strokeStyle = B.giaBaChan; c.lineWidth = 5; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x - 62, gy + 2); c.lineTo(x + 62, gy + 2); c.stroke();
    c.beginPath(); c.moveTo(x - 52, gy + 2); c.lineTo(x - 72, by); c.moveTo(x + 52, gy + 2); c.lineTo(x + 72, by); c.moveTo(x, gy + 2); c.lineTo(x, by - 2); c.stroke();
    // đèn khí
    if (st.lua) {
      c.fillStyle = B.den1; rr(x - 13, by - 34, 26, 34, 4); c.fill(); if (B.giaKim) { c.fillStyle = 'rgba(255,230,170,0.35)'; c.fillRect(x - 9, by - 30, 3, 26); }
      c.fillStyle = B.den2; c.fillRect(x - 18, by - 6, 36, 6);
      const fl = 1 + Math.sin(now * 40) * 0.08;
      c.globalCompositeOperation = 'lighter';
      c.drawImage(sprite('rgba(80,140,255,0.9)'), x - 16, by - 34 - 32 * fl, 32, 40 * fl);
      c.drawImage(sprite('rgba(170,220,255,0.9)'), x - 8, by - 34 - 18 * fl, 16, 22 * fl);
      c.globalCompositeOperation = 'source-over';
    }
    // chất đang rơi
    for (const d of st.dangRoi) {
      c.fillStyle = d.mau; c.strokeStyle = '#2a1c12'; c.lineWidth = 2;
      if (d.loai === 'long') { c.globalAlpha = 0.9; c.fillRect(d.x - 4, d.y - 40, 8, 40); c.globalAlpha = 1; }
      else if (d.loai === 'khi') { c.beginPath(); c.ellipse(d.x, d.y, 16, 20, 0, 0, 7); c.fill(); c.stroke(); }
      else { c.beginPath(); c.arc(d.x, d.y, d.loai === 'bot' ? 7 : 9, 0, 7); c.fill(); c.stroke(); }
    }
    if (st.binhVo) return;
    veBinh(now);
    // cột than
    if (st.cot) { const k = st.cot; c.fillStyle = '#1d1a1f'; const top = miengY() - k.h; c.beginPath(); c.moveTo(x - 40, miengY() + 10); for (let i = 0; i <= 10; i++) { const yy = miengY() - (k.h * i) / 10; c.lineTo(x - 34 - Math.sin(i * 1.7 + k.h * 0.02) * 9, yy); } c.quadraticCurveTo(x, top - 26, x + 34, top); for (let i = 10; i >= 0; i--) { const yy = miengY() - (k.h * i) / 10; c.lineTo(x + 34 + Math.sin(i * 2.1 + k.h * 0.03) * 9, yy); } c.closePath(); c.fill(); c.fillStyle = 'rgba(255,255,255,0.08)'; for (let i = 0; i < 12; i++) { c.beginPath(); c.arc(x + Math.sin(i * 3.1) * 22, miengY() - (i / 12) * k.h, 4, 0, 7); c.fill(); } }
    if (st.ran) { const r = st.ran; c.strokeStyle = r.mau || '#1d1a1f'; c.lineWidth = 18; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, gy - 10); for (let i = 1; i <= 20; i++) { const t = (i / 20) * r.dai; c.lineTo(x + Math.sin(t * 0.04 + now * 0.5) * 28 * (i / 20), gy - 10 - t); } c.stroke(); c.lineWidth = 3; c.strokeStyle = 'rgba(255,255,255,0.15)'; c.stroke(); }
    if (st.chan > 0) { const a = Math.min(1, st.chan * 2); c.globalAlpha = a; c.fillStyle = '#ff2a4a'; const w = 300; rr(x - w / 2, by - 150, w, 150, 14); c.fill(); c.fillStyle = '#fff'; c.font = '800 16px "Baloo 2", system-ui'; c.textAlign = 'center'; c.fillText('CHĂN CHỐNG CHÁY', x, by - 70); c.globalAlpha = 1; }
    if (st.lau > 0) { const mx = x + Math.sin(now * 9) * 150; c.strokeStyle = '#8a5a2b'; c.lineWidth = 7; c.beginPath(); c.moveTo(mx + 60, by - 160); c.lineTo(mx, by - 8); c.stroke(); c.fillStyle = '#2ec4f1'; rr(mx - 34, by - 14, 68, 14, 5); c.fill(); }
  }
  // Ánh hắt đổi theo số hạt đang cháy và màu chất lỏng, chiếu lên vân gỗ và tường.
  function hatSang() {
    const x = cx(), by = benY(), h = nhietLua;
    const nuoc = !st.binhVo && st.muc > .06;
    if (!nuoc && h < .01 && !st.lua) return;
    const mau = h > .1 ? '#ff8625' : st.sang > .05 ? st.mauSang : nuoc ? st.mau : '#5dbeff';
    const cuong = Math.min(.9, h * .83 + st.sang * .6 + (st.lua ? .12 : 0) + (nuoc ? .12 * st.muc : 0));
    c.save();
    c.globalCompositeOperation = 'lighter';
    function vetSang(y, w, r, a) {
      const g = c.createRadialGradient(0, 0, 0, 0, 0, 1);
      g.addColorStop(0, mau); g.addColorStop(1, 'transparent');
      c.save(); c.translate(x, y); c.scale(w, r); c.fillStyle = g; c.globalAlpha = a;
      c.fillRect(-1, -1, 2, 2); c.restore();
    }
    vetSang(giaY() - 48 - h * 79, 170 + 240 * cuong, 135 + 165 * cuong, cuong * .41);
    vetSang(by + 4, 148 + 240 * cuong, 13 + cuong * 5, .11 + cuong * .59);
    if (st.lua) {
      c.globalAlpha = .44; c.drawImage(sprite('#469eee'), x - 83, by - 93, 166, 120);
    }
    c.globalCompositeOperation = 'source-over';
    for (const d of [-1, 1]) {
      c.fillStyle = 'rgba(23,10,4,.49)';
      c.beginPath(); c.moveTo(x + 68*d, by); c.lineTo(x + 76*d, by);
      c.lineTo(x + (112 + cuong * 40)*d, by + 9); c.lineTo(x + 105*d, by + 9); c.fill();
    }
    c.restore();
  }

  function veBinh(now) {
    const x = cx(), gy = giaY(); const { w, h } = kichBinh();
    const top = gy - h;
    // dung dịch
    if (st.muc > 0.01) {
      const ly = mucY();
      c.save(); duongBinh(x, gy, w, h); c.clip();
      const t = tg - matNuoc;
      const a = giamDong.matches ? 0 : Math.min((gy - ly) * .38, 8 * Math.exp(-2.7 * t) + (st.lua ? .68 : .13));
      const song = (u) => ly + a * (Math.cos(t * 16 - u * 6) * .7 + Math.sin(t * 11 + u * 4) * .3) - 2.6 * u ** 8;
      c.beginPath(); c.moveTo(x - w/2, song(-1));
      for (let j = 1; j <= 28; j++) {
        const u = j / 14 - 1;
        c.lineTo(x + u * w / 2, song(u));
      }
      c.strokeStyle = '#fff7dccc'; c.lineWidth = 2.75; c.stroke();
      c.lineTo(x + w/2, gy + 2); c.lineTo(x - w/2, gy + 2); c.closePath();
      c.fillStyle = st.mau; c.fill(); c.clip();
      // Vệt màu tách đôi sau khi chạm đáy. Hai dòng đối lưu cuộn lên dọc thành.
      if (vetMau && !giamDong.matches) {
        const f = (tg - vetMau.bd) / 1.2;
        c.save(); c.fillStyle = c.strokeStyle = vetMau.mau;
        c.globalAlpha = .78 * Math.sin(Math.PI * Math.min(1, f));
        for (let i = 0; i < 6; i++) {
          const d = i%2 ? 1 : -1, p = Math.min(1, f * (1.16 + i*.064));
          const roi = Math.min(1, p*2.3), lan = Math.max(0, (p-.4)/.6);
          const x0 = x + 4*Math.sin(i*2.1), z = d*(.21 + i*.048)*w;
          const xx = x0 + z*lan, yy = ly + (gy-ly-3) * (roi - .77 * lan*lan);
          c.lineWidth = 3 + 8*p;
          c.beginPath(); c.moveTo(x0,ly-5);
          c.bezierCurveTo(x0 - d*6,ly+10,x0+z*lan*1.18,ly+(gy-ly)*roi*1.45,xx,yy);
          c.stroke();
          c.beginPath(); c.ellipse(xx,yy,3+7*p,3+4*p,-d*lan,0,Math.PI*2); c.fill();
        }
        c.restore();
      }
      const day = c.createLinearGradient(0,ly,0,gy);
      day.addColorStop(0,'rgba(255,255,238,.36)'); day.addColorStop(.24,'rgba(255,255,255,0)');
      day.addColorStop(.88,'rgba(20,6,28,.32)'); day.addColorStop(1,'rgba(255,244,167,.16)');
      c.fillStyle = day; c.fillRect(x-w/2,ly-12,w,gy-ly+13);
      if (t < 1.3 && !giamDong.matches && gy - ly > 15) {
        c.strokeStyle = 'rgba(255,255,230,' + (.55 * Math.exp(-2*t)) + ')'; c.lineWidth = 1.25;
        c.beginPath(); c.ellipse(x, ly + 1, Math.min(.49*w, t*96), .06*w, 0, 0, 6.284); c.stroke();
      }
      if (st.lua && !st.binhVo && gy - ly > 14) {
        c.strokeStyle = 'rgba(255,245,222,.45)'; c.lineWidth = .85;
        for(let i = 1; i <= 13; i++) {
          const f = (tg * (.47 + ngau(i)*.43) + ngau(i*31)) % 1;
          const xx = x + (ngau(i*23)-.5) * w * .64 + 2.4*Math.sin(f*7+i);
          c.beginPath(); c.arc(xx, gy - 3 - f*(gy-ly-4), .4 + f*1.9, 0, 6.284); c.stroke();
        }
      }
      if (st.sang > 0.05) { c.globalCompositeOperation = 'lighter'; c.globalAlpha = st.sang; c.drawImage(sprite(st.mauSang), x - w, ly - 20, w * 2, gy - ly + 40); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; }
      c.restore();
    }
    // thủy tinh
    duongBinh(x, gy, w, h);
    const glass = c.createLinearGradient(x - w/2, 0, x + w/2, 0);
    for (const [at, col] of [[0,'#25171d69'],[.04,'#f7eee999'],[.12,'#e1f3ff38'],[.32,'#fffdeb12'],[.68,'#ccd9ff09'],[.87,'#e6ede328'],[.95,'#fff5b254'],[1,'#18100f66']]) glass.addColorStop(at,col);
    c.fillStyle = glass; c.fill();
    c.strokeStyle = B.vienBinh; c.lineWidth = B.giaKim ? 2.5 : 3.5; c.stroke();
    c.save(); c.clip();
    c.strokeStyle = 'rgba(255,255,255,0.8)'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(x - w / 2 + 12, top + 20); c.lineTo(x - w / 2 + 12, gy - 18); c.stroke();
    c.restore();
    if (st.binh === 'coc') {
      c.strokeStyle = '#fff6ddc9'; c.lineWidth = 1.6;
      c.beginPath(); c.ellipse(x,top,w/2+6,4.5,0,0,6.284); c.stroke();
      c.strokeStyle = '#fff3ce94'; c.lineWidth = 1;
      c.beginPath(); c.ellipse(x,gy-6,w/2-3,4,0,0,6.284); c.stroke();
      c.beginPath();
      for(let i=1;i<16;i++) {
        if (i%4===0) continue;
        const yy=gy-h*i/17.6;
        c.moveTo(x+w/2-12,yy); c.lineTo(x+w/2-6,yy);
      }
      c.stroke();
    }
    if (st.binh === 'coc') { c.strokeStyle = B.vachBinh; c.lineWidth = 2; for (let i = 1; i < 4; i++) { const yy = gy - (h * i) / 4.4; c.beginPath(); c.moveTo(x + w / 2 - 22, yy); c.lineTo(x + w / 2 - 6, yy); c.stroke(); } }
  }
  function duongBinh(x, gy, w, h) {
    const top = gy - h; c.beginPath();
    if (st.binh === 'chai') { c.moveTo(x - 12, top); c.lineTo(x + 12, top); c.lineTo(x + 12, top + 40); c.quadraticCurveTo(x + w / 2, top + 55, x + w / 2, top + 80); c.lineTo(x + w / 2, gy - 8); c.quadraticCurveTo(x + w / 2, gy, x + w / 2 - 8, gy); c.lineTo(x - w / 2 + 8, gy); c.quadraticCurveTo(x - w / 2, gy, x - w / 2, gy - 8); c.lineTo(x - w / 2, top + 80); c.quadraticCurveTo(x - w / 2, top + 55, x - 12, top + 40); c.closePath(); return; }
    if (st.binh === 'dia') { c.moveTo(x - w / 2, top); c.lineTo(x + w / 2, top); c.lineTo(x + w / 2 - 8, gy); c.lineTo(x - w / 2 + 8, gy); c.closePath(); return; }
    c.moveTo(x - w / 2 - 6, top); c.lineTo(x + w / 2 + 6, top); c.lineTo(x + w / 2, top + 8); c.lineTo(x + w / 2, gy - 10); c.quadraticCurveTo(x + w / 2, gy, x + w / 2 - 10, gy); c.lineTo(x - w / 2 + 10, gy); c.quadraticCurveTo(x - w / 2, gy, x - w / 2, gy - 10); c.lineTo(x - w / 2, top + 8); c.closePath();
  }

  function mauLua(t) { // t: 0 (mới) → 1 (tàn)
    if (t < 0.12) return 'rgba(255,246,170,1)';
    if (t < 0.35) return 'rgba(255,200,30,1)';
    if (t < 0.6) return 'rgba(255,120,10,1)';
    if (t < 0.85) return 'rgba(235,45,35,1)';
    return 'rgba(90,60,80,1)';
  }
  /* ---------- chất liệu vẽ (đợt 6): sprite vẽ sẵn, dùng lại mỗi khung ---------- */
  const KHO = new Map();
  function rgba(m, a) { const p = docMau(m); return `rgba(${p[0] | 0},${p[1] | 0},${p[2] | 0},${a})`; }
  function nhoVe(khoa, w, h, fn) {
    let k = KHO.get(khoa); if (k) return k;
    if (KHO.size > 220) KHO.clear();
    k = document.createElement('canvas'); k.width = w; k.height = h; fn(k.getContext('2d')); KHO.set(khoa, k); return k;
  }
  const ngau = (i) => { const x = Math.sin(i * 91.7 + 47.3) * 24634.6345; return x - Math.floor(x); };
  // bong bóng: màng mỏng, viền sẫm, hai đốm phản quang
  function bongBong(mau) {
    return nhoVe('bb' + mau, 64, 64, (q) => {
      const g = q.createRadialGradient(26, 24, 2, 32, 32, 30);
      g.addColorStop(0, rgba(mau, 0.95)); g.addColorStop(0.55, rgba(mau, 0.55)); g.addColorStop(0.9, rgba(mau, 0.8)); g.addColorStop(1, rgba(mau, 0.15));
      q.fillStyle = g; q.beginPath(); q.arc(32, 32, 30, 0, 7); q.fill();
      q.strokeStyle = 'rgba(120,86,52,0.55)'; q.lineWidth = 2; q.beginPath(); q.arc(32, 32, 29, 0, 7); q.stroke();
      q.strokeStyle = 'rgba(150,108,66,0.35)'; q.lineWidth = 4; q.beginPath(); q.arc(32, 32, 25, 0.35, 2.3); q.stroke();
      q.fillStyle = 'rgba(255,255,255,0.95)'; q.beginPath(); q.ellipse(22, 20, 8, 5, -0.7, 0, 7); q.fill();
      q.fillStyle = 'rgba(255,214,150,0.8)'; q.beginPath(); q.arc(44, 42, 3, 0, 7); q.fill();
    });
  }
  // cuộn khói: nhiều đám mềm chồng nhau, mỗi màu 3 dáng
  function cuonKhoi(mau, v) {
    return nhoVe('kh' + mau + v, 128, 128, (q) => {
      for (let i = 0; i < 26; i++) {
        const a = ngau(i + v * 50) * 6.28, d = Math.sqrt(ngau(i * 3 + v)) * 36, r = 12 + ngau(i * 7 + v) * 18;
        const x = 64 + Math.cos(a) * d, y = 64 + Math.sin(a) * d, sang = (y - 64) < 0 ? 1.02 : 0.7;
        const p = docMau(mau), m = `${Math.min(255, p[0] * sang) | 0},${Math.min(255, p[1] * sang) | 0},${Math.min(255, p[2] * sang) | 0}`;
        const g = q.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, `rgba(${m},0.5)`); g.addColorStop(0.6, `rgba(${m},0.22)`); g.addColorStop(1, `rgba(${m},0)`);
        q.fillStyle = g; q.beginPath(); q.arc(x, y, r, 0, 7); q.fill();
      }
    });
  }
  // lưỡi lửa: giọt nước ngược nhiều lớp, lõi sáng
  function luoiLua(mau, v) {
    return nhoVe('lu' + mau + v, 40, 80, (q) => {
      q.scale(0.625, 0.625);
      const lech = (v - 1) * 9;
      for (let i = 0; i < 9; i++) {
        const k = 1 - i * 0.095, w = 27 * k, day = 118 - i * 2, dinh = day - 112 * k;
        q.fillStyle = rgba(mau, 0.09 + i * 0.016);
        q.beginPath(); q.moveTo(32 + lech * k, dinh);
        q.bezierCurveTo(32 + w * 0.15, dinh + 34 * k, 32 + w, day - 42 * k, 32 + w * 0.72, day - 18 * k);
        q.bezierCurveTo(32 + w * 0.45, day + 6, 32 - w * 0.45, day + 6, 32 - w * 0.72, day - 18 * k);
        q.bezierCurveTo(32 - w, day - 42 * k, 32 - w * 0.25 + lech, dinh + 40 * k, 32 + lech * k, dinh); q.fill();
      }
    });
  }

  function veHat(cong) {
    let i = 0;
    for (const p of P) {
      if (!!p.cong !== cong) continue;
      const t = p.tuoi / p.song;
      if (p.v == null) p.v = (Math.random() * 997) | 0;
      if (cong) c.globalCompositeOperation = 'lighter';
      if (p.kieu === 'lua') {
        const r = p.co + p.lon * t * 0.75;
        const m = p.mau && t < 0.6 ? p.mau : mauLua(t);
        c.globalCompositeOperation = t < 0.82 ? 'lighter' : 'source-over';
        c.globalAlpha = Math.min(1, (1 - t) * 1.2) * (t < 0.12 ? 0.3 : 0.46);
        const rong = r * (1.5 - t * 0.5), cao = r * (3.1 - t);
        const nghieng = Math.max(-0.7, Math.min(0.7, p.vx * 0.0045)), anh = luoiLua(m, p.v % 3);
        const lac = Math.sin(tg * 11 + p.v) * rong * 0.07;
        if (Math.abs(nghieng) < 0.22) c.drawImage(anh, p.x - rong / 2 + lac, p.y - cao * 0.72, rong, cao);
        else { c.save(); c.translate(p.x, p.y); c.rotate(nghieng); c.drawImage(anh, -rong / 2, -cao * 0.72, rong, cao); c.restore(); }
        if (p.v % 9 === 0 && t > 0.3) { c.globalAlpha = 1 - t; c.fillStyle = '#ffd27a'; c.fillRect(p.x + Math.sin(tg * 7 + p.v) * 14, p.y - r * 1.8 - t * 30, 2.2, 2.2); }
      } else if (p.kieu === 'mem') {
        const r = p.co + p.lon * t; c.globalAlpha = (1 - t) * p.mo;
        if (p.khoi) {
          c.globalAlpha = Math.min(1, (1 - t) * p.mo * 1.5) * Math.min(1, 0.3 + t * 4);
          c.drawImage(cuonKhoi(p.mau, p.v % 3), p.x - r * 1.15, p.y - r * 1.15, r * 2.3, r * 2.3);
        } else c.drawImage(sprite(p.mau), p.x - r, p.y - r, r * 2, r * 2);
      } else if (p.kieu === 'tia') {
        c.globalCompositeOperation = 'lighter'; c.lineCap = 'round';
        const dx = p.vx * 0.045, dy = p.vy * 0.045;
        c.strokeStyle = p.mau; c.globalAlpha = (1 - t) * 0.3; c.lineWidth = p.co * 2.4;
        c.beginPath(); c.moveTo(p.x, p.y); c.lineTo(p.x - dx * 0.6, p.y - dy * 0.6); c.stroke();
        c.globalAlpha = 1 - t; c.lineWidth = p.co * 0.55; c.beginPath(); c.moveTo(p.x, p.y); c.lineTo(p.x - dx, p.y - dy); c.stroke();
        c.lineCap = 'butt';
      } else if (p.kieu === 'giot') {
        c.globalAlpha = Math.min(1, (1 - t) * 2) * 0.92; c.fillStyle = p.mau;
        const dai = 1 + Math.min(1.3, Math.hypot(p.vx, p.vy) / 420);
        c.save(); c.translate(p.x, p.y); c.rotate(Math.atan2(p.vy, p.vx));
        c.beginPath(); c.ellipse(0, 0, p.co * dai, p.co * 0.82, 0, 0, 7); c.fill();
        c.fillStyle = 'rgba(255,248,230,0.75)'; c.beginPath(); c.arc(p.co * dai * 0.35, -p.co * 0.25, p.co * 0.24, 0, 7); c.fill(); c.restore();
      } else if (p.kieu === 'manh') {
        c.globalAlpha = Math.min(1, (1 - t) * 3); c.save(); c.translate(p.x, p.y); c.rotate(p.xoay);
        c.fillStyle = 'rgba(214,236,232,0.45)'; c.strokeStyle = 'rgba(255,244,220,0.85)'; c.lineWidth = 1;
        c.beginPath(); c.moveTo(-p.co, -p.co * 0.4); c.lineTo(p.co, -p.co * 0.7); c.lineTo(p.co * 0.2, p.co); c.closePath(); c.fill(); c.stroke(); c.restore();
      } else if (p.kieu === 'botRoi' || p.kieu === 'bot') {
        const r = p.co * 1.08; c.globalAlpha = Math.min(1, (1 - t) * 3) * 0.95;
        c.drawImage(bongBong(p.mau), p.x - r, p.y - r, r * 2, r * 2);
      } else if (p.kieu === 'sao') {
        // quả cầu lửa: lõi chói + các lưỡi lửa tỏa ra
        const e = 1 - Math.pow(1 - Math.min(1, t * 2.2), 3);
        const r = p.co + p.lon * e, a = t < 0.4 ? 1 : Math.max(0, (1 - t) / 0.6);
        c.globalCompositeOperation = 'lighter';
        const n = p.diem.length;
        for (let k = 0; k < n; k++) {
          const g = (k / n) * 6.283 + p.xoay, d = r * p.diem[k];
          c.save(); c.translate(p.x, p.y); c.rotate(g + 1.571); c.globalAlpha = a * 0.7;
          c.drawImage(luoiLua(k % 3 ? (p.mau2 || '#ff8a1f') : (p.mau1 || '#e0361f'), k % 3), -d * 0.28, -d * 1.12, d * 0.56, d * 1.05); c.restore();
        }
        const gr = c.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 0.8);
        gr.addColorStop(0, 'rgba(255,252,232,1)'); gr.addColorStop(0.3, 'rgba(255,214,110,0.85)'); gr.addColorStop(0.65, 'rgba(236,104,30,0.4)'); gr.addColorStop(1, 'rgba(160,30,10,0)');
        c.globalAlpha = a * 0.8; c.fillStyle = gr; c.beginPath(); c.arc(p.x, p.y, r * 0.8, 0, 7); c.fill();
      } else if (p.kieu === 'vong') {
        const r = p.co + p.lon * Math.sqrt(t); c.strokeStyle = p.mau;
        c.globalAlpha = (1 - t) * 0.25; c.lineWidth = p.day * 2.2 * (1 - t) + 2; c.beginPath(); c.arc(p.x, p.y, r, 0, 7); c.stroke();
        c.globalAlpha = (1 - t) * 0.75; c.lineWidth = p.day * 0.35 * (1 - t) + 0.8; c.beginPath(); c.arc(p.x, p.y, r, 0, 7); c.stroke();
      }
      c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
    }
  }
  // đống bọt: khối kem nền + hàng trăm bong bóng nhỏ to, phồng từ giữa bàn lan ra
  const HAT_BOT = Array.from({ length: 520 }, (_, i) => ({ u: ngau(i) * 2 - 1, v: Math.sqrt(ngau(i + 900)), r: 2.6 + Math.pow(ngau(i + 1800), 3) * 12, m: ['#fffaf0', '#f6ead2', '#fff3dc', '#eef0e6'][i % 4], f: ngau(i + 2700) * 6.28 }))
    .sort((a, b) => b.v - a.v);
  function veBotDong(now) {
    if (st.botDong < 0.01) return;
    const by = benY() + 4, k = st.botDong, x0 = cx();
    const nua = Math.min(VW * 0.56, 90 + k * VW * 0.5), cao = 14 + k * 108;
    const dinh = (u) => cao * Math.pow(Math.max(0, 1 - u * u), 0.7) * (0.86 + 0.14 * Math.sin(u * 11 + 1.3) + 0.08 * Math.sin(u * 23));
    c.save();
    const g = c.createLinearGradient(0, by - cao, 0, by + 6);
    g.addColorStop(0, 'rgba(255,248,232,0.9)'); g.addColorStop(0.6, 'rgba(232,212,178,0.92)'); g.addColorStop(1, 'rgba(160,122,84,0.9)');
    c.fillStyle = g; c.beginPath(); c.moveTo(x0 - nua, by);
    for (let i = 0; i <= 40; i++) { const u = i / 20 - 1; c.lineTo(x0 + u * nua, by - dinh(u) * 0.86); }
    c.lineTo(x0 + nua, by); c.quadraticCurveTo(x0, by + 12, x0 - nua, by); c.fill();
    for (const h of HAT_BOT) {
      const r = h.r * (0.55 + k * 0.6);
      const x = x0 + h.u * nua, y = by - dinh(h.u) * h.v + Math.sin(now * 1.6 + h.f) * 1.1;
      c.globalAlpha = 0.96; c.drawImage(bongBong(h.m), x - r, y - r, r * 2, r * 2);
    }
    c.restore();
  }
  function veSang() {
    const x = cx(), y = mucY() + 20;
    c.globalCompositeOperation = 'lighter'; c.globalAlpha = st.sang;
    c.drawImage(sprite(st.mauSang), x - 220, y - 200, 440, 400);
    c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
  }
  function veChu() {
    const AM = { '#8be33d': '#d4e69a', '#ff2a4a': '#ff8a5c', '#ff4f8b': '#ffb27a', '#2ec4f1': '#bfe3ec', '#ffd23f': '#ffd98a' };
    for (const t of CHU) {
      const k = t.tuoi / t.song;
      const bump = k < 0.2 ? 0.7 + (k / 0.2) * 0.3 : 1 + (k - 0.2) * 0.06;
      c.save(); c.translate(t.x, t.y - k * 26); c.rotate(t.goc * 0.4); c.scale(bump, bump);
      c.globalAlpha = k > 0.7 ? (1 - k) / 0.3 : Math.min(1, k * 8);
      c.font = `italic 700 ${t.co * 0.96}px "Cormorant Garamond", Georgia, serif`; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.lineJoin = 'round'; c.lineWidth = t.co * 0.13; c.strokeStyle = 'rgba(38,20,8,0.92)'; c.strokeText(t.text, 0, 0);
      const g = c.createLinearGradient(0, -t.co * 0.45, 0, t.co * 0.45), m = AM[t.mau] || t.mau;
      g.addColorStop(0, '#fff6dc'); g.addColorStop(0.55, m); g.addColorStop(1, m);
      c.fillStyle = g; c.fillText(t.text, 0, 0);
      c.restore();
    }
    c.globalAlpha = 1;
  }
  function veGiotMan() {
    for (const g of giotMan) {
      const a = Math.min(1, (g.song - g.tuoi) / 1.2) * 0.85;
      c.globalAlpha = a; c.fillStyle = g.mau;
      c.beginPath(); c.ellipse(g.x, g.y, g.r, g.r * 1.15, 0, 0, 7); c.fill();
      c.fillRect(g.x - g.r * 0.25, g.y - g.vet, g.r * 0.5, g.vet);
      c.fillStyle = 'rgba(255,255,255,0.6)'; c.beginPath(); c.arc(g.x - g.r * 0.35, g.y - g.r * 0.35, g.r * 0.25, 0, 7); c.fill();
    }
    c.globalAlpha = 1;
  }
  function veVoiRuaMat(now) {
    for (const xx of [cw * 0.38, cw * 0.62]) {
      for (let i = 0; i < 14; i++) { const t = ((now * 2 + i / 14) % 1); c.fillStyle = `rgba(120,210,255,${0.8 - t * 0.6})`; c.beginPath(); c.arc(xx + Math.sin(i) * 6, ch - t * ch * 0.6, 10 + t * 16, 0, 7); c.fill(); }
    }
  }
  function veMua(now) {
    c.strokeStyle = 'rgba(120,200,255,0.75)'; c.lineWidth = 2;
    for (let i = 0; i < 90; i++) { const x = (i * 53.7) % cw; const y = ((now * 900 + i * 71) % (ch + 40)) - 20; c.beginPath(); c.moveTo(x, y); c.lineTo(x - 3, y + 18); c.stroke(); }
  }

  /* ---------- vết bẩn lâu dài ---------- */
  function vetBoHong(x, y, r) { const g = vc.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, 'rgba(30,22,30,0.55)'); g.addColorStop(1, 'rgba(30,22,30,0)'); vc.fillStyle = g; vc.beginPath(); vc.arc(x, y, r, 0, 7); vc.fill(); }
  function vetGiot(x, y, r, mau) { vc.fillStyle = mau; vc.globalAlpha = 0.7; vc.beginPath(); vc.arc(x, y, r * 1.6, 0, 7); vc.fill(); vc.globalAlpha = 1; }
  function vetLo(x, y) { vc.fillStyle = '#1a1020'; vc.beginPath(); vc.ellipse(x, y + 4, 34, 9, 0, 0, 7); vc.fill(); const g = vc.createRadialGradient(x, y + 4, 0, x, y + 4, 40); g.addColorStop(0, 'rgba(255,120,20,0.7)'); g.addColorStop(1, 'rgba(255,120,20,0)'); vc.fillStyle = g; vc.beginPath(); vc.arc(x, y + 4, 40, 0, 7); vc.fill(); }

  /* ---------- tiện ích hiệu ứng ---------- */
  function no(x, y, p, o = {}) {
    const k = Math.min(p * heSo, 6.5);
    vaCham = tg; nguonX = x; lucXung = Math.min(1.35, k * .29); matNuoc = tg;
    rung = Math.max(rung, 5 + k * 5);
    if (k >= 2) { chop = Math.min(1, 0.3 + k * 0.12); mauChop = o.chop || '#fff7d6'; }
    vongSong(x, y, { lon: 160 + k * 110, day: 6 + k * 3 });
    hat({ x, y, kieu: 'sao', co: 20, lon: 70 + k * 45, song: 0.38 + k * 0.05, xoay: R(0, 6), diem: Array.from({ length: 11 + Math.round(k) }, () => R(0.75, 1.15)), mau1: o.sao1, mau2: o.sao2 });
    if (k >= 3) hen(0.06, () => vongSong(x, y, { lon: 120 + k * 90, mau: 'rgba(255,210,80,0.9)', day: 8 }));
    lua(x, y, Math.round(40 + k * 45), { rong: 14 + k * 6, tan: 2 + k * 0.8, manh: 1 + k * 0.45, to: 1 + k * 0.25, mau: o.mau, dai: 1 + k * 0.1 });
    tiaLua(x, y, Math.round(30 + k * 40), { manh: 0.8 + k * 0.25, mau: o.tia || '#ffe9a0' });
    khoi(x, y - 30, Math.round(6 + k * 6), { rong: 30 + k * 12, tan: 2.5, manh: 1.4, to: 1 + k * 0.2, mau: '#6b6170', dai: 1.2 });
    nong = Math.max(nong, 0.4 + k * 0.1);
    if (k >= 3) { vetBoHong(x + R(-60, 60), miengY() - R(60, 160), 60 + k * 14); }
    if (k >= 5) { vetBoHong(x, 10, 160); vetBoHong(x - 120, 30, 90); vetBoHong(x + 140, 20, 100); }
    AmThanh.no(p);
  }
  function chuNo(p) {
    const cau = p >= 6 ? ['ĐÙÙÙNG!!!', 'BÙÙÙM!!!'] : p >= 4 ? ['BÙM!!', 'ĐÙNG!!', 'ẦM!!'] : p >= 2 ? ['BÙM!', 'ĐÙNG!', 'PHỪNG!'] : ['BỤP!', 'XÈO!', 'PỐP!'];
    chu(cau[Math.floor(Math.random() * cau.length)], { co: 44 + Math.min(p, 7) * 13, mau: ['#ffd98a', '#ffb27a', '#ff8a5c'][Math.floor(Math.random() * 3)] });
  }

  /* ---------- kịch bản hiệu ứng: trả về số giây cần chờ ---------- */
  const FX = {
    kiem(fx) {
      const x = cx(), y = mucY(), p = fx.p;
      const thoiGianChay = p >= 5 ? 0.35 : p >= 4 ? 0.7 : p >= 3 ? 1.6 : 2.4;
      // viên kim loại chạy vòng trên mặt nước
      phat(thoiGianChay, (dt, k) => {
        const a = tg * (6 + p * 2); const vx = x + Math.cos(a) * 34 * (1 - k * 0.3);
        if (Math.random() < 0.7) khoi(vx, y - 4, 1, { rong: 3, to: 0.4, mau: '#ffffff', mo: 0.5, manh: 0.6 });
        if (Math.random() < 0.3 + p * 0.1) tiaLua(vx, y - 2, 1, { goc: -Math.PI / 2, xoe: 0.9, manh: 0.4, mau: fx.mau });
        if (p >= 2 && Math.random() < 0.4) lua(vx, y - 4, 1, { rong: 2, to: 0.5, manh: 0.5, mau: fx.mau });
        if (fx.hong) { st.mau = `rgba(255,70,160,${0.3 + k * 0.5})`; }
        hat({ x: vx, y: y - 3, kieu: 'giot', co: 5, mau: '#e9eef5', song: 0.05 });
      });
      AmThanh.xeo(thoiGianChay + 0.2); AmThanh.suiBot(thoiGianChay);
      if (p <= 1) { hen(thoiGianChay, () => { tiaLua(x, y, 25, { goc: -Math.PI / 2, xoe: 0.8, mau: fx.mau, manh: 0.6 }); chu('XÈO!', { co: 46, mau: '#ff6b9a' }); AmThanh.no(0.5); }); return thoiGianChay + 1; }
      hen(thoiGianChay, () => {
        no(x, y, p, { mau: fx.mau, tia: fx.mau });
        chuNo(p);
        giot(x, y, 30 + p * 18, { manh: 0.8 + p * 0.2, mau: fx.hong ? '#ff5fae' : 'rgba(150,220,255,0.95)', dinh: fx.hong ? 'rgba(255,80,170,0.6)' : 'rgba(120,190,255,0.35)', goc: -Math.PI / 2, xoe: 1.3 });
        if (fx.vo || p >= 4) { st.binhVo = true; manh(x, giaY() - 50, 22 + p * 4); }
        if (p >= 4) st.muc = 0;
        if (fx.sieu) {
          st.canhCua = 1; nong = 1;
          for (let i = 1; i <= 4; i++) hen(i * 0.28, () => { const xx = x + R(-180, 180), yy = R(benY() - 260, benY() - 60); no(xx, yy, 3.5, { mau: fx.mau }); chuNo(4); });
          hen(1.4, () => { chu('Ù Ù Ù...', { co: 40, mau: '#ffffff', y: VH * 0.25, song: 2 }); });
        }
      });
      return thoiGianChay + (fx.sieu ? 2.8 : 1.6);
    },
    amLen() {
      st.hoiNong = 0.6; AmThanh.suiBot(1.2);
      hen(0.2, () => chu('ẤM ẤM', { co: 34, mau: '#ffb020' }));
      return 1.6;
    },
    bungAxit() {
      const x = cx(), y = mucY();
      phat(0.9, () => { if (Math.random() < 0.9) hat({ x: x + R(-40, 40), y: y + R(0, 20), vy: R(-200, -60), kieu: 'giot', co: R(3, 7), mau: 'rgba(255,255,230,0.9)', song: 0.4, g: 0 }); if (Math.random() < 0.5) khoi(x, y - 10, 1, { rong: 30, mau: '#ffffff', to: 0.8, mo: 0.6 }); rung = Math.max(rung, 3); });
      AmThanh.suiBot(1); AmThanh.xeo(0.9);
      chu('SÔI SÙNG SỤC...', { co: 30, mau: '#fff06a', song: 0.9 });
      hen(0.9, () => {
        no(x, y, 3, { mau: '#fff06a', tia: '#fffbd0', chop: '#fffbe0' });
        chu('XÈÈO! BÙM!', { co: 70, mau: '#fff06a' });
        giot(x, y, 120, { manh: 1.4, mau: 'rgba(255,248,170,0.95)', dinh: 'rgba(240,230,120,0.55)', goc: -Math.PI / 2, xoe: 1.5, to: 1.2 });
        khoi(x, y - 20, 18, { rong: 60, mau: '#ffffff', to: 1.4, mo: 0.7, tan: 3 });
        // axit bắn vào màn hình (mặt người chơi)
        for (let i = 0; i < 26; i++) giotMan.push({ x: R(0.1, 0.9) * cw, y: R(0.1, 0.8) * ch, r: R(10, 34), mau: 'rgba(250,240,120,0.75)', tuoi: 0, song: R(6, 9), chay: R(6, 20), vet: R(10, 60) });
        st.muc = 0.1;
      });
      return 2.2;
    },
    cotThan() {
      const x = cx();
      st.mau = 'rgba(210,170,90,0.9)';
      phat(2.4, (dt, k) => { st.mau = `rgba(${Math.round(210 - k * 170)},${Math.round(170 - k * 150)},${Math.round(90 - k * 70)},0.95)`; if (Math.random() < 0.15 + k * 0.5) khoi(x, miengY() - 2, 1, { rong: 25, mau: '#f3f3f3', to: 0.6, mo: 0.4 }); });
      chu('...', { co: 50, mau: '#ffffff', song: 1.6 });
      hen(2.4, () => {
        st.cot = { h: 0 }; AmThanh.roRit(3.5); chu('PHỒNG!!', { co: 64, mau: '#ffd23f' }); rung = 6;
        phat(3.2, (dt, k) => { st.cot.h = Math.min(260, st.cot.h + dt * (140 - k * 60)); if (Math.random() < 0.9) khoi(x + R(-30, 30), miengY() - st.cot.h - 10, 1, { rong: 25, mau: Math.random() < 0.5 ? '#ffffff' : '#a7a0a8', to: 1.2, mo: 0.6, manh: 1.2 }); });
      });
      return 6.2;
    },
    botKhongLo(fx) {
      st.binh = fx.p >= 1 ? 'ong' : 'coc';
      const x = cx(); const mau = ['#ff4f8b', '#ffd23f', '#2ec4f1', '#8be33d', '#ffffff', '#ff8a1f'];
      AmThanh.phut();
      chu(fx.p >= 1 ? 'PHỤTTT!!' : 'PHỤT!', { co: fx.p >= 1 ? 72 : 48, mau: '#ff4f8b' });
      rung = 8 * fx.p;
      phat(fx.p >= 1 ? 3 : 2, (dt, k) => {
        const n = fx.p >= 1 ? 9 : 3;
        for (let i = 0; i < n; i++) hat({ x: x + R(-14, 14), y: miengY(), vx: R(-60, 60) * (fx.p >= 1 ? 1 + k * 3 : 0.6), vy: fx.p >= 1 ? R(-900, -500) * (1 - k * 0.5) : R(-160, -60), g: fx.p >= 1 ? 700 : 300, keo: 0.4, song: 6, co: R(10, 22), kieu: 'botRoi', mau: mau[Math.floor(R(0, mau.length))], nay: false });
      });
      return fx.p >= 1 ? 4 : 2.6;
    },
    thanDen(fx) {
      const x = cx(); AmThanh.vu();
      chu(fx.p >= 1 ? 'VÙÙU!' : 'XÌ...', { co: fx.p >= 1 ? 64 : 36, mau: '#ffffff', vien: '#2ec4f1' });
      phat(fx.p >= 1 ? 2.6 : 1, (dt, k) => {
        for (let i = 0; i < (fx.p >= 1 ? 5 : 2); i++) hat({ x: x + Math.sin(tg * 9 + i) * 20 * (1 + k * 3), y: miengY(), vx: Math.cos(tg * 7) * 80 * k, vy: R(-520, -280) * fx.p, g: -20, keo: 0.9, song: R(1.2, 2.2), co: R(16, 30), lon: R(40, 90), kieu: 'mem', mau: '#ffffff', mo: 0.75, khoi: true });
      });
      st.hoiNong = 0.8;
      return fx.p >= 1 ? 3 : 1.4;
    },
    nuiLua() {
      const x = cx(); AmThanh.suiBot(2.5); chu('ÙNG ỤC!', { co: 44, mau: '#ff8a1f' });
      phat(2.4, () => { for (let i = 0; i < 3; i++) hat({ x: x + R(-50, 50), y: miengY() + 4, vx: R(-80, 80), vy: R(-140, -40), g: 500, song: 2.5, co: R(7, 14), kieu: 'botRoi', mau: Math.random() < 0.5 ? '#fff4dc' : '#ffe0b0' }); });
      return 2.8;
    },
    phunTrao() {
      st.binh = 'chai'; st.mau = 'rgba(90,45,20,0.92)'; st.muc = 0.85;
      const x = cx(); AmThanh.phut(); AmThanh.xit(2.4);
      chu('XÌÌÌÌ!!', { co: 70, mau: '#ff8a1f' }); rung = 10;
      phat(2.4, (dt, k) => {
        st.muc = 0.85 * (1 - k * 0.8);
        for (let i = 0; i < 10; i++) hat({ x: x + R(-6, 6), y: miengY(), vx: R(-50, 50) * (1 + k * 4), vy: R(-1300, -900) * (1 - k * 0.45), g: 900, keo: 0.15, song: 2.5, co: R(4, 8), kieu: 'giot', mau: Math.random() < 0.3 ? '#fff1dc' : '#7a3d18', dinh: 'rgba(120,60,20,0.35)' });
        if (Math.random() < 0.5) hat({ x: x + R(-20, 20), y: miengY() - R(0, 300), vy: R(-200, -50), song: 2, co: 10, kieu: 'botRoi', mau: '#fff1dc', g: 600 });
      });
      return 3;
    },
    tuBocChay() {
      const x = cx(); st.mau = 'rgba(120,20,150,0.95)'; st.muc = 0.35;
      phat(2.6, (dt, k) => { if (Math.random() < 0.2 + k * 0.6) khoi(x, miengY(), 1, { rong: 20, mau: '#d8d0e0', to: 0.6 + k, mo: 0.5 }); });
      chu('Ơ... khói?', { co: 34, mau: '#ffffff', song: 2 });
      hen(2.6, () => { no(x, miengY(), 2.2, { mau: 'rgba(200,90,255,1)', tia: '#f0c0ff' }); chu('PHỪNG!', { co: 70, mau: '#c58cff' }); phat(1.6, () => lua(x, miengY(), 4, { rong: 30, mau: 'rgba(190,80,255,1)', manh: 1.5, to: 1.3 })); });
      return 4.6;
    },
    mayTim() {
      const x = cx(); AmThanh.vu(); AmThanh.xeo(1);
      hen(0.6, () => { chu('PHÙ!', { co: 70, mau: '#c58cff' }); rung = 8; khoi(x, miengY() - 10, 60, { rong: 60, tan: 4, manh: 2.5, to: 2.2, mau: '#8a3bd1', mo: 0.75, dai: 1.6 }); tiaLua(x, miengY(), 30, { goc: -Math.PI / 2, xoe: 1, mau: '#ffb0ff', manh: 0.6 }); });
      return 2.4;
    },
    thermite() {
      const x = cx(); st.binh = 'dia'; st.mau = 'rgba(160,60,40,1)'; st.muc = 0.9;
      phat(1.6, () => { if (Math.random() < 0.8) tiaLua(x + 30, miengY() - 30, 2, { manh: 0.3, mau: '#fff3c0' }); });
      AmThanh.lepBep(20, 1.6); chu('xì xì xì...', { co: 30, mau: '#ffffff', song: 1.5 });
      hen(1.6, () => {
        chop = 1; mauChop = '#ffffff'; rung = 22; AmThanh.no(4); AmThanh.roRit(4);
        chu('2000 ĐỘ!!!', { co: 72, mau: '#ffffff', vien: '#ff4f8b' });
        phat(3.6, (dt, k) => {
          tiaLua(x, miengY() - 4, 14, { goc: -Math.PI / 2, xoe: 1.2, manh: 1.2, mau: Math.random() < 0.5 ? '#ffffff' : '#ffd27a', g: 500 });
          lua(x, miengY(), 6, { rong: 30, to: 1.6, manh: 1.4, mau: 'rgba(255,240,200,1)' });
          nong = 1; chop = Math.max(chop, 0.2 + Math.random() * 0.15); rung = Math.max(rung, 6);
          if (Math.random() < 0.35) hat({ x: x + R(-20, 20), y: benY() - 2, vx: R(-15, 15), vy: R(80, 220), g: 600, song: 1.2, co: R(5, 9), kieu: 'giot', mau: '#ffb347', cong: true });
        });
        hen(2.2, () => vetLo(x, benY()));
      });
      return 5.6;
    },
    mgSang() {
      const x = cx(); AmThanh.xeo(1.5); AmThanh.vu();
      chop = 1.2; mauChop = '#ffffff'; chu('CHÓI!!', { co: 70, mau: '#ffffff', vien: '#2ec4f1' });
      phat(2, () => { tiaLua(x, miengY() - 20, 5, { mau: '#ffffff', manh: 0.5 }); lua(x, miengY() - 20, 3, { rong: 8, mau: 'rgba(255,255,255,1)', to: 1.4 }); chop = Math.max(chop, 0.35); });
      hen(2.1, () => khoi(x, miengY(), 10, { mau: '#ffffff', to: 0.8, mo: 0.7 }));
      return 2.8;
    },
    mgDaKho() {
      const x = cx(); st.binh = 'dia'; st.mau = 'rgba(240,250,255,0.95)'; st.muc = 0.9;
      AmThanh.xeo(2.5); chu('ĐÈN LỒNG BĂNG!', { co: 40, mau: '#ffffff', vien: '#7b5cff' });
      phat(2.6, () => { hat({ x: x + R(-40, 40), y: miengY() + 10, kieu: 'mem', cong: true, co: 40, lon: 30, song: 0.3, mau: 'rgba(255,240,210,1)', mo: 0.9 }); tiaLua(x, miengY(), 3, { mau: '#ffffff', manh: 0.5 }); khoi(x, miengY(), 1, { mau: '#ffffff', mo: 0.4, to: 0.8 }); });
      return 3;
    },
    dauChay() {
      const x = cx(); st.binh = 'dia'; st.mau = 'rgba(255,200,40,0.95)'; st.muc = 0.7;
      phat(1.4, (dt, k) => { if (Math.random() < 0.6) khoi(x, miengY(), 1, { rong: 50, mau: '#c8c0c0', mo: 0.4 }); });
      AmThanh.xeo(1.4);
      hen(1.4, () => { AmThanh.no(1.5); chu('BÙNG!', { co: 60, mau: '#ff8a1f' }); lua(x, miengY(), 60, { rong: 60, manh: 1.5, to: 1.4 }); });
      return 2.2;
    },
    cauLua(fx) {
      const x = cx(); const k = fx.p || 1;
      if (fx.bui) { st.binh = 'dia'; st.mau = 'rgba(250,240,220,1)'; st.muc = 0.8; khoi(x, miengY() - 20, 30, { rong: 50, tan: 3, manh: 2, mau: '#fbf3e2', mo: 0.9, to: 1.3 }); }
      else { st.binh = 'dia'; st.mau = 'rgba(255,200,40,0.95)'; st.muc = 0.7; }
      const tre = fx.bui ? 0.5 : 0.2;
      hen(tre, () => {
        no(x, miengY(), 2 + k, { mau: 'rgba(255,150,40,1)' });
        chu(k >= 2 ? 'PHỪNGGG!!' : 'BÙNG!', { co: 60 + k * 10, mau: '#ff8a1f' });
        phat(1.4, (dt, t) => { const yy = miengY() - t * (VH * 0.6); lua(x + R(-30, 30), yy, 14, { rong: 40 + t * 120, to: 2 + k * 0.6, manh: 1.4, tan: 2 }); });
        hen(1.2, () => { vetBoHong(x, 18, 150); vetBoHong(x + R(-80, 80), 40, 90); });
      });
      return 2.8;
    },
    bongNo(fx) {
      const x = cx(); const by = miengY() - 70;
      st.binh = 'coc'; st.muc = 0;
      const p = fx.p;
      hen(0.3, () => {
        no(x, by, p >= 3 ? 4.5 : 2, { mau: p >= 3 ? 'rgba(255,255,255,1)' : 'rgba(255,150,40,1)', chop: '#ffffff' });
        if (p >= 3) { chop = 1.3; chu('ĐOÀNG!!!', { co: 92, mau: '#ffffff', vien: '#ff4f8b' }); hen(0.4, () => chu('ù ù...', { co: 36, mau: '#ffffff', y: VH * 0.3 })); }
        else chu('PHỪNG!', { co: 64, mau: '#ff8a1f' });
        for (let i = 0; i < 12; i++) hat({ x, y: by, vx: R(-300, 300), vy: R(-300, 100), g: 400, song: 1.5, co: R(3, 6), kieu: 'manh', xoay: R(0, 6), vxoay: R(-10, 10), mau: p >= 3 ? '#ffb020' : '#ff6b9a' });
      });
      return 2.4;
    },
    keoGao() {
      const x = cx(); st.binh = 'ong'; st.mau = 'rgba(255,250,240,0.9)'; st.muc = 0.25;
      hen(0.5, () => {
        AmThanh.gaoThet(3); chu('ÉÉÉÉÉÉ!!', { co: 66, mau: '#ff4f8b' }); rung = 9;
        phat(3, () => { lua(x, miengY(), 10, { rong: 10, manh: 2.6, to: 1.2, mau: 'rgba(200,110,255,1)' }); tiaLua(x, miengY(), 4, { goc: -Math.PI / 2, xoe: 0.5, mau: '#f3c6ff', manh: 0.9 }); rung = Math.max(rung, 4); nong = Math.max(nong, 0.5); });
      });
      return 4;
    },
    vuXanh() {
      const x = cx(); st.binh = 'chai'; st.mau = 'rgba(230,245,255,0.5)'; st.muc = 0.1;
      hen(0.3, () => {
        AmThanh.vu(); AmThanh.no(1.2); chu('VÙ!!', { co: 80, mau: '#2ec4f1', vien: '#2a1c12' }); rung = 10;
        phat(0.7, () => { lua(x, miengY(), 20, { rong: 8, manh: 3.5, to: 1.4, mau: 'rgba(70,150,255,1)' }); });
      });
      return 1.8;
    },
    khiMau(fx) {
      const x = cx(); if (fx.dungDich) phat(2, (dt, k) => { st.mau = fx.dungDich; });
      AmThanh.suiBot(2); AmThanh.xeo(1.5);
      chu('KHỤ KHỤ!', { co: 50, mau: fx.mau, vien: '#2a1c12' });
      phat(2.6, () => { khoi(x, miengY(), 3, { rong: 30, tan: 2, manh: 1.6, to: 1.3, mau: fx.mau, mo: 0.7 }); });
      return 2.6;
    },
    doiMau(fx) {
      const x = cx(); AmThanh.ting();
      chu('Ồ!', { co: 54, mau: fx.mau, vien: '#2a1c12' });
      const tu = st.mau;
      vetMau = { bd: tg, mau: fx.mau };
      phat(1.2, (dt, k) => { st.mau = tronMau1(tu, fx.mau, k*k*(3-2*k)); if (Math.random() < 0.24) hat({ x: x + R(-45, 45), y: mucY() + R(0, 40), vy: R(-80, -20), song: 1, co: 3, kieu: 'mem', cong: true, mau: '#ffffff', mo: 1 }); });
      hen(1.2, () => { vetMau = null; st.mau = fx.mau; for (let i = 0; i < 18; i++) hat({ x: x + R(-50, 50), y: mucY(), vx: R(-120, 120), vy: R(-260, -80), g: 200, song: 1.2, co: R(2, 4), kieu: 'tia', cong: true, mau: fx.mau }); });
      return 1.8;
    },
    phatSang(fx = {}) {
      const m = fx.mau || 'rgba(80,200,255,1)';
      toiDich = 1; st.mauSang = m; AmThanh.ting(); st.muc = Math.max(st.muc, 0.5);
      const bd = tg;
      phat(4, (dt, k) => { st.sang = Math.min(1, k * 4) * (1 - Math.max(0, k - 0.7) * 2.5); st.mau = tronMau(m, 'rgba(255,255,255,1)', 0.25); });
      chu(fx.chu || 'PHÁT SÁNG!', { co: 46, mau: '#ffffff', vien: '#0b2a5a', song: 2 });
      if (fx.uv) vat(4, () => { const t = tg - bd, x = cx(), y = miengY() - 90; c.fillStyle = '#2a1c12'; rr(x - 60, y - 14, 120, 18, 6); c.fill(); c.fillStyle = `rgba(170,90,255,${0.8 + Math.sin(t * 30) * 0.1})`; rr(x - 52, y + 2, 104, 8, 4); c.fill(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = 0.35; c.fillStyle = 'rgba(150,80,255,1)'; c.beginPath(); c.moveTo(x - 50, y + 8); c.lineTo(x + 50, y + 8); c.lineTo(x + 75, giaY()); c.lineTo(x - 75, giaY()); c.closePath(); c.fill(); });
      hen(4, () => { toiDich = Canh.tatDen ? 1 : 0; st.sang = 0; });
      return 4.4;
    },
    phaoHoa(fx) {
      const x = cx(); st.binh = 'dia'; st.mau = 'rgba(255,255,255,0.9)'; st.muc = 0.6;
      AmThanh.vu();
      phat(3.4, () => { lua(x, miengY(), 5, { rong: 14, manh: 1.8, to: 1.2, mau: fx.mau }); });
      for (let i = 0; i < 4; i++) hen(0.5 + i * 0.7, () => {
        const xx = x + R(-180, 180), yy = R(VH * 0.12, VH * 0.35);
        hat({ x, y: miengY(), vx: (xx - x) / 0.5, vy: (yy - miengY()) / 0.5, song: 0.5, co: 4, kieu: 'tia', cong: true, mau: fx.mau });
        hen(0.5, () => { tiaLua(xx, yy, 70, { manh: 0.7, mau: fx.mau, g: 160, dai: 1.4 }); tiaLua(xx, yy, 20, { manh: 0.4, mau: '#ffffff', g: 160 }); hat({ x: xx, y: yy, kieu: 'mem', cong: true, co: 60, lon: 80, song: 0.5, mau: fx.mau, mo: 0.8 }); AmThanh.no(0.8); });
      });
      chu('PHÁO HOA!', { co: 50, mau: fx.mau, vien: '#2a1c12' });
      return 4.2;
    },
    suiBot(fx) {
      const x = cx(); AmThanh.suiBot(2.5);
      phat(2.5, () => { for (let i = 0; i < 2; i++) hat({ x: x + R(-45, 45), y: giaY() - 10, vy: R(-120, -60), song: 0.8, co: R(2, 5), kieu: 'bot', mau: 'rgba(255,255,255,0.9)' }); if (fx.lep && Math.random() < 0.12) { const xx = x + R(-40, 40), yy = miengY() - R(10, 80); hat({ x: xx, y: yy, kieu: 'mem', cong: true, co: 16, lon: 30, song: 0.25, mau: 'rgba(255,170,60,1)', mo: 1 }); AmThanh.no(0.4); chu('PÓC!', { co: 26, x: xx, y: yy, mau: '#ffd23f', song: 0.6 }); } });
      if (!fx.lep) chu('LĂN TĂN', { co: 32, mau: '#ffffff', vien: '#2ec4f1' });
      return 2.8;
    },
    suongMu() {
      const x = cx(); AmThanh.suiBot(3); chu('MA QUÁI...', { co: 40, mau: '#ffffff', vien: '#7b5cff' });
      phat(3.5, () => { for (let i = 0; i < 2; i++) hat({ x: x + R(-40, 40), y: miengY(), vx: R(-120, 120), vy: R(-10, 40), g: 30, keo: 0.4, song: R(2.5, 4), co: R(20, 36), lon: R(30, 60), kieu: 'mem', mau: '#ffffff', mo: 0.6 }); });
      return 3.6;
    },
    khoiTrang() {
      const x = cx(); AmThanh.vu(); chu('PHÙ...', { co: 40, mau: '#ffffff', vien: '#2a1c12' });
      phat(2.4, (dt, k) => { khoi(x, miengY(), 2, { rong: 20, mau: '#ffffff', mo: 0.8, to: 1.2, manh: 1.2 }); });
      return 2.6;
    },
    ranDen(fx = {}) {
      const x = cx(); st.binh = 'dia'; st.mau = 'rgba(245,240,230,1)'; st.muc = 0.7;
      AmThanh.lepBep(30, 4);
      hen(0.6, () => { st.ran = { dai: 0, mau: fx.mau }; chu(fx.mau ? 'RẮN PHARAOH!' : 'RẮN ĐEN!', { co: 50, mau: '#8be33d', vien: '#1d1a1f' }); phat(3.4, (dt) => { st.ran.dai = Math.min(240, st.ran.dai + dt * 75); if (Math.random() < (fx.khoi ? 0.6 : 0.3)) khoi(x, giaY() - st.ran.dai, 1, { mau: fx.khoi || '#d0d0d0', mo: fx.khoi ? 0.6 : 0.4 }); }); });
      return 4.4;
    },
    /* ===== ĐỢT 2 ===== */
    dongHo(fx) {
      st.mau = 'rgba(235,245,255,0.55)'; st.muc = Math.max(st.muc, 0.6);
      const tre = fx.tre || 3;
      for (let i = 0; i < Math.floor(tre / 0.7); i++) hen(i * 0.7, () => { chu(i % 2 ? 'tắc...' : 'tích...', { co: 28, mau: '#ffffff', vien: '#2a1c12', song: 0.7 }); AmThanh.bop(); });
      if (fx.cam) hen(tre * 0.5, () => { st.mau = 'rgba(255,140,20,0.95)'; chu('CAM BÍ NGÔ!', { co: 48, mau: '#ff8a1f' }); AmThanh.ting(); });
      hen(tre, () => {
        st.mau = fx.mau; rung = 7; chop = 0.5; mauChop = '#1b1f5e'; AmThanh.no(0.6);
        chu('BỤP! ĐEN!', { co: 66, mau: '#7fa0ff', vien: '#0b0f30' });
        for (let i = 0; i < 40; i++) hat({ x: cx() + R(-50, 50), y: mucY() + R(0, 40), vx: R(-160, 160), vy: R(-300, -60), g: 260, song: 1, co: R(2, 4), kieu: 'tia', cong: true, mau: '#9fb6ff' });
      });
      return tre + 1.6;
    },
    chuoiMau(fx) {
      if (fx.binh) st.binh = fx.binh; st.muc = Math.max(st.muc, 0.65);
      const nh = fx.nhip || 1;
      fx.ds.forEach(([m, t], i) => hen(i * nh, () => {
        st.mau = m; AmThanh.ting();
        chu(t, { co: 34, mau: '#ffffff', vien: '#2a1c12', song: nh + 0.2, y: miengY() - 50 });
        if (/LẮC/.test(t)) rung = 9;
        for (let j = 0; j < 18; j++) hat({ x: cx() + R(-40, 40), y: mucY() + R(0, 50), vy: R(-90, -20), song: 0.9, co: R(2, 4), kieu: 'mem', cong: true, mau: '#ffffff', mo: 1 });
      }));
      return fx.ds.length * nh + 0.8;
    },
    doiMauLai(fx) {
      const x = cx(); st.muc = Math.max(st.muc, 0.6); st.hoiNong = 0.7;
      hen(0.8, () => { st.mau = fx.mau; AmThanh.ting(); chu(fx.chu1, { co: 44, mau: '#7fb0ff', vien: '#2a1c12' }); for (let i = 0; i < 24; i++) hat({ x: x + R(-45, 45), y: mucY(), vy: R(-200, -60), vx: R(-80, 80), g: 200, song: 1, co: 3, kieu: 'tia', cong: true, mau: '#9fc0ff' }); });
      hen(2.4, () => { st.mau = fx.ve; st.hoiNong = 0; AmThanh.ting(); chu(fx.chu2, { co: 44, mau: '#ff8fb8', vien: '#2a1c12' }); });
      return 3.6;
    },
    daoDong(fx) {
      if (fx.binh) st.binh = fx.binh; st.muc = Math.max(st.muc, fx.binh === 'dia' ? 0.8 : 0.65);
      const nh = fx.nhip || 0.8, ds = fx.ds, tong = (fx.lan || 3) * ds.length;
      for (let i = 0; i < tong; i++) hen(i * nh, () => { st.mau = ds[i % ds.length]; if (i % ds.length === ds.length - 1) { AmThanh.bop(); rung = 3; } });
      hen(tong * nh, () => { st.mau = ds[ds.length - 1]; });
      chu(fx.xoan ? 'SÓNG XOẮN!' : 'DAO ĐỘNG!', { co: 46, mau: '#ffd23f', song: 2 });
      if (fx.xoan) {
        const bd = tg;
        vat(0, (now) => {
          const gy = giaY() - 14, x = cx(), t = tg - bd;
          c.save(); c.beginPath(); c.ellipse(x, gy, 70, 11, 0, 0, 7); c.clip();
          c.lineWidth = 5; c.strokeStyle = ds[1];
          for (let k = 0; k < 5; k++) { const r = (t * 26 + k * 16) % 80; c.globalAlpha = 0.85 * (1 - r / 80); c.beginPath(); c.ellipse(x - 30, gy, r, r * 0.16, 0, 0, 7); c.stroke(); c.beginPath(); c.ellipse(x + 34, gy + 2, (r + 8) % 80, ((r + 8) % 80) * 0.16, 0, 0, 7); c.stroke(); }
          c.globalAlpha = 0.9; c.lineWidth = 4; c.beginPath();
          for (let a = 0; a < 14; a += 0.2) { const rr2 = a * 4.2, ph = a + t * 2.5; const px = x + Math.cos(ph) * rr2, py = gy + Math.sin(ph) * rr2 * 0.16; a ? c.lineTo(px, py) : c.moveTo(px, py); }
          c.stroke(); c.restore(); c.globalAlpha = 1;
        });
      }
      return tong * nh + 0.8;
    },
    ketTinh(fx) {
      const x = cx(), bd = tg; st.muc = Math.max(st.muc, 0.6);
      const day = giaY() - 4, mat = mucY();
      const kim = [];
      if (fx.kim) { for (let i = 0; i < 40; i++) { const y0 = R(mat + 6, day - 6); kim.push({ x0: x + R(-3, 3), y0, a: (i % 2 ? 0 : Math.PI) + R(-0.9, 0.9), l: R(10, 34), d: R(0, 1.6) }); } }
      else {
        for (let i = 0; i < 60; i++) kim.push({ x0: x + R(-6, 6), y0: mat + 4, a: R(0, Math.PI * 2), l: R(18, 60), d: R(0, 0.8) });
        for (let i = 0; i < 26; i++) kim.push({ x0: x + R(-18, 18), y0: miengY() + 10 - i * 4.5, a: -Math.PI / 2 + R(-0.7, 0.7), l: R(8, 26), d: 0.6 + i * 0.05 });
      }
      AmThanh.leng(fx.am ? 5 : 10); if (fx.am) AmThanh.xeo(0.8);
      chu(fx.chu, { co: 40, mau: '#ffffff', vien: '#2a1c12', song: 2 });
      const tu = st.mau;
      phat(2.2, (dt, k) => { st.mau = k < 0.5 ? tu : fx.dd; });
      if (fx.am) { hen(0.6, () => { st.hoiNong = 0.6; nong = Math.max(nong, 0.3); chu('ẤM!', { co: 40, mau: '#ff8a1f' }); }); }
      vat(0, () => {
        const t = tg - bd;
        if (fx.kim) { c.strokeStyle = '#d27a3e'; c.lineWidth = 6; c.beginPath(); c.moveTo(x, miengY() - 30); c.lineTo(x, day); c.stroke(); }
        c.lineCap = 'round';
        for (const k of kim) {
          const p = Math.max(0, Math.min(1, (t - k.d) / 0.9)); if (!p) continue;
          const x1 = k.x0 + Math.cos(k.a) * k.l * p, y1 = k.y0 + Math.sin(k.a) * k.l * p;
          c.strokeStyle = 'rgba(42,28,18,0.45)'; c.lineWidth = 4.5; c.beginPath(); c.moveTo(k.x0, k.y0); c.lineTo(x1, y1); c.stroke();
          c.strokeStyle = fx.mau; c.lineWidth = 2.6; c.stroke();
        }
        if (fx.kim) for (let i = 0; i < 10; i++) { const a = (Math.sin(tg * 3 + i * 1.7) + 1) / 2; c.globalAlpha = a; c.fillStyle = '#ffffff'; c.beginPath(); c.arc(x + Math.sin(i * 2.3) * 22, mat + 8 + ((i * 13) % (day - mat - 10)), 2.5, 0, 7); c.fill(); }
        c.globalAlpha = 1; c.lineCap = 'butt';
      });
      return 3;
    },
    // Cái đinh sắt để một tuần (cốt truyện chương 1). fx.kieu: 'nuoc' đỏ đều · 'muoi' đỏ nhanh và dày · 'dau' chỉ đỏ chỗ áo dầu bị hở · 'magie' đinh sáng, dải magie mòn · 'dong' đinh đỏ rực, dây đồng nguyên
    dinh(fx) {
      const x = cx(), bd = tg, { w, h } = kichBinh(); st.muc = Math.max(st.muc, 0.72);
      const mg = fx.kieu === 'magie', dong = fx.kieu === 'dong', muoi = fx.kieu === 'muoi' || dong, dau = fx.kieu === 'dau', sang = dau || mg, tu = st.mau;
      const L = h * 0.74, day = 7, HO = 0.62; // HO = chỗ áo dầu bị hở, tính theo chiều dài đinh
      const vet = Array.from({ length: muoi ? 120 : mg ? 0 : dau ? 16 : 70 }, () => ({
        u: dau ? HO + R(-0.06, 0.06) : R(0.02, 0.97), v: R(-0.95, 0.95), r: R(1.4, muoi ? 5 : 4), d: Math.random() * 0.7, m: ['#7a2f12', '#a8461c', '#c8662a', '#5a210c'][Math.floor(Math.random() * 4)] }));
      const nhanh = muoi ? 1.7 : 1;
      [['NGÀY 1', 0.5], ['NGÀY 3', 1.5], ['NGÀY 7', 2.6]].forEach(([t, s]) => hen(s, () => { chu(t, { x, y: miengY() - 34, co: 34, mau: '#ffe9b8', vien: '#2a1c12', song: 0.9 }); AmThanh.tach(0.4); }));
      hen(3.5, () => chu(sang ? 'VẪN SÁNG!' : muoi ? 'ĐỎ RỰC!' : 'RỈ RỒI!', { x, co: 44, mau: sang ? '#e8f4ff' : '#ff9a5a', song: 1.6 }));
      phat(3.4, (dt, k) => { st.mau = sang ? tu : tronMau(tu, '#c47a3a', Math.min(0.5, k * (muoi ? 0.55 : 0.32))); });
      vat(0, () => {
        const a = Math.max(0, Math.min(1, (tg - bd - 0.5) / 2.9)) * nhanh, gy = giaY();
        c.save(); c.translate(x - w * 0.3, gy - h * 0.7); c.rotate(-0.42); // đinh dựng chéo trong cốc
        const g = c.createLinearGradient(-day, 0, day, 0); g.addColorStop(0, '#6d747c'); g.addColorStop(0.35, '#f2f6fa'); g.addColorStop(1, '#5d646c');
        const than = () => { c.beginPath(); c.moveTo(-day, 0); c.lineTo(day, 0); c.lineTo(day, L * 0.88); c.lineTo(0, L); c.lineTo(-day, L * 0.88); c.closePath(); };
        c.fillStyle = g; c.strokeStyle = '#2a1c12'; c.lineWidth = 1.6; than(); c.fill(); c.stroke();
        rr(-day * 2.1, -7, day * 4.2, 8, 2.5); c.fill(); c.stroke();
        c.save(); than(); c.clip();
        for (const q of vet) { const s = Math.min(1, Math.max(0, (a - q.d) / 0.3)); if (!s) continue; c.globalAlpha = 0.9; c.fillStyle = q.m; c.beginPath(); c.ellipse(q.v * day, q.u * L, q.r * s, q.r * s * 0.8, q.u * 9, 0, 7); c.fill(); }
        c.restore(); c.globalAlpha = 1;
        if (mg || dong) { // dải kim loại quấn quanh thân đinh; magie mỏng dần và thủng lỗ chỗ
          const mon = mg ? Math.max(0, Math.min(1, (tg - bd - 0.5) / 2.9)) : 0;
          for (let i = 0; i < 6; i++) {
            const y = L * 0.24 + i * L * 0.078, day2 = (mg ? 9 : 6) * (1 - mon * (0.45 + (i % 3) * 0.16));
            c.lineCap = 'round'; c.strokeStyle = '#2a1c12'; c.lineWidth = day2 + 2.6; c.beginPath(); c.moveTo(-day - 2, y + 5); c.lineTo(day + 2, y - 5); c.stroke();
            c.strokeStyle = mg ? '#eef3f7' : '#d27a3e'; c.lineWidth = day2; c.stroke();
            if (mg) { c.fillStyle = '#7f8a92'; for (let j = 0; j < 3; j++) { const s = Math.max(0, mon - 0.25 - j * 0.16) * 3.4; if (s > 0) { c.beginPath(); c.arc((j - 1) * day * 0.7, y + (1 - j) * 3.4, s, 0, 7); c.fill(); } } }
          }
          c.lineCap = 'butt';
        }
        if (dau) { // áo dầu: hai đoạn trong suốt ánh vàng, chừa một chỗ rách
          c.strokeStyle = 'rgba(255,214,70,0.38)'; c.lineWidth = day * 2 + 8;
          c.beginPath(); c.moveTo(0, 0); c.lineTo(0, L * (HO - 0.08)); c.moveTo(0, L * (HO + 0.08)); c.lineTo(0, L * 0.94); c.stroke();
          c.strokeStyle = 'rgba(255,252,220,0.7)'; c.lineWidth = 2; c.beginPath(); c.moveTo(-day - 1, 6); c.lineTo(-day - 1, L * (HO - 0.13)); c.stroke();
        }
        c.restore();
        if (dau) { c.fillStyle = 'rgba(255,214,70,0.7)'; for (const [d, r] of [[-0.24, 15], [0.04, 22], [0.3, 11]]) { c.beginPath(); c.ellipse(x + d * w, mucY() + 2, r, 4, 0, 0, 7); c.fill(); } }
      });
      return 4.2;
    },
    // Nước ngọt có ga ăn gỉ (cốt truyện phần 2): thanh sắt gỉ đỏ → hóa đen → quẹt một cái, lộ mặt sáng
    tayGi() {
      const x = cx(), bd = tg, { w, h } = kichBinh(); st.muc = Math.max(st.muc, 0.74);
      const W = w * 0.36, H = h * 0.62, tu = st.mau;
      const vet = Array.from({ length: 150 }, () => ({ x: R(-W / 2, W / 2), y: R(-H, 0), r: R(2, 7), m: ['#7a2f12', '#a8461c', '#c8662a', '#5a210c'][Math.floor(Math.random() * 4)], d: Math.random() * 0.5 }));
      const manh = Array.from({ length: 34 }, () => ({ x: R(-W / 2, W / 2), y: R(-H, -4), v: R(20, 70), n: R(-26, 26), g: R(0, 6), r: R(2, 5) }));
      AmThanh.suiBot(2.4);
      hen(0.3, () => chu('XÈO...', { x, y: miengY() - 34, co: 34, mau: '#ffe9b8', vien: '#2a1c12', song: 1 }));
      hen(1.6, () => chu('HÓA ĐEN!', { x, y: miengY() - 34, co: 38, mau: '#d8d0c4', vien: '#1a120c', song: 1.1 }));
      hen(2.7, () => { chu('SÁNG LẠI!', { x, co: 46, mau: '#e8f4ff', song: 1.7 }); AmThanh.leng(8); });
      phat(3, () => { st.mau = tu; if (Math.random() < 0.6) hat({ x: x + R(-w * 0.34, w * 0.34), y: giaY() - R(6, h * 0.4), vy: R(-60, -30), song: R(0.6, 1.1), co: R(1.5, 3.5), kieu: 'bot', mau: 'rgba(255,240,215,0.8)' }); });
      vat(0, () => {
        const t = tg - bd, den = Math.max(0, Math.min(1, (t - 0.5) / 1.2)), quet = Math.max(0, Math.min(1, (t - 2) / 0.9)), day = giaY() - 7;
        c.save(); c.translate(x, day);
        const than = () => rr(-W / 2, -H, W, H, 4);
        const g = c.createLinearGradient(-W / 2, 0, W / 2, 0); g.addColorStop(0, '#767e86'); g.addColorStop(0.38, '#f4f8fb'); g.addColorStop(0.62, '#aab3bb'); g.addColorStop(1, '#646c74');
        c.fillStyle = g; than(); c.fill();
        c.save(); than(); c.clip();
        c.beginPath(); c.rect(-W, -H + quet * (H + 6), W * 2, H + 10); c.clip(); // chỗ chưa quẹt tới
        c.fillStyle = '#8a3a16'; c.fillRect(-W / 2, -H, W, H);
        for (const q of vet) { c.fillStyle = q.m; c.beginPath(); c.ellipse(q.x, q.y, q.r, q.r * 0.8, q.r, 0, 7); c.fill(); }
        c.globalAlpha = den * 0.94; c.fillStyle = '#1d1a1a'; c.fillRect(-W / 2, -H, W, H);
        c.fillStyle = '#3a3536'; for (const q of vet) if (q.d < 0.2) { c.beginPath(); c.arc(q.x, q.y, q.r * 0.6, 0, 7); c.fill(); }
        c.restore(); c.globalAlpha = 1;
        c.strokeStyle = '#2a1c12'; c.lineWidth = 2; than(); c.stroke();
        if (quet > 0) { // vảy đen rơi xuống đáy cốc
          c.fillStyle = '#242021';
          for (const m of manh) { const bay = t - 2 - ((m.y + H) / H) * 0.9; if (bay < 0) continue; const yy = Math.min(-2, m.y + m.v * bay); c.beginPath(); c.ellipse(m.x + m.n * Math.min(1, bay), yy, m.r, m.r * 0.5, m.g + bay * 2, 0, 7); c.fill(); }
        }
        c.restore();
      });
      return 4;
    },
    muaVang() {
      const x = cx(); const { w } = kichBinh(); st.muc = Math.max(st.muc, 0.7);
      st.mau = 'rgba(255,215,20,0.95)'; st.hoiNong = 0.6;
      chu('ĐUN TAN...', { co: 32, mau: '#ffffff', vien: '#2a1c12', song: 1 });
      hen(1, () => { st.mau = 'rgba(255,248,220,0.6)'; st.hoiNong = 0; chu('NGUỘI... MƯA VÀNG!', { co: 40, mau: '#ffd23f', song: 2 }); AmThanh.leng(14); });
      const bd = tg; const vay = Array.from({ length: 70 }, () => ({ x: R(-w / 2 + 8, w / 2 - 8), y: R(0, 1), v: R(0.08, 0.22), p: R(0, 6) }));
      vat(0, () => {
        const t = tg - bd; if (t < 1) return;
        const top = mucY(), day = giaY() - 6;
        for (const f of vay) {
          const yy = top + ((f.y + (t - 1) * f.v) % 1) * (day - top);
          const s2 = Math.abs(Math.sin(tg * 4 + f.p));
          c.save(); c.translate(x + f.x + Math.sin(tg + f.p) * 4, yy); c.rotate(tg * 1.5 + f.p);
          c.fillStyle = s2 > 0.85 ? '#ffffff' : s2 > 0.4 ? '#ffd23f' : '#e0a000';
          c.beginPath(); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; const r = 3.2; i ? c.lineTo(Math.cos(a) * r, Math.sin(a) * r) : c.moveTo(r, 0); } c.closePath(); c.fill(); c.restore();
        }
      });
      return 3.4;
    },
    cayHoa(fx) {
      const x = cx(), bd = tg; st.mau = 'rgba(232,248,244,0.7)'; st.muc = Math.max(st.muc, 0.8);
      const { w } = kichBinh();
      const cay = Array.from({ length: 7 }, (_, i) => ({ x0: x - w / 2 + 14 + i * ((w - 28) / 6) + R(-4, 4), h: R(0.55, 0.95), lac: R(0, 6), tre: R(0, 0.8), nhanh: R(0.3, 0.7) }));
      AmThanh.suiBot(3); chu('MỌC KÌA!', { co: 44, mau: fx.mau, vien: '#2a1c12', song: 2 });
      vat(0, () => {
        const t = tg - bd, day = giaY() - 4, top = mucY() + 4;
        c.save(); duongBinh(x, giaY(), kichBinh().w, kichBinh().h); c.clip(); c.lineCap = 'round';
        for (const k of cay) {
          const p = Math.max(0, Math.min(1, (t - k.tre) / 2.6)); if (!p) continue;
          const H = (day - top) * k.h * p; const pts = [];
          for (let i = 0; i <= 12; i++) { const yy = day - (H * i) / 12; pts.push([k.x0 + Math.sin(i * 0.8 + k.lac) * 6 * (i / 12), yy]); }
          for (const [lw, m] of [[10, 'rgba(42,28,18,0.35)'], [7, fx.mau]]) {
            c.strokeStyle = m; c.lineWidth = lw; c.beginPath(); pts.forEach(([a, b], i) => (i ? c.lineTo(a, b) : c.moveTo(a, b))); c.stroke();
            if (p > k.nhanh) { const [a, b] = pts[7]; c.lineWidth = lw * 0.7; c.beginPath(); c.moveTo(a, b); c.quadraticCurveTo(a + 12, b - 8, a + 16, b - 22 * (p - k.nhanh) * 2); c.stroke(); }
          }
          const [ex, ey] = pts[12]; c.fillStyle = fx.mau; c.beginPath(); c.arc(ex, ey, 5.5, 0, 7); c.fill();
          c.fillStyle = 'rgba(255,255,255,0.6)'; c.beginPath(); c.arc(ex - 1.5, ey - 1.5, 2, 0, 7); c.fill();
        }
        c.restore(); c.lineCap = 'butt';
      });
      return 3.4;
    },
    guong() {
      const x = cx(), bd = tg; st.muc = Math.max(st.muc, 0.6);
      const tu = st.mau;
      phat(1.6, (dt, k) => { st.mau = tronMau(tu, 'rgba(110,70,40,0.95)', k); });
      chu('Nâu dần...', { co: 30, mau: '#ffffff', vien: '#2a1c12', song: 1.4 });
      hen(1.6, () => { chu('GƯƠNG BẠC!', { co: 56, mau: '#ffffff', vien: '#5a6a80' }); AmThanh.leng(12); chop = 0.5; mauChop = '#ffffff'; });
      vat(0, () => {
        const t = tg - bd; if (t < 1.4) return;
        const a = Math.min(1, (t - 1.4) / 0.6), { w, h } = kichBinh();
        c.save(); duongBinh(x, giaY(), w, h); c.clip(); c.globalAlpha = a;
        const g = c.createLinearGradient(x - w / 2, 0, x + w / 2, 0);
        g.addColorStop(0, '#9aa6b5'); g.addColorStop(0.3, '#eef2f8'); g.addColorStop(0.55, '#b8c2cf'); g.addColorStop(0.8, '#f8fbff'); g.addColorStop(1, '#8e99a8');
        c.fillStyle = g; c.fillRect(x - w, giaY() - h, w * 2, h);
        const sx = x - w / 2 + (((tg * 70) % (w + 80)) - 40);
        c.fillStyle = 'rgba(255,255,255,0.75)'; c.beginPath(); c.moveTo(sx, giaY() - h); c.lineTo(sx + 16, giaY() - h); c.lineTo(sx - 20, giaY()); c.lineTo(sx - 36, giaY()); c.closePath(); c.fill();
        c.fillStyle = 'rgba(42,28,18,0.55)'; c.beginPath(); c.arc(x - 8, giaY() - h * 0.55, 6, 0, 7); c.arc(x + 12, giaY() - h * 0.55, 6, 0, 7); c.fill();
        c.lineWidth = 3; c.strokeStyle = 'rgba(42,28,18,0.55)'; c.beginPath(); c.arc(x + 2, giaY() - h * 0.42, 12, 0.3, Math.PI - 0.3); c.stroke();
        c.restore(); c.globalAlpha = 1;
      });
      return 3;
    },
    soi() {
      const x = cx(), bd = tg; st.mau = 'rgba(255,245,210,0.8)'; st.muc = 0.75;
      chu('GẮP MÀNG...', { co: 30, mau: '#ffffff', vien: '#2a1c12', song: 1 });
      ['1 MÉT!', '2 MÉT!!', '5 MÉT!!!'].forEach((t, i) => hen(1.2 + i * 1, () => { chu(t, { co: 40 + i * 8, mau: '#8be33d', vien: '#2a1c12' }); AmThanh.ting(); }));
      vat(0, () => {
        const t = tg - bd, mat = mucY() + 6, dinh = Math.max(16, mat - t * 140);
        c.lineCap = 'round';
        for (const [lw, m] of [[7, '#2a1c12'], [4, '#efe6cf']]) {
          c.strokeStyle = m; c.lineWidth = lw; c.beginPath(); c.moveTo(x, mat);
          for (let i = 1; i <= 24; i++) { const yy = mat - ((mat - dinh) * i) / 24; c.lineTo(x + Math.sin(i * 0.7 + tg * 3) * (4 + i * 0.5), yy); }
          c.stroke();
        }
        if (t > 1.3) { const vong = Math.min(6, (t - 1.3) * 2.5); c.strokeStyle = '#efe6cf'; c.lineWidth = 4; for (let i = 0; i < vong; i++) { c.beginPath(); c.ellipse(x + 110, benY() - 6 - i * 4, 30 - i * 2, 8, 0, 0, 7); c.stroke(); } }
        c.fillStyle = 'rgba(160,160,170,0.6)'; c.fillRect(x - kichBinh().w / 2 + 4, mat - 3, kichBinh().w - 8, 4);
        c.lineCap = 'butt';
      });
      return 4.6;
    },
    dongBang() {
      const x = cx(), bd = tg; st.mau = 'rgba(250,252,255,0.95)'; st.muc = Math.max(st.muc, 0.5);
      AmThanh.lanh(); chu('LẠNH TOÁT!', { co: 48, mau: '#bfefff', vien: '#1b3a6a' });
      hen(1.2, () => chu('−20 °C', { co: 70, mau: '#ffffff', vien: '#2e7cd6', song: 2 }));
      hen(2.3, () => { chu('DÍNH CHẶT VÀO BÀN!', { co: 34, mau: '#ffffff', vien: '#2a1c12', song: 1.8 }); rung = 4; });
      phat(3.4, () => { if (Math.random() < 0.5) hat({ x: R(0, VW), y: -10, vx: R(-20, 20), vy: R(30, 80), song: 4, co: R(3, 6), kieu: 'giot', mau: '#ffffff', g: 20, keo: 0.5 }); });
      const vay = Array.from({ length: 34 }, (_, i) => ({ x: R(-130, 130), y: R(-150, 0), r: R(4, 12), d: R(0, 2) }));
      vat(0, () => {
        const t = tg - bd, gy = giaY();
        const a = Math.min(1, t / 2);
        const g = c.createRadialGradient(x, gy - 60, 30, x, gy - 60, VW * 0.75); g.addColorStop(0, 'rgba(160,220,255,0)'); g.addColorStop(1, `rgba(120,200,255,${0.45 * a})`);
        c.fillStyle = g; c.fillRect(-20, -20, VW + 40, VH + 40);
        c.fillStyle = `rgba(235,250,255,${0.9 * a})`; c.beginPath(); c.ellipse(x, benY() - 2, 70 + 60 * a, 10, 0, 0, 7); c.fill();
        for (const v of vay) { const p = Math.max(0, Math.min(1, (t - v.d) / 0.6)); if (!p) continue; c.save(); c.translate(x + v.x, gy + v.y * 0.8); c.strokeStyle = 'rgba(255,255,255,0.95)'; c.lineWidth = 2; for (let i = 0; i < 3; i++) { c.rotate(Math.PI / 3); c.beginPath(); c.moveTo(-v.r * p, 0); c.lineTo(v.r * p, 0); c.stroke(); } c.restore(); }
      });
      return 4;
    },
    gai() {
      const x = cx(), bd = tg; st.binh = 'dia'; st.mau = 'rgba(25,20,22,0.98)'; st.muc = 0.9;
      chu('NAM CHÂM!', { co: 40, mau: '#ff3b3b', vien: '#2a1c12', song: 1 }); AmThanh.roRit(1.2);
      hen(0.8, () => { chu('MỌC GAI!!', { co: 56, mau: '#c0c6d0', vien: '#1b1716' }); rung = 5; });
      vat(0, () => {
        const t = tg - bd, gy = giaY(), top = gy - kichBinh().h + 4, by = benY();
        c.fillStyle = '#ff3b3b'; rr(x - 46, by - 18, 44, 16, 3); c.fill(); c.fillStyle = '#9aa3ad'; rr(x + 2, by - 18, 44, 16, 3); c.fill();
        c.fillStyle = '#fff'; c.font = '800 11px "Baloo 2", system-ui'; c.textAlign = 'center'; c.fillText('N', x - 24, by - 6); c.fillText('S', x + 24, by - 6);
        const p = Math.max(0, Math.min(1, (t - 0.6) / 0.6));
        for (let i = -4; i <= 4; i++) {
          const hh = (34 - Math.abs(i) * 5.5) * p * (1 + Math.sin(tg * 6 + i) * 0.06);
          const bx2 = x + i * 15;
          const g = c.createLinearGradient(bx2 - 7, 0, bx2 + 7, 0); g.addColorStop(0, '#0b0a0a'); g.addColorStop(0.45, '#4a4f58'); g.addColorStop(1, '#0b0a0a');
          c.fillStyle = g; c.beginPath(); c.moveTo(bx2 - 8, top + 4); c.lineTo(bx2, top - hh); c.lineTo(bx2 + 8, top + 4); c.closePath(); c.fill();
        }
      });
      return 2.6;
    },
    tim() {
      const x = cx(), bd = tg; st.binh = 'dia'; st.mau = 'rgba(250,250,225,0.65)'; st.muc = 0.9;
      const nhip = 0.75;
      for (let i = 0; i < 6; i++) hen(0.4 + i * nhip, () => { AmThanh.dap(); if (i === 1) chu('THÌNH THỊCH!', { co: 44, mau: '#ff4f8b', vien: '#2a1c12', song: 1.6 }); });
      vat(0, () => {
        const t = tg - bd, gy = giaY() - 12;
        const ph = ((t - 0.4) % nhip) / nhip; const co = t > 0.4 ? (ph < 0.18 ? 1 - ph / 0.18 * 0.3 : 0.7 + (ph - 0.18) / 0.82 * 0.3) : 1;
        const rx = 30 * (1.25 - co * 0.25) * co, ry = 11 * co + 4;
        c.strokeStyle = '#6e757d'; c.lineWidth = 4; c.beginPath(); c.moveTo(x + 90, gy - 70); c.lineTo(x + 26, gy - 4); c.stroke();
        c.fillStyle = '#4f565d'; c.beginPath(); c.arc(x + 90, gy - 70, 5, 0, 7); c.fill();
        const g = c.createRadialGradient(x - 8, gy - 6, 2, x, gy, rx + 6); g.addColorStop(0, '#ffffff'); g.addColorStop(0.4, '#cfd6de'); g.addColorStop(1, '#7d8792');
        c.fillStyle = g; c.beginPath(); c.ellipse(x, gy, rx + 12 * (1 - co), ry, 0, 0, 7); c.fill(); c.strokeStyle = '#2a1c12'; c.lineWidth = 2; c.stroke();
        if (ph < 0.2 && t > 0.4) for (let i = 0; i < 2; i++) hat({ x: x + R(-20, 20), y: gy - 6, vy: R(-90, -40), song: 0.6, co: 2.5, kieu: 'bot', mau: 'rgba(255,255,255,0.9)' });
      });
      return 0.6 + 6 * nhip;
    },
    naCl2() {
      const x = cx(); st.binh = 'chai'; st.mau = 'rgba(210,240,110,0.6)'; st.muc = 0.95;
      chu('KHÍ CLO LỤC...', { co: 30, mau: '#d7f36a', vien: '#2a1c12', song: 0.8 });
      hen(0.6, () => {
        AmThanh.vu(); AmThanh.xeo(2); chop = 0.8; mauChop = '#fff3a0'; rung = 10;
        chu('LỬA VÀNG CHÓI!', { co: 56, mau: '#ffe14a', vien: '#2a1c12' });
        phat(1.8, (dt, k) => { lua(x, giaY() - 40, 3, { rong: 18, mau: 'rgba(255,225,40,1)', manh: 1.2, to: 1.1, dai: 0.6 }); hat({ x, y: giaY() - 50, kieu: 'mem', cong: true, co: 50, lon: 20, song: 0.2, mau: 'rgba(255,220,60,1)', mo: 0.8 }); if (k > 0.25) khoi(x, miengY() - 10, 3, { rong: 24, mau: '#ffffff', mo: 0.95, to: 1.6, manh: 1.4 }); st.mau = tronMau('rgba(210,240,110,0.6)', 'rgba(250,250,250,0.92)', k); });
      });
      hen(2.4, () => chu('KHÓI MUỐI ĂN!', { co: 40, mau: '#ffffff', vien: '#2a1c12' }));
      return 3.2;
    },
    choSua() {
      const x = cx(), bd = tg; st.binh = 'ong'; st.mau = 'rgba(230,240,255,0.25)'; st.muc = 0.95;
      chu('châm lửa...', { co: 30, mau: '#ffffff', vien: '#2a1c12', song: 0.7 });
      hen(0.6, () => {
        phat(0.32, (dt, k) => { const yy = miengY() + 10 + k * (giaY() - miengY() - 20); lua(x, yy, 10, { rong: 16, mau: 'rgba(70,130,255,1)', manh: 0.4, to: 1.1 }); hat({ x, y: yy, kieu: 'mem', cong: true, co: 40, lon: 30, song: 0.25, mau: 'rgba(90,150,255,1)', mo: 1 }); });
        hen(0.3, () => {
          AmThanh.sua(); rung = 16; chop = 0.7; mauChop = '#9fc0ff';
          chu('GÂU!!!', { co: 100, mau: '#2ec4f1', vien: '#2a1c12' });
          lua(x, miengY(), 40, { rong: 14, mau: 'rgba(70,130,255,1)', manh: 2.6, to: 1.3 });
          st.mau = 'rgba(250,225,80,0.55)';
          hen(0.7, () => { AmThanh.sua(); chu('gâu...', { co: 40, mau: '#ffffff', vien: '#2a1c12', y: VH * 0.25 }); });
        });
      });
      vat(0, () => { const t = tg - bd; if (t < 1) return; c.fillStyle = 'rgba(240,200,30,0.85)'; c.fillRect(x - 25, giaY() - 20, 50, 14); c.fillStyle = 'rgba(240,200,30,0.4)'; c.fillRect(x - 27, miengY() + 30, 6, giaY() - miengY() - 50); });
      return 2.8;
    },
    noTre() {
      const x = cx(); st.binh = 'chai'; st.mau = 'rgba(235,245,255,0.3)'; st.muc = 0.95;
      phat(3.2, (dt, k) => { const n = k < 0.25 ? 3 : 1; lua(x, miengY() - 2, n, { rong: 4, mau: k < 0.25 ? 'rgba(255,200,40,1)' : 'rgba(110,160,255,1)', to: 0.7 * (1 - k * 0.7), manh: 0.5 * (1 - k * 0.6) }); });
      chu('lửa vàng...', { co: 30, mau: '#ffd23f', vien: '#2a1c12', song: 1 });
      hen(1.2, () => chu('lửa xanh nhỏ dần...', { co: 28, mau: '#9fc0ff', vien: '#2a1c12', song: 1.1 }));
      hen(2.4, () => chu('...tắt rồi à?', { co: 30, mau: '#ffffff', vien: '#2a1c12', song: 0.9 }));
      hen(3.3, () => { no(x, miengY() + 40, 4.5, { mau: 'rgba(255,240,200,1)', chop: '#ffffff' }); chu('ĐOÀNG!!!', { co: 96, mau: '#ffffff', vien: '#ff4f8b' }); st.binhVo = true; manh(x, giaY() - 60, 20); });
      return 4.8;
    },
    suiKhi(fx) {
      const x = cx(); AmThanh.suiBot(2.5); AmThanh.xeo(2);
      phat(2.5, () => { for (let i = 0; i < 3; i++) hat({ x: x + R(-45, 45), y: giaY() - 10, vy: R(-160, -60), song: 0.8, co: R(3, 6), kieu: 'bot', mau: 'rgba(255,255,255,0.95)' }); if (Math.random() < 0.3) khoi(x, miengY(), 1, { rong: 30, mau: fx.mau || '#e8e3d0', mo: 0.6, to: 1 }); });
      chu('XÈO XÈO! MÙI HĂNG!', { co: 38, mau: '#ffffff', vien: '#2a1c12' });
      return 2.8;
    },
    hopBay() {
      const x = cx(); st.muc = Math.max(st.muc, 0.3);
      const hop = { y: 0, vy: 0, bay: false, xoay: 0 };
      phat(1, () => { for (let i = 0; i < 2; i++) hat({ x: x + R(-40, 40), y: giaY() - 10, vy: R(-120, -50), song: 0.7, co: R(2, 5), kieu: 'bot', mau: 'rgba(255,255,255,0.9)' }); });
      AmThanh.suiBot(1);
      hen(1, () => {
        AmThanh.no(3.2); rung = 20; chop = 0.6; mauChop = '#ffe0a0';
        chu('BÙMMM!', { co: 84, mau: '#ffb020', vien: '#2a1c12' });
        hop.bay = true; hop.vy = -1400;
        lua(x, miengY() - 20, 70, { rong: 50, mau: 'rgba(255,190,40,1)', manh: 1.8, to: 1.6, tan: 2 });
        khoi(x, miengY() - 40, 40, { rong: 70, mau: '#2a2228', mo: 0.8, to: 1.6, manh: 2, tan: 2.5 });
        vetBoHong(x, 14, 130); vetBoHong(x + 70, 30, 80);
        for (let i = 0; i < 40; i++) hat({ x: x + R(-160, 160), y: R(0, 60), vy: R(20, 80), vx: R(-20, 20), g: 60, song: 3, co: R(2, 4), kieu: 'giot', mau: '#2a2228' });
      });
      vat(0, () => {
        const dt = dtKhung;
        if (hop.bay) { hop.vy += 2600 * dt; hop.y += hop.vy * dt; hop.xoay += 0.12; const tran = -(giaY() - 140) + 4; if (hop.y < tran) { hop.y = tran; hop.vy = Math.abs(hop.vy) * 0.3; AmThanh.bop(); chu('CỐP!', { co: 40, y: 40, mau: '#ffd23f' }); } if (hop.y > 0) { hop.y = 0; hop.vy = 0; hop.bay = false; hop.xoay = 0; } }
        c.save(); c.translate(x, giaY() - 70 + hop.y); c.rotate(Math.sin(hop.xoay) * 0.5);
        c.fillStyle = '#c9cfd8'; c.strokeStyle = '#2a1c12'; c.lineWidth = 3; rr(-80, -70, 160, 140, 8); c.fill(); c.stroke();
        c.fillStyle = '#ff4f8b'; c.fillRect(-80, -20, 160, 26); c.fillStyle = '#fff'; c.font = '800 14px "Baloo 2", system-ui'; c.textAlign = 'center'; c.fillText('HỘP THIẾC', 0, -2);
        c.restore();
      });
      return 3.4;
    },
    ni3() {
      const x = cx(), bd = tg; st.binh = 'dia'; st.mau = 'rgba(40,30,40,0.95)'; st.muc = 0.7;
      chu('đang khô dần...', { co: 30, mau: '#ffffff', vien: '#2a1c12', song: 1.2 });
      let no2 = false;
      hen(2.2, () => { no2 = true; AmThanh.bop(); AmThanh.no(1.6); rung = 10; chu('TẠCH!!', { co: 76, mau: '#c58cff', vien: '#2a1c12' }); khoi(x, miengY() - 10, 50, { rong: 50, tan: 3, manh: 2, to: 1.8, mau: '#8a3bd1', mo: 0.8, dai: 1.4 }); st.mau = 'rgba(160,110,200,0.4)'; st.muc = 0.3; });
      vat(0, () => {
        if (no2) return; const t = tg - bd; if (t < 0.6) return;
        const k = Math.min(1, (t - 0.6) / 1.6); const fx2 = x + 180 * (1 - k) + Math.sin(t * 9) * 14 * (1 - k), fy = miengY() - 120 * (1 - k) + Math.cos(t * 11) * 10 * (1 - k) - 6;
        c.fillStyle = '#1d1a1f'; c.beginPath(); c.ellipse(fx2, fy, 6, 4, 0, 0, 7); c.fill();
        c.fillStyle = 'rgba(200,230,255,0.8)'; const vc2 = Math.sin(t * 60) * 3; c.beginPath(); c.ellipse(fx2 - 3, fy - 5 - vc2, 4, 2.5, -0.5, 0, 7); c.ellipse(fx2 + 3, fy - 5 - vc2, 4, 2.5, 0.5, 0, 7); c.fill();
      });
      return 3.8;
    },
    cauVong() {
      const x = cx(); st.binh = 'dia'; st.mau = 'rgba(240,250,255,0.6)'; st.muc = 0.6;
      const mau = ['rgba(255,30,70,1)', 'rgba(30,230,180,1)', 'rgba(255,160,30,1)'];
      AmThanh.vu(); chu('CẦU VỒNG LỬA...', { co: 38, mau: '#ffffff', vien: '#2a1c12', song: 1.5 });
      phat(1.8, () => { mau.forEach((m, i) => lua(x - 40 + i * 40, miengY(), 2, { rong: 6, mau: m, manh: 1.2 })); });
      let binhR = 0; const bd = tg;
      hen(1.8, () => { binhR = 1; chu('rót thêm methanol...', { co: 28, mau: '#ffffff', vien: '#2a1c12', song: 0.7 }); });
      hen(2.4, () => {
        no(x, miengY() - 20, 3.5, { mau: 'rgba(255,150,40,1)' }); chu('PHỪNG!!! LỬA TẠT!', { co: 64, mau: '#ff8a1f', vien: '#2a1c12' });
        for (let i = 0; i < 80; i++) hat({ x: x + 60, y: miengY() - 30, vx: R(80, 600), vy: R(-200, 120), g: -40, keo: 1, song: R(0.5, 1.1), co: R(14, 30), lon: R(20, 50), kieu: 'lua' });
        binhR = 2;
      });
      vat(0, () => {
        if (!binhR) return; const t = tg - bd;
        c.save(); c.translate(x + 120, miengY() - 70); c.rotate(binhR === 1 ? -0.9 * Math.min(1, (t - 1.8) / 0.4) : -0.9);
        c.fillStyle = 'rgba(240,250,255,0.9)'; c.strokeStyle = '#2a1c12'; c.lineWidth = 3; rr(-22, -60, 44, 80, 8); c.fill(); c.stroke();
        c.fillStyle = '#ff2a4a'; c.fillRect(-22, -30, 44, 20); c.fillStyle = '#fff'; c.font = '800 10px "Baloo 2", system-ui'; c.textAlign = 'center'; c.fillText('MeOH', 0, -16);
        c.restore();
      });
      return 3.4;
    },
    tiaThep() {
      const x = cx(), bd = tg; st.binh = 'dia'; st.mau = 'rgba(200,200,205,0.5)'; st.muc = 0.3;
      AmThanh.lepBep(50, 3.2); chu('MƯA SAO!', { co: 54, mau: '#ffd23f', vien: '#2a1c12', song: 2 });
      phat(3.2, (dt, k) => {
        tiaLua(x + R(-20, 20), miengY() - 30, 7, { manh: 0.65, mau: Math.random() < 0.4 ? '#ffffff' : Math.random() < 0.5 ? '#ffd27a' : '#ff9a2a', g: 380, dai: 1.2 });
        if (Math.random() < 0.15) hat({ x: x + R(-24, 24), y: miengY() - 30, vx: R(-40, 40), vy: R(0, 60), g: 600, song: 1.2, co: R(3, 5), kieu: 'giot', mau: '#ffb347', cong: true });
        nong = Math.max(nong, 0.25);
      });
      vat(0, () => {
        const t = tg - bd, k = Math.min(1, t / 0.6) * (t < 3.4 ? 1 : Math.max(0, 1 - (t - 3.4)));
        const cy = miengY() - 30;
        c.lineWidth = 2; for (let i = 0; i < 40; i++) { const a = i * 2.4, r = 10 + (i % 7) * 3.4; c.strokeStyle = k > 0.2 && i % 3 ? `rgba(255,${120 + Math.round(Math.sin(tg * 20 + i) * 60 + 60)},40,${0.6 + k * 0.4})` : '#7d858f'; c.beginPath(); c.arc(x + Math.cos(a) * r * 0.5, cy + Math.sin(a) * r * 0.4, r * 0.7, a, a + 2); c.stroke(); }
        if (k > 0) { c.globalCompositeOperation = 'lighter'; c.globalAlpha = 0.6 * k; c.drawImage(sprite('rgba(255,170,60,1)'), x - 70, cy - 70, 140, 140); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; }
      });
      return 3.6;
    },
    nuiLuaCrom() {
      const x = cx(), bd = tg; st.binh = 'dia'; st.mau = 'rgba(255,110,30,0.95)'; st.muc = 0.7;
      AmThanh.lepBep(40, 3.6); chu('NÚI LỬA!', { co: 56, mau: '#ff8a1f', vien: '#2a1c12' });
      phat(3.6, () => {
        tiaLua(x, miengY() - 10, 4, { goc: -Math.PI / 2, xoe: 0.7, manh: 0.7, mau: Math.random() < 0.5 ? '#ffb020' : '#ff6a1a', g: 500 });
        if (Math.random() < 0.7) hat({ x: x + R(-10, 10), y: miengY() - 20, vx: R(-120, 120), vy: R(-260, -80), g: 500, song: 1.4, co: R(2, 4), kieu: 'giot', mau: '#3f7d2c' });
        if (Math.random() < 0.25) khoi(x, miengY() - 30, 1, { mau: '#7aa86a', mo: 0.4 });
      });
      vat(0, () => {
        const t = tg - bd, k = Math.min(1, t / 3.4);
        const gy = giaY() - kichBinh().h, w2 = 30 + 90 * k, h2 = 14 + 110 * k;
        c.fillStyle = '#2f6b22'; c.beginPath(); c.moveTo(x - w2, gy + 4); c.quadraticCurveTo(x - w2 * 0.3, gy - h2 * 1.1, x, gy - h2); c.quadraticCurveTo(x + w2 * 0.3, gy - h2 * 1.1, x + w2, gy + 4); c.closePath(); c.fill();
        c.fillStyle = '#4f9a3a'; for (let i = 0; i < 14; i++) { c.beginPath(); c.arc(x + Math.sin(i * 2.7) * w2 * 0.6, gy - (i / 14) * h2 * 0.8, 4, 0, 7); c.fill(); }
        if (t < 3.6) { c.fillStyle = '#ffb020'; c.beginPath(); c.arc(x, gy - h2, 6 + Math.sin(tg * 30) * 2, 0, 7); c.fill(); }
      });
      return 4;
    },
    bongXa() {
      const x = cx(); st.mau = 'rgba(160,240,140,0.6)'; st.muc = Math.max(st.muc, 0.5);
      AmThanh.suiBot(1.6); chu('BONG BÓNG BAY...', { co: 32, mau: '#ffffff', vien: '#2a1c12', song: 1.4 });
      phat(1, () => { if (Math.random() < 0.4) hat({ x: x + R(-30, 30), y: miengY(), vx: R(-30, 30), vy: R(-110, -70), g: 0, keo: 0, song: 1.7, co: R(9, 18), kieu: 'bot', mau: 'rgba(210,240,255,0.55)' }); });
      hen(1.7, () => {
        const y = miengY() - 170;
        no(x, y, 2.5, { mau: 'rgba(255,240,200,1)', chop: '#ffffff' });
        chu('PHỪNG!', { co: 80, mau: '#fff6c2', vien: '#ff4f8b' });
        phat(0.8, () => lua(x, y, 14, { rong: 50, mau: 'rgba(255,250,220,1)', to: 2, manh: 1.4, tan: 2 }));
      });
      return 3;
    },
    tienKhongChay() {
      const x = cx(), bd = tg; st.mau = 'rgba(235,248,255,0.6)'; st.muc = 0.5;
      chu('ĐỐT TIỀN?!', { co: 44, mau: '#8be33d', vien: '#2a1c12', song: 1 });
      hen(0.6, () => { AmThanh.vu(); });
      phat(2.6, (dt, k) => { if (tg - bd > 0.6) { lua(x + R(-60, 60), miengY() - 70, 4, { rong: 4, mau: Math.random() < 0.4 ? 'rgba(80,140,255,1)' : 'rgba(255,170,40,1)', to: 1, manh: 1 }); nong = Math.max(nong, 0.2); } });
      hen(3.2, () => { chu('VẪN NGUYÊN!', { co: 60, mau: '#8be33d', vien: '#2a1c12' }); AmThanh.ting(); });
      vat(0, () => {
        const y = miengY() - 74;
        c.strokeStyle = '#6e757d'; c.lineWidth = 5; c.beginPath(); c.moveTo(x + 150, y - 60); c.lineTo(x + 66, y); c.stroke();
        c.fillStyle = tg - bd > 3.2 ? '#8fcf7a' : '#9fd88a'; c.strokeStyle = '#2a1c12'; c.lineWidth = 3; rr(x - 70, y - 22, 140, 44, 5); c.fill(); c.stroke();
        c.strokeStyle = '#3d7a2a'; c.lineWidth = 2; rr(x - 62, y - 15, 124, 30, 4); c.stroke();
        c.fillStyle = '#2f6b22'; c.font = '900 20px "Baloo 2", system-ui'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('100', x, y + 1); c.textBaseline = 'alphabetic';
      });
      return 4;
    },
    bongBe() {
      const x = cx(), bd = tg; let con = true;
      hen(0.5, () => { chu('VẮT VỎ CAM...', { co: 30, mau: '#ff9a1f', vien: '#2a1c12', song: 0.8 }); giot(x - 140, miengY() - 120, 18, { goc: -0.3, xoe: 0.25, manh: 0.6, mau: 'rgba(255,170,40,0.95)' }); });
      hen(1.3, () => { con = false; AmThanh.bop(); AmThanh.no(0.8); rung = 8; chu('BỐP!', { co: 86, mau: '#ff4f8b', vien: '#2a1c12' }); for (let i = 0; i < 16; i++) hat({ x, y: miengY() - 120, vx: R(-320, 320), vy: R(-320, 120), g: 600, song: 1.4, co: R(4, 9), kieu: 'manh', xoay: R(0, 6), vxoay: R(-12, 12), mau: '#ff4f8b' }); });
      vat(0, () => {
        if (!con) return; const t = tg - bd, y = miengY() - 120 + Math.sin(t * 3) * 4;
        c.strokeStyle = '#2a1c12'; c.lineWidth = 2; c.beginPath(); c.moveTo(x, y + 58); c.quadraticCurveTo(x + 10, y + 90, x, giaY() - 30); c.stroke();
        c.fillStyle = '#ff4f8b'; c.beginPath(); c.ellipse(x, y, 46, 56, 0, 0, 7); c.fill(); c.lineWidth = 3; c.stroke();
        c.fillStyle = 'rgba(255,255,255,0.6)'; c.beginPath(); c.ellipse(x - 16, y - 20, 9, 15, -0.4, 0, 7); c.fill();
        c.fillStyle = '#ff4f8b'; c.beginPath(); c.moveTo(x - 6, y + 62); c.lineTo(x + 6, y + 62); c.lineTo(x, y + 54); c.fill();
        const vx = x - 170; c.fillStyle = '#ff9a1f'; c.beginPath(); c.ellipse(vx, miengY() - 130, 22, 14, 0.3, 0, 7); c.fill(); c.strokeStyle = '#2a1c12'; c.stroke();
      });
      return 2.4;
    },
    flash() {
      const x = cx(); let con = true; st.binh = 'dia'; st.muc = 0;
      vat(0, () => { if (!con) return; c.fillStyle = '#fffdf6'; c.strokeStyle = '#2a1c12'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x - 50, miengY() - 6); c.lineTo(x + 46, miengY() - 12); c.lineTo(x + 52, miengY() - 2); c.lineTo(x - 44, miengY() + 2); c.closePath(); c.fill(); c.stroke(); });
      hen(0.5, () => {
        con = false; chop = 1.3; mauChop = '#fff1c4'; AmThanh.vu(); AmThanh.bop(); rung = 6;
        chu('LÓE!', { co: 96, mau: '#ffd23f', vien: '#2a1c12' });
        for (let i = 0; i < 60; i++) hat({ x: x + R(-50, 50), y: miengY() - 6, vx: R(-120, 120), vy: R(-380, -120), g: -40, keo: 1.5, song: R(0.15, 0.35), co: R(18, 36), lon: R(20, 50), kieu: 'lua', mau: 'rgba(255,200,60,1)' });
      });
      hen(1.1, () => chu('không tro, không khói', { co: 26, mau: '#ffffff', vien: '#2a1c12', song: 1.2 }));
      return 2.2;
    },
    voiPhun() {
      const x = cx(); st.binh = 'chai'; st.mau = 'rgba(200,230,255,0.35)'; st.muc = 0.08;
      chu('nước dâng chậm...', { co: 30, mau: '#ffffff', vien: '#2a1c12', song: 1.2 });
      phat(1.2, (dt, k) => { st.muc = 0.08 + k * 0.06; });
      hen(1.2, () => {
        AmThanh.phut(); AmThanh.xit(1.8); rung = 8;
        chu('PHỤT! VÒI HỒNG!', { co: 56, mau: '#ff4f8b', vien: '#2a1c12' });
        st.mau = 'rgba(255,70,160,0.92)';
        phat(1.8, (dt, k) => {
          st.muc = 0.14 + k * 0.76;
          for (let i = 0; i < 6; i++) hat({ x: x + R(-3, 3), y: giaY() - 10, vx: R(-60, 60), vy: R(-620, -420), g: 900, keo: 0.2, song: 0.55, co: R(3, 5), kieu: 'giot', mau: '#ff5fae' });
          if (k > 0.6 && Math.random() < 0.5) giot(x, miengY(), 2, { goc: -Math.PI / 2, xoe: 0.6, manh: 0.6, mau: '#ff5fae', dinh: 'rgba(255,80,170,0.5)' });
        });
      });
      return 3.4;
    },
    xuMau(fx) {
      const x = cx(), bd = tg; st.binh = 'dia'; st.mau = 'rgba(225,230,236,0.7)'; st.muc = 0.7;
      const doi = fx.vang ? 0.9 : 1.2;
      if (!fx.vang) { AmThanh.suiBot(1.4); chu('chạm kẽm...', { co: 30, mau: '#ffffff', vien: '#2a1c12', song: 1 }); }
      else { chu('hơ lửa...', { co: 30, mau: '#ffffff', vien: '#2a1c12', song: 0.9 }); }
      hen(doi, () => { AmThanh.leng(10); chu(fx.vang ? 'VÀNG ÓNG!!' : 'BẠC!', { co: 64, mau: fx.vang ? '#ffd23f' : '#eef2f8', vien: '#2a1c12' }); for (let i = 0; i < 30; i++) hat({ x: x + R(-30, 30), y: miengY() - 30 + R(-30, 30), vx: R(-160, 160), vy: R(-200, 40), g: 100, song: 0.9, co: 3, kieu: 'tia', cong: true, mau: fx.vang ? '#ffd23f' : '#ffffff' }); });
      vat(0, () => {
        const t = tg - bd, k = Math.min(1, Math.max(0, (t - doi + 0.3) / 0.4));
        const y = miengY() - 30;
        const m0 = fx.vang ? 'rgba(222,228,236,1)' : 'rgba(210,122,62,1)', m1 = fx.vang ? 'rgba(242,194,58,1)' : 'rgba(222,228,236,1)';
        const m = tronMau1(m0, m1, k);
        c.fillStyle = m; c.strokeStyle = '#2a1c12'; c.lineWidth = 3; c.beginPath(); c.arc(x, y, 30, 0, 7); c.fill(); c.stroke();
        c.strokeStyle = 'rgba(42,28,18,0.35)'; c.lineWidth = 2; c.beginPath(); c.arc(x, y, 23, 0, 7); c.stroke();
        c.fillStyle = 'rgba(42,28,18,0.45)'; c.font = '900 24px "Baloo 2", system-ui'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('1', x, y + 1); c.textBaseline = 'alphabetic';
        const sx = Math.sin(tg * 2) * 20; c.fillStyle = 'rgba(255,255,255,0.55)'; c.beginPath(); c.ellipse(x + sx * 0.4 - 8, y - 12, 7, 4, -0.6, 0, 7); c.fill();
      });
      return doi + 1.4;
    },
    khongGi() { khoi(cx(), miengY(), 2, { mau: '#ffffff', mo: 0.4, to: 0.6 }); chu('...', { co: 50, mau: '#ffffff', vien: '#7b5cff' }); return 1.2; }
  };

  /* ---------- dụng cụ cấp cứu: hoạt cảnh ---------- */
  function dungCu(id, ketQua) {
    const x = cx(), by = benY();
    const tuTrai = (mau, kieu) => phat(1.0, () => { for (let i = 0; i < 6; i++) hat({ x: 20, y: by - 70, vx: (x - 20) * R(1.6, 2.4), vy: R(-30, 60), keo: 1.2, song: R(0.6, 1.1), co: R(8, 16), lon: R(30, 60), kieu: 'mem', mau, mo: 0.85, khoi: kieu === 'khoi' }); });
    if (id === 'co2') { tuTrai('#ffffff', 'khoi'); AmThanh.xit(1); }
    else if (id === 'abc') { tuTrai('#fff2b8', 'khoi'); AmThanh.xit(1); }
    else if (id === 'cat') { AmThanh.cat(); phat(1.1, () => { for (let i = 0; i < 10; i++) hat({ x: x + R(-60, 60), y: R(-10, 20), vy: R(300, 600), g: 800, song: 1.5, co: R(2, 4), kieu: 'giot', mau: '#d8b26a', dinh: 'rgba(200,160,90,0.8)' }); }); }
    else if (id === 'chan') { st.chan = 1.8; AmThanh.thamDam(); }
    else if (id === 'nuoc') { AmThanh.nuoc(); giot(30, by - 120, 70, { goc: -0.25, xoe: 0.35, manh: 1.4, mau: 'rgba(90,180,255,0.95)' }); }
    else if (id === 'ruamat') { st.vongMat = 3; AmThanh.nuoc(); }
    else if (id === 'voisen') { st.mua = 2.2; AmThanh.nuoc(); AmThanh.xit(2); }
    else if (id === 'tuhut') { st.quat = 3; AmThanh.quat(3); }
    else if (id === 'lau') { st.lau = 1.8; AmThanh.xit(0.6); }
    if (ketQua === 'te') {
      const sc = st.suCo;
      hen(0.5, () => {
        if (sc && sc.loai === 'lua') { no(x, by - 20, 3, { mau: sc.mau }); chuNo(3); lua(x, by - 10, 80, { rong: 120, manh: 2, to: 2 }); }
        else if (sc && sc.loai === 'khi') { khoi(x, by - 80, 30, { rong: 120, tan: 3, to: 2, mau: sc.mau, mo: 0.8 }); chu('KHỤ KHỤ KHỤ!', { co: 50, mau: '#ffffff' }); }
        else { chu('TỆ HƠN!', { co: 54, mau: '#ff2a4a', vien: '#ffffff' }); rung = 8; }
      });
    }
  }

  return {
    khoiTao, st, FX, dungCu, chu, hen, no,
    get heSo() { return heSo; }, set heSo(v) { heSo = Math.max(0.5, Math.min(2, v)); },
    vatTai(clientX, clientY) { // vật trên tường ở vị trí chuột (null nếu không có)
      const r = cv.getBoundingClientRect(); const x = (clientX - r.left) / s, y = (clientY - r.top) / s;
      for (let i = HOP.length - 1; i >= 0; i--) { const h = HOP[i]; if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) return h.id; }
      return null;
    },
    choiVat(id) { // hoạt cảnh khi bấm đồ vật
      if (id === 'cuaSo') { DV.chim = tg; AmThanh.xit(0.25); }
      else if (id === 'bangTH') { const ok = []; for (let r = 0; r < 7; r++) for (let k = 0; k < 18; k++) { if (r === 0 && k > 0 && k < 17) continue; if ((r === 1 || r === 2) && k > 1 && k < 12) continue; ok.push(r * 18 + k); } DV.sangO = ok[Math.floor(Math.random() * ok.length)]; DV.sangOT = tg; AmThanh.ting(); }
      else if (id === 'dongHo') { DV.quayDH = tg + 1.6; AmThanh.leng(5); }
      else if (id === 'bienBao') { DV.lacBien = tg + 1.2; AmThanh.bop(); }
      else if (id === 'tuHut') { st.quat = 3; AmThanh.quat(3); }
      else if (id.startsWith('lo:')) { DV.nhayLo[+id.slice(3)] = tg; AmThanh.tom(); }
    },
    get tg() { return tg; },
    get tocDo() { return tocDo; }, set tocDo(v) { tocDo = v; }, dungBang(t) { if (BANG[t]) { B = BANG[t]; vanKhac = null; nenGK = null; banGK = null; } },
    tatDen: false,
    datToi(v) { toiDich = v ? 1 : 0; this.tatDen = v; },
    chay(fx) { const f = FX[fx.k] || FX.khongGi; return f(fx); },
    roiChat(chat) {
      return new Promise((res) => {
        const d = { x: cx() + R(-10, 10), y: -30, mau: chat.mau, loai: chat.loai };
        st.dangRoi.push(d);
        const dich = st.binhVo ? giaY() - 30 : mucY();
        const v0 = 0; let v = v0;
        const id = setInterval(() => {
          v += 60; d.y += v * 0.016 * 18;
          if (d.y >= dich) {
            clearInterval(id); st.dangRoi.splice(st.dangRoi.indexOf(d), 1);
            if (chat.loai === 'long') { st.muc = Math.min(0.85, st.muc + 0.28); } else st.muc = Math.max(st.muc, 0.06);
            st.mau = tronMau(st.mau, chat.mau, chat.loai === 'long' ? 0.55 : 0.2);
            giot(d.x, dich, 8, { manh: 0.35, mau: chat.mau === '#ffffff' ? 'rgba(200,230,255,0.9)' : chat.mau });
            matNuoc = tg; AmThanh.tom(); res();
          }
        }, 16);
      });
    },
    lamMoi() { vetMau = null; VAT.length = 0; st.binhVo = false; st.binh = 'coc'; st.muc = 0; st.mau = 'rgba(191,233,255,0)'; st.cot = null; st.ran = null; st.hoiNong = 0; st.sang = 0; },
    donPhong() { vc.clearRect(0, 0, vet.width, vet.height); st.botDong = 0; st.canhCua = 0; giotMan = []; st.khiMu = 0; },
    datSuCo(sc) { st.suCo = sc; },
    rung(v) { rung = Math.max(rung, v); },
    lauGiotMan(k) { giotMan.forEach((g) => { g.song = Math.min(g.song, g.tuoi + 0.6 + Math.random() * k); }); }
  };

  function tronMau(a, b, k) {
    const pa = docMau(a), pb = docMau(b);
    if (pa[3] < 0.05) return `rgba(${pb[0]},${pb[1]},${pb[2]},0.8)`;
    const m = pa.map((v, i) => i < 3 ? Math.round(v * (1 - k) + pb[i] * k) : 0.82);
    return `rgba(${m[0]},${m[1]},${m[2]},${m[3]})`;
  }
  function tronMau1(a, b, k) { const pa = docMau(a), pb = docMau(b); return `rgb(${pa.slice(0, 3).map((v, i) => Math.round(v * (1 - k) + pb[i] * k)).join(',')})`; }
  function docMau(m) {
    if (m[0] === '#') { const n = parseInt(m.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255, 1]; }
    const k = m.match(/[\d.]+/g).map(Number); return [k[0], k[1], k[2], k[3] == null ? 1 : k[3]];
  }
})();
