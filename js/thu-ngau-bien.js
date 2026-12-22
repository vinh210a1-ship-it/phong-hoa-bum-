/* PHÒNG HÓA BÙM! — THƯ NGẪU BIẾN: màn mở đồ của Tủ Ngẫu Biến (nạp trước ngau-bien.js)
   window.ThuNB = { chay(kq, o) -> Promise, huy(), hoaKinh(mau, soCanh, vong) }
   Tủ mở cánh → thư niêm sáp bay ra → dấu sáp đổi màu lên tới bậc thật → sáp vỡ, nắp thư mở → món hiện ra.
   Bậc Đồng, Bạc ngắn; Vàng có cột sáng; Huyền bí ghép mảnh bản vẽ; Động cơ có bức thư của thầy rồi tới cảnh kính màu.
   Quay 10: mười lá thư cùng bay ra, sáp đổi màu cùng lúc; động cơ trong đó vẫn có cảnh riêng.
   Bấm hoặc phím cách = đi nhanh một bước. Màn này chỉ diễn: kết quả đã quyết định và lưu trước khi chạy. */
window.ThuNB = (() => {
  const TAU = Math.PI * 2, sin = Math.sin, cos = Math.cos, rnd = (a = 1, b = 0) => b + Math.random() * (a - b);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const am = (k, ...a) => { try { if (typeof AmThanh !== 'undefined' && AmThanh[k]) AmThanh[k](...a); } catch (e) { /* không có tiếng */ } };
  const giamChop = () => !!(window.HieuUng && window.HieuUng.giamChop);

  /* ---------- nhịp: chờ, bấm thì qua sớm, hủy thì dừng hẳn ---------- */
  let lop = null, tu = null, phien = 0, nhanh = null, hen = 0, raf = 0, coGian = null;
  // hủy rồi thì lời hứa không bao giờ xong: phần diễn phía sau tự dừng
  const cho = (ms) => new Promise((ok) => { const p = phien; const xong = () => { clearTimeout(hen); nhanh = null; if (p === phien) ok(); }; hen = setTimeout(xong, ms); nhanh = xong; });
  function huy() {
    phien++; clearTimeout(hen); nhanh = null; cancelAnimationFrame(raf);
    if (coGian) { window.removeEventListener('resize', coGian); coGian = null; }
    if (lop) { lop.remove(); lop = null; }
    if (tu) { tu.classList.remove('lac', 'mo'); tu = null; }
  }

  /* ---------- hạt sáng trên canvas ---------- */
  let c, W, H, hat = [], sao = [], nguon = null;
  const DOM = {}; // đốm sáng vẽ sẵn theo màu, khỏi tạo gradient mỗi khung
  function dom(mau) {
    if (DOM[mau]) return DOM[mau];
    const s = document.createElement('canvas'); s.width = s.height = 64; const g = s.getContext('2d'), r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    r.addColorStop(0, '#fff'); r.addColorStop(0.22, mau); r.addColorStop(1, mau + '00'); g.fillStyle = r; g.fillRect(0, 0, 64, 64);
    return (DOM[mau] = s);
  }
  const them = (o) => { if (hat.length < 520) hat.push(Object.assign({ t: 0, song: 1, x: 0, y: 0, vx: 0, vy: 0, g: 0, can: 0, s: 8, mau: '#ffe9b0' }, o)); };
  function no(x, y, n, mau, luc = 340) {
    for (let i = 0; i < n; i++) { const g = rnd(TAU), v = luc * rnd(1, 0.15); them({ x, y, vx: cos(g) * v, vy: sin(g) * v, can: 1.7, g: 120, song: rnd(1.7, 0.6), s: rnd(16, 4), mau: i % 3 ? mau : '#fff3cf' }); }
  }
  function vong(x, y, mau, r = 0.55) { them({ kieu: 'vong', x, y, song: 0.75, s: Math.min(W, H) * r, mau }); }
  const tam = (el) => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
  function chayVe() {
    const cv = lop.querySelector('.tn-ve'); c = cv.getContext('2d'); hat = [];
    coGian = () => { const d = Math.min(1.5, window.devicePixelRatio || 1); W = innerWidth; H = innerHeight; cv.width = W * d; cv.height = H * d; c.setTransform(d, 0, 0, d, 0, 0); sao = Array.from({ length: 90 }, () => [rnd(W), rnd(H), rnd(1.7, 0.5), rnd(TAU)]); };
    coGian(); window.addEventListener('resize', coGian);
    let truoc = performance.now();
    const khung = (now) => {
      const dt = Math.min(0.05, Math.max(0, (now - truoc) / 1000)); truoc = now;
      c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, W, H); c.globalCompositeOperation = 'lighter';
      c.fillStyle = '#ffeec4'; for (const [x, y, r, k] of sao) { c.globalAlpha = 0.25 + 0.3 * sin(now / 700 + k); c.fillRect(x, y, r, r); }
      if (nguon) nguon(dt);
      for (let i = hat.length - 1; i >= 0; i--) {
        const h = hat[i]; h.t += dt; const k = h.t / h.song; if (k >= 1) { hat.splice(i, 1); continue; }
        if (h.kieu === 'vong') { c.globalAlpha = (1 - k) * 0.8; c.strokeStyle = h.mau; c.lineWidth = 9 * (1 - k) + 1; c.beginPath(); c.arc(h.x, h.y, h.s * (1 - (1 - k) ** 3), 0, TAU); c.stroke(); continue; }
        const f = Math.max(0, 1 - h.can * dt); h.vx *= f; h.vy = h.vy * f + h.g * dt; h.x += h.vx * dt; h.y += h.vy * dt;
        c.globalAlpha = Math.min(1, 4 * k, 2.2 * (1 - k)); c.drawImage(dom(h.mau), h.x - h.s, h.y - h.s, h.s * 2, h.s * 2);
      }
      c.globalAlpha = 1; raf = requestAnimationFrame(khung);
    };
    raf = requestAnimationFrame(khung);
  }

  /* ---------- hình: lá thư, dấu sáp, hoa kính màu ---------- */
  const DUONG_SAP = (() => { let d = ''; for (let i = 0; i <= 40; i++) { const g = i / 40 * TAU, r = 44 + 3.4 * sin(g * 5 + 1) + 2 * sin(g * 9); d += (i ? 'L' : 'M') + (50 + cos(g) * r).toFixed(1) + ' ' + (50 + sin(g) * r).toFixed(1); } return d + 'Z'; })();
  const DAU = 'M50 24L55.6 44.4L76 50L55.6 55.6L50 76L44.4 55.6L24 50L44.4 44.4Z';
  const sap = () => { const s = `<svg viewBox="0 0 100 100"><path class="s1" d="${DUONG_SAP}"/><circle class="s2" cx="50" cy="50" r="33"/><circle class="s3" cx="50" cy="50" r="33"/><path class="s4" d="${DAU}"/><path class="s5" d="M22 34Q34 16 56 14"/></svg>`; return `<div class="tn-sap"><i>${s}</i><i>${s}</i></div>`; };
  const thuHTML = (i = 0) => `<div class="tn-thu" style="--i:${i}"><div class="tn-hao"></div><div class="tn-bi"><div class="tn-lung"></div><div class="tn-giay"></div>
<svg class="tn-truoc" viewBox="0 0 300 200"><path class="t1" d="M0 0L150 112L300 0V192a8 8 0 0 1-8 8H8a8 8 0 0 1-8-8Z"/><path class="t2" d="M4 198L122 92M296 198L178 92"/><path class="t3" d="M10 14V190H290V14"/></svg>
<svg class="tn-nap" viewBox="0 0 300 200"><path class="n1" d="M2 0H298L158 121Q150 127 142 121Z"/><path class="n2" d="M20 6H280L156 113Q150 118 144 113Z"/></svg>${sap()}</div></div>`;

  function sangHSL(hex) {
    const n = parseInt(hex.slice(1), 16), r = (n >> 16) / 255, g = ((n >> 8) & 255) / 255, b = (n & 255) / 255, M = Math.max(r, g, b), m = Math.min(r, g, b), d = M - m;
    return !d ? 0 : 60 * (M === r ? ((g - b) / d + 6) % 6 : M === g ? (b - r) / d + 2 : (r - g) / d + 4);
  }
  // Cửa kính tròn: các vòng cánh hoa ghép bằng nẹp chì, màu lấy quanh màu chủ, chen vàng và lam đêm. viewBox 1000.
  function hoaKinh(mau, n = 12, soVong = 4) {
    const h0 = sangHSL(mau), R = [90, 200, 310, 410, 492], MAU = [[h0, 84, 58], [h0 + 16, 88, 66], [h0 - 20, 72, 42], [226, 58, 34], [43, 88, 64]];
    let ra = '', i = 0;
    for (let v = 0; v < soVong; v++) {
      const k = v < 2 ? n : n * 2, r0 = R[v], r1 = R[v + 1], b = TAU / k;
      for (let j = 0; j < k; j++) {
        const g = j * b + (v % 2 ? b / 2 : 0), p = (r, a) => `${(500 + r * cos(a)).toFixed(1)} ${(500 + r * sin(a)).toFixed(1)}`, [mh, s, l] = MAU[(v * 2 + (j % 2 ? 1 : 0) + (j % 4 === 3 ? 2 : 0)) % 5];
        ra += `<path style="--i:${i++}" fill="hsl(${mh} ${s}% ${l}%)" d="M${p(r0, g - b * 0.46)}Q${p(r0 + 8, g)} ${p(r0, g + b * 0.46)}L${p(r1 - 34, g + b * 0.47)}Q${p(r1 + 20, g)} ${p(r1 - 34, g - b * 0.47)}Z"/>`;
      }
    }
    return `<svg class="hoa-kinh" viewBox="0 0 1000 1000" aria-hidden="true">${ra}<circle cx="500" cy="500" r="78" fill="hsl(${h0} 90% 78%)"/></svg>`;
  }

  /* ---------- các đoạn diễn ---------- */
  let o = null, chu = null;
  const datBac = (el, b) => { const m = o.bac[b]; el.style.setProperty('--b', m.mau); el.style.setProperty('--bs', m.sang); el.style.setProperty('--bt', m.toi); el.dataset.b = b; };
  function diem(b) { am('leng', 2 + b * 2); if (b >= 2) am('dinh'); }
  function chop() { if (giamChop()) return; const e = document.createElement('div'); e.className = 'tn-chop'; lop.appendChild(e); setTimeout(() => e.remove(), 700); }
  const dat = (html) => { chu.innerHTML = html; return chu.firstElementChild; };

  // Dấu sáp sáng dần từ Đồng lên tới bậc thật, mỗi nấc một tiếng chuông
  async function lenBac(ds) {
    const tot = Math.max(...ds.map((x) => x.b));
    ds.forEach((x) => datBac(x.el, 0));
    for (let k = 1; k <= tot; k++) {
      await cho(k === 1 ? 260 : 330 + k * 70);
      ds.forEach((x) => { if (x.b < k) return; datBac(x.el, k); x.el.classList.remove('nhip'); void x.el.offsetWidth; x.el.classList.add('nhip'); const [a, b] = tam(x.el.querySelector('.tn-sap')); vong(a, b, o.bac[k].mau, ds.length > 1 ? 0.24 : 0.55); no(a, b, ds.length > 1 ? 8 : 16 + k * 8, o.bac[k].mau, 200 + k * 50); });
      datBac(lop, k); diem(k);
    }
    await cho(tot >= 2 ? 620 : 300);
  }
  async function moThu(ds, tre = 0) {
    for (const x of ds) {
      const [a, b] = tam(x.el.querySelector('.tn-sap')); x.el.classList.add('vo'); no(a, b, tre ? 10 : 30, o.bac[x.b].mau, 300); am('tach');
      if (tre) await cho(tre);
    }
    am('bop'); await cho(tre ? 120 : 280); ds.forEach((x) => x.el.classList.add('mo')); am('giay'); await cho(460);
  }

  async function mot(r) {
    datBac(lop, 0);
    const el = dat(thuHTML()), x = { el, b: r.b }; datBac(el, 0); el.classList.add('bay'); am('giay');
    nguon = () => { const [a, b] = tam(el.firstElementChild); for (let i = 0; i < 2; i++) them({ x: a + rnd(60, -60), y: b + rnd(40, -40), vx: rnd(30, -30), vy: rnd(60, 10), song: rnd(1.1, 0.4), s: rnd(9, 2), mau: o.bac[+el.dataset.b].sang }); };
    await cho(1050);
    await lenBac([x]); nguon = null; await moThu([x]);
    const m = o.moTa(r), canh = canhCua(r);
    if (r.b >= 4) await docThu(el, r);
    else if (r.kq === 'manh') await banVe(el, r);
    else {
      el.classList.add('hien'); el.querySelector('.tn-giay').innerHTML = ''; el.insertAdjacentHTML('beforeend', `<div class="tn-mon"><div class="nb-icon">${m.icon}</div><b>${esc(m.ten)}</b><small>${esc(m.ngan)}</small></div>`);
      const [a, b] = tam(el); no(a, b - H * 0.12, 20 + r.b * 40, o.bac[r.b].mau, 460 + r.b * 160); if (r.b >= 2) { lop.classList.add('sang'); chop(); am('ting'); } else am('dung');
      await cho(r.b >= 2 ? 2300 : 1150);
    }
    if (canh) await canhMay(canh);
  }

  async function muoi(kq) {
    datBac(lop, 0);
    const hop = dat(`<div class="tn-muoi">${kq.map((_, i) => thuHTML(i)).join('')}</div>`), ds = [...hop.children].map((el, i) => ({ el, b: kq[i].b }));
    ds.forEach((x) => { datBac(x.el, 0); x.el.classList.add('bay'); }); am('giay'); setTimeout(() => am('giay'), 350);
    nguon = null;
    await cho(1700); await lenBac(ds); await moThu(ds, 70);
    ds.forEach((x) => { if (x.b >= 2) { const [a, b] = tam(x.el); no(a, b, 26, o.bac[x.b].mau, 260); } }); if (Math.max(...kq.map((r) => r.b)) >= 2) am('ting');
    await cho(700);
    for (const r of kq) { const k = canhCua(r); if (k) await canhMay(k); }
  }

  const canhCua = (r) => { const k = r.rap || r; return k.kq === 'dcMoi' || k.kq === 'sao' ? k : null; };

  // Động cơ: đọc thư của thầy trước, chưa nói tên
  async function docThu(el, r) {
    const d = o.dc[r.id], cu = r.kq === 'dcMoi' ? ['Thầy tìm bộ phận này ba mươi năm nay.', 'Hôm nay, nó tự tìm tới em.'] : r.kq === 'sao' ? ['Nó nhận ra em rồi.', 'Nghe kìa, tiếng máy êm hơn hẳn.'] : ['Nó đã thức tỉnh trọn vẹn.', 'Thầy gửi lại em ít bánh răng.'];
    el.classList.add('doc');
    el.insertAdjacentHTML('beforeend', `<div class="tn-to"><p style="--i:0">Gửi em,</p><p style="--i:1">${esc(d.ta)}</p><p style="--i:2">${esc(cu[0])}</p><p style="--i:3">${esc(cu[1])}</p><p class="ky" style="--i:4">Mr. Vinh Messi</p>${sap()}</div>`);
    am('giay'); await cho(5200);
  }
  // Huyền bí: mảnh bản vẽ ghép vào tờ bản vẽ của máy đang theo
  async function banVe(el, r) {
    const d = o.dc[r.id], n = o.manhCan;
    el.classList.add('hien');
    el.insertAdjacentHTML('beforeend', `<div class="tn-bv"><small>Mảnh bản vẽ</small><div class="tn-bv-hinh">${Array.from({ length: n }, (_, i) => `<i class="${i < r.manh - 1 ? 'co' : i === r.manh - 1 ? 'moi' : ''}" style="--k:${i};--n:${n}"><img src="${o.hinhDC(d.id)}" alt=""></i>`).join('')}</div><b>${esc(d.ten)}</b><span>${r.manh}/${n} mảnh</span></div>`);
    am('khoi'); await cho(900);
    const m = el.querySelector('.moi'); if (m) { m.classList.add('vao'); const [a, b] = tam(m); no(a, b, 50, o.bac[3].mau, 380); vong(a, b, o.bac[3].sang); }
    am('dap'); am('leng', 8); await cho(2400);
  }

  // Cảnh kính màu: từng ô kính sáng lên, bóng đen của máy, rồi máy hiện ra
  async function canhMay(k) {
    const d = o.dc[k.id], sang = '#fff1c4';
    lop.classList.remove('sang'); lop.classList.add('canh'); lop.style.setProperty('--dm', d.mau);
    dat(`<div class="tn-canh"><div class="tn-kinh">${hoaKinh(d.mau)}</div><div class="tn-tia"></div><div class="tn-dai"></div>
<div class="tn-may"><img class="den" src="${o.hinhDC(d.id)}" alt=""><img class="that" src="${o.hinhDC(d.id)}" alt="${esc(d.ten)}"></div>
<div class="tn-ten"><small>${esc(o.bo[d.bo].ten)}${k.kq === 'sao' ? ` · thức tỉnh ${k.sao}/${o.saoToiDa} sao` : ` · bộ phận thứ ${o.thu(k.id)} của con tàu Sphaera`}</small><b>${esc(d.ten)}</b><i>${esc(d.ta)}</i></div></div><p class="tn-bam">Chạm để tiếp tục</p>`);
    const G = { bePhong: () => ({ x: rnd(W), y: H + 10, vy: -rnd(230, 80), vx: rnd(40, -40), song: rnd(3.4, 1.6) }), danDuong: () => { const g = rnd(TAU), r = Math.min(W, H) * rnd(0.6, 0.3); return { x: W / 2 + cos(g) * r, y: H * 0.44 + sin(g) * r, vx: -sin(g) * 70, vy: cos(g) * 70, song: rnd(2.4, 1.2) }; }, duongXa: () => ({ x: rnd(W), y: -10, vy: rnd(150, 60), vx: rnd(60, -20), song: rnd(4, 2) }) }[d.bo];
    let tich = 0; nguon = (dt) => { for (tich += dt * 34; tich > 1; tich--) them({ ...G(), s: rnd(11, 3), mau: tich % 0.5 > 0.25 ? d.mau : sang }); };
    am('gio', 2.4); am('chuong'); await cho(2300);
    const [x, y] = tam(chu.querySelector('.tn-may')); chu.firstElementChild.classList.add('ra'); chop(); no(x, y, 150, d.mau, 760); vong(x, y, sang); setTimeout(() => lop && vong(x, y, d.mau), 130);
    am('vu'); am('khamPha'); setTimeout(() => am('chuong'), 700);
    await cho(6500);
    lop.classList.remove('canh');
  }

  /* o = { cha, tu (khung tủ), bac, moTa, hinhDC(id), dc, bo, thu(id), manhCan, saoToiDa } */
  async function chay(kq, tuyChon) {
    huy(); o = tuyChon; tu = o.tu; nguon = null;
    tu.classList.add('lac'); for (let i = 0; i < 4; i++) { am('cong'); await cho(170); }
    tu.classList.add('mo'); am('cua'); await cho(820);
    lop = document.createElement('div'); lop.className = 'tn-lop'; lop.tabIndex = -1; lop.setAttribute('role', 'img'); lop.setAttribute('aria-label', 'Đang mở thư ngẫu biến. Bấm để đi nhanh.');
    lop.innerHTML = '<canvas class="tn-ve" aria-hidden="true"></canvas><div class="tn-chu"></div>';
    lop.onclick = () => { if (nhanh) nhanh(); };
    lop.onkeydown = (e) => { if ((e.key === ' ' || e.key === 'Enter') && nhanh) { e.preventDefault(); nhanh(); } };
    o.cha.appendChild(lop); chu = lop.querySelector('.tn-chu'); chayVe(); lop.focus({ preventScroll: true });
    if (kq.length === 1) await mot(kq[0]); else await muoi(kq);
    huy();
  }

  return { chay, huy, hoaKinh };
})();
