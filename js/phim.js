/* PHÒNG HÓA BÙM! — BỘ CHẠY PHIM (nạp sau truyen-canh.js, cong-trieu.js, lau-ri.js, phim-tieng.js, phim-du-lieu.js; trước truyen.js)
   window.Phim = {
     chay(ma, {xemLai})   chiếu một phim: 1–5 hoặc 'ket' (hình cuối chương). Trả Promise, xong hay bấm Bỏ qua đều trả về bình thường
     nhinQuanh(o)         một tấm tranh rộng để người chơi tự nhìn quanh, bấm từng món (chân Cổng Triều, Cảnh 7)
     toi()                phủ màn đen rồi trả về, để đổi cảnh phía sau mà người chơi không thấy; phim chiếu kế tiếp tự gỡ màn đen
     nhanh                số nhân đồng hồ phim (1 = bình thường), phép kiểm dùng để tua
   }
   Kịch bản quay của từng phim nằm ở phim-du-lieu.js (PHIM_CANH). Tranh ở phim/*.webp, cỡ chuẩn 1600 × 900, mọi tọa độ trong kịch bản quay tính theo cỡ đó.
   Mỗi cảnh quay:
     anh    tên tranh · lop: các lớp cắt rời đặt trên tranh [{anh, x, y, w, d, tho, nhip, tu, tat, di, lao, lac}], lac = [ngang, dọc, mấy giây một lượt] = đung đưa qua lại (lau, vẫy), tu và tat = giây lớp đó hiện ra và biến mất, di = [lệch lúc đầu, lệch lúc cuối, giây đi, giây dừng, nhún mấy điểm ảnh, giây mỗi bước]: nhân vật bước ngang; lao = [lệch ngang, lệch dọc, giây bắt đầu, giây tới nơi, run mấy điểm ảnh]: lao tới mỗi lúc một nhanh rồi khựng lại, run là bị chặn mà vẫn đang ghì; d = gần hay xa (1 = dính vào tranh, lớn hơn = gần máy quay, trôi nhanh hơn), tho = biên độ thở (0.004 = nhô lên xuống bốn phần nghìn)
     nv     true hoặc {d, tho, nhip, goc}: nhân vật cắt rời khỏi nền, là file <anh>-nv.webp cùng cỡ, đặt đúng chỗ cũ; <anh>.webp khi đó chỉ còn nền
     mat    [x, y, rộng, cao, [giây chớp...]]: mí mắt khép, file <anh>-mat.webp gồm hai ô chồng dọc (khép nửa, khép hẳn). Mỗi mục là giây bắt đầu chớp, hoặc [giây, nhắm bao lâu]
     mieng  [x, y, rộng, cao, ai]: miệng khép, file <anh>-mieng.webp. Che lên miệng đang mở trong tranh; người đó (ai, thường là 'lk') nói thì miệng mấp máy
     noi    [x, y, rộng, cao, ai]: ngược với mieng: miệng há, file <anh>-noi.webp, chỉ hiện từng nhịp lúc người đó (ai, thường là 'gs') nói; dùng khi tranh vẽ miệng ngậm
     ria    [x, y, rộng, cao, nhích]: bộ ria của Bá tước cắt rời, file <anh>-ria.webp, nhúc nhích lúc ông nói (nhích = mấy điểm ảnh, thường 3.5)
     may    đường máy quay [[giây, x, y, phóng]], x và y là điểm muốn nhìn vào, 0–1. Màn dọc của điện thoại chỉ thấy một phần bề ngang nên máy luôn bám theo điểm đó
     giay   dài tối thiểu; còn lời chưa nói hết thì cảnh tự dài ra
     loi    [{ai, chu, o, nghi}]: o = giây bắt đầu câu, nghi = nghỉ thêm sau câu trước (ms)
     moc    [[giây, tên việc, ...tham số]]: tiếng, nhac, tatNhac, im, rung, loe, mua, song (sóng xung kích), tocDo (vạch tốc độ), da (đá rơi)... xem VIEC bên dưới
     le     [[x, y đầu, y cuối, cỡ, giây trễ]...]: giọt nước lăn xuống (nước mắt của Bá tước)
     bien   [y chân trời, y mép dưới]: mặt biển lấp lánh, nằm giữa nền và lớp nhân vật nên chỉ dùng cho cảnh có nv
     den    đốm sáng thở trên tranh [{x, y, r, mau, nhip}] · mua 'len' | 'dung' | 'xuong' | '' (muaMau 'ri' | 'nuoc' | 'nau' | 'den') · vao 'cat' | 'mo' | 'den' cách nối với cảnh trước
     lam    tên một đoạn người chơi tự tay làm, trong PHIM_TAY
   Bật "Giảm chớp" (phb:giam-chop) thì bỏ lóe sáng, rung và đoạn trắng đen. Máy đặt giảm chuyển động thì máy quay đứng yên. */
window.Phim = (() => {
  const W = 1600, H = 900, NHA = ((document.currentScript || {}).src || 'js/phim.js').replace(/js\/phim\.js[^/]*$/, 'phim/');
  const giam = matchMedia('(prefers-reduced-motion: reduce)');
  const giamChop = () => { try { return localStorage.getItem('phb:giam-chop') === 'true'; } catch (e) { return false; } };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const T = window.PhimTieng, BO = Symbol('bỏ qua'); // BO: người chơi bấm Bỏ qua
  const kep = (v, a, b) => Math.min(b, Math.max(a, v)), em = (p) => p * p * (3 - 2 * p);
  const TEN = { gs: 'Mr. Vinh Messi', lk: 'Liko', fe: 'Bá tước Ferro', ke: '' };
  const duong = (ten) => NHA + ten + '.webp';
  const khoAnh = {}; // tên tranh → Promise<img>
  const nap = (ten) => khoAnh[ten] || (khoAnh[ten] = new Promise((r) => { const i = new Image(); i.onload = () => (i.decode ? i.decode().catch(() => {}) : Promise.resolve()).then(() => r(i)); i.onerror = () => { delete khoAnh[ten]; r(null); }; i.src = duong(ten); }));

  let den = null; // màn đen nối hai cảnh
  function manDen() { if (!den) { den = document.createElement('div'); den.className = 'ph-den'; den.setAttribute('aria-hidden', 'true'); document.body.appendChild(den); void den.offsetWidth; } den.classList.add('hien'); return den; }
  function goDen() { const d = den; den = null; if (d) { d.classList.remove('hien'); setTimeout(() => d.remove(), 900); } }
  async function toi() { manDen(); await new Promise((r) => setTimeout(r, giam.matches ? 60 : 900)); }

  /* ================= MỘT BUỔI CHIẾU ================= */
  function hatPhim() { // hạt phim: một ô nhiễu 256 × 256, nhích chỗ liên tục
    if (hatPhim.u) return hatPhim.u; const v = document.createElement('canvas'); v.width = v.height = 256; const c = v.getContext('2d'), d = c.createImageData(256, 256);
    for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = Math.random() * 255; d.data[i + 3] = 255; } c.putImageData(d, 0, 0); return (hatPhim.u = v.toDataURL('image/png'));
  }
  function moSan(nhan) {
    const lop = document.createElement('div'); lop.className = 'ph-lop'; lop.setAttribute('role', 'dialog'); lop.setAttribute('aria-modal', 'true'); lop.setAttribute('aria-label', nhan);
    lop.innerHTML = `<div class="ph-man"><div class="ph-ds"></div><canvas class="ph-mua" aria-hidden="true"></canvas><div class="ph-vien" aria-hidden="true"></div><div class="ph-hat" aria-hidden="true"></div><div class="ph-loe" aria-hidden="true"></div></div><div class="ph-duoi"><p class="ph-loi" aria-live="polite"></p><p class="ph-nhac"></p></div><button type="button" class="ph-qua">Bỏ qua</button>`;
    document.body.appendChild(lop); document.body.classList.add('tr-mo', 'phim-mo');
    const q = (s) => lop.querySelector(s), truoc = document.activeElement; q('.ph-hat').style.backgroundImage = `url(${hatPhim()})`;
    const st = { lop, man: q('.ph-man'), ds: q('.ph-ds'), loi: q('.ph-loi'), nhacEl: q('.ph-nhac'), loeEl: q('.ph-loe'), gio: 0, canh: [], het: false, cho: new Set(), rung: null, roi: { huong: -1, dich: -1, to: 0, dichTo: 0, ds: [] }, hat: [], chop: !giamChop() };
    const cv = q('.ph-mua'), c = cv.getContext('2d'); let vong = 0, truocT = 0, hatT = 0, co = { w: 0, h: 0, r: 1 };
    function doCo() { const r = st.man.getBoundingClientRect(), tl = Math.min(1.5, window.devicePixelRatio || 1); co = { w: r.width, h: r.height, r: tl }; cv.width = Math.round(r.width * tl); cv.height = Math.round(r.height * tl); st.co = co; }
    function khung(t) {
      vong = requestAnimationFrame(khung); const dt = Math.min(0.05, truocT ? (t - truocT) / 1000 : 0) * (api.nhanh || 1); truocT = t; if (st.dung) return;
      st.gio += dt; for (const x of [...st.cho]) x.nhip(dt);
      for (const k of st.canh) veCanh(st, k, dt);
      veMua(st, c, co, dt);
      if (st.chop && t - hatT > 90) { hatT = t; q('.ph-hat').style.backgroundPosition = `${(Math.random() * 256) | 0}px ${(Math.random() * 256) | 0}px`; }
    }
    // chờ theo giờ phim: chuyển sang cửa sổ khác thì phim đứng lại đợi. boDuoc = chạm vào màn hình là qua ngay
    st.doi = (giay, boDuoc) => new Promise((r, loi) => {
      if (st.het) { loi(BO); return; } let con = giay;
      const x = { nhip(dt) { con -= dt; if (con <= 0) xong(); }, cham() { if (boDuoc) xong(); }, huy() { st.cho.delete(x); loi(BO); } }; const xong = () => { st.cho.delete(x); r(); }; st.cho.add(x);
    });
    // chờ một Promise bên ngoài (đoạn người chơi tự làm) mà vẫn bỏ qua được
    st.doiViec = (p) => new Promise((r, loi) => { if (st.het) { loi(BO); return; } const x = { nhip() {}, cham() {}, huy() { st.cho.delete(x); loi(BO); } }; st.cho.add(x); Promise.resolve(p).then((v) => { st.cho.delete(x); r(v); }, (e) => { st.cho.delete(x); loi(e); }); });
    const boQua = () => { if (st.het) return; st.het = true; for (const x of [...st.cho]) x.huy(); };
    let chamCuoi = 0; const cham = () => { const n = performance.now(); if (n - chamCuoi < 320) return; chamCuoi = n; for (const x of [...st.cho]) x.cham(); };
    q('.ph-qua').onclick = (e) => { e.stopPropagation(); boQua(); }; lop.addEventListener('click', (e) => { if (!e.target.closest('.ph-tay, button')) cham(); });
    const phim = (e) => {
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); boQua(); return; }
      if ((e.key === ' ' || e.key === 'Enter') && !(document.activeElement && document.activeElement.closest('.ph-lop button, .ph-lop [role=button]'))) { e.preventDefault(); e.stopPropagation(); if (!e.repeat) cham(); }
    };
    document.addEventListener('keydown', phim, true); window.addEventListener('resize', doCo); doCo(); vong = requestAnimationFrame(khung);
    st.dong = async () => {
      st.het = true; manDen(); if (T) T.het(); await new Promise((r) => setTimeout(r, giam.matches ? 60 : 850));
      cancelAnimationFrame(vong); document.removeEventListener('keydown', phim, true); window.removeEventListener('resize', doCo); lop.remove(); document.body.classList.remove('tr-mo', 'phim-mo');
      if (truoc && truoc.isConnected && truoc.focus) truoc.focus({ preventScroll: true });
      const d = den; setTimeout(() => { if (den === d && !document.querySelector('.ph-lop')) goDen(); }, 220); // phim kế tiếp chiếu liền thì giữ màn đen
    };
    return st;
  }

  /* ---------- máy quay và các lớp tranh ---------- */
  function veCanh(st, k, dt) {
    k.t += dt; const c = k.c, m = c.may || [[0, 0.5, 0.5, 1]], t = giam.matches ? m[m.length - 1][0] : k.t;
    let i = 0; while (i < m.length - 1 && t >= m[i + 1][0]) i++;
    const a = m[i], b = m[Math.min(i + 1, m.length - 1)], p = a === b ? 1 : em(kep((t - a[0]) / (b[0] - a[0]), 0, 1));
    let x = a[1] + (b[1] - a[1]) * p, y = a[2] + (b[2] - a[2]) * p, z = a[3] + (b[3] - a[3]) * p;
    if (!giam.matches && !k.yen) { x += Math.sin(k.t * 0.42 + k.pha) * 0.0016; y += Math.cos(k.t * 0.33 + k.pha) * 0.0018; z += 0.0016 * k.t; } // tay máy hơi thở, hình không bao giờ chết cứng
    let dx = 0, dy = 0; const r = st.rung; if (r && !giam.matches) { r.t -= dt; if (r.t <= 0) st.rung = null; else { const v = r.manh * (r.t / r.dai) ** 2; dx = (Math.random() - 0.5) * v; dy = (Math.random() - 0.5) * v; } }
    const { w, h } = st.co, s = Math.max(w / W, h / H) * z, L = kep(w / 2 - x * W * s, w - W * s, 0), Tr = kep(h / 2 - y * H * s, h - H * s, 0);
    k.may.style.transform = `translate(${(L + dx).toFixed(2)}px, ${(Tr + dy).toFixed(2)}px) scale(${s.toFixed(5)})`;
    for (const o of k.lop) { // lớp gần thì trôi ngược hướng máy nhiều hơn lớp xa
      const d = (o.d || 1) - 1, gx = (0.5 - x) * d * W, gy = (0.5 - y) * d * H * 0.6, tho = o.tho && !giam.matches ? 1 + Math.sin(k.t * (o.nhip || 1.5) + k.pha) * o.tho : 1, zz = 1 + (z - 1) * d; let bx = 0, by = 0;
      if (o.di) { const [tu, toi, t0, t1, nhun = 7, buoc = 0.6] = o.di, q = giam.matches ? +(Math.abs(toi) <= Math.abs(tu)) : kep((k.t - t0) / (t1 - t0), 0, 1); bx = tu + (toi - tu) * (1 - (1 - q) ** 1.35); if (q > 0 && q < 1) by = -Math.abs(Math.sin((k.t - t0) / buoc * Math.PI)) * nhun * Math.min(1, (1 - q) * 6); }
      if (o.lao) { const [xa, cao, t0, t1, run = 0] = o.lao, q = giam.matches ? 1 : kep((k.t - t0) / (t1 - t0), 0, 1), v = 1 - q ** 2.4; bx += xa * v; by += cao * v; if (q === 1 && run && !giam.matches) { const e = run * (0.35 + 0.65 * Math.exp((t1 - k.t) * 2.2)); bx += (Math.random() - 0.5) * e; by += (Math.random() - 0.5) * e; } }
      if (o.lac && !giam.matches) { const g = Math.sin(k.t / (o.lac[2] || 1) * 6.283); bx += o.lac[0] * g; by += (o.lac[1] || 0) * g * g; }
      o.el.style.transform = `translate(${(gx + bx).toFixed(1)}px, ${(gy + by).toFixed(1)}px) scale(${zz.toFixed(4)}, ${(zz * tho).toFixed(4)})`;
      if (o.tat !== undefined || o.tu) o.el.style.visibility = k.t >= (o.tu || 0) && k.t < (o.tat ?? Infinity) ? '' : 'hidden';
    }
    if (k.le) k.le.style.transform = c.nv && k.lop[0] ? k.lop[0].el.style.transform : '';
    if (VA.some((v) => k[v])) veMat(st, k);
    for (const o of k.den) o.el.style.opacity = ((o.to === undefined ? 0.75 : o.to) * (0.72 + 0.28 * Math.sin(k.t * (o.nhip || 2) + (o.lech || 0)))).toFixed(3);
    while (k.moc.length && k.moc[0][0] <= k.t) { const [, ten, ...ts] = k.moc.shift(); if (VIEC[ten]) VIEC[ten](st, k, ...ts); }
    if (c.moiKhung) c.moiKhung(st, k, dt);
  }
  // Chớp mắt, mấp máy miệng: miếng vá nằm đúng trên mặt nên phải đi theo lớp nhân vật từng điểm ảnh
  const MO = [1, 1, 0, 1, 0, 0, 1, 1, 0, 1, 0]; // nhịp mở miệng khi nói, mỗi ô 0,11 giây
  function veMat(st, k) {
    const theo = k.c.nv && k.lop[0] ? k.lop[0].el.style.transform : '', n = st.dangNoi, noiDo = (ai) => !giam.matches && n && n.ai === ai && st.gio < n.den;
    if (k.mat) {
      let v = -1; if (!giam.matches) for (const m of k.c.mat[4] || []) { const [t0, dai] = [].concat(m, 0.11), u = k.t - t0; if (u >= 0 && u < dai + 0.12) v = u < 0.05 || u > dai + 0.05 ? 0 : 1; }
      k.mat.style.transform = theo; k.mat.style.visibility = v < 0 ? 'hidden' : 'visible'; if (v >= 0) k.mat.style.backgroundPosition = `0 ${v * 100}%`;
    }
    if (k.mieng) { k.mieng.style.transform = theo; k.mieng.style.visibility = giam.matches || (noiDo(k.c.mieng[4] || 'lk') && MO[Math.floor(st.gio / 0.11) % MO.length]) ? 'hidden' : 'visible'; }
    if (k.noi) { k.noi.style.transform = theo; k.noi.style.visibility = noiDo(k.c.noi[4] || 'gs') && MO[Math.floor(st.gio / 0.11) % MO.length] ? 'visible' : 'hidden'; }
    if (k.ria) { const len = noiDo('fe') ? MO[Math.floor(st.gio / 0.13) % MO.length] : 0; k.ria.style.transform = `${theo} translateY(${len ? -(k.c.ria[4] || 3.5) : 0}px)`; k.ria.style.visibility = len ? 'visible' : 'hidden'; }
  }
  const MAU_MUA = { nuoc: ['#bfe6f2', '#9fd8ea', '#fff'], ri: ['#d9803c', '#b5622a', '#ffd2a0'], nau: ['#7a5230', '#7a5230', '#c9a878'], den: ['#23252e', '#23252e', '#fff'] }; // [vệt, giọt, đốm sáng]
  const MAU_DA = { nau: ['#cdbfa6', '#8b7a62', '#2b2118'], dem: ['#61718a', '#39465e', '#141a28'] }; // [mặt sáng, mặt khuất, nét viền]
  // Các việc bấm giờ trong một cảnh quay
  const VIEC = {
    tieng(st, k, ten, to, them) { if (T) T.tieng(ten, { to, ...them }); },
    not(st, k, nua, tu, den2, nhip = 380, to = 1, he = 0) { const N = Truyen.NHAC[nua].slice(tu, den2).map((f) => f * Math.pow(2, he / 12)); N.forEach((f, i) => { let con = i * nhip / 1000; const x = { nhip(dt) { con -= dt; if (con <= 0) { st.cho.delete(x); if (T) T.not(f, { to }); } }, cham() {}, huy() { st.cho.delete(x); } }; st.cho.add(x); }); },
    nhac(st, k, ten, to, vao, tu) { if (T) T.nhac(ten, { to, vao, tu }); },
    tatNhac(st, k, giay) { if (T) T.tatNhac(giay); },
    im(st, k, giay) { if (T) T.im(giay); },
    rung(st, k, manh, dai) { if (st.chop) st.rung = { manh, dai, t: dai }; },
    loe(st, k, mau, giay = 0.5, to = 1) { const e = st.loeEl; if (!st.chop) { to = Math.min(to, 0.18); } e.style.transition = 'none'; e.style.background = mau; e.style.opacity = to; void e.offsetWidth; e.style.transition = `opacity ${giay}s ease-out`; e.style.opacity = 0; },
    mua(st, k, huong, to = 1, giay = 1.5) { const r = st.roi; r.dich = { len: -1, dung: 0, xuong: 1 }[huong] ?? r.dich; r.dichTo = huong ? to : 0; r.sau = giay; if (T) T.mua(!huong || huong === 'dung' ? 0 : 0.55 * to, giay); },
    mauMua(st, k, ten) { st.roi.mau = MAU_MUA[ten] || MAU_MUA.nuoc; },
    muaNgay(st, k, huong, to = 1) { VIEC.mua(st, k, huong, to, 0.05); st.roi.huong = st.roi.dich; st.roi.to = st.roi.dichTo; },
    lop(st, k, ten) { k.el.classList.add(ten); },
    boLop(st, k, ten) { k.el.classList.remove(ten); },
    vay(st, k, x, y, so = 14) { for (let i = 0; i < so; i++) st.hat.push(vayRi(k, x, y)); },
    bui(st, k, x, y, so, mau) { for (let i = 0; i < so; i++) st.hat.push({ kieu: 'bui', k, x: (x + (Math.random() - 0.5) * 0.3) * W, y: (y + (Math.random() - 0.5) * 0.3) * H, vx: (Math.random() - 0.5) * 20, vy: -14 - Math.random() * 26, r: 1.5 + Math.random() * 3, t: 2 + Math.random() * 2.5, mau: mau || '#ffd28a' }); },
    // Sóng xung kích: ba vòng nối nhau lan ra từ một điểm, det < 1 = vòng nhìn nghiêng. Giọt nước đang đứng yên giữa trời bị hất nhẹ rồi về chỗ
    song(st, k, x, y, to = 1, det = 1, mau = '#dff4ff') { if (giam.matches) return; for (let i = 0; i < 3; i++) st.hat.push({ kieu: 'song', k, x: x * W, y: y * H, vx: 0, vy: 0, t: 0.75 + i * 0.1, dai: 0.75, to: to * (1 - i * 0.22), det, mau }); st.roi.giat = { k, x: x * W, y: y * H, t: 0, manh: 46 * to }; },
    // Đá rơi: "so" cục rơi lần lượt trong mấy giây, quanh điểm (x, y), tản ra chừng "rong" bề ngang tranh
    da(st, k, x, y, rong = 0.3, so = 8, giay = 2, to = 1, mau = 'nau') {
      if (giam.matches) return;
      for (let i = 0; i < so; i++) {
        const r = (7 + Math.random() ** 2 * 26) * to, n = 6 + ((Math.random() * 3) | 0);
        st.hat.push({ kieu: 'da', k, tre: (i + Math.random()) / so * giay, x: (x + (Math.random() - 0.5) * rong) * W, y: y * H, vx: (Math.random() - 0.5) * 70, vy: Math.random() * 90, q: Math.random() * 6, vq: (Math.random() - 0.5) * 7, t: 1.7, mau: MAU_DA[mau] || MAU_DA.nau, hinh: Array.from({ length: n }, (_, j) => { const g = j / n * 6.283, d = r * (0.72 + Math.random() * 0.4); return [Math.cos(g) * d, Math.sin(g) * d * 0.8]; }) });
      }
    },
    // Vạch tốc độ kiểu truyện tranh, chụm về một điểm. Bật "Giảm chớp" thì các vạch đứng yên
    tocDo(st, k, x, y, giay = 1, to = 1, mau = '#fff1dc') { if (!giam.matches) st.td = { k, x: x * W, y: y * H, t: giay, dai: giay, to, mau, ds: [], doi: 0 }; }
  };
  const vayRi = (k, x, y) => ({ kieu: 'vay', k, x: x * W + (Math.random() - 0.5) * 60, y: y * H + (Math.random() - 0.5) * 40, vx: (Math.random() - 0.5) * 120, vy: -40 - Math.random() * 120, r: 3 + Math.random() * 7, q: Math.random() * 6, t: 2.2, mau: ['#b0541f', '#8f3d17', '#c96f2e', '#6e2a10'][(Math.random() * 4) | 0] });

  // Một điểm trên tranh đang nằm ở đâu trên màn hình
  function diem(o) { const m = /translate\((-?[\d.]+)px, (-?[\d.]+)px\) scale\(([\d.]+)\)/.exec(o.k.may.style.transform); return m && { s: +m[3], x: o.x * m[3] + +m[1], y: o.y * m[3] + +m[2] }; }
  // Mưa: huong -1 = rơi ngược lên trời, 0 = đứng yên thành hạt, 1 = rơi xuống như mưa thường
  function veMua(st, c, co, dt) {
    const r = st.roi, w = co.w, h = co.h; c.setTransform(co.r, 0, 0, co.r, 0, 0); c.clearRect(0, 0, w, h);
    const v = kep(dt / Math.max(0.05, (r.sau || 1.5) * 0.45), 0, 1); r.to += (r.dichTo - r.to) * v; r.huong += (r.dich - r.huong) * v;
    if (r.to > 0.01) {
      const n = Math.round((giam.matches ? 40 : 130) * Math.min(1.2, w / 900 + 0.35)); while (r.ds.length < n) r.ds.push({ x: Math.random(), y: Math.random(), z: 0.35 + Math.random() * 0.65 });
      let G = r.giat; if (G) { G.t += dt; const m = G.t < 2 && diem(G); if (m) G = { x: m.x, y: m.y, e: G.manh * m.s * Math.exp(-G.t * 2.6) * Math.sin(G.t * 9) }; else r.giat = G = null; }
      const dung = Math.abs(r.huong) < 0.08, nh = Math.abs(r.huong), mau = r.mau || MAU_MUA.nuoc; c.lineCap = 'round';
      for (const g of r.ds) {
        if (!giam.matches) g.y += r.huong * g.z * g.z * 1.25 * dt; if (g.y < -0.08) { g.y = 1.08; g.x = Math.random(); } if (g.y > 1.08) { g.y = -0.08; g.x = Math.random(); }
        let x = g.x * w, y = g.y * h; if (G) { const ax = x - G.x, ay = y - G.y, xa = Math.hypot(ax, ay) || 1, e = G.e * g.z / (1 + xa / (h * 0.45)); x += ax / xa * e; y += ay / xa * e; }
        const a = r.to * (0.18 + g.z * 0.5), day = Math.max(0, nh) * g.z * g.z * h * 0.055;
        if (dung) { const k = (1.4 + g.z * 2.7) * h / 620; c.globalAlpha = a; c.fillStyle = mau[1]; c.beginPath(); c.ellipse(x, y, k, k * 1.18, 0, 0, 7); c.fill(); c.globalAlpha = Math.min(1, a * 1.7); c.fillStyle = mau[2]; c.beginPath(); c.arc(x - k * 0.32, y - k * 0.38, k * 0.34, 0, 7); c.fill(); } else { c.globalAlpha = a; c.strokeStyle = mau[0]; c.lineWidth = (0.7 + g.z * 1.5) * h / 720 + 0.3; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + day * Math.sign(r.huong) * -1 - (1 - nh) * 2); c.stroke(); }
      }
      c.globalAlpha = 1;
    }
    const V = st.td; if (V) {
      V.t -= dt; V.doi -= dt; const m = V.t > 0 && st.canh.includes(V.k) && diem(V);
      if (!m) st.td = null; else {
        if (!V.ds.length || (V.doi <= 0 && st.chop)) { V.doi = 0.085; V.ds = Array.from({ length: 54 }, () => [Math.random() * 6.283, 0.36 + Math.random() * 0.5, 0.003 + Math.random() ** 3 * 0.022]); } // vẽ lại 12 lần một giây như phim hoạt hình
        const R = Math.hypot(w, h), r0 = Math.max(w * 0.62, h) * 0.9; c.fillStyle = V.mau; c.globalAlpha = 0.6 * V.to * Math.min(1, V.t / 0.25, (V.dai - V.t) / 0.15 + 0.2); c.beginPath();
        for (const [g, gan, day] of V.ds) { c.moveTo(m.x + Math.cos(g) * r0 * gan, m.y + Math.sin(g) * r0 * gan); c.lineTo(m.x + Math.cos(g - day) * R, m.y + Math.sin(g - day) * R); c.lineTo(m.x + Math.cos(g + day) * R, m.y + Math.sin(g + day) * R); c.closePath(); } c.fill(); c.globalAlpha = 1;
      }
    }
    for (let i = st.hat.length - 1; i >= 0; i--) { // vảy rỉ, bụi sáng: bám theo tranh chứ không bám màn hình
      const o = st.hat[i]; if (o.tre > 0) { o.tre -= dt; continue; } o.t -= dt; if (o.t <= 0 || !st.canh.includes(o.k)) { st.hat.splice(i, 1); continue; }
      if (o.kieu === 'vay') { o.vy += 620 * dt; o.q += 5 * dt; } else if (o.kieu === 'da') { o.vy += 980 * dt; o.q += o.vq * dt; } o.x += o.vx * dt; o.y += o.vy * dt;
      const m = diem(o); if (!m) continue; const { s, x, y } = m;
      if (o.kieu === 'song') { const p = 1 - o.t / o.dai; if (p < 0) continue; const R = (30 + 560 * o.to * (1 - (1 - p) ** 2.6)) * s; c.save(); c.globalAlpha = (1 - p) ** 1.6 * 0.85; c.strokeStyle = o.mau; c.lineWidth = Math.max(1, 16 * (1 - p) * o.to * s); c.beginPath(); c.ellipse(x, y, R * o.det, R, 0, 0, 7); c.stroke(); c.restore(); continue; }
      if (o.kieu === 'da') {
        const net = (ds) => { c.beginPath(); for (const [a, b] of ds) c.lineTo(a, b); c.closePath(); };
        c.save(); c.translate(x, y); c.rotate(o.q); c.scale(s, s); c.lineJoin = 'round'; net(o.hinh); c.fillStyle = o.mau[0]; c.fill(); c.strokeStyle = o.mau[2]; c.lineWidth = 3.2; c.stroke(); net(o.hinh.slice(0, (o.hinh.length >> 1) + 1)); c.fillStyle = o.mau[1]; c.fill(); c.restore(); continue;
      }
      c.save(); c.globalAlpha = Math.min(1, o.t); c.translate(x, y); c.fillStyle = o.mau; if (o.kieu === 'vay') { c.rotate(o.q); c.fillRect(-o.r * s, -o.r * s * 0.5, o.r * 2 * s, o.r * s); } else { c.shadowColor = o.mau; c.shadowBlur = 8; c.beginPath(); c.arc(0, 0, o.r * s, 0, 7); c.fill(); } c.restore();
    }
  }

  /* ---------- diễn một cảnh quay ---------- */
  const lopCua = (c) => [...(c.nv ? [{ anh: c.anh + '-nv', d: 1.1, tho: 0.004, nhip: 1.4, ...(c.nv === true ? {} : c.nv) }] : []), ...(c.lop || [])];
  const VA = ['mat', 'mieng', 'noi', 'ria']; // các miếng vá trên mặt nhân vật
  const canAnh = (c) => [c.anh, ...lopCua(c).map((l) => l.anh), ...VA.map((v) => c[v] && `${c.anh}-${v}`), ...(c.can || [])].filter(Boolean); // mọi file ảnh một cảnh cần
  async function dungCanh(st, c) {
    const el = document.createElement('div'); el.className = 'ph-canh ' + (c.kieu || ''); el.innerHTML = '<div class="ph-may"></div>'; const may = el.firstChild;
    if (c.anh) { const i = await st.doiViec(Promise.race([nap(c.anh), new Promise((r) => setTimeout(() => r(null), 6000))])); if (i) { const n = i.cloneNode(); n.className = 'ph-anh'; n.alt = ''; may.appendChild(n); } }
    const k = { c, el, may, t: 0, pha: Math.random() * 6, lop: [], den: [], moc: (c.moc || []).slice().sort((a, b) => a[0] - b[0]) };
    if (c.bien && !giam.matches) for (let i = 0; i < 22; i++) { // vệt sáng trên sóng: càng gần mình càng dài và càng thưa
      const p = Math.pow((i + Math.random()) / 22, 1.7), w = 26 + p * 170, n = document.createElement('i'); n.className = 'ph-song'; n.style.cssText = `left:${(Math.random() * W - w / 2).toFixed(0)}px;top:${(c.bien[0] + (c.bien[1] - c.bien[0]) * p).toFixed(0)}px;width:${w.toFixed(0)}px;height:${(1.5 + p * 2.5).toFixed(1)}px;animation-duration:${(2.6 + Math.random() * 2.6).toFixed(2)}s;animation-delay:${(-Math.random() * 5).toFixed(2)}s`; may.appendChild(n);
    }
    for (const o of lopCua(c)) { const i = await st.doiViec(nap(o.anh)); if (!i) continue; const n = i.cloneNode(); n.className = 'ph-lp ' + (o.kieu || ''); n.alt = ''; n.style.cssText = `left:${o.x || 0}px;top:${o.y || 0}px;width:${o.w || W}px;transform-origin:${o.goc || '50% 100%'}`; may.appendChild(n); k.lop.push({ ...o, el: n }); }
    if (c.le && !giam.matches) { const l = document.createElement('div'); l.className = 'ph-le'; l.innerHTML = c.le.map(([x, y0, y1, to = 1, tre = 0]) => `<i style="left:${x}px;top:${y0}px;--roi:${y1 - y0}px;--to:${to};animation-delay:${tre}s"></i>`).join(''); may.appendChild(l); k.le = l; }
    for (const v of VA) if (c[v]) { const [x, y, w, h] = c[v], n = document.createElement('i'); n.className = 'ph-va ph-va-' + v; n.style.cssText = `left:${x}px;top:${y}px;width:${w}px;height:${h}px;background-image:url("${duong(`${c.anh}-${v}`)}");transform-origin:${W / 2 - x}px ${H - y}px`; may.appendChild(n); k[v] = n; }
    for (const o of c.den || []) { const n = document.createElement('i'); n.className = 'ph-dom'; n.style.cssText = `left:${o.x - o.r}px;top:${o.y - o.r}px;width:${o.r * 2}px;height:${o.r * 2}px;--m:${o.mau || '255,176,72'}`; may.appendChild(n); k.den.push({ ...o, el: n }); }
    if (c.html) may.insertAdjacentHTML('beforeend', c.html);
    return k;
  }
  async function dienCanh(st, c, tiep) {
    if (tiep) canAnh(tiep).forEach(nap); const k = await dungCanh(st, c), vao = c.vao || 'cat', cu = st.canh.slice();
    if (vao === 'den' && cu.length) { cu.forEach((x) => x.el.classList.add('ph-tat')); await st.doi(giam.matches ? 0.05 : 0.7); cu.forEach((x) => x.el.remove()); st.canh.length = 0; }
    if (vao !== 'cat') k.el.classList.add('ph-an'); st.ds.appendChild(k.el); st.canh.push(k); veCanh(st, k, 0); if (c.muaMau) VIEC.mauMua(st, k, c.muaMau); if (c.mua !== undefined) VIEC.mua(st, k, c.mua, c.muaTo, c.muaSau);
    if (vao !== 'cat') { void k.el.offsetWidth; k.el.classList.remove('ph-an'); }
    const boCu = () => { cu.forEach((x) => { x.el.remove(); const i = st.canh.indexOf(x); if (i >= 0) st.canh.splice(i, 1); }); };
    if (vao === 'mo') { let con = 1.1; const x = { nhip(dt) { con -= dt; if (con <= 0) { st.cho.delete(x); boCu(); } }, cham() {}, huy() { st.cho.delete(x); } }; st.cho.add(x); } else boCu();
    if (den) goDen();
    for (const d of c.loi || []) { const s = (d.o || 0) - k.t; if (s > 0) await st.doi(s, true); if (d.nghi) await st.doi(d.nghi / 1000, true); await noi(st, d); }
    if (c.lam) await st.doiViec(window.PHIM_TAY[c.lam](st, k, api2));
    const con = (c.giay || 0) - k.t; if (con > 0) await st.doi(con, true); if (c.sau) await st.doi(c.sau);
  }
  async function noi(st, d) { // một câu: hiện cả câu, đứng đủ lâu để đọc, chạm thì qua
    const e = st.loi; e.innerHTML = `${TEN[d.ai] ? `<small data-ai="${d.ai}">${TEN[d.ai]}</small>` : ''}<span>${esc(d.chu)}</span>`; e.dataset.ai = d.ai; if (d.lam && VIEC[d.lam[0]]) VIEC[d.lam[0]](st, st.canh[st.canh.length - 1], ...d.lam.slice(1));
    st.dangNoi = { ai: d.ai, den: st.gio + 0.15 + d.chu.length * 0.06 }; e.classList.add('hien'); await st.doi(d.giu || Math.max(2.2, 1.2 + d.chu.length * 0.055), true); e.classList.remove('hien'); await st.doi(0.22);
  }
  const api2 = { noi, nap, dungCanh, VIEC, W, H, duong, esc, em, kep, T }; // đồ nghề cho các đoạn tự tay làm

  async function chay(ma) {
    const F = window.PHIM_CANH && PHIM_CANH[ma]; if (!F) { goDen(); return; } if (T) T.mo();
    manDen(); const st = moSan(F.ten); await Promise.race([Promise.all(F.canh.slice(0, 2).flatMap(canAnh).map(nap)), new Promise((r) => setTimeout(r, 5000))]);
    (async () => { for (const c of F.canh) { if (st.het) return; for (const a of canAnh(c)) await nap(a); } })(); // tải dần các tranh sau
    try { for (let i = 0; i < F.canh.length; i++) await dienCanh(st, F.canh[i], F.canh[i + 1]); } catch (e) { if (e !== BO) console.warn('Phim', ma, e); }
    await st.dong(); for (const k in khoAnh) delete khoAnh[k]; // trả bộ nhớ, xem lại thì tải lại
  }

  /* ================= NHÌN QUANH MỘT TẤM TRANH =================
     o = { anh, vao: câu mở, mon: [{ten, x, y, r, z, lia, tieng, chu}], ra: câu kết }. lia = [x đầu, x cuối]: máy lướt dọc món đồ dài trong lúc đọc. Câu là một chuỗi (lời kể), một {ai, chu}, hoặc một danh sách. Bấm đủ món thì hiện nút đi tiếp. */
  const thanhCau = (x) => [].concat(x || []).map((d) => (typeof d === 'string' ? { ai: 'ke', chu: d } : d));
  async function nhinQuanh(o) {
    if (T) T.mo(); manDen(); const st = moSan('Nhìn quanh chân cổng');
    try {
      const Z = 1.02, ti = () => Math.max(st.co.w / W, st.co.h / H) * Z, nua = () => Math.min(0.5, st.co.w / ti() / W / 2), hep = nua() < 0.45; // nua = nửa bề ngang đang thấy. Màn dọc của điện thoại chỉ thấy một phần tranh
      const k = await dungCanh(st, { anh: o.anh, may: hep ? [[0, nua(), 0.5, Z], [6, 1 - nua(), 0.5, Z]] : [[0, 0.5, 0.52, 1.14], [6, 0.5, 0.5, Z]], den: o.den || [] }); st.ds.appendChild(k.el); st.canh.push(k); VIEC.mua(st, k, 'len', 0.55, 0.5); goDen(); await st.doi(1.2);
      for (const d of thanhCau(o.vao)) await noi(st, d);
      const da = new Set(), nut = document.createElement('button'); nut.type = 'button'; nut.className = 'ph-tiep'; nut.textContent = o.nut || 'Đi tiếp'; nut.hidden = true; st.lop.appendChild(nut); let ban = false;
      // màn hẹp: kéo để nhìn quanh, hoặc bấm mũi tên để máy quay đưa tới món chưa xem ở phía đó
      let nx = 0.5, keo = null, keoXong = 0; const con = () => o.mon.filter((m) => !da.has(m.ten)), gan = (ds) => ds.slice().sort((a, b) => Math.abs(a.x / W - nx) - Math.abs(b.x / W - nx))[0];
      const ten = [-1, 1].map((h) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'ph-ten ' + (h < 0 ? 'trai' : 'phai'); b.textContent = h < 0 ? '‹' : '›'; b.setAttribute('aria-label', h < 0 ? 'Nhìn sang trái' : 'Nhìn sang phải'); b.hidden = true; st.man.appendChild(b); b.onclick = (e) => { e.stopPropagation(); const m = gan(phia(h)); if (m && !ban) nhinToi(m.x / W, 0.8); }; return b; });
      const phia = (h) => con().filter((m) => (m.x / W - nx) * h > nua() - 0.03), veTen = () => ten.forEach((b, i) => { b.hidden = ban || !phia(i ? 1 : -1).length; });
      const nhinToi = (x, giay) => { nx = kep(x, nua(), 1 - nua()); k.c.may = [[k.t, ...nay(k)], [k.t + giay, nx, 0.5, Z]]; veTen(); };
      st.man.style.touchAction = 'none'; st.man.addEventListener('pointerdown', (e) => { if (!ban && nua() < 0.49) { [nx] = nay(k); keo = { x: e.clientX, nx: kep(nx, nua(), 1 - nua()), di: false }; } });
      st.man.addEventListener('pointermove', (e) => { if (!keo || ban) return; const d = e.clientX - keo.x; if (!keo.di && Math.abs(d) < 8) return; keo.di = true; nx = kep(keo.nx - d / ti() / W, nua(), 1 - nua()); k.c.may = [[0, nx, 0.5, Z]]; veTen(); });
      for (const n of ['pointerup', 'pointercancel', 'pointerleave']) st.man.addEventListener(n, () => { if (keo && keo.di) keoXong = performance.now(); keo = null; });
      if (hep) nhinToi(gan(con()).x / W, 1.2); st.nhacEl.textContent = hep ? 'Kéo để nhìn quanh. Chạm vào chỗ đang sáng.' : 'Nhìn quanh xem. Chạm vào chỗ đang sáng.'; st.nhacEl.classList.add('hien');
      for (const m of o.mon) {
        const b = document.createElement('button'); b.type = 'button'; b.className = 'ph-mon'; b.setAttribute('aria-label', m.ten); b.style.cssText = `left:${m.x - m.r}px;top:${m.y - m.r}px;width:${m.r * 2}px;height:${m.r * 2}px`; k.may.appendChild(b);
        b.onclick = async () => {
          if (ban || st.het || performance.now() - keoXong < 250) return; ban = true; veTen(); st.nhacEl.classList.remove('hien'); if (T) T.tieng(m.tieng || 'giot', { to: 0.5 }); b.classList.add('da'); k.c.may = [[k.t, ...nay(k)], ...(m.lia || [m.x]).map((x, i) => [k.t + 1.3 + i * 3.4, x / W, m.y / H, m.z || 1.5])];
          try { for (const d of thanhCau(m.chu)) await noi(st, d); da.add(m.ten); ban = false; const sau = gan(con()); nhinToi(hep ? (sau || m).x / W : 0.5, 1.2); if (!sau) { nut.hidden = false; nut.focus({ preventScroll: true }); } } catch (e) { /* bỏ qua */ } ban = false;
        };
      }
      await st.doiViec(new Promise((r) => { nut.onclick = r; })); nut.remove(); for (const d of thanhCau(o.ra)) await noi(st, d);
    } catch (e) { if (e !== BO) console.warn('Nhìn quanh', e); }
    await st.dong();
  }
  const nay = (k) => { const m = k.c.may, t = k.t; let i = 0; while (i < m.length - 1 && t >= m[i + 1][0]) i++; const a = m[i], b = m[Math.min(i + 1, m.length - 1)], p = a === b ? 1 : em(kep((t - a[0]) / (b[0] - a[0]), 0, 1)); return [1, 2, 3].map((j) => a[j] + (b[j] - a[j]) * p); };

  const api = { chay, nhinQuanh, toi, nhanh: 1 };

  // phim/xem.html mở game với địa chỉ index.html#phim=<mã>: chiếu đúng phim đó rồi quay lại trang chọn phim, không đụng tới tiến độ truyện.
  // Phải có một cú bấm ngay trên trang này thì trình duyệt mới cho phát tiếng, nên hiện một nút lớn trước.
  const xin = (/^#phim=(\w+)$/.exec(location.hash) || [])[1];
  if (xin) window.addEventListener('load', () => {
    const F = window.PHIM_CANH && PHIM_CANH[xin]; if (!F) return;
    const n = document.createElement('button'); n.type = 'button'; n.className = 'ph-xin'; n.innerHTML = `<b>▶</b><span>${esc(F.ten)}</span>`; document.body.appendChild(n); n.focus({ preventScroll: true });
    n.onclick = async () => { await toi(); n.remove(); await chay(xin); location.href = NHA + 'xem.html'; };
  });
  return api;
})();
