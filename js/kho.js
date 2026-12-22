/* PHÒNG HÓA BÙM! — TỦ NGUYÊN LIỆU (đợt 3)
   Kệ hóa chất (lab) và kệ nguyên liệu (xưởng) được cất vào một chiếc tủ gỗ cổ đứng trong phòng.
   Bấm tủ thì mở lớp toàn màn hình để chọn; các nút chọn chất vẫn là nút cũ, chỉ chuyển chỗ nên luật chơi giữ nguyên.
   Cũng ở đây: Hộp Máy trong phòng thầy (mở trang hop_may.html trong một khung, tự bóc tách các chi tiết). */
(() => {
  const $ = (id) => document.getElementById(id);

  /* ---------- hình tủ gỗ ---------- */
  function hinhTu() {
    let rang = ''; for (let i = 0; i < 14; i++) rang += `<rect x="${10 + i * 9.1}" y="30" width="5" height="5" fill="url(#tuDong)"/>`;
    let van = ''; for (let i = 0; i < 9; i++) van += `<path d="M${14 + i * 14} 40 q${i % 2 ? 4 : -4} 60 0 150" stroke="#000" stroke-opacity=".10" stroke-width="1.2" fill="none"/>`;
    const canh = (x) => `
      <rect x="${x}" y="42" width="52" height="140" rx="2" fill="url(#tuGo2)" stroke="#170b05" stroke-width="2"/>
      <rect x="${x + 4}" y="46" width="44" height="132" rx="1.5" fill="none" stroke="#e0b868" stroke-opacity=".32" stroke-width="1"/>
      <path d="M${x + 7} 100 V64 a19 19 0 0 1 38 0 V100 Z" fill="url(#tuKinh)" stroke="#170b05" stroke-width="2.2"/>
      <path d="M${x + 7} 100 V64 a19 19 0 0 1 38 0 V100 Z" fill="none" stroke="url(#tuDong)" stroke-width="1.2"/>
      <path d="M${x + 11} 62 q8 -12 14 -14" stroke="#fff" stroke-opacity=".28" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M${x + 7} 88 H${x + 45}" stroke="#2a160a" stroke-width="2.4"/>
      <g stroke="#120a05" stroke-width="1.2"><path d="M${x + 13} 88 v-8 h5 v8 M${x + 12.5} 80 h6 M${x + 15.5} 74 v6" fill="#3ddc84"/><rect x="${x + 22}" y="72" width="7" height="16" rx="2.5" fill="#ff5a6e"/><path d="M${x + 33} 88 v-6 l2 -3 v-5 h4 v5 l2 3 v6 Z" fill="#4ab0ff"/></g>
      <rect x="${x + 7}" y="108" width="38" height="62" rx="2" fill="#4a2a15" stroke="#170b05" stroke-width="2"/>
      <path d="M${x + 26} 114 l14 25 -14 25 -14 -25 Z" fill="none" stroke="#e0b868" stroke-opacity=".55" stroke-width="1.4"/>
      <path d="M${x + 26} 122 l8 17 -8 17 -8 -17 Z" fill="#5d3719" stroke="#170b05" stroke-width="1"/>
      <circle cx="${x + 26}" cy="139" r="2.4" fill="url(#tuDong)" stroke="#2a1608" stroke-width=".8"/>`;
    return `<svg viewBox="0 0 140 214" aria-hidden="true">
<defs>
  <linearGradient id="tuGo1" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3b2110"/><stop offset=".5" stop-color="#5c3720"/><stop offset="1" stop-color="#341c0d"/></linearGradient>
  <linearGradient id="tuGo2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7a4b2a"/><stop offset="1" stop-color="#4b2c17"/></linearGradient>
  <linearGradient id="tuDong" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6e2a0"/><stop offset=".5" stop-color="#c79a45"/><stop offset="1" stop-color="#7d5a22"/></linearGradient>
  <linearGradient id="tuKinh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f4a4a"/><stop offset="1" stop-color="#0c1a1c"/></linearGradient>
</defs>
<ellipse cx="70" cy="209" rx="62" ry="4" fill="#000" opacity=".4"/>
<path d="M16 190 q-4 10 4 16 h14 q6 -6 2 -16 Z M106 190 q-4 10 4 16 h14 q6 -6 2 -16 Z" fill="#2c170b" stroke="#120a05" stroke-width="2"/>
<rect x="8" y="28" width="124" height="164" rx="3" fill="url(#tuGo1)" stroke="#120a05" stroke-width="2.4"/>
${van}
<path d="M2 8 h136 v13 H2 Z" fill="url(#tuGo2)" stroke="#120a05" stroke-width="2.2"/>
<path d="M5 21 h130 v8 H5 Z" fill="#3b2110" stroke="#120a05" stroke-width="2"/>
<path d="M50 8 q20 -14 40 0" fill="url(#tuGo2)" stroke="#120a05" stroke-width="2"/>
<circle cx="70" cy="9" r="3.2" fill="url(#tuDong)" stroke="#2a1608" stroke-width=".8"/>
${rang}
${canh(16)}${canh(72)}
<rect x="66" y="42" width="8" height="140" fill="#2f180a" stroke="#120a05" stroke-width="1.6"/>
<path d="M64.5 118 h11 v13 q-5.5 5 -11 0 Z" fill="url(#tuDong)" stroke="#2a1608" stroke-width="1.2"/>
<circle cx="70" cy="123" r="1.8" fill="#1a0d06"/><path d="M70 124 v4" stroke="#1a0d06" stroke-width="1.6"/>
<g fill="url(#tuDong)" stroke="#2a1608" stroke-width=".9"><rect x="11" y="58" width="9" height="12" rx="1.5"/><rect x="11" y="152" width="9" height="12" rx="1.5"/><rect x="120" y="58" width="9" height="12" rx="1.5"/><rect x="120" y="152" width="9" height="12" rx="1.5"/></g>
<rect x="8" y="182" width="124" height="10" fill="#3b2110" stroke="#120a05" stroke-width="2"/>
</svg>`;
  }

  /* ---------- lớp toàn màn hình ---------- */
  const cacLop = {};
  let dangMo = null;
  function taoLop(id, tieu, phu, nodes) {
    const el = document.createElement('div'); el.className = 'kho'; el.id = id; el.hidden = true;
    el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', tieu);
    el.innerHTML = `<div class="kho-khung"><header class="kho-dau"><div class="kho-bang"><b>${tieu}</b><small>${phu}</small></div><button class="nut kho-xong" type="button">Xong ✓</button></header><div class="kho-than"></div></div>`;
    const than = el.querySelector('.kho-than'); nodes.forEach((n) => n && than.appendChild(n));
    document.body.appendChild(el);
    el.addEventListener('click', (e) => { if (e.target === el) dong(); });
    el.querySelector('.kho-xong').onclick = () => dong();
    cacLop[id] = el; return el;
  }
  function mo(id) {
    const el = cacLop[id]; if (!el) return; dong(true); el.hidden = false; dangMo = id; capNhatCoc();
    document.body.classList.add('kho-mo');
    const tab = el.querySelector('.tab [aria-selected="true"]'); if (tab) tab.scrollIntoView({ block: 'nearest' });
    document.querySelectorAll('.nut-tu.goi-y').forEach((x) => x.classList.remove('goi-y'));
    setTimeout(() => { const g = el.querySelector('.goi-y'); if (g) g.scrollIntoView({ block: 'center' }); }, 60);
  }
  function dong(nhe) {
    if (!dangMo) return; cacLop[dangMo].hidden = true; dangMo = null;
    if (!nhe) document.body.classList.remove('kho-mo');
  }
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && dangMo && $('manGram').hidden !== false) dong(); });
  // dòng "Trong cốc" cập nhật theo cốc
  function capNhatCoc() {
    const el = cacLop.khoLab; if (!el) return;
    const chu = [...$('cocBar').querySelectorAll('button.the-coc')].map((b) => b.textContent.replace('✎', '').trim()).join('  ·  ');
    el.querySelector('.kho-bang small').textContent = chu ? 'Trong cốc: ' + chu : 'Cốc đang trống. Bấm một chất để cho vào cốc.';
  }

  function nutTu(cha, ten, loai) {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'nut-tu ' + loai; b.title = ten + ': bấm để mở'; b.setAttribute('aria-label', ten);
    b.innerHTML = hinhTu() + `<span>${ten}</span>`; cha.appendChild(b); return b;
  }

  /* ---------- lab ---------- */
  const keLab = document.querySelector('#phong-lab > .ke');
  const lopLab = taoLop('khoLab', 'Tủ hóa chất', 'Cốc đang trống. Bấm một chất để cho vào cốc.', [keLab]);
  const nutLab = nutTu($('san'), 'Tủ hóa chất', 'tu-lab');
  nutLab.id = 'nTuKho';
  nutLab.onclick = () => mo('khoLab');
  new MutationObserver(capNhatCoc).observe($('cocBar'), { childList: true, subtree: true, characterData: true });

  /* ---------- xưởng ---------- */
  const duoiX = document.querySelector('#phong-xuong .xuong-duoi');
  taoLop('khoXuong', 'Tủ nguyên liệu', 'Bấm nguyên liệu để cho vào nồi. Thuốc pha xong nằm ở Túi đồ bên dưới.', [...duoiX.children]);
  duoiX.remove();
  const nutX = nutTu($('sanXuong'), 'Tủ nguyên liệu', 'tu-xuong');
  nutX.id = 'nTuKhoX';
  nutX.onclick = () => mo('khoXuong');

  /* ---------- Hộp Máy trong phòng thầy ---------- */
  const sanGS = $('sanGS');
  const nutHM = document.createElement('button');
  nutHM.type = 'button'; nutHM.id = 'nHopMay'; nutHM.className = 'ban-co-lk hop-may-btn'; nutHM.title = 'Hộp Máy: kho cất các máy nhận được ở Tủ Ngẫu Biến';
  nutHM.setAttribute('aria-label', 'Mở Hộp Máy');
  nutHM.innerHTML = `<svg viewBox="0 0 120 96" aria-hidden="true">
<defs><linearGradient id="hmGo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a5530"/><stop offset="1" stop-color="#4a2a15"/></linearGradient><linearGradient id="hmDong" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6e2a0"/><stop offset=".55" stop-color="#c79a45"/><stop offset="1" stop-color="#7d5a22"/></linearGradient></defs>
<ellipse cx="60" cy="88" rx="50" ry="5" fill="#000" opacity=".35"/>
<path d="M12 44 h96 v38 q0 4 -4 4 H16 q-4 0 -4 -4 Z" fill="url(#hmGo)" stroke="#170b05" stroke-width="3" stroke-linejoin="round"/>
<path d="M12 44 q0 -26 48 -28 q48 2 48 28 Z" fill="#9a6338" stroke="#170b05" stroke-width="3" stroke-linejoin="round"/>
<path d="M18 40 q2 -18 42 -20 q40 2 42 20" fill="none" stroke="#e0b868" stroke-opacity=".4" stroke-width="1.5"/>
<path d="M30 20 V44 M90 20 V44 M30 44 V86 M90 44 V86" stroke="url(#hmDong)" stroke-width="5" fill="none"/>
<rect x="49" y="40" width="22" height="16" rx="2.5" fill="url(#hmDong)" stroke="#2a1608" stroke-width="2"/>
<circle cx="60" cy="48" r="3.4" fill="#1a0d06"/><path d="M60 50 v4" stroke="#1a0d06" stroke-width="2"/>
<g transform="translate(60 29)" fill="none" stroke="url(#hmDong)" stroke-width="2.4" stroke-linecap="round"><circle r="6"/><path d="M0 -10 v4 M0 6 v4 M-10 0 h4 M6 0 h4 M-7 -7 l3 3 M4 4 l3 3 M7 -7 l-3 3 M-4 4 l-3 3"/></g>
<g fill="url(#hmDong)" stroke="#2a1608" stroke-width=".8"><circle cx="16" cy="50" r="2.2"/><circle cx="104" cy="50" r="2.2"/><circle cx="16" cy="80" r="2.2"/><circle cx="104" cy="80" r="2.2"/></g>
</svg><span>Hộp Máy</span>`;
  sanGS.appendChild(nutHM);

  let lopHM = null, khungHM = null;
  // Hộp Máy nặng ~1,2 MB nên không nạp cùng game: lần đầu mở rương mới chèn thẻ script hop-may/hop-may-du-lieu.js
  // (thẻ script chạy được cả khi bấm đúp file://, còn fetch thì không). File đó đặt window.HOP_MAY_HTML.
  function napHopMay(xong) {
    if (window.HOP_MAY_HTML) return xong(window.HOP_MAY_HTML);
    const sc = document.createElement('script'); sc.src = 'hop-may/hop-may-du-lieu.js';
    sc.onload = () => xong(window.HOP_MAY_HTML || null); sc.onerror = () => xong(null);
    document.head.appendChild(sc);
  }
  // Hộp Máy là kho: chỉ xem được máy đã nhận ở Tủ Ngẫu Biến. Đoạn này gắn vào cuối trang Hộp Máy (không sửa file gói sẵn);
  // go, MACHINES, DRAWERS, S, wake, stopAuto là tên có sẵn của trang đó.
  const khoaMay = (co, dau) => `<script>(() => {
  const CO = new Set(${JSON.stringify(co)}), n = MACHINES.length, goc = go; let dau = ${dau ?? 'null'};
  const ke = (i) => { while (!CO.has(i)) i = (i + 1) % n; return i; };
  go = (i, moNap) => { if (moNap && dau !== null) { i = dau; dau = null; } i = ke(i); if (moNap || i !== S.cur) goc(i, moNap); };
  const khoa = (b) => { b.disabled = true; b.style.cssText += ';opacity:.5;cursor:default'; };
  document.querySelectorAll('[data-i]').forEach((b) => { if (!CO.has(+b.dataset.i)) { b.textContent = 'Chưa mở'; khoa(b); } });
  document.querySelectorAll('[data-d]').forEach((b) => { const ds = DRAWERS[b.dataset.d][1], c = ds.find((i) => CO.has(i)); if (c === undefined) return khoa(b); b.onclick = () => { wake(); stopAuto(); if (!ds.includes(S.cur)) go(c); }; });
  document.querySelector('#intro p').textContent = 'Đã cất ' + CO.size + '/' + n + ' cỗ máy';
})()<\/script>`;
  let mayDau = null;
  function moHopMay(goc = null) {
    const co = window.NgauBien ? DONG_CO.filter((d) => d.id in window.NgauBien.st.dc).map((d) => d.goc) : [];
    mayDau = goc;
    if (!lopHM) {
      lopHM = document.createElement('div'); lopHM.className = 'kho hop-may-lop'; lopHM.hidden = true;
      lopHM.setAttribute('role', 'dialog'); lopHM.setAttribute('aria-modal', 'true'); lopHM.setAttribute('aria-label', 'Hộp Máy');
      lopHM.innerHTML = '<button class="nut hm-dong" type="button">× Đóng Hộp Máy</button><div class="hm-cho">Đang mở rương…</div>';
      document.body.appendChild(lopHM);
      lopHM.querySelector('.hm-dong').onclick = dongHopMay;
    }
    dong(true);
    lopHM.hidden = false; document.body.classList.add('kho-mo');
    lopHM.querySelector('.hm-trong')?.remove();
    if (!co.length) {
      lopHM.insertAdjacentHTML('beforeend', `<div class="hm-trong">${nutHM.querySelector('svg').outerHTML}<b>Hộp Máy còn trống</b><p>Đây là kho cất máy. Mở thư ở Tủ Ngẫu Biến, máy nào nhận được sẽ nằm ở đây để em bóc tách và cho chạy thử.</p><button class="nut" type="button">Đến Tủ Ngẫu Biến</button></div>`);
      lopHM.querySelector('.hm-trong button').onclick = () => window.NgauBien.mo();
      return;
    }
    if (khungHM || dangNap) return;
    dangNap = true;
    napHopMay((nguon) => { dangNap = false; if (!lopHM.hidden) dungKhung(nguon && nguon + khoaMay(co, mayDau)); });
  }
  let dangNap = false;
  function dungKhung(nguon) {
    if (khungHM) return;
    if (!lopHM.querySelector('.hm-cho')) { const c = document.createElement('div'); c.className = 'hm-cho'; c.textContent = 'Đang mở rương…'; lopHM.appendChild(c); }
    if (!nguon) { lopHM.querySelector('.hm-cho').textContent = 'Hộp Máy chưa có trong bản này.'; return; }
    khungHM = document.createElement('iframe'); khungHM.title = 'Hộp Máy'; khungHM.className = 'hm-khung';
    khungHM.setAttribute('allow', 'fullscreen');
    khungHM.addEventListener('load', () => {
      lopHM.querySelector('.hm-cho')?.remove();
      // mở nắp rồi bóc tách các chi tiết
      const lam = (id, ms) => setTimeout(() => { try { khungHM.contentDocument.getElementById(id).click(); } catch (e) { /* trang khác nguồn: để người chơi tự bấm */ } }, ms);
      lam('open', 700); lam('exb', 2600);
    });
    khungHM.srcdoc = nguon;
    lopHM.appendChild(khungHM);
  }
  // Đóng thì gỡ khung để Hộp Máy ngừng vẽ 3D (đỡ tốn máy); mở lại thì dựng lại từ dữ liệu đã nạp.
  function dongHopMay() { if (lopHM) lopHM.hidden = true; document.body.classList.remove('kho-mo'); if (khungHM) { khungHM.remove(); khungHM = null; } }
  nutHM.onclick = () => moHopMay();
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && lopHM && !lopHM.hidden) dongHopMay(); });

  window.Kho = { mo, dong, moHopMay, dongHopMay, dangMo: () => dangMo };
})();
