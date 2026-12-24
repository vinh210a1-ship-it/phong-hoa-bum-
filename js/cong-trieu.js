/* PHÒNG HÓA BÙM! — CỔNG TRIỀU BẢN 3D (nạp ngay sau truyen-canh.js, trước truyen.js; CSS ở cong-trieu.css, tiền tố ct-)
   Thay window.TruyenCanh.cong (tranh 2D) bằng cảnh 3D, vẫn đủ năm hàm mo, nhin, yen, doi, dong, nên truyen.js không phải sửa.
   Bỏ dòng nạp file này trong index.html là game quay về tranh 2D cũ.

   Mở cổng thì chuyện gì xảy ra:
     1. Hiện ngay ẢNH chụp sẵn từ chính cảnh 3D (cong-trieu/anh/), mưa vẽ bằng CSS như bản cũ. Không ai phải chờ.
     2. Phía sau, nạp ba file bằng thẻ script (chạy được khi bấm đúp index.html): cong-trieu/canh.js là mã đã đóng gói,
        da-nan.js và ferro-nan.js là khối đá và Bá tước đã nặn sẵn. Rồi dựng cảnh.
     3. Vẽ thử vài chục khung hình để đo. Đủ mượt thì sang câu thoại kế tiếp, ảnh đổi thành 3D.
        Máy yếu, không có WebGL2, hoặc người chơi bật "giảm chuyển động": giữ ảnh và Bá tước 2D như cũ.
     Đứng trong phòng thầy mà truyện sắp ra cổng thì dựng sẵn từ lúc đó, mở cổng là có 3D ngay.
   Khi đang là 3D: Bá tước 2D ở khung thoại ẩn đi, nét mặt và lúc nói chuyển sang Bá tước 3D; máy quay tự tới chỗ người nói;
   người chơi kéo để nhìn quanh, lăn chuột hoặc chụm hai ngón để lại gần.
   Máy nhớ ở phb:cong-3d: '1' luôn 3D · '0' luôn ảnh · 'yeu:<tên card>' đã đo và không đủ mượt · chưa có = tự đo.
   Mã nguồn cảnh 3D (chưa đóng gói) và cách đóng gói lại: cong-trieu/README.md. */
(() => {
  'use strict';
  const TC = window.TruyenCanh; if (!TC || !TC.cong) return;
  const GOC = document.documentElement, giam = matchMedia('(prefers-reduced-motion: reduce)');
  const NHA = ((document.currentScript || {}).src || 'js/cong-trieu.js').replace(/js\/cong-trieu\.js[^/]*$/, 'cong-trieu/');
  const cho = (ms) => new Promise((r) => setTimeout(r, ms));
  const DU = 24;                                       // khung/giây tối thiểu để dùng cảnh 3D
  const GIU = 180000;                                  // đóng cổng rồi vẫn giữ cảnh 3 phút, vào lại là có ngay
  const SAP = ['cuaSo', 'mat', 'dua', 'chon'];         // các bước truyện sắp ra cổng (html[data-tr-buoc])
  const UONG = ['dua', 'che3'];                        // các bước Bá tước uống thuốc (che3 = chế gần đúng, uống thử một ngụm)
  // Ảnh thay thế: nền vắng người, và ô có Bá tước (lúc rỉ, lúc khỏi) đặt đúng chỗ đó. Số lấy từ goi-anh.py
  const ANH = { ngang: { w: 2376, h: 1080, x: 1106, y: 618, rong: 156, cao: 452 }, doc: { w: 1352, h: 1600, x: 554, y: 866, rong: 188, cao: 428 } };

  let el = null, lop = null, kieuAnh = '';             // khung cổng đang mở · khung thoại của truyện · ảnh ngang hay dọc
  let May = null, dung = null, hien = false;           // cảnh 3D đã dựng · đang dựng dở · 3D đang hiện
  let vong = 0, henHuy = 0, henDung = 0, henKin = 0, hong = false; // vòng vẽ · hẹn dọn · hẹn dựng sẵn · hẹn cho phòng nghỉ · đã thử và lỗi
  let tt = {};                                         // truyện đang ở đâu, để đổi sang 3D lúc nào cũng khớp

  /* ---------- máy này dùng 3D hay ảnh ---------- */
  function nho(v) { try { if (v === undefined) return localStorage.getItem('phb:cong-3d') || ''; localStorage.setItem('phb:cong-3d', v); } catch (e) { /* máy không cho nhớ */ } return ''; }
  function card() { // tên card đang vẽ cho trình duyệt; '' = không có WebGL2
    if (card.ten !== undefined) return card.ten; card.ten = '';
    try {
      const g = document.createElement('canvas').getContext('webgl2', { powerPreference: 'high-performance' });
      if (g) { const x = g.getExtension('WEBGL_debug_renderer_info'), m = g.getExtension('WEBGL_lose_context'); card.ten = String(g.getParameter(x ? x.UNMASKED_RENDERER_WEBGL : g.RENDERER) || '?'); if (m) m.loseContext(); }
    } catch (e) { /* không có WebGL */ }
    return card.ten;
  }
  const YEU = /SwiftShader|llvmpipe|Basic Render/i; // không có card thật: máy tính vẽ bằng chip thường
  function duoc3D() {
    const n = nho(); if (hong || giam.matches || n === '0' || !('DecompressionStream' in window) || !card()) return false;
    return n === '1' || !(YEU.test(card()) || n === 'yeu:' + card());
  }
  const muc = () => (/\bArc\b|RTX|GTX|Radeon RX|Apple M\d/i.test(card()) ? 'cao' : matchMedia('(pointer: coarse)').matches || /Intel|Iris|Mali|Adreno|PowerVR/i.test(card()) ? 'thap' : 'vua');

  /* ---------- dựng cảnh 3D ở phía sau ---------- */
  let ma = null;
  const napMa = () => ma || (ma = new Promise((ok, loi) => {
    let con = 3; for (const f of ['da-nan.js', 'ferro-nan.js', 'canh.js']) { const s = document.createElement('script'); s.src = NHA + f; s.onload = () => { if (!--con) ok(); }; s.onerror = () => { ma = null; loi(new Error('không nạp được cong-trieu/' + f)); }; document.head.appendChild(s); }
  }));
  function dung3D() {
    if (May) return Promise.resolve(May);
    if (!dung) dung = (async () => {
      const hop = document.createElement('div'); hop.className = 'ct-ve ct-cho'; hop.setAttribute('aria-hidden', 'true');
      try {
        await napMa(); document.body.appendChild(hop);
        const m = { hop, cl: muc() }; m.c = await window.CongTrieu3D.dungCanh(hop, { cl: m.cl, xoay: false, giam: giam.matches });
        m.c.renderer.domElement.addEventListener('webglcontextlost', () => { if (!m.don) { hong = true; veAnh(); boMay(m); } });
        if (!(await doMuot(m))) { nho('yeu:' + card()); don(m); datNut(); return null; }
        m.chinh = window.CongTrieu3D.taoTuChinh({ mucTieu: m.cl === 'thap' ? 30 : 45, datTiLe: m.c.datTiLe, sanToiThieu: 0.6, batDau: m.tiLe });
        May = m; henDon(); return m;
      } catch (e) { hong = true; hop.remove(); console.warn('Cổng Triều 3D không dựng được, giữ ảnh.', e); return null; }
    })().finally(() => { dung = null; });
    return dung;
  }
  // Vẽ thử lúc còn khuất sau ảnh: bỏ 6 khung đầu, lấy khung hình ở giữa của 24 khung sau. Chậm thì hạ độ nét một nấc rồi đo lại.
  async function doMuot(m) {
    m.tiLe = 1; if (nho() === '1') return true;
    const g = m.c.renderer.getContext(), diem = new Uint8Array(4);
    for (const k of m.cl === 'thap' ? [1, 0.8, 0.65] : [1, 0.8]) {
      if (k < 1) m.c.datTiLe(k);
      const d = []; let t = 0;
      for (let i = 0; i < 30; i++) { const n = await new Promise((r) => requestAnimationFrame(r)); if (i > 5) d.push(n - t); t = n; m.c.capNhat(0.016); m.c.ve(); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, diem); } // đọc lại một điểm: bắt card vẽ xong mới sang khung sau
      m.fps = 1000 / d.sort((a, b) => a - b)[12]; m.tiLe = k; if (m.fps >= DU) return true;
    }
    return false;
  }
  function don(m) { m.don = true; m.hop.remove(); try { m.c.dep(); } catch (e) { /* card đã ngắt */ } }
  function boMay(m) { if (May === m) May = null; ngungVe(); don(m); }
  function henDon() { clearTimeout(henHuy); henHuy = setTimeout(() => { if (!el && May) boMay(May); }, GIU); }
  function chayVe() {
    if (vong || TC.cong.thuTay) return; const m = May; let t = performance.now(); // thuTay: bài kiểm tự nhích đồng hồ của cảnh
    const k = (n) => { vong = requestAnimationFrame(k); const d = Math.min(0.1, Math.max(0, (n - t) / 1000)); t = n; m.c.capNhat(d); m.c.ve(); m.chinh.khung(d); };
    vong = requestAnimationFrame(k);
  }
  function ngungVe() { cancelAnimationFrame(vong); vong = 0; }

  /* ---------- đổi qua lại giữa ảnh và 3D ---------- */
  function hien3D() {
    if (hien || !May || !el) return; hien = true; clearTimeout(henHuy);
    const c = May.c; May.hop.classList.remove('ct-cho'); el.appendChild(May.hop); c.kichThuoc();
    c.datLai(true); if (tt.khoi) c.doiMua(true); else if (tt.mua === 'dung') c.mua.dat('dung', true);
    c.net(tt.net, true); c.noi(tt.noi); c.den('xa', 0); c.capNhat(0); c.ve(); chayVe();
    void May.hop.offsetWidth; el.classList.add('ct-co3d'); GOC.classList.add('ct-3d'); datNut(); loiMoi();
    henKin = setTimeout(() => GOC.classList.add('ct-kin'), 1300); // cảnh hiện đủ rồi mới cho phòng phía sau nghỉ
  }
  const hetKin = () => { clearTimeout(henKin); GOC.classList.remove('ct-kin'); };
  function veAnh() { if (!hien) return; hien = false; ngungVe(); hetKin(); GOC.classList.remove('ct-3d'); if (el) el.classList.remove('ct-co3d'); if (May) { May.hop.classList.add('ct-cho'); document.body.appendChild(May.hop); henDon(); } datNut(); }
  const dangNoi = () => !!lop && !lop.hidden && lop.classList.contains('tr-ngoai');
  function xin3D() { if (duoc3D()) dung3D().then((m) => { if (m && el && (!dangNoi() || tt.ngay)) hien3D(); datNut(); }); else datNut(); } // đang có câu thoại thì đợi sang câu sau, để đổi cảnh như cắt phim
  function datNut() { // nút nhỏ góc trái, chỉ hiện khi có chuyện để chọn
    let n = document.querySelector('.ct-nut'); const chon = nho(), can = el && !giam.matches && !!card() && !hong && (hien ? chon === '1' : chon === '0' || (!May && !dung && !duoc3D()));
    if (!can) { if (n) n.remove(); return; }
    if (!n) { n = document.createElement('button'); n.type = 'button'; n.className = 'ct-nut'; document.body.appendChild(n); }
    n.textContent = hien ? 'Để ảnh cho nhẹ' : 'Xem cảnh 3D'; n.disabled = false;
    n.onclick = (e) => { e.stopPropagation(); if (hien) { nho('0'); veAnh(); return; } nho('1'); n.textContent = 'Đang dựng cảnh…'; n.disabled = true; dung3D().then((m) => { if (m && el) { hien3D(); quay(); } else datNut(); }); };
  }
  let daMoi = false;
  function loiMoi() { // chỉ nhắc một lần mỗi lần mở game
    if (daMoi) return; daMoi = true; const p = document.createElement('p'); p.className = 'ct-moi'; p.textContent = matchMedia('(pointer: coarse)').matches ? 'Vuốt để nhìn quanh' : 'Kéo chuột để nhìn quanh, lăn để lại gần'; el.appendChild(p); setTimeout(() => p.remove(), 7000);
  }

  /* ---------- đạo diễn: mỗi câu thoại, máy quay và ánh mắt đi đâu ---------- */
  function sangCau() {
    if (!el || !dangNoi()) return;
    tt.cau++; const lam = tt.lam; tt.lam = ''; if (!hien && May) hien3D(); if (hien) quay(lam);
  }
  function quay(lam = '') {
    const c = May.c, ai = lop ? lop.dataset.ai : '';
    if (lop && lop.classList.contains('tr-chon')) { c.nhin('mat'); c.den('chon', 2.4); return; }
    if (tt.uong && tt.mua === 'len' && tt.cau < 3) { tt.uong = false; c.nhin('mat'); c.den('gap', 2.2); c.uong(); return; }
    if (lam) return; // nhin, yen, doi đã tự đặt máy quay
    if (ai === 'fe') c.nhin('mat'); else if (ai === 'lk') c.nhinLiko();
    if (ai === 'fe' || ai === 'lk') { if (c.goc === 'xa' || c.goc === 'chon') c.den('gap', 2.4); else if (ai === 'lk' && c.goc === 'mat') c.den('gap', 2.8); }
  }
  // Nét mặt và lúc nói của Bá tước 2D (truyen.js điều khiển) được chép sang Bá tước 3D
  if (typeof Ferro !== 'undefined') {
    const tao = Ferro.tao;
    Ferro.tao = (khung, o) => {
      const f = tao(khung, o); if (!khung || khung.id !== 'trFE') return f;
      const bc = f.bieuCam, noi = f.noi;
      f.bieuCam = (t) => { tt.net = t; if (hien) { May.c.net(t); May.c.cui(t === 'khoc' && tt.mua === 'dung'); } return bc.call(f, t); }; // khóc lúc mưa đứng yên = câu ông cúi xuống nói thầm
      f.noi = (b) => { tt.noi = !!b; if (hien) May.c.noi(b); return noi.call(f, b); };
      return f;
    };
  }

  /* ---------- kéo để nhìn quanh: khung thoại phủ cả màn hình nên nghe ở window, kéo xong thì nuốt cú bấm để không nhảy câu ---------- */
  const ngon = new Map(); let xa = false, nuot = false, chum = 0;
  const trongCanh = (e) => hien && lop && !lop.hidden && lop.contains(e.target) && !e.target.closest('button');
  const kc = () => { const [a, b] = [...ngon.values()]; return Math.hypot(a.x - b.x, a.y - b.y); };
  addEventListener('pointerdown', (e) => { nuot = false; if (!trongCanh(e)) return; if (!ngon.size) xa = false; ngon.set(e.pointerId, { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY }); if (ngon.size === 2) chum = kc(); }, true);
  addEventListener('pointermove', (e) => {
    const g = ngon.get(e.pointerId); if (!g) return; const dx = e.clientX - g.x, dy = e.clientY - g.y; g.x = e.clientX; g.y = e.clientY;
    if (!hien) return; if (ngon.size === 2) { xa = true; const k = kc(); if (chum > 0 && k > 0) May.c.gan(chum / k); chum = k; return; }
    if (!xa && Math.hypot(e.clientX - g.x0, e.clientY - g.y0) < 8) return; xa = true; May.c.nghieng(-dx * 0.0042, -dy * 0.003);
  }, true);
  const buong = (e) => { if (!ngon.delete(e.pointerId)) return; if (xa) { nuot = true; setTimeout(() => { nuot = false; }, 80); } };
  addEventListener('pointerup', buong, true); addEventListener('pointercancel', buong, true);
  addEventListener('click', (e) => { if (nuot) { nuot = false; e.stopPropagation(); e.preventDefault(); } }, true);
  addEventListener('wheel', (e) => { if (trongCanh(e)) May.c.gan(Math.exp(Math.sign(e.deltaY) * Math.min(80, Math.abs(e.deltaY)) * 0.0011)); }, { passive: true });
  addEventListener('resize', () => { if (el) veKhungAnh(); if (hien) May.c.kichThuoc(); });

  /* ---------- năm hàm truyen.js gọi ---------- */
  function veKhungAnh() {
    const k = innerWidth / innerHeight < 0.85 ? 'doc' : 'ngang'; if (k === kieuAnh) return; kieuAnh = k; const a = ANH[k], o = `x="${a.x}" y="${a.y}" width="${a.rong}" height="${a.cao}"`;
    el.querySelector('.ct-anh').innerHTML = `<svg viewBox="0 0 ${a.w} ${a.h}" preserveAspectRatio="xMidYMid slice"><image href="${NHA}anh/${k}.webp" width="${a.w}" height="${a.h}"/><g class="ct-nguoi"><image class="ct-ri" href="${NHA}anh/${k}-ri.webp" ${o}/><image class="ct-khoi" href="${NHA}anh/${k}-khoi.webp" ${o}/></g></svg>`;
  }
  TC.cong = {
    mo() {
      if (el) return;
      const b = GOC.dataset.trBuoc; tt = { mua: b === 'chon' ? 'dung' : 'len', khoi: false, ngay: false, uong: UONG.includes(b), cau: 0, lam: '', net: 'trangTrong', noi: false }; // chon: ông uống rồi, mưa vẫn đang đứng đợi câu trả lời
      el = document.createElement('div'); el.className = 'ct-canh' + (tt.mua === 'dung' ? ' cg-yen' : ''); el.setAttribute('aria-hidden', 'true'); el.innerHTML = `<div class="ct-anh"></div><div class="cg-mua">${TC.mua(giam.matches ? 20 : 90, 21)}</div>`;
      kieuAnh = ''; veKhungAnh(); document.body.appendChild(el);
      if (!lop && (lop = document.querySelector('.tr-lop'))) new MutationObserver((ds) => { if (ds.some((d) => d.attributeName === 'data-ai')) sangCau(); }).observe(lop, { attributes: true, attributeFilter: ['data-ai'] });
      if (May) hien3D(); else xin3D();
    },
    nhin() { tt.lam = 'nhin'; if (el) el.classList.add('cg-gan'); if (hien) { May.c.nhin('mat'); May.c.den('mat', 2.6); } },
    yen() { tt.lam = 'yen'; tt.mua = 'dung'; if (el) el.classList.add('cg-yen'); if (hien) { May.c.mua.dat('dung'); May.c.den('xa', 3.2); } }, // mưa khựng lại giữa trời
    doi(ngay) { // mưa đổi chiều, rơi xuống; Bá tước khỏi rỉ. ngay: vào cảnh đã như vậy sẵn
      tt.mua = 'xuong'; tt.khoi = true; tt.ngay = !!ngay; tt.lam = ngay ? '' : 'doi'; if (!el) return;
      el.classList.remove('cg-yen'); el.classList.add('cg-xuoi', 'ct-khoi-ri'); if (ngay) el.classList.add('cg-ngay');
      if (hien) { const c = May.c, n = tt.cau; c.doiMua(ngay); if (!ngay) { c.nhin(null); c.cho(2.6).then(() => { if (hien && tt.cau <= n + 1) c.den('xa', 3.6); }); } } // đứng gần cho thấy rỉ rơi theo mưa, rồi lùi ra thấy cả cổng
    },
    dong() {
      if (!el) return Promise.resolve(); const e = el; hetKin(); e.classList.add('ct-tat');
      return cho(giam.matches ? 0 : 700).then(() => { veAnh(); el = null; e.remove(); datNut(); });
    },
    trong: () => ({ May, hien, tt, chayVe, ngungVe }) // cho bài kiểm nhìn vào trong
  };

  /* ---------- sắp ra cổng thì dựng sẵn ---------- */
  function dungSan() {
    clearTimeout(henDung); if (el || May || dung || !SAP.includes(GOC.dataset.trBuoc) || GOC.dataset.canh !== 'gs' || !duoc3D()) return;
    henDung = setTimeout(() => { if (GOC.dataset.canh === 'gs' && !document.hidden && !el) dung3D(); }, 1300); // đợi hiệu ứng chuyển phòng xong
  }
  new MutationObserver(dungSan).observe(GOC, { attributes: true, attributeFilter: ['data-canh', 'data-tr-buoc'] }); dungSan();
})();
