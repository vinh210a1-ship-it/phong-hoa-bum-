/* =========================================================================
   PHÒNG HÓA BÙM! — BẢN ĐỒ SPHAERA CHEMICA (đợt 5, gói 1: cốt truyện + kiến thức)
   Bản đồ của thầy nổ thành 12 mảnh, mỗi mảnh là một vùng kiến thức (VUNG ở du-lieu-5.js).
   - Khám phá 1 phản ứng của vùng: mở trang bách khoa của vùng.
   - Khám phá 2 phản ứng: Liko có câu hỏi "tại sao?". Trả lời đúng: ghép mảnh, +điểm lab.
     Trả lời sai: Liko gợi ý, đoán lại, không mất gì.
   - Ghép đủ 12 mảnh: thầy dẫn đường tới Trạm thử nghiệm (gói 4, window.Tram).
   Vòng 12 ô quanh đồng hồ phòng thầy cho thấy mảnh nào đã về. Lưu trên máy người chơi: 'phb:ban-do'.
   Nạp sau ao.js (cần Ao.IC để vẽ biểu tượng trong SVG).
   ========================================================================= */
window.BanDo = (() => {
  const $ = (id) => document.getElementById(id);
  const P = window.__phb;
  const KHOA = 'phb:ban-do', CAN = 2;
  const LA_MA = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
  const TEN_TT = { chua: 'Chưa mở', mo: 'Đang tìm', hoi: 'Liko giữ mảnh', xong: 'Đã ghép' };
  const IC = (window.Ao && window.Ao.IC) || {};
  const chon = (a) => a[Math.floor(Math.random() * a.length)];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const f1 = (n) => n.toFixed(1);
  const giamCD = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const VM = Object.fromEntries(VUNG.map((v) => [v.id, v]));
  const PU = Object.fromEntries(PHAN_UNG.map((p) => [p.id, p]));

  /* ---------- trạng thái ---------- */
  const MAC_DINH = () => ({ mo: [], manh: [], baoHoi: [], hoi: {}, dung1: 0, truyen: {} });
  let S = Object.assign(MAC_DINH(), (() => { try { return JSON.parse(localStorage.getItem(KHOA)) || {}; } catch (e) { return {}; } })());
  const luu = () => { try { localStorage.setItem(KHOA, JSON.stringify(S)); } catch (e) { /* không lưu được thì vẫn chơi */ } };
  const daKP = (v) => v.ds.filter((id) => P.G.khamPha.has(id)).length;
  const can = (v) => Math.min(CAN, v.ds.length);
  function tt(v) { if (S.manh.includes(v.id)) return 'xong'; const n = daKP(v); return n >= can(v) ? 'hoi' : n >= 1 ? 'mo' : 'chua'; }
  const soManh = () => S.manh.length;
  const vungMo = () => VUNG.filter((v) => daKP(v) > 0).length;
  const dangHoi = () => VUNG.filter((v) => tt(v) === 'hoi');
  const vungCua = (puId) => VUNG.filter((v) => v.ds.includes(puId));

  /* ---------- hình học: ô hình quạt, 0° ở 12 giờ, chiều kim đồng hồ ---------- */
  function diem(cx, cy, r, a) { const t = (a - 90) * Math.PI / 180; return [cx + r * Math.cos(t), cy + r * Math.sin(t)]; }
  function oQuat(cx, cy, r1, r2, a1, a2) {
    const [x1, y1] = diem(cx, cy, r2, a1), [x2, y2] = diem(cx, cy, r2, a2), [x3, y3] = diem(cx, cy, r1, a2), [x4, y4] = diem(cx, cy, r1, a1);
    return `M${f1(x1)} ${f1(y1)}A${r2} ${r2} 0 0 1 ${f1(x2)} ${f1(y2)}L${f1(x3)} ${f1(y3)}A${r1} ${r1} 0 0 0 ${f1(x4)} ${f1(y4)}Z`;
  }
  const icSVG = (k, x, y, s) => `<g class="bd-ic" transform="translate(${f1(x)} ${f1(y)}) scale(${s})">${IC[k] || ''}</g>`;

  /* ---------- vòng 12 ô quanh đồng hồ phòng thầy ---------- */
  let vong = null;
  function dungVong() {
    const svg = document.querySelector('#sanGS svg.nen-gs'); if (!svg) return;
    const dh = svg.querySelector('[data-dv="dongho"]');
    vong = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    vong.setAttribute('class', 'bd-vong'); vong.setAttribute('id', 'bdVong');
    vong.setAttribute('role', 'button'); vong.setAttribute('tabindex', '0');
    vong.innerHTML = VUNG.map((v, i) => {
      const g = (i + 1) * 30, [cx, cy] = diem(470, 80, 57, g);
      return `<g class="bd-mv" data-v="${v.id}" style="--m:${v.mau}"><path d="${oQuat(470, 80, 46, 68, g - 13.5, g + 13.5)}"/><circle class="bd-cham" cx="${f1(cx)}" cy="${f1(cy)}" r="3"/></g>`;
    }).join('') + '<title>Phòng Hóa Bùm - bản thử 3</title>';
    svg.insertBefore(vong, dh || null);
    vong.addEventListener('click', () => moBanDo());
    vong.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); moBanDo(); } });
    // bấm vào đồng hồ (thầy nói một câu) thì vòng bản đồ lóe lên chỉ chỗ bấm
    if (dh) dh.addEventListener('click', () => goiVong(4200));
  }
  let henGoi = 0;
  function goiVong(ms) {
    if (!vong || giamCD()) return;
    vong.classList.remove('goi'); void vong.getBBox(); vong.classList.add('goi');
    clearTimeout(henGoi); henGoi = setTimeout(() => vong.classList.remove('goi'), ms);
  }
  function veVong(vuaGhep) {
    if (!vong) return;
    vong.querySelectorAll('.bd-mv').forEach((g) => {
      const v = VM[g.dataset.v], t = tt(v);
      g.setAttribute('class', `bd-mv tt-${t}${g.dataset.v === vuaGhep ? ' vua-ghep' : ''}`);
    });
    vong.setAttribute('aria-label', `Bản đồ Sphaera Chemica: ${soManh()}/12 mảnh`);
  }

  /* ---------- bản đồ tròn trong hộp ---------- */
  function svgBanDo(chonId, moiGhep) {
    const C = 160, n = soManh();
    let s = `<svg class="bd-svg" viewBox="0 0 320 320" role="group" aria-label="Bản đồ Sphaera Chemica, ${n}/12 mảnh">
      <circle cx="160" cy="160" r="157" class="bd-vanh"/><circle cx="160" cy="160" r="143.5" class="bd-vien"/>
      <path class="bd-la" d="M160 20V300M20 160H300M61 61L259 259M259 61L61 259"/>`;
    VUNG.forEach((v, i) => {
      const g = (i + 1) * 30, t = tt(v);
      const [ix, iy] = diem(C, C, 106, g), [nx, ny] = diem(C, C, 150.5, g), [dx, dy] = diem(0, 0, 44, g);
      const ten = t === 'chua' ? 'vùng chưa mở' : v.ten;
      s += `<g class="bd-o tt-${t}${v.id === chonId ? ' chon' : ''}${v.id === moiGhep ? ' moi-ghep' : ''}" data-v="${v.id}" role="button" tabindex="0"
        aria-label="${LA_MA[i]}, ${esc(ten)}: ${TEN_TT[t]}" style="--m:${v.mau};--dx:${dx.toFixed(0)}px;--dy:${dy.toFixed(0)}px">
        <path d="${oQuat(C, C, 70, 140, g - 14, g + 14)}"/>
        ${t === 'chua' ? `<text class="bd-hoi" x="${f1(ix)}" y="${f1(iy + 8)}">?</text>` : icSVG(v.ic, ix - 14.4, iy - 14.4, 1.2)}
        <text class="bd-so" x="${f1(nx)}" y="${f1(ny + 3.4)}">${LA_MA[i]}</text></g>`;
    });
    const du = n >= 12, cua = n >= 6;
    s += `<g class="bd-tam${du ? ' tt-mo' : ''}"${du ? ' role="button" tabindex="0" aria-label="Vào Trạm thử nghiệm"' : ''}>
      <circle cx="160" cy="160" r="64"/><circle cx="160" cy="160" r="57" class="bd-tam-vien"/>
      ${icSVG(cua ? 'cua' : 'khoa', 142, 124, 1.5)}
      <text x="160" y="182" class="bd-tam-chu">${du ? 'TRẠM THỬ NGHIỆM' : cua ? 'MỘT CÁNH CỬA?' : '? ? ?'}</text>
      <text x="160" y="196" class="bd-tam-phu">${du ? 'Bấm để vào' : `Còn ${12 - n} mảnh`}</text></g></svg>`;
    return s;
  }
  function veThe(v) {
    const t = tt(v), i = VUNG.indexOf(v), n = daKP(v);
    const pus = v.ds.map((id) => PU[id]).filter(Boolean);
    const daCo = pus.filter((p) => P.G.khamPha.has(p.id));
    let than;
    if (t === 'chua') {
      const g = pus.find((p) => !P.G.khamPha.has(p.id));
      than = `<p class="bd-goi">Chưa mở. Gợi ý: ${esc(g ? g.goiY + (g.lua ? ' (cần lửa)' : '') : '')}</p>`;
    } else {
      than = `<p><b>Bản chất.</b> ${esc(v.banChat)}</p><p><b>Cơ chế.</b> ${esc(v.coChe)}</p>
        <p><b>Gặp ở đâu.</b> ${esc(v.doiThuong)} <span class="nhan-ng G" title="Kiến thức chung, chưa tra nguồn riêng">G</span></p>
        <p class="bd-thay">“${esc(v.thay)}”<i> Thầy Vinh</i></p>
        <div class="bd-pu">${daCo.map((p) => `<button class="bd-chip" data-pu="${p.id}">${esc(p.ten)}</button>`).join('')}<span class="bd-con" title="Phản ứng đã khám phá trong vùng">${daCo.length}/${pus.length}</span></div>`;
    }
    const hanh = t === 'hoi' ? `<p class="bd-hanh"><button class="tron bd-tl" data-hoi="${v.id}"><i class="ic" data-ic="hoi" aria-hidden="true"></i>Trả lời Liko</button></p>`
      : t === 'mo' ? `<p class="bd-can">Khám phá thêm ${can(v) - n} phản ứng của vùng này, Liko sẽ hỏi.</p>`
        : t === 'xong' ? '<p class="bd-xong"><i class="ic" data-ic="manh" aria-hidden="true"></i>Mảnh đã ghép</p>' : '';
    const nguon = t === 'chua' ? '' : `<details class="bd-nguon"><summary>Nguồn</summary><ul class="nguon">${v.nguon.map((k) => NGUON[k]).filter(Boolean).map((x) => x.url ? `<li><a href="${x.url}" target="_blank" rel="noopener">${esc(x.ten)}</a></li>` : `<li>${esc(x.ten)}</li>`).join('')}</ul></details>`;
    return `<div class="bd-dau" style="--m:${v.mau}"><span class="bd-sola">${LA_MA[i]}</span><i class="ic" data-ic="${t === 'chua' ? 'hoi' : v.ic}" aria-hidden="true"></i><h3>${t === 'chua' ? '???' : esc(v.ten)}</h3><span class="bd-tt tt-${t}">${TEN_TT[t]}</span></div>${than}${hanh}${nguon}`;
  }

  /* ---------- hộp nổi riêng (đóng bằng nút, Esc, bấm nền) ---------- */
  let dangMo = false, sauDong = null;
  function moHop(html, lop) {
    const h = $('hopThe'); h.className = 'hop ' + lop; h.innerHTML = html;
    $('manThe').hidden = false; dangMo = true; h.scrollTop = 0;
    $('nDongBD').onclick = dong;
    return h;
  }
  function dong() {
    if (!dangMo) return;
    dangMo = false; $('manThe').hidden = true; $('hopThe').className = 'hop';
    const f = sauDong; sauDong = null; if (f) setTimeout(f, 260);
  }
  document.addEventListener('keydown', (e) => { if (dangMo && e.key === 'Escape') dong(); });
  $('manThe').addEventListener('click', (e) => { if (dangMo && e.target === $('manThe')) dong(); });

  function moBanDo(chonId, o = {}) {
    const ds = dangHoi();
    chonId = chonId || (ds[0] || VUNG.find((v) => tt(v) === 'mo') || VUNG[0]).id;
    const phuLuc = PHAN_UNG.filter(p=>!vungCua(p.id).length);
    const khoMau = phuLuc.filter(p=>P.G.khamPha.has(p.id));
    const phuBan=`<details class="phu-ban"><summary>Góc vật liệu · ${khoMau.length}/${phuLuc.length}</summary>
      <div class="bd-pu">${phuLuc.map(p=>P.G.khamPha.has(p.id)?`<button class="bd-chip" data-pu="${p.id}">${esc(p.ten)}</button>`:`<span class="bd-con">${esc(p.goiY)}</span>`).join('')}</div></details>`;
    const h = moHop(`<div class="bd-tieu"><p class="dg-latin">Sphaera Chemica</p><h2>Bản đồ của thầy</h2><p class="bd-dem"><b>${soManh()}</b>/12 mảnh</p></div>
      <div class="bd-khung">${svgBanDo(chonId, o.moiGhep)}${phuBan}</div>
      <div class="bd-the" id="bdThe" aria-live="polite">${veThe(VM[chonId])}</div>
      <div class="hang-nut"><button class="nut" id="bd3D">Thám hiểm 3D · ${window.CheTao?.D.khaoSat||0}/4</button><button class="nut" id="nDongBD">Đóng</button></div>`, 'bd-hop');
    $('bd3D').onclick=()=>{dong();$('vExplore').click()};
    const chonO = (id) => {
      h.querySelectorAll('.bd-o').forEach((g) => g.classList.toggle('chon', g.dataset.v === id));
      $('bdThe').innerHTML = veThe(VM[id]); ganThe();
      // điện thoại: trang bách khoa nằm dưới bản đồ, cuộn tới cho người chơi thấy
      if (window.innerWidth < 760) $('bdThe').scrollIntoView({ block: 'nearest', behavior: giamCD() ? 'auto' : 'smooth' });
    };
    h.querySelectorAll('.bd-o').forEach((g) => {
      g.addEventListener('click', () => chonO(g.dataset.v));
      g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); chonO(g.dataset.v); } });
    });
    const tam = h.querySelector('.bd-tam.tt-mo');
    if (tam) { const vao = () => { dong(); vaoTram(); }; tam.addEventListener('click', vao); tam.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); vao(); } }); }
    function ganThe() {
      h.querySelectorAll('[data-pu]').forEach((b) => (b.onclick = () => { dangMo = false; h.className = 'hop'; const f = sauDong; sauDong = null; P.moThe(PU[b.dataset.pu], false); if (f) setTimeout(f, 260); }));
      h.querySelectorAll('[data-hoi]').forEach((b) => (b.onclick = () => hoiTaiPhongThay(b.dataset.hoi)));
    }
    ganThe();
    if (o.moiGhep && window.AmThanh) setTimeout(() => AmThanh.khamPha(), 350);
    $('nDongBD').focus({ preventScroll: true });
  }

  /* ---------- Liko hỏi "tại sao?" ---------- */
  function hoiTaiPhongThay(vid) {
    if (typeof Phong !== 'undefined' && Phong.phong !== 'gs') {
      dong(); Phong.diToi('gs');
      if (Phong.phong !== 'gs') return; // đang có sự cố hay phản ứng: phong.js đã báo
      setTimeout(() => moHoi(vid), giamCD() ? 200 : 1250);
      return;
    }
    moHoi(vid);
  }
  function xao(a) { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; }
  function moHoi(vid) {
    const v = VM[vid]; if (!v || tt(v) !== 'hoi') return;
    let qi = S.hoi[vid]; if (qi == null) { qi = Math.random() < 0.5 ? 0 : 1; S.hoi[vid] = qi; luu(); }
    const q = v.hoi[qi]; let sai = 0, xong = false;
    const thuTu = xao([0, 1, 2]);
    const h = moHop(`<div class="hoi-lk"><div class="hoi-anh" id="hoiAnh" aria-hidden="true"></div><div class="hoi-than">
        <small class="hoi-nhan" style="--m:${v.mau}"><i class="ic" data-ic="${v.ic}" aria-hidden="true"></i>${esc(v.ten)}</small>
        <p class="hoi-mo">${esc(chon(TRUYEN.likoHoi))}</p><h2 id="hoiCau">${esc(q.h)}</h2></div></div>
      <div class="hoi-chon" role="group" aria-labelledby="hoiCau">${thuTu.map((k, i) => `<button class="hoi-dap" data-k="${k}"><b>${'ABC'[i]}</b><span>${esc(q.d[k])}</span></button>`).join('')}</div>
      <p class="hoi-phan" id="hoiPhan" aria-live="polite"></p>
      <div class="hang-nut" id="hoiNut"><button class="nut" id="nDongBD">Để sau</button></div>`, 'hoi-hop');
    let lk = null;
    if (typeof Liko !== 'undefined') { lk = Liko.tao($('hoiAnh')); Liko.tatCa.pop(); lk.bieuCam('suyNghi'); }
    sauDong = () => { if (!xong && sai > 0) { S.hoi[vid] = 1 - qi; luu(); } };
    h.querySelectorAll('.hoi-dap').forEach((b) => (b.onclick = () => {
      if (xong || b.disabled) return;
      if (b.dataset.k === '0') {
        xong = true; b.classList.add('dung');
        h.querySelectorAll('.hoi-dap').forEach((x) => (x.disabled = true));
        if (lk) lk.bieuCam('cuoiLon'); if (window.AmThanh) AmThanh.dung();
        const diem = sai ? 25 : 50;
        $('hoiPhan').className = 'hoi-phan dung';
        $('hoiPhan').innerHTML = `<b>${esc(chon(TRUYEN.likoDung))}</b> ${esc(q.v)} <span class="hoi-diem">+${diem} điểm lab</span>`;
        $('hoiNut').innerHTML = '<button class="tron" id="nGhep"><i class="ic" data-ic="manh" aria-hidden="true"></i>Ghép mảnh</button>';
        ghiManh(v, diem, !sai); // ghi ngay: lỡ đóng hộp bằng Esc thì mảnh vẫn được tính
        $('nGhep').onclick = () => moBanDo(v.id, { moiGhep: v.id }); $('nGhep').focus({ preventScroll: true });
      } else {
        sai++; b.classList.add('sai'); b.disabled = true;
        if (lk) lk.bieuCam(sai > 1 ? 'buon' : 'nghiNgo'); if (window.AmThanh) AmThanh.sai();
        $('hoiPhan').className = 'hoi-phan sai';
        $('hoiPhan').innerHTML = `<b>${esc(chon(TRUYEN.likoSai))}</b> Gợi ý: ${esc(q.g)}`;
      }
    }));
    h.querySelector('.hoi-dap').focus({ preventScroll: true });
  }
  function ghiManh(v, diem, lanDau) {
    if (S.manh.includes(v.id)) return;
    S.manh.push(v.id); if (lanDau) S.dung1++; delete S.hoi[v.id]; luu();
    P.G.diem += diem; P.luu(); P.capNhatSo();
    capNhat();
    if (window.CheTao) window.CheTao.kiemNV();
    const n = soManh();
    sauDong = () => {
      veVong(v.id); // ô trên tường lóe sáng khi hộp đóng
      const moc = TRUYEN.moc[n];
      noiThay(moc || v.manh, moc ? (n === 12 ? 'tuHao' : 'nghiNgo') : 'vui');
      if (n === 12 && window.CheTao) setTimeout(() => window.CheTao.noiLiko(TRUYEN.likoMoc12, 'cuoiLon', { cho: true }), 2600);
      if (n === 1 && window.CheTao) setTimeout(() => window.CheTao.noiLiko('Mảnh đầu tiên! Anh nhìn lên tường kìa, quanh đồng hồ ấy!', 'vui', { cho: true }), 2200);
    };
  }
  function noiThay(chu, bc) {
    const ph = typeof Phong !== 'undefined' ? Phong.phong : 'lab';
    if (ph === 'gs') Phong.noiGS(chu, bc, { giu: 7500 });
    else if (ph === 'lab') P.noi(chu, { bc, giu: 7000 });
    else P.toast('Thầy Vinh: ' + chu, 6000);
  }
  function vaoTram() {
    if (window.Tram && window.Tram.mo) window.Tram.mo();
    else P.toast('Trạm thử nghiệm đang được thầy dọn dẹp. Sắp mở!', 4000);
  }

  /* ---------- kiểm sau mỗi khám phá ---------- */
  // vùng vừa mở trang ở lần khám phá gần nhất: thẻ phản ứng gắn chữ "mới" lên chip vùng (thay cho thông báo nổi, bớt chữ)
  let vuaMo = new Set();
  function kiem(imLang) {
    const bao = []; let doi = false; vuaMo = new Set();
    VUNG.forEach((v) => {
      if (daKP(v) > 0 && !S.mo.includes(v.id)) { S.mo.push(v.id); doi = true; if (!imLang) vuaMo.add(v.id); }
      if (tt(v) === 'hoi' && !S.baoHoi.includes(v.id)) { S.baoHoi.push(v.id); doi = true; if (!imLang) bao.push('Liko có câu hỏi! Sang phòng thầy nhé.'); }
    });
    if (doi) luu();
    [...new Set(bao)].forEach((t, i) => setTimeout(() => P.toast(t, 4200), 2300 + i * 1300));
    capNhat();
    if (window.CheTao && !imLang) window.CheTao.kiemNV();
  }
  function capNhat(vuaGhep) {
    const s = $('soManh'); if (s) s.textContent = soManh();
    const coHoi = dangHoi().length > 0;
    const nb = $('nBanDo'); if (nb) { nb.classList.toggle('co-hoi', coHoi); nb.title = coHoi ? 'Bản đồ: Liko đang có câu hỏi' : 'Bản đồ Sphaera Chemica'; }
    const tab = document.querySelector('.cua-phong[data-phong="gs"]'); if (tab) tab.classList.toggle('co-hoi', coHoi);
    const b = $('lkHoi'); if (b) b.hidden = !coHoi;
    veVong(vuaGhep);
  }
  function xoa() { S = MAC_DINH(); luu(); capNhat(); }

  /* ---------- lời chào kể chuyện lần đầu vào phòng thầy (phong.js gọi) ---------- */
  function loiChao() {
    if (S.truyen.gt) return null;
    S.truyen.gt = 1; luu();
    if (window.CheTao) setTimeout(() => window.CheTao.noiLiko(TRUYEN.likoGS, 'cuoiLon', { cho: true }), 1200);
    goiVong(9000);
    return TRUYEN.chaoGS;
  }

  /* ---------- khởi động ---------- */
  dungVong();
  // nút "?" trên đầu Liko
  const lkK = $('likoKhung');
  if (lkK) {
    lkK.insertAdjacentHTML('beforeend', '<button class="lk-hoi" id="lkHoi" type="button" title="Liko có câu hỏi" aria-label="Liko có câu hỏi" hidden><i class="ic" data-ic="hoi" aria-hidden="true"></i></button>');
    $('lkHoi').addEventListener('click', (e) => { e.stopPropagation(); const d = dangHoi()[0]; if (d) moHoi(d.id); });
    // đang có câu hỏi thì bấm vào Liko là mở câu hỏi (chạy trước lời chuyện phiếm của che-tao.js)
    lkK.addEventListener('click', (e) => { const d = dangHoi()[0]; if (!d) return; e.stopImmediatePropagation(); moHoi(d.id); }, true);
  }
  // nút trong khung trò chuyện với Liko
  const box = $('tcChonLk');
  if (box) {
    box.insertAdjacentHTML('afterbegin', '<button class="nut nho vang" id="lkHoiNut"><i class="ic" data-ic="hoi" aria-hidden="true"></i>Câu hỏi "tại sao?"</button>');
    $('lkHoiNut').onclick = () => { const d = dangHoi()[0]; if (d) moHoi(d.id); else if (window.CheTao) window.CheTao.noiLiko(TRUYEN.likoChuaHoi, 'suyNghi'); };
  }
  const nb = $('nBanDo'); if (nb) nb.onclick = () => moBanDo();
  kiem(true);
  if (window.CheTao) window.CheTao.kiemNV();

  return { kiem, mo: moBanDo, moHoi, soManh, vungMo, dung1: () => S.dung1, vungCua, laMoi: (id) => vuaMo.has(id), coHoi: (id) => tt(VM[id]) === 'hoi', loiChao, xoa, dangHoi: () => dangHoi().map((v) => v.id), get S() { return S; } };
})();
