/* PHÒNG HÓA BÙM! — TỦ NGẪU BIẾN (gói 4, nạp sau ghep-nhanh.js và thu-ngau-bien.js; lõi ở ngau-bien-loi.js, dữ liệu ở du-lieu-8.js)
   window.NgauBien = { mo, dong, dangMo, soDu, st, admin: { banhRang(n), moHetDongCo() } }
   - Tủ riêng trong phòng thầy (nút #nTuNB, có chip đếm bánh răng). Động cơ nhận ở đây được cất vào Hộp Máy (js/kho.js).
   - Bánh răng đồng tính từ tiến độ thật (CheTao, __phb, BanDo), không sửa luật các phòng.
   - Lưu ở khóa MỚI phb:ngau-bien. Không đổi khóa phb:* cũ.
   - Màn mở thư niêm sáp (chỉ khi ra máy) ở thu-ngau-bien.js, có nút Bỏ qua; giảm chuyển động thì hiện kết quả ngay.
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
      manh: window.BanDo ? window.BanDo.soManh() : 0,
      chuong: window.Truyen ? window.Truyen.soChuong() : 0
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
  // Hình 10 động cơ: ảnh chụp từ chính mô hình 3D trong Hộp Máy. 've' = bản vẽ xanh (chưa có).
  const anhDC = (id) => `hinh/dc/${id}.webp`;
  const hinhDC = (id, kieu) => `<img class="nb-anh${kieu === 've' ? ' nb-xanh' : ''}" src="${anhDC(id)}" alt="" loading="lazy" draggable="false">`;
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
    : `<span class="nb-nl">${nlHinh(n)}</span>`);
  const iconManh = (id) => `<span class="nb-manh-hinh">${hinhDC(id, 've')}</span>`;
  const iconDC = (id) => `<span class="nb-dc-hinh">${hinhDC(id)}</span>`;
  const iconHoan = () => `<span class="nb-hoan-hinh">${BANH_RANG()}</span>`;
  const saoHTML = (n) => `<span class="nb-sao" aria-label="${n}/${C.saoToiDa} sao">${'★'.repeat(n)}${'☆'.repeat(C.saoToiDa - n)}</span>`;
  const manhHTML = (n) => `<span class="nb-pip" aria-label="${n}/${C.manhCan} mảnh">${Array.from({ length: C.manhCan }, (_, i) => `<i class="${i < n ? 'co' : ''}"></i>`).join('')}</span>`;
  const badge = (h) => `<span class="hiem h${h}">${DO_HIEM[h].ten}</span>`;

  // Tủ Ngẫu Biến (viewBox 300 × 440): hoa kính trên vòm, hai cánh cửa khảm sao trăng, hàng ngăn kéo thư. Dùng cả ở phòng thầy (nho).
  function hinhTu(nho) {
    const canh = (x, ben) => `<g class="nb-canh ${ben}"><rect x="${x}" y="178" width="88" height="122" rx="3" fill="url(#nbGoG)" stroke="#1a0906" stroke-width="2.5"/><rect x="${x + 9}" y="188" width="70" height="102" rx="2" fill="#14234a" stroke="url(#nbKimG)" stroke-width="3"/>
<path d="M${x + 44} 192V286M${x + 13} 239H${x + 75}" stroke="#c79a45" stroke-width=".8" opacity=".5"/><circle cx="${x + 44}" cy="239" r="27" fill="none" stroke="#c79a45" stroke-width="1.2" stroke-dasharray="2 4"/>
${ben === 'trai' ? `<path d="M${x + 52} 219a21 21 0 1 0 8 33a17 17 0 1 1-8-33Z" fill="url(#nbKimG)"/>` : `<path d="${sao4(x + 44, 239, 25)}" fill="url(#nbKimG)"/><circle cx="${x + 44}" cy="239" r="6" fill="#a8321e"/>`}
${[[20, 202], [68, 202], [20, 276], [68, 276]].map(([a, b]) => `<path d="${sao4(x + a, b, 5)}" fill="#e7c77a"/>`).join('')}<circle cx="${ben === 'trai' ? x + 82 : x + 6}" cy="239" r="4.5" fill="url(#nbKimG)" stroke="#1a0906"/></g>`;
    const ngan = Array.from({ length: 8 }, (_, i) => { const x = 58 + (i % 4) * 47, y = 328 + (i > 3 ? 36 : 0); return `<g class="nb-ngan" style="--i:${i}">${[1, 3, 6].includes(i) ? `<path d="M${x + 9} ${y + 5}l3-10h20l3 10Z" fill="#f6ead0" stroke="#a98440" stroke-width=".8"/>` : ''}<rect x="${x}" y="${y}" width="43" height="31" rx="2" fill="url(#nbGoG)" stroke="#1a0906" stroke-width="1.8"/><rect x="${x + 10}" y="${y + 6}" width="23" height="8" rx="1" fill="#f1e2bb" stroke="#a98440"/><circle cx="${x + 21.5}" cy="${y + 22}" r="3.4" fill="url(#nbKimG)" stroke="#1a0906" stroke-width=".8"/></g>`; }).join('');
    return `<svg class="nb-tu" viewBox="0 0 300 440" ${nho ? 'aria-hidden="true"' : 'role="img" aria-label="Tủ gỗ cổ có cửa kính màu, bên trong đầy thư niêm sáp"'}>
<ellipse cx="150" cy="430" rx="128" ry="8" fill="#000" opacity=".45"/>
<path d="M50 404h26l-5 24H56ZM224 404h26l-6 24h-15Z" fill="url(#nbKimG)" stroke="#1a0906" stroke-width="2"/>
<path d="M44 172V128C44 66 90 26 150 26S256 66 256 128V172Z" fill="url(#nbGoG)" stroke="#1a0906" stroke-width="3"/>
<path d="M54 170V129C54 73 96 36 150 36S246 73 246 129V170" fill="none" stroke="url(#nbKimG)" stroke-width="3.5"/>
<rect x="44" y="166" width="212" height="240" fill="url(#nbGoG)" stroke="#1a0906" stroke-width="3"/>
<circle cx="150" cy="106" r="62" fill="#0b0a16" stroke="url(#nbKimG)" stroke-width="6"/>
<g class="nb-kinh"><svg x="93" y="49" width="114" height="114">${window.ThuNB.hoaKinh('#e2a23a', nho ? 8 : 12, nho ? 2 : 3).replace('viewBox="0 0 1000 1000"', nho ? 'viewBox="190 190 620 620"' : 'viewBox="90 90 820 820"')}</svg></g>
<path d="${sao4(150, 18, 17)}" fill="url(#nbKimG)" stroke="#1a0906" stroke-width="1.6"/><circle cx="54" cy="112" r="8" fill="url(#nbKimG)" stroke="#1a0906" stroke-width="1.6"/><circle cx="246" cy="112" r="8" fill="url(#nbKimG)" stroke="#1a0906" stroke-width="1.6"/>
<path d="M34 164H266L258 177H42Z" fill="url(#nbKimG)" stroke="#1a0906" stroke-width="2"/>
<rect x="60" y="178" width="180" height="122" fill="url(#nbSangG)"/>
<g class="nb-trong">${[[84, 262, -9], [122, 270, 5], [166, 266, -4], [204, 262, 8], [104, 240, 6], [150, 246, -3], [190, 238, 5]].map(([x, y, a]) => `<g transform="translate(${x} ${y}) rotate(${a})"><rect x="-21" y="-14" width="42" height="28" rx="1.5" fill="#f6ead0" stroke="#a98440"/><path d="M-21-14L0 3L21-14" fill="none" stroke="#a98440"/><circle cy="2" r="4.5" fill="#a8321e"/></g>`).join('')}</g>
${canh(61, 'trai')}${canh(151, 'phai')}
<rect x="72" y="303" width="156" height="20" rx="3" fill="#f1e2bb" stroke="#1a0906" stroke-width="1.6"/><text x="150" y="318" text-anchor="middle" font-family="Cormorant Garamond, serif" font-style="italic" font-weight="600" font-size="16" fill="#3a2010">Tủ Ngẫu Biến</text>
${ngan}
<path d="M36 402H264V412H36Z" fill="url(#nbKimG)" stroke="#1a0906" stroke-width="2"/></svg>`;
  }

  /* ---------- lớp Tủ Ngẫu Biến ---------- */
  let lop = null, tab = 'quay', kqCho = null, dangQuay = false, hien = null;
  const BO = Object.fromEntries(BO_DONG_CO.map((b) => [b.id, b]));
  function taoLop() {
    lop = document.createElement('div'); lop.className = 'nb-lop'; lop.id = 'nbLop'; lop.hidden = true;
    lop.setAttribute('role', 'dialog'); lop.setAttribute('aria-modal', 'true'); lop.setAttribute('aria-label', 'Tủ Ngẫu Biến');
    lop.innerHTML = `<div class="nb-khung">
<header class="nb-dau"><div class="nb-bang"><b>Tủ Ngẫu Biến</b><small>Bản thử · Chỉ có trong game · Không bán gì, không quảng cáo</small></div>
<div class="nb-tui" title="Bánh răng đồng: kiếm bằng chơi">${BANH_RANG()}<b id="nbSoDu">0</b><small>bánh răng</small></div>
<button class="nb-nut nb-nut-tl" id="nbTiLe" type="button" aria-haspopup="dialog">Tỉ lệ</button><button class="nb-nut nb-dong" id="nbDong" type="button">× Đóng</button></header>
<nav class="nb-tab" role="tablist" aria-label="Ngăn của tủ"><button type="button" role="tab" id="nbTabQuay" data-tab="quay" aria-selected="true" aria-controls="nbNganQuay">Mở thư</button><button type="button" role="tab" id="nbTabDC" data-tab="dc" aria-selected="false" aria-controls="nbNganDC">Bản vẽ <span id="nbDemDC">0/10</span></button><span class="nb-ad" id="nbAd" hidden>Admin</span></nav>
<div class="nb-than">
<section class="nb-quay" id="nbNganQuay" role="tabpanel" aria-labelledby="nbTabQuay">
  <div class="nb-may-o" id="nbMay">${hinhTu()}${[0, 1, 2, 3].map((i) => `<i class="nb-la" style="--i:${i}" aria-hidden="true"></i>`).join('')}</div>
  <div class="nb-dk">
    <p class="nb-loi-vao">Mỗi lượt ${C.gia} bánh răng đồng, tủ gửi em một lá thư. Ra máy thì có thư niêm sáp của thầy và màn mở riêng, máy cất vào Hộp Máy.</p>
    <div class="nb-nut-quay"><button class="nb-q" id="nbQ1" type="button"><b>Mở 1 thư</b><small>${C.gia} ${BANH_RANG('nho')}</small></button><button class="nb-q nb-q10" id="nbQ10" type="button"><b>Mở 10 thư</b><small>${C.gia * 10} ${BANH_RANG('nho')}</small></button></div>
    <div class="nb-bao-dam" aria-live="polite">
      <div class="nb-bd"><span>Chắc chắn <b class="b-vang">Vàng</b> trở lên trong tối đa</span><b class="nb-con" id="nbConV"></b><div class="nb-thanh"><i id="nbThanhV"></i></div></div>
      <div class="nb-bd"><span>Chắc chắn <b class="b-huyen">Huyền bí</b> trở lên trong tối đa</span><b class="nb-con" id="nbConH"></b><div class="nb-thanh"><i id="nbThanhH"></i></div></div>
    </div>
    <div class="nb-gan" id="nbGan"></div>
    <details class="nb-kiem" id="nbKiem"><summary>Kiếm bánh răng ở đâu?</summary><div id="nbKiemDs"></div></details>
    <p class="nb-rao">Tủ chỉ là lối tắt: nguyên liệu cần cho truyện vẫn mở được theo cách thường. Chất lạ chỉ dùng cho thuốc phụ. <button class="nb-lien" type="button" data-mo-tl>Xem bảng tỉ lệ</button></p>
  </div>
</section>
<section class="nb-dc" id="nbNganDC" role="tabpanel" aria-labelledby="nbTabDC" hidden></section>
</div>
</div><button class="nb-bo-qua" id="nbBoQua" type="button" hidden>Bỏ qua ›</button>`;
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
      const x = e.target.closest('[data-xem]'); if (x) { dong(); return window.Kho.moHopMay(L.DC[x.dataset.xem].goc); }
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
    if (window.Kho) { window.Kho.dongHopMay(); if (window.Kho.dangMo()) window.Kho.dong(true); }
    lop.hidden = false; document.body.classList.add('kho-mo');
    if (!st.gioiThieu) { st.gioiThieu = true; luu(); }
    doiTab(o.tab || tab); capNhat();
    setTimeout(() => { const b = $('nbQ1'); if (b && !lop.hidden) b.focus({ preventScroll: true }); }, 30);
  }
  function dong() {
    if (!lop || lop.hidden) return;
    if (dangQuay) boQua();
    dongHien(); dongTiLe();
    lop.hidden = true; document.body.classList.remove('kho-mo');
    capNhatChip();
  }
  // Esc: đóng lớp trên cùng của tủ, không lọt xuống phòng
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
    if (dangQuay) return; // bộ đếm bảo đảm, "Vừa quay" và số động cơ chỉ đổi khi thư đã mở, khỏi lộ kết quả sớm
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

  /* ---------- tủ trong phòng thầy: chip bánh răng; rương Hộp Máy: số máy đã cất ---------- */
  document.body.insertAdjacentHTML('beforeend', `<svg id="nbDefs" width="0" height="0" style="position:absolute;width:0;height:0" aria-hidden="true" focusable="false"><defs><linearGradient id="nbKimG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f9e8ad"/><stop offset=".5" stop-color="#c99b43"/><stop offset="1" stop-color="#7d5a22"/></linearGradient><linearGradient id="nbGoG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7a3420"/><stop offset=".55" stop-color="#4e1d13"/><stop offset="1" stop-color="#2c0e0a"/></linearGradient><radialGradient id="nbSangG"><stop offset="0" stop-color="#fff6d2"/><stop offset=".45" stop-color="#f0b95a"/><stop offset="1" stop-color="#4a1d12"/></radialGradient></defs></svg>`);
  const nutTu = document.createElement('button');
  nutTu.type = 'button'; nutTu.id = 'nTuNB'; nutTu.className = 'ban-co-lk tu-nb-btn'; nutTu.title = 'Tủ Ngẫu Biến: mở thư bằng bánh răng đồng kiếm khi chơi';
  nutTu.innerHTML = `${hinhTu(true)}<span>Tủ Ngẫu Biến</span><b class="nb-chip"></b>`;
  nutTu.onclick = () => mo(); $('sanGS').appendChild(nutTu);
  function capNhatChip() {
    const du = soDu(), so = Object.keys(st.dc).length, r = $('nHopMay');
    nutTu.querySelector('.nb-chip').innerHTML = `${BANH_RANG()}${du}`;
    nutTu.setAttribute('aria-label', `Mở Tủ Ngẫu Biến (${du} bánh răng đồng)`);
    if (!r) return;
    let c = r.querySelector('.nb-chip'); if (!c) { c = document.createElement('b'); c.className = 'nb-chip'; r.appendChild(c); }
    c.textContent = `${so}/${DONG_CO.length}`; r.setAttribute('aria-label', `Mở Hộp Máy (đã cất ${so}/${DONG_CO.length} máy)`);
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
  async function chayHoatAnh(kq) {
    if (giam.matches) { hienKetQua(kq); return; }
    lop.querySelector('.nb-khung').inert = true; $('nbBoQua').hidden = false;
    await window.ThuNB.chay(kq, { cha: lop, tu: $('nbMay'), bac: BAC, hinhDC: anhDC, dc: L.DC, bo: BO, thu: (id) => Object.keys(st.dc).indexOf(id) + 1, saoToiDa: C.saoToiDa });
    hienKetQua(kq);
  }
  function boQua() { if (dangQuay && kqCho) { window.ThuNB.huy(); hienKetQua(kqCho); } }

  /* ---------- màn kết quả ---------- */
  const NOI = {
    vang: ['Ồ, ánh vàng! Cái tủ hôm nay vui tính đấy.', 'Vàng hả? Cất kỹ, đừng đem đổi kẹo.'],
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
      o.phu = `Đủ ${C.manhCan} mảnh là ráp thành động cơ (đã có thì thức tỉnh thêm 1 sao). Đổi bản vẽ muốn ráp ở ngăn Bản vẽ.`;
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
    lop.querySelector('.nb-khung').inert = false; $('nbBoQua').hidden = true;
    const tot = Math.max(...kq.map((r) => r.b)), b = BAC[tot], mot = kq.length === 1;
    hien = document.createElement('div'); hien.className = 'nb-hien b-' + b.id; hien.setAttribute('role', 'dialog'); hien.setAttribute('aria-label', 'Kết quả quay');
    hien.style.setProperty('--vc', b.mau); hien.style.setProperty('--vs', b.sang);
    const iDinh = kq.findIndex((r) => r.b === tot);
    hien.innerHTML = `<div class="nb-hien-tia" aria-hidden="true"></div>
<p class="nb-hien-tieu">${mot ? (kq[0].baoDam ? 'Bảo đảm đã tới!' : 'Thư bậc ' + b.ten) : `Mười lá thư · tốt nhất: ${b.ten}`}</p>
<div class="nb-hien-ds ${mot ? 'n1' : 'n10'}">${kq.map((r, i) => theHTML(r, mot, i, !mot && i === iDinh && tot >= L.I.vang)).join('')}</div>
<div class="nb-hien-nut"><button class="nb-q nhan" type="button" data-nhan>Nhận ✓</button></div>`;
    lop.appendChild(hien);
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
      `1 mảnh bản vẽ cho động cơ đang theo trên Bàn vẽ (ngăn Bản vẽ). ${C.manhCan} mảnh ráp 1 động cơ.`,
      `1 trong ${DONG_CO.length} động cơ (mỗi máy ${phanTram(BAC[4].tl / 100 / DONG_CO.length, 3)}). Trùng thì thức tỉnh thêm 1 sao, tối đa ${C.saoToiDa}; đã đủ sao thì hoàn ${C.hoan.dc} bánh răng.`
    ];
    const hang = BAC.map((b, i) => `<tr class="b-${b.id}"><th scope="row"><i class="nb-cham b-${b.id}"></i>${b.ten}</th><td>${phanTram(b.tl / 100)}</td><td>${phanTram(daiHan[i])}</td><td>${co[i]}</td></tr>`).join('');
    const dem = BAC.map((b, i) => `${b.ten} ${st.dem[i] || 0}`).join(' · ');
    const el = document.createElement('div'); el.className = 'nb-tl'; el.id = 'nbTL'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Bảng tỉ lệ Tủ Ngẫu Biến');
    el.innerHTML = `<div class="nb-tl-giay"><h2>Bảng tỉ lệ <small>công khai, bản thử</small></h2>
<table class="nb-bang-tl"><thead><tr><th scope="col">Bậc</th><th scope="col">Mỗi lượt</th><th scope="col">Tính cả bảo đảm</th><th scope="col">Có gì bên trong</th></tr></thead><tbody>${hang}</tbody>
<tfoot><tr><th scope="row">Tổng</th><td>${phanTram(tong / 100)}</td><td>${phanTram(tongDH)}</td><td></td></tr></tfoot></table>
<p class="nb-phu">"Tính cả bảo đảm" là tỉ lệ trung bình khi quay rất nhiều lượt, đã cộng các lượt được bảo đảm. Tính đúng bằng công thức (xích Markov trên bộ đếm), không đoán.</p>
<ul class="nb-luat">
<li><b>Bảo đảm Vàng:</b> lượt thứ ${C.baoDamVang} liên tiếp chưa ra Vàng trở lên thì chắc chắn ra Vàng trở lên.</li>
<li><b>Bảo đảm Huyền bí:</b> lượt thứ ${C.baoDamHuyen} liên tiếp chưa ra Huyền bí trở lên thì chắc chắn ra Huyền bí trở lên.</li>
<li>Lượt được bảo đảm vẫn chia theo đúng tỉ lệ giữa các bậc từ mức bảo đảm trở lên. Bộ đếm hiện ngay dưới nút quay.</li>
<li><b>Mở 10 thư</b> = đúng 10 lượt lẻ: cùng giá ${C.gia} bánh răng mỗi lượt, bảo đảm tính như nhau.</li>
<li>Bánh răng chỉ kiếm bằng chơi. Không bán lượt bằng tiền thật, không quảng cáo, không hạn giờ.</li>
<li>Nguyên liệu cần cho truyện luôn có đường mở thường; tủ chỉ là lối tắt. Chất lạ chỉ dùng cho thuốc phụ.</li>
</ul>
<p class="nb-phu">Bạn đã quay <b>${st.tong}</b> lượt: ${dem}.</p>
<p class="nb-tl-nut"><button class="nb-q nhan" type="button" data-dong-tl>Đóng</button></p></div>`;
    lop.querySelector('.nb-khung').appendChild(el);
    el.querySelector('[data-dong-tl]').focus({ preventScroll: true });
  }
  function dongTiLe() { const el = $('nbTL'); if (el) { el.remove(); const b = $('nbTiLe'); if (b && lop && !lop.hidden) b.focus({ preventScroll: true }); } }

  /* ---------- ngăn Bản vẽ ---------- */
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
<div class="nb-the-hinh">${hinhDC(d.id, co ? '' : 've')}</div>
<b class="nb-the-ten">${esc(d.ten)}</b>
${co ? saoHTML(sao) : '<small class="nb-ban-ve">Bản vẽ mờ</small>'}
<div class="nb-the-manh">${manhHTML(m)}<small>${m}/${C.manhCan} mảnh${co && !max ? ' tới sao tiếp' : ''}</small></div>
<p class="nb-the-ta">${esc(d.ta)}</p><p class="nb-the-nang"><b>Năng lực:</b> ${esc(d.nang)}</p>
${co ? `<button class="nb-nut nho" type="button" data-xem="${d.id}">Xem trong Hộp Máy</button>` : ''}${max ? '<small class="nb-the-max">Đã đủ 3 sao</small>' : laDich ? '' : `<button class="nb-nut nho" type="button" data-theo="${d.id}">Theo bản vẽ này</button>`}
</article>`;
    };
    const dd = L.DC[dich];
    el.innerHTML = `<div class="nb-ban-ve-dau">${dd ? `<div class="nb-bvd-hinh">${hinhDC(dich, 've')}</div><div><b>Bàn vẽ đang theo: ${esc(dd.ten)}</b><small>${st.manh[dich] || 0}/${C.manhCan} mảnh. Mảnh bản vẽ (bậc Huyền bí) rơi ra sẽ vào bản vẽ này. ${st.theo ? 'Bạn tự chọn.' : 'Tủ tự chọn: động cơ chưa có, theo thứ tự.'}</small></div>` : '<div><b>Cả 10 động cơ đã đủ 3 sao.</b><small>Mảnh rơi ra sẽ đổi thành bánh răng.</small></div>'}</div>
<p class="nb-tau">Con tàu Sphaera: <b>${so}/${DONG_CO.length}</b> bộ phận. Ráp tàu và bay ở phần sau của game.</p>
${BO_DONG_CO.map((b) => { const ds = DONG_CO.filter((d) => d.bo === b.id); return `<section class="nb-bo"><h3>${esc(b.ten)} <small>${esc(b.ta)} · ${ds.filter((d) => d.id in st.dc).length}/${ds.length}</small></h3><div class="nb-luoi">${ds.map(theDC).join('')}</div></section>`; }).join('')}`;
  }

  /* ---------- theo dõi tiến độ để cập nhật bánh răng ---------- */
  function sauSuKien() {
    const thu = L.thuNhap(tien());
    if (!st.daBao) { st.daBao = thu; luu(); }
    else if (thu > st.daBao) {
      const dauTien = !st.gioiThieu;
      st.daBao = thu; if (dauTien) st.gioiThieu = true; luu();
      if (dauTien && P && P.toast && !(window.HuongDan && window.HuongDan.dangDay())) P.toast('Bạn vừa nhận bánh răng đồng! Đem mở thư ở Tủ Ngẫu Biến trong phòng thầy.', 6000);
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

  return { mo, dong, dangMo: () => !!lop && !lop.hidden, soDu, get st() { return st; }, admin: adminApi };
})();
