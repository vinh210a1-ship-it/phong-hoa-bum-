/* PHÒNG HÓA BÙM! — MÁY NGẪU BIẾN (gói 4, nạp sau ghep-nhanh.js; lõi ở ngau-bien-loi.js, dữ liệu ở du-lieu-8.js)
   window.NgauBien = { mo, dong, dangMo, soDu, st, admin: { banhRang(n), moHetDongCo() } }
   - Mở từ rương Hộp Máy (nút "Máy Ngẫu Biến" trên thanh của Hộp Máy). Rương có chip đếm bánh răng.
   - Bánh răng đồng tính từ tiến độ thật (CheTao, __phb, BanDo), không sửa luật các phòng.
   - Lưu ở khóa MỚI phb:ngau-bien. Không đổi khóa phb:* cũ.
   - Màn quay: tay quay, máy nhả viên nang màu theo bậc, ~2,2 s, có nút Bỏ qua; giảm chuyển động thì hiện ngay.
   - Không tiền thật, không quảng cáo, không đếm ngược. Tỉ lệ công khai ở nút "Tỉ lệ". */
window.NgauBien = (() => {
  const L = NgauBienLoi, C = L.C, BAC = L.BAC;
  const $ = (id) => document.getElementById(id);
  const P = window.__phb;
  const KHOA = 'phb:ngau-bien';
  const docLS = (k, md) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? md : v; } catch (e) { return md; } };
  const ghiLS = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* không lưu được thì vẫn chơi */ } };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const am = (k, ...a) => { try { if (typeof AmThanh !== 'undefined' && AmThanh[k]) AmThanh[k](...a); } catch (e) { /* không có tiếng */ } };
  const chon = (a) => a[Math.floor(Math.random() * a.length)];
  const giam = matchMedia('(prefers-reduced-motion: reduce)');
  const phanTram = (x, so = 2) => (x * 100).toLocaleString('vi-VN', { maximumFractionDigits: so }) + '%';
  const admin = () => !!(window.Tram && window.Tram.laAdmin());

  let st = L.chuan(docLS(KHOA, null));
  const luu = () => ghiLS(KHOA, st);

  /* ---------- tiến độ thật → bánh răng ---------- */
  function tien() {
    const CT = window.CheTao;
    return {
      kp: P && P.G ? P.G.khamPha.size : 0,
      che: CT ? CT.D.che.size : 0,
      nv: CT ? CT.NV.size : 0,
      manh: window.BanDo ? window.BanDo.soManh() : 0
    };
  }
  const soDu = () => L.soDu(st, tien());
  const ctx = {
    coNL: (id) => (window.CheTao ? window.CheTao.coNL(id) : true),
    // 'che' = không bật bảng báo nổi của CheTao (màn kết quả của máy đã báo rồi); vẫn vẽ lại Xưởng
    moNL: (id) => { if (window.CheTao) window.CheTao.moNL(id, 'che'); },
    themDiem: (n) => { if (P && P.G) { P.G.diem += n; if (P.luu) P.luu(); if (P.capNhatSo) P.capNhatSo(); } }
  };

  /* ---------- hình ---------- */
  const BANH_RANG = (lop = '') => `<svg class="nb-br ${lop}" viewBox="0 0 24 24" aria-hidden="true"><path d="${duongBanhRang(12, 12, 10.5, 7.6, 9)}" fill="url(#nbKimG)" stroke="#2a1608" stroke-width="1.3" stroke-linejoin="round"/><circle cx="12" cy="12" r="3.2" fill="#3a2010" stroke="#2a1608" stroke-width="1"/></svg>`;
  function duongBanhRang(cx, cy, rN, rT, n) {
    let d = ''; const b = Math.PI / n;
    for (let i = 0; i < n * 2; i++) {
      const r = i % 2 ? rT : rN, a0 = i * b - b * 0.42, a1 = i * b + b * 0.42;
      const p = (a) => `${(cx + r * Math.cos(a)).toFixed(2)} ${(cy + r * Math.sin(a)).toFixed(2)}`;
      d += (i ? 'L' : 'M') + p(a0) + 'L' + p(a1);
    }
    return d + 'Z';
  }
  const sao4 = (x, y, r) => `M${x} ${y - r}L${x + r * 0.28} ${y - r * 0.28}L${x + r} ${y}L${x + r * 0.28} ${y + r * 0.28}L${x} ${y + r}L${x - r * 0.28} ${y + r * 0.28}L${x - r} ${y}L${x - r * 0.28} ${y - r * 0.28}Z`;
  function xoanOc() { let d = ''; for (let t = 0; t <= Math.PI * 4.2; t += 0.25) { const r = 2 + 3.1 * t / Math.PI * 1.15; d += (t ? 'L' : 'M') + (50 + r * Math.cos(t)).toFixed(1) + ' ' + (50 + r * Math.sin(t)).toFixed(1); } return d; }
  // Hình 10 động cơ (viewBox 100). k = khối chính, c = nét chi tiết, d = điểm nhấn (màu riêng của máy).
  const HINH_DC = {
    phuongHoang: { k: ['M50 8C61 18 65 34 64 58L60 70H40L36 58C35 34 39 18 50 8Z', 'M37 50L24 68L26 77L40 68Z', 'M63 50L76 68L74 77L60 68Z'],
      c: ['M43 34a7 7 0 1 0 14 0a7 7 0 1 0-14 0', 'M38 56H62M41 22H59', 'M44 79q-8 2-12 10M56 79q8 2 12 10'],
      d: ['M42 71C40 82 46 86 44 96C50 90 50 84 50 80C50 84 50 90 56 96C54 86 60 82 58 71Z'] },
    timTamNhip: { k: ['M12 28L36 15L50 54L30 66Z', 'M88 28L64 15L50 54L70 66Z', 'M30 66Q50 94 70 66L50 54Z'],
      c: ['M19 34L40 58M27 28L45 55', 'M81 34L60 58M73 28L55 55', 'M30 79h9l3-6l4 12l3-6h21'],
      d: ['M14.5 26.6a2.8 2.8 0 1 0 0.1 0Z', 'M20.4 23.4a2.8 2.8 0 1 0 0.1 0Z', 'M26.4 20.2a2.8 2.8 0 1 0 0.1 0Z', 'M32.3 17a2.8 2.8 0 1 0 0.1 0Z', 'M85.5 26.6a2.8 2.8 0 1 0 0.1 0Z', 'M79.6 23.4a2.8 2.8 0 1 0 0.1 0Z', 'M73.6 20.2a2.8 2.8 0 1 0 0.1 0Z', 'M67.7 17a2.8 2.8 0 1 0 0.1 0Z', 'M44.5 64a5.5 5.5 0 1 0 11 0a5.5 5.5 0 1 0-11 0'] },
    loMatTroi: { k: ['M16 50a34 34 0 1 0 68 0a34 34 0 1 0-68 0', 'M34 84h32l6 10H28Z'],
      c: ['M50 16C34 30 34 70 50 84M50 16C66 30 66 70 50 84', 'M16 50C30 42 70 42 84 50C70 58 30 58 16 50', 'M50 29v-5M50 71v5M29 50h-5M71 50h5M35 35l-4-4M65 65l4 4M65 35l4-4M35 65l-4 4'],
      d: ['M37 50a13 13 0 1 0 26 0a13 13 0 1 0-26 0'] },
    thienCau: { k: ['M46 70h8v14h11v6H35v-6h11Z'],
      c: ['M14 48a36 14 0 1 0 72 0a36 14 0 1 0-72 0', 'M26 48a24 9 0 1 0 48 0a24 9 0 1 0-48 0', 'M50 48L22 56M50 48L72 44', 'M50 56v14'],
      d: ['M42 48a8 8 0 1 0 16 0a8 8 0 1 0-16 0', 'M17.5 56a4.5 4.5 0 1 0 9 0a4.5 4.5 0 1 0-9 0', 'M68.5 44a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0-7 0', 'M47.5 34a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0'] },
    dongHoSao: { k: ['M14 54a36 36 0 1 0 72 0a36 36 0 1 0-72 0', 'M43 10h14l-2 8H45Z'],
      c: ['M22 54a28 28 0 1 0 56 0a28 28 0 1 0-56 0', 'M50 54V33M50 54l15 8', 'M69.8 42.5l3-1.7M69.8 65.5l3 1.7M30.2 42.5l-3-1.7M30.2 65.5l-3 1.7M61.5 34.2l1.7-3M38.5 34.2l-1.7-3M61.5 73.8l1.7 3M38.5 73.8l-1.7 3'],
      d: [sao4(50, 30, 5), sao4(74, 54, 5), sao4(50, 78, 5), sao4(26, 54, 5), 'M47 54a3 3 0 1 0 6 0a3 3 0 1 0-6 0'] },
    laBanXoay: { k: ['M14 50a36 36 0 1 0 72 0a36 36 0 1 0-72 0'],
      c: ['M50 50L50 20M50 50L76 65M50 50L24 65', 'XOAN', 'M20 50h-4M84 50h-4M50 16v-4M50 88v-4'],
      d: ['M50 22L55 50L50 78L45 50Z'] },
    hoaTieu: { k: ['M30 18h40a8 8 0 0 1 8 8v16a8 8 0 0 1-8 8H30a8 8 0 0 1-8-8V26a8 8 0 0 1 8-8Z', 'M32 53h36l4 30H28Z', 'M36 83v8h10v-8M54 83v8h10v-8'],
      c: ['M50 18v-8', 'M42 43h16', 'M32 59l-13 14M68 59l12-11', 'M44 68a6 6 0 1 0 12 0a6 6 0 1 0-12 0M50 68l3-3', 'M80 43a5 5 0 1 0 10 0a5 5 0 1 0-10 0'],
      d: ['M37 33a5 5 0 1 0 10 0a5 5 0 1 0-10 0', 'M53 33a5 5 0 1 0 10 0a5 5 0 1 0-10 0', 'M47 8a3 3 0 1 0 6 0a3 3 0 1 0-6 0'] },
    buiSao: { k: ['M30 14H70V58L54 84H46L30 58Z', 'M41 84h18v9H41Z'],
      c: ['M50 5v9M43 5h14', 'M50 16L38 40M50 16L62 40M50 16v26', 'M70 28h14v38h-8'],
      d: [sao4(39, 48, 4), sao4(60, 51, 4), sao4(50, 63, 4.5), sao4(45, 31, 3)] },
    hoaEther: { k: ['M22 30h56a6 6 0 0 1 6 6v22a6 6 0 0 1-6 6H22a6 6 0 0 1-6-6V36a6 6 0 0 1 6-6Z', 'M46 10h8v20h-8Z', 'M26 64v12h9V64M65 64v12h9V64'],
      c: ['M34 10h32', 'M4 47h12M84 47h12', 'M52 36v22'],
      d: ['M27 47a7 7 0 1 0 14 0a7 7 0 1 0-14 0', 'M36 41a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0-7 0', 'M58 42a2 2 0 1 0 4 0a2 2 0 1 0-4 0', 'M64 48a2 2 0 1 0 4 0a2 2 0 1 0-4 0', 'M58 53a2 2 0 1 0 4 0a2 2 0 1 0-4 0', 'M70 42a2 2 0 1 0 4 0a2 2 0 1 0-4 0', 'M70 53a2 2 0 1 0 4 0a2 2 0 1 0-4 0'] },
    anhLam: { k: ['M14 32L50 12L86 32Z', 'M18 32h64v40H18Z'],
      c: ['M36 44l8 14M48 44l8 14M60 44l6 10', 'M6 82h88', 'M17 86a3 3 0 1 0 6 0a3 3 0 1 0-6 0M47 86a3 3 0 1 0 6 0a3 3 0 1 0-6 0M77 86a3 3 0 1 0 6 0a3 3 0 1 0-6 0', 'M28 74h10v8H28ZM62 74h10v8H62Z'],
      d: ['M30 40h40v24H30Z'] }
  };
  // kieu: 'dong' (đã có: thân đồng), 've' (bản vẽ xanh nét đứt)
  function hinhDC(id, kieu = 'dong') {
    const h = HINH_DC[id], dc = L.DC[id]; if (!h) return '';
    const p = (ds, lop) => ds.map((d) => `<path class="${lop}" d="${d === 'XOAN' ? xoanOc() : d}"/>`).join('');
    return `<svg class="nb-ve ${kieu}" viewBox="0 0 100 100" style="--dm:${dc.mau}" aria-hidden="true">${p(h.k, 'k')}${p(h.c, 'c')}${p(h.d, 'd')}</svg>`;
  }
  // Hình 8 chất lạ (viewBox 100, nét đậm như hình động cơ). Hình tạm bằng SVG, sau này có thể thay bằng hình vẽ tay.
  const VIEN = 'stroke="#2a1608" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
  const soi = (d, mau, w = 9) => `<path d="${d}" fill="none" stroke="#2a1608" stroke-width="${w + 5}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${mau}" stroke-width="${w}" stroke-linecap="round"/>`;
  const HINH_LA = {
    'g-rangtho': (m) => `<path d="${duongBanhRang(46, 54, 34, 25, 10)}" fill="${m}" ${VIEN}/><circle cx="46" cy="54" r="11" fill="#3a2010" ${VIEN}/><path d="M40 54q6 5 12 0" fill="none" stroke="#f6e2a0" stroke-width="2.5" stroke-linecap="round"/><circle cx="84" cy="26" r="7" fill="#fff6d8" ${VIEN}/><circle cx="93" cy="12" r="4.5" fill="#fff6d8" ${VIEN}/>`,
    'g-bongsao': (m) => `<path d="M22 70C10 70 10 52 24 50C24 34 44 30 51 42C58 28 80 33 77 49C92 49 92 70 78 70Z" fill="${m}" ${VIEN}/><path d="M34 60q8 5 16 0M56 58q7 4 13 0" fill="none" stroke="#c9a24a" stroke-width="2.5" stroke-linecap="round"/><path d="${sao4(70, 22, 13)}" fill="#ffe27a" ${VIEN}/><path d="M80 13L93 3M77 8L84 2" stroke="#2a1608" stroke-width="3" stroke-linecap="round"/>`,
    'g-khoila': (m) => `${soi('M28 88C16 72 40 66 32 52C24 38 44 26 58 34C72 42 64 60 51 56C41 53 46 42 55 44', m, 10)}<circle cx="70" cy="22" r="7" fill="${m}" ${VIEN}/><circle cx="84" cy="12" r="4.5" fill="${m}" ${VIEN}/><path d="M74 62q6-8 12 0q-6 2-6 8" fill="none" stroke="#2a1608" stroke-width="3" stroke-linecap="round"/><circle cx="80" cy="78" r="2.4" fill="#2a1608"/>`,
    'g-dauhong': (m) => `<path d="M62 62L88 36" stroke="#2a1608" stroke-width="8" stroke-linecap="round"/><path d="M62 62L88 36" stroke="#e6c46a" stroke-width="3.5" stroke-linecap="round"/><path d="M26 50h38v32a7 7 0 0 1-7 7H33a7 7 0 0 1-7-7Z" fill="#d6ae52" ${VIEN}/><path d="M26 58C10 58 10 80 26 80" fill="none" ${VIEN} stroke-width="5"/><path d="M38 50l4-10h10l4 10" fill="#b88a36" ${VIEN}/><circle cx="45" cy="70" r="9" fill="${m}" ${VIEN}/><path d="M45 70m-4 0a4 4 0 1 1 4 4" fill="none" stroke="#2a1608" stroke-width="2"/><path d="M92 42C88 48 88 52 92 55C96 52 96 48 92 42Z" fill="${m}" ${VIEN}/>`,
    'g-namgio': (m) => `<path d="M40 56h20v27a6 6 0 0 1-6 6h-8a6 6 0 0 1-6-6Z" fill="#f3e6c8" ${VIEN}/><path d="M12 58C12 24 88 24 88 58Z" fill="${m}" ${VIEN}/><circle cx="50" cy="42" r="12" fill="#fff6d8" ${VIEN}/><path d="M50 42V33M50 42l7 4" stroke="#2a1608" stroke-width="3" stroke-linecap="round"/><circle cx="24" cy="50" r="4" fill="#fff6d8"/><circle cx="76" cy="48" r="5" fill="#fff6d8"/>`,
    'g-longmeo': (m) => `${soi('M50 90C46 72 30 62 24 38', m, 8)}${soi('M50 90C50 68 46 46 52 18', m, 8)}${soi('M50 90C56 70 70 60 76 36', m, 8)}<path d="${sao4(28, 20, 8)}" fill="#fff6d8" ${VIEN} stroke-width="2"/><path d="${sao4(78, 18, 9)}" fill="#fff6d8" ${VIEN} stroke-width="2"/><path d="${sao4(66, 50, 5)}" fill="#fff6d8"/><circle cx="36" cy="58" r="2.4" fill="#fff6d8"/>`,
    'g-laxoay': (m) => `<path d="M50 8C84 26 88 64 50 92C12 64 16 26 50 8Z" fill="${m}" ${VIEN}/><path d="${xoanOc()}" fill="none" stroke="#1d5a36" stroke-width="3" stroke-linecap="round"/><path d="M50 92V74" stroke="#2a1608" stroke-width="3" stroke-linecap="round"/>`,
    'g-giotnguoc': (m) => `<path d="M50 90C40 72 26 60 26 45a24 24 0 0 1 48 0C74 60 60 72 50 90Z" fill="${m}" ${VIEN}/><path d="M39 40a11 11 0 0 1 9-9" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M36 14V4M50 10V0M64 14V4" stroke="#2a1608" stroke-width="3" stroke-linecap="round"/>`
  };
  const iconNL = (n) => (HINH_LA[n.id]
    ? `<span class="nb-la-hinh"><svg viewBox="0 0 100 100" aria-hidden="true">${HINH_LA[n.id](n.mau)}</svg></span>`
    : `<span class="nb-nl"><span class="nl-hinh h-${n.hinh}" style="--m:${n.mau}"></span></span>`);
  const iconManh = (id) => `<span class="nb-manh-hinh">${hinhDC(id, 've')}</span>`;
  const iconDC = (id) => `<span class="nb-dc-hinh">${hinhDC(id, 'dong')}</span>`;
  const iconHoan = () => `<span class="nb-hoan-hinh">${BANH_RANG()}</span>`;
  const saoHTML = (n) => `<span class="nb-sao" aria-label="${n}/${C.saoToiDa} sao">${'★'.repeat(n)}${'☆'.repeat(C.saoToiDa - n)}</span>`;
  const manhHTML = (n) => `<span class="nb-pip" aria-label="${n}/${C.manhCan} mảnh">${Array.from({ length: C.manhCan }, (_, i) => `<i class="${i < n ? 'co' : ''}"></i>`).join('')}</span>`;
  const badge = (h) => `<span class="hiem h${h}">${DO_HIEM[h].ten}</span>`;

  // máy Ngẫu Biến (viewBox 240 × 320): quả cầu kính đựng viên nang, thân gỗ viền đồng, tay quay, miệng nhả
  function vienNang(x, y, a, mau, i) {
    return `<g transform="translate(${x} ${y}) rotate(${a})"><g class="nb-v" style="--i:${i}"><circle r="10" fill="#f4ead2"/><path d="M-10 0a10 10 0 0 1 20 0Z" fill="${mau}"/><circle r="10" fill="none" stroke="#2a1608" stroke-width="1.6"/><path d="M-10 0h20" stroke="#2a1608" stroke-width="1.1"/><path d="M-5.5-5.5a6.5 6.5 0 0 1 6-2.6" stroke="#fff" stroke-opacity=".75" stroke-width="1.7" fill="none" stroke-linecap="round"/></g></g>`;
  }
  function hinhMay() {
    const mau = [0, 0, 1, 0, 2, 0, 1, 3, 0, 0, 1, 2, 0, 4, 1, 0, 2, 3, 0];
    const cho = [[78, 152, 20], [100, 158, -30], [124, 160, 60], [148, 157, 10], [168, 148, -50], [88, 136, 80], [112, 140, -10], [136, 138, 40], [158, 130, -70], [72, 128, 0], [100, 118, 30], [124, 120, -40], [146, 112, 70], [82, 108, -20], [112, 98, 10], [136, 92, -60], [94, 86, 50], [164, 110, 15], [60, 116, -35]];
    const vien = cho.map(([x, y, a], i) => vienNang(x, y, a, BAC[mau[i]].mau, i)).join('');
    const rivet = (x, y) => `<circle cx="${x}" cy="${y}" r="2.2" fill="url(#nbKimG)" stroke="#2a1608" stroke-width=".8"/>`;
    return `<svg class="nb-may" viewBox="0 0 240 320" role="img" aria-label="Máy Ngẫu Biến: quả cầu kính đầy viên nang, có tay quay bằng đồng">
<defs>
  <radialGradient id="nbKinhG" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="#e8f6ff" stop-opacity=".34"/><stop offset=".6" stop-color="#9cc8d8" stop-opacity=".14"/><stop offset="1" stop-color="#1c3a44" stop-opacity=".45"/></radialGradient>
  <linearGradient id="nbGoG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3a1f0d"/><stop offset=".45" stop-color="#6d4022"/><stop offset="1" stop-color="#2e180a"/></linearGradient>
  <radialGradient id="nbMiengG" cx=".5" cy=".35" r=".7"><stop offset="0" stop-color="#3a2414"/><stop offset="1" stop-color="#0a0503"/></radialGradient>
  <clipPath id="nbCau"><circle cx="120" cy="104" r="74"/></clipPath>
</defs>
<ellipse cx="120" cy="312" rx="96" ry="7" fill="#000" opacity=".45"/>
<path d="M28 300h184v10H28Z" fill="#2c170b" stroke="#120a05" stroke-width="2"/>
<path d="M40 300L58 252H182L200 300Z" fill="url(#nbKimG)" stroke="#2a1608" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M50 290H190M54 280H186" stroke="#7d5a22" stroke-width="1.2" opacity=".8"/>
<g fill="none" stroke="#7d5a22" stroke-width="1.3" opacity=".9"><circle cx="78" cy="276" r="6"/><path d="M72 276h12M78 270v12"/><path d="M114 270l6 11h-12Z"/><circle cx="162" cy="276" r="6"/><path d="M158 272l8 8M166 272l-8 8"/></g>
<rect x="58" y="176" width="124" height="80" rx="10" fill="url(#nbGoG)" stroke="#120a05" stroke-width="2.4"/>
<rect x="63" y="181" width="114" height="70" rx="7" fill="none" stroke="#e0b868" stroke-opacity=".38" stroke-width="1.2"/>
${rivet(66, 186)}${rivet(174, 186)}${rivet(66, 246)}${rivet(174, 246)}
<rect x="80" y="188" width="80" height="18" rx="3" fill="#f1e4c4" stroke="#2a1608" stroke-width="1.6"/>
<text x="120" y="201" text-anchor="middle" font-family="Cormorant Garamond, Georgia, serif" font-style="italic" font-weight="700" font-size="11.5" letter-spacing="1.4" fill="#3a2614">NGẪU BIẾN</text>
<g class="nb-banh" style="--q:1"><path d="${duongBanhRang(78, 226, 11, 8, 10)}" fill="url(#nbKimG)" stroke="#2a1608" stroke-width="1.2"/><circle cx="78" cy="226" r="3" fill="#2a1608"/></g>
<g class="nb-banh" style="--q:-1.5"><path d="${duongBanhRang(92, 242, 7, 5, 8)}" fill="url(#nbKimG)" stroke="#2a1608" stroke-width="1.1"/><circle cx="92" cy="242" r="2" fill="#2a1608"/></g>
<path d="M98 256V236a22 22 0 0 1 44 0V256Z" fill="url(#nbMiengG)" stroke="url(#nbKimG)" stroke-width="4"/>
<path d="M98 256V236a22 22 0 0 1 44 0V256" fill="none" stroke="#2a1608" stroke-width="1.4"/>
<circle cx="162" cy="226" r="11" fill="#f1e4c4" stroke="#2a1608" stroke-width="2"/>
<path d="M154 226a8 8 0 0 1 16 0" fill="none" stroke="#a8321e" stroke-width="1.4" stroke-dasharray="1.5 2"/>
<g class="nb-kim"><path d="M162 226L162 217" stroke="#2a1608" stroke-width="1.8" stroke-linecap="round"/></g><circle cx="162" cy="226" r="1.8" fill="#2a1608"/>
<path d="M88 256h64l-7 14H95Z" fill="url(#nbKimG)" stroke="#2a1608" stroke-width="2" stroke-linejoin="round"/>
<ellipse cx="120" cy="176" rx="60" ry="9" fill="url(#nbKimG)" stroke="#2a1608" stroke-width="2.2"/>
<circle cx="120" cy="104" r="76" fill="#0d1a1e" opacity=".55"/>
<g clip-path="url(#nbCau)"><g class="nb-vien">${vien}</g></g>
<circle cx="120" cy="104" r="76" fill="url(#nbKinhG)" stroke="#2a1608" stroke-width="2.6"/>
<path d="M66 70a62 62 0 0 1 40-34" stroke="#fff" stroke-opacity=".55" stroke-width="4" fill="none" stroke-linecap="round"/>
<path d="M60 92a62 62 0 0 1 2-10" stroke="#fff" stroke-opacity=".45" stroke-width="3" fill="none" stroke-linecap="round"/>
<ellipse cx="120" cy="104" rx="84" ry="16" transform="rotate(-14 120 104)" fill="none" stroke="url(#nbKimG)" stroke-width="3.2" stroke-dasharray="120 18 60 22"/>
<path d="M88 40q32-30 64 0" fill="url(#nbKimG)" stroke="#2a1608" stroke-width="2.2"/>
<path d="M104 30h32v8h-32Z" fill="url(#nbKimG)" stroke="#2a1608" stroke-width="1.6"/>
<path d="${sao4(120, 14, 10)}" fill="url(#nbKimG)" stroke="#2a1608" stroke-width="1.4"/>
<g class="nb-tay"><circle cx="190" cy="214" r="13" fill="url(#nbKimG)" stroke="#2a1608" stroke-width="2"/><circle cx="190" cy="214" r="4" fill="#2a1608"/>
<path d="M190 214L214 186" stroke="#2a1608" stroke-width="7" stroke-linecap="round"/><path d="M190 214L214 186" stroke="url(#nbKimG)" stroke-width="4.4" stroke-linecap="round"/>
<rect x="208" y="170" width="12" height="20" rx="5" fill="#5c3218" stroke="#2a1608" stroke-width="1.8"/></g>
</svg>`;
  }

  /* ---------- lớp Máy Ngẫu Biến ---------- */
  let lop = null, tab = 'quay', kqCho = null, dangQuay = false, hien = null, moTuHopMay = false;
  const BO = Object.fromEntries(BO_DONG_CO.map((b) => [b.id, b]));
  function taoLop() {
    if (!document.getElementById('nbDefs')) document.body.insertAdjacentHTML('beforeend', `<svg id="nbDefs" width="0" height="0" style="position:absolute;width:0;height:0" aria-hidden="true" focusable="false"><defs><linearGradient id="nbKimG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6e2a0"/><stop offset=".5" stop-color="#c79a45"/><stop offset="1" stop-color="#7d5a22"/></linearGradient></defs></svg>`);
    lop = document.createElement('div'); lop.className = 'nb-lop'; lop.id = 'nbLop'; lop.hidden = true;
    lop.setAttribute('role', 'dialog'); lop.setAttribute('aria-modal', 'true'); lop.setAttribute('aria-label', 'Máy Ngẫu Biến');
    lop.innerHTML = `<div class="nb-khung">
<header class="nb-dau"><div class="nb-bang"><b>Máy Ngẫu Biến</b><small>Bản thử · Chỉ có trong game · Không bán gì, không quảng cáo</small></div>
<div class="nb-tui" title="Bánh răng đồng: kiếm bằng chơi">${BANH_RANG()}<b id="nbSoDu">0</b><small>bánh răng</small></div>
<button class="nb-nut nb-nut-tl" id="nbTiLe" type="button" aria-haspopup="dialog">Tỉ lệ</button><button class="nb-nut nb-dong" id="nbDong" type="button">× Đóng</button></header>
<nav class="nb-tab" role="tablist" aria-label="Ngăn của máy"><button type="button" role="tab" id="nbTabQuay" data-tab="quay" aria-selected="true" aria-controls="nbNganQuay">Quay</button><button type="button" role="tab" id="nbTabDC" data-tab="dc" aria-selected="false" aria-controls="nbNganDC">Động cơ <span id="nbDemDC">0/10</span></button><span class="nb-ad" id="nbAd" hidden>Admin</span></nav>
<div class="nb-than">
<section class="nb-quay" id="nbNganQuay" role="tabpanel" aria-labelledby="nbTabQuay">
  <div class="nb-may-o" id="nbMay">${hinhMay()}<div class="nb-roi" aria-hidden="true"></div><div class="nb-chop" aria-hidden="true"></div></div>
  <div class="nb-dk">
    <p class="nb-loi-vao">Bỏ ${C.gia} bánh răng đồng, quay tay cầm: máy nhả một viên nang. Màu viên nang cho biết bậc.</p>
    <div class="nb-nut-quay"><button class="nb-q" id="nbQ1" type="button"><b>Quay 1</b><small>${C.gia} ${BANH_RANG('nho')}</small></button><button class="nb-q nb-q10" id="nbQ10" type="button"><b>Quay 10</b><small>${C.gia * 10} ${BANH_RANG('nho')}</small></button></div>
    <div class="nb-bao-dam" aria-live="polite">
      <div class="nb-bd"><span>Chắc chắn <b class="b-vang">Vàng</b> trở lên trong tối đa</span><b class="nb-con" id="nbConV"></b><div class="nb-thanh"><i id="nbThanhV"></i></div></div>
      <div class="nb-bd"><span>Chắc chắn <b class="b-huyen">Huyền bí</b> trở lên trong tối đa</span><b class="nb-con" id="nbConH"></b><div class="nb-thanh"><i id="nbThanhH"></i></div></div>
    </div>
    <div class="nb-gan" id="nbGan"></div>
    <details class="nb-kiem" id="nbKiem"><summary>Kiếm bánh răng ở đâu?</summary><div id="nbKiemDs"></div></details>
    <p class="nb-rao">Máy chỉ là lối tắt: nguyên liệu cần cho truyện vẫn mở được theo cách thường. Chất lạ chỉ dùng cho thuốc phụ. <button class="nb-lien" type="button" data-mo-tl>Xem bảng tỉ lệ</button></p>
  </div>
</section>
<section class="nb-dc" id="nbNganDC" role="tabpanel" aria-labelledby="nbTabDC" hidden></section>
</div>
<button class="nb-bo-qua" id="nbBoQua" type="button" hidden>Bỏ qua ›</button>
</div>`;
    document.body.appendChild(lop);
    $('nbDong').onclick = dong;
    $('nbTiLe').onclick = moTiLe;
    $('nbQ1').onclick = () => quay(1);
    $('nbQ10').onclick = () => quay(10);
    $('nbBoQua').onclick = boQua;
    lop.querySelectorAll('[role="tab"]').forEach((b) => (b.onclick = () => doiTab(b.dataset.tab)));
    lop.addEventListener('click', (e) => {
      if (e.target === lop) return dong();
      if (e.target.closest('[data-mo-tl]')) return moTiLe();
      const t = e.target.closest('[data-theo]'); if (t) return datTheo(t.dataset.theo);
      if (e.target.closest('[data-nhan]')) return dongHien();
      if (e.target.closest('[data-dong-tl]')) return dongTiLe();
      if (hien && e.target === hien) return dongHien();
      const tl = $('nbTL'); if (tl && e.target === tl) return dongTiLe();
    });
    lop.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      if (!e.target.closest('[role="tab"]')) return;
      doiTab(tab === 'quay' ? 'dc' : 'quay'); lop.querySelector('[aria-selected="true"]').focus();
    });
  }
  function mo(o = {}) {
    if (!lop) taoLop();
    moTuHopMay = !!o.tuHopMay || !!(document.querySelector('.hop-may-lop:not([hidden])'));
    if (moTuHopMay) dungHopMay(true);
    if (window.Kho && window.Kho.dangMo && window.Kho.dangMo()) window.Kho.dong(true);
    lop.hidden = false; document.body.classList.add('kho-mo');
    if (!st.gioiThieu) { st.gioiThieu = true; luu(); }
    doiTab(o.tab || tab); capNhat();
    setTimeout(() => { const b = $('nbQ1'); if (b && !lop.hidden) b.focus({ preventScroll: true }); }, 30);
  }
  function dong() {
    if (!lop || lop.hidden) return;
    if (dangQuay) boQua();
    dongHien(); dongTiLe();
    lop.hidden = true;
    const hm = document.querySelector('.hop-may-lop:not([hidden])');
    if (hm) { dungHopMay(false); const b = $('nNgauBien'); if (b) b.focus({ preventScroll: true }); }
    else document.body.classList.remove('kho-mo');
    capNhatChip();
  }
  // Esc: đóng lớp trên cùng của máy, không để Esc lọt xuống đóng luôn Hộp Máy
  window.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || !lop || lop.hidden) return;
    e.stopPropagation(); e.preventDefault();
    if (dangQuay) return boQua();
    if (hien) return dongHien();
    if ($('nbTL')) return dongTiLe();
    dong();
  }, true);

  function doiTab(t) {
    tab = t === 'dc' ? 'dc' : 'quay';
    if (!lop) return;
    $('nbTabQuay').setAttribute('aria-selected', String(tab === 'quay')); $('nbTabDC').setAttribute('aria-selected', String(tab === 'dc'));
    $('nbTabQuay').tabIndex = tab === 'quay' ? 0 : -1; $('nbTabDC').tabIndex = tab === 'dc' ? 0 : -1;
    $('nbNganQuay').hidden = tab !== 'quay'; $('nbNganDC').hidden = tab !== 'dc';
    if (tab === 'dc') veDongCo();
  }

  /* ---------- vẽ lại số ---------- */
  function capNhat() {
    capNhatChip();
    if (!lop) return;
    const du = soDu();
    $('nbSoDu').textContent = du;
    $('nbAd').hidden = !admin();
    [['nbQ1', 1], ['nbQ10', 10]].forEach(([id, n]) => { const b = $(id); const du2 = du >= C.gia * n; b.setAttribute('aria-disabled', String(!du2 || dangQuay)); b.classList.toggle('thieu', !du2); });
    if (dangQuay) return; // bộ đếm bảo đảm, "Vừa quay" và số động cơ chỉ đổi khi viên nang đã mở, khỏi lộ kết quả sớm
    const so = Object.keys(st.dc).length; $('nbDemDC').textContent = `${so}/${DONG_CO.length}`;
    const conV = C.baoDamVang - st.demV, conH = C.baoDamHuyen - st.demH;
    $('nbConV').textContent = conV + ' lượt'; $('nbConH').textContent = conH + ' lượt';
    $('nbThanhV').style.width = (st.demV / (C.baoDamVang - 1) * 100) + '%';
    $('nbThanhH').style.width = (st.demH / (C.baoDamHuyen - 1) * 100) + '%';
    $('nbConV').classList.toggle('chac', conV === 1); $('nbConH').classList.toggle('chac', conH === 1);
    veGanDay(); veKiem();
    if (tab === 'dc' && !$('nbNganDC').hidden) veDongCo();
  }
  function veKiem() {
    const t = tien(), dong2 = C.thuong.map((x) => `<li><span>${esc(x.ten)}</span><b>+${x.so}</b><small>bạn có ${t[x.k] || 0} → ${x.so * (t[x.k] || 0)}</small></li>`).join('');
    $('nbKiemDs').innerHTML = `<ul class="nb-ds-kiem"><li><span>Có sẵn khi bắt đầu</span><b>+${C.khoiDau}</b></li>${dong2}${st.them ? `<li><span>Hoàn lại và quà khác</span><b>+${st.them}</b></li>` : ''}<li class="nb-ds-tieu"><span>Đã quay ${st.tong} lượt</span><b>−${st.tieu}</b></li><li class="nb-ds-con"><span>Còn</span><b>${soDu()}</b></li></ul><p class="nb-phu">Chỉ kiếm bằng chơi. Không mua, không xem quảng cáo, không có hạn giờ.</p>`;
  }
  function veGanDay() {
    const ds = st.lich.slice(0, 10);
    $('nbGan').innerHTML = ds.length ? `<small>Vừa quay:</small><div class="nb-gan-ds">${ds.map((x) => `<i class="nb-cham b-${BAC[x.b].id}" title="${BAC[x.b].ten}${x.id ? ': ' + esc(tenMon(x)) : ''}"></i>`).join('')}</div>` : '<small>Chưa quay lượt nào. Bạn đang có đủ cho vài lượt đầu.</small>';
  }
  const tenMon = (x) => (x.k === 'manh' || x.k === 'dc' ? (L.DC[x.id] ? L.DC[x.id].ten : '') : (L.NL[x.id] ? L.NL[x.id].ten : ''));

  /* ---------- chip bánh răng trên rương Hộp Máy ---------- */
  function capNhatChip() {
    const r = $('nHopMay'); if (!r) return;
    let c = r.querySelector('.nb-chip');
    if (!c) { c = document.createElement('b'); c.className = 'nb-chip'; r.appendChild(c); }
    const du = soDu();
    c.innerHTML = `${BANH_RANG()}${du}`; c.title = `${du} bánh răng đồng cho Máy Ngẫu Biến`;
    r.setAttribute('aria-label', `Mở Hộp Máy (có Máy Ngẫu Biến, ${du} bánh răng đồng)`);
    const b = $('nNgauBien'); if (b) { const s = b.querySelector('.nb-mo-so'); if (s) s.textContent = du; }
  }

  /* ---------- quay ---------- */
  function quay(n) {
    if (dangQuay || hien) return;
    const t = tien();
    if (L.soDu(st, t) < C.gia * n) {
      am('sai');
      if (P && P.toast) P.toast(`Cần ${C.gia * n} bánh răng, bạn đang có ${L.soDu(st, t)}. Khám phá phản ứng, chế món mới hoặc làm nhiệm vụ để có thêm.`, 4500);
      return;
    }
    const kq = L.quay(st, n, t, Math.random, ctx);
    if (!kq) return;
    luu(); kqCho = kq; dangQuay = true; capNhat();
    chayHoatAnh(kq);
  }
  let phien = 0, hen = [];
  const sau = (ms, f) => { const p = phien; hen.push(setTimeout(() => { if (p === phien) f(); }, ms)); };
  function chayHoatAnh(kq) {
    const may = $('nbMay'), tot = Math.max(...kq.map((r) => r.b)), b = BAC[tot];
    may.style.setProperty('--vc', b.mau); may.style.setProperty('--vs', b.sang);
    may.classList.remove('quay', 'quay10', 'roi', 'lac', 'cao', 'no');
    if (giam.matches) { hienKetQua(kq); return; }
    void may.offsetWidth;
    may.classList.add('quay'); if (kq.length > 1) may.classList.add('quay10');
    $('nbBoQua').hidden = false;
    const tq = kq.length > 1 ? 1300 : 900;
    for (let i = 0; i * 230 < tq; i++) sau(i * 230, () => am('cong'));
    sau(tq, () => { may.classList.add('roi'); am('tom'); });
    sau(tq + 450, () => { may.classList.add('lac'); if (tot >= L.I.vang) { may.classList.add('cao'); am('leng', tot >= L.I.huyen ? 12 : 6); } });
    const tn = tq + 450 + (tot >= L.I.vang ? 800 : 420);
    sau(tn, () => { may.classList.add('no'); am('bop'); });
    sau(tn + 320, () => hienKetQua(kq));
  }
  function boQua() {
    if (!dangQuay || !kqCho) return;
    phien++; hen.forEach(clearTimeout); hen = [];
    hienKetQua(kqCho);
  }
  function datLaiMay() {
    const may = $('nbMay'); if (may) may.classList.remove('quay', 'quay10', 'roi', 'lac', 'cao', 'no');
    const bq = $('nbBoQua'); if (bq) bq.hidden = true;
  }

  /* ---------- màn kết quả ---------- */
  const NOI = {
    vang: ['Ồ, ánh vàng! Máy hôm nay vui tính đấy.', 'Vàng hả? Cất kỹ, đừng đem đổi kẹo.'],
    la: ['Cái này... tôi chưa thấy bao giờ. Mà tôi đã thấy nhiều thứ lắm rồi đấy.', 'Chất lạ! Ngửi thử đi. À thôi, đừng.'],
    manh: ['Một mảnh bản vẽ. Nét mực này... giống chữ tôi hồi trẻ. Lạ thật.', 'Ai đó đã xé bản vẽ này ra nhiều mảnh. Ghép lại xem nó là gì.'],
    rap: ['Ráp xong rồi! Nó vừa kêu ù một tiếng, như vừa tỉnh ngủ.', 'Đủ mảnh rồi! Đây là một bộ phận của con tàu Sphaera, tôi chắc chắn thế.'],
    dc: ['Động cơ thật kìa! Cất kỹ vào, có ngày ta cần nó để bay.', 'Tôi tìm bộ phận này ba mươi năm nay. Em quay một cái là ra. Chẳng công bằng chút nào.'],
    sao: ['Nó đang thức tỉnh. Nghe kìa, tiếng máy êm hơn hẳn.', 'Thêm một sao. Con tàu sẽ bay xa hơn, tôi đoán vậy.']
  };
  function moTa(r) {
    const b = BAC[r.b], o = { b, baoDam: r.baoDam };
    if (r.kieu === 'nl' || r.kieu === 'la') {
      const n = L.NL[r.id], la = r.kieu === 'la';
      o.icon = iconNL(n); o.ten = n.ten;
      o.nhan = `${badge(n.hiem || 1)} ${n.that ? '<span class="nhan-ct">CÓ THẬT</span>' : '<span class="nhan-kt">KHÔNG CÓ THẬT</span>'}`;
      if (r.kq === 'mo') {
        o.moc = la ? 'Chất lạ mới' : 'Mở khóa sớm';
        o.chu = la ? 'Có ngay trong Xưởng bào chế, nhóm "Chất lạ".' : 'Có ngay trong Xưởng bào chế.';
        const k = CONG_THUC.filter((c) => c.can.includes(n.id)).length;
        o.phu = la ? `${n.ta || ''} Dùng được cho ${k} thuốc phụ (Phụ lục Sách Thuốc).` : (window.CheTao && window.CheTao.cachMo ? `Đường thường vẫn còn: ${window.CheTao.cachMo(n)}` : '');
        o.ngan = la ? 'Chất lạ mới' : 'Mở sớm';
        if (la) o.noi = chon(NOI.la); else if (r.b >= L.I.vang) o.noi = chon(NOI.vang);
      } else {
        o.moc = 'Đã có'; o.chu = `Đã có sẵn trong Xưởng: đổi thành +${r.diem} Điểm lab.`; o.ngan = `+${r.diem} Điểm lab`;
      }
    } else if (r.kq === 'manh' && !r.rap) {
      const d = L.DC[r.id];
      o.icon = iconManh(r.id); o.ten = 'Mảnh bản vẽ: ' + d.ten; o.moc = 'Mảnh bản vẽ';
      o.chu = `Bản vẽ ${esc(d.ten)}: ${manhHTML(r.manh)} ${r.manh}/${C.manhCan}`; o.chuHTML = true;
      o.phu = `Đủ ${C.manhCan} mảnh là ráp thành động cơ (đã có thì thức tỉnh thêm 1 sao). Đổi bản vẽ muốn ráp ở ngăn Động cơ.`;
      o.ngan = `Mảnh ${r.manh}/${C.manhCan}`; o.noi = chon(NOI.manh);
    } else if (r.kq === 'hoan') {
      o.icon = iconHoan(); o.ten = `+${r.hoan} bánh răng`; o.moc = 'Hoàn bánh răng';
      o.chu = r.kieu === 'manh' ? 'Cả 10 động cơ đã đủ 3 sao, mảnh này đổi thành bánh răng.' : `${esc(L.DC[r.id].ten)} đã đủ ${C.saoToiDa} sao: đổi thành bánh răng.`;
      o.ngan = `+${r.hoan} bánh răng`;
    } else {
      const k = r.rap || r, d = L.DC[k.id], so = Object.keys(st.dc).length;
      o.icon = iconDC(k.id); o.ten = d.ten; o.dc = true;
      if (k.kq === 'dcMoi') {
        o.moc = r.rap ? 'Ráp xong động cơ!' : 'Động cơ mới!';
        o.chu = `Bộ phận ${so}/${DONG_CO.length} của con tàu Sphaera · ${BO[d.bo].ten}.`;
        o.phu = d.nang; o.ngan = r.rap ? 'Ráp xong!' : 'Động cơ mới!'; o.noi = chon(r.rap ? NOI.rap : NOI.dc);
      } else if (k.kq === 'sao') {
        o.moc = `Thức tỉnh ${'★'.repeat(k.sao)}`; o.chu = `${saoHTML(k.sao)} ${esc(d.ten)} thức tỉnh lên ${k.sao}/${C.saoToiDa} sao.`; o.chuHTML = true;
        o.phu = d.nang; o.ngan = `Thức tỉnh ${'★'.repeat(k.sao)}`; o.noi = chon(NOI.sao);
      } else { o.moc = 'Hoàn bánh răng'; o.chu = `${esc(d.ten)} đã đủ ${C.saoToiDa} sao: +${k.hoan} bánh răng.`; o.chuHTML = true; o.ngan = `+${k.hoan} bánh răng`; }
    }
    return o;
  }
  function theHTML(r, lon, i, dinh) {
    const o = moTa(r);
    const chu = o.chuHTML ? o.chu : esc(o.chu || '');
    return `<article class="nb-kq ${lon ? 'lon' : 'nho'} b-${o.b.id}${dinh ? ' dinh' : ''}${o.dc ? ' la-dc' : ''}" style="--b:${o.b.mau};--bs:${o.b.sang};--bt:${o.b.toi};--i:${i}" ${lon ? '' : `title="${esc(o.ten)}: ${esc((o.chu || '').replace(/<[^>]+>/g, ''))}"`}>
<small class="nb-moc">${lon ? `${o.b.ten} · ${esc(o.moc)}` : o.b.ten}</small>${o.baoDam ? '<small class="nb-bao">Bảo đảm</small>' : ''}
<div class="nb-icon">${o.icon}</div><b class="nb-ten">${esc(o.ten)}</b>
${lon ? `${o.nhan ? `<p class="nb-nhan">${o.nhan}</p>` : ''}<p class="nb-chu">${chu}</p>${o.phu ? `<p class="nb-phu">${esc(o.phu)}</p>` : ''}${o.noi ? `<blockquote class="nb-noi">${esc(o.noi)}<small>Mr. Vinh Messi</small></blockquote>` : ''}` : `<small class="nb-ngan">${esc(o.ngan || '')}</small>`}
</article>`;
  }
  function hienKetQua(kq) {
    datLaiMay();
    const tot = Math.max(...kq.map((r) => r.b)), b = BAC[tot], mot = kq.length === 1;
    hien = document.createElement('div'); hien.className = 'nb-hien b-' + b.id; hien.setAttribute('role', 'dialog'); hien.setAttribute('aria-label', 'Kết quả quay');
    hien.style.setProperty('--vc', b.mau); hien.style.setProperty('--vs', b.sang);
    const iDinh = kq.findIndex((r) => r.b === tot);
    const dacBiet = kq.map((r, i) => (!mot && (r.kieu === 'dc' || r.rap) ? theHTML(r, true, i, true) : '')).join('');
    hien.innerHTML = `<div class="nb-hien-tia" aria-hidden="true"></div>
<p class="nb-hien-tieu">${mot ? (kq[0].baoDam ? 'Bảo đảm đã tới!' : 'Viên nang ' + b.ten) : `Quay 10 · tốt nhất: ${b.ten}`}</p>
${dacBiet ? `<div class="nb-hien-dac">${dacBiet}</div>` : ''}
<div class="nb-hien-ds ${mot ? 'n1' : 'n10'}">${kq.map((r, i) => theHTML(r, mot, i, !mot && i === iDinh && tot >= L.I.vang)).join('')}</div>
<div class="nb-hien-nut"><button class="nb-q nhan" type="button" data-nhan>Nhận ✓</button></div>`;
    lop.querySelector('.nb-khung').appendChild(hien);
    if (tot >= L.I.dc || kq.some((r) => r.rap)) am('khamPha'); else if (tot >= L.I.huyen) am('dinh'); else if (tot >= L.I.vang) am('ting'); else am('dung');
    const nut = hien.querySelector('[data-nhan]'); if (nut) nut.focus({ preventScroll: true });
    dangQuay = false; kqCho = null; capNhat();
    // Phong là const toàn cục (không nằm trên window): gọi thẳng. Sách Thuốc tự đọc CheTao.coNL mỗi lần mở.
    try { if (typeof Phong !== 'undefined' && Phong.veNguyenLieu) Phong.veNguyenLieu(); } catch (e) { /* bỏ qua */ }
  }
  function dongHien() {
    if (!hien) return;
    hien.remove(); hien = null; capNhat();
    const b = $('nbQ1'); if (b && lop && !lop.hidden) b.focus({ preventScroll: true });
  }

  /* ---------- bảng tỉ lệ ---------- */
  let daiHan = null;
  function moTiLe() {
    if (!lop || $('nbTL')) return;
    if (!daiHan) daiHan = L.tiLeDaiHan();
    const tong = BAC.reduce((a, b) => a + b.tl, 0), tongDH = daiHan.reduce((a, b) => a + b, 0);
    const be = L.BE;
    const co = [
      `${be.dong.length} nguyên liệu thường (mỗi món ${phanTram(BAC[0].tl / 100 / be.dong.length)}). Chưa có thì mở sớm; đã có: +${C.doiDiem.dong} Điểm lab.`,
      `${be.bac.length} nguyên liệu khá hiếm, hiếm (mỗi món ${phanTram(BAC[1].tl / 100 / be.bac.length)}). Chưa có thì mở sớm; đã có: +${C.doiDiem.bac} Điểm lab.`,
      `Nửa là ${be.la.length} chất lạ (mỗi món ${phanTram(BAC[2].tl / 100 * C.tlChatLa / be.la.length, 3)}), nửa là ${be.vang.length} nguyên liệu rất hiếm (mỗi món ${phanTram(BAC[2].tl / 100 * (1 - C.tlChatLa) / be.vang.length, 3)}). Đã có: +${C.doiDiem.vang} Điểm lab.`,
      `1 mảnh bản vẽ cho động cơ đang theo trên Bàn vẽ (ngăn Động cơ). ${C.manhCan} mảnh ráp 1 động cơ.`,
      `1 trong ${DONG_CO.length} động cơ (mỗi máy ${phanTram(BAC[4].tl / 100 / DONG_CO.length, 3)}). Trùng thì thức tỉnh thêm 1 sao, tối đa ${C.saoToiDa}; đã đủ sao thì hoàn ${C.hoan.dc} bánh răng.`
    ];
    const hang = BAC.map((b, i) => `<tr class="b-${b.id}"><th scope="row"><i class="nb-cham b-${b.id}"></i>${b.ten}</th><td>${phanTram(b.tl / 100)}</td><td>${phanTram(daiHan[i])}</td><td>${co[i]}</td></tr>`).join('');
    const dem = BAC.map((b, i) => `${b.ten} ${st.dem[i] || 0}`).join(' · ');
    const el = document.createElement('div'); el.className = 'nb-tl'; el.id = 'nbTL'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Bảng tỉ lệ Máy Ngẫu Biến');
    el.innerHTML = `<div class="nb-tl-giay"><h2>Bảng tỉ lệ <small>công khai, bản thử</small></h2>
<table class="nb-bang-tl"><thead><tr><th scope="col">Bậc</th><th scope="col">Mỗi lượt</th><th scope="col">Tính cả bảo đảm</th><th scope="col">Có gì bên trong</th></tr></thead><tbody>${hang}</tbody>
<tfoot><tr><th scope="row">Tổng</th><td>${phanTram(tong / 100)}</td><td>${phanTram(tongDH)}</td><td></td></tr></tfoot></table>
<p class="nb-phu">"Tính cả bảo đảm" là tỉ lệ trung bình khi quay rất nhiều lượt, đã cộng các lượt được bảo đảm. Máy tính đúng bằng công thức (xích Markov trên bộ đếm), không đoán.</p>
<ul class="nb-luat">
<li><b>Bảo đảm Vàng:</b> lượt thứ ${C.baoDamVang} liên tiếp chưa ra Vàng trở lên thì chắc chắn ra Vàng trở lên.</li>
<li><b>Bảo đảm Huyền bí:</b> lượt thứ ${C.baoDamHuyen} liên tiếp chưa ra Huyền bí trở lên thì chắc chắn ra Huyền bí trở lên.</li>
<li>Lượt được bảo đảm vẫn chia theo đúng tỉ lệ giữa các bậc từ mức bảo đảm trở lên. Bộ đếm hiện ngay dưới nút quay.</li>
<li><b>Quay 10</b> = đúng 10 lượt lẻ: cùng giá ${C.gia} bánh răng mỗi lượt, bảo đảm tính như nhau.</li>
<li>Bánh răng chỉ kiếm bằng chơi. Không bán lượt bằng tiền thật, không quảng cáo, không hạn giờ.</li>
<li>Nguyên liệu cần cho truyện luôn có đường mở thường; máy chỉ là lối tắt. Chất lạ chỉ dùng cho thuốc phụ.</li>
</ul>
<p class="nb-phu">Bạn đã quay <b>${st.tong}</b> lượt: ${dem}.</p>
<p class="nb-tl-nut"><button class="nb-q nhan" type="button" data-dong-tl>Đóng</button></p></div>`;
    lop.querySelector('.nb-khung').appendChild(el);
    el.querySelector('[data-dong-tl]').focus({ preventScroll: true });
  }
  function dongTiLe() { const el = $('nbTL'); if (el) { el.remove(); const b = $('nbTiLe'); if (b && lop && !lop.hidden) b.focus({ preventScroll: true }); } }

  /* ---------- ngăn Động cơ ---------- */
  function datTheo(id) {
    if (!L.DC[id]) return;
    st.theo = (st.dc[id] ?? -1) >= C.saoToiDa ? null : id; luu(); am('cong'); veDongCo();
  }
  function veDongCo() {
    const el = $('nbNganDC'); if (!el) return;
    const dich = L.dichManh(st), so = Object.keys(st.dc).length;
    const theDC = (d) => {
      const co = d.id in st.dc, sao = st.dc[d.id] || 0, m = st.manh[d.id] || 0, laDich = d.id === dich, max = co && sao >= C.saoToiDa;
      return `<article class="nb-the ${co ? 'co' : 'chua'}${laDich ? ' dich' : ''}" style="--dm:${d.mau}">
${laDich ? '<small class="nb-dang-theo">Đang theo</small>' : ''}
<div class="nb-the-hinh">${hinhDC(d.id, co ? 'dong' : 've')}</div>
<b class="nb-the-ten">${esc(d.ten)}</b>
${co ? saoHTML(sao) : '<small class="nb-ban-ve">Bản vẽ mờ</small>'}
<div class="nb-the-manh">${manhHTML(m)}<small>${m}/${C.manhCan} mảnh${co && !max ? ' tới sao tiếp' : ''}</small></div>
<p class="nb-the-ta">${esc(d.ta)}</p><p class="nb-the-nang"><b>Năng lực:</b> ${esc(d.nang)}</p>
${max ? '<small class="nb-the-max">Đã đủ 3 sao</small>' : laDich ? '' : `<button class="nb-nut nho" type="button" data-theo="${d.id}">Theo bản vẽ này</button>`}
</article>`;
    };
    const dd = L.DC[dich];
    el.innerHTML = `<div class="nb-ban-ve-dau">${dd ? `<div class="nb-bvd-hinh">${hinhDC(dich, 've')}</div><div><b>Bàn vẽ đang theo: ${esc(dd.ten)}</b><small>${st.manh[dich] || 0}/${C.manhCan} mảnh. Mảnh bản vẽ (bậc Huyền bí) rơi ra sẽ vào bản vẽ này. ${st.theo ? 'Bạn tự chọn.' : 'Máy tự chọn: động cơ chưa có, theo thứ tự.'}</small></div>` : '<div><b>Cả 10 động cơ đã đủ 3 sao.</b><small>Mảnh rơi ra sẽ đổi thành bánh răng.</small></div>'}</div>
<p class="nb-tau">Con tàu Sphaera: <b>${so}/${DONG_CO.length}</b> bộ phận. Ráp tàu và bay ở phần sau của game.</p>
${BO_DONG_CO.map((b) => { const ds = DONG_CO.filter((d) => d.bo === b.id); return `<section class="nb-bo"><h3>${esc(b.ten)} <small>${esc(b.ta)} · ${ds.filter((d) => d.id in st.dc).length}/${ds.length}</small></h3><div class="nb-luoi">${ds.map(theDC).join('')}</div></section>`; }).join('')}`;
  }

  /* ---------- nối với rương Hộp Máy ---------- */
  function ganHopMay(hm) {
    if (!hm || hm.querySelector('.nb-mo-may')) return;
    const b = document.createElement('button'); b.type = 'button'; b.className = 'nb-mo-may'; b.id = 'nNgauBien';
    b.innerHTML = `${BANH_RANG()}<span>Máy Ngẫu Biến</span><b class="nb-mo-so">${soDu()}</b>`;
    b.title = 'Máy Ngẫu Biến: quay bằng bánh răng đồng kiếm khi chơi';
    b.onclick = () => mo({ tuHopMay: true });
    hm.appendChild(b);
  }
  new MutationObserver((ds) => ds.forEach((d) => d.addedNodes.forEach((n) => { if (n.nodeType === 1 && n.classList.contains('hop-may-lop')) ganHopMay(n); }))).observe(document.body, { childList: true });
  ganHopMay(document.querySelector('.hop-may-lop'));
  // Lúc máy mở đè lên Hộp Máy: dừng vòng vẽ 3D của Hộp Máy cho đỡ nặng máy, đóng máy thì chạy lại.
  let dungLuc = 0;
  function dungHopMay(dung) {
    const f = document.querySelector('.hop-may-lop .hm-khung'); if (!f) return;
    try {
      const w = f.contentWindow; if (!w || typeof w.frame !== 'function') return;
      if (dung) { if (!w.HOLD) { w.HOLD = true; w.__nbDung = true; dungLuc = Date.now(); } }
      else if (w.__nbDung) {
        w.__nbDung = false;
        const chay = () => { if (w.HOLD) { w.HOLD = false; w.requestAnimationFrame(w.frame); } };
        const doi = 160 - (Date.now() - dungLuc); if (doi > 0) setTimeout(chay, doi); else chay();
      }
    } catch (e) { /* khung khác nguồn: để yên */ }
  }

  /* ---------- theo dõi tiến độ để cập nhật bánh răng ---------- */
  function sauSuKien() {
    const thu = L.thuNhap(tien());
    if (!st.daBao) { st.daBao = thu; luu(); }
    else if (thu > st.daBao) {
      const dauTien = !st.gioiThieu;
      st.daBao = thu; if (dauTien) st.gioiThieu = true; luu();
      if (dauTien && P && P.toast) P.toast('Bạn vừa nhận bánh răng đồng! Đem quay ở Máy Ngẫu Biến trong rương Hộp Máy (phòng thầy).', 6000);
    }
    capNhatChip(); if (lop && !lop.hidden) capNhat();
  }
  let henSu = null;
  if (window.CheTao && typeof window.CheTao.su === 'function') {
    const goc = window.CheTao.su;
    window.CheTao.su = function (...a) {
      const r = goc.apply(this, a);
      try { sauSuKien(); clearTimeout(henSu); henSu = setTimeout(sauSuKien, 700); } catch (e) { /* không làm hỏng sự kiện gốc */ }
      return r;
    };
  }
  sauSuKien();

  /* ---------- admin ---------- */
  const adminApi = {
    banhRang(n = 100) { st.them += Math.max(0, Math.floor(+n) || 0); luu(); capNhat(); return soDu(); },
    moHetDongCo() { let k = 0; DONG_CO.forEach((d) => { if (!(d.id in st.dc)) { st.dc[d.id] = 0; k++; } }); if (k) st.theo = null; luu(); capNhat(); return k; }
  };

  return { mo, dong, dangMo: () => !!lop && !lop.hidden, soDu, get st() { return st; }, admin: adminApi, hinhDC };
})();
