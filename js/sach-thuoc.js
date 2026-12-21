/* PHÒNG HÓA BÙM! — SÁCH THUỐC (gói 2, nạp sau kho.js)
   window.SachThuoc = { mo, khoa, khamPha, chaiSVG, lamTu, ghiLa, DS }
   - Sách Thuốc: "cuốn sổ cháy dở" của thầy. Mỗi thuốc chế được lần đầu phục hồi một trang.
     Số trang đọc từ THUOC (mọi thuốc có công thức, trừ Thuốc Thất Bại), không gõ cứng.
   - Cửa ải theo bậc (CUA_AI ở du-lieu-7.js): thuốc đã chế không bao giờ khóa lại; admin bỏ qua.
   - Gợi ý 3 nấc đổi bằng Điểm lab (GIA_GOI_Y). Lưu: phb:goi-y { idThuoc: nấc }, phb:mon-la [id].
   Đọc tiến độ cũ từ phb:cong-thuc (qua Phong.daLam) và CheTao.D.che; không đổi khóa cũ. */
window.SachThuoc = (() => {
  const $ = (id) => document.getElementById(id);
  const P = window.__phb;
  const docLS = (k, md) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? md : v; } catch (e) { return md; } };
  const ghiLS = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* bỏ qua */ } };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const giam = matchMedia('(prefers-reduced-motion: reduce)');
  const am = (k, ...a) => { try { if (typeof AmThanh !== 'undefined' && AmThanh[k]) AmThanh[k](...a); } catch (e) { /* không có tiếng */ } };

  /* ---------- danh sách trang ---------- */
  const CT = {}; CONG_THUC.forEach((c) => { if (c.thuoc && !CT[c.thuoc]) CT[c.thuoc] = c; });
  const DS = Object.keys(THUOC).filter((k) => k !== 'thatBai' && CT[k] && !THUOC[k].bonus).sort((a, b) => (THUOC[a].hiem || 1) - (THUOC[b].hiem || 1));
  // Gói 4: thuốc phụ (bonus: true, cần chất lạ của Máy Ngẫu Biến) nằm ở Phụ lục, không tính vào số trang chính và cửa ải
  const PHU = Object.keys(THUOC).filter((k) => THUOC[k].bonus && CT[k]).sort((a, b) => (THUOC[a].hiem || 1) - (THUOC[b].hiem || 1));
  const soTrang = (id) => (THUOC[id] && THUOC[id].bonus ? `Phụ lục ${PHU.indexOf(id) + 1}/${PHU.length}` : `Trang ${DS.indexOf(id) + 1}/${DS.length}`);
  const BAC = [...new Set(DS.map((id) => THUOC[id].hiem || 1))];
  const NL = Object.fromEntries(NGUYEN_LIEU.map((n) => [n.id, n]));
  let GOI = docLS('phb:goi-y', {});
  const LA = new Set(docLS('phb:mon-la', []));

  const admin = () => !!(window.Tram && window.Tram.laAdmin());
  const daCo = (id) => (typeof Phong !== 'undefined' && Phong.daLam(id)) || !!(window.CheTao && window.CheTao.D.che.has(id));
  const demBac = (b) => DS.filter((id) => (THUOC[id].hiem || 1) === b && daCo(id)).length;
  // Phụ lục chỉ hiện khi đã có chất lạ đầu tiên (hoặc admin): người không quay Máy Ngẫu Biến thấy sách y như cũ
  const hienPhu = () => admin() || PHU.some(daCo) || NGUYEN_LIEU.some((n) => n.la && window.CheTao && window.CheTao.coNL(n.id));
  const tongCo = () => DS.filter(daCo).length;
  const badge = (h) => `<span class="hiem h${h}">${DO_HIEM[h].ten}</span>`;
  const nhanTT = (t) => (t.nhan === 'that' ? '<span class="nhan-ct">CÓ THẬT</span>' : '<span class="nhan-kt">KHÔNG CÓ THẬT</span>');

  /* ---------- cửa ải ---------- */
  function cua(bac) {
    const c = CUA_AI[bac]; if (!c) return { mo: true };
    const co = demBac(c.bac);
    return { mo: admin() || co >= c.so, co, so: c.so, bac: c.bac, con: Math.max(0, c.so - co) };
  }
  // null = làm được; ngược lại {loi, con, ...}
  function khoa(id) {
    const t = THUOC[id]; if (!t || t.bom || admin() || daCo(id)) return null;
    const s = cua(t.hiem || 1); if (s.mo) return null;
    return Object.assign(s, { loi: `Trang bậc ${DO_HIEM[t.hiem].ten} còn niêm phong: cần thêm ${s.con} thuốc bậc ${DO_HIEM[s.bac].ten}.` });
  }

  /* ---------- gợi ý ---------- */
  const nac = (id) => (admin() || daCo(id) ? 3 : GOI[id] || 0);
  const cachLam = (c) => (c.can.length === 2 && !c.lua ? 'Ghép nhanh: kéo lọ này thả lên lọ kia, không cần lửa.' : `Nấu trong nồi${c.lua ? ', bật lửa' : ', không bật lửa'}, khuấy 3 vòng rồi múc ra chai.`);
  // Tên nguyên liệu theo mức gợi ý: mảng {ten, lo} (lo = đã lộ)
  function lamTu(id) {
    const c = CT[id]; if (!c) return null;
    const n = nac(id);
    return { nl: c.can.map((k, i) => ({ id: k, ten: NL[k] ? NL[k].ten : k, lo: n >= 2 || (n >= 1 && i === 0) })), lua: n >= 3 ? !!c.lua : null, cach: n >= 3 ? cachLam(c) : null, nac: n };
  }
  const giaNac = (id, k) => GIA_GOI_Y[k] * (THUOC[id].hiem || 1);
  const MO_TA_NAC = [null, 'lộ một nguyên liệu', 'lộ hết nguyên liệu', 'lộ cách nấu'];
  function muaGoiY(id) {
    const k = nac(id) + 1; if (k > 3) return;
    const gia = giaNac(id, k);
    if (P.G.diem < gia) { P.toast(`Cần ${gia} Điểm lab, bạn đang có ${P.G.diem}. Khám phá phản ứng ở phòng lab để có thêm điểm.`, 4500); am('sai'); return; }
    P.G.diem -= gia; P.luu(); P.capNhatSo();
    GOI[id] = k; ghiLS('phb:goi-y', GOI);
    am('ting'); veSach(id);
  }

  /* ---------- hình chai: mỗi bậc một dáng (bóng mờ đúng dáng chai) ---------- */
  const DANG = {
    ong: 'M21 22 H39 V64 a9 9 0 0 1 -18 0 Z',
    cau: 'M25 22 H35 V30 A22 22 0 1 1 25 30 Z',
    bau: 'M25 22 H35 V27 A10 10 0 0 1 37 42 A19 19 0 1 1 23 42 A10 10 0 0 1 25 27 Z',
    giot: 'M25 22 H35 V28 C48 40 54 58 46 70 C40 78 20 78 14 70 C6 58 12 40 25 28 Z',
    le: 'M25 22 H35 V30 C35 38 49 44 49 60 C49 72 41 77 30 77 C19 77 11 72 11 60 C11 44 25 38 25 30 Z',
    kim: 'M25 22 H35 V28 L53 50 L30 78 L7 50 L25 28 Z',
    sao: 'M26 22 H34 V30 L38 40 L55 42 L42 54 L46 72 L30 63 L14 72 L18 54 L5 42 L22 40 L26 30 Z'
  };
  const DANG_BAC = { 1: 'ong', 2: 'ong', 3: 'cau', 4: 'bau', 5: 'giot', 6: 'le', 7: 'kim', 8: 'sao' };
  let soClip = 0;
  function chaiSVG(id, o = {}) {
    const t = THUOC[id] || { mau: '#999', hiem: 1 };
    const p = window.PX && PX.thuoc(id);
    if (p) return `<img class="st-chai px${o.an ? ' an' : ''}" src="${p}" alt="" draggable="false">`;
    const d = DANG[DANG_BAC[t.hiem || 1]];
    if (o.an) return `<svg class="st-chai an" viewBox="0 0 60 82" aria-hidden="true"><rect x="23" y="3" width="14" height="9" rx="2.5"/><path d="${d}"/></svg>`;
    const k = 'stc' + (++soClip);
    return `<svg class="st-chai" viewBox="0 0 60 82" aria-hidden="true"><defs><clipPath id="${k}"><path d="${d}"/></clipPath></defs>
<path d="${d}" fill="#fdf6e4" fill-opacity=".28"/><rect x="0" y="44" width="60" height="40" fill="${t.mau}" clip-path="url(#${k})"/><path d="M0 44 q15 -4 30 0 t30 0" stroke="#fff" stroke-opacity=".45" stroke-width="1.5" fill="none" clip-path="url(#${k})"/>
<path d="${d}" fill="none" stroke="#2a1c12" stroke-width="2.4" stroke-linejoin="round"/><path d="M20 50 q-2 10 3 18" stroke="#fff" stroke-opacity=".55" stroke-width="2.2" fill="none" stroke-linecap="round"/>
<rect x="23" y="3" width="14" height="10" rx="2.5" fill="#b9814e" stroke="#2a1c12" stroke-width="2"/><path d="M24 22 h12" stroke="#2a1c12" stroke-width="2.4"/></svg>`;
  }

  /* ---------- lớp Sách ---------- */
  let lop = null, dangChon = null;
  function taoLop() {
    lop = document.createElement('div'); lop.className = 'st-lop'; lop.hidden = true;
    lop.setAttribute('role', 'dialog'); lop.setAttribute('aria-modal', 'true'); lop.setAttribute('aria-label', 'Sách Thuốc');
    lop.innerHTML = `<div class="st-sach"><header class="st-dau"><div class="st-tieu"><b>Sách Thuốc</b><small id="stPhu"></small><div class="st-thanh lon"><i id="stThanh"></i></div></div><button class="nut st-dong" type="button">Đóng</button></header>
<div class="st-than"><div class="st-trai" id="stTrai"></div><aside class="st-trang" id="stTrang" aria-live="polite"></aside></div></div>`;
    document.body.appendChild(lop);
    lop.querySelector('.st-dong').onclick = dong;
    lop.addEventListener('click', (e) => {
      if (e.target === lop) return dong();
      const o = e.target.closest('[data-st]'); if (o) { veSach(o.dataset.st, true); $('stTrang').scrollTop = 0; return; }
      const m = e.target.closest('[data-mua]'); if (m) return muaGoiY(m.dataset.mua);
      const hu = e.target.closest('[data-hu]'); if (hu && window.HieuUng) return window.HieuUng.chay(hu.dataset.hu, { xemLai: true });
      if (e.target.closest('[data-ve-sach]')) { lop.querySelector('.st-sach').classList.remove('co-chon'); return; }
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && lop && !lop.hidden) dong(); });
  }
  function mo(id) {
    if (!lop) taoLop();
    if (window.Kho && window.Kho.dangMo()) window.Kho.dong(true);
    lop.hidden = false; document.body.classList.add('kho-mo');
    veSach(id || dangChon || DS.find((x) => !daCo(x)) || DS[0], !!id);
    lop.querySelector('.st-dong').focus({ preventScroll: true });
  }
  function dong() { if (!lop) return; lop.hidden = true; document.body.classList.remove('kho-mo'); }

  function oHTML(id, so) {
    const t = THUOC[id], co = daCo(id) || admin(), kh = khoa(id);
    return `<button class="st-o ${co ? 'co' : 'chua'}${kh ? ' khoa' : ''}${id === dangChon ? ' chon' : ''}" data-st="${id}" style="--h:${DO_HIEM[t.hiem || 1].mau}" aria-label="Trang ${so}: ${co ? esc(t.ten) : 'chưa phục hồi'}">${chaiSVG(id, { an: !co })}<span class="st-ten">${co ? esc(t.ten.replace(/^Thuốc /, '')) : '???'}</span><small class="st-so">${so}</small></button>`;
  }
  function veSach(id, moChon) {
    if (!lop) return;
    if (id) dangChon = id;
    const n = tongCo(), ad = admin();
    $('stPhu').innerHTML = `Cuốn sổ cháy dở của thầy Vinh. Mỗi thuốc em chế được phục hồi một trang. <b>${n}/${DS.length}</b> trang${ad ? ' · <span class="st-ad">Admin: thấy đủ sách</span>' : ''}`;
    $('stThanh').style.width = (n / DS.length * 100) + '%';
    let so = 0;
    const chuong = BAC.map((b) => {
      const ds = DS.filter((x) => (THUOC[x].hiem || 1) === b), c = cua(b);
      const niem = c.mo ? '' : `<div class="st-niem"><span class="st-sap" aria-hidden="true"></span><div><b>Niêm phong</b><small>Còn ${c.con} thuốc bậc ${DO_HIEM[c.bac].ten} nữa để mở chương này</small><div class="st-thanh"><i style="width:${c.co / c.so * 100}%"></i></div></div></div>`;
      return `<section class="st-chuong${c.mo ? '' : ' niem'}" style="--h:${DO_HIEM[b].mau}"><h3>${badge(b)} <small>${ds.filter(daCo).length}/${ds.length}</small></h3>${niem}<div class="st-luoi">${ds.map((x) => oHTML(x, ++so)).join('')}</div></section>`;
    }).join('');
    const daTim = MON_LA.filter((m) => LA.has(m.id));
    const le = `<section class="st-le"><h3>Ghi chú bên lề <small>${daTim.length}/${MON_LA.length} món lạ</small></h3><p>Món không có trong sách, chỉ gặp khi ghép bừa ở bàn ghép nhanh.</p><div class="st-la">${daTim.map((m) => `<span class="st-la-o" style="--m:${m.mau}"><i></i>${esc(m.ten)}</span>`).join('')}${'<span class="st-la-o an"><i></i>?</span>'.repeat(MON_LA.length - daTim.length)}</div></section>`;
    const phuLuc = PHU.length && hienPhu() ? `<section class="st-chuong st-phu-luc" style="--h:#8b5cf6"><h3>Phụ lục <small>${PHU.filter(daCo).length}/${PHU.length} · thuốc từ chất lạ của Máy Ngẫu Biến, không tính vào sách chính</small></h3><div class="st-luoi">${PHU.map((x, i) => oHTML(x, 'P' + (i + 1))).join('')}</div></section>` : '';
    const trai = $('stTrai'), cuon = trai.scrollTop;
    trai.innerHTML = chuong + phuLuc + le; trai.scrollTop = cuon;
    $('stTrang').innerHTML = trangHTML(dangChon);
    if (moChon) lop.querySelector('.st-sach').classList.add('co-chon');
    if (moChon) { const o = trai.querySelector(`[data-st="${dangChon}"]`); if (o) o.scrollIntoView({ block: 'nearest' }); }
  }
  function trangHTML(id) {
    const t = THUOC[id], so = DS.indexOf(id) + 1, co = daCo(id) || admin(), kh = khoa(id), l = lamTu(id), h = t.hiem || 1;
    const dau = `<button class="nut nho st-ve" data-ve-sach type="button">‹ Về mục lục</button><div class="st-hinh" style="--h:${DO_HIEM[h].mau}">${chaiSVG(id, { an: !co })}</div><small class="st-trang-so">${soTrang(id)}${co ? '' : ' · cháy dở'}</small>`;
    const cd = CAU_DO[id] ? `<p class="st-cau-do">${co ? 'Câu đố đã giải: ' : ''}«${esc(CAU_DO[id])}»</p>` : '';
    const nlHTML = l.nl.map((x) => `<span class="the-coc${x.lo ? '' : ' st-an'}">${x.lo ? esc(x.ten) + (window.CheTao && !window.CheTao.coNL(x.id) ? ' <i class="ic" data-ic="khoa" aria-label="chưa mở"></i>' : '') : '???'}</span>`).join(' + ');
    if (co) {
      const bh = [].concat(t.bh || []).filter(Boolean);
      return `${dau}<h3 class="st-ten-lon">${esc(t.ten)}</h3><p>${badge(h)} ${nhanTT(t)}${daCo(id) ? ' <span class="da-lam">✓ đã chế</span>' : ''}</p>
${t.noi && t.noi[0] ? `<blockquote class="st-noi">${esc(t.noi[0])}<small>Mr. Vinh Messi, sau khi uống</small></blockquote>` : ''}${cd}
${h >= 5 && window.HieuUng ? `<button class="nut nho st-xem-lai" data-hu="${id}" type="button">✦ Xem lại hiệu ứng bậc ${DO_HIEM[h].ten}</button>` : ''}
<p><b>Làm từ:</b> ${nlHTML}${CT[id].lua ? ' <span class="the-coc lua">+ lửa</span>' : ''}</p><p><b>Cách làm:</b> ${cachLam(CT[id])}</p>${bh.length > 1 ? `<p><b>Biến hình kết hợp:</b> ${bh.length} kiểu cùng lúc</p>` : ''}${t.that ? `<p class="st-that">${esc(t.that)}</p>` : ''}`;
    }
    const niem = kh ? `<div class="st-niem nho"><span class="st-sap" aria-hidden="true"></span><div><b>Chương còn niêm phong</b><small>Cần thêm ${kh.con} thuốc bậc ${DO_HIEM[kh.bac].ten}. Biết công thức trước cũng được, nhưng chỉ chế được khi mở niêm phong.</small></div></div>` : '';
    const k = l.nac + 1;
    const nut = k <= 3 ? `<button class="nut st-mua" data-mua="${id}" type="button" ${P.G.diem < giaNac(id, k) ? 'aria-disabled="true"' : ''}>Gợi ý nấc ${k}: ${MO_TA_NAC[k]} · ${giaNac(id, k)} Điểm lab</button><small class="st-diem">Bạn đang có ${P.G.diem} Điểm lab.</small>` : '<small class="st-diem">Đã mở hết gợi ý. Giờ thì chế thôi!</small>';
    const phuChu = t.bonus ? '<p class="st-phu-chu">Thuốc phụ: cần chất lạ chỉ có từ Máy Ngẫu Biến (rương Hộp Máy trên bàn thầy). Không bắt buộc cho truyện.</p>' : '';
    return `${dau}<h3 class="st-ten-lon">???</h3><p>${badge(h)} <span class="nhan-kt">KHÔNG CÓ THẬT</span></p>${cd}${phuChu}${niem}
<div class="st-goi"><b>Gợi ý đã mở (${l.nac}/3)</b><p>Làm từ: ${nlHTML}</p>${l.cach ? `<p>Cách làm: ${l.cach}</p>` : ''}${nut}</div>`;
  }

  /* ---------- món lạ ---------- */
  function ghiLa(id) { const moi = !LA.has(id); LA.add(id); ghiLS('phb:mon-la', [...LA]); demNut(); return moi; }

  /* ---------- màn khám phá lần đầu ---------- */
  let kp = null;
  // Thuốc bậc 5–8: chạy hiệu ứng riêng (js/hieu-ung.js) trước, rồi mới hiện thẻ trang mới
  function khamPha(id, g) {
    if (window.HieuUng && window.HieuUng.coHieuUng(id)) { window.HieuUng.chay(id).then(() => theKhamPha(id, g)); return; }
    theKhamPha(id, g);
  }
  function theKhamPha(id, g) {
    const t = THUOC[id]; if (!t) return;
    const so = DS.indexOf(id) + 1, h = t.hiem || 1;
    const moChuong = admin() || t.bonus ? [] : Object.entries(CUA_AI).filter(([, c]) => c.bac === h && demBac(h) === c.so).map(([b]) => +b);
    if (kp) kp.remove();
    kp = document.createElement('div'); kp.className = 'st-kp' + (h >= 5 ? ' cao' : ''); kp.style.setProperty('--h', DO_HIEM[h].mau); kp.style.setProperty('--m', t.mau);
    kp.setAttribute('role', 'dialog'); kp.setAttribute('aria-modal', 'true'); kp.setAttribute('aria-label', 'Trang mới phục hồi: ' + t.ten);
    kp.innerHTML = `<div class="st-kp-the"><div class="st-kp-tia" aria-hidden="true"></div><small class="st-kp-moc">${t.bonus ? `PHỤ LỤC ${PHU.indexOf(id) + 1}` : `TRANG ${so}`} ĐÃ PHỤC HỒI</small>
<div class="st-kp-chai">${chaiSVG(id)}</div><b class="st-kp-ten">${esc(t.ten)}</b><p>${badge(h)} ${nhanTT(t)}</p>
${CAU_DO[id] ? `<p class="st-cau-do">Câu đố đã giải: «${esc(CAU_DO[id])}»</p>` : ''}
${moChuong.map((b) => `<p class="st-kp-mo">Mở niêm phong chương bậc <b>${DO_HIEM[b].ten}</b>!</p>`).join('')}
<small class="st-kp-phu">${g ? g + ' g, đã cho vào túi đồ.' : ''} Sách Thuốc: đã phục hồi ${tongCo()}/${DS.length} trang.</small>
<div class="st-kp-nut"><button class="nut" data-kp="sach" type="button">Xem trong Sách</button><button class="tron" data-kp="tiep" type="button">Chế tiếp</button></div></div>`;
    document.body.appendChild(kp);
    const tat = () => { if (kp) { kp.remove(); kp = null; } };
    kp.addEventListener('click', (e) => { const b = e.target.closest('[data-kp]'); if (b && b.dataset.kp === 'sach') { tat(); mo(id); } else if (b || e.target === kp) tat(); });
    kp.addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.stopPropagation(); tat(); } });
    kp.querySelector('[data-kp="tiep"]').focus({ preventScroll: true });
    am('khamPha');
    demNut();
  }

  /* ---------- nút mở Sách ---------- */
  function demNut() { document.querySelectorAll('.st-dem').forEach((e) => { e.textContent = `${tongCo()}/${DS.length}`; }); }
  const xSo = $('xSo');
  if (xSo) {
    xSo.insertAdjacentHTML('beforebegin', '<button class="nut ic-nut co-chu vang" id="xSach" title="Sách Thuốc" aria-label="Sách Thuốc"><i class="ic" data-ic="cuon" aria-hidden="true"></i><span class="nhan-nut">Sách <span class="st-dem"></span></span></button>');
    $('xSach').onclick = () => mo();
  }
  const menu = document.querySelector('.so-tay');
  if (menu) {
    const b = document.createElement('button'); b.className = 'nut ic-nut'; b.id = 'nSach'; b.title = 'Sách Thuốc';
    b.innerHTML = '<i class="ic" data-ic="cuon" aria-hidden="true"></i><span class="chu-muc">Sách Thuốc</span>';
    b.onclick = () => { menu.hidden = true; mo(); };
    const cay = $('nCay'); menu.insertBefore(b, cay || null);
  }
  demNut();

  return { mo, dong, khoa, khamPha, chaiSVG, lamTu, ghiLa, cua, DS, PHU, hienPhu, daCo, get dangMo() { return !!lop && !lop.hidden; } };
})();
