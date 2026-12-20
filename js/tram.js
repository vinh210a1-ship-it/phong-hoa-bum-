/* =========================================================================
   PHÒNG HÓA BÙM! — GÓI 4: TRẠM THỬ NGHIỆM + BOM BÙM SA HOÀNG (bom HƯ CẤU)
   window.Tram = { mo, dong, daMo, laAdmin }
   - Người chơi: Trạm mở khi ghép đủ 12 mảnh bản đồ (ban-do.js gọi Tram.mo()), sau đó có nút "Trạm" trên thanh phòng.
     Nổ cần 1 Bom Bùm Sa Hoàng trong túi (chế ở Xưởng, dữ liệu ở du-lieu-6.js).
   - Admin: bấm 5 lần vào chữ PHÒNG HÓA BÙM trên đầu trang → nhập mã. Khóa NHẸ (game chạy hết trên trình duyệt,
     chỉ lưu mã đã băm, không có máy chủ), đủ để người chơi thường không vào nhầm.
   - Màn nổ vẽ bằng canvas: cụm mây là ảnh mềm vẽ sẵn, mũ nấm là một vòng xuyến cuộn (trên đi ra, ngoài đi xuống,
     dưới đi vào, giữa đi lên), thân là bụi bị hút lên, vành mây quanh thân, sóng bụi chạy trên tuyết tới boongke.
     Thời gian bị nén cho dễ xem (thẻ "Ngoài đời" nói rõ).
   - Nút "Giảm chớp" (nhớ trong máy, mặc định theo prefers-reduced-motion): chớp mềm, không rung.
   ========================================================================= */
window.Tram = (() => {
  const $ = (id) => document.getElementById(id);
  const P = window.__phb || {};
  const docLS = (k, md) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? md : v; } catch (e) { return md; } };
  const ghiLS = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* không lưu được thì vẫn chơi */ } };
  const toast = (c, ms) => (P.toast ? P.toast(c, ms) : null);
  const am = (ten, ...a) => { try { if (typeof AmThanh !== 'undefined' && AmThanh[ten]) AmThanh[ten](...a); } catch (e) { /* âm thanh không bắt buộc */ } };
  const giamHT = () => !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  const ic = (k) => `<i class="ic" data-ic="${k}" aria-hidden="true"></i>`;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const chon = (a) => a[Math.floor(Math.random() * a.length)];
  const mb32 = (a) => () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const kep = (x, a, b) => Math.min(b, Math.max(a, x));
  const ra = (a, b, t) => kep((t - a) / (b - a), 0, 1);
  const ez = (a, b, t) => { const x = ra(a, b, t); return x * x * (3 - 2 * x); };
  const ezRa = (a, b, t) => 1 - (1 - ra(a, b, t)) ** 3;

  /* ---------- trạng thái lưu ---------- */
  const ST = Object.assign({ mo: false, no: 0, giam: null, daCanh: false }, docLS('phb:tram', {}));
  if (ST.giam == null) ST.giam = giamHT();
  const luu = () => ghiLS('phb:tram', ST);
  const soManh = () => (window.BanDo && window.BanDo.soManh ? window.BanDo.soManh() : 0);

  /* =================== 1. KHÓA ADMIN =================== */
  const MA = '6pwoxvsn8n'; // cyrb53('phb-tram:' + mã, 1961) dạng cơ số 36; mã KHÔNG nằm trong mã nguồn
  const bam = (s) => {
    let h1 = 0xdeadbeef ^ 1961, h2 = 0x41c6ce57 ^ 1961; const str = 'phb-tram:' + s;
    for (let i = 0, ch; i < str.length; i++) { ch = str.charCodeAt(i); h1 = Math.imul(h1 ^ ch, 2654435761); h2 = Math.imul(h2 ^ ch, 1597334677); }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507); h1 ^= Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507); h2 ^= Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36);
  };
  let admin = docLS('phb:admin', '') === MA;
  let sai = 0, khoaDen = 0;

  function chenNut() {
    const nutDau = document.querySelector('.app .nut-dau'), nAm = $('nAm');
    if (nutDau && !$('nAdmin')) {
      nutDau.insertAdjacentHTML(nAm && nAm.parentElement === nutDau ? 'beforeend' : 'beforeend', `<button class="nut ic-nut nut-admin" id="nAdmin" title="Admin" aria-label="Admin" hidden>${ic('khoa')}</button>`);
      if (nAm && nAm.parentElement === nutDau) nutDau.insertBefore($('nAdmin'), nAm);
      $('nAdmin').onclick = () => moAdmin();
    }
    const nav = document.querySelector('.app .dieu-huong');
    if (nav && !$('nTram')) {
      const cuoi = [...nav.querySelectorAll('.cua-phong')].pop();
      const html = `<button class="cua-phong cua-tram" id="nTram" title="Trạm thử nghiệm" hidden>${ic('nam')}<span>Trạm</span></button>`;
      if (cuoi) cuoi.insertAdjacentHTML('afterend', html); else nav.insertAdjacentHTML('afterbegin', html);
      $('nTram').onclick = () => mo();
    }
    capNhat();
  }
  function capNhat() {
    const a = $('nAdmin'); if (a) a.hidden = !admin;
    const t = $('nTram'); if (t) t.hidden = !(admin || ST.mo || soManh() >= 12);
    if (dung1) veO();
  }
  // cử chỉ ẩn: bấm 5 lần vào logo trong 4 giây
  let bamLogo = [];
  function ganCuChi() {
    const lg = document.querySelector('.app .dau .logo'); if (!lg) return;
    lg.addEventListener('click', () => {
      const bay = Date.now(); bamLogo = bamLogo.filter((x) => bay - x < 4000); bamLogo.push(bay);
      if (bamLogo.length >= 5) { bamLogo = []; moAdmin(); }
    });
  }
  function hopAD() {
    let m = $('manAD');
    if (!m) {
      document.body.insertAdjacentHTML('beforeend', '<div class="man man-ad" id="manAD" hidden><div class="hop ad-hop" id="hopAD" role="dialog" aria-modal="true" aria-labelledby="adTieu"></div></div>');
      m = $('manAD');
      m.addEventListener('click', (e) => { if (e.target === m) dongAD(); });
      m.addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.stopPropagation(); dongAD(); } });
    }
    return m;
  }
  let truocAD = null;
  function dongAD() { const m = $('manAD'); if (m) m.hidden = true; if (truocAD && truocAD.focus) truocAD.focus({ preventScroll: true }); }
  function moAdmin() {
    truocAD = document.activeElement;
    const m = hopAD(), h = $('hopAD'); m.hidden = false;
    if (!admin) {
      h.innerHTML = `<h2 id="adTieu">${ic('khoa')} Admin</h2>
        <form class="ad-form" id="adForm" autocomplete="off"><input id="adPin" type="password" inputmode="numeric" maxlength="12" aria-label="Mã admin" placeholder="••••••"><button class="tron" type="submit">Mở</button></form>
        <p class="ad-loi" id="adLoi" aria-live="assertive"></p><p class="ad-dong"><button class="nut nho" id="adDong">Đóng</button></p>`;
      $('adDong').onclick = dongAD;
      $('adForm').onsubmit = (e) => {
        e.preventDefault();
        const o = $('adPin'), loi = $('adLoi');
        if (Date.now() < khoaDen) { loi.textContent = `Thử lại sau ${Math.ceil((khoaDen - Date.now()) / 1000)} giây.`; return; }
        if (bam(o.value.trim()) === MA) {
          admin = true; ghiLS('phb:admin', MA); sai = 0; capNhat(); am('khamPha'); moAdmin(); toast('Đã bật chế độ admin.', 3000); return;
        }
        sai++; o.value = ''; am('sai');
        h.classList.remove('lac'); void h.offsetWidth; h.classList.add('lac');
        if (sai >= 5) { khoaDen = Date.now() + 60000; sai = 0; loi.textContent = 'Sai 5 lần. Khóa 60 giây.'; } else loi.textContent = 'Sai mã.';
      };
      setTimeout(() => $('adPin') && $('adPin').focus(), 30);
      return;
    }
    h.innerHTML = `<h2 id="adTieu">${ic('khoa')} Admin</h2>
      <div class="ad-ds">
        <button class="nut" data-ad="tram">${ic('nam')}Vào Trạm thử nghiệm</button>
        <button class="nut" data-ad="bom">${ic('tui')}Bỏ 1 bom vào túi</button>
        <button class="nut" data-ad="nl">${ic('noi')}Mở nguyên liệu chế bom</button>
        <button class="nut" data-ad="het">${ic('noi')}Mở toàn bộ thuốc</button>
        <button class="nut" data-ad="tuiHet">${ic('tui')}Bỏ mỗi loại thuốc 1 lọ vào túi</button>
        <button class="nut" data-ad="banhRang">${ic('sao')}Cho 100 bánh răng (Máy Ngẫu Biến)</button>
        <button class="nut" data-ad="dongCo">${ic('sao')}Mở cả 10 động cơ</button>
        <button class="nut" data-ad="tat">${ic('khoa')}Tắt admin</button>
      </div><p class="ad-dong"><button class="nut nho" id="adDong">Đóng</button></p>`;
    $('adDong').onclick = dongAD;
    h.querySelectorAll('[data-ad]').forEach((b) => (b.onclick = () => {
      const k = b.dataset.ad;
      if (k === 'tram') { dongAD(); mo({ admin: true }); }
      else if (k === 'bom') { if (typeof Phong !== 'undefined') { Phong.themTui({ loai: 'thuoc', thuoc: 'bomSaHoang', g: 1 }); toast('Đã bỏ 1 Bom Bùm Sa Hoàng vào túi đồ.', 3000); veO(); } }
      else if (k === 'nl') { const n = moNguyenLieuBom(true); toast(n ? `Đã mở ${n} nguyên liệu. Vào Xưởng nấu chuỗi bom.` : 'Nguyên liệu chế bom đã mở hết rồi.', 3500); }
      else if (k === 'het') { const n = moHetThuoc(); toast(n.nl || n.ct ? `Đã mở ${n.nl} nguyên liệu và ${n.ct} công thức. Vào Xưởng nấu được mọi thuốc.` : 'Mọi nguyên liệu và công thức đã mở rồi.', 4000); }
      else if (k === 'tuiHet') { const n = boHetThuocVaoTui(); toast(`Đã bỏ ${n} lọ thuốc vào túi đồ.`, 3000); veO(); }
      else if (k === 'banhRang') { if (window.NgauBien) { const n = window.NgauBien.admin.banhRang(100); toast(`Đã cho 100 bánh răng đồng. Đang có ${n}.`, 3000); } }
      else if (k === 'dongCo') { if (window.NgauBien) { const n = window.NgauBien.admin.moHetDongCo(); toast(n ? `Đã mở ${n} động cơ. Xem ở Máy Ngẫu Biến, ngăn Động cơ.` : 'Cả 10 động cơ đã có rồi.', 3500); } }
      else if (k === 'tat') { admin = false; ghiLS('phb:admin', ''); capNhat(); dongAD(); toast('Đã tắt chế độ admin.', 2500); }
    }));
    setTimeout(() => { const b = h.querySelector('[data-ad]'); if (b) b.focus(); }, 30);
  }
  // Admin (tatCa): mở mọi thứ chuỗi bom MỚI cần (nguyên liệu thô + món tự chế cũ như Bột sét), để nấu thẳng 5 món mới.
  // Người chơi (tatCa=false, lần đầu vào Trạm): chỉ mở 3 món thô dành cho Trạm.
  // Admin: mở mọi nguyên liệu (thô mở dần + bán thành phẩm, tinh chất) và mọi công thức, để nấu được tất cả thuốc. Không đổi định dạng lưu.
  function moHetThuoc() {
    let nl = 0, ct = 0;
    if (window.CheTao) NGUYEN_LIEU.forEach((x) => { if ((x.mo || x.che) && !window.CheTao.coNL(x.id) && window.CheTao.moNL(x.id, 'che')) nl++; });
    if (typeof Phong !== 'undefined' && Phong.moHetCongThuc) { ct = Phong.moHetCongThuc(); Phong.veNguyenLieu(); }
    return { nl, ct };
  }
  // Admin: bỏ vào túi mỗi loại thuốc một lọ (trừ bom, đã có nút riêng).
  function boHetThuocVaoTui() {
    if (typeof Phong === 'undefined') return 0;
    let n = 0; Object.keys(THUOC).forEach((id) => { if (THUOC[id].bom) return; Phong.themTui({ loai: 'thuoc', thuoc: id, g: 20 }); n++; });
    return n;
  }
  function moNguyenLieuBom(tatCa) {
    if (!window.CheTao) return 0;
    const ct = {}; CONG_THUC.forEach((c) => { const k = c.vat || c.thuoc; if (!ct[k]) ct[k] = c; });
    const moi = new Set(['bomSaHoang', ...CHE_BOM.map((b) => b.id)]), can = new Set(), xet = new Set();
    const di = (id) => { if (xet.has(id)) return; xet.add(id); if (moi.has(id) && ct[id]) ct[id].can.forEach(di); else can.add(id); };
    di('bomSaHoang');
    let n = 0;
    NGUYEN_LIEU.forEach((x) => {
      if (!can.has(x.id) || window.CheTao.coNL(x.id)) return;
      if (!tatCa && !(x.mo && x.mo.tram)) return;
      if (window.CheTao.moNL(x.id, tatCa ? 'che' : 'tu')) n++;
    });
    if (tatCa && n && typeof Phong !== 'undefined') Phong.veNguyenLieu();
    return n;
  }

  /* =================== 2. DỰNG CẢNH =================== */
  let dung1 = false, GS = null, LK = null, truocMo = null;
  const CT = { kinh: false, quay: false, cafe: false };
  const TEN_CT = { kinh: ['mat', 'Kính'], quay: ['mayQuay', 'Máy quay'], cafe: ['cafe', 'Cà phê'] };
  function dung() {
    if (dung1) return; dung1 = true;
    document.body.insertAdjacentHTML('beforeend', `
<div class="tram" id="tram" role="dialog" aria-modal="true" aria-labelledby="tramTieu" hidden>
  <div class="tram-dau">
    <h2 id="tramTieu">${ic('nam')}<span>Trạm thử nghiệm</span></h2>
    <span class="tram-ad" id="tramAD" hidden>ADMIN</span>
    <div class="tram-nut">
      <button class="nut ic-nut" id="tGiam" aria-pressed="false" title="Giảm chớp, giảm rung">${ic('chop')}<span class="an-chu">Giảm chớp</span></button>
      <button class="nut ic-nut" id="tDoi" title="Ngoài đời">${ic('so')}<span class="an-chu">Ngoài đời</span></button>
      <button class="nut ic-nut" id="tPX" title="Góc phóng xạ">${ic('phongXa')}<span class="an-chu">Phóng xạ</span></button>
      <button class="nut ic-nut" id="tRoi" title="Rời Trạm" aria-label="Rời Trạm">${ic('cua')}</button>
    </div>
  </div>
  <div class="tram-rung" id="tramRung">
    <div class="tram-san" id="tramSan"><canvas id="tramCv" role="img" aria-label="Cửa kính dày của boongke nhìn ra bãi thử phủ tuyết ban đêm."></canvas></div>
    <div class="tram-ban" id="tramBan">
      <div class="tb-nguoi tb-gs" id="tbGS"></div>
      <div class="tb-giua">
        <div class="tb-hang">
          <div class="tb-cong" role="group" aria-label="Công tắc an toàn">${Object.keys(CT).map((k) => `<button class="cong-tac" data-ct="${k}" aria-pressed="false" title="${TEN_CT[k][1]}"><span class="ct-den"></span><span class="ct-can" aria-hidden="true"></span>${ic(TEN_CT[k][0])}<span class="ct-chu">${TEN_CT[k][1]}</span></button>`).join('')}</div>
          <div class="tb-dem" title="Đếm ngược"><span class="nixie" id="tDem" aria-hidden="true">--</span></div>
        </div>
        <div class="tb-hang">
          <button class="tb-o" id="tO" title="Ổ bom"><span class="o-bom" aria-hidden="true"></span><span class="o-chu" id="tOChu">Trống</span></button>
          <div class="tb-do" id="tbDo">
            <button class="nut-do" id="tNo" aria-label="Nút đỏ" tabindex="-1"><span>BÙM</span></button>
            <button class="nap" id="tNap" aria-label="Mở nắp nút đỏ" aria-expanded="false"></button>
          </div>
          <button class="nut nho tb-huy" id="tHuy" hidden>Hủy</button>
          <button class="nut nho tb-lai" id="tLai" hidden>${ic('phim')}Xem lại</button>
        </div>
      </div>
      <div class="tb-cafe" id="tbCafe" aria-hidden="true"><svg viewBox="0 0 80 60"><ellipse class="vung-cafe" cx="40" cy="55" rx="34" ry="5"/><g class="coc"><path d="M24 22h26v20a8 8 0 0 1-8 8H32a8 8 0 0 1-8-8z" fill="#efe3c6" stroke="#2a1a0e" stroke-width="2"/><path d="M50 27h4a5 5 0 0 1 0 10h-4" fill="none" stroke="#2a1a0e" stroke-width="2"/><ellipse cx="37" cy="23" rx="12" ry="2.6" fill="#5a3418"/><path class="hoi-cafe" d="M31 16c-2-3 2-5 0-8M38 16c-2-3 2-5 0-8M45 16c-2-3 2-5 0-8" fill="none" stroke="#f0e2c4" stroke-width="1.6" stroke-linecap="round"/></g></svg></div>
      <div class="tb-nguoi tb-lk" id="tbLK"><span class="sao-ngat" aria-hidden="true"><b>✦</b><b>✦</b><b>✦</b></span></div>
      <div class="tram-loi" id="tramLoi" aria-live="polite"><small id="tramLoiAi"></small><span id="tramLoiChu"></span></div>
    </div>
    <div class="tram-chop" id="tramChop" aria-hidden="true"></div>
  </div>
  <section class="tram-ngan" id="tramNgan" hidden aria-labelledby="nganTieu"></section>
  <span class="an-chu" id="tramSR" aria-live="polite"></span>
</div>`);
    cv = $('tramCv'); cx = cv.getContext('2d');
    lop = document.createElement('canvas'); lx = lop.getContext('2d');
    SP = [1, 2, 3, 4, 5].map(taoSprite); REM = taoRem();
    if (typeof GiaoSu !== 'undefined') { GS = GiaoSu.tao($('tbGS'), { ghi: (bc) => P.ghiBC && P.ghiBC(bc) }); const i = GiaoSu.tatCa.indexOf(GS); if (i >= 0) GiaoSu.tatCa.splice(i, 1); }
    if (typeof Liko !== 'undefined') { LK = Liko.tao($('tbLK')); const i = Liko.tatCa.indexOf(LK); if (i >= 0) Liko.tatCa.splice(i, 1); }
    // nút đầu
    $('tGiam').onclick = () => { ST.giam = !ST.giam; luu(); $('tGiam').setAttribute('aria-pressed', String(ST.giam)); toast(ST.giam ? 'Giảm chớp, giảm rung: BẬT' : 'Giảm chớp, giảm rung: TẮT', 2200); };
    $('tGiam').setAttribute('aria-pressed', String(ST.giam));
    $('tDoi').onclick = () => moNgan('doi');
    $('tPX').onclick = () => moNgan('px');
    $('tRoi').onclick = () => dong();
    // bàn điều khiển
    document.querySelectorAll('#tramBan [data-ct]').forEach((b) => (b.onclick = () => {
      if (!ranh()) return;
      const k = b.dataset.ct; CT[k] = !CT[k]; b.setAttribute('aria-pressed', String(CT[k])); am('cong');
      if (CT[k]) noi('gs', TRAM.congTac[k], k === 'cafe' ? 'tuHao' : 'binhThuong');
    }));
    $('tNap').onclick = () => {
      if (!ranh()) return;
      const d = $('tbDo'), mo2 = !d.classList.contains('mo');
      if (mo2 && !Object.values(CT).every(Boolean)) { noi('gs', TRAM.thieuCongTac, 'nghiNgo'); nhayCongTac(); return; }
      if (mo2 && TT.trang === 'no') veLaiCanh();
      d.classList.toggle('mo', mo2); $('tNap').setAttribute('aria-expanded', String(mo2)); $('tNap').setAttribute('aria-label', mo2 ? 'Đóng nắp nút đỏ' : 'Mở nắp nút đỏ');
      $('tNo').tabIndex = mo2 ? 0 : -1; am('cong');
      if (mo2) {
        noi('gs', TRAM.moNap, 'soHai');
        if (!ST.daCanh && !ST.giam) { ST.daCanh = true; luu(); setTimeout(() => toast('Có chớp sáng mạnh và rung màn hình. Cần thì bấm "Giảm chớp" ở trên.', 5000), 400); }
        setTimeout(() => $('tNo').focus({ preventScroll: true }), 50);
      }
    };
    $('tNo').onclick = bamNutDo;
    $('tHuy').onclick = huy;
    $('tLai').onclick = xemLai;
    $('tO').onclick = () => { if (!ranh()) return; const n = demBom(); if (n) noi('gs', TRAM.coBom, 'vui'); else if (admin) noi('gs', TRAM.admin, 'tuHao'); else noi('gs', chon(TRAM.chuaBom) + ' Công thức: Tinh chất Sa Hoàng + Tinh chất Phượng Hoàng + lửa.', 'nghiNgo', 7000); };
    // phím
    $('tram').addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      e.stopPropagation();
      if (!$('tramNgan').hidden) dongNgan(); else if (TT.trang === 'dem') huy(); else dong();
    });
    window.addEventListener('resize', () => { if (dangMo) { hinh(); } });
  }
  function nhayCongTac() { document.querySelectorAll('#tramBan [data-ct]').forEach((b) => { if (b.getAttribute('aria-pressed') !== 'true') { b.classList.remove('nhay'); void b.offsetWidth; b.classList.add('nhay'); } }); }

  /* ---------- lời thoại ---------- */
  let henLoi = 0, henMieng = 0;
  function noi(ai, chu, bc, giu = 4600) {
    const l = $('tramLoi'); if (!l) return;
    $('tramLoiAi').textContent = ai === 'lk' ? 'Liko' : 'Mr. Vinh Messi';
    $('tramLoiChu').textContent = chu;
    l.classList.toggle('lk', ai === 'lk'); l.classList.remove('hien'); void l.offsetWidth; l.classList.add('hien');
    const ins = ai === 'lk' ? LK : GS;
    if (ins) { if (bc) ins.bieuCam(bc); ins.noi(true); clearTimeout(henMieng); henMieng = setTimeout(() => { GS && GS.noi(false); LK && LK.noi(false); }, Math.min(2600, 500 + chu.length * 35)); }
    for (let i = 0; i < Math.min(7, Math.ceil(chu.length / 6)); i++) setTimeout(() => am('noi', ai === 'lk' ? 1.6 : 1), i * 95);
    clearTimeout(henLoi); henLoi = setTimeout(() => l.classList.remove('hien'), giu);
  }
  const sr = (c) => { const s = $('tramSR'); if (s) { s.textContent = ''; setTimeout(() => (s.textContent = c), 30); } };

  /* =================== 3. VẼ =================== */
  let cv = null, cx = null, lop = null, lx = null, nen = null, tuong = null, SP = [], REM = null;
  let W = 0, H = 0, DPR = 1, LS = 1, G = {};
  const DOI = 0.3; // máy quay ngẩng lên tối đa 0,3 U trong lúc nấm mây bốc cao

  // Tạo sẵn bản đồ mật độ để mỗi cụm khói tự đổ bóng trên bề mặt cuộn.
  function taoSprite(seed) {
    const size=128,c=document.createElement('canvas');
    c.width=c.height=size;
    const g=c.getContext('2d'), r=mb32(seed*997);
    const grid=Float32Array.from({length:4096},()=>r());
    function val(x,y) { return grid[(x&63)+64*(y&63)]; }
    function noise(x,y) {
      const a=Math.floor(x),b=Math.floor(y),u=ez(0,1,x-a),v=ez(0,1,y-b);
      return (1-v)*((1-u)*val(a,b)+u*val(a+1,b))+v*((1-u)*val(a,b+1)+u*val(a+1,b+1));
    }
    const field=new Float32Array(size*size);
    for(let y=0;y<size;y++)for(let x=0;x<size;x++) {
      const d=Math.hypot(x-64,y-64);
      let a=0;
      for(let f=2;f<=32;f*=2)a+=Math.abs(noise(x/f,y/f)-.5)*Math.pow(f,.84);
      field[x+y*size]=Math.max(0,1-d*d/2520+a*.046-.26);
    }
    const pixels=g.createImageData(size,size);
    for(let i=0;i<field.length;i++) {
      const h=field[i];if(h<=0)continue;
      const delta=(field[i+size*2+1]||0)-(field[i-size*2-1]||0);
      const l=kep(.58+delta*1.17+.22*h-.33*((i>>7)/size-.4),.22,1);
      const idx=4*i;
      pixels.data[idx]=255*l;pixels.data[idx+1]=245*l;
      pixels.data[idx+2]=224*l+28;pixels.data[idx+3]=255*ez(0,.31,h);
    }
    g.putImageData(pixels,0,0);
    return c;
  }
  function taoRem() { // một dải rèm cực quang
    const c = document.createElement('canvas'); c.width = 4; c.height = 128; const g = c.getContext('2d');
    const lg = g.createLinearGradient(0, 128, 0, 0);
    lg.addColorStop(0, 'rgba(90,255,170,0)'); lg.addColorStop(0.12, 'rgba(110,255,180,0.85)'); lg.addColorStop(0.45, 'rgba(80,220,170,0.35)'); lg.addColorStop(1, 'rgba(150,90,255,0)');
    g.fillStyle = lg; g.fillRect(0, 0, 4, 128); return c;
  }
  function hinh() {
    if (!cv) return;
    const r = cv.getBoundingClientRect(); W = Math.max(200, r.width); H = Math.max(160, r.height);
    DPR = Math.min(2, window.devicePixelRatio || 1); LS = Math.min(1, DPR * 0.6);
    cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
    lop.width = Math.max(1, Math.round(W * LS)); lop.height = Math.max(1, Math.round(H * LS));
    const doc = W < H * 0.95;
    const mx = Math.max(10, W * (doc ? 0.035 : 0.045)), my0 = H * (doc ? 0.045 : 0.06), my1 = H * (doc ? 0.08 : 0.11);
    const o = { x: mx, y: my0, w: W - 2 * mx, h: H - my0 - my1 };
    const be = Math.max(8, Math.min(o.w, o.h) * 0.055);
    const k = { x: o.x + be, y: o.y + be * 0.75, w: o.w - 2 * be, h: o.h - be * 1.55 };
    const U = Math.min(k.h, k.w * 0.7); // mũ nấm rộng khoảng 1,35 U: màn dọc thì U theo bề ngang để mũ không tràn hai bên
    // Hmax: mũ bốc tới đâu thì đỉnh mũ vẫn nằm trong kính (màn dọc còn chỗ thì thân dài hơn)
    G = { o, k, be, U, catO: Math.min(o.w, o.h) * 0.1, catK: Math.min(k.w, k.h) * 0.075, gx: k.x + k.w * 0.5, chanTroi0: k.y + k.h - 0.04 * U - DOI * U, Hmax: kep(k.h / U - 0.53, 0.3, 0.9) };
    veNen(); veTuong(); taoTuyet();
  }
  function daGiac(c, b, cat) {
    c.moveTo(b.x + cat, b.y); c.lineTo(b.x + b.w - cat, b.y); c.lineTo(b.x + b.w, b.y + cat); c.lineTo(b.x + b.w, b.y + b.h - cat);
    c.lineTo(b.x + b.w - cat, b.y + b.h); c.lineTo(b.x + cat, b.y + b.h); c.lineTo(b.x, b.y + b.h - cat); c.lineTo(b.x, b.y + cat); c.closePath();
  }
  function veNen() {
    const { k, U } = G, doi = DOI * U, ct = G.chanTroi0 + doi;
    nen = document.createElement('canvas'); nen.width = Math.ceil(W * DPR); nen.height = Math.ceil((H + doi) * DPR);
    const g = nen.getContext('2d'); g.setTransform(DPR, 0, 0, DPR, 0, 0);
    const tr = g.createLinearGradient(0, 0, 0, ct);
    tr.addColorStop(0, '#02040c'); tr.addColorStop(0.5, '#07112b'); tr.addColorStop(0.86, '#13254a'); tr.addColorStop(1, '#22385f');
    g.fillStyle = tr; g.fillRect(0, 0, W, ct + 2);
    const r = mb32(11);
    for (let i = 0; i < 260; i++) { const x = r() * W, y = r() ** 1.5 * ct * 0.96, s = r(); g.fillStyle = `rgba(232,238,255,${0.22 + s * 0.6})`; g.beginPath(); g.arc(x, y, 0.35 + s * 1.05, 0, 6.283); g.fill(); }
    // trăng khuyết
    const mx = k.x + k.w * 0.84, my = k.y + k.h * 0.15 + doi, mr = Math.max(7, U * 0.035);
    g.fillStyle = '#eef1ff'; g.beginPath(); g.arc(mx, my, mr, 0, 6.283); g.fill();
    g.fillStyle = tr; g.beginPath(); g.arc(mx + mr * 0.45, my - mr * 0.2, mr * 0.92, 0, 6.283); g.fill();
    const qg = g.createRadialGradient(mx, my, mr * 0.6, mx, my, mr * 5); qg.addColorStop(0, 'rgba(220,230,255,0.2)'); qg.addColorStop(1, 'rgba(220,230,255,0)');
    g.fillStyle = qg; g.fillRect(mx - mr * 5, my - mr * 5, mr * 10, mr * 10);
    // Ba dãy băng hà dựng theo lát cắt, giữ nguyên hình khi thay đổi kích thước.
    const valley = g.createLinearGradient(0, ct - U * .65, 0, ct);
    valley.addColorStop(0,'#095d8600'); valley.addColorStop(.74,'#4284a86b'); valley.addColorStop(1,'#d2a4adac');
    g.fillStyle=valley; g.fillRect(0,ct-U*.65,W,U*.65);
    const ridge = (layer,depth,shade,sun,snow) => {
      const random = mb32(60+layer);
      const row = Array.from({length: 2049},()=>0);
      for(let step=256;step>=1;step/=2) {
        for(let x=0;x<2048;x+=step) {
          const a=(random()-.5)*Math.pow(step/256,.72);
          for(let j=0;j<step;j++) row[x+j]+=a*(1-Math.abs(j/step-.5)*2);
        }
      }
      const edge = row.map((h,i)=>{
        const f=i/2048, side=Math.abs(f-.5)*2;
        const elev=(.08+.88*side+.1*Math.sin(f*34+layer)+h*.74);
        return ct-U*depth*Math.max(.04,elev);
      });
      const dx=W/2048;
      g.save(); g.beginPath();g.moveTo(0,ct+1); edge.forEach((y,i)=>g.lineTo(i*dx,y));g.lineTo(W,ct+1);g.closePath();
      g.fillStyle=shade;g.fill();g.clip();
      for(let i=0;i<2048;i+=2) {
        const x=i*dx, y=edge[i], h=ct-y, s=(i>1024?-1:1);
        const lit=(edge[i+2]-y)*s>0;
        const sz=h*(.24+.52*random());
        g.fillStyle=lit?sun:shade;
        g.beginPath();g.moveTo(x,y-2);g.lineTo(x+dx*3,edge[i+2]-2);
        g.lineTo(x+sz*s*.46,ct);g.lineTo(x+sz*s*.35,ct);g.globalAlpha=.44;g.fill();
        g.fillStyle=snow;g.globalAlpha=lit ? .23 : .04;
        g.beginPath();g.moveTo(x,y-1);g.lineTo(x+dx*3,edge[i+2]-1);
        g.lineTo(x+s*sz*.19,y+sz*(.15+.75*random()));g.fill();
        g.globalAlpha=1;
      }
      g.restore();
    };
    ridge(1,.32,'#455676','#758eaf','#d7f1ff');
    ridge(2,.22,'#263858','#40557a','#9dcff3');
    ridge(3,.14,'#111f3e','#213957','#669cb7');
    // đồng tuyết
    const dg = g.createLinearGradient(0, ct, 0, H + doi);
    dg.addColorStop(0, '#2a3a5a'); dg.addColorStop(0.22, '#3b4e70'); dg.addColorStop(1, '#8195b8');
    g.fillStyle = dg; g.fillRect(0, ct, W, H + doi - ct);
    g.lineCap = 'round';
    for (let i = 1; i < 30; i++) {
      const f = i / 30, y = ct + f * f * (H + doi - ct);
      g.strokeStyle = `rgba(210,225,250,${0.05 + f * 0.1})`; g.lineWidth = 0.6 + f * 1.4;
      const x0 = r() * W, l = W * (0.08 + r() * 0.25) * (0.4 + f);
      g.beginPath(); g.moveTo(x0, y); g.quadraticCurveTo(x0 + l / 2, y - 1 - f * 3, x0 + l, y); g.stroke();
    }
    // Vệt tuyết do gió vun và phản chiếu sắc trời trên bề mặt băng.
    for(let i=0;i<4800;i++){
      const f=r(),x=r()*W, y=ct+U*f*f*.46;
      g.fillStyle=r()<.56?'rgba(203,222,255,.11)':'rgba(0,18,44,.09)';
      g.fillRect(x,y,.5+f*f*U*.075*r(),.35+f*.8);
    }
    for(let side of [-1,1]) {
      for(let i=0;i<35;i++) {
        const x=G.gx+side*(.13+r()*.35)*k.w,y=ct+3+r()*U*.045;
        const h=(.004+r()*.028)*U;
        g.fillStyle='#12223d';g.fillRect(x,y-h,h*2,h);
        g.fillStyle='#8facd7';g.fillRect(x,y-h-1,h*2,1);
        g.fillStyle=r()<.3?'#a5e2ff':'#ffbc6d';g.fillRect(x+.6,y-h*.65,Math.max(.7,h*.25),1);
      }
    }
    const haze=g.createLinearGradient(0,ct-U*.08,0,ct+U*.11);
    haze.addColorStop(0,'#89bdf600'); haze.addColorStop(.47,'#9bb9ed49'); haze.addColorStop(1,'#6e9bd900');
    g.fillStyle=haze;g.fillRect(0,ct-U*.08,W,U*.19);
    // Mạn sườn hai tháp quan sát. Cáp, cầu thang và giàn thép cùng thu nhỏ theo khoảng cách.
    for(const side of [-1,1]) {
      const ht=Math.min(U*.25,k.w*.1);
      const tx=G.gx+side*k.w*.389,ty=ct+U*.135;
      g.save();g.translate(tx,ty);g.scale(side*ht/100,ht/100);
      g.fillStyle='rgba(5,16,41,.39)';g.beginPath();g.moveTo(-15,0);g.lineTo(15,0);g.lineTo(95,16);g.lineTo(52,15);g.fill();
      g.strokeStyle='#0d213a';g.fillStyle='#11233a';g.lineWidth=1.5;
      g.beginPath();g.moveTo(-3,-81);g.quadraticCurveTo(54,-54,177,-89);g.stroke();
      g.beginPath();g.moveTo(-4,-81);g.lineTo(-10,0);g.lineTo(10,0);g.lineTo(4,-81);g.closePath();g.stroke();
      for(let j=0;j<7;j++) {
        const b=10-j*.8, y=-j*11;
        g.beginPath();g.moveTo(-b,y);g.lineTo(b-.8,y-11);g.lineTo(.8-b,y-11);g.lineTo(b,y);g.stroke();
      }
      g.fillRect(-14,-77,28,4);g.fillRect(-8,-88,16,13);g.fillRect(-1,-103,2,16);
      g.fillStyle='#eaa867';g.fillRect(-7,-85,7,4);g.fillRect(2,-85,4,4);
      g.fillStyle='#91bbdb';g.fillRect(-10,-89,20,1);g.fillRect(-14,-78,28,1);g.fillRect(-1.5,-102,1,13);
      g.fillStyle='#ff654d';g.fillRect(-1.7,-104,3.4,3.4);
      g.restore();
    }
  }
  function veTuong() {
    const { o, k, be } = G;
    tuong = document.createElement('canvas'); tuong.width = Math.ceil(W * DPR); tuong.height = Math.ceil(H * DPR);
    const g = tuong.getContext('2d'); g.setTransform(DPR, 0, 0, DPR, 0, 0);
    // bê tông
    const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#3b3f45'); bg.addColorStop(1, '#2c2f34');
    g.fillStyle = bg; g.fillRect(0, 0, W, H);
    const r = mb32(29);
    for (let i = 0; i < Math.round(W * H / 260); i++) { g.fillStyle = r() < 0.5 ? `rgba(255,255,255,${r() * 0.05})` : `rgba(0,0,0,${r() * 0.09})`; g.fillRect(r() * W, r() * H, 1 + r() * 2.2, 1 + r() * 2.2); }
    g.strokeStyle = 'rgba(0,0,0,0.2)'; g.lineWidth = 1;
    for (let y = 22; y < H; y += 26) { g.beginPath(); g.moveTo(0, y + 0.5); g.lineTo(W, y + 0.5); g.stroke(); }
    // ô cửa: khoét rồi tô vát bê tông (dày)
    g.save(); g.globalCompositeOperation = 'destination-out'; g.fillStyle = '#000'; g.beginPath(); daGiac(g, o, G.catO); g.fill(); g.restore(); // xóa bằng màu đặc: màu trong suốt chỉ xóa được một phần
    const vat = (pts, mau) => { g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); pts.slice(1).forEach((p) => g.lineTo(p[0], p[1])); g.closePath(); g.fillStyle = mau; g.fill(); };
    vat([[o.x, o.y], [o.x + o.w, o.y], [k.x + k.w, k.y], [k.x, k.y]], '#565b62');
    vat([[o.x, o.y + o.h], [o.x + o.w, o.y + o.h], [k.x + k.w, k.y + k.h], [k.x, k.y + k.h]], '#6c7178');
    vat([[o.x, o.y], [k.x, k.y], [k.x, k.y + k.h], [o.x, o.y + o.h]], '#454a51');
    vat([[o.x + o.w, o.y], [k.x + k.w, k.y], [k.x + k.w, k.y + k.h], [o.x + o.w, o.y + o.h]], '#40454c');
    g.save(); g.globalCompositeOperation = 'destination-out'; g.fillStyle = '#000'; g.beginPath(); daGiac(g, { x: o.x - 1, y: o.y - 1, w: o.w + 2, h: o.h + 2 }, G.catO); g.rect(0, 0, W, H); g.fill('evenodd'); g.restore();
    // vẽ lại tường quanh ô (đã bị xóa phần vát ngoài daGiac): tô bê tông ngoài ô cửa
    g.save(); g.beginPath(); g.rect(0, 0, W, H); daGiac(g, o, G.catO); g.clip('evenodd'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    for (let i = 0; i < Math.round(W * H / 300); i++) { g.fillStyle = r() < 0.5 ? `rgba(255,255,255,${r() * 0.05})` : `rgba(0,0,0,${r() * 0.09})`; g.fillRect(r() * W, r() * H, 1 + r() * 2.2, 1 + r() * 2.2); }
    for (let y = 22; y < H; y += 26) { g.strokeStyle = 'rgba(0,0,0,0.2)'; g.beginPath(); g.moveTo(0, y + 0.5); g.lineTo(W, y + 0.5); g.stroke(); }
    // chữ phun sơn + sọc cảnh báo dưới cửa
    const yc = o.y + o.h + (H - o.y - o.h) * 0.55, fs = kep((H - o.y - o.h) * 0.42, 9, 22);
    g.font = `800 ${fs}px "Be Vietnam Pro", system-ui, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = 'rgba(232,196,106,0.55)'; g.fillText('TRẠM Nº 12', W / 2, yc);
    g.restore();
    // khung thép quanh kính, bu lông
    g.save(); g.beginPath(); daGiac(g, k, G.catK); g.lineWidth = Math.max(4, be * 0.32); g.strokeStyle = '#22262c'; g.stroke();
    g.lineWidth = 1; g.strokeStyle = 'rgba(190,200,212,0.45)'; g.stroke(); g.restore();
    const buLong = (x, y) => { g.fillStyle = '#1b1e23'; g.beginPath(); g.arc(x, y, Math.max(2, be * 0.14), 0, 6.283); g.fill(); g.fillStyle = 'rgba(220,226,235,0.5)'; g.beginPath(); g.arc(x - 0.6, y - 0.6, Math.max(0.8, be * 0.05), 0, 6.283); g.fill(); };
    const buoc = Math.max(34, k.w / 14);
    for (let x = k.x + G.catK + buoc / 2; x < k.x + k.w - G.catK; x += buoc) { buLong(x, (o.y + k.y) / 2); buLong(x, (o.y + o.h + k.y + k.h) / 2); }
    for (let y = k.y + G.catK + buoc / 2; y < k.y + k.h - G.catK; y += buoc) { buLong((o.x + k.x) / 2, y); buLong((o.x + o.w + k.x + k.w) / 2, y); }
    // kính dày: ánh lục rất nhẹ + vệt phản chiếu
    g.save(); g.beginPath(); daGiac(g, k, G.catK); g.clip();
    g.fillStyle = 'rgba(110,170,160,0.05)'; g.fillRect(k.x, k.y, k.w, k.h);
    [[0.12, 0.05], [0.2, 0.025], [0.62, 0.035]].forEach(([f, a]) => {
      const x = k.x + k.w * f, lg = g.createLinearGradient(x, k.y, x + k.w * 0.12, k.y + k.h);
      lg.addColorStop(0, `rgba(255,255,255,${a})`); lg.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = lg; g.beginPath(); g.moveTo(x, k.y); g.lineTo(x + k.w * 0.07, k.y); g.lineTo(x + k.w * 0.07 - k.h * 0.35, k.y + k.h); g.lineTo(x - k.h * 0.35, k.y + k.h); g.closePath(); g.fill();
    });
    g.restore();
    // tối góc
    const vg = g.createRadialGradient(W / 2, H * 0.45, Math.min(W, H) * 0.35, W / 2, H * 0.45, Math.max(W, H) * 0.75);
    vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.45)');
    g.save(); g.beginPath(); g.rect(0, 0, W, H); daGiac(g, k, G.catK); g.clip('evenodd'); g.fillStyle = vg; g.fillRect(0, 0, W, H); g.restore();
  }
  let TUYET = [];
  function taoTuyet() { const r = mb32(5), n = W < 600 ? 36 : 60; TUYET = Array.from({ length: n }, () => ({ x: r(), y: r(), v: 0.03 + r() * 0.05, s: 0.6 + r() * 1.3, p: r() * 6.28 })); }

  /* ---------- nấm mây ---------- */
  // Hai lớp: LÕI (vài cụm to chồng nhau nên khối liền, không thủng lỗ) rồi CỤM NHỎ ở mặt ngoài (mép sần như súp lơ).
  let HAT = null, NUT = null;
  const VSOC = 0.725, T_SOC = 0.3, T_DAP = 2.8; // sóng bụi chạy 0,725 U/giây, chạm boongke lúc 2,8 giây
  const VANH = [[0.36, 0.2, 0.33], [0.62, 0.25, 0.42]]; // vành mây ngưng tụ: [độ cao theo tâm mũ, bán kính đầu, bán kính cuối]
  function taoHat() {
    const nho = W < 600, n = (a, b) => (nho ? b : a), v = () => Math.floor(Math.random() * SP.length);
    const M = Array.from({ length: n(96, 64) }, () => ({ th: Math.random() * 6.283, ph: Math.random() * 6.283, s: 0.75 + Math.random() * 0.5, v: v(), w: 0.75 + Math.random() * 0.5 }));
    const V = Array.from({ length: n(24, 16) }, () => ({ th: Math.random() * 6.283, rr: Math.sqrt(Math.random()), y: Math.random(), s: 0.8 + Math.random() * 0.4, v: v() }));
    const T = Array.from({ length: n(40, 28) }, () => ({ u: Math.random(), th: Math.random() * 6.283, s: 0.7 + Math.random() * 0.6, v: v(), sp: 0.04 + Math.random() * 0.05 }));
    const B = Array.from({ length: n(44, 30) }, () => ({ ang: Math.random() * 6.283, d: 0.1 + Math.random() ** 1.25 * 1.05, s: 0.7 + Math.random() * 0.6, v: v(), h: Math.random() }));
    const LOI = Array.from({ length: 20 }, (_, i) => ({ th: (i / 20) * 6.283, v: v() }));
    const LOT = Array.from({ length: 16 }, v);
    return { M, V, T, B, LOI, LOT };
  }
  const caoNam = (t) => ezRa(0.4, 14, t); // nấm bốc cao; máy quay ngẩng theo đúng nhịp này nên mũ không bị cắt
  function nam(t) {
    return {
      Hc: 0.12 + G.Hmax * caoNam(t),
      r: 0.035 + 0.11 * (1 - Math.exp(-Math.max(0, t) / 0.35)) + 0.06 * ez(1.5, 13, t),
      R: 0.01 + Math.min(.43, G.k.w/G.U*.24)*ez(1.1, 13, t),
      det: 0.8 - 0.18 * ez(4, 14, t)
    };
  }
  const beThan = (u) => 0.042 + 0.05 * (1 - u) ** 3 + 0.045 * u ** 5; // nửa bề ngang thân theo độ cao (0 = đất, 1 = chạm mũ)
  const nong = (t) => Math.exp(-Math.max(0, t) / 2.6);
  const MAU_LUA = [[0, [80, 64, 74]], [0.1, [140, 62, 52]], [0.25, [214, 72, 36]], [0.45, [255, 140, 44]], [0.7, [255, 208, 112]], [1, [255, 250, 232]]];
  function mauLua(h) {
    for (let i = 1; i < MAU_LUA.length; i++) {
      const [a, ca] = MAU_LUA[i - 1], [b, cb] = MAU_LUA[i];
      if (h <= b) { const f = (h - a) / (b - a); return ca.map((x, j) => Math.round(x + (cb[j] - x) * f)).join(','); }
    }
    return MAU_LUA[MAU_LUA.length - 1][1].join(',');
  }
  let chanTroi = 0;
  function chieu(X, Y, Z) { const s = 1 + Z * 0.12; return [G.gx + X * G.U * s, chanTroi + G.U * (0.03 + 0.16 * Z) - Y * G.U, s]; }
  const socD = (t) => Math.max(0, (t - T_SOC) * VSOC);

  function veMay(t) {
    const n = nam(t), U = G.U, L = [];
    const dinh = Math.max(0, n.Hc - n.r * n.det * 0.5), cao = dinh * ez(1.5, 7, t), no = ez(1.5, 8, t);
    // mũ: lõi là vòng cụm to quanh trục xuyến + một vòm giữa; mặt ngoài cuộn (trên đi ra, ngoài đi xuống, dưới đi vào)
    for (const p of HAT.LOI) { const th = p.th + 0.025 * t; L.push({ X: n.R * Math.cos(th), Z: n.R * Math.sin(th), Y: n.Hc, rad: n.r * 1.02, sx: 1.08, sy: n.det * 1.05, v: p.v, a: 1 }); }
    L.push({ X: 0, Z: 0, Y: n.Hc + n.r * n.det * 0.25, rad: n.R * 0.85 + n.r * 0.5, sy: n.det * 0.8, v: HAT.LOI[0].v, a: 1 });
    for (const p of HAT.M) {
      const ph = p.ph - 0.55 * p.w * t, th = p.th + 0.025 * t, rr = n.R + n.r * Math.cos(ph);
      L.push({ X: rr * Math.cos(th), Z: rr * Math.sin(th), Y: n.Hc + n.r * Math.sin(ph) * n.det, rad: n.r * 0.56 * p.s, sy: 0.92, v: p.v, a: 1 });
    }
    const aV = ez(0.7, 2.2, t);
    for (const p of HAT.V) { const rr = n.R * p.rr * 0.92; L.push({ X: rr * Math.cos(p.th + 0.02 * t), Z: rr * Math.sin(p.th + 0.02 * t), Y: n.Hc + n.r * (0.2 + p.y * 0.6) * n.det, rad: n.r * 0.55 * p.s, v: p.v, a: aV }); }
    // thân: lõi liền từ đất lên + cụm bụi bị hút lên ở mặt ngoài
    if (no > 0.01) {
      const N = HAT.LOT.length, kThan = 1 + 0.4 * (G.Hmax - 0.47); // thân dài (màn dọc) thì to hơn chút cho cân

      for (let i = 0; i < N; i++) { const u = (i + 0.5) / N, Y = u * dinh; if (Y > cao) break; L.push({ X: 0, Z: 0, Y, rad: beThan(u) * no * kThan * 1.45, sy: 1.1, v: HAT.LOT[i], a: kep((cao - Y) / 0.04, 0, 1) }); }
      for (const p of HAT.T) {
        const u = (p.u + p.sp * t) % 1, Y = u * dinh; if (Y > cao) continue;
        const rs = beThan(u) * no * kThan * 0.75, th = p.th + t * 0.25;
        L.push({ X: rs * Math.cos(th), Z: rs * Math.sin(th), Y, rad: (0.022 + rs * 0.6) * p.s, v: p.v, a: kep((cao - Y) / 0.05, 0, 1) * ez(0, 0.12, u) });
      }
    }
    // bụi mặt đất: cụm dẹt, gần người xem thì nhạt để không che cảnh
    const ds = socD(t), mB = 1 - 0.45 * ez(12, 40, t);
    for (const p of HAT.B) {
      if (p.d > ds) continue;
      const tu = t - (T_SOC + p.d / VSOC), d = p.d + 0.08 * ezRa(0, 12, tu), Z = d * Math.sin(p.ang) * 0.9;
      L.push({ X: d * Math.cos(p.ang), Z, Y: 0.01 + 0.04 * p.h * ezRa(0, 8, tu), rad: (0.042 + 0.032 * p.h) * p.s * (1 + 0.6 * ezRa(0, 9, tu)), sx: 2, sy: 0.55, v: p.v, a: 0.6 * ez(0, 0.5, tu) * mB * (1 - 0.55 * ra(0.3, 1, Z)) });
    }
    L.sort((a, b) => a.Z - b.Z);
    const mo = 1 - 0.55 * ez(26, 70, t);
    lx.setTransform(LS, 0, 0, LS, 0, 0); lx.globalCompositeOperation = 'source-over'; lx.globalAlpha = 1; lx.clearRect(0, 0, W, H);
    const [, gy] = chieu(0, 0, 0), rb = Math.min(ds, 1.1) * U;
    if (rb > 2) { // lớp bụi phủ đất quanh chân nấm, dưới cùng
      lx.save(); lx.translate(G.gx, gy); lx.scale(1, 0.17);
      const gb = lx.createRadialGradient(0, 0, 0, 0, 0, rb); gb.addColorStop(0, `rgba(205,196,198,${0.6 * mB})`); gb.addColorStop(0.65, `rgba(205,196,198,${0.36 * mB})`); gb.addColorStop(1, 'rgba(205,196,198,0)');
      lx.fillStyle = gb; lx.beginPath(); lx.arc(0, 0, rb, 0, 6.283); lx.fill(); lx.restore();
    }
    const ve1 = (q) => {
      const [px, py, s] = chieu(q.X, q.Y, q.Z), rad = q.rad * U * s; if (rad < 0.6 || q.a <= 0.01) return;
      const w = rad * (q.sx || 1), h = rad * (q.sy || 1); lx.globalAlpha = Math.min(1, q.a * mo); lx.drawImage(SP[q.v], px - w, py - h, w * 2, h * 2);
    };
    L.forEach(ve1);
    lx.globalAlpha = 1; lx.globalCompositeOperation = 'source-atop';
    // đêm: phủ xanh tím (lửa càng sáng càng ít phủ)
    const h = nong(t);
    lx.fillStyle = `rgba(30,34,62,${0.34 - 0.16 * h})`; lx.fillRect(0, 0, W, H);
    // lửa bên trong mũ, nguội dần: trắng → vàng → cam → đỏ → nâu
    const tl = kep(1.15 - t / 11, 0, 1);
    if (tl > 0) {
      const [fx, fy] = chieu(0, n.Hc, 0), rr = (n.R + n.r) * U * 1.3 + 8, c = mauLua(h);
      const gr = lx.createRadialGradient(fx, fy + n.r * U * 0.35, 0, fx, fy, rr);
      gr.addColorStop(0, `rgba(${c},${0.71 * tl})`); gr.addColorStop(0.5, `rgba(${c},${0.59 * tl})`); gr.addColorStop(1, `rgba(${c},0)`);
      lx.fillStyle = gr; lx.fillRect(0, 0, W, H);
    }
    // ánh lửa còn le lói dưới mũ (lâu hơn)
    const tl2 = ez(1, 3, t) * (1 - ez(10, 26, t));
    if (tl2 > 0) {
      const [fx, fy] = chieu(0, n.Hc - n.r * 0.5, 0), rr = n.R * U * 1.1 + 6;
      const gr = lx.createRadialGradient(fx, fy, 0, fx, fy, rr);
      gr.addColorStop(0, `rgba(255,110,60,${0.61 * tl2})`); gr.addColorStop(1, 'rgba(255,110,60,0)');
      lx.fillStyle = gr; lx.fillRect(0, 0, W, H);
    }
    // Vùng sáng ấm nằm sau các cuộn khói phía trước, tắt khi khói nguội.
    if(t<16) {
      const burn=(1-ez(5,16,t))*ez(.4,2,t)*(ST.giam ? .38 : .72);
      for(let i=0;i<48;i++) {
        const a=i*2.39996+t*.13, ph=i*67.79-t*(.3+.12*Math.sin(i*39));
        const radius=(n.R+n.r*.64*Math.cos(ph));
        const [x,y]=chieu(Math.cos(a)*radius,n.Hc+n.r*(Math.sin(ph)*.63-.49),Math.sin(a)*radius);
        const glow=lx.createRadialGradient(x,y,0,x,y,n.r*U*.52);
        const heat=burn*(.19+.18*Math.sin(ph))*(.72+.28*Math.cos(i*38+t*.77));
        glow.addColorStop(0,'rgba(255,193,94,'+heat+')');glow.addColorStop(.35,'rgba(252,89,26,'+heat*.87+')');glow.addColorStop(1,'rgba(153,28,0,0)');
        lx.fillStyle=glow;
        lx.fillRect(x-n.r*U,y-n.r*U,n.r*U*2,n.r*U*2);
      }
    }
    // bụi thân, chân: nâu xám từ mặt đất lên
    const [, cy] = chieu(0, n.Hc * 0.75, 0);
    const lg = lx.createLinearGradient(0, gy + U * 0.25, 0, cy);
    lg.addColorStop(0, 'rgba(112,92,84,0.6)'); lg.addColorStop(1, 'rgba(112,92,84,0)');
    lx.fillStyle = lg; lx.fillRect(0, 0, W, H);
    // vành mây ngưng tụ quanh thân: đĩa mỏng mờ nằm SAU thân và mũ (destination-over), chỉ một mép trước mảnh vắt ngang thân
    const aVg = ez(3.6, 5.4, t) * (1 - ez(15, 24, t)) * mo;
    if (aVg > 0.01) for (const [fy, r0, r1] of VANH) {
      const Rr = (r0 + (r1 - r0) * ez(3.6, 13, t)) * U, [, vy] = chieu(0, n.Hc * fy, 0), dt = 0.16;
      lx.save(); lx.globalCompositeOperation = 'destination-over'; lx.translate(G.gx, vy); lx.scale(1, dt);
      const gv = lx.createRadialGradient(0, 0, 0, 0, 0, Rr);
      gv.addColorStop(0, `rgba(226,232,248,${0.14 * aVg})`); gv.addColorStop(0.6, `rgba(226,232,248,${0.26 * aVg})`); gv.addColorStop(0.86, `rgba(232,238,252,${0.32 * aVg})`); gv.addColorStop(1, 'rgba(232,238,252,0)');
      lx.fillStyle = gv; lx.beginPath(); lx.arc(0, 0, Rr, 0, 6.283); lx.fill(); lx.restore();
      lx.save(); lx.lineCap = 'round';
      for (const [w, aa] of [[0.03, 0.06], [0.018, 0.09], [0.008, 0.13]]) {
        lx.lineWidth = w * U; lx.strokeStyle = `rgba(232,238,252,${aa * aVg})`;
        lx.beginPath(); lx.ellipse(G.gx, vy, Rr * 0.8, Rr * 0.8 * dt, 0, 0.3, Math.PI - 0.3); lx.stroke();
      }
      lx.restore();
    }
    lx.globalAlpha = 1; lx.globalCompositeOperation = 'source-over';
    cx.drawImage(lop, 0, 0, lop.width, lop.height, 0, 0, W, H);
  }

  /* ---------- vết nứt kính ---------- */
  function taoNut() {
    const { k } = G, r = mb32((Math.random() * 1e9) | 0), L = Math.min(k.w, k.h);
    const px = k.x + k.w * (0.115 + r() * 0.11), py = k.y + k.h * (0.18 + r() * 0.25), n = 8 + Math.floor(r() * 4), tia = [];
    for (let i = 0; i < n; i++) {
      let a = (i / n) * 6.283 + (r() - 0.5) * 0.5, x = px, y = py, d = 0; const pts = [[x, y]], len = L * (0.18 + r() * 0.45);
      while (d < len) { const s = L * (0.025 + r() * 0.035); a += (r() - 0.5) * 0.45; x += Math.cos(a) * s; y += Math.sin(a) * s; d += s; pts.push([x, y]); }
      tia.push(pts);
      if (r() < 0.55 && pts.length > 3) {
        const j = 1 + Math.floor(r() * (pts.length - 2)); let [bx, by] = pts[j], b = a + (r() < 0.5 ? 1 : -1) * (0.5 + r() * 0.6); const bp = [[bx, by]];
        for (let m = 0; m < 3 + r() * 3; m++) { const s = L * (0.02 + r() * 0.03); b += (r() - 0.5) * 0.4; bx += Math.cos(b) * s; by += Math.sin(b) * s; bp.push([bx, by]); }
        tia.push(bp);
      }
    }
    const vong = [0.05, 0.11].map((rr) => { const pts = []; for (let i = 0; i <= n; i++) { const a = ((i % n) / n) * 6.283 + (r() - 0.5) * 0.15; pts.push([px + Math.cos(a) * L * rr * (0.85 + r() * 0.3), py + Math.sin(a) * L * rr * (0.85 + r() * 0.3)]); } return pts; });
    return { px, py, tia, vong };
  }
  function veNut(p) {
    if (!NUT) return;
    const c = cx; c.save(); c.lineJoin = 'round'; c.lineCap = 'round';
    const ve1 = (pts, f) => { const m = Math.max(1, Math.floor((pts.length - 1) * kep(f, 0, 1))); c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i <= m; i++) c.lineTo(pts[i][0], pts[i][1]); c.stroke(); };
    [[2.6, 'rgba(0,0,0,0.38)', 1], [1.1, 'rgba(236,246,255,0.88)', 0]].forEach(([w, mau, dx]) => {
      c.lineWidth = w; c.strokeStyle = mau; c.translate(dx, dx);
      NUT.tia.forEach((pts) => ve1(pts, p));
      if (p > 0.55) NUT.vong.forEach((pts) => ve1(pts, (p - 0.55) / 0.45));
      c.translate(-dx, -dx);
    });
    const gr = c.createRadialGradient(NUT.px, NUT.py, 0, NUT.px, NUT.py, 12); gr.addColorStop(0, 'rgba(255,255,255,0.75)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    c.fillStyle = gr; c.fillRect(NUT.px - 12, NUT.py - 12, 24, 24); c.restore();
  }

  /* ---------- một khung hình ---------- */
  function ve(tg, t) {
    const { k, U } = G, c = cx;
    c.setTransform(DPR, 0, 0, DPR, 0, 0); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1;
    c.clearRect(0, 0, W, H);
    const s = t >= 0 ? DOI * U * caoNam(t) : 0; chanTroi = G.chanTroi0 + s;
    c.save(); c.beginPath(); daGiac(c, k, G.catK); c.clip();
    // Máy quay ngắm qua kính, thay tiêu cự theo diễn biến. Khung kính luôn đứng yên.
    c.save();
    const countdown = TT.trang === 'dem' ? ez(0, 9, tg-TT.tDem) : 0;
    const lead = TT.trang === 'no' && t < 0 ? ez(-1.6,0,t) : countdown;
    const focus = ST.giam ? 0 : t < 0 ? lead : 1-ez(.4,3,t);
    const zoom = 1 + (TT.trang === 'no' && TT.phatLai ? .68 : .28)*focus;
    const pivot = G.chanTroi0 - .08*U;
    c.translate(G.gx,pivot); c.scale(zoom,zoom); c.translate(-G.gx,-pivot);
    c.drawImage(nen, 0, 0, nen.width, nen.height, 0, -DOI * U + s, W, H + DOI * U);
    // cực quang: tắt lịm khi chớp, hiện lại chậm
    const aCQ = t < 0 ? 1 : 1 - .85*ez(0, ST.giam ? 1.3 : .3,t)*(1-ez(12,26,t));
    c.globalCompositeOperation = 'lighter';
    const M = Math.min(330,Math.ceil(k.w/3.2)), bw=k.w/M;
    for(let band=0;band<2;band++) {
      for (let i=0;i<M;i++) {
        const u=i/M, f=3.5*u+tg*.074+band*2;
        const curl=Math.sin(f*3+.53*Math.sin(f*4));
        const y=k.y+k.h*(.22+band*.12+.075*curl+.04*Math.sin(f*5+band)) + s;
        const hh=k.h*(.15+.07*Math.sin(f*4)+.05*Math.cos(f*14+1)+.03*Math.sin(i*.73));
        c.globalAlpha=aCQ*(.17+.13*Math.sin(f*3))*(.82+.18*Math.sin(i*91));
        c.drawImage(REM,k.x+i*bw,y-hh,bw*1.38,hh);
      }
    }
    // sao lấp lánh
    const r = mb32(3);
    for (let i = 0; i < 26; i++) { const x = k.x + r() * k.w, y = k.y + r() * (chanTroi - k.y) * 0.8; c.globalAlpha = 0.25 + 0.6 * Math.abs(Math.sin(tg * (0.8 + r() * 1.6) + i)); c.fillStyle = '#fff'; c.fillRect(x, y, 1.4, 1.4); }
    c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
    // Hai hàng đèn theo phối cảnh, sóng tới đâu tuyết che đèn tới đó.
    c.save();
    for (let i = 0; i < 10; i++) {
      const q = i / 9, z = .03 + 1.63 * q*q, h = U * (.014 + q*q*.066);
      for (const side of [-1,1]) {
        const [x,y] = chieu(side*(.19 + z*.78), 0, z);
        const gap = socD(t) - Math.hypot((x-G.gx)/U,z);
        const vis = 1-ez(-.08,.15,gap);
        if (vis <= 0) continue;
        c.globalAlpha = vis;
        c.fillStyle='#20354c'; c.fillRect(x-h*.034,y-h,Math.max(1,h*.068),h);
        c.fillRect(x-h*.19,y-h*.1,h*.38,h*.13);
        c.fillStyle='#c5d7db';c.fillRect(x-h*.03,y-h*.75,h*.06,h*.16);
        c.save();c.translate(x,y-h);c.scale(1,.95);
        const rad = Math.max(3,h*.58);
        const halo=c.createRadialGradient(0,0,0,0,0,rad);
        halo.addColorStop(0,'#fffada');halo.addColorStop(.28,'#ffb64eab');halo.addColorStop(1,'#ff9c3200');
        c.fillStyle=halo;c.fillRect(-rad,-rad,rad*2,rad*2);c.restore();
        c.fillStyle='rgba(255,192,96,.15)';c.beginPath();c.ellipse(x,y,h*.78,h*.11,0,0,Math.PI*2);c.fill();
      }
    }
    c.restore();
    // bóng bay treo bom (trước khi nổ)
    if (t < 0) {
      const [bx, by] = chieu(0, 0.12, 0), [, gy] = chieu(0, 0, 0), br = Math.max(3, U * 0.012);
      c.strokeStyle = 'rgba(210,220,240,0.35)'; c.lineWidth = 0.8; c.beginPath(); c.moveTo(bx, by + br * 2.2); c.lineTo(bx, gy); c.stroke();
      c.fillStyle = '#9aa3b5'; c.beginPath(); c.arc(bx, by, br, 0, 6.283); c.fill();
      c.fillStyle = '#2a2e36'; c.fillRect(bx - br * 0.45, by + br * 1.2, br * 0.9, br * 1.1);
      const nhanh = TT.trang === 'dem' ? 6 : 2;
      if (Math.sin(tg * nhanh * 3.14) > 0.2) { const lg = c.createRadialGradient(bx, by - br * 1.3, 0, bx, by - br * 1.3, br * 2.4); lg.addColorStop(0, 'rgba(255,70,60,0.95)'); lg.addColorStop(1, 'rgba(255,70,60,0)'); c.fillStyle = lg; c.fillRect(bx - br * 3, by - br * 4, br * 6, br * 6); }
    }
    if (t >= 0 && HAT) {
      const h = nong(t), n = nam(t), [fx, fy] = chieu(0, n.Hc, 0), cL = mauLua(h);
      const hs = h * (ST.giam ? 0.4 * ez(0, 0.6, t) : 1); // chế độ giảm chớp: trời sáng lên từ từ và ít hơn
      c.globalCompositeOperation = 'lighter';
      // trời rực lên rồi tối dần
      if (hs > 0.02) {
        const gr = c.createRadialGradient(fx, fy, 0, fx, fy, U * 3); gr.addColorStop(0, `rgba(${cL},${0.6 * hs})`); gr.addColorStop(0.45, `rgba(${cL},${0.25 * hs})`); gr.addColorStop(1, `rgba(${cL},0)`);
        c.fillStyle = gr; c.fillRect(k.x, k.y, k.w, k.h);
        const [, gy] = chieu(0, 0, 0);
        c.save(); c.translate(G.gx, gy); c.scale(1, 0.2);
        const g2 = c.createRadialGradient(0, 0, 0, 0, 0, U * 2.4); g2.addColorStop(0, `rgba(${cL},${0.55 * hs})`); g2.addColorStop(1, `rgba(${cL},0)`);
        c.fillStyle = g2; c.beginPath(); c.arc(0, 0, U * 2.4, 0, 6.283); c.fill(); c.restore();
      }
      c.globalCompositeOperation = 'source-over';
      // sóng bụi chạy trên tuyết
      if (t > T_SOC && t < T_DAP + 0.6) {
        const d = socD(t), [, gy] = chieu(0, 0, 0), a = 1 - ra(T_DAP - 0.6, T_DAP + 0.6, t);
        c.save(); c.beginPath(); c.rect(k.x, chanTroi + 1, k.w, k.h); c.clip();
        c.beginPath(); c.ellipse(G.gx, gy, d * U, d * U * 0.16, 0, 0, 6.283); c.ellipse(G.gx, gy, Math.max(1, (d - 0.14) * U), Math.max(1, (d - 0.14) * U * 0.16), 0, 0, 6.283);
        c.fillStyle = `rgba(150,138,140,${0.38 * a})`; c.fill('evenodd');
        c.beginPath(); c.ellipse(G.gx, gy, d * U, d * U * 0.16, 0, 0, 6.283); c.lineWidth = 2.4; c.strokeStyle = `rgba(232,240,255,${0.6 * a})`; c.stroke(); c.restore();
        // Tường tuyết cuốn theo vòng sóng, che dần các cột đèn.
        c.save();
        c.beginPath();c.rect(k.x,chanTroi,k.w,k.h);c.clip();
        for(let j=0;j<85;j++) {
          const ang=j*Math.PI/84, z=d*Math.sin(ang), x=G.gx+Math.cos(ang)*d*U;
          const f=.5+.5*Math.sin(j*193);
          const size=U*(.045+.061*f)*ez(0,.47,d);
          const y=gy+z*U*.16-size*.17;
          if(size<1||x<k.x-size||x>k.x+k.w+size)continue;
          c.globalAlpha=.54*a;
          c.drawImage(SP[j%SP.length],x-size,y-size*.57,2*size,size*.88);
        }
        c.restore();
      }
      veMay(t);
      // lõi cầu lửa chói
      const aLoi = Math.exp(-t / 0.9) * (ST.giam ? 0.6 : 1);
      if (aLoi > 0.01) {
        c.globalCompositeOperation = 'lighter';
        const rr = n.r * U * 1.5 + 6, gr = c.createRadialGradient(fx, fy, 0, fx, fy, rr);
        gr.addColorStop(0, `rgba(255,255,245,${aLoi})`); gr.addColorStop(0.4, `rgba(255,224,150,${0.65 * aLoi})`); gr.addColorStop(1, 'rgba(255,130,40,0)');
        c.fillStyle = gr; c.fillRect(fx - rr, fy - rr, rr * 2, rr * 2); c.globalCompositeOperation = 'source-over';
      }
      // gió bụi phủ kính sau khi sóng chạm
      const aBui = 0.55 * ez(T_DAP - 0.1, T_DAP + 0.3, t) * (1 - ez(T_DAP + 0.6, T_DAP + 6, t));
      if (aBui > 0.01) { const lg = c.createLinearGradient(0, k.y + k.h, 0, k.y + k.h * 0.25); lg.addColorStop(0, `rgba(122,104,96,${aBui})`); lg.addColorStop(1, 'rgba(122,104,96,0)'); c.fillStyle = lg; c.fillRect(k.x, k.y, k.w, k.h); }
    }
    // tuyết rơi (sau sóng: gió thổi ngang)
    const gio = t > T_DAP ? ezRa(T_DAP,T_DAP+4,t)*(ST.giam ? .18 : 1) : 0;
    c.fillStyle = 'rgba(240,245,255,0.7)';
    for (const f of TUYET) {
      const y = k.y + ((f.y + tg * f.v) % 1) * k.h, x = k.x + ((f.x + Math.sin(tg * 0.7 + f.p) * 0.01 + gio * .74 * f.s) % 1 + 1) % 1 * k.w;
      c.globalAlpha = 0.35 + 0.4 * (f.s / 1.9); c.fillRect(x, y, f.s, f.s);
    }
    c.globalAlpha = 1;
    c.restore();
    if (NUT && t >= T_DAP) veNut(ez(T_DAP, T_DAP + 0.35, t));
    c.restore();
    c.drawImage(tuong, 0, 0, tuong.width, tuong.height, 0, 0, W, H);
    // Vạch ngắm khắc trên kính phía trước ống kính.
    
    c.save();
    c.fillStyle='rgba(176,238,246,.56)';
    for(let i=-15;i<=15;i++) {
      const x=G.gx+i*k.w*.018;
      c.fillRect(x,k.y+5,1,i%5?3:8);
    }
    const left=k.x+Math.max(15,G.catK), top=k.y+Math.max(14,G.catK);
    c.font=(W<600?'10':'12')+'px Consolas, monospace';c.textBaseline='middle';
    c.fillStyle='#d6ecf5';
    c.fillText(TT.trang==='no'?(TT.phatLai?'CAM 02   /   PHÁT LẠI':'CAM 01   /   ĐANG GHI'):'CAM 01   /   BẮC CỰC',left,top);
    c.fillStyle=TT.trang==='cho'?'#91ffd5':'#ff975a';
    c.beginPath();c.arc(left-8,top,2.5,0,Math.PI*2);c.fill();
    if(TT.trang==='no') {
      c.textAlign='right';c.fillText('T+'+Math.max(0,t).toFixed(1)+' s',k.x+k.w-Math.max(15,G.catK),top);
    }
    for(const side of [-1,1]) {
      const x=G.gx+side*(k.w*.5-12);
      c.fillStyle='#c1e0f4aa';
      for(let j=-8;j<=8;j++)c.fillRect(x,k.y+k.h*(.5+j*.021),-side*(j%4?4:10),1);
    }
    c.restore();
    // tường được ánh lửa hắt vào
    if (t >= 0) {
      const a = (ST.giam ? 0.4 : 1) * (0.35 * nong(t) + 0.08 * ez(0, 1, t) * (1 - ez(8, 20, t)));
      if (a > 0.01) { c.save(); c.beginPath(); c.rect(0, 0, W, H); daGiac(c, k, G.catK); c.clip('evenodd'); c.fillStyle = `rgba(255,${Math.round(170 + 60 * nong(t))},120,${a})`; c.fillRect(0, 0, W, H); c.restore(); }
    }
  }

  /* =================== 4. TRÌNH TỰ NỔ =================== */
  const TT = { trang: 'cho', tDem: 0, t0: 0, demCu: -1, coBom: false, suKien: 0, admin: false, xong: false };
  const ranh = () => TT.trang === 'cho' || (TT.trang === 'no' && TT.xong); // đang chờ, hoặc màn nổ đã diễn xong (mây còn lơ lửng)
  let raf = 0, dangMo = false;
  function demBom() { return typeof Phong !== 'undefined' ? Phong.TUI.filter((m) => m.thuoc === 'bomSaHoang').length : 0; }
  function veO() {
    const o = $('tOChu'); if (!o) return;
    const n = demBom();
    o.textContent = n ? `Bom ×${n}` : admin ? 'Admin' : 'Trống';
    $('tO').classList.toggle('co', !!n || admin);
    const ad = $('tramAD'); if (ad) ad.hidden = !admin;
  }
  function bamNutDo() {
    if (TT.trang !== 'cho' || !$('tbDo').classList.contains('mo')) return;
    const n = demBom();
    if (!n && !admin) { am('tom'); noi('gs', chon(TRAM.chuaBom), 'nghiNgo', 6000); $('tO').classList.remove('nhay'); void $('tO').offsetWidth; $('tO').classList.add('nhay'); return; }
    TT.coBom = !!n; TT.trang = 'dem'; TT.tDem = performance.now() / 1000; TT.demCu = -1;
    $('tHuy').hidden = false; $('tLai').hidden = true; $('tbDo').classList.add('dang');
    am('coi', 2.4); sr('Bắt đầu đếm ngược 10 giây.');
    if (LK) LK.bieuCam('soHai');
  }
  function huy() {
    if (TT.trang !== 'dem') return;
    TT.trang = 'cho'; $('tDem').textContent = '--'; $('tHuy').hidden = true; $('tbDo').classList.remove('dang');
    noi('gs', TRAM.huy, 'ngai'); if (LK) LK.bieuCam('binhThuong'); sr('Đã hủy đếm ngược.');
  }
  function kichNo(tg, xemLai2) {
    if (!xemLai2) {
      if (TT.coBom && typeof Phong !== 'undefined') { const mon = Phong.TUI.find((m) => m.thuoc === 'bomSaHoang'); if (mon) Phong.xoaTui(mon); if (window.CheTao) window.CheTao.su('tramNo'); }
      ST.no++; luu(); veO();
    }
    TT.phatLai = xemLai2; TT.trang = 'no'; TT.xong = false; TT.t0 = tg; TT.suKien = 0; HAT = taoHat(); NUT = null;
    $('tDem').textContent = '0'; $('tHuy').hidden = true; $('tLai').hidden = true;
    datLaiNguoi();
    sr('Nổ! Chớp sáng, rồi nấm mây khổng lồ bốc lên.');
  }
  // Diễn xong (sau 20 giây) mà mở nắp lần nữa: dựng lại cảnh chờ (bom mới treo lên, kính mới), mờ dần cho khỏi giật.
  function veLaiCanh() {
    TT.trang = 'cho'; TT.xong = false; TT.phatLai = false; HAT = null; NUT = null; datLaiNguoi(); $('tLai').hidden = true;
    const s = $('tramSan'); if (s) { s.classList.remove('doi-canh'); void s.offsetWidth; s.classList.add('doi-canh'); }
  }
  function xemLai() { if (TT.trang !== 'no') return; noi('gs', TRAM.xemLai, 'vui', 2000); kichNo(performance.now() / 1000 + 1.6, true); }
  function datLaiNguoi() {
    if (GS) { GS.xoaBienHinh(); GS.bieuCam('ngacNhien'); }
    if (LK) LK.bieuCam('soHai');
    $('tbLK').classList.remove('ngat'); $('tbCafe').classList.remove('do'); $('tDoi').classList.remove('goi');
  }
  const SU_KIEN = [
    [0, () => { if (GS) GS.bieuCam('soHai'); }],
    [.72, () => am('vu')],
    [1.4, () => am('bumLon')],
    [3.28, () => am('dap')],
    [4.1, () => am('leng', 4)],
    [6.2, () => am('quat', 6)],
    [T_DAP, () => {
      NUT = taoNut(); am('dapKinh'); am('gio', 4.5);
      if (GS) { GS.bienHinh('tocAfro', 11); GS.bieuCam('choang'); }
      $('tbLK').classList.add('ngat'); if (LK) LK.bieuCam('ngacNhien');
      $('tbCafe').classList.add('do');
    }],
    ...TRAM.sauNo.map(([ts, ai, chu, bc]) => [ts, () => {
      if (ai === 'lk') $('tbLK').classList.remove('ngat');
      noi(ai, chu, bc, ts > 15 ? 7500 : 4200);
      if (ts > 15) $('tDoi').classList.add('goi');
    }]),
    [20, () => { TT.xong = true; $('tLai').hidden = false; $('tbDo').classList.remove('dang', 'mo'); $('tNap').setAttribute('aria-expanded', 'false'); $('tNap').setAttribute('aria-label', 'Mở nắp nút đỏ'); $('tNo').tabIndex = -1; $('tDem').textContent = '--'; if (GS) GS.bieuCam('binhThuong'); }]
  ].sort((a, b) => a[0] - b[0]);

  function vong(now) {
    raf = requestAnimationFrame(vong);
    const tg = now / 1000;
    if (TT.trang === 'dem') {
      const qua = tg - TT.tDem, con = Math.max(0, 10 - Math.floor(qua));
      if (con !== TT.demCu) {
        TT.demCu = con; $('tDem').textContent = String(con);
        $('tDem').classList.remove('nhip'); void $('tDem').offsetWidth; $('tDem').classList.add('nhip');
        if (con > 0) am('bip', con <= 3 ? 1 : 0);
        const l = TRAM.dem[con]; if (l) noi(l[0], l[1], l[2], 2200);
      }
      if (qua >= 10) kichNo(tg);
    }
    const t = TT.trang === 'no' ? tg - TT.t0 : -1;
    if (TT.trang === 'no') {
      while (TT.suKien < SU_KIEN.length && t >= SU_KIEN[TT.suKien][0]) { const f = SU_KIEN[TT.suKien][1]; TT.suKien++; try { f(); } catch (e) { /* bỏ qua */ } }
    }
    try { ve(tg, t); } catch (e) { /* khung hỏng thì bỏ qua khung đó */ }
    hieuUng(t);
  }
  function hieuUng(t) {
    const chop = $('tramChop'), rung = $('tramRung');
    let a = 0;
    if (t >= 0) a = ST.giam ? 0.22 * Math.sin(Math.PI * ra(0, 1.8, t)) : t < 0.1 ? 1 : Math.exp(-(t - 0.1) / 0.35);
    chop.style.opacity = a > 0.003 ? a.toFixed(3) : '0';
    if (ST.giam || t < 1.4) { if (rung.style.transform) rung.style.transform = ''; return; }
    let bien = 0;
    if (t < T_DAP) bien = 2.2 * ez(1.4, 1.8, t);
    else bien = 15 * Math.exp(-(t - T_DAP) / 0.55) + 2.2 * (1 - ez(T_DAP, 9, t));
    if (bien < 0.15) { if (rung.style.transform) rung.style.transform = ''; return; }
    const dt=t-T_DAP;
    rung.style.transform = `translate(${(Math.sin(dt*41)*bien*.62).toFixed(1)}px, ${(Math.cos(dt*29)*bien*.79).toFixed(1)}px) rotate(${(Math.sin(dt*21)*bien*.025).toFixed(2)}deg)`;
  }

  /* =================== 5. NGĂN KÉO: NGOÀI ĐỜI, GÓC PHÓNG XẠ =================== */
  const NGAN_NGUON = { britTsar: 'Britannica', wikiTsar: 'Wikipedia', rerfFAQ: 'RERF', archPTBT: 'Lưu trữ QG Mỹ', iopMay: 'IOP', 'os21-3': 'OpenStax 21.3', 'os21-6': 'OpenStax 21.6' };
  const chipNguon = (ds) => ds.map((k) => (NGUON[k] ? `<a class="nd-ng" href="${NGUON[k].url}" target="_blank" rel="noopener" title="${esc(NGUON[k].ten)}">${NGAN_NGUON[k] || k}</a>` : '')).join('');
  let nganDang = '', truocNgan = null;
  function moNgan(loai) {
    const n = $('tramNgan');
    if (!n.hidden && nganDang === loai) { dongNgan(); return; }
    dungPX(); truocNgan = document.activeElement; nganDang = loai; n.hidden = false; n.className = 'tram-ngan ngan-' + loai;
    const dau = (tieu, them) => `<div class="ngan-dau"><h3 id="nganTieu">${tieu}</h3>${them || ''}<button class="nut ic-nut ngan-dong" id="nganDong" aria-label="Đóng">×</button></div>`;
    if (loai === 'doi') {
      const D = TRAM_DOI;
      n.innerHTML = dau(`${ic('so')} Ngoài đời`, '<span class="nhan-ct">CÓ THẬT</span>') + `<div class="ngan-than">
        <p class="nd-tieu">${esc(D.tieu)}</p>
        <ul class="nd-y">${D.y.map((y) => `<li>${esc(y.chu)} ${chipNguon(y.nguon)}</li>`).join('')}</ul>
        <blockquote class="nd-thay">${ic('thayVinh')}<p>${esc(D.thay.chu)} ${chipNguon(D.thay.nguon)}</p></blockquote>
        <p class="nd-hu">${esc(D.hiepUoc.chu)} ${chipNguon(D.hiepUoc.nguon)}</p>
        <details class="nd-game"><summary>Trong game khác ngoài đời ở đâu?</summary><p>${esc(D.game)}</p></details>
      </div>`;
      if (window.CheTao) window.CheTao.su('tramDoi');
      $('tDoi').classList.remove('goi');
    } else {
      const X = TRAM_PX;
      n.innerHTML = dau(`${ic('phongXa')} Góc phóng xạ`, '<span class="nhan-ct">CÓ THẬT</span>') + `<div class="ngan-than px-than">
        <div class="px-o"><h4>${esc(X.may.ten)}</h4><canvas class="px-cv" id="pxMay" width="320" height="150" role="img" aria-label="Buồng mây: vệt sương hiện rồi tan dọc đường bay của hạt."></canvas>
          <p>${esc(X.may.chu)} ${chipNguon(X.may.nguon)}</p><button class="nut nho" id="pxMayNut">${ic('denKhi')}Bật đèn soi</button></div>
        <div class="px-o"><h4>${esc(X.geiger.ten)}</h4><div class="gg"><div class="gg-mat"><span class="gg-kim" id="ggKim"></span></div><div class="gg-so"><b id="ggSo">0</b><small>tiếng tách</small></div></div>
          <p>${esc(X.geiger.chu)} ${chipNguon(X.geiger.nguon)}</p><button class="nut nho" id="ggNut" aria-pressed="false">${ic('loa')}Bật máy</button></div>
        <div class="px-o"><h4>${esc(X.banRa.ten)}</h4><div class="br"><div class="br-luoi" id="brLuoi" role="img" aria-label="100 nguyên tử"></div><div class="br-cot" id="brCot" aria-hidden="true"></div></div>
          <p class="br-con" id="brCon" aria-live="polite">Còn 100/100</p>
          <p>${esc(X.banRa.chu)} ${chipNguon(X.banRa.nguon)}</p><p class="hang-nut2"><button class="nut nho" id="brNut">${ic('dongHoCat')}Qua 1 chu kỳ</button><button class="nut nho" id="brLai">Làm lại</button></p></div>
      </div>`;
      ganPX();
    }
    $('nganDong').onclick = dongNgan;
    setTimeout(() => $('nganDong').focus({ preventScroll: true }), 30);
  }
  function dongNgan() { dungPX(); const n = $('tramNgan'); n.hidden = true; nganDang = ''; if (truocNgan && truocNgan.focus) truocNgan.focus({ preventScroll: true }); }

  // --- buồng mây, máy Geiger, đồng hồ bán rã ---
  let pxRaf = 0, ggHen = 0, ggSo = 0;
  function dungPX() { cancelAnimationFrame(pxRaf); pxRaf = 0; clearTimeout(ggHen); ggHen = 0; }
  function ganPX() {
    const ghi = (k) => window.CheTao && window.CheTao.su('tramPX', k);
    // buồng mây
    const c = $('pxMay'), g = c.getContext('2d'); let bat = false; const vet = [];
    const taoVet = () => {
      const kieu = Math.random(), x = Math.random() * 320, y = Math.random() * 150, a = Math.random() * 6.283;
      const len = kieu < 0.35 ? 22 + Math.random() * 22 : 80 + Math.random() * 120, w = kieu < 0.35 ? 3.4 : 1.2, cong = kieu > 0.7 ? 0.25 : 0.02, pts = [[x, y]];
      let xx = x, yy = y, aa = a; for (let d = 0; d < len; d += 6) { aa += (Math.random() - 0.5) * cong; xx += Math.cos(aa) * 6; yy += Math.sin(aa) * 6; pts.push([xx, yy]); }
      vet.push({ pts, w, t0: performance.now() });
    };
    const veMay2 = (now) => {
      pxRaf = requestAnimationFrame(veMay2);
      g.fillStyle = '#05070d'; g.fillRect(0, 0, 320, 150);
      if (bat) {
        const lg = g.createLinearGradient(0, 0, 320, 0); lg.addColorStop(0, 'rgba(160,190,255,0.1)'); lg.addColorStop(1, 'rgba(160,190,255,0.02)');
        g.fillStyle = lg; g.fillRect(0, 0, 320, 150);
        if (Math.random() < 0.05) taoVet();
      }
      g.lineCap = 'round'; g.lineJoin = 'round';
      for (let i = vet.length - 1; i >= 0; i--) {
        const v = vet[i], tuoi = (now - v.t0) / 1000; if (tuoi > 2.2) { vet.splice(i, 1); continue; }
        const hien = Math.min(1, tuoi / 0.15), a = 0.85 * (1 - tuoi / 2.2), m = Math.max(1, Math.floor((v.pts.length - 1) * hien));
        g.strokeStyle = `rgba(235,240,255,${a})`; g.lineWidth = v.w + tuoi * 2.2;
        g.beginPath(); g.moveTo(v.pts[0][0], v.pts[0][1] + tuoi * 4); for (let j = 1; j <= m; j++) g.lineTo(v.pts[j][0], v.pts[j][1] + tuoi * 4); g.stroke();
      }
      if (!bat) { g.fillStyle = 'rgba(240,230,200,0.5)'; g.font = '14px "EB Garamond", serif'; g.textAlign = 'center'; g.fillText('Bật đèn để soi', 160, 80); }
    };
    if (!giamHT()) pxRaf = requestAnimationFrame(veMay2); else veMay2(performance.now());
    $('pxMayNut').onclick = () => { bat = !bat; $('pxMayNut').lastChild.textContent = bat ? 'Tắt đèn' : 'Bật đèn soi'; if (bat) { ghi('may'); for (let i = 0; i < 3; i++) taoVet(); if (!pxRaf) veMay2(performance.now()); } };
    // máy Geiger: tiếng tách ngẫu nhiên, thưa (mô phỏng phóng xạ nền)
    let ggBat = false;
    const tach = () => {
      if (!ggBat) return;
      ggSo++; $('ggSo').textContent = ggSo; am('tach', 0.45);
      const kim = $('ggKim'); kim.style.transform = `rotate(${-50 + Math.random() * 70}deg)`; setTimeout(() => { if (kim) kim.style.transform = 'rotate(-55deg)'; }, 120);
      ggHen = setTimeout(tach, -Math.log(1 - Math.random()) * 1400);
    };
    $('ggNut').onclick = () => { ggBat = !ggBat; $('ggNut').setAttribute('aria-pressed', String(ggBat)); $('ggNut').lastChild.textContent = ggBat ? 'Tắt máy' : 'Bật máy'; clearTimeout(ggHen); if (ggBat) { ghi('geiger'); ggHen = setTimeout(tach, 400); } };
    // đồng hồ bán rã: 100 nguyên tử
    let con = Array(100).fill(true); const lsu = [100];
    const veLuoi = (vuaRa) => {
      $('brLuoi').innerHTML = con.map((x, i) => `<i class="${x ? 'con' : 'ra'}${vuaRa && vuaRa.has(i) ? ' vua' : ''}" style="--d:${((i % 10) * 0.02 + Math.floor(i / 10) * 0.015).toFixed(3)}s"></i>`).join('');
      const n = con.filter(Boolean).length; $('brCon').textContent = `Còn ${n}/100 sau ${lsu.length - 1} chu kỳ`;
      $('brCot').innerHTML = lsu.slice(-9).map((v, i) => `<span style="--h:${v}%"><b>${v}</b><small>${lsu.length > 9 ? lsu.length - 9 + i : i}</small></span>`).join('');
    };
    veLuoi();
    $('brNut').onclick = () => { const ra2 = new Set(); con = con.map((x, i) => { if (x && Math.random() < 0.5) { ra2.add(i); return false; } return x; }); lsu.push(con.filter(Boolean).length); veLuoi(ra2); am('lepBep', Math.min(12, ra2.size), 0.5); ghi('banRa'); };
    $('brLai').onclick = () => { con = Array(100).fill(true); lsu.length = 0; lsu.push(100); veLuoi(); };
  }

  /* =================== 6. MỞ, ĐÓNG =================== */
  function mo(o = {}) {
    const du = soManh() >= 12;
    if (!admin && !du && !ST.mo) { toast('Trạm thử nghiệm còn khóa: ghép đủ 12 mảnh bản đồ Sphaera Chemica.', 4500); return; }
    if (P.G && P.G.suCo) { toast('Đang có sự cố! Xử lý xong rồi hãy đi.'); return; }
    if (dangMo) return;
    const lanDau = du && !ST.mo;
    if (lanDau) { ST.mo = true; luu(); moNguyenLieuBom(false); }
    dung(); capNhat();
    truocMo = document.activeElement;
    const tr = $('tram'); tr.hidden = false; dangMo = true;
    const app = document.querySelector('.app'); if (app) app.inert = true;
    document.documentElement.classList.add('dang-tram');
    am('nhac', false); const r = $('dvRadio'); if (r) r.classList.remove('bat');
    if (!ST.giam && !giamHT()) { tr.classList.remove('vao'); void tr.offsetWidth; tr.classList.add('vao'); am('cua'); setTimeout(() => am('dinh'), 420); } else am('dinh');
    requestAnimationFrame(() => {
      hinh(); TT.trang = 'cho'; HAT = null; NUT = null; datLaiNguoi(); if (GS) GS.bieuCam('binhThuong'); if (LK) LK.bieuCam('binhThuong');
      $('tDem').textContent = '--'; $('tHuy').hidden = true; $('tLai').hidden = true; veO();
      cancelAnimationFrame(raf); raf = requestAnimationFrame(vong);
      $('tRoi').focus({ preventScroll: true });
    });
    const loi = lanDau || (!ST.daChao) ? TRAM.chao : [chon(TRAM.chaoLai)];
    if (loi === TRAM.chao) { ST.daChao = true; luu(); }
    loi.forEach(([ai, chu, bc], i) => setTimeout(() => { if (dangMo && TT.trang === 'cho') noi(ai, chu, bc, 2600); }, 900 + i * 2700));
    const sau = 900 + loi.length * 2700;
    if (o.tuTui && demBom()) setTimeout(() => dangMo && TT.trang === 'cho' && noi('gs', TRAM.coBom, 'vui', 5000), sau);
    else if (admin && !demBom()) setTimeout(() => dangMo && TT.trang === 'cho' && noi('gs', TRAM.admin, 'tuHao', 3500), sau);
  }
  function dong() {
    if (!dangMo) return;
    dangMo = false; cancelAnimationFrame(raf); raf = 0; dungPX();
    TT.trang = 'cho'; HAT = null; NUT = null;
    const tr = $('tram'); tr.hidden = true; tr.classList.remove('vao');
    $('tramNgan').hidden = true; $('tramRung').style.transform = ''; $('tramChop').style.opacity = '0';
    const app = document.querySelector('.app'); if (app) app.inert = false;
    document.documentElement.classList.remove('dang-tram');
    if (GS) GS.xoaBienHinh();
    if (truocMo && truocMo.focus && document.contains(truocMo)) truocMo.focus({ preventScroll: true });
  }

  /* ---------- khởi động ---------- */
  chenNut(); ganCuChi();
  const sm = $('soManh'); if (sm && window.MutationObserver) new MutationObserver(capNhat).observe(sm, { childList: true, characterData: true, subtree: true });
  return { mo, dong, daMo: () => !!ST.mo, laAdmin: () => admin };
})();
