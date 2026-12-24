/* PHÒNG HÓA BÙM! — LAU RỈ BẰNG TAY (nạp trước truyen.js và phim.js; kiểu ở tro-nho.css, tiền tố lr-)
   window.LauRi = {
     canh(o) → Promise<bool>   cả màn hình: lau đồng hồ (Cảnh 3), lau biển tên hộp nhạc (Cảnh 10). false = bấm Để sau
     tao(o)  → { xong, phu, daSach, tuLau, huy }   phần lõi, gắn vào một khung có sẵn; phim 4 dùng thẳng. daSach(x, y, r) = quanh điểm đó đã hết rỉ chưa
     gieSVG                    miếng giẻ
   }
   Lớp rỉ là một tấm canvas phủ lên hình sạch; tay đi tới đâu thì khoét canvas tới đó. o:
     khung  phần tử chứa hình sạch (tao) · hinh, ten, nhac = hình sạch dạng SVG, tên và câu nhắc (canh)
     W, H   cỡ canvas · vung = chỗ phải lau, tính theo cỡ đó: {x, y, r} | {x, y, w, h} | {d: đường SVG}
     anh    ảnh lớp rỉ (phim); bỏ trống thì tự vẽ rỉ theo vung, hat = số gieo cho hình rỉ
     den    true = lau bằng nước ngọt: rỉ hóa đen rồi mới bong · false = lau bằng dầu, bong ngay
     to     bán kính vết lau · khi(p, khung) = gọi mỗi khi diện tích đã sạch tăng (p từ 0 tới 1)
     khiDi(d)  gọi mỗi lần giẻ nhích, d = quãng vừa đi tính theo cỡ canvas (phim dùng để nhạc chạy theo tay)
   Không hẹn giờ, không thể làm sai, không hiện phần trăm. Sạch quá bốn phần năm thì chỗ còn lại tự bong. */
window.LauRi = (() => {
  const MAU = ['#4d1c0a', '#6e2a10', '#8f3d17', '#b0541f', '#c96f2e'], NGUONG = 0.82;
  const tieng = (k, ...a) => { try { if (window.PhimTieng && PhimTieng[k]) PhimTieng[k](...a); } catch (e) { /* không có tiếng */ } };
  const rng = (h) => () => { h = (h + 0x6D2B79F5) | 0; let t = Math.imul(h ^ (h >>> 15), 1 | h); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const gieSVG = '<svg viewBox="0 0 90 72" aria-hidden="true"><path d="M10 26Q18 8 40 12Q58 2 74 16Q90 28 80 46Q78 64 58 62Q40 72 24 60Q4 56 10 26Z" fill="#f2e8d2" stroke="#5a4a34" stroke-width="2.6" stroke-linejoin="round"/><path d="M22 30q16 8 34-2M30 46q18 8 36-6M44 16q4 10-2 18" fill="none" stroke="#c9b894" stroke-width="2.4" stroke-linecap="round"/><path d="M58 36q12-2 16 6-4 12-16 10-8-8 0-16Z" fill="#9a8a52" opacity=".5"/></svg>';

  function duong(v) { const p = v.d ? new Path2D(v.d) : new Path2D(); if (v.r) p.arc(v.x, v.y, v.r, 0, Math.PI * 2); else if (!v.d) p.rect(v.x, v.y, v.w, v.h); return p; }
  // Một mảng rỉ có mép lởm chởm
  function mang(c, r, x, y, co, mau, mo) {
    const n = 10; c.beginPath();
    for (let i = 0; i <= n; i++) { const a = i / n * Math.PI * 2, k = co * (i === n ? 1 : 0.62 + r() * 0.6); c[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * k, y + Math.sin(a) * k); }
    c.globalAlpha = mo; c.fillStyle = mau; c.fill();
  }
  function veRi(c, W, H, hat, vung) {
    const r = rng(hat), S = Math.min(W, H) / 720, mau = () => MAU[Math.floor(r() * MAU.length)];
    const nen = c.createLinearGradient(0, 0, W, H); nen.addColorStop(0, '#8a3e18'); nen.addColorStop(0.5, '#6e2c10'); nen.addColorStop(1, '#94481d');
    c.fillStyle = nen; c.fillRect(0, 0, W, H); const M = W * H / 518400;
    for (let i = 0; i < 90 * M; i++) mang(c, r, r() * W, r() * H, (28 + r() * 80) * S, mau(), 0.16 + r() * 0.22);
    for (let i = 0; i < 700 * M; i++) mang(c, r, r() * W, r() * H, (3 + r() * r() * 26) * S, mau(), 0.3 + r() * 0.5);
    for (let i = 0; i < 60 * M; i++) { const x = r() * W, y = r() * H, k = (5 + r() * 13) * S; mang(c, r, x, y, k, '#2a0f05', 0.75); mang(c, r, x - k * 0.25, y - k * 0.3, k * 0.72, '#7c3514', 0.9); } // chỗ rỗ
    for (let i = 0; i < 2600 * M; i++) { c.globalAlpha = 0.35 + r() * 0.5; c.fillStyle = r() > 0.55 ? '#e59a55' : '#2e0f05'; const k = (0.8 + r() * 1.8) * S; c.fillRect(r() * W, r() * H, k, k); }
    c.globalAlpha = 1; c.globalCompositeOperation = 'destination-in'; c.fillStyle = '#000'; c.fill(duong(vung)); // chỉ giữ phần nằm trong vùng phải lau
    c.globalCompositeOperation = 'source-over';
  }

  function tao(o) {
    const W = o.W, H = o.H, to = o.to || Math.round(Math.min(W, H) * 0.1), khung = o.khung;
    const ri = document.createElement('canvas'), bay = document.createElement('canvas'), gie = document.createElement('div');
    ri.width = bay.width = W; ri.height = bay.height = H; ri.className = 'lr-ri'; bay.className = 'lr-bay'; gie.className = 'lr-gie lr-moi'; gie.innerHTML = o.gie || gieSVG;
    khung.append(ri, bay, gie);
    const c = ri.getContext('2d'), b = bay.getContext('2d'), vung = duong(o.vung), r = rng(7);
    if (o.anh) c.drawImage(o.anh, 0, 0, W, H); else veRi(c, W, H, o.hat || 1, o.vung);
    // lưới ô để biết đã lau được bao nhiêu
    const oL = to * 0.6, luoi = []; for (let y = oL / 2; y < H; y += oL) for (let x = oL / 2; x < W; x += oL) if (c.isPointInPath(vung, x, y)) luoi.push({ x, y, sach: false });
    const giua = luoi.reduce((s, p) => [s[0] + p.x / luoi.length, s[1] + p.y / luoi.length], [0, 0]);
    let soSach = 0, het = false, tuChay = 0, vong = 0, tra;
    const xong = new Promise((k) => { tra = k; });
    // hai con dấu tròn mờ mép: một để khoét, một để nhuộm đen
    const dau = (mau) => { const d = document.createElement('canvas'); d.width = d.height = to * 2; const x = d.getContext('2d'), g = x.createRadialGradient(to, to, to * 0.25, to, to, to); g.addColorStop(0, mau + ',1)'); g.addColorStop(0.6, mau + ',.75)'); g.addColorStop(1, mau + ',0)'); x.fillStyle = g; x.fillRect(0, 0, to * 2, to * 2); return d; };
    const khoet = dau('rgba(0,0,0'), denDi = dau('rgba(18,10,8');
    const hang = [], hat = []; // các chỗ chờ bong · các mảnh rỉ đang rơi
    const datGie = (x, y) => { gie.style.left = (x / W * 100) + '%'; gie.style.top = (y / H * 100) + '%'; };
    datGie(...giua);

    function boc(x, y) { // rỉ ở chỗ này bong ra
      c.globalCompositeOperation = 'destination-out'; c.globalAlpha = 0.85; c.drawImage(khoet, x - to, y - to); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
      let moi = 0; for (const p of luoi) if (!p.sach && Math.hypot(p.x - x, p.y - y) < to * 0.78) { p.sach = true; moi++; }
      if (!moi) return;
      for (let i = 0; i < Math.min(4, moi + 1) && hat.length < 90; i++) hat.push({ x: x + (r() - 0.5) * to, y: y + (r() - 0.5) * to, vx: (r() - 0.5) * 2.4, vy: -1 - r() * 2, k: (2 + r() * 5) * W / 720, q: r() * 6, m: o.den ? '#1a0e0a' : MAU[1 + Math.floor(r() * 4)], t: 1 });
      soSach += moi; const p = soSach / luoi.length; if (o.khi) o.khi(p, khung); if (p >= (o.nguong || NGUONG)) ketThuc();
    }
    function cham(x, y) { // giẻ đi qua một chỗ
      if (!o.den) { boc(x, y); return; }
      c.globalCompositeOperation = 'source-atop'; c.globalAlpha = 0.55; c.drawImage(denDi, x - to, y - to); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
      hang.push({ x, y, t: performance.now() + 340 });
    }
    function ve(t) {
      vong = 0; while (hang.length && hang[0].t <= t) { const q = hang.shift(); boc(q.x, q.y); }
      b.clearRect(0, 0, W, H);
      for (let i = hat.length - 1; i >= 0; i--) { const h = hat[i]; h.vy += 0.34; h.x += h.vx; h.y += h.vy; h.q += 0.12; h.t -= 0.016; if (h.t <= 0 || h.y > H + 20) { hat.splice(i, 1); continue; } b.save(); b.globalAlpha = Math.min(1, h.t * 1.6); b.translate(h.x, h.y); b.rotate(h.q); b.fillStyle = h.m; b.fillRect(-h.k, -h.k * 0.5, h.k * 2, h.k); b.restore(); }
      if (hang.length || hat.length) thuc();
    }
    const thuc = () => { if (!vong) vong = requestAnimationFrame(ve); };
    let truoc = null;
    function di(x, y) { // kéo từ chỗ trước tới chỗ này, dập dấu liền nhau
      const p = truoc || { x, y, t: performance.now() - 16 }, d = Math.hypot(x - p.x, y - p.y), n = Math.max(1, Math.ceil(d / (to * 0.35))), t = performance.now();
      for (let i = 1; i <= n && !het; i++) cham(p.x + (x - p.x) * i / n, p.y + (y - p.y) * i / n);
      tieng('lau', Math.min(1, d / W / Math.max(8, t - p.t) * 260)); if (o.khiDi) o.khiDi(d); truoc = { x, y, t }; datGie(x, y); gie.style.setProperty('--nghieng', Math.max(-24, Math.min(24, (x - p.x) * 90 / W * 4)) + 'deg'); thuc();
    }
    const diem = (e) => { const q = ri.getBoundingClientRect(); return [(e.clientX - q.left) / q.width * W, (e.clientY - q.top) / q.height * H]; };
    let dangLau = false;
    const xuong = (e) => { if (het) return; e.preventDefault(); clearInterval(tuChay); dangLau = true; truoc = null; gie.classList.remove('lr-moi'); gie.classList.add('lr-cam'); try { bay.setPointerCapture(e.pointerId); } catch (x) { /* chuột giả */ } di(...diem(e)); };
    const keo = (e) => { if (dangLau && !het) di(...diem(e)); };
    const nha = () => { dangLau = false; truoc = null; gie.classList.remove('lr-cam'); tieng('lau', 0); };
    bay.addEventListener('pointerdown', xuong); bay.addEventListener('pointermove', keo); bay.addEventListener('pointerup', nha); bay.addEventListener('pointercancel', nha);

    // Cho người không kéo được, hoặc không muốn kéo: giẻ tự đi hết các chỗ còn lại, hàng này nối hàng kia
    function tuLau() {
      if (het) return; clearInterval(tuChay); gie.classList.remove('lr-moi'); truoc = null;
      const hangY = [...new Set(luoi.map((p) => p.y))], ds = hangY.filter((_, i) => i % 2 === 0).flatMap((y, i) => { const h = luoi.filter((p) => p.y === y); return i % 2 ? h.reverse() : h; });
      let i = 0; tuChay = setInterval(() => { const p = ds[i++]; if (!p || het) { clearInterval(tuChay); nha(); if (!het) ketThuc(); return; } di(p.x, p.y); }, 24);
    }
    function ketThuc() {
      if (het) return; het = true; clearInterval(tuChay); nha(); hang.length = 0; if (o.khi) o.khi(1, khung);
      ri.classList.add('lr-het'); gie.classList.add('lr-het'); setTimeout(() => { don(); tra(true); }, 900);
    }
    function don() { cancelAnimationFrame(vong); clearInterval(tuChay); tieng('lau', 0); ri.remove(); bay.remove(); gie.remove(); }
    const daSach = (x, y, k) => { const g = luoi.filter((p) => Math.hypot(p.x - x, p.y - y) < k); return het || (g.length > 0 && g.every((p) => p.sach)); };
    return { xong, phu: () => soSach / luoi.length, daSach, tuLau, huy() { if (!het) { het = true; don(); tra(false); } } };
  }

  function canh(o) {
    const lop = document.createElement('div'), truoc = document.activeElement;
    lop.className = 'lr-lop'; lop.setAttribute('role', 'dialog'); lop.setAttribute('aria-modal', 'true'); lop.setAttribute('aria-label', o.ten);
    lop.innerHTML = `<button type="button" class="lr-sau">Để sau</button><div class="lr-khung${o.vung.r ? ' lr-tron' : ''}" style="--ti:${o.W / o.H}">${o.hinh}</div><div class="lr-duoi"><p>${o.nhac}</p><button type="button" class="lr-giup">Lau giúp tôi</button></div>`;
    document.body.appendChild(lop); document.body.classList.add('tr-mo');
    const L = tao({ ...o, khung: lop.querySelector('.lr-khung') }), giup = lop.querySelector('.lr-giup');
    giup.onclick = () => { giup.disabled = true; L.tuLau(); }; lop.querySelector('.lr-sau').onclick = () => L.huy(); giup.focus({ preventScroll: true });
    const phim = (e) => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); L.huy(); } };
    document.addEventListener('keydown', phim, true);
    return L.xong.then(async (kq) => {
      document.removeEventListener('keydown', phim, true);
      if (kq) { lop.classList.add('lr-sang'); await new Promise((r) => setTimeout(r, o.ngam || 1500)); }
      lop.classList.add('lr-ra'); document.body.classList.remove('tr-mo'); setTimeout(() => lop.remove(), 420); if (truoc && truoc.isConnected && truoc.focus) truoc.focus({ preventScroll: true });
      return kq;
    });
  }
  return { canh, tao, gieSVG };
})();
