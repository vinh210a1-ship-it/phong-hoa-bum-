/* PHÒNG HÓA BÙM! — LÕI MÁY NGẪU BIẾN (gói 4). Không đụng giao diện, chạy được trong node để kiểm.
   Nạp sau du-lieu-8.js. Giao diện ở js/ngau-bien.js.
   - Hàm quay "thuần": nhận số ngẫu nhiên từ ngoài (r1 chọn bậc, r2 chọn món), nên kiểm được tất định.
   - Bảo đảm: lượt thứ 10 liên tiếp chưa ra Vàng trở lên → chắc chắn Vàng trở lên;
     lượt thứ 50 liên tiếp chưa ra Huyền bí trở lên → chắc chắn Huyền bí trở lên.
   - Tỉ lệ dài hạn (tính cả bảo đảm) tính đúng bằng xích Markov, không mô phỏng. */
const NgauBienLoi = (() => {
  const C = NGAU_BIEN;
  const BAC = C.bac;
  const I = Object.fromEntries(BAC.map((b, i) => [b.id, i]));   // dong 0, bac 1, vang 2, huyen 3, dc 4
  const NL = Object.fromEntries(NGUYEN_LIEU.map((n) => [n.id, n]));
  const DC = Object.fromEntries(DONG_CO.map((d) => [d.id, d]));

  /* ---------- bể món theo bậc (đọc từ dữ liệu, không gõ cứng) ---------- */
  const laChatLa = (n) => !!(n && n.mo && n.mo.ngauBien);
  // nguyên liệu thường được vào máy: không tự chế, không phải đồ riêng của Trạm, không phải chất lạ
  const vaoMay = (n) => !n.che && !(n.mo && (n.mo.tram || n.mo.ngauBien || n.mo.truyen));
  const sx = (a, b) => (a.hiem || 1) - (b.hiem || 1) || a.id.localeCompare(b.id);
  const BE = {
    dong: NGUYEN_LIEU.filter((n) => vaoMay(n) && (n.hiem || 1) <= 2).sort(sx).map((n) => n.id),
    bac: NGUYEN_LIEU.filter((n) => vaoMay(n) && n.hiem >= 3 && n.hiem <= 4).sort(sx).map((n) => n.id),
    vang: NGUYEN_LIEU.filter((n) => vaoMay(n) && n.hiem >= 5).sort(sx).map((n) => n.id),
    la: NGUYEN_LIEU.filter(laChatLa).map((n) => n.id),
    dc: DONG_CO.map((d) => d.id)
  };

  /* ---------- trạng thái lưu ở phb:ngau-bien ---------- */
  function moi() {
    return { v: 1, tieu: 0, them: 0, demV: 0, demH: 0, tong: 0, dem: BAC.map(() => 0), manh: {}, dc: {}, theo: null, lich: [], gioiThieu: false, daBao: 0 };
  }
  // Đọc trạng thái cũ (hoặc hỏng) về đúng khuôn; món lạ trong file lưu bị bỏ, không làm vỡ game.
  function chuan(o) {
    const s = moi(); if (!o || typeof o !== 'object') return s;
    const so = (x, md = 0) => (Number.isFinite(+x) && +x >= 0 ? Math.floor(+x) : md);
    s.tieu = so(o.tieu); s.them = so(o.them); s.tong = so(o.tong); s.daBao = so(o.daBao);
    s.demV = Math.min(so(o.demV), C.baoDamVang - 1); s.demH = Math.min(so(o.demH), C.baoDamHuyen - 1);
    if (Array.isArray(o.dem)) s.dem = BAC.map((_, i) => so(o.dem[i]));
    if (o.manh && typeof o.manh === 'object') Object.keys(o.manh).forEach((k) => { if (DC[k]) s.manh[k] = Math.min(so(o.manh[k]), C.manhCan - 1); });
    if (o.dc && typeof o.dc === 'object') Object.keys(o.dc).forEach((k) => { if (DC[k]) s.dc[k] = Math.min(so(o.dc[k]), C.saoToiDa); });
    s.theo = DC[o.theo] ? o.theo : null;
    if (Array.isArray(o.lich)) s.lich = o.lich.filter((x) => x && BAC[x.b]).slice(0, 30);
    s.gioiThieu = !!o.gioiThieu;
    return s;
  }

  /* ---------- bánh răng ---------- */
  // tien = { kp, che, nv, manh } đếm từ tiến độ thật
  const thuNhap = (tien) => C.khoiDau + C.thuong.reduce((a, t) => a + t.so * (+tien[t.k] || 0), 0);
  const soDu = (st, tien) => Math.max(0, thuNhap(tien) + st.them - st.tieu);

  /* ---------- chọn bậc ---------- */
  // bậc thấp nhất được bảo đảm cho lượt SẮP quay (0 = không bảo đảm)
  function san(st) {
    if (st.demH >= C.baoDamHuyen - 1) return I.huyen;
    if (st.demV >= C.baoDamVang - 1) return I.vang;
    return 0;
  }
  // r ∈ [0, 1): r nhỏ ra bậc thấp. Có sàn thì chỉ chia lại tỉ lệ giữa các bậc từ sàn trở lên.
  function chonBac(r, s = 0) {
    const ds = BAC.slice(s), tong = ds.reduce((a, b) => a + b.tl, 0);
    let x = Math.min(Math.max(+r || 0, 0), 0.999999999) * tong;
    for (let i = 0; i < ds.length; i++) { x -= ds[i].tl; if (x < 0) return s + i; }
    return BAC.length - 1;
  }
  const chonTrong = (ds, r) => ds[Math.min(ds.length - 1, Math.max(0, Math.floor((+r || 0) * ds.length)))];

  // Một lượt rút: chỉ quyết định bậc và món, chưa đụng tiến độ. Mảnh chọn động cơ lúc áp (theo Bàn vẽ).
  function rut(st, r1, r2) {
    const s = san(st), b = chonBac(r1, s), id = BAC[b].id;
    let kieu, mon = null;
    if (id === 'dong' || id === 'bac') { kieu = 'nl'; mon = chonTrong(BE[id], r2); }
    else if (id === 'vang') {
      if ((+r2 || 0) < C.tlChatLa) { kieu = 'la'; mon = chonTrong(BE.la, r2 / C.tlChatLa); }
      else { kieu = 'nl'; mon = chonTrong(BE.vang, (r2 - C.tlChatLa) / (1 - C.tlChatLa)); }
    } else if (id === 'huyen') kieu = 'manh';
    else { kieu = 'dc'; mon = chonTrong(BE.dc, r2); }
    return { b, bac: id, kieu, mon, baoDam: s > 0 };
  }

  /* ---------- Bàn vẽ: mảnh rơi vào động cơ nào ---------- */
  const daMax = (st, id) => (st.dc[id] ?? -1) >= C.saoToiDa;
  function tuDong(st) {
    const chua = BE.dc.find((id) => !(id in st.dc)); if (chua) return chua;
    const con = BE.dc.filter((id) => !daMax(st, id)).sort((a, b) => st.dc[a] - st.dc[b]);
    return con[0] || null;
  }
  const dichManh = (st) => (st.theo && DC[st.theo] && !daMax(st, st.theo) ? st.theo : tuDong(st));

  function nhanDC(st, id) {
    if (!(id in st.dc)) { st.dc[id] = 0; if (st.theo === id) st.theo = null; return { kq: 'dcMoi', id }; }
    if (st.dc[id] < C.saoToiDa) { st.dc[id]++; return { kq: 'sao', id, sao: st.dc[id] }; }
    st.them += C.hoan.dc; return { kq: 'hoan', id, hoan: C.hoan.dc };
  }

  /* ---------- áp một lượt vào tiến độ ----------
     ctx = { coNL(id) → bool, moNL(id), themDiem(n) } do giao diện đưa vào (trong kiểm thì là hàm giả). */
  function apDung(st, k, ctx) {
    st.tong++; st.dem[k.b] = (st.dem[k.b] || 0) + 1;
    st.demV = k.b >= I.vang ? 0 : Math.min(st.demV + 1, C.baoDamVang - 1);
    st.demH = k.b >= I.huyen ? 0 : Math.min(st.demH + 1, C.baoDamHuyen - 1);
    const ra = { b: k.b, bac: k.bac, kieu: k.kieu, id: k.mon, baoDam: k.baoDam };
    if (k.kieu === 'nl' || k.kieu === 'la') {
      if (ctx.coNL(k.mon)) { ra.kq = 'doiDiem'; ra.diem = C.doiDiem[k.bac]; ctx.themDiem(ra.diem); }
      else { ra.kq = 'mo'; ctx.moNL(k.mon); }
    } else if (k.kieu === 'manh') {
      const d = dichManh(st);
      if (!d) { ra.kq = 'hoan'; ra.hoan = C.hoan.manh; st.them += C.hoan.manh; }
      else {
        ra.kq = 'manh'; ra.id = d; st.manh[d] = (st.manh[d] || 0) + 1; ra.manh = st.manh[d];
        if (st.manh[d] >= C.manhCan) { st.manh[d] -= C.manhCan; ra.rap = nhanDC(st, d); }
      }
    } else Object.assign(ra, nhanDC(st, k.mon));
    st.lich.unshift({ b: k.b, k: k.kieu, id: ra.id || null });
    if (st.lich.length > 30) st.lich.length = 30;
    return ra;
  }

  // Quay n lượt (Quay 10 = 10 lượt lẻ). rng() trả số trong [0, 1). Trả null nếu thiếu bánh răng.
  function quay(st, n, tien, rng, ctx) {
    if (soDu(st, tien) < C.gia * n) return null;
    const kq = [];
    for (let i = 0; i < n; i++) { st.tieu += C.gia; kq.push(apDung(st, rut(st, rng(), rng()), ctx)); }
    return kq;
  }

  /* ---------- tỉ lệ dài hạn, tính cả bảo đảm (xích Markov trên bộ đếm) ----------
     Trạng thái (v, h): v = lượt liên tiếp chưa ra ≥ Vàng, h = chưa ra ≥ Huyền bí; luôn v ≤ h. */
  function tiLeDaiHan() {
    const NV = C.baoDamVang, NH = C.baoDamHuyen;
    const xs = (s) => { const ds = BAC.slice(s), t = ds.reduce((a, b) => a + b.tl, 0); return BAC.map((b, i) => (i < s ? 0 : b.tl / t)); };
    const P = [xs(0), xs(I.vang), xs(I.huyen)];
    let pi = Array.from({ length: NV }, () => new Float64Array(NH)); pi[0][0] = 1;
    const ra = new Float64Array(BAC.length);
    for (let lap = 0; lap < 20000; lap++) {
      const moi2 = Array.from({ length: NV }, () => new Float64Array(NH)); ra.fill(0);
      for (let v = 0; v < NV; v++) for (let h = v; h < NH; h++) {
        const p = pi[v][h]; if (!p) continue;
        const q = h >= NH - 1 ? P[2] : v >= NV - 1 ? P[1] : P[0];
        for (let b = 0; b < BAC.length; b++) {
          const w = p * q[b]; if (!w) continue; ra[b] += w;
          if (b >= I.huyen) moi2[0][0] += w;
          else if (b >= I.vang) moi2[0][Math.min(h + 1, NH - 1)] += w;
          else moi2[Math.min(v + 1, NV - 1)][Math.min(h + 1, NH - 1)] += w;
        }
      }
      let lech = 0; for (let v = 0; v < NV; v++) for (let h = 0; h < NH; h++) lech += Math.abs(moi2[v][h] - pi[v][h]);
      pi = moi2; if (lech < 1e-13) break;
    }
    return Array.from(ra);
  }

  return { C, BAC, I, BE, NL, DC, moi, chuan, thuNhap, soDu, san, chonBac, rut, apDung, quay, dichManh, tuDong, nhanDC, tiLeDaiHan, laChatLa };
})();
