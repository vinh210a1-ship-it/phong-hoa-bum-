/* PHÒNG HÓA BÙM! — VÁN CỜ THẬT VỚI LIKO (nạp trước truyen.js; lời ở ARC1.co trong du-lieu-9.js; kiểu ở tro-nho.css, tiền tố cv-)
   window.CoThat = {
     mo(van) → Promise<bool>   1 = buổi chiều Cảnh 4: bạn cầm Trắng, đi đủ bảy nước thì trời tối · 2 = Cảnh 13: Liko đi nốt nước cuối. false = bấm Để sau
     quanNho() → chuỗi SVG     mấy quân cờ dở dang, đặt lên bàn cờ nhỏ trong phòng thầy
   }
   Nước đi có sẵn, là một cái bẫy khai cuộc rất cũ (Blackburne Shilling Gambit): ván 1 dừng đúng lúc Liko còn một nước là chiếu hết, ván 2 em đi nước đó.
   Đổi nước đi thì phải thử lại cả ván bằng một chương trình cờ: mọi nước hợp lệ, nước cuối là chiếu hết. */
window.CoThat = (() => {
  // Hình quân cờ trong ô 100 × 100, chân ở y = 90
  const CHAN = 'M25 90v-5q0-5 7-6h36q7 1 7 6v5Z';
  const HINH = {
    p: `<path d="M50 24a12.5 12.5 0 0 1 7.5 22.500q4 2 4 5h-5q1 15 9 23 4 3 4 6.500H30.500q0-3.5 4-6.5 8-8 9-23h-5q0-3 4-5A12.5 12.5 0 0 1 50 24Z"/><path d="${CHAN}"/>`,
    r: `<path d="M28 20h10v8h7v-8h10v8h7v-8h10v17l-8 7 2.5 28q6 3 6 9h-45q0-6 6-9L36 44l-8-7Z"/><path d="${CHAN}"/><path class="cv-net" d="M36 44h28"/>`,
    n: `<path d="M33 81q-1-9 7-16 9-7 10-16l-12 6q-6 3-10-1-4-4-1-9l9-14q4-9 15-13l3-9 7 8q14 4 18 18 4 16 0 34l-3 12Z"/><path d="${CHAN}"/><circle class="cv-mat-ngua" cx="46" cy="36" r="2.8"/><path class="cv-net" d="M62 26q9 14 5 40"/>`,
    b: `<path d="M50 11a5.5 5.5 0 0 1 3.5 9.700q14 10 14 25.3 0 9-8 14.500h4q0 4-5 5 1 7 6 9.5 5 2.5 5 6H30.500q0-3.5 5-6 5-2.5 6-9.5-5-1-5-5h4q-8-5.5-8-14.5 0-15.3 14-25.300A5.5 5.5 0 0 1 50 11Z"/><path d="${CHAN}"/><path class="cv-net" d="M55 28l-8 15M40.5 60.500h19"/>`,
    q: `<path d="M23 32l11 24 3-32 9 28 4-34 4 34 9-28 3 32 11-24-7 34q-2 7 1 11 3 2 3 4H26q0-2 3-4 3-4 1-11Z"/><g><circle cx="23" cy="29" r="4"/><circle cx="37" cy="21" r="4"/><circle cx="50" cy="15" r="4.5"/><circle cx="63" cy="21" r="4"/><circle cx="77" cy="29" r="4"/></g><path d="${CHAN}"/><path class="cv-net" d="M31 67q19-6 38 0"/>`,
    k: `<path d="M46.5 8h7v6.500H60v7h-6.500V29q7 2 8.5 8 13-6 19 4t-6 21l-7 7q-2 4 1 7 3 2 3 5H28q0-3 3-5 3-3 1-7l-7-7Q13 51 19 41t19-4q1.5-6 8.5-8v-7.500H40v-7h6.500Z"/><path d="${CHAN}"/><path class="cv-net" d="M32 68q18-6 36 0M50 38v24"/>`
  };
  const VAN1 = [['e2e4', 'e7e5'], ['g1f3', 'b8c6'], ['f1c4', 'c6d4'], ['f3e5', 'd8g5'], ['e5f7', 'g5g2'], ['h1f1', 'g2e4'], ['c4e2']];
  const DAU = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR', DO = 'r1b1kbnr/pppp1Npp/8/8/3nq3/8/PPPPBP1P/RNBQKR2'; // thế đầu ván · thế còn lại khi trời tối
  const cho = (ms) => new Promise((r) => setTimeout(r, ms));
  const am = (k, ...a) => { try { if (typeof AmThanh !== 'undefined' && AmThanh[k]) AmThanh[k](...a); } catch (e) { /* không có tiếng */ } };
  const toaDo = (o) => [o.charCodeAt(0) - 97, 8 - Number(o[1])]; // 'e2' → [4, 6]: cột và hàng đếm từ góc trên bên trái
  function docThe(the) { // chuỗi FEN → danh sách quân
    const ds = [];
    the.split('/').forEach((hang, y) => { let x = 0; for (const c of hang) { if (c >= '1' && c <= '8') x += Number(c); else { ds.push({ ky: c, o: String.fromCharCode(97 + x) + (8 - y) }); x++; } } });
    return ds;
  }

  function mo(van) {
    const T = ARC1.co, giam = matchMedia('(prefers-reduced-motion: reduce)').matches, L = 100;
    const lop = document.createElement('div');
    lop.className = 'cv-lop' + (van === 2 ? ' cv-sang' : ''); lop.setAttribute('role', 'dialog'); lop.setAttribute('aria-modal', 'true'); lop.setAttribute('aria-label', 'Ván cờ với Liko');
    const o64 = Array.from({ length: 64 }, (_, i) => { const x = i % 8, y = i >> 3; return `<rect x="${x * L}" y="${y * L}" width="${L}" height="${L}" data-o="${String.fromCharCode(97 + x)}${8 - y}" class="${(x + y) % 2 ? 'cv-dam' : 'cv-nhat'}"/>`; }).join('');
    const chu = Array.from({ length: 8 }, (_, i) => `<text x="${i * L + 50}" y="828">${String.fromCharCode(97 + i)}</text><text x="-20" y="${i * L + 60}">${8 - i}</text>`).join('');
    lop.innerHTML = `<button type="button" class="cv-sau">${van === 1 ? 'Để sau' : 'Bỏ qua'}</button>
<div class="cv-noi"><div class="cv-mat" aria-hidden="true"></div><p aria-live="polite"></p></div>
<div class="cv-ban"><svg viewBox="-42 -34 876 880" role="group" aria-label="Bàn cờ">
<defs><linearGradient id="cvTrang" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fffaea"/><stop offset=".55" stop-color="#f0ddb2"/><stop offset="1" stop-color="#c7a268"/></linearGradient><linearGradient id="cvDen" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8a5636"/><stop offset=".5" stop-color="#4b2817"/><stop offset="1" stop-color="#1f0e07"/></linearGradient><linearGradient id="cvGo" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7a4222"/><stop offset="1" stop-color="#3a1b0d"/></linearGradient></defs>
<rect x="-40" y="-32" width="872" height="876" rx="14" fill="url(#cvGo)" stroke="#1c0b05" stroke-width="4"/><rect x="-6" y="-6" width="812" height="812" fill="none" stroke="#e2c07a" stroke-width="3"/>
<g>${o64}</g><g class="cv-chu" aria-hidden="true">${chu}</g><rect class="cv-dich" width="${L}" height="${L}" visibility="hidden"/><rect class="cv-chieu" width="${L}" height="${L}" visibility="hidden"/><g class="cv-quan"></g></svg></div>
<p class="cv-nhac"></p><button type="button" class="cv-ngoi" hidden>Ngồi xuống</button>`;
    document.body.appendChild(lop); document.body.classList.add('tr-mo');
    const q = (s) => lop.querySelector(s), svg = q('svg'), noiEl = q('.cv-noi p'), nhac = q('.cv-nhac'), dich = q('.cv-dich'), chieu = q('.cv-chieu'), oQuan = q('.cv-quan');
    const LK = Liko.tao(q('.cv-mat')), k = Liko.tatCa.indexOf(LK); if (k >= 0) Liko.tatCa.splice(k, 1);
    let quan = [], can = null, cam = null, keo = null, dangDi = false, xongRoi = false, tra;

    function dung(the) {
      quan = docThe(the); oQuan.innerHTML = '';
      for (const c of quan) {
        const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        g.setAttribute('class', 'cv-q ' + (c.ky < 'a' ? 'cv-t' : 'cv-d')); g.innerHTML = `<g>${HINH[c.ky.toLowerCase()]}</g>`;
        c.el = g; g.dataset.o = c.o; oQuan.appendChild(g); veQuan(c);
      }
    }
    const veQuan = (c, x, y) => { const [a, b] = x === undefined ? toaDo(c.o).map((v) => v * L) : [x, y]; c.el.style.transform = `translate(${a}px, ${b}px)`; };
    const tai = (o) => quan.find((c) => c.o === o);
    function noi([bc, loi]) { LK.bieuCam(bc); noiEl.textContent = loi; LK.noi(true); am('noi', 1.7); setTimeout(() => LK.noi(false), Math.min(2200, 300 + loi.length * 32)); }
    async function di(nuoc) {
      dangDi = true; const c = tai(nuoc.slice(0, 2)), toi = nuoc.slice(2, 4), an = tai(toi);
      c.el.parentNode.appendChild(c.el); c.el.classList.add('cv-bay'); c.o = toi; c.el.dataset.o = toi; veQuan(c);
      await cho(giam ? 60 : 340); if (an) { quan.splice(quan.indexOf(an), 1); an.el.classList.add('cv-an'); setTimeout(() => an.el.remove(), 500); }
      c.el.classList.remove('cv-bay'); am('tach', an ? 0.9 : 0.55); await cho(giam ? 60 : 160); dangDi = false;
    }
    const datO = (r, o) => { if (!o) { r.setAttribute('visibility', 'hidden'); return; } const [x, y] = toaDo(o); r.setAttribute('x', x * L); r.setAttribute('y', y * L); r.setAttribute('visibility', 'visible'); };
    // Chờ người chơi đi đúng nước đang chỉ. Không có nước sai bị phạt: chạm nhầm thì quân lắc, Liko nói một câu
    function doiNuoc(nuoc) {
      const tu = nuoc.slice(0, 2), c = tai(tu); can = { tu, toi: nuoc.slice(2, 4), c }; cam = null; datO(dich, null);
      c.el.classList.add('cv-moi'); c.el.setAttribute('role', 'button'); c.el.setAttribute('tabindex', '0'); c.el.setAttribute('aria-label', 'Quân ở ô ' + tu + ', đi được'); c.el.focus({ preventScroll: true });
      return new Promise((r) => { can.r = r; });
    }
    function nhac1Quan() { if (!can || cam) return; cam = can.c; cam.el.classList.add('cv-cam'); datO(dich, can.toi); am('tach', 0.3); }
    function haXuong() { const x = can; can = null; cam = null; datO(dich, null); x.c.el.classList.remove('cv-moi', 'cv-cam', 'cv-dang-keo'); x.c.el.removeAttribute('tabindex'); x.c.el.removeAttribute('role'); x.r(); }
    let luotNham = 0;
    function nham(el) { if (el) { el.classList.remove('cv-lac'); void el.getBoundingClientRect(); el.classList.add('cv-lac'); } am('bop'); noi(T.nham[luotNham++ % T.nham.length]); }
    const oDuoi = (e) => { const r = svg.getBoundingClientRect(), f = 876 / r.width, x = Math.floor(((e.clientX - r.left) * f - 42) / L), y = Math.floor(((e.clientY - r.top) * f - 34) / L); return x >= 0 && x < 8 && y >= 0 && y < 8 ? String.fromCharCode(97 + x) + (8 - y) : ''; };
    svg.addEventListener('pointerdown', (e) => {
      if (!can || dangDi) return; const o = oDuoi(e); if (!o) return; e.preventDefault();
      if (o === can.tu) { nhac1Quan(); const r = svg.getBoundingClientRect(); keo = { x: e.clientX, y: e.clientY, f: 876 / r.width, xa: false }; svg.setPointerCapture(e.pointerId); return; }
      if (cam && o === can.toi) { haXuong(); return; }
      const c = tai(o); nham(c && c.el);
    });
    svg.addEventListener('pointermove', (e) => {
      if (!keo || !cam) return; const dx = (e.clientX - keo.x) * keo.f, dy = (e.clientY - keo.y) * keo.f;
      if (!keo.xa && Math.hypot(dx, dy) < 22) return; keo.xa = true; cam.el.classList.add('cv-dang-keo');
      const [x, y] = toaDo(cam.o); veQuan(cam, x * L + dx, y * L + dy);
    });
    const tha = (e) => {
      if (!keo) return; const xa = keo.xa; keo = null; if (!xa || !cam) return;
      cam.el.classList.remove('cv-dang-keo'); if (e.type !== 'pointercancel' && oDuoi(e) === can.toi) haXuong(); else veQuan(cam);
    };
    svg.addEventListener('pointerup', tha); svg.addEventListener('pointercancel', tha);
    const phim = (e) => {
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); q('.cv-sau').click(); return; }
      if ((e.key === 'Enter' || e.key === ' ') && can && document.activeElement === can.c.el) { e.preventDefault(); e.stopPropagation(); if (cam) haXuong(); else nhac1Quan(); }
    };
    document.addEventListener('keydown', phim, true);

    const dong = (kq) => { if (xongRoi) return; xongRoi = true; document.removeEventListener('keydown', phim, true); lop.classList.add('cv-ra'); document.body.classList.remove('tr-mo'); setTimeout(() => lop.remove(), giam ? 0 : 450); tra(kq); };
    async function van1() {
      dung(DAU); noi(T.nhuong); nhac.textContent = 'Bạn cầm quân trắng. Chạm quân đang sáng, rồi chạm ô sáng.';
      for (let i = 0; i < VAN1.length; i++) {
        const [minh, em] = VAN1[i]; await doiNuoc(minh); if (xongRoi) return;
        if (i === 1) nhac.textContent = ''; datO(chieu, null); await di(minh); if (xongRoi) return; if (!em) break;
        if (T.sau[i]) noi(T.sau[i]);
        await cho(giam ? 200 : i === 3 ? 1900 : 750); if (xongRoi) return; await di(em); if (xongRoi) return;
        if (i === 5) datO(chieu, 'e1');
      }
      lop.classList.add('cv-toi'); await cho(giam ? 200 : 1800); dong(true);
    }
    async function van2() {
      dung(DO); noi(T.toiLuot); const b = q('.cv-ngoi'); b.hidden = false; b.focus({ preventScroll: true });
      await new Promise((r) => { b.onclick = r; }); b.hidden = true; if (xongRoi) return; am('tach', 0.4);
      LK.bieuCam('suyNghi'); await cho(giam ? 200 : 1500); if (xongRoi) return;
      await di('d4f3'); if (xongRoi) return; datO(chieu, 'e1'); noi(T.chieuHet); await cho(giam ? 100 : 550); const v = tai('e1'); if (v) v.el.classList.add('cv-nga'); am('cong');
      await cho(giam ? 700 : 2100); dong(true);
    }
    return new Promise((r) => { tra = r; q('.cv-sau').onclick = () => dong(van === 2); (van === 2 ? van2 : van1)(); });
  }

  // Bàn cờ nhỏ trong phòng: cùng khung nghiêng với mặt bàn vẽ ở index.html (72 × 26, tám cột, bốn hàng nhìn thấy)
  const quanNho = () => `<g transform="translate(26 14) skewX(-18)">${[[4, 2, 0], [13, 3, 0], [31, 1, 0], [49, 4, 0], [58, 2, 0], [40, 13, 0], [45, 10, 0], [13, 20, 1], [22, 22, 1], [36, 21, 1], [45, 22, 1], [54, 6, 1], [63, 21, 1]].map(([x, y, t]) => `<path d="M${x} ${y - 7}a2.2 2.2 0 0 1 1.3 3.900l1.6 5.600h-5.800l1.6-5.600A2.2 2.2 0 0 1 ${x} ${y - 7}Z" fill="${t ? '#fff3d2' : '#5a2f1a'}" stroke="#1e0a05" stroke-width=".9"/>`).join('')}</g>`;
  return { mo, quanNho };
})();
