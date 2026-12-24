/* PHÒNG HÓA BÙM! — CÁC PHÒNG: điều hướng, kéo thả, chọn gram, Xưởng bào chế, Phòng Mr. Vinh Messi, túi đồ */
const Phong = (() => {
  const $ = (id) => document.getElementById(id);
  const P = window.__phb;
  const R = (a, b) => a + Math.random() * (b - a);
  const chon = (a) => a[Math.floor(Math.random() * a.length)];
  const docLS = (k, md) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? md : v; } catch (e) { return md; } };
  const su = (k, v) => window.CheTao && window.CheTao.su(k, v);
  const hiemHTML = (h) => h ? `<span class="hiem h${h}">${DO_HIEM[h].ten}</span>` : '';
  const ghiLS = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* bỏ qua */ } };

  /* ================= KÉO THẢ DÙNG CHUNG ================= */
  function keo(el, o) {
    el.addEventListener('pointerdown', (e) => {
      if (o.chiChuot && e.pointerType === 'touch') return;
      if (e.button > 0) return;
      const sx = e.clientX, sy = e.clientY; let dang = false, ghost = null;
      const move = (ev) => {
        if (!dang) { if (Math.hypot(ev.clientX - sx, ev.clientY - sy) < 6) return; dang = true; ghost = o.batDau ? o.batDau(ev) : null; document.body.classList.add('dang-keo'); }
        ev.preventDefault(); if (o.di) o.di(ev.clientX, ev.clientY, ghost);
        if (!o.khongCuon) { if (ev.clientY < 70) window.scrollBy(0, -16); else if (ev.clientY > window.innerHeight - 50) window.scrollBy(0, 16); }
      };
      const up = (ev) => {
        window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up);
        document.body.classList.remove('dang-keo');
        if (dang) { el.dataset.vuaKeo = '1'; setTimeout(() => delete el.dataset.vuaKeo, 60); if (o.tha) o.tha(ev.clientX, ev.clientY, ghost); }
      };
      window.addEventListener('pointermove', move, { passive: false }); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
    });
  }
  function bongKeo(html, x, y) { const d = document.createElement('div'); d.className = 'bong-keo'; d.innerHTML = html; document.body.appendChild(d); dat(d, x, y); return d; }
  function dat(d, x, y) { d.style.left = x + 'px'; d.style.top = y + 'px'; }
  function trong(el, x, y) { const r = el.getBoundingClientRect(); return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom; }

  /* ================= HỘP CHỌN GRAM ================= */
  const NHO = docLS('phb:gram', {});
  const logToG = (v) => Math.round(Math.pow(10, -1 + v * 0.037) * 10) / 10; // 0..100 -> 0,1..~5000 g
  const gToLog = (g) => Math.max(0, Math.min(100, (Math.log10(Math.max(0.1, g)) + 1) / 0.037));
  function gramMacDinh(khu) { return NHO[khu] && NHO[khu].tuDong ? NHO[khu].g : 10; }
  // sua: {g0} sửa lượng một chất đang trong cốc, không đổi lượng mặc định
  function hoiGram(ten, khu, sua) {
    if (!sua && NHO[khu] && NHO[khu].tuDong) return Promise.resolve(NHO[khu].g);
    return new Promise((xong) => {
      const m = $('manGram'), g0 = sua ? sua.g0 : (khu === 'lab' ? gramMacDinh('lab') : (NHO[khu] && NHO[khu].g) || 10);
      $('gNho').closest('label').hidden = !!sua || khu === 'lab';
      $('gTen').textContent = ten;
      const thanh = $('gThanh'), so = $('gSo');
      thanh.value = gToLog(g0); so.value = g0;
      $('gNho').checked = false;
      thanh.oninput = () => { so.value = logToG(+thanh.value); };
      so.oninput = () => { thanh.value = gToLog(+so.value || 0.1); };
      m.querySelectorAll('[data-g]').forEach((b) => (b.onclick = () => { so.value = b.dataset.g; thanh.value = gToLog(+b.dataset.g); }));
      const dong = (v) => { m.hidden = true; document.removeEventListener('keydown', phim); xong(v); };
      const phim = (e) => { if (e.key === 'Escape') dong(null); if (e.key === 'Enter') $('gOk').click(); };
      $('gOk').onclick = () => {
        const g = Math.max(0.1, Math.min(99999, +so.value || 10));
        if (!sua) { NHO[khu] = { g, tuDong: khu === 'lab' || $('gNho').checked }; ghiLS('phb:gram', NHO); capNutGram(); }
        su('gram', g); dong(g);
      };
      $('gHuy').onclick = () => dong(null);
      m.hidden = false; document.addEventListener('keydown', phim); so.focus(); so.select();
    });
  }
  function capNutGram() {
    document.querySelectorAll('[data-nut-gram]').forEach((b) => {
      const n = NHO[b.dataset.nutGram];
      const lab = b.dataset.nutGram === 'lab';
      const chu = lab ? `${gramMacDinh('lab')} g` : n && n.tuDong ? `${n.g} g` : 'hỏi', tieuDe = lab ? `Mỗi lần cho ${gramMacDinh('lab')} g (bấm để đổi)` : n && n.tuDong ? `Lượng: ${n.g} g mỗi lần (bấm để hỏi lại)` : 'Lượng: hỏi mỗi lần';
      const nh = b.querySelector('.nhan-nut'); if (nh) nh.textContent = chu; else b.textContent = tieuDe;
      b.title = tieuDe; b.setAttribute('aria-label', tieuDe);
      b.setAttribute('aria-pressed', String(!!(n && n.tuDong)));
    });
  }
  document.querySelectorAll('[data-nut-gram]').forEach((b) => (b.onclick = () => {
    const k = b.dataset.nutGram;
    if (k === 'lab') { hoiGram('Lượng mỗi lần cho vào', 'lab', { g0: gramMacDinh('lab') }).then((g) => { if (g != null) { NHO.lab = { g, tuDong: true }; ghiLS('phb:gram', NHO); capNutGram(); } }); return; }
    if (NHO[k] && NHO[k].tuDong) { NHO[k].tuDong = false; ghiLS('phb:gram', NHO); capNutGram(); P.toast('Sẽ hỏi số gram mỗi lần cho vào.'); }
    else hoiGram('mặc định', k).then((g) => g != null && NHO[k] && (NHO[k].tuDong = true, ghiLS('phb:gram', NHO), capNutGram()));
  }));
  capNutGram();

  /* ================= ĐIỀU HƯỚNG PHÒNG ================= */
  const TEN_PHONG = { lab: 'Phòng thí nghiệm', xuong: 'Xưởng bào chế', gs: 'Phòng Mr. Vinh Messi' };
  let phongHienTai = 'lab';
  function diToi(p) {
    if (p === phongHienTai) return;
    if (P.G.suCo && p !== 'lab') { P.toast('Đang có sự cố! Xử lý xong rồi hãy đi.'); return; }
    if (P.G.dangChay && phongHienTai === 'lab') { P.toast('Phản ứng đang chạy, xem xong đã!'); return; }
    const cu = $('phong-' + phongHienTai), moi = $('phong-' + p);
    cu.hidden = true; moi.hidden = false; moi.classList.remove('vao-phong'); void moi.offsetWidth; moi.classList.add('vao-phong');
    LuotLoi.xoa(); phongHienTai = p; if (window.Ao) window.Ao.vao(p); else AmThanh.cua();
    document.querySelectorAll('[data-phong]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.phong === p)));
    if (p === 'gs') { chaoGS(); } else if (p === 'xuong') veNoi();
    if (window.Truyen) window.Truyen.vao(p);
    if (p !== 'gs') AmThanh.nhac(false), $('dvRadio') && $('dvRadio').classList.remove('bat');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  document.querySelectorAll('[data-phong], [data-di]').forEach((b) => (b.onclick = () => diToi(b.dataset.phong || b.dataset.di)));

  /* ================= TÚI ĐỒ ================= */
  let TUI = docLS('phb:tui', []);
  const DA_LAM = new Set(docLS('phb:cong-thuc', []));
  function luuTui() { ghiLS('phb:tui', TUI.slice(0, 40)); }
  function themTui(mon) {
    if (mon.loai === 'mau' && TUI.some((t) => t.loai === 'mau' && t.pu === mon.pu)) return false;
    TUI.unshift(Object.assign({ ma: Date.now().toString(36) + Math.random().toString(36).slice(2, 6) }, mon)); TUI = TUI.slice(0, 40); luuTui(); veTui(); return true;
  }
  const MANH = (g) => (g < 20 ? { ten: 'nhẹ', giay: 8 } : g <= 500 ? { ten: 'vừa', giay: 14 } : { ten: 'cực mạnh', giay: 22 });
  function moTa(mon) {
    if (mon.loai === 'mau') {
      const pu = PHAN_UNG.find((p) => p.id === mon.pu);
      return { ten: 'Mẫu: ' + (pu ? pu.ten : '?'), mau: '#bfe9ff', nhan: '<span class="nhan-ct">CÓ THẬT</span>', phu: 'Phản ứng có thật, hiệu ứng game phóng đại', pu, hiem: 0 };
    }
    if (mon.loai === 'vat') { const v = ARC1.kyVat[mon.vat]; return { ten: v.ten, mau: v.mau, nhan: '', phu: v.chu, hiem: 0, vat: true, hinh: v.hinh }; } // kỷ vật của cốt truyện: để ngắm, không đưa ai uống được
    const t = THUOC[mon.thuoc];
    if (t.bom) return { ten: t.ten, mau: t.mau, nhan: hiemHTML(t.hiem) + '<span class="nhan-kt">KHÔNG CÓ THẬT</span>', phu: 'Chỉ dùng ở Trạm thử nghiệm', t, hiem: t.hiem, bom: true };
    return { ten: t.ten, mau: t.mau, nhan: hiemHTML(t.hiem) + (t.nhan === 'that' ? '<span class="nhan-ct">CÓ THẬT</span>' : '<span class="nhan-kt">KHÔNG CÓ THẬT</span>'), phu: `${mon.g} g · độ mạnh ${MANH(mon.g).ten}${Array.isArray(t.bh) ? ' · biến hình kết hợp ' + t.bh.length : ''}`, t, hiem: t.hiem };
  }
  const hinhMon = (d, id) => (d.vat ? `<span class="chai-thuoc tr-vat">${d.hinh}</span>` : chaiHTML(d.mau, id));
  const chaiHTML = (mau, id) => { const p = window.PX && PX.thuoc(id); return p ? `<img class="chai-thuoc px" src="${p}" alt="" draggable="false">` : `<span class="chai-thuoc" style="--m:${mau}"></span>`; };
  function veTui() {
    for (const [id, coDua] of [['tuiX', false], ['tuiGS', true]]) {
      const box = $(id); if (!box) continue;
      if (!TUI.length) { box.innerHTML = `<p class="tui-trong">Túi trống. ${coDua ? 'Pha thuốc ở Xưởng rồi mang sang đây.' : 'Thuốc pha xong nằm ở đây.'}</p>`; continue; }
      box.innerHTML = TUI.map((m) => { const d = moTa(m); return `<div class="mon${d.bom ? ' mon-bom' : ''}" data-ma="${m.ma}">${hinhMon(d, m.thuoc)}<div class="mon-chu"><b>${d.ten}</b>${d.nhan}<small>${d.phu}</small></div>${d.bom ? `<span class="nut-dua"><button class="nut nho nut-tram" data-tram="${m.ma}"><i class="ic" data-ic="nam" aria-hidden="true"></i>Mang ra Trạm</button></span>` : coDua && !d.vat ? `<span class="nut-dua"><button class="nut nho" data-dua="${m.ma}">Đưa thầy</button>${window.CheTao ? `<button class="nut nho lk" data-dua-liko="${m.ma}">Đưa Liko</button>` : ''}</span>` : ''}</div>`; }).join('');
      box.querySelectorAll('[data-tram]').forEach((b) => (b.onclick = () => (window.Tram ? window.Tram.mo({ tuTui: true }) : P.toast('Trạm thử nghiệm chưa mở.'))));
      if (coDua) {
        box.querySelectorAll('[data-dua]').forEach((b) => (b.onclick = () => duaThay(b.dataset.dua)));
        box.querySelectorAll('[data-dua-liko]').forEach((b) => (b.onclick = () => window.CheTao && window.CheTao.duaLiko(b.dataset.duaLiko)));
        box.querySelectorAll('.mon').forEach((el) => keo(el, {
          chiChuot: true,
          batDau: (e) => bongKeo((() => { const m = TUI.find((t) => t.ma === el.dataset.ma); return hinhMon(moTa(m), m.thuoc); })(), e.clientX, e.clientY),
          di: (x, y, g) => { dat(g, x, y); $('gsKhung').classList.toggle('nhan-do', trong($('gsKhung'), x, y)); const lk = $('likoKhung'); if (lk) lk.classList.toggle('nhan-do', trong(lk, x, y)); },
          tha: (x, y, g) => { g.remove(); $('gsKhung').classList.remove('nhan-do'); const lk = $('likoKhung'); if (lk) lk.classList.remove('nhan-do'); if (trong($('gsKhung'), x, y)) duaThay(el.dataset.ma); else if (lk && trong(lk, x, y) && window.CheTao) window.CheTao.duaLiko(el.dataset.ma); }
        }));
      }
    }
    $('soTui') && ($('soTui').textContent = TUI.length);
  }

  /* ================= XƯỞNG BÀO CHẾ ================= */
  const X = { noi: [], lua: false, khuay: 0, ban: false };
  const NL = Object.fromEntries(NGUYEN_LIEU.map((n) => [n.id, n]));
  const coNL = (n) => (window.CheTao ? window.CheTao.coNL(n.id) : !n.mo && !n.che);
  function theNL(n) { return `<button class="lo nl" data-nl="${n.id}" style="--h:${DO_HIEM[n.hiem || 1].mau}">${nlHinh(n)}<span class="tn"><b>${n.ten}</b></span><span class="${n.that ? 'nhan-ct' : 'nhan-kt'} nho">${n.that ? 'CÓ THẬT' : 'HƯ CẤU'}</span>${hiemHTML(n.hiem || 1)}</button>`; }
  function veNguyenLieu() {
    const box = $('xNL');
    const nhom = [['Nguyên liệu', (n) => (n.tang === 1 || !n.tang) && !n.la], ['Bán thành phẩm (tự chế)', (n) => n.tang === 2], ['Tinh chất (tự chế)', (n) => n.tang === 3], ['Chất lạ (Tủ Ngẫu Biến)', (n) => !!n.la]];
    const coTat = NGUYEN_LIEU.filter(coNL);
    box.innerHTML = nhom.map(([ten, f]) => { const ds = coTat.filter(f).sort((a, b) => (a.hiem || 1) - (b.hiem || 1)); return ds.length ? `<h3 class="nhom-nl">${ten} <small>${ds.length}</small></h3>` + ds.map(theNL).join('') : ''; }).join('')
      + `<p class="nhom-nl khoa-nl"><i class="ic" data-ic="khoa" aria-hidden="true"></i> Còn ${NGUYEN_LIEU.filter((n) => !n.la).length - coTat.filter((n) => !n.la).length} món chưa mở <button class="lien" data-mo-cay>Xem cây chế tạo</button></p>`;
    const nCay = box.querySelector('[data-mo-cay]'); if (nCay) nCay.onclick = () => window.CheTao && window.CheTao.moCay();
    box.querySelectorAll('.nl').forEach((b) => {
      b.onclick = () => { if (b.dataset.vuaKeo) return; choVaoNoi(b.dataset.nl); };
      keo(b, {
        chiChuot: true,
        batDau: (e) => bongKeo(nlHinh(NL[b.dataset.nl]), e.clientX, e.clientY),
        di: (x, y, g) => {
          dat(g, x, y);
          // Gói 2: kéo lên một lọ khác = ghép nhanh; kéo vào nồi như cũ
          const dich = window.GhepNhanh && document.elementFromPoint(x, y)?.closest('#xNL .nl');
          box.querySelectorAll('.nl.gn-dich').forEach((e) => e !== dich && e.classList.remove('gn-dich'));
          if (dich && dich !== b) dich.classList.add('gn-dich');
          $('sanXuong').classList.toggle('nhan-do', !dich && trong($('sanXuong'), x, y));
        },
        tha: (x, y, g) => {
          g.remove(); $('sanXuong').classList.remove('nhan-do'); box.querySelectorAll('.gn-dich').forEach((e) => e.classList.remove('gn-dich'));
          const dich = window.GhepNhanh && document.elementFromPoint(x, y)?.closest('#xNL .nl');
          if (dich && dich !== b) { window.GhepNhanh.ghep(b.dataset.nl, dich.dataset.nl); return; }
          if (trong($('sanXuong'), x, y)) choVaoNoi(b.dataset.nl);
        }
      });
    });
  }
  async function choVaoNoi(id) {
    if (X.ban) return;
    if (X.noi.length >= 5) { P.toast('Nồi đầy rồi (tối đa 5 thứ). Múc ra hoặc đổ bỏ.'); return; }
    const n = NL[id];
    const g = await hoiGram(n.ten, 'xuong'); if (g == null) return;
    X.noi.push({ id, g }); X.khuay = 0;
    matNoi.them(n.mau);
    AmThanh.tom(); $('xNoiSvg').classList.remove('toe'); void $('xNoiSvg').offsetWidth; $('xNoiSvg').classList.add('toe');
    veNoi();
    if (g >= 3000) noiNho('Hơn 3 ký?! Cái nồi này không phải nồi lẩu đâu!', 'ngacNhien');
  }
  function mauNoi() {
    if (!X.noi.length) return '#2c3a2e';
    let r = 0, gg = 0, b = 0, w = 0;
    for (const m of X.noi) { const c = parseInt(NL[m.id].mau.slice(1), 16); const k = Math.log10(m.g + 1.5); r += ((c >> 16) & 255) * k; gg += ((c >> 8) & 255) * k; b += (c & 255) * k; w += k; }
    return `rgb(${Math.round(r / w)},${Math.round(gg / w)},${Math.round(b / w)})`;
  }
  // Mặt nồi dùng cùng hệ tọa độ với SVG để dòng nước khớp với mép đồng.
  const matNoi = (() => {
    const svg = $('xNoiSvg'), muoi = $('xMuoi');
    $('xLong').insertAdjacentHTML('afterend', `
      <defs>
        <radialGradient id="xpLua" cy=".9" r=".6">
          <stop stop-color="#ffca50" stop-opacity=".8"/><stop offset=".42" stop-color="#f0521d" stop-opacity=".48"/><stop offset="1" stop-color="#f04414" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <path id="xpHong" d="M34 154 Q150 194 266 154 Q244 234 150 238 Q56 232 34 154Z" fill="url(#xpLua)"/>
      <g transform="translate(150 173)" fill="#1b1b22" stroke="url(#dongX)">
        <circle r="21" stroke-width="3"/><circle r="17" stroke-width=".9"/>
        <path d="M0 -14 Q3 -2 13 0 Q3 2 0 14 Q-3 2 -13 0 Q-3 -2 0 -14Z" fill="#d69c56" stroke-width="1"/>
        <circle id="xpNgoc" r="4" stroke="#ffdf99"/>
      </g>
      <path d="M55 174 Q64 214 143 233 M245 174 Q236 214 157 233" stroke="#f0bb6080" stroke-width="1" fill="none"/>
      <foreignObject x="26" y="-24" width="248" height="151" pointer-events="none" aria-hidden="true">
        <canvas xmlns="http://www.w3.org/1999/xhtml" id="xpNuoc" width="744" height="453" style="display:block;width:248px;height:151px"></canvas>
      </foreignObject>`);
    const c = $('xpNuoc').getContext('2d'), tau = Math.PI*2, slow = matchMedia('(prefers-reduced-motion: reduce)');
    const sin = Math.sin, cos = Math.cos;
    let frame=0, last=0, goc=0, toc=0, them=-10, ket=-10, thanhPham=null, gocMuoi=0, quay=0;
    function draw(ms) {
      frame=0;
      if (phongHienTai !== 'xuong') return;
      const t=ms/1000, dt=Math.min(.1,t-last);
      if (dt < .032) { start(); return; }
      last=t;
      if (!slow.matches && (X.lua || Math.abs(toc)>.012 || t-them<2 || t-ket<1.8 || quay>0)) start();
      c.setTransform(3,0,0,3,372,366); c.clearRect(-124,-122,248,151);
      toc*=Math.exp(-dt*1.65); goc+=toc*dt;
      const doXoay = Math.min(1,Math.abs(toc)/5), co = X.noi.length>0;
      c.save(); c.beginPath(); c.ellipse(0,0,114,20,0,0,tau); c.clip();
      c.scale(1,20/114);
      const shade=c.createRadialGradient(-5,8,2,0,0,115);
      shade.addColorStop(0,'rgba(8,10,20,'+(.14+.53*doXoay)+')'); shade.addColorStop(.36,'#eafffc28');
      shade.addColorStop(.73,'#120d271c'); shade.addColorStop(.96,'#0d111881');shade.addColorStop(1,'#fedfad9c');
      c.fillStyle=shade; c.fillRect(-115,-115,230,230);
      c.lineCap='round';
      for(let i=0;i<20;i++){
        const a=goc+i*2.4, r=15+(i*31)%91;
        c.strokeStyle=co && i%2===0 ? NL[X.noi[i%X.noi.length].id].mau : '#fff6d3';
        c.globalAlpha=co ? .3+.32*doXoay : .17; c.lineWidth=i%2?1.1:4;
        c.beginPath();
        for(let j=0;j<18;j++){
          const p=a+j*.043, s=r-j*doXoay*.81;
          c.lineTo(s*cos(p),s*sin(p));
        }
        c.stroke();
      }
      const f=t-them;
      if(co && f<1.35){
        c.globalAlpha=.92*(1-f/1.35);c.strokeStyle='#fffbd6';c.lineWidth=3;
        c.beginPath();c.arc(0,0,9+104*f,0,tau);c.stroke();
        c.fillStyle=NL[X.noi[X.noi.length-1].id].mau;c.beginPath();c.arc(0,0,11+30*f,0,tau);c.fill();
      }
      c.restore();
      if(co) for(let i=0;i<(X.lua?25:8);i++){
        const a=i*3.83+goc*.74, r=24+((i*47)%76), x=r*cos(a), y=r*sin(a)*.17;
        const age=(t*(X.lua ? .94 : .41)+i*.37)%1, b=(X.lua?3.8:1.95)*sin(age*Math.PI);
        c.fillStyle='#3d303444';c.strokeStyle='#ffffecac';c.lineWidth=.58;
        c.beginPath();c.arc(x,y-b*.42,b,0,tau);c.fill();c.stroke();
        c.fillStyle='#fffde9';c.beginPath();c.arc(x-.22*b,y-.76*b,b*.27,0,tau);c.fill();
      }
      if(X.lua && co){
        for(let i=0;i<6;i++){
          const f=(t*.46+i*.62)%1;
          c.strokeStyle='rgba(243,255,231,'+(.28*sin(f*Math.PI))+')';c.lineWidth=1+f*4;
          c.beginPath();
          for(let j=0;j<22;j++){
            const h=76*f+j;
            c.lineTo(-77+29*i+sin(i+h*.09-t*2)*(h*.12),-h);
          }
          c.stroke();
        }
      }
      if(quay>0 && !muoi.classList.contains('dang')){
        const d=Math.min(quay,dt*11);quay-=d;gocMuoi+=d;
        if(!quay || slow.matches) muoi.style.translate='';
        else muoi.style.translate=((cos(gocMuoi)-1)*57*svg.clientWidth/300)+'px '+(sin(gocMuoi)*12*svg.clientWidth/300)+'px';
      }
      const k=(t-ket)/1.55;
      if(thanhPham && k<1){
        c.globalAlpha=sin(Math.PI*k);
        for(let i=1;i<=18;i++){
          const a=i*2.4+k*3, x=cos(a)*(80-55*k), y=-k*(60+(i*19)%50)+8*sin(a);
          c.fillStyle=i%2?thanhPham.mau:'#fff1be';
          c.beginPath();c.moveTo(x,y-4);c.lineTo(x+1.8,y);c.lineTo(x,y+4);c.lineTo(x-1.8,y);c.fill();
        }
        c.globalAlpha=1;
      }
    }
    function start(){if(!frame)frame=requestAnimationFrame(draw)}
    return {start,
      them(mau){them=performance.now()/1000;svg.style.setProperty('--toe',mau);start()},
      khuay(d){toc=d;start()},
      bam(){quay=Math.min(tau*2,quay+tau);toc=9;start()},
      lay(t){if(t.hiem>=4){thanhPham=t;ket=performance.now()/1000;toc=12;start()}}
    };
  })();
  function veNoi() {
    $('xpNgoc').setAttribute('fill', mauNoi());
    $('xNoiSvg').classList.toggle('xpNong', X.lua);
    matNoi.start();
    $('xLong').setAttribute('fill', mauNoi());
    $('xLua').style.display = X.lua ? '' : 'none';
    $('xNoiSvg').classList.toggle('soi', X.lua && X.noi.length > 0);
    const tong = X.noi.reduce((s, m) => s + m.g, 0);
    $('noiDs').innerHTML = X.noi.length ? '<span class="nhan">Trong nồi</span>' + X.noi.map((m, i) => `<span class="the-coc">${NL[m.id].ten} · ${m.g} g</span>`).join('') + `<span class="the-coc tong">Tổng ${Math.round(tong * 10) / 10} g</span>` : '<span class="nhan">Nồi trống</span>';
    $('xKhuay').textContent = `${Math.min(X.khuay, 3)}/3`;
    $('xLuaNut').title = X.lua ? 'Lửa dưới nồi: đang cháy' : 'Lửa dưới nồi: tắt';
    $('xLuaNut').setAttribute('aria-pressed', String(X.lua));
  }
  $('xLuaNut').onclick = () => { X.lua = !X.lua; if (X.lua) AmThanh.vu(); veNoi(); };
  $('xDo').onclick = () => { if (X.ban) return; X.noi = []; X.khuay = 0; veNoi(); P.toast('Đã đổ nồi.'); };
  function khuay1() { if (!X.noi.length) { P.toast('Nồi trống, khuấy không khí à?'); return; } X.khuay++; AmThanh.xeo(0.3); $('xNoiSvg').style.setProperty('--xoay', (X.khuay * 120) + 'deg'); veNoi(); if (X.khuay === 3) P.toast('Đủ 3 vòng! Bấm "Múc ra chai".'); }
  $('xKhuayNut').onclick = () => {
    if (X.ban) return;
    khuay1(); if (X.noi.length) matNoi.bam();
  };
  // kéo muôi quanh nồi để khuấy
  (() => {
    const m = $('xMuoi'); let gocCu = null, tich = 0;
    keo(m, {
      khongCuon: true,
      batDau: () => { gocCu = null; tich = 0; m.classList.add('dang'); return null; },
      di: (x, y) => {
        const r = $('xNoiSvg').getBoundingClientRect(); const cx = r.left + r.width / 2, cy = r.top + r.height * 98/270;
        m.style.translate='';
        const s = $('sanXuong').getBoundingClientRect();
        m.style.left = (x - s.left) + 'px'; m.style.top = (y - s.top) + 'px';
        const g = Math.atan2(y - cy, x - cx);
        if (gocCu != null) { let d = g - gocCu; if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; matNoi.khuay(Math.min(10,Math.max(-10,d*50))); tich += Math.abs(d); if (tich >= Math.PI * 2) { tich -= Math.PI * 2; khuay1(); } }
        gocCu = g; $('xNoiSvg').style.setProperty('--xoay', (g * 57.3) + 'deg');
      },
      tha: () => { m.classList.remove('dang'); m.style.left = ''; m.style.top = ''; }
    });
  })();
  $('xMuc').onclick = async () => {
    if (X.ban) return;
    if (!X.noi.length) { P.toast('Nồi trống.'); return; }
    if (X.khuay < 3) { noiNho('Khuấy đủ 3 vòng đã! Kéo cái muôi vòng quanh nồi, hoặc bấm nút Khuấy.', 'nghiNgo'); return; }
    X.ban = true;
    const ids = X.noi.map((m) => m.id), tong = X.noi.reduce((s, m) => s + m.g, 0);
    const bo = new Set(ids);
    let ct = CONG_THUC.filter((c) => c.can.length === bo.size && c.can.every((k) => bo.has(k)) && (!c.lua || X.lua)).sort((a, b) => b.can.length - a.can.length)[0];
    // Gói 2: thuốc bậc cao còn niêm phong (cửa ải theo bậc) thì giữ nguyên nồi, báo còn thiếu gì
    const niem = ct && ct.thuoc && window.SachThuoc ? window.SachThuoc.khoa(ct.thuoc) : null;
    if (niem) { X.ban = false; noiNho(niem.loi, 'nghiNgo'); P.toast(niem.loi + ' Mở Sách Thuốc để xem tiến độ.', 5000); return; }
    if (ct && ct.vat) {
      matNoi.lay(NL[ct.vat]);
      const s = $('xNoiSvg'); s.classList.add('phut'); AmThanh.phut(); AmThanh.leng(10);
      await new Promise((r) => setTimeout(r, 900)); s.classList.remove('phut');
      raVat(ct.vat);
      X.noi = []; X.khuay = 0; veNoi(); X.ban = false; return;
    }
    // Cốt truyện: Thuốc Hồi Âm chế gần đúng thì có cảnh riêng, không tính là thuốc thất bại
    if (!ct && window.Truyen && window.Truyen.ganDung(ids)) { AmThanh.phut(); P.toast('Gần đúng rồi! Đem qua cho Bá tước nếm một ngụm xem.', 4000); X.noi = []; X.khuay = 0; veNoi(); X.ban = false; return; }
    const thuoc = ct ? ct.thuoc : 'thatBai';
    matNoi.lay(THUOC[thuoc]);
    const thieuLua = !ct && CONG_THUC.some((c) => c.can.length === bo.size && c.can.every((k) => bo.has(k)) && c.lua && !X.lua);
    const s = $('xNoiSvg'); s.classList.add('phut'); AmThanh.phut(); AmThanh.leng(8);
    await new Promise((r) => setTimeout(r, 900));
    s.classList.remove('phut');
    raThuoc(thuoc, Math.round(tong * 10) / 10, { thieuLua });
    X.noi = []; X.khuay = 0; veNoi(); X.ban = false;
  };
  // Ra một thuốc (dùng chung cho nồi và bàn ghép nhanh): bỏ vào túi, ghi công thức đã làm, báo kết quả.
  // o.nhanh: làm ở bàn ghép nhanh (không nói câu nồi). Trả true nếu là lần đầu chế thuốc này.
  function raThuoc(thuoc, g, o = {}) {
    themTui({ loai: 'thuoc', thuoc, g });
    const t = THUOC[thuoc];
    const moi = !DA_LAM.has(thuoc); DA_LAM.add(thuoc); ghiLS('phb:cong-thuc', [...DA_LAM]);
    su('che', thuoc);
    if (thuoc === 'muaNguoc') window.Vinh?.moKhoa();
    if (t.bom) noiNho(TRAM.xuong, 'soHai');
    else if ((t.hiem || 0) >= 5) noiNho(`Bậc ${DO_HIEM[t.hiem].ten}?! Đưa tôi xem nào... à không, đưa tôi UỐNG nào!`, 'meMan');
    $('xKetQua').innerHTML = `<div class="kq" style="--h:${DO_HIEM[t.hiem || 1].mau}">${chaiHTML(t.mau, thuoc)}<div><span class="mac">${moi && thuoc !== 'thatBai' ? 'CÔNG THỨC MỚI!' : 'Xong!'}</span><b>${t.ten}</b> ${hiemHTML(t.hiem)}${t.nhan === 'that' ? '<span class="nhan-ct">CÓ THẬT</span>' : '<span class="nhan-kt">KHÔNG CÓ THẬT</span>'}<small>${g} g · độ mạnh ${MANH(g).ten}. Đã cho vào túi đồ. ${thuoc === 'thatBai' ? (o.thieuLua ? 'Gợi ý: công thức này cần bật lửa dưới nồi.' : 'Không khớp công thức nào. Xem Sổ công thức.') : thuoc === 'muaNguoc' ? 'Bấm Vịnh Mưa Ngược để dịch chuyển cả phòng!' : t.bom ? 'Mang ra Trạm thử nghiệm (nút trong túi đồ)!' : 'Mang sang phòng giáo sư để đưa thầy thử!'}</small></div></div>`;
    $('xKetQua').hidden = false;
    if (t.hiem >= 4) $('xKetQua').firstElementChild.classList.add('xpHiem');
    if (t.that) setTimeout(() => P.toast(t.that, 7000), 400);
    if (moi && thuoc !== 'thatBai' && window.SachThuoc) window.SachThuoc.khamPha(thuoc, g);
    return moi;
  }
  // Ra một bán thành phẩm hoặc tinh chất (dùng chung cho nồi và bàn ghép nhanh). Trả true nếu là món mới.
  function raVat(id) {
    const n = NL[id];
    const moi = window.CheTao ? window.CheTao.moNL(id, 'che') : true;
    su('che', id);
    $('xKetQua').innerHTML = `<div class="kq" style="--h:${DO_HIEM[n.hiem].mau}">${nlHinh(n)}<div><span class="mac">${moi ? 'CHẾ ĐƯỢC NGUYÊN LIỆU MỚI!' : 'Chế lại xong!'}</span><b>${n.ten}</b> ${hiemHTML(n.hiem)}<span class="nhan-kt">KHÔNG CÓ THẬT</span><small>${n.tang === 3 ? 'Tinh chất' : 'Bán thành phẩm'}: từ giờ dùng mãi trong xưởng, nằm ở mục "${n.tang === 3 ? 'Tinh chất' : 'Bán thành phẩm'}" bên dưới.</small></div></div>`;
    $('xKetQua').hidden = false;
    if (moi) noiNho(n.hiem >= 6 ? `${n.ten}! Bậc ${DO_HIEM[n.hiem].ten}! Tôi run tay luôn đây này!` : n.hiem >= 4 ? `Ồ, ${n.ten}. Bậc ${DO_HIEM[n.hiem].ten}. Khá lắm!` : `Được ${n.ten} rồi. Tiếp tục nào!`, n.hiem >= 6 ? 'ngacNhien' : 'vui');
    veNguyenLieu();
    return moi;
  }
  function moSoCongThuc() {
    const h = $('hopThe');
    const nl = (id) => `<span class="the-coc">${NL[id].ten}${NL[id].that ? '' : ' <i>(hư cấu)</i>'}</span>`;
    h.innerHTML = `<h2>Sổ hướng dẫn tạo đồ</h2>
      <div class="canh-bao" style="margin-top:6px"><b>Đọc trước:</b> thuốc có nhãn KHÔNG CÓ THẬT chỉ tồn tại trong game, nguyên liệu như "Hạt tiêu cơ bắp" là đồ bịa. Ba món CÓ THẬT là đồ bếp quen thuộc; ngoài đời vẫn cần người lớn và cẩn thận nhiệt. Số gram trong game chỉ để chơi.</div>
      <div class="muc"><h3>Cách làm chung trong xưởng</h3><p><b>Ghép nhanh:</b> món chỉ cần 2 nguyên liệu và không cần lửa thì mở Tủ nguyên liệu, kéo lọ này thả lên lọ kia (trên điện thoại: chạm lọ này rồi chạm lọ kia). Ghép sai không mất gì.</p><p><b>Nồi</b> (món cần lửa hoặc 3–4 nguyên liệu): 1. Bật lửa dưới nồi nếu công thức cần. 2. Kéo từng nguyên liệu vào nồi (hoặc bấm vào nó), cho bao nhiêu gram tùy thích: càng nhiều gram thuốc càng mạnh, tác dụng càng lâu. 3. Cho đúng đủ các nguyên liệu, không thừa không thiếu. 4. Kéo cái muôi vòng quanh nồi 3 vòng (hoặc bấm Khuấy 3 lần). 5. Bấm "Múc ra chai". 6. Sang phòng Mr. Vinh Messi, kéo chai vào thầy hoặc bấm "Đưa thầy".</p></div>
      <p style="margin:8px 0 0"><b>Muốn xem cả cây (bán thành phẩm, tinh chất, thuốc bậc cao, nhiệm vụ mở khóa)</b>: bấm "Cây chế tạo" ở thanh trên.</p>
      <p style="margin:8px 0 0"><b>Dưới đây là công thức nhập môn và những thuốc em đã chế.</b> Các thuốc khác nằm trong <b>Sách Thuốc</b> dưới dạng câu đố; ghép thử hoặc đổi Điểm lab lấy gợi ý.</p>
      <div class="ds-ct">${CONG_THUC.filter((c) => c.thuoc && ((THUOC[c.thuoc].hiem || 1) <= 2 || DA_LAM.has(c.thuoc) || (window.Tram && window.Tram.laAdmin()))).map((c) => { const t = THUOC[c.thuoc]; return `<div class="ct-o ${DA_LAM.has(c.thuoc) ? 'da' : ''}">${chaiHTML(t.mau)}<div><b>${t.ten}</b> ${t.nhan === 'that' ? '<span class="nhan-ct">CÓ THẬT</span>' : '<span class="nhan-kt">KHÔNG CÓ THẬT</span>'}${DA_LAM.has(c.thuoc) ? ' <span class="da-lam">✓ đã làm</span>' : ''}<div class="ct-nl">${c.can.map(nl).join(' + ')}${c.lua ? ' <span class="the-coc lua">+ lửa</span>' : ''}</div>${t.that ? `<small>${t.that}</small>` : ''}</div></div>`; }).join('')}</div>
      <div class="hang-nut"><button class="tron" id="nDong" style="font-size:20px">Đóng</button></div>`;
    $('manThe').hidden = false; $('nDong').onclick = () => ($('manThe').hidden = true); $('nDong').focus();
  }
  $('xSo').onclick = moSoCongThuc;
  function noiNho(chu, bc) { // giáo sư nhỏ ở góc xưởng
    GS3.bieuCam(bc || 'binhThuong'); const b = $('xLoi'); b.querySelector('span').textContent = chu; b.classList.add('hien');
    GS3.noi(true); clearTimeout(noiNho.t); noiNho.t = setTimeout(() => { GS3.noi(false); }, Math.min(3000, chu.length * 40));
    clearTimeout(noiNho.h); noiNho.h = setTimeout(() => b.classList.remove('hien'), Math.max(3500, chu.length * 70));
  }

  /* ================= PHÒNG MR. VINH MESSI ================= */
  const DA_THAY = new Set(docLS('phb:bieu-cam', []));
  const GS2 = GiaoSu.tao($('gsKhung'), { ghi: ghiBieuCam });
  const GS3 = GiaoSu.tao($('xGS'), { ghi: ghiBieuCam });
  function ghiBieuCam(bc) { su('bc', bc); if (!DA_THAY.has(bc)) { DA_THAY.add(bc); ghiLS('phb:bieu-cam', [...DA_THAY]); const s = $('soBC'); if (s) s.textContent = DA_THAY.size; } }
  // Khung lời của thầy. o.cho = lời tự bật, chờ tới lượt (js/luot-loi.js); không có thì nói ngay
  let goId = null, dangGo = '';
  LuotLoi.dangKy('gs', {
    el: $('gsLoi'),
    tat() { clearInterval(goId); dangGo = ''; GS2.noi(false); $('gsLoi').classList.remove('hien'); },
    hetChu() { if (!dangGo) return false; clearInterval(goId); $('gsLoiChu').textContent = dangGo; dangGo = ''; GS2.noi(false); return true; }
  });
  function noiGS(chu, bc, o = {}) {
    if (o.log !== false) ghiLog('gs', chu);
    LuotLoi.noi('gs', () => hienLoiGS(chu, bc, o), o);
  }
  // Câu tếu theo khoảnh khắc (js/khoanh-khac.js), kèm mặt truyện tranh
  function teuGS(khi, bc, o = {}) {
    const c = window.KhoanhKhac && KhoanhKhac.cau(khi); if (!c) return false;
    P.G.mangDaNghe.add(c.khoa); P.capNhatSo(); P.luu(); noiGS(c.chu, bc, { mat: c.mat, ...o }); return true;
  }
  function hienLoiGS(chu, bc, o) {
    const chuot = GS2.bh.has('giongChuot');
    if (chuot) chu = chu.replace(/([.!?])(\s|$)/g, ' chít$1$2');
    GS2.bieuCam(bc || GS2.bc);
    const b = $('gsLoi'), s = $('gsLoiChu'), im = o.mat && window.KhoanhKhac ? KhoanhKhac.hien(o.mat, $('sanGS')) : 0; // mặt truyện tranh bật trước, nửa giây sau mới nói
    b.classList.toggle('chuot', chuot); b.classList.add('hien');
    clearInterval(goId); s.textContent = ''; dangGo = chu; GS2.noi(true);
    let i = -Math.round(im / 26);
    goId = setInterval(() => { if (++i <= 0) return; s.textContent = chu.slice(0, i); if (i % 2 === 0 && chu[i] !== ' ') AmThanh.noi(chuot ? 2.4 : bc === 'bocHoa' || bc === 'gian' ? 0.85 : 1.1); if (i >= chu.length) { clearInterval(goId); dangGo = ''; GS2.noi(false); } }, 26);
    return o.giu || Math.max(4200, chu.length * 75);
  }
  function ghiLog(ai, chu) {
    const log = $('tcLog'); const d = document.createElement('div'); d.className = 'tc-dong ' + ai;
    d.innerHTML = `<b>${ai === 'gs' ? 'Mr. Vinh Messi' : 'Bạn'}</b><span></span>`; d.querySelector('span').textContent = chu;
    log.appendChild(d); log.scrollTop = log.scrollHeight;
    while (log.children.length > 40) log.firstChild.remove();
  }
  let daChao = false;
  function chaoGS() {
    veTui();
    if (window.Truyen && window.Truyen.vaoGS()) { daChao = true; return; } // cốt truyện nói thay lời chào
    const truyen = window.BanDo && window.BanDo.loiChao && window.BanDo.loiChao(); // lần đầu: kể chuyện tấm bản đồ
    if (truyen) { daChao = true; setTimeout(() => noiGS(truyen, 'ngai', { giu: 7500, cho: true }), 350); return; }
    if (!daChao) { daChao = true; setTimeout(() => noiGS('À, em đến phòng tôi à. Ngồi đi. Muốn hỏi gì thì hỏi, có thuốc gì pha được thì... đưa tôi thử. Tôi tin em. Một chút.', 'vui', { cho: true }), 350); }
    else setTimeout(() => noiGS(chon(['Lại là em. Có chuyện gì nào?', 'Vào đi, nhớ đóng cửa kẻo khói bay vào.', 'Em mang gì đến cho tôi thế?']), 'binhThuong', { cho: true }), 300);
  }
  // chủ đề trò chuyện
  $('tcChon').innerHTML = TRO_CHUYEN.map((c, i) => `<button class="nut nho" data-tc="${i}">${c.hoi}</button>`).join('');
  $('tcChon').querySelectorAll('[data-tc]').forEach((b) => (b.onclick = () => { const c = TRO_CHUYEN[+b.dataset.tc]; ghiLog('ban', c.hoi); su('chatVinh'); setTimeout(() => noiGS(chon(c.tra), c.bc), 300); }));
  const boDau = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd');
  $('tcGui').onsubmit = (e) => {
    e.preventDefault(); const v = $('tcO').value.trim(); if (!v) return; $('tcO').value = '';
    ghiLog('ban', v); const k = boDau(v);
    if (window.CheTao && window.CheTao.dangNoiLiko()) { window.CheTao.hoiLiko(v, k); return; }
    su('chatVinh'); su('tu', k);
    if (k.includes('ronaldo')) { setTimeout(() => noiGS(chon(['RONALDO?! Trong phòng này chỉ có MỘT huyền thoại thôi nhé!', 'Ai nhắc tên đó? Nhóc nhà tôi xúi chứ gì? Thôi được, cậu ấy cũng... đá được. Một chút.']), 'bocHoa'), 350); return; }
    const c = TRO_CHUYEN.find((t) => t.tu.some((w) => k.includes(boDau(w))));
    setTimeout(() => { if (c) noiGS(chon(c.tra), c.bc); else { const t = chon(TRA_LOI_KHAC); noiGS(t.chu, t.bc); } }, 350);
  };
  // đưa đồ cho thầy
  let dangUong = false;
  async function duaThay(ma) {
    const mon = TUI.find((t) => t.ma === ma); if (!mon) return;
    if (mon.loai === 'vat') { if (phongHienTai !== 'gs') diToi('gs'); noiGS(...ARC1.kyVat[mon.vat].thay); return; }
    if (mon.loai !== 'mau' && THUOC[mon.thuoc] && THUOC[mon.thuoc].bom) { if (phongHienTai !== 'gs') diToi('gs'); noiGS(TRAM.gsBom, 'soHai', { giu: 6000 }); return; }
    if (dangUong) { P.toast('Thầy đang bận "tận hưởng" món trước.'); return; }
    if (phongHienTai !== 'gs') diToi('gs');
    dangUong = true;
    const d = moTa(mon);
    ghiLog('ban', 'Đưa thầy: ' + d.ten);
    const k = $('gsKhung');
    const chai = document.createElement('div'); chai.className = 'chai-bay'; chai.innerHTML = chaiHTML(d.mau, mon.thuoc); $('sanGS').appendChild(chai);
    await new Promise((r) => setTimeout(r, 650)); chai.remove();
    if (mon.loai === 'mau') {
      const pu = d.pu; const nguy = pu && pu.nguyHiem >= 4;
      dong('CÓ THẬT', 'ct');
      noiGS(`${nguy ? 'Ối! ' : ''}Mẫu "${pu ? pu.ten : '?'}". Tôi KHÔNG uống hóa chất đâu nhé! ${nguy ? 'Thứ này nguy hiểm ngoài đời, cất vào tủ hút ngay!' : 'Nhưng xem thì được.'} Ngoài đời: ${pu ? rutGon(pu.ngoaiDoi) : ''}`, nguy ? 'soHai' : 'nghiNgo', { giu: 9000 });
      dangUong = false; return;
    }
    const t = d.t;
    TUI = TUI.filter((x) => x !== mon); luuTui(); veTui();
    noiGS('Ực... ực... ực...', 'nghiNgo', { log: false, giu: 1500 }); AmThanh.tom(); setTimeout(() => AmThanh.tom(), 260); setTimeout(() => AmThanh.tom(), 520);
    await new Promise((r) => setTimeout(r, 1300));
    const m = MANH(mon.g);
    dong(t.nhan === 'that' ? 'CÓ THẬT' : 'KHÔNG CÓ THẬT', t.nhan === 'that' ? 'ct' : 'kt');
    $('sanGS').classList.add('rung'); setTimeout(() => $('sanGS').classList.remove('rung'), 600);
    AmThanh.no(mon.g > 500 ? 2 : 1);
    su('duaVinh', mon.thuoc);
    const dsBH = t.bh ? [].concat(t.bh) : [];
    if (dsBH.length) {
      for (const gs of [GS2, P.GS1]) { gs.el.classList.toggle('manh', mon.g > 500); let baoXong = false; dsBH.forEach((b) => gs.bienHinh(b, m.giay + (dsBH.length > 2 ? 6 : 0), () => { if (gs === GS2 && !baoXong) { baoXong = true; noiGS(dsBH.length > 1 ? 'Phù... hết rồi. Biến hình kết hợp mệt thật đấy. Lần sau pha nhẹ tay thôi!' : 'Phù... hết tác dụng rồi. Trở lại bình thường. Đẹp trai như cũ.', 'binhThuong', { cho: true }); } })); }
      if (dsBH.includes('phatSang')) $('sanGS').classList.add('toi-nhe'), setTimeout(() => $('sanGS').classList.remove('toi-nhe'), m.giay * 1000);
      if (dsBH.includes('coBap')) AmThanh.no(2.5);
      if (dsBH.length >= 3) { AmThanh.khamPha(); $('sanGS').classList.add('sieu-bh'); setTimeout(() => $('sanGS').classList.remove('sieu-bh'), 2500); }
    }
    const do_ = ['choang', 'khoc', 'buon', 'soHai', 'gian', 'bocHoa'].includes(t.bc); // uống vào mà nhăn mặt
    noiGS(chon(t.noi), t.bc, { giu: 6000, mat: do_ ? 'lietLuoi' : '' });
    if (!dsBH.length && Math.random() < 0.4) teuGS(do_ ? 'uongDo' : 'uongHay', t.bc, { cho: true });
    if (t.that) setTimeout(() => ghiLog('gs', t.that), 800);
    if (!t.bh) setTimeout(() => GS2.bieuCam('binhThuong'), m.giay * 1000);
    setTimeout(() => (dangUong = false), 2200);
  }
  const rutGon = (s) => (s.length > 170 ? s.slice(0, s.lastIndexOf(' ', 165)) + '...' : s);
  function dong(chu, kieu) { const d = $('gsDau'); d.textContent = chu; d.className = 'dau-moc ' + kieu; void d.offsetWidth; d.classList.add('hien'); }

  // đồ vật trong phòng
  const sanGS = $('sanGS');
  sanGS.querySelectorAll('[data-dv]').forEach((g) => {
    g.setAttribute('tabindex', '0');
    g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); g.dispatchEvent(new MouseEvent('click')); } });
    g.addEventListener('click', () => {
      if (g.dataset.vuaKeo) return;
      const id = g.dataset.dv, dv = DO_VAT_PHONG[id];
      su('dv', id);
      g.classList.remove('nhun'); void g.getBoundingClientRect(); g.classList.add('nhun');
      if (id === 'radio') { const bat = !g.classList.contains('bat'); g.classList.toggle('bat', bat); AmThanh.nhac(bat); if (bat) { noiGS(dv.noi, dv.bc); GS2.el.classList.add('lac-lu'); } else GS2.el.classList.remove('lac-lu'); return; }
      if (id === 'den') { sanGS.classList.toggle('tat-den'); AmThanh.bop(); if (sanGS.classList.contains('tat-den')) noiGS(dv.noi, dv.bc); return; }
      if (id === 'rem') { sanGS.classList.toggle('mo-rem'); AmThanh.xit(0.4); return; }
      if (id === 'sach') { const kp = PHAN_UNG.filter((p) => P.G.khamPha.has(p.id)); if (!kp.length) { noiGS('Giá sách này ghi các phản ứng em đã khám phá. Hiện còn trống trơn!', 'nghiNgo'); return; } const pu = chon(kp); noiGS(`Để xem cuốn này... "${pu.ten}". Ngoài đời: ${rutGon(pu.ngoaiDoi)}`, 'meMan', { giu: 9000 }); return; }
      if (id === 'ca') AmThanh.nuoc(); if (id === 'cup') AmThanh.leng(6); if (id === 'dongho') AmThanh.ting(); if (id === 'cay') AmThanh.xit(0.2);
      noiGS(dv.noi, dv.bc);
    });
  });
  // đồ cầm được: bóng, cốc cà phê
  sanGS.querySelectorAll('[data-cam]').forEach((el) => {
    keo(el, {
      khongCuon: true,
      batDau: () => { el.classList.add('dang-cam'); el.classList.remove('roi'); return null; },
      di: (x, y) => { const s = sanGS.getBoundingClientRect(); el.style.left = ((x - s.left) / s.width * 100) + '%'; el.style.top = ((y - s.top) / s.height * 100) + '%'; $('gsKhung').classList.toggle('nhan-do', trong($('gsKhung'), x, y)); },
      tha: (x, y) => {
        el.classList.remove('dang-cam'); $('gsKhung').classList.remove('nhan-do');
        const id = el.dataset.cam;
        if (trong($('gsKhung'), x, y)) {
          if (id === 'bong') { su('bong'); noiGS(chon(['Đội đầu! Bàn thắng!', 'Xem tôi tâng bóng này... một, hai, ba... vẫn còn phong độ!', 'Bóng đây rồi! Hồi xưa tôi đánh đầu ghi bàn như cơm bữa!']), 'meMan'); el.classList.add('tung'); AmThanh.bop(); setTimeout(() => { AmThanh.bop(); el.classList.remove('tung'); roi(el); }, 900); return; }
          if (id === 'coc') { noiGS(DO_VAT_PHONG.coc.noi, 'vui'); el.classList.add('uong'); AmThanh.tom(); setTimeout(() => { el.classList.remove('uong'); datCoc(); }, 2500); return; }
        }
        roi(el);
      }
    });
    el.addEventListener('click', () => { if (el.dataset.vuaKeo) return; const dv = DO_VAT_PHONG[el.dataset.cam]; noiGS(dv.noi + ' (Kéo thả nó vào thầy thử xem.)', dv.bc); });
  });
  // cốc cà phê đứng ở mép trước bàn (toạ độ trong tranh), dù phòng cao thấp khác nhau
  function datCoc() {
    const el = sanGS.querySelector('[data-cam="coc"]'), m = sanGS.querySelector('svg.nen-gs').getScreenCTM(), s = sanGS.getBoundingClientRect();
    if (!el || !m || !s.height) return;
    el.style.left = '30%'; el.style.top = ((m.f + 268 * m.d - s.top) / s.height * 100) + '%';
  }
  let cocDaCam = false; sanGS.addEventListener('pointerdown', (e) => { if (e.target.closest('[data-cam="coc"]')) cocDaCam = true; });
  if (window.ResizeObserver) new ResizeObserver(() => { if (!cocDaCam) datCoc(); }).observe(sanGS);
  function roi(el) { el.classList.add('roi'); el.style.top = '86%'; AmThanh.bop(); }
  let choc = []; // chọc ba cái trong vài giây thì thầy nhột
  GS2.el.addEventListener('click', () => { const n = performance.now(); choc = choc.filter((t) => n - t < 4500).concat(n); if (choc.length >= 3 && teuGS('nhot', 'cuoiLon')) { choc = []; return; } noiGS(chon(['Sao em chọc vào tôi?', 'Có chuyện gì thế?', 'Hỏi gì thì hỏi đi, đừng nhìn tôi chằm chằm thế.', 'Tôi đang suy nghĩ về phản ứng tiếp theo đấy.']), chon(['nghiNgo', 'ngacNhien', 'ngai', 'binhThuong'])); });
  // sổ biểu cảm
  $('nBC').onclick = () => {
    const h = $('hopThe');
    h.innerHTML = `<h2>Sổ biểu cảm của Mr. Vinh Messi</h2><p style="margin:0;color:var(--mo)">Đã thấy ${DA_THAY.size}/${Object.keys(GiaoSu.BIEU_CAM).length} biểu cảm. Mắng, khen, trò chuyện, đưa thuốc để thấy thêm.</p><div class="luoi-bc" id="luoiBC"></div>
      <div class="hang-nut"><button class="tron" id="nDong" style="font-size:20px">Đóng</button></div>`;
    const l = $('luoiBC');
    for (const [k, v] of Object.entries(GiaoSu.BIEU_CAM)) {
      const o = document.createElement('div'); o.className = 'o-bc' + (DA_THAY.has(k) ? '' : ' an'); l.appendChild(o);
      const g = GiaoSu.tao(o); g.bieuCam(k); o.insertAdjacentHTML('beforeend', `<b>${DA_THAY.has(k) ? v.ten : '???'}</b>`);
      GiaoSu.tatCa.pop();
    }
    $('manThe').hidden = false; $('nDong').onclick = () => ($('manThe').hidden = true); $('nDong').focus();
  };

  /* ================= KHỞI ĐỘNG ================= */
  veNguyenLieu(); veNoi(); veTui();
  P.ghiBC = ghiBieuCam;
  $('soBC') && ($('soBC').textContent = DA_THAY.size);
  // Admin: đánh dấu mọi công thức là đã biết (Sổ công thức hiện hết). Gọi từ tram.js.
  function moHetCongThuc() { let n = 0; CONG_THUC.forEach((c) => { if (c.thuoc && !DA_LAM.has(c.thuoc)) { DA_LAM.add(c.thuoc); n++; } }); ghiLS('phb:cong-thuc', [...DA_LAM]); return n; }
  return { raThuoc, raVat, daLam: (id) => DA_LAM.has(id), NL, moHetCongThuc, keo, bongKeo, dat, trong, hoiGram, gramMacDinh, ghiGram(g) { su('gram', g); }, themTui, diToi, get phong() { return phongHienTai; }, noiGS, ghiLog, veNguyenLieu, veTui, moTa, chaiHTML, MANH, hiemHTML, GS2, boDau, chon, get TUI() { return TUI; }, xoaTui(mon) { TUI = TUI.filter((x) => x !== mon); luuTui(); veTui(); }, daThay: () => DA_THAY.size, rutGon: (t) => rutGon(t) };
})();
window.__phb.veKe(); // gắn kéo thả cho kệ hóa chất (sau khi Phong đã có)
