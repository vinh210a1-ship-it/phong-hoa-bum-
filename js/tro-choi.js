/* PHÒNG HÓA BÙM! — LUẬT CHƠI và GIAO DIỆN */
(() => {
  const $ = (id) => document.getElementById(id);
  const CHAT_THEO_ID = Object.fromEntries(CHAT.map((c) => [c.id, c]));
  const KHOA_LUU = 'phb:tien-do';
  const G = {
    coc: [], dangChay: false, khamPha: new Set(), mangDaNghe: new Set(), diem: 0, soSuCo: 0,
    gram: [], gian: 0, suCo: null, doan: null, nhom: 'bep', theCho: null, ganDay: {}, dungCuBan: false
  };

  /* ---------- lưu tiến độ (chỉ trên máy người chơi) ---------- */
  function doc() { try { const d = JSON.parse(localStorage.getItem(KHOA_LUU) || '{}'); (d.kp || []).forEach((k) => G.khamPha.add(k)); (d.mang || []).forEach((k) => G.mangDaNghe.add(k)); G.diem = d.diem || 0; G.soSuCo = d.sc || 0; } catch (e) { /* không lưu được thì chơi bình thường */ } }
  function luu() { try { localStorage.setItem(KHOA_LUU, JSON.stringify({ kp: [...G.khamPha], mang: [...G.mangDaNghe], diem: G.diem, sc: G.soSuCo })); } catch (e) { /* bỏ qua */ } }

  /* ---------- tiện ích ---------- */
  const chon = (a) => a[Math.floor(Math.random() * a.length)];
  function chonKhongLap(nhom, ds) { // tránh lặp câu vừa nói
    const cu = G.ganDay[nhom] || [];
    let pool = ds.map((t, i) => i).filter((i) => !cu.includes(i));
    if (!pool.length) pool = ds.map((t, i) => i);
    const i = chon(pool); G.ganDay[nhom] = [i, ...cu].slice(0, Math.max(1, Math.floor(ds.length / 2)));
    return i;
  }
  const toast = (t, ms) => LuotLoi.thongBao(t, ms);
  const cho = (ms) => new Promise((r) => setTimeout(r, ms));
  function choHieuUng(giay) { // chờ theo thời gian hiệu ứng (tôn trọng quay chậm)
    const dich = Canh.tg + giay;
    return new Promise((r) => { const id = setInterval(() => { if (Canh.tg >= dich) { clearInterval(id); r(); } }, 50); });
  }
  const tongMang = () => Object.values(MANG).reduce((s, a) => s + a.length, 0) + PHAN_UNG.reduce((s, p) => s + (p.mang ? p.mang.length : 0), 0);

  /* ---------- chủ lab ---------- */
  let goChu = null, hetLoi = null;
  const GS1 = GiaoSu.tao($('thay'), { ghi: (bc) => window.__phb && window.__phb.ghiBC && window.__phb.ghiBC(bc) });
  function bcTheoGian(o) {
    if (o.bc) return o.bc;
    if (o.vui) return chon(['vui', 'cuoiLon', 'tuHao', 'meMan']);
    if (o.gian) return G.gian >= 3 ? 'bocHoa' : chon(['gian', 'gian', 'bocHoa']);
    if (G.suCo && Math.random() < 0.35) return chon(['soHai', 'choang']);
    const m = G.gian;
    return m <= 0 ? chon(['binhThuong', 'nghiNgo', 'ngai']) : m === 1 ? chon(['nghiNgo', 'gian', 'buon']) : m === 2 ? 'gian' : chon(['bocHoa', 'khoc']);
  }
  const KK = window.KhoanhKhac; // mặt truyện tranh và câu tếu theo khoảnh khắc (js/khoanh-khac.js)
  const teu = (khi, o = {}) => { const c = KK && KK.cau(khi); if (c) { c.chu = (o.truoc || '') + c.chu; noi(c, { vui: true, ...o }); } return !!c; };
  // Có sự cố thì nói việc phải làm trước, đùa sau. Bảng VIEC_LAM nằm ở js/du-lieu-thay.js; chưa có file đó thì chỉ nói câu cũ
  const viecLam = (loai, i) => (typeof VIEC_LAM !== 'undefined' && VIEC_LAM[loai] ? VIEC_LAM[loai][i] + ' ' : '');
  function noi(cau, o = {}) {
    // cau: {chu, khoa, mat} hoặc chuỗi
    let chu = typeof cau === 'string' ? cau : cau.chu;
    if (cau.khoa) { if (!G.mangDaNghe.has(cau.khoa)) { G.mangDaNghe.add(cau.khoa); capNhatSo(); luu(); } }
    if (GS1.bh.has('giongChuot')) chu = chu.replace(/([.!?])(\s|$)/g, ' chít$1$2');
    const thay = $('thay'), loi = $('loi'), span = $('loiChu');
    thay.classList.add('vao'); thay.classList.toggle('gian', !!o.gian);
    GS1.bieuCam(bcTheoGian(o));
    clearInterval(goChu); clearTimeout(hetLoi);
    const mat = KK && (cau.mat || KK.matCua(cau.khoa)), im = mat ? KK.hien(mat, $('san')) : 0; // im bao nhiêu mili giây cho người chơi kịp thấy mặt thầy
    span.textContent = ''; loi.classList.toggle('hien', !im); GS1.noi(!im);
    let i = -Math.round(im / (o.nhanh ? 18 : 28));
    goChu = setInterval(() => {
      if (++i <= 0) return;
      if (i === 1) { loi.classList.add('hien'); GS1.noi(true); }
      span.textContent = chu.slice(0, i);
      if (i % 2 === 0 && chu[i] !== ' ') AmThanh.noi(GS1.bh.has('giongChuot') ? 2.4 : o.gian ? 0.85 : 1.15);
      if (i >= chu.length) { clearInterval(goChu); GS1.noi(false); }
    }, o.nhanh ? 18 : 28);
    if (o.roi !== false) hetLoi = setTimeout(() => thoiNoi(), o.giu || Math.max(3600, chu.length * 70));
  }
  function thoiNoi() { $('loi').classList.remove('hien'); if (!G.suCo) { $('thay').classList.remove('vao', 'gian'); } }
  function cauMang(nhom, pu) {
    // ưu tiên câu riêng của phản ứng
    if (pu && pu.mang && Math.random() < 0.75) { const i = chonKhongLap('pu:' + pu.id, pu.mang); return { chu: pu.mang[i], khoa: 'pu:' + pu.id + ':' + i }; }
    const ds = MANG[nhom] && Math.random() < 0.6 ? MANG[nhom] : MANG.chung;
    const ten = ds === MANG.chung ? 'chung' : nhom;
    const i = chonKhongLap(ten, ds); return { chu: ds[i], khoa: ten + ':' + i };
  }
  function cauTu(nhom) { const i = chonKhongLap(nhom, MANG[nhom]); return { chu: MANG[nhom][i], khoa: nhom + ':' + i }; }

  /* ---------- kệ ---------- */
  function moKhoa(ch) { if (!ch.khoa || (window.Truyen && window.Truyen.moChat(ch.id))) return true; // cốt truyện đưa chất sớm hơn
    if (ch.khoa.pu) return G.khamPha.has(ch.khoa.pu); if (ch.khoa.so) return G.khamPha.size >= ch.khoa.so; return true; }
  function veTab() {
    $('tab').innerHTML = '';
    NHOM.forEach((n) => {
      const b = document.createElement('button'); b.role = 'tab'; b.textContent = n.ten; b.setAttribute('aria-selected', String(n.id === G.nhom));
      b.onclick = () => { G.nhom = n.id; veTab(); veKe(); };
      $('tab').appendChild(b);
    });
  }
  function veKe() {
    const box = $('chat'); box.innerHTML = '';
    const tim = window.Kho && window.Kho.timLab; // ô tìm trong tủ đang có chữ: tìm khắp các ngăn
    CHAT.filter((c) => (tim ? tim(c) : c.nhom === G.nhom)).forEach((ch) => {
      const mo = moKhoa(ch);
      const b = document.createElement('button'); b.className = 'lo' + (mo ? '' : ' khoa');
      const loaiChai = ch.loai === 'kl' ? 'kl' : ch.loai === 'khi' ? 'khi' : '';
      b.innerHTML = `<span class="chai ${loaiChai}" style="--m:${ch.mau}"></span><span class="ct">${ch.ct}</span><span class="tn">${mo ? ch.ten : 'Khóa: ' + ch.khoa.ghi}</span>`;
      if (mo && ch.khoa && !G.ganDay['xem:' + ch.id]) b.insertAdjacentHTML('beforeend', '<span class="moi">MỚI</span>');
      b.title = mo ? `${ch.ten} (${ch.ct})` : ch.khoa.ghi;
      b.dataset.id = ch.id;
      b.onclick = () => { if (b.dataset.vuaKeo) return; if (!mo) { toast('Chưa mở: ' + ch.khoa.ghi); return; } G.ganDay['xem:' + ch.id] = 1; themChat(ch.id); };
      if (mo && typeof Phong !== 'undefined') Phong.keo(b, {
        chiChuot: true,
        batDau: (e) => Phong.bongKeo(`<span class="chai ${loaiChai}" style="--m:${ch.mau}"></span><b>${ch.ct}</b>`, e.clientX, e.clientY),
        di: (x, y, g) => { Phong.dat(g, x, y); $('san').classList.toggle('nhan-do', Phong.trong($('san'), x, y)); },
        tha: (x, y, g) => { g.remove(); $('san').classList.remove('nhan-do'); if (Phong.trong($('san'), x, y)) { G.ganDay['xem:' + ch.id] = 1; themChat(ch.id); } }
      });
      box.appendChild(b);
    });
  }
  function veCoc() {
    const bar = $('cocBar');
    if (!G.coc.length) { bar.innerHTML = ''; $('nhac').textContent = Canh.st.lua ? 'Lửa đang cháy. Bấm tủ gỗ để chọn chất.' : 'Bấm tủ gỗ để chọn chất'; return; }
    const tong = G.gram.reduce((a, b) => a + b, 0);
    bar.innerHTML = '<span class="nhan">Trong cốc</span>' + G.coc.map((id, i) => `<button class="the-coc" data-i="${i}" title="Đổi số gram">${CHAT_THEO_ID[id].ct}<small class="gam"> ${G.gram[i]} g ✎</small></button>`).join('<span class="mui">→</span>') + `<span class="the-coc tong">${Math.round(tong * 10) / 10} g</span>`;
    $('nhac').textContent = G.coc.length >= 4 ? 'Cốc đầy. TRỘN!' : 'Thêm chất hoặc TRỘN!';
  }

  $('cocBar').addEventListener('click', async (e) => {
    const b = e.target.closest('[data-i]'); if (!b || G.dangChay || G.suCo) return;
    const i = +b.dataset.i, id = G.coc[i];
    const g = await Phong.hoiGram(CHAT_THEO_ID[id].ten, 'lab', { g0: G.gram[i] });
    if (g == null || G.coc[i] !== id || G.dangChay) return;
    G.gram[i] = g; Phong.ghiGram(g); veCoc();
  });

  /* ---------- tìm phản ứng ---------- */
  function khop(pu, coc, lua) {
    if (pu.lua && !lua) return false;
    const con = coc.slice(); const viTri = {};
    for (const can of pu.can) {
      let j = -1;
      if (can === '@nuoc') j = con.findIndex((x) => x && NHOM_NUOC.includes(x));
      else j = con.indexOf(can);
      if (j < 0) return false;
      viTri[can] = j; con[j] = null;
    }
    if (pu.thuTu) { const [a, b] = pu.thuTu; if (!(coc.indexOf(a) < coc.indexOf(b))) return false; }
    return true;
  }
  function timPU() {
    let tot = null, diemTot = -1;
    for (const pu of PHAN_UNG) {
      if (!khop(pu, G.coc, Canh.st.lua)) continue;
      const d = pu.can.length * 10 + (pu.lua ? 5 : 0) + (pu.thuTu ? 3 : 0);
      if (d > diemTot) { tot = pu; diemTot = d; }
    }
    return tot;
  }

  /* ---------- thao tác ---------- */
  async function themChat(id) {
    if (G.suCo) { toast('Xử lý sự cố trước đã!'); noi(cauTu('chung'), { gian: true }); return; }
    if (G.dangChay) return;
    if (G.coc.length >= 4) { toast('Cốc đầy rồi. Bấm TRỘN hoặc đổ bỏ.'); return; }
    let g = 10;
    if (typeof Phong !== 'undefined') {
      g = Phong.gramMacDinh('lab'); Phong.ghiGram(g); // không hỏi nữa: chạm vào nhãn chất trong cốc để đổi
    }
    if (Canh.st.binhVo || G.canDon) { Canh.lamMoi(); G.canDon = false; G.coc = []; G.gram = []; }
    G.coc.push(id); G.gram.push(g); veCoc();
    if (g >= 2000 && Math.random() < 0.8) noi(chon([`${g} gam?! Cả bao tải luôn à? Phòng lab chứ có phải kho hàng đâu!`, `Ê ê ê! ${g} gam! Em định thổi bay cả tòa nhà à?`, `Tôi thấy em đổ ${g} gam mà tim tôi đập thình thịch đây này.`]), { bc: chon(['soHai', 'ngacNhien']) });
    else if (g < 1 && Math.random() < 0.6) noi(chon(['Có tí xíu thế? Tôi phải lấy kính lúp mới thấy.', 'Nửa gam. Tiết kiệm thế, em định làm thí nghiệm cho kiến xem à?']), { bc: 'nghiNgo' });
    G.dangChay = true; khoaNut(true);
    await Canh.roiChat(CHAT_THEO_ID[id]);
    G.dangChay = false; khoaNut(false);
    const pu = timPU();
    if (pu && pu.tucThi && (pu.can.includes(id) || (pu.can.includes('@nuoc') && NHOM_NUOC.includes(id)))) chay(pu);
    else if (pu && pu.suCo && !G.khamPha.has(pu.id) && !daLo.has(pu.id) && Math.random() < 0.6) { daLo.add(pu.id); teu('sapNo', { giu: 3000 }); }
  }
  const daLo = new Set(), lanSai = {}; // phản ứng thầy đã "lùi ra một chút" · đổ sai cùng một bộ chất mấy lần
  function tron() {
    if (G.dangChay || G.suCo) return;
    if (!G.coc.length) { if (Canh.st.lua) { toast('Đốt không khí à? Cho gì đó vào cốc đã.'); } else toast('Cốc đang trống.'); return; }
    const pu = timPU();
    if (pu) chay(pu); else khongGi();
  }
  async function khongGi() {
    G.dangChay = true; khoaNut(true);
    const t = Canh.chay({ k: 'khongGi' });
    const bo = [...G.coc].sort().join('+'), nhacTruyen = window.Truyen && window.Truyen.thuSai(G.coc); lanSai[bo] = (lanSai[bo] || 0) + 1;
    if (nhacTruyen || !(lanSai[bo] === 3 ? teu('saiBa') : Math.random() < 0.35 && teu('khongHop'))) toast(nhacTruyen || chon(KHONG_GI), 3600);
    chamDoan('khong');
    await choHieuUng(t);
    donCoc(); G.dangChay = false; khoaNut(false);
  }
  function donCoc() { G.coc = []; G.gram = []; Canh.lamMoi(); veCoc(); }

  const nhanDoan = { no: 'nổ hoặc cháy', bot: 'bọt, khói hoặc khí', mau: 'đổi màu hoặc phát sáng', khong: 'diễn biến êm' };
  let nhanXet = '';
  function chamDoan(loai) {
    nhanXet = '';
    if (!G.doan) return;
    nhanXet = G.doan === loai
      ? 'Đúng rồi! Bạn nhận 20 điểm vì đã đoán ra hiện tượng ' + nhanDoan[loai] + '.'
      : 'Bạn đoán ' + nhanDoan[G.doan] + '. Lần này là ' + nhanDoan[loai] + '.';
    if (G.doan === loai) { G.diem += 20; toast('Đoán đúng! +20 điểm lab'); AmThanh.dung(); luu(); }
    else toast('Đoán trật. Không sao, xem tiếp nào!');
    G.doan = null; document.querySelectorAll('.doan button').forEach((b) => b.setAttribute('aria-pressed', 'false'));
    capNhatSo();
  }

  async function chay(pu) {
    G.dangChay = true; khoaNut(true);
    $('nhac').textContent = 'Quan sát trong cốc…'; chamDoan(pu.doan);
    const moi = !G.khamPha.has(pu.id);
    const tong = G.gram.reduce((a, b) => a + b, 0) || 10;
    Canh.heSo = 1 + 0.35 * Math.log10(tong / 20);
    if (Canh.heSo >= 1.5) Canh.chu(`x${Canh.heSo.toFixed(1)}`, { co: 40, mau: '#ff2a4a', vien: '#ffffff', y: 60 });
    const giay = Canh.chay(pu.fx);
    await choHieuUng(giay);
    Canh.heSo = 1;
    if (moi) { G.khamPha.add(pu.id); G.diem += 100; luu(); capNhatSo(); kiemMoKhoa(); }
    if (window.CheTao) window.CheTao.su('pu', pu.id);
    if (window.BanDo) window.BanDo.kiem();
    if (pu.khen) { noi(cauTu('khenDung'), { vui: true }); G.diem += 30; G.gian = Math.max(0, G.gian - 1); }
    if (moi) { const bo = [...pu.can].sort().join('+'); const em = PHAN_UNG.find((q) => q !== pu && !G.khamPha.has(q.id) && [...q.can].sort().join('+') === bo); if (em) setTimeout(() => toast(em.lua && !pu.lua ? 'Bộ chất này còn một bí mật nữa... thử khi bật đèn khí?' : 'Bộ chất này còn một phản ứng nữa. Đổi thứ tự đổ thử xem!', 4200), 2600); }
    if (pu.suCo) { batSuCo(pu, moi); }
    else {
      if (moi) moThe(pu, true);
      await cho(500);
      layMau(pu);
      G.coc = []; G.gram = []; G.canDon = true; veCoc(); G.dangChay = false; khoaNut(false);
    }
  }
  function layMau(pu) {
    if (typeof Phong !== 'undefined' && Phong.themTui({ loai: 'mau', pu: pu.id }) && !(window.HuongDan && window.HuongDan.dangDay())) toast('Đã lấy một mẫu vào túi đồ. Sang phòng Mr. Vinh Messi để đưa thầy xem!', 3400);
  }
  function kiemMoKhoa() {
    CHAT.forEach((ch) => { if (ch.khoa && moKhoa(ch) && !G.ganDay['mk:' + ch.id]) { G.ganDay['mk:' + ch.id] = 1; if (G.khamPha.size > 0) toast(`Mở khóa: ${ch.ten} (${ch.ct})!`, 3500); } });
    veKe();
  }
  function khoaNut(k) { $('nTron').disabled = k; }

  /* ---------- sự cố ---------- */
  let nhip = null;
  function batSuCo(pu, moi) {
    const def = SU_CO[pu.suCo];
    const manh = pu.fx && pu.fx.p >= 5 ? 0.85 : pu.fx && pu.fx.p >= 4 ? 0.7 : 0.55;
    G.suCo = { loai: pu.suCo, def, cuong: manh, bd: performance.now(), hai: 0, sai: 0, pu, moi };
    G.soSuCo++; G.gian = Math.min(4, G.gian + 1); luu(); capNhatSo();
    Canh.datSuCo({ loai: def.loai, cuong: manh, mau: def.mau });
    if (def.loai === 'mat') $('cv').classList.add('mo-mat');
    if (def.loai === 'lua') AmThanh.batBaoDong();
    $('tu').classList.add('bao'); document.body.classList.add('co-su-co');
    $('phanHoi').className = 'phan-hoi'; $('phanHoi').textContent = 'Chọn dụng cụ! Gợi ý sẽ hiện nếu chậm quá.';
    capNhatTinhTrang();
    setTimeout(() => {
      if (!G.suCo) return;
      const lan = G.soSuCo, to = pu.fx && pu.fx.p >= 5;
      const truoc = viecLam(pu.suCo, 0);
      if (lan === 1 ? teu('noDau', { truoc, roi: false }) : Math.random() < 0.4 && teu(to ? 'noTo' : 'no', { truoc, roi: false })) return;
      const cau = lan >= 5 && Math.random() < 0.5 ? cauTu('gian') : cauMang(pu.suCo, pu);
      cau.chu = truoc + cau.chu;
      noi(cau, { gian: true, roi: false });
    }, 500);
    clearInterval(nhip);
    let tr = performance.now();
    nhip = setInterval(() => {
      const now = performance.now(); const dt = (now - tr) / 1000 * Canh.tocDo; tr = now;
      const sc = G.suCo; if (!sc) return;
      sc.cuong = Math.min(1, sc.cuong + def.tang * dt);
      sc.hai = Math.min(100, sc.hai + sc.cuong * dt * (def.loai === 'bot' ? 1.2 : 3.4));
      Canh.st.suCo && (Canh.st.suCo.cuong = sc.cuong);
      capNhatTinhTrang();
      if ((now - sc.bd) / 1000 > 7 && !sc.daGoiY) { sc.daGoiY = true; $('phanHoi').className = 'phan-hoi'; $('phanHoi').textContent = 'Gợi ý: ' + def.dung; }
      if (sc.hai >= 100) tanHoang();
    }, 100);
  }
  function capNhatTinhTrang() {
    const sc = G.suCo;
    if (!sc) { $('tinhTrang').innerHTML = '<b>Bình yên</b>'; return; }
    $('tinhTrang').innerHTML = `<b>${sc.def.ten}!</b>Độ dữ<div class="thanh"><i style="width:${Math.round(sc.cuong * 100)}%"></i></div>Thiệt hại phòng lab<div class="thanh hai"><i style="width:${Math.round(sc.hai)}%"></i></div>`;
  }
  async function dungDungCu(id) {
    if (G.dungCuBan) return;
    const sc = G.suCo;
    if (!sc) {
      Canh.dungCu(id, null);
      $('phanHoi').className = 'phan-hoi'; $('phanHoi').textContent = 'Không có sự cố nào. Xịt thử cho biết thôi nhé.';
      if (Math.random() < 0.35) noi('Đang yên lành, xịt bình chữa cháy làm gì? Tiền nạp bình em trả à?', { nhanh: true });
      return;
    }
    const kq = (HIEU_QUA[sc.loai] || {})[id] || 'khong';
    const ld = (LY_DO[sc.loai] || {})[id] || (LY_DO[sc.loai] || {})._ || '';
    G.dungCuBan = true; document.querySelectorAll('.cc').forEach((b) => (b.disabled = true));
    Canh.dungCu(id, kq);
    const ph = $('phanHoi');
    ph.className = 'phan-hoi' + (kq === 'tot' ? ' tot' : kq === 'te' ? ' te' : '');
    ph.textContent = (kq === 'tot' ? 'Đúng! ' : kq === 'duoc' ? 'Đỡ được. ' : kq === 'te' ? 'TỆ HƠN! ' : 'Không ăn thua. ') + ld;
    const cd = id === 'ruamat' ? 3000 : 1100;
    await cho(Math.min(cd, 900) / Math.max(0.35, Canh.tocDo));
    if (!G.suCo) { moKhoaDungCu(); return; }
    if (kq === 'tot') { sc.cuong -= 0.45; AmThanh.dung(); if (sc.loai === 'axit-bam' || sc.def.loai === 'mat') Canh.lauGiotMan(1); }
    else if (kq === 'duoc') { sc.cuong -= 0.2; }
    else if (kq === 'te') {
      sc.cuong = Math.min(1, sc.cuong + 0.3); sc.hai = Math.min(100, sc.hai + 14); sc.sai++; AmThanh.sai();
      G.gian = Math.min(4, G.gian + 1);
      const iSai = { co2: 0, nuoc: 1, abc: sc.loai === 'chay-kim-loai' ? 2 : 7, lau: 3, voisen: 1, tuhut: 5 }[id];
      const i = sc.loai === 'axit-bam' ? 4 : sc.loai === 'khi-doc' && id !== 'tuhut' ? 6 : iSai != null ? iSai : 7;
      if (!(Math.random() < 0.35 && teu('dapSai', { truoc: viecLam(sc.loai, 1), roi: false }))) noi({ chu: viecLam(sc.loai, 1) + MANG.sai[i], khoa: 'sai:' + i }, { gian: true, roi: false });
    } else { sc.sai += 0.5; AmThanh.sai(); if (Math.random() < 0.5) noi({ chu: viecLam(sc.loai, 1) + MANG.sai[7], khoa: 'sai:7' }, { gian: true, roi: false }); }
    if (id === 'ruamat') await cho(2100 / Math.max(0.35, Canh.tocDo));
    moKhoaDungCu();
    if (sc.cuong <= 0.05) giaiQuyet();
  }
  function moKhoaDungCu() { G.dungCuBan = false; document.querySelectorAll('.cc').forEach((b) => (b.disabled = false)); }
  function ketThucSuCo() {
    clearInterval(nhip); AmThanh.tatBaoDong();
    // Hạ đèn khi rời chế độ sự cố để lần kế tiếp bắt đầu với cốc sạch.
    Canh.st.lua = false;
    $('nLua').setAttribute('aria-pressed', 'false');
    $('nLua').title = 'Đèn khí (lửa)';
    Canh.datSuCo(null); $('cv').classList.remove('mo-mat'); $('tu').classList.remove('bao'); document.body.classList.remove('co-su-co');
    Canh.lauGiotMan(0.5);
  }
  async function giaiQuyet() {
    const sc = G.suCo; if (!sc) return;
    ketThucSuCo(); G.suCo = null;
    const giay = (performance.now() - sc.bd) / 1000;
    const diem = Math.max(10, Math.round(60 + Math.max(0, 50 - giay * 3) - sc.sai * 15));
    G.diem += diem; if (sc.sai === 0) G.gian = Math.max(0, G.gian - 1);
    if (window.CheTao) window.CheTao.su('dap');
    luu(); capNhatSo(); capNhatTinhTrang();
    $('phanHoi').className = 'phan-hoi tot'; $('phanHoi').textContent = `Đã xử lý xong sau ${giay.toFixed(1)} giây. +${diem} điểm lab.`;
    Canh.chu('AN TOÀN!', { co: 56, mau: '#8be33d', vien: '#2b1a4a' }); AmThanh.ting();
    if (!(sc.sai === 0 && Math.random() < 0.4 && teu('dapXong', { giu: 3600 }))) noi(sc.sai === 0 ? cauTu('khen') : { chu: 'Dập được rồi đấy, nhưng em dùng sai dụng cụ. Đọc lại thẻ đi!', khoa: null }, { vui: sc.sai === 0, giu: 3600 });
    await cho(1400);
    if (sc.moi) moThe(sc.pu, true);
    layMau(sc.pu);
    donCoc(); G.dangChay = false; khoaNut(false);
  }
  async function tanHoang() {
    const sc = G.suCo; if (!sc) return;
    if (window.CheTao) window.CheTao.su('tanHoang');
    ketThucSuCo(); G.suCo = null;
    for (let i = 0; i < 6; i++) setTimeout(() => { Canh.no(280 + Math.random() * 300, 120 + Math.random() * 260, 4); Canh.chu(chon(['BÙM!!', 'ẦM!!', 'ĐÙNG!!']), { co: 80 }); }, i * 230);
    G.gian = 4;
    noi(cauTu('tanHoang'), { gian: true, roi: false });
    await cho(1800);
    const h = $('hopThe');
    h.innerHTML = `<div class="tan-hoang"><span class="mac">Sự cố: ${sc.def.ten}</span><h2>PHÒNG LAB TAN HOANG!</h2>
      <div class="muc"><h3>Lẽ ra phải làm</h3><p>${sc.def.dung}</p></div>
      ${nguonHTML(sc.def.nguon)}
      <div class="hang-nut"><button class="tron" id="nDon">Dọn phòng, làm lại</button></div></div>`;
    $('manThe').hidden = false;
    $('nDon').onclick = () => { $('manThe').hidden = true; Canh.donPhong(); donCoc(); G.dangChay = false; khoaNut(false); thoiNoi(); G.gian = 2; capNhatTinhTrang(); if (sc.moi) moThe(sc.pu, true); };
    $('nDon').focus();
  }

  /* ---------- thẻ phản ứng ---------- */
  function nguonHTML(ds) {
    const li = (ds || []).map((k) => NGUON[k]).filter(Boolean).map((n) => n.url ? `<li><a href="${n.url}" target="_blank" rel="noopener">${n.ten}</a></li>` : `<li>${n.ten}</li>`).join('');
    return li ? `<div class="muc"><h3>Nguồn</h3><ul class="nguon">${li}</ul></div>` : '';
  }
  let sauThe = null, theMoi = false; // vùng kiến thức thầy sẽ nói khi đóng thẻ khám phá mới · thẻ đang mở là khám phá mới, không có sự cố
  function moThe(pu, laMoi) {
    const h = $('hopThe'); h.className = 'hop';
    const sc = pu.suCo ? SU_CO[pu.suCo] : null;
    const nguy = [1, 2, 3, 4, 5].map((i) => `<i class="${i <= pu.nguyHiem ? 'on' : ''}"></i>`).join('');
    const tenNhan = { A: 'A: đã đọc nguồn', 'A-abs': 'A-abs: chỉ đọc tóm tắt', B: 'B: nguồn thứ cấp', G: 'G: suy luận' }[pu.nhan] || pu.nhan;
    const vung = window.BanDo ? window.BanDo.vungCua(pu.id) : [];
    theMoi = laMoi && !sc; sauThe = laMoi && vung.length ? chon(vung) : null; // đóng thẻ thì thầy nói một câu về vùng này
    // đợt 5: bớt chữ. Hiện tên, phương trình, vùng kiến thức, ngoài đời, mức nguy hiểm; phần còn lại gấp vào "Thêm".
    h.innerHTML = `${laMoi ? '<span class="mac">KHÁM PHÁ MỚI! +100</span>' : ''}<h2>${pu.ten}</h2>
      <div class="pt">${pu.pt}</div>
      ${laMoi && nhanXet ? '<p class="liko-nhan-xet"><b>Liko</b> ' + nhanXet + '</p>' : ''}
      ${!vung.length ? '<button id="nPhuBan" class="nut">Góc vật liệu · Bản đồ</button>' : ""}
      ${vung.length ? `<div class="the-vung" aria-label="Vùng kiến thức trên bản đồ">${vung.map((v) => { const mo = laMoi && window.BanDo.laMoi(v.id), hoi = window.BanDo.coHoi(v.id); return `<button class="vung-chip${mo ? ' moi' : ''}${hoi ? ' co-hoi' : ''}" data-vung="${v.id}" style="--m:${v.mau}" title="${hoi ? 'Liko có câu hỏi về vùng này' : 'Mở trang bách khoa trên bản đồ'}"><i class="ic" data-ic="${v.ic}" aria-hidden="true"></i>${v.ten} · ${v.ds.filter(id=>G.khamPha.has(id)).length}/${v.ds.length}${mo ? '<em>mới</em>' : ''}${hoi ? '<b aria-label="Liko có câu hỏi">?</b>' : ''}</button>`; }).join('')}</div>` : ''}
      <div class="muc"><h3>Ngoài đời</h3><p><span class="nhan-ng ${pu.nhan}">${tenNhan}</span>${pu.ngoaiDoi}</p></div>
      <div class="muc muc-nguy"><h3>Nguy hiểm ngoài đời <small>tự chấm, 1–5</small></h3><div class="nguy">${nguy}<b style="margin-left:6px">${pu.nguyHiem}/5</b></div></div>
      <details class="them"><summary>Thêm</summary>
        <div class="muc"><h3>Trong game</h3><p>${pu.game}</p></div>
        <div class="muc"><h3>Game phóng đại ở đâu</h3><p>${pu.phongDai}</p></div>
        ${sc ? `<div class="muc"><h3>Nếu xảy ra sự cố: ${sc.ten}</h3><p>${sc.dung}</p></div>` : ''}
        ${nguonHTML(pu.nguon)}
        <p class="ghi-nho">Mức nguy hiểm do Claude tự chấm theo nguồn, thang 1–5. Thẻ này để biết, không phải hướng dẫn làm.</p>
      </details>
      <div class="canh-bao"><i class="ic" data-ic="canhBao" aria-hidden="true"></i><b>Đừng làm thử ngoài đời.</b></div>
      <div class="hang-nut">${laMoi && G.khamPha.size<=3 ? `<button class="nut" id="buocDau">Buổi đầu ở lab · ${G.khamPha.size}/3</button>` : ""}<button class="tron" id="nDong" style="font-size:20px">Tiếp tục</button></div>`;
    $('manThe').hidden = false; $('nDong').onclick = dongThe; $('nDong').focus();
    h.querySelectorAll('[data-vung]').forEach((b) => (b.onclick = () => window.BanDo.mo(b.dataset.vung)));
    if ($('nPhuBan')) $('nPhuBan').onclick=()=>{ dongThe(); BanDo.mo(); document.querySelector('.phu-ban').open=true; };
    if ($('buocDau')) $('buocDau').onclick = () => { dongThe(); CheTao.moNhiemVu(); };
    if (laMoi) { AmThanh.khamPha(); Canh.chu('KHÁM PHÁ!', { co: 60, mau: '#8be33d', vien: '#2b1a4a', y: 120 }); }
  }
  function dongThe() {
    $('manThe').hidden = true;
    const v = sauThe, moi = theMoi; sauThe = null; theMoi = false;
    if (moi && !G.suCo && Math.random() < 0.4) { setTimeout(() => { if (!G.suCo && !G.dangChay) teu('moi'); }, 350); return; }
    if (v && v.noi && v.noi.length && !G.suCo && Math.random() < 0.7) setTimeout(() => { if (!G.suCo && !G.dangChay) noi(chon(v.noi), { bc: chon(['vui', 'tuHao', 'binhThuong']), giu: 5200 }); }, 350);
  }
  $('manThe').addEventListener('click', (e) => { if (e.target === $('manThe') && !G.suCo && $('nDong')) dongThe(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !$('manThe').hidden && $('nDong')) dongThe(); });

  function moSo() {
    const h = $('hopThe');
    const bo = (pu) => [...pu.can].sort().join('+');
    const o = PHAN_UNG.map((pu) => {
      const co = G.khamPha.has(pu.id);
      const anhEm = !co && PHAN_UNG.find((q) => q !== pu && G.khamPha.has(q.id) && bo(q) === bo(pu));
      if (anhEm) return `<div class="o-so an anh-em"><b>???</b><small>Cùng bộ chất với "${anhEm.ten}" mà bạn đã làm. ${pu.lua && !anhEm.lua ? 'Thử lại khi bật đèn khí.' : pu.thuTu ? 'Thử đổi thứ tự đổ.' : 'Đổi một điều kiện thử xem.'}</small></div>`;
      return co ? `<button class="o-so" data-id="${pu.id}"><b>${pu.ten}</b><small>Nguy hiểm ${pu.nguyHiem}/5 · ${pu.suCo ? SU_CO[pu.suCo].ten : 'không sự cố'}</small></button>`
        : `<div class="o-so an"><b>???</b><small data-g="${pu.id}">Chưa khám phá</small><button class="go" data-goiy="${pu.id}">Xem gợi ý</button></div>`;
    }).join('');
    h.innerHTML = `<h2>Sổ khám phá</h2><p style="margin:0;color:var(--mo)">${G.khamPha.size}/${PHAN_UNG.length} phản ứng. Gợi ý miễn phí, xem thoải mái.</p><div class="luoi-so">${o}</div>
      <div class="hang-nut"><button class="nut" id="nXoa">Xóa tiến độ</button><button class="tron" id="nDong" style="font-size:20px">Đóng</button></div>`;
    $('manThe').hidden = false; $('nDong').onclick = dongThe; $('nDong').focus();
    h.querySelectorAll('[data-id]').forEach((b) => (b.onclick = () => moThe(PHAN_UNG.find((p) => p.id === b.dataset.id), false)));
    h.querySelectorAll('[data-goiy]').forEach((b) => (b.onclick = () => { const pu = PHAN_UNG.find((p) => p.id === b.dataset.goiy); h.querySelector(`[data-g="${pu.id}"]`).textContent = pu.goiY + (pu.lua ? ' (cần lửa)' : ''); b.remove(); }));
    let xn = false;
    $('nXoa').onclick = () => { if (!xn) { xn = true; $('nXoa').textContent = 'Bấm lần nữa để xóa hết'; return; } G.khamPha.clear(); G.mangDaNghe.clear(); G.diem = 0; G.soSuCo = 0; luu(); capNhatSo(); veKe(); if (window.BanDo) window.BanDo.xoa(); if (window.Truyen) window.Truyen.xoa(); if (window.HuongDan) window.HuongDan.xoa(); moSo(); toast('Đã xóa tiến độ.'); };
  }
  function moMang() {
    const h = $('hopThe');
    const ten = { chung: 'Mắng chung', 'chay-kim-loai': 'Cháy kim loại', 'axit-bam': 'Axit bắn', 'chay-dau': 'Cháy dầu', 'chay-thuong': 'Cháy thường', 'khi-doc': 'Khí độc', 'bot-tran': 'Bọt tràn', sai: 'Dùng sai dụng cụ', gian: 'Giận tím người (từ sự cố thứ 5)', khen: 'Khen (hiếm)', khenDung: 'Khen làm đúng', tanHoang: 'Phòng tan hoang', teu: 'Tếu tếu, mỗi lúc một câu' };
    let html = '';
    for (const [k, ds] of Object.entries(MANG)) {
      html += `<h4>${ten[k] || k}</h4>` + ds.map((t, i) => G.mangDaNghe.has(k + ':' + i) ? `<li>${t}</li>` : '<li class="an">??? Chưa nghe câu này</li>').join('');
    }
    const rieng = PHAN_UNG.filter((p) => p.mang);
    html += '<h4>Câu riêng của từng phản ứng</h4>' + rieng.map((p) => p.mang.map((t, i) => G.mangDaNghe.has('pu:' + p.id + ':' + i) ? `<li>${t}</li>` : `<li class="an">??? Gây sự với: ${G.khamPha.has(p.id) ? p.ten : 'một phản ứng bí ẩn'}</li>`).join('')).join('');
    h.innerHTML = `<h2>Sổ câu mắng</h2><p style="margin:0;color:var(--mo)">Đã nghe ${G.mangDaNghe.size}/${tongMang()} câu của Mr. Vinh Messi. Gây sự cố khác nhau để nghe câu mới.</p><ul class="ds-mang">${html}</ul>
      <div class="hang-nut"><button class="tron" id="nDong" style="font-size:20px">Đóng</button></div>`;
    $('manThe').hidden = false; $('nDong').onclick = dongThe; $('nDong').focus();
  }
  function capNhatSo() {
    $('soKP').textContent = G.khamPha.size; $('tongKP').textContent = PHAN_UNG.length;
    $('soDiem').textContent = G.diem; $('soSC').textContent = G.soSuCo;
    $('soMang').textContent = G.mangDaNghe.size; $('tongMang').textContent = tongMang();
  }

  /* ---------- tủ cấp cứu ---------- */
  const ICON = {
    co2: '<svg viewBox="0 0 40 40"><rect x="13" y="10" width="14" height="27" rx="5" fill="#2b1a4a"/><rect x="15" y="12" width="10" height="23" rx="4" fill="#3a3a44"/><path d="M20 10 V5 H31 L35 9" stroke="#2b1a4a" stroke-width="3" fill="none"/><rect x="15" y="20" width="10" height="5" fill="#fff"/></svg>',
    abc: '<svg viewBox="0 0 40 40"><rect x="13" y="10" width="14" height="27" rx="5" fill="#ff2a4a" stroke="#2b1a4a" stroke-width="2.5"/><path d="M20 10 V5 H31 L35 9" stroke="#2b1a4a" stroke-width="3" fill="none"/><rect x="15" y="19" width="10" height="8" fill="#ffd23f" stroke="#2b1a4a" stroke-width="1.5"/></svg>',
    cat: '<svg viewBox="0 0 40 40"><path d="M9 14 H31 L28 36 H12 Z" fill="#ff2a4a" stroke="#2b1a4a" stroke-width="2.5"/><path d="M9 14 Q20 6 31 14" fill="#e0bb6e" stroke="#2b1a4a" stroke-width="2.5"/><text x="20" y="30" text-anchor="middle" font-size="9" font-weight="800" fill="#fff" font-family="sans-serif">CÁT</text></svg>',
    chan: '<svg viewBox="0 0 40 40"><rect x="9" y="6" width="22" height="28" rx="3" fill="#ff2a4a" stroke="#2b1a4a" stroke-width="2.5"/><path d="M14 34 V38 M26 34 V38" stroke="#2b1a4a" stroke-width="3"/><path d="M15 16 H25 M15 22 H25" stroke="#fff" stroke-width="3"/></svg>',
    nuoc: '<svg viewBox="0 0 40 40"><path d="M9 14 H31 L28 36 H12 Z" fill="#2ec4f1" stroke="#2b1a4a" stroke-width="2.5"/><path d="M9 14 Q20 2 31 14" fill="none" stroke="#2b1a4a" stroke-width="2.5"/><path d="M12 19 H28" stroke="#fff" stroke-width="3"/></svg>',
    ruamat: '<svg viewBox="0 0 40 40"><path d="M7 30 H33" stroke="#2b1a4a" stroke-width="3"/><path d="M12 30 V22 M28 30 V22" stroke="#8be33d" stroke-width="5"/><path d="M12 20 Q12 8 17 6 M28 20 Q28 8 23 6" stroke="#2ec4f1" stroke-width="3" fill="none"/><ellipse cx="20" cy="15" rx="7" ry="4" fill="#fff" stroke="#2b1a4a" stroke-width="2"/><circle cx="20" cy="15" r="2" fill="#2b1a4a"/></svg>',
    voisen: '<svg viewBox="0 0 40 40"><path d="M20 4 V12" stroke="#2b1a4a" stroke-width="3"/><path d="M10 16 Q20 6 30 16 Z" fill="#8be33d" stroke="#2b1a4a" stroke-width="2.5"/><path d="M13 21 L11 27 M20 21 V29 M27 21 L29 27 M16 30 L15 35 M24 30 L25 35" stroke="#2ec4f1" stroke-width="2.5" stroke-linecap="round"/></svg>',
    tuhut: '<svg viewBox="0 0 40 40"><rect x="6" y="6" width="28" height="28" rx="5" fill="#e6e9ff" stroke="#2b1a4a" stroke-width="2.5"/><g transform="translate(20 20)"><ellipse cx="0" cy="-6" rx="3.5" ry="6" fill="#7b5cff"/><ellipse cx="6" cy="0" rx="6" ry="3.5" fill="#7b5cff"/><ellipse cx="0" cy="6" rx="3.5" ry="6" fill="#7b5cff"/><ellipse cx="-6" cy="0" rx="6" ry="3.5" fill="#7b5cff"/><circle r="2.5" fill="#2b1a4a"/></g></svg>',
    lau: '<svg viewBox="0 0 40 40"><path d="M27 4 L15 30" stroke="#8a5a2b" stroke-width="4" stroke-linecap="round"/><path d="M6 32 Q15 26 24 32 L22 37 H8 Z" fill="#2ec4f1" stroke="#2b1a4a" stroke-width="2.5"/></svg>'
  };
  function veDungCu() {
    $('congCu').innerHTML = DUNG_CU.map((d) => `<button class="cc" data-cc="${d.id}">${ICON[d.id]}<span>${d.ten}</span></button>`).join('');
    document.querySelectorAll('.cc').forEach((b) => (b.onclick = () => dungDungCu(b.dataset.cc)));
  }

  /* ---------- nút điều khiển ---------- */
  $('nTron').onclick = tron;
  $('nLua').onclick = () => {
    if (G.dangChay) return;
    Canh.st.lua = !Canh.st.lua; $('nLua').setAttribute('aria-pressed', String(Canh.st.lua)); $('nLua').title = Canh.st.lua ? 'Đèn khí đang cháy' : 'Đèn khí (lửa)';
    if (Canh.st.lua) AmThanh.vu(); veCoc();
    if (Canh.st.lua && G.coc.length && !G.suCo) { const pu = timPU(); if (pu && pu.tucThi && pu.lua) chay(pu); }
  };
  $('nToi').onclick = () => { const v = !Canh.tatDen; Canh.datToi(v); $('nToi').setAttribute('aria-pressed', String(v)); $('nToi').title = v ? 'Bật đèn phòng' : 'Tắt đèn phòng'; $('nToi').setAttribute('aria-label', $('nToi').title); };
  $('nCham').onclick = () => { const v = Canh.tocDo === 1; Canh.tocDo = v ? 0.35 : 1; $('nCham').setAttribute('aria-pressed', String(v)); };
  $('nDo').onclick = () => { if (G.dangChay || G.suCo) return; if (G.coc.length) toast('Đã đổ bỏ. Cốc sạch.'); donCoc(); };
  $('nAm').onclick = () => { AmThanh.bat = !AmThanh.bat; $('nAm').setAttribute('aria-pressed', String(AmThanh.bat)); };
  $('nSo').onclick = moSo; $('nMang').onclick = moMang;
  document.querySelectorAll('.doan button').forEach((b) => (b.onclick = () => {
    const v = G.doan === b.dataset.d ? null : b.dataset.d; G.doan = v;
    document.querySelectorAll('.doan button').forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.d === v)));
  }));
  $('nVao').onclick = () => {
    AmThanh.khoiDong(); $('manDau').hidden = true;
    const gio = new Date().getHours();
    setTimeout(() => teu(!G.khamPha.size ? 'chaoDau' : gio >= 23 || gio < 4 ? 'chaoKhuya' : G.soSuCo && Math.random() < 0.5 ? 'chaoNo' : 'chao'), 400);
  };

  /* ---------- khởi động ---------- */
  doc();
  Canh.khoiTao($('cv'));
  veTab(); veKe(); veCoc(); veDungCu(); capNhatSo(); capNhatTinhTrang();
  G.khamPha.forEach(() => {}); CHAT.forEach((ch) => { if (ch.khoa && moKhoa(ch)) G.ganDay['mk:' + ch.id] = 1; });
  // đồ vật trên tường phòng lab: bấm thử
  const LOI_VAT = {
    cuaSo: { bc: 'vui', chu: ['Con chim kìa! Đừng mở cửa sổ khi đang có khí độc nhé.', 'Cửa sổ không phải lối thoát hiểm. Lối thoát hiểm ở cửa chính!'] },
    bangTH: { bc: 'tuHao', chu: ['Bảng tuần hoàn có 118 nguyên tố đã được đặt tên. Tôi thuộc hết. Gần hết.', 'Ô đó sáng lên là nguyên tố may mắn của em hôm nay. Không có cơ sở khoa học nào đâu nhé.'] },
    dongHo: { bc: 'ngacNhien', chu: ['Đồng hồ quay nhanh thế?! Hết giờ làm rồi à?', 'Đừng nghịch đồng hồ, phản ứng đồng hồ iod còn cần canh giờ đấy.'] },
    bienBao: { bc: 'nghiNgo', chu: ['Biển đó nghĩa là CẨN THẬN. Không phải "bấm vào cho vui".', 'Lắc biển cảnh báo không làm phòng an toàn hơn đâu.'] },
    tuHut: { bc: 'tuHao', chu: ['Tủ hút đây! Có khói độc là bật nó lên ngay.', 'Nghe tiếng quạt chưa? Tủ hút kéo khí độc ra khỏi phòng đấy.'] },
    lo: { bc: 'soHai', chu: ['Nhẹ tay! Thủy tinh đấy!', 'Lọ trang trí thôi, trống rỗng. Đừng hỏi tôi sao lại để lọ trống.'] }
  };
  const cv = $('cv');
  cv.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') cv.style.cursor = Canh.vatTai(e.clientX, e.clientY) ? 'pointer' : ''; });
  cv.addEventListener('click', (e) => {
    const id = Canh.vatTai(e.clientX, e.clientY); if (!id) return;
    Canh.choiVat(id);
    if (window.CheTao) window.CheTao.su('vat', id);
    const l = LOI_VAT[id.split(':')[0]];
    if (l && !G.suCo && !G.dangChay && Math.random() < 0.75) noi(chon(l.chu), { bc: l.bc, giu: 3200 });
  });
  let choc = []; // chọc ba cái trong vài giây thì thầy nhột
  GS1.el.addEventListener('click', () => { if (G.suCo) return; const n = performance.now(); choc = choc.filter((t) => n - t < 4500).concat(n); if (choc.length >= 3 && teu('nhot', { nhanh: true })) { choc = []; return; } noi(chon(['Đừng chọc tôi! Muốn nói chuyện thì sang phòng tôi.', 'Tôi đang canh em đấy. Làm tiếp đi.', 'Hỏi gì thì sang phòng tôi, có cà phê.', 'Cười gì? Mặt tôi dính bồ hóng à?']), { bc: chon(['nghiNgo', 'ngai', 'ngacNhien', 'vui']) }); });
  // Đứng im lâu quá thì thầy nói một câu, mỗi lần mở game đúng một lần
  let bamCuoi = performance.now(); for (const k of ['pointerdown', 'keydown']) window.addEventListener(k, () => { bamCuoi = performance.now(); }, true);
  const canhLau = setInterval(() => {
    if (performance.now() - bamCuoi < 80000 || document.hidden || !$('manDau').hidden || !$('manThe').hidden || G.suCo || G.dangChay || (typeof Phong !== 'undefined' && Phong.phong !== 'lab') || document.body.matches('.tr-mo, .kho-mo')) return;
    clearInterval(canhLau); teu('dungLau');
  }, 4000);
  window.__phb = { G, timPU, chay, themChat, tron, giaiQuyet, toast, noi, GS1, moThe, veKe, luu, capNhatSo, ghiBC: null };
})();
