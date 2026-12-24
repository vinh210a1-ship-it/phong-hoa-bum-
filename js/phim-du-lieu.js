/* PHÒNG HÓA BÙM! — KỊCH BẢN QUAY NĂM PHIM CỦA CHƯƠNG 1 (nạp ngay trước phim.js)
   window.PHIM_CANH[mã] = { ten, canh: [cảnh quay] }   mã: 1–5, 'ket' = hình cuối chương. Ý nghĩa từng ô trong một cảnh quay: xem đầu phim.js
   window.PHIM_TAY[tên](st, k, a) → Promise            các đoạn người chơi tự tay làm (st = buổi chiếu, k = cảnh đang quay, a = đồ nghề của phim.js)
   Tọa độ tính theo tranh 1600 × 900. Đổi tranh thì chỉ phải chỉnh các số tọa độ của đúng cảnh đó.
   Nốt hộp nhạc lấy từ Truyen.NHAC (giọng Đô). Mỗi bài nhạc nền có giọng riêng, nên nốt được dịch theo (he, tính bằng nửa cung) cho khỏi chỏi:
   doi-tay-1, doi-tay-2 giọng Rê (+2) · ky-uc giọng Rê thứ, họ hàng với Fa (+5) · katabasis giọng Mi giáng (+3) · khoanh-khac giọng Đô (0). */
window.PHIM_CANH = {};
window.PHIM_TAY = {};
(() => {
  const CUA_FILE = window.PHIM_CANH, TAY = window.PHIM_TAY;
  const cau = (ai) => (chu, o, them) => ({ ai, chu, o, ...them });
  const fe = cau('fe'), lk = cau('lk'), gs = cau('gs'), ke = cau('ke');
  const dich = (f, he) => f * Math.pow(2, he / 12), BAI = () => Truyen.NHAC[0].concat(Truyen.NHAC[1]);

  /* ================= PHIM 1. "MƯA TRONG NHÀ" ================= */
  CUA_FILE[1] = { ten: 'Mưa trong nhà', canh: [
    { anh: '1-0', lop: [{ anh: '1-0-ri1', x: 0, y: 0, w: 1600, tu: 0.8 }, { anh: '1-0-ri2', x: 0, y: 0, w: 1600, tu: 2 }, { anh: '1-0-ri3', x: 0, y: 0, w: 1600, tu: 3 }], giay: 4.2, // rỉ lan dần trên ổ khóa
      vao: 'mo', may: [[0, 0.51, 0.5, 1.05], [4.2, 0.51, 0.52, 1.4]], mua: 'len', muaTo: 0.35, muaMau: 'ri', muaSau: 2,
      moc: [[0, 'nhac', 'katabasis', 0.55, 2.5], [0.8, 'tieng', 'giay', 0.35], [2, 'tieng', 'giay', 0.5], [3.5, 'tieng', 'keng', 0.7]] },
    { anh: '1-1', den: [{ x: 923, y: 272, r: 95, nhip: 1.2, to: 0.34 }, { x: 1027, y: 256, r: 95, nhip: 1.2, to: 0.34 }], giay: 8,
      may: [[0, 0.6, 0.5, 1.03], [2.4, 0.61, 0.5, 1.05], [2.7, 0.63, 0.49, 1.12], [4, 0.63, 0.49, 1.14], [4.3, 0.64, 0.47, 1.22], [5.6, 0.64, 0.47, 1.24], [5.9, 0.65, 0.42, 1.36], [8, 0.65, 0.41, 1.42]], mua: 'len', muaTo: 1, muaMau: 'ri', muaSau: 0.6,
      moc: [[0, 'tieng', 'sap', 1], [0, 'rung', 26, 0.9], [2.4, 'tieng', 'buoc', 1, { f: 155.56 }], [2.4, 'rung', 9, 0.4], [4, 'tieng', 'buoc', 1, { f: 138.59 }], [4, 'rung', 11, 0.4], [5.6, 'tieng', 'buoc', 1, { f: 116.54 }], [5.6, 'rung', 15, 0.5]] },
    { anh: '1-2', giay: 5, may: [[0, 0.3, 0.34, 1.42], [1.6, 0.34, 0.385, 1.38], [5, 0.68, 0.385, 1.38]], moc: [[0.2, 'tieng', 'giay', 0.5], [1.1, 'tieng', 'giay', 0.6], [2.2, 'tieng', 'giay', 0.5]], loi: [fe('Trả lại cho ta.', 1)] },
    { anh: '1-3', nv: { d: 1.18, tho: 0.005, nhip: 2.3, di: [85, 0, 0.1, 1.1, 7, 0.3] }, mat: [779, 320, 226, 92, [1.7, 3.6, 5.2]], giay: 6, may: [[0, 0.54, 0.48, 1.05], [7, 0.56, 0.42, 1.24]], moc: [[0, 'nhac', 'katabasis', 0.16, 0.6], [0.2, 'mua', 'len', 0.45, 0.8], [1.1, 'not', 0, 0, 5, 430, 0.75, 3]], loi: [fe('Bài đó.', 3.9)] },
    { anh: '1-4', den: [{ x: 848, y: 262, r: 105, nhip: 1.4, to: 0.34 }, { x: 980, y: 276, r: 105, nhip: 1.4, to: 0.34 }, { x: 215, y: 260, r: 300, nhip: 0.45, to: 0.4 }], giay: 4.6,
      may: [[0, 0.58, 0.42, 1.04], [1.4, 0.56, 0.42, 1.09], [3, 0.2, 0.36, 1.28], [4.6, 0.17, 0.3, 1.45]], mua: 'len', muaTo: 1.2, muaMau: 'ri', muaSau: 1, moc: [[0, 'nhac', 'katabasis', 1, 2.5], [0, 'tieng', 'gio', 0.8], [1.6, 'tieng', 'gio', 1], [1.2, 'rung', 5, 3.4], [2.6, 'tocDo', 0.12, 0.16, 2, 0.8]] },
    { anh: '1-4b', nv: { d: 1.22, tho: 0.003, nhip: 1.1 }, mat: [772, 193, 170, 62, [1.25]], giay: 2.8, may: [[0, 0.55, 0.36, 1.42], [2.8, 0.545, 0.31, 1.75]], mua: 'len', muaTo: 1.2, muaMau: 'ri', moc: [[0, 'tieng', 'gio', 0.9], [0, 'rung', 5, 2.8]] }, // bão gầm sát mặt mà thầy tỉnh bơ
    { anh: '1-5', can: ['bung-0', 'bung-1', 'bung-2', 'bung-3', 'bung-4', 'bung-den'], tay: { x: 800, y: 509, trai: 713, tren: 93, rong: 627 }, lam: 'bungTay' },
    { anh: '1-6', nv: { d: 1.1, tho: 0.003, nhip: 1.2, di: [230, 0, 0.2, 4.2, 8, 0.62] }, mat: [801, 153, 91, 42, [2.3, 5.7, 7.9]], noi: [829, 217, 42, 21], giay: 9, may: [[0, 0.46, 0.5, 1.14], [4.4, 0.55, 0.44, 1.05], [9, 0.55, 0.36, 1.3]], mua: 'dung', muaTo: 0.7, muaMau: 'nuoc', muaSau: 0.05, moc: [[0.4, 'tieng', 'giot', 0.35], [6.5, 'nhac', 'origami', 0.5, 3]], loi: [gs('Ướt hết sách tôi mượn thư viện rồi.', 2.6)] },
    { anh: '1-7', nv: { d: 1.02, tho: 0.002, nhip: 3.2 }, mat: [440, 192, 103, 55, [1.5, 4.4, 6.6]], noi: [468, 273, 46, 18], // nắm đấm lao tới rồi khựng lại sát mũi thầy
      lop: [{ anh: '1-7-tay', x: -205, y: -72, w: 2000, d: 1.02, lao: [760, -40, 0, 0.42, 5] }], giay: 7.5, may: [[0, 0.46, 0.4, 1.06], [0.42, 0.4, 0.37, 1.3], [2, 0.39, 0.36, 1.3], [7.5, 0.35, 0.36, 1.5]], mua: 'dung', muaTo: 0.4, muaMau: 'nuoc',
      moc: [[0, 'tieng', 'vut', 0.7], [0, 'tocDo', 0.3, 0.45, 0.42, 1], [0.42, 'tieng', 'ket2', 0.8], [0.42, 'rung', 16, 0.5], [0.42, 'song', 0.42, 0.42, 1, 0.5]], loi: [gs('Tay nghề được đấy.', 2), gs('Uống nước không?', 0, { nghi: 500 })] },
    { anh: '1-8', nv: { d: 1.03, tho: 0.004, nhip: 3.4, lao: [0, -70, 0, 0.5, 0] }, den: [{ x: 672, y: 302, r: 95, nhip: 0.6, to: 0.3 }, { x: 812, y: 286, r: 100, nhip: 0.6, to: 0.3 }], giay: 5.6,
      may: [[0, 0.48, 0.42, 1.05], [0.5, 0.48, 0.5, 1.07], [1.6, 0.48, 0.46, 1.1], [5.6, 0.47, 0.35, 1.55]], mua: 'dung', muaTo: 0.4, moc: [[0, 'nhac', 'origami', 0, 1.6], [0.5, 'tieng', 'buoc', 0.9], [0.5, 'rung', 10, 0.4], [2.2, 'tieng', 'ket', 1]] },
    { anh: '1-9', nv: { d: 1.2, tho: 0.007, nhip: 1.1, di: [-900, 0, 0, 0.8, 16, 0.2] }, mat: [697, 511, 222, 96, [1.9, 4.6]], mieng: [733, 596, 159, 139], giay: 6, may: [[0, 0.48, 0.5, 1.02], [0.8, 0.49, 0.56, 1.1], [6, 0.5, 0.58, 1.2]], moc: [[0, 'tatNhac', 0.4]], loi: [lk('Thầy đừng đánh nữa!', 0.5), lk('Chú ấy đang khóc mà!', 0, { nghi: 250 })] },
    { anh: '1-10', nv: { d: 1.15, tho: 0.003, nhip: 3.4 }, mat: [708, 178, 195, 83, [1.2, 3.9, 6.3]], giay: 7.5, may: [[0, 0.52, 0.32, 1.42], [7.5, 0.52, 0.29, 1.62]], moc: [[2.6, 'mua', 'xuong', 1, 0.25], [4.4, 'mua', 'xuong', 0.4, 2.5], [3.4, 'nhac', 'khoanh-khac', 0.75, 2, 14]] },
    { anh: '1-11', giay: 9, vao: 'mo', may: [[0, 0.52, 0.42, 1.08], [9, 0.52, 0.46, 1.3]], mua: 'xuong', muaTo: 0.16, loi: [lk('Chú tìm em đúng không?', 1.2), lk('Em đi với chú một chút nha.', 0, { nghi: 500 }), lk('Đi rồi em về đánh cờ.', 0, { nghi: 300 })] },
    { anh: '1-12', nv: { d: 1.1, tho: 0.002, nhip: 3.8 }, mat: [889, 164, 123, 51, [2.9, 7.2]], noi: [936, 254, 43, 16], giay: 10, vao: 'mo', may: [[0, 0.29, 0.5, 1.22], [2.4, 0.31, 0.48, 1.18], [4, 0.56, 0.38, 1.22], [10, 0.57, 0.32, 1.42]], mua: 'len', muaTo: 0.5, muaSau: 2, moc: [[7.6, 'tatNhac', 2.4]], loi: [gs('Nhóc chọn thì tôi nghe.', 3.6)] }
  ] };

  // Khoảnh khắc búng tay: bão to nhất → búng → im bặt, hình đứng yên chỉ còn trắng đen → vòng sáng lan ra trả lại màu → tiếng trầm dội tới muộn → một giọt nước.
  // tay = { x, y: chỗ hai đầu ngón chạm nhau, trai, tren, rong: khung đặt bàn tay }. Năm khung vẽ bung-0…4 (khép → vừa bật → xong), bung-den = khung cuối bản mực trắng đen
  const BUNG = ['bung-0', 'bung-1', 'bung-2', 'bung-3', 'bung-4', 'bung-den'];
  const nem = (c, x, y, g, r, dai, w) => { c.beginPath(); c.moveTo(x + Math.cos(g) * r, y + Math.sin(g) * r); c.lineTo(x + Math.cos(g - w) * dai, y + Math.sin(g - w) * dai); c.lineTo(x + Math.cos(g + w) * dai, y + Math.sin(g + w) * dai); c.fill(); };
  const que = (c, x, y, g, r, dai, w) => { const o = (q, d) => [x + Math.cos(q) * d, y + Math.sin(q) * d]; c.beginPath(); c.moveTo(...o(g, r)); c.lineTo(...o(g - w, r + dai * 0.3)); c.lineTo(...o(g, r + dai)); c.lineTo(...o(g + w, r + dai * 0.3)); c.fill(); }; // nét ngắn nhọn hai đầu, quanh chỗ ngón tay vừa bật
  const netTocDo = (c, x, y, so, r0, mau) => { for (let i = 0; i < so; i++) { c.fillStyle = mau[i % mau.length]; nem(c, x, y, Math.random() * 6.283, r0 * (1 + Math.random() * 0.7), 2200, 0.005 + Math.random() * 0.018); } }; // chùm nêm nhọn chĩa vào tâm
  TAY.bungTay = async (st, k, a) => {
    const { x, y, trai, tren, rong } = k.c.tay, { T, W, H, VIEC: V } = a, co = `left:${trai}px;top:${tren}px;width:${rong}px`, khung = (ten) => `<img alt="" src="${a.duong(ten)}" style="${co}">`, bang = `<canvas width="${W}" height="${H}"></canvas>`;
    for (const t of BUNG) await st.doiViec(a.nap(t));
    const o = document.createElement('div'); o.className = 'ph-bung'; o.innerHTML = `${bang}<div class="ph-ban">${BUNG.slice(0, 5).map(khung).join('')}</div><div class="ph-trang">${bang}${khung('bung-den')}</div>`; k.may.appendChild(o);
    const [net, netDen] = [...o.querySelectorAll('canvas')].map((c) => c.getContext('2d')), ban = o.querySelector('.ph-ban'), trang = o.querySelector('.ph-trang'), doiKhung = (i) => [...ban.children].forEach((e, j) => e.classList.toggle('hien', j === i));
    k.c.may = [[0, 0.56, 0.52, 1], [2.1, 0.555, 0.45, 1.25]]; V.mauMua(st, k, 'ri'); V.mua(st, k, 'len', 1.4, 1.2); V.rung(st, k, 7, 2.2); if (T) { T.nhac('katabasis', { to: 1, vao: 1 }); T.tieng('gio', { to: 1 }); T.tieng('tim', { to: 0.9, tre: 0.3 }); T.tieng('tim', { to: 1, tre: 1.1 }); }
    let nhip = 0; doiKhung(0);
    k.c.moiKhung = (_, __, dt) => { // bàn tay giơ lên rồi gồng, vẽ lại mười hai lần một giây như phim vẽ tay
      nhip -= dt; if (nhip > 0) return; nhip = 1 / 12; const t = k.t, len = Math.max(0, 1 - t / 0.5) ** 3 * 760, run = 1.5 + 6 * Math.min(1, t / 2) ** 3, lech = () => ((Math.random() - 0.5) * run).toFixed(1);
      ban.style.transform = `translate(${lech()}px, calc(${len.toFixed(0)}px + ${lech()}px))`; doiKhung(t < 1.35 ? 0 : t < 1.45 ? 1 : 2);
      net.clearRect(0, 0, W, H); if (st.chop) netTocDo(net, x, y, 22 + 24 * t, 500 - 80 * t, ['rgba(165, 215, 255, .4)', 'rgba(14, 30, 78, .5)', 'rgba(255, 128, 50, .6)']);
    };
    await st.doi(2);
    if (T) { T.im(5); T.tieng('bung', { to: 1, tren: true }); T.tieng('ngan', { to: 1, tren: true, tre: 0.35 }); T.mua(0, 0.01); }
    k.c.moiKhung = null; net.clearRect(0, 0, W, H); ban.style.transform = ''; st.rung = null; k.yen = true; doiKhung(3); V.mauMua(st, k, st.chop ? 'den' : 'nuoc'); V.muaNgay(st, k, 'dung', 1);
    if (st.chop) { netTocDo(netDen, x, y, 84, 500, ['#07080f', '#07080f', '#6b7184']); for (let i = 0; i < 26; i++) { netDen.fillStyle = '#07080f'; que(netDen, x, y, i / 26 * 6.283 + Math.random() * 0.2, 165 + Math.random() * 60, 70 + Math.random() * 150, 0.016 + Math.random() * 0.01); } trang.classList.add('hien', 'am'); }
    await st.doi(0.085); doiKhung(4); trang.classList.remove('am'); await st.doi(1.115);
    const vong = document.createElement('i'), t0 = k.t; vong.className = 'ph-vong'; vong.style.left = x + 'px'; vong.style.top = y + 'px'; o.appendChild(vong);
    k.c.moiKhung = () => { const p = Math.min(1, (k.t - t0) / 1.2), r = 1900 * Math.pow(p, 1.7); trang.style.webkitMaskImage = trang.style.maskImage = `radial-gradient(circle at ${x}px ${y}px, transparent ${r.toFixed(0)}px, #000 ${(r + 3).toFixed(0)}px)`; vong.style.transform = `translate(-50%, -50%) scale(${(r / 100).toFixed(3)})`; vong.style.opacity = (1 - p * 0.75).toFixed(2); if (p > 0.35) V.mauMua(st, k, 'nuoc'); if (p >= 1) { vong.remove(); trang.remove(); k.c.moiKhung = null; } };
    await st.doi(1.3); if (T) T.tieng('bum', { to: 1, tren: true }); V.rung(st, k, 16, 1.1);
    await st.doi(1); if (T) T.tieng('giot', { to: 1, tren: true }); await st.doi(1.1);
  };

  /* ================= PHIM 2. "ĐỪNG CHỜ CON" ================= */
  // Năm dòng chữ trên thu.webp: y = giữa dòng, x và w = bề ngang có chữ, theo cỡ 900 × 600
  const DONG = [
    { chu: 'Chú ơi, con đi một chút.', y: 100, x: 88, w: 684 }, { chu: 'Chú tự lau nha.', y: 192, x: 88, w: 422 }, { chu: 'Đừng chờ con rồi mới lau.', y: 284, x: 88, w: 718 },
    { chu: 'Để rỉ là đau đó.', y: 376, x: 88, w: 446 }, { chu: 'Liko.', y: 492, x: 480, w: 168 }];
  const DEN_22 = [{ x: 485, y: 440, r: 210, nhip: 3.3, to: 0.42, mau: '255,170,80' }]; // ngọn lửa trong đèn bão
  CUA_FILE[2] = { ten: 'Đừng chờ con', canh: [
    { anh: '2-1', giay: 7, vao: 'mo', may: [[0, 0.57, 0.36, 1.3], [7, 0.5, 0.56, 1.04]], den: [{ x: 555, y: 306, r: 150, nhip: 3.1, to: 0.36 }, { x: 886, y: 208, r: 44, nhip: 0.9, to: 0.34 }, { x: 980, y: 203, r: 44, nhip: 0.9, to: 0.34 }], lop: [{ anh: '2-1-giay', x: 872, y: 390, w: 149, kieu: 'ph-run', goc: '92% 70%' }], mua: 'len', muaTo: 0.5, muaMau: 'nuoc', muaSau: 1.5, moc: [[0, 'tatNhac', 1], [5, 'tieng', 'giay', 0.35]] },
    { anh: '2-2', lua: { x: 485, y: 400 }, may: [[0, 0.33, 0.44, 1.04]], den: DEN_22, lam: 'soiGiay', can: ['giay', 'thu'] },
    { anh: '2-3', ria: [359, 659, 903, 241, 8], den: [{ x: 520, y: 450, r: 210, nhip: 1, to: 0.22 }, { x: 1130, y: 440, r: 230, nhip: 1, to: 0.22 }], giay: 6, vao: 'mo', may: [[0, 0.66, 0.5, 1.02], [7, 0.7, 0.56, 1.12]], loi: [fe('Ta không thấy rõ.', 1), fe('Ngươi đọc cho ta.', 0, { nghi: 500 })] },
    { anh: '2-2', vao: 'mo', kieu: 'ph-mo', may: [[0, 0.36, 0.46, 1.2]], den: DEN_22, lam: 'docGiay' },
    { anh: '2-7', giay: 6.4, vao: 'mo', may: [[0, 0.64, 0.5, 1.06], [1, 0.64, 0.5, 1.06], [6.4, 0.35, 0.62, 1.24]], den: [{ x: 528, y: 600, r: 190, nhip: 3.6, to: 0.3 }], loi: [fe('...Nó dặn ta rồi.', 2.4)] },
    { anh: '2-8', nv: { d: 1.05, tho: 0.004, nhip: 1.6 }, ria: [669, 313, 320, 97], den: [{ x: 728, y: 247, r: 120, nhip: 0.9, to: 0.4 }, { x: 933, y: 258, r: 120, nhip: 0.9, to: 0.4 }], le: [[712, 322, 604, 1, 0], [961, 324, 540, 1, 1.3], [710, 322, 590, 0.75, 2.1], [963, 324, 530, 0.8, 3]], giay: 9, vao: 'mo', may: [[0, 0.52, 0.3, 1.5], [9, 0.5, 0.5, 1.04]], loi: [fe('Nó dặn ta từ đầu.', 3)] },
    { anh: '2-9', giay: 3.4, may: [[0, 0.44, 0.44, 1.06], [1, 0.45, 0.43, 1.1], [1.06, 0.47, 0.42, 1.24], [3.4, 0.47, 0.44, 1.32]], lop: [{ anh: '2-9-lanh', x: 460, y: 0, w: 483, tat: 1 }], moc: [[0, 'im', 0.01], [1, 'tieng', 'nut', 1], [1, 'rung', 26, 0.9], [1.9, 'tieng', 'sap', 0.5]] }
  ] };

  // Vị trí một điểm của tranh trên màn hình phim, theo máy quay lúc này
  const taiMan = (k, x, y) => { const m = /translate\((-?[\d.]+)px, (-?[\d.]+)px\) scale\(([\d.]+)\)/.exec(k.may.style.transform); return m ? [x * +m[3] + +m[1], y * +m[3] + +m[2], +m[3]] : [x, y, 1]; };
  const nhac = (st, chu, nho) => { st.nhacEl.innerHTML = chu + (nho ? `<small>${nho}</small>` : ''); st.nhacEl.classList.toggle('hien', !!chu); };
  // Nút phụ cho người không kéo được, hiện sau một lúc loay hoay
  function nutGiup(st, chu, sau, viec) { const b = document.createElement('button'); b.type = 'button'; b.className = 'ph-giup'; b.textContent = chu; b.hidden = true; st.lop.appendChild(b); b.onclick = (e) => { e.stopPropagation(); b.remove(); viec(); }; st.doi(sau).then(() => { b.hidden = false; }, () => b.remove()); return b; }

  // Rê tờ giấy qua trên ngọn đèn: chỗ nào ấm thì chữ nước chanh ở đó hiện ra
  TAY.soiGiay = async (st, k, a) => {
    const giay = await a.nap('giay'), thu = await a.nap('thu'), T = a.T, B = BAI(), W = 900, H = 600;
    const ban = document.createElement('div'); ban.className = 'ph-tay'; ban.innerHTML = `<canvas class="ph-giay" width="${W}" height="${H}" tabindex="0" role="img" aria-label="Tờ giấy trắng. Dùng phím mũi tên để rê qua ngọn đèn."></canvas>`; st.man.appendChild(ban);
    const cv = ban.firstChild, c = cv.getContext('2d'), lop = () => { const v = document.createElement('canvas'); v.width = W; v.height = H; return v; }, am = lop(), tam = lop(), ca = am.getContext('2d'), ct = tam.getContext('2d');
    const diem = DONG.flatMap((d, i) => Array.from({ length: 9 }, (_, j) => ({ i, x: d.x + d.w * (j + 0.5) / 9, y: d.y, v: 0 }))), xongDong = new Set();
    let rong = 0, x = 0, y = 0, keo = null, xong = false, tuDi = 0, tra; const ket = new Promise((r) => { tra = r; });
    const co = () => { rong = Math.min(st.co.w * 0.88, 600, st.co.h * 0.95); cv.style.width = rong + 'px'; }; co(); x = st.co.w / 2; y = st.co.h - rong / 3 * 0.55;
    const dat = () => { const [lx, ly] = taiMan(k, k.c.lua.x, k.c.lua.y), cao = rong / 1.5; x = a.kep(x, lx - rong * 0.52, lx + rong * 0.52); y = a.kep(y, ly - cao * 0.55, Math.max(ly + cao * 0.62, st.co.h - cao * 0.3)); cv.style.transform = `translate(${(x - rong / 2).toFixed(1)}px, ${(y - cao / 2).toFixed(1)}px)`; };
    const ve = () => {
      c.clearRect(0, 0, W, H); if (giay) c.drawImage(giay, 0, 0, W, H); else { c.fillStyle = '#f7efda'; c.fillRect(0, 0, W, H); }
      ct.globalCompositeOperation = 'source-over'; ct.clearRect(0, 0, W, H); ct.drawImage(am, 0, 0); ct.globalCompositeOperation = 'source-in'; ct.fillStyle = 'rgba(226,150,66,.34)'; ct.fillRect(0, 0, W, H); c.globalCompositeOperation = 'source-atop'; c.drawImage(tam, 0, 0); c.globalCompositeOperation = 'source-over';
      if (thu) { ct.globalCompositeOperation = 'source-over'; ct.clearRect(0, 0, W, H); ct.drawImage(thu, 0, 0, W, H); ct.globalCompositeOperation = 'destination-in'; ct.drawImage(am, 0, 0); c.drawImage(tam, 0, 0); }
    };
    k.c.moiKhung = (_, __, dt) => {
      if (tuDi && !xong) { tuDi += dt; const cao = rong / 1.5, [lx, ly] = taiMan(k, k.c.lua.x, k.c.lua.y), u = tuDi / 7 % 2, p = u < 1 ? u : 2 - u; x = lx + Math.sin(tuDi * 3.4) * rong * 0.36; y = ly + cao * (0.34 - 0.72 * p); }
      dat(); const [lx, ly] = taiMan(k, k.c.lua.x, k.c.lua.y), cao = rong / 1.5, gx = (lx - x + rong / 2) / rong * W, gy = (ly - y + cao / 2) / cao * H, R = 175;
      if (gx > -R && gx < W + R && gy > -R && gy < H + R) {
        const g = ca.createRadialGradient(gx, gy, 0, gx, gy, R), m = Math.min(1, dt * 4.4); g.addColorStop(0, `rgba(0,0,0,${m.toFixed(3)})`); g.addColorStop(0.55, `rgba(0,0,0,${(m * 0.6).toFixed(3)})`); g.addColorStop(1, 'rgba(0,0,0,0)'); ca.fillStyle = g; ca.fillRect(gx - R, gy - R, R * 2, R * 2);
        for (const d of diem) { const q = Math.hypot(d.x - gx, d.y - gy) / R; if (q < 1) d.v += dt * 4.4 * (1 - q * q); }
        DONG.forEach((d, i) => { if (!xongDong.has(i) && diem.filter((p) => p.i === i && p.v > 0.75).length >= 8) { xongDong.add(i); if (T) { T.not(B[xongDong.size - 1], { to: 0.9 }); if (xongDong.size === 1) T.nhac('khoanh-khac', { to: 0.55, vao: 4, tu: 8 }); } } });
      }
      if (xongDong.size === DONG.length && !xong) { xong = true; tra(); }
      if (xong) { ca.fillStyle = `rgba(0,0,0,${Math.min(1, dt * 2).toFixed(3)})`; ca.fillRect(0, 0, W, H); } ve();
    };
    const di = (e) => { const r = st.man.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    cv.addEventListener('pointerdown', (e) => { if (xong) return; e.preventDefault(); tuDi = 0; const [mx, my] = di(e); keo = [mx - x, my - y]; cv.classList.add('cam'); try { cv.setPointerCapture(e.pointerId); } catch (l) { /* chuột giả */ } if (T) T.tieng('giay', { to: 0.4 }); });
    cv.addEventListener('pointermove', (e) => { if (!keo || xong) return; const [mx, my] = di(e); x = mx - keo[0]; y = my - keo[1]; }); for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, () => { keo = null; cv.classList.remove('cam'); });
    cv.addEventListener('keydown', (e) => { const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (d) { e.preventDefault(); x += d[0] * 26; y += d[1] * 26; } });
    nhac(st, 'Giấy trắng trơn. Kéo tờ giấy lên trên ngọn đèn, rê cho ấm đều.', 'Chỉ làm trong game. Ngoài đời hơ giấy dễ cháy, phải có người lớn.'); const giup = nutGiup(st, 'Hơ giúp tôi', 9, () => { tuDi = 0.01; }); cv.focus({ preventScroll: true });
    await ket; giup.remove(); nhac(st, ''); await st.doi(2.4); ban.classList.add('ph-tan'); await st.doi(0.5); k.c.moiKhung = null; ban.remove();
  };

  // Bấm từng dòng để đọc cho Bá tước nghe
  TAY.docGiay = async (st, k, a) => {
    const T = a.T, ban = document.createElement('div'); ban.className = 'ph-tay ph-thu';
    ban.innerHTML = `<div class="ph-to"><img src="${a.duong('giay')}" alt=""><img src="${a.duong('thu')}" alt="">${DONG.map((d, i) => `<button type="button" class="ph-dong" data-i="${i}" disabled style="left:${((d.x - 26) / 9).toFixed(2)}%;top:${((d.y - 44) / 6).toFixed(2)}%;width:${((d.w + 52) / 9).toFixed(2)}%;height:14.6%" aria-label="Đọc: ${a.esc(d.chu)}"></button>`).join('')}</div>`; st.man.appendChild(ban);
    const ds = [...ban.querySelectorAll('.ph-dong')]; await st.doi(0.8); nhac(st, 'Bấm từng dòng để đọc cho ông nghe.');
    for (let i = 0; i < ds.length; i++) {
      ds[i].disabled = false; ds[i].classList.add('moi'); ds[i].focus({ preventScroll: true }); await st.doiViec(new Promise((r) => { ds[i].onclick = (e) => { e.stopPropagation(); r(); }; })); if (!i) nhac(st, '');
      ds[i].disabled = true; ds[i].classList.replace('moi', 'da'); if (T) { T.tieng('giay', { to: 0.25 }); if (i === 2) T.tatNhac(1.4); if (i === 4) T.im(3.2); } await st.doi(i === 2 ? 2 : i === 4 ? 3.2 : 0.9);
    }
    ban.classList.add('ph-tan'); await st.doi(0.5); ban.remove();
  };

  const MAT_48 = [{ x: 706, y: 334, r: 104, nhip: 0.5, to: 0.3 }, { x: 944, y: 334, r: 104, nhip: 0.5, to: 0.3 }], RIA_48 = [612, 413, 431, 127]; // tranh 4-8: hai mắt kính của Bá tước sáng lên rồi dịu xuống theo nhịp thở; bộ ria
  /* ================= PHIM 3. "BẢY NĂM" ================= tranh khắc nâu, không lời, nhạc đứt giữa nốt */
  CUA_FILE[3] = { ten: 'Bảy năm', canh: [
    { anh: '3-1', kieu: 'ph-xua', nv: { d: 1.06, tho: 0.002, nhip: 1 }, giay: 7.6, vao: 'mo', may: [[0, 0.41, 0.7, 1.42], [1.2, 0.41, 0.7, 1.42], [5.6, 0.49, 0.4, 1.03], [7.6, 0.49, 0.4, 1.01]], mua: 'len', muaTo: 0.2, muaMau: 'nau', muaSau: 0.3, moc: [[0, 'loe', '#fff3d6', 1.6, 0.9], [0, 'nhac', 'ky-uc', 0.5, 1.2]] },
    { anh: '3-2', kieu: 'ph-xua', nv: { d: 1.06, tho: 0.003, nhip: 2.4 }, giay: 6.8, vao: 'mo', may: [[0, 0.36, 0.62, 1.4], [0.8, 0.36, 0.62, 1.4], [5, 0.47, 0.41, 1.04], [6.8, 0.48, 0.4, 1.03]], mua: '', moc: [[1.2, 'not', 0, 0, 7, 620, 0.8, 5]] },
    { anh: '3-3', kieu: 'ph-xua', nv: { d: 1.05, tho: 0.003, nhip: 1.4 }, lop: [{ anh: '3-3-lk', d: 1.05, tho: 0.003, nhip: 1.4, lac: [2.5, -7, 0.8] }], giay: 6.8, vao: 'mo', may: [[0, 0.62, 0.32, 1.6], [1, 0.62, 0.32, 1.6], [5.6, 0.545, 0.41, 1.04], [6.8, 0.545, 0.41, 1.03]], moc: [[1.2, 'not', 1, 0, 7, 620, 0.8, 5]] },
    { anh: '3-4', kieu: 'ph-xua', nv: { d: 1.05, tho: 0.0025, nhip: 0.9 }, lop: [{ anh: '3-4-lk', d: 1.05, tho: 0.0025, nhip: 0.9, lac: [6, -3, 0.9] }], den: [{ x: 367, y: 664, r: 120, nhip: 1.7, to: 0.34, mau: '255,226,160' }], giay: 7.4, vao: 'mo', may: [[0, 0.6, 0.62, 1.6], [1.4, 0.6, 0.62, 1.6], [6, 0.555, 0.43, 1.04], [7.4, 0.555, 0.43, 1.03]], moc: [[1.2, 'not', 0, 0, 7, 680, 0.8, 5]] },
    { anh: '3-5', kieu: 'ph-xua', nv: { d: 1.05, tho: 0.0025, nhip: 1.3 }, giay: 4.4, vao: 'mo', may: [[0, 0.575, 0.47, 1.5], [0.9, 0.575, 0.47, 1.5], [3.8, 0.49, 0.41, 1.04], [4.4, 0.49, 0.41, 1.03]], moc: [[1.2, 'not', 0, 0, 5, 560, 0.8, 5]] },
    // Cận: ba lần đo, em lớn lên ba nấc (cùng một hình, phóng to dần quanh gót chân), mỗi nấc một vạch khắc lên ống chân
    { anh: '3-5c', kieu: 'ph-xua', lop: [[0.58, 0, 2.2], [0.78, 2.2, 3.9], [1, 3.9]].map(([co, tu, tat]) => ({ anh: '3-5c-lk', d: 1, x: 781 * (1 - co), y: 781 * (1 - co), w: 1600 * co, tu, tat })), html: `<svg class="ph-khac" viewBox="0 0 1600 900" aria-hidden="true">${[[465, 1.05], [357, 2.75], [254, 4.45]].map(([y, tre], i) => `<path pathLength="1" style="--tre:${tre}s" stroke-width="5" d="M${934 + i * 3} ${y + 3}q22 -7 40 -2t30 -3"/><path pathLength="1" style="--tre:${tre}s" stroke="#fff1d8" stroke-width="2.4" d="M${935 + i * 3} ${y + 7}q22 -7 40 -2t30 -3"/>`).join('')}</svg>`, giay: 6.4, may: [[0, 0.535, 0.62, 1.3], [1.8, 0.535, 0.6, 1.26], [6.4, 0.53, 0.5, 1.05]], moc: [[1, 'tieng', 'khac', 0.7], [2.7, 'tieng', 'khac', 0.7], [4.4, 'tieng', 'khac', 0.7], [1.5, 'not', 1, 0, 2, 420, 0.8, 5], [3.2, 'not', 1, 2, 4, 420, 0.8, 5], [4.9, 'not', 1, 4, 6, 420, 0.8, 5]] },
    { anh: '3-6', kieu: 'ph-xua', nv: { d: 1.04, tho: 0, di: [-46, 96, 0, 6, 7, 0.3] }, giay: 6, may: [[0, 0.45, 0.56, 1.4], [0.5, 0.45, 0.55, 1.34], [6, 0.48, 0.53, 1.01]], mua: 'len', muaTo: 0.5, muaMau: 'nau', muaSau: 0.4, moc: [[0, 'loe', '#fff', 1.2, 1], [0, 'tieng', 'bum', 1], [0, 'rung', 22, 1.4], [0.1, 'tieng', 'gio', 1], [1.6, 'tieng', 'nut', 0.9], [3, 'tieng', 'sap', 0.7], [3, 'rung', 12, 0.8], [0.2, 'da', 0.27, 0.1, 0.36, 9, 2.6], [2.9, 'da', 0.55, 0.06, 0.7, 14, 2.6, 1.25]] },
    { anh: '3-7', kieu: 'ph-xua', lop: [{ anh: '3-7-to', d: 1.03, x: 78, y: 58, lao: [-78, -58, 1.7, 2.5, 2] }, { anh: '3-7-nv', d: 1.03, tho: 0.003, nhip: 3.4, di: [0, -520, 2.6, 7.6, 9, 0.5] }, { anh: '3-7-tay', d: 1.03, lao: [80, 0, 0, 1.6, 4] }], giay: 7.4, vao: 'mo', may: [[0, 0.42, 0.4, 1.12], [1.6, 0.5, 0.42, 1.14], [6.6, 0.66, 0.5, 1.34], [7.4, 0.66, 0.5, 1.35]], moc: [[1.1, 'not', 0, 0, 5, 760, 0.95, 5], [4.55, 'im', 2.6], [4.55, 'mua', '', 0, 0.05]] },
    { anh: '4-8', nv: { d: 1.08, tho: 0.004, nhip: 1.1 }, ria: RIA_48, den: MAT_48, giay: 7, vao: 'den', may: [[0, 0.5, 0.42, 1.04], [8, 0.5, 0.4, 1.12]], mua: 'len', muaTo: 0.4, muaMau: 'nuoc', muaSau: 1.5, loi: [fe('Má nó bụ bẫm.', 1.2), fe('Áo nó số bảy.', 0, { nghi: 500 })] },
    { anh: '4-1', nv: { d: 1.06, tho: 0.003 }, giay: 6.4, may: [[0, 0.725, 0.68, 2.1], [6.4, 0.71, 0.66, 1.75]], loi: [fe('...Nó đang đứng kia.', 1.5)] }
  ] };

  // Bảy vạch khắc trên ống chân, một vạch một tuổi. Chữ số do một đứa bé khắc theo, nên nguệch ngoạc
  const SO = ['M0-14L6-22V12', 'M-9-14Q-6-24 3-22Q13-18 6-6L-10 12H12', 'M-9-20Q8-26 9-14Q9-6-1-5Q12-4 10 5Q6 15-10 10', 'M5 13L7-22L-11 2L13 0', 'M10-22H-7L-9-6Q8-11 10 2Q9 14-10 10', 'M8-22Q-10-12-9 3Q-7 14 3 12Q12 8 8-1Q1-7-8 2', 'M-10-20L11-22Q0-4-3 13'];
  // v = { x, w, y0, y1 }: mép trái, bề ngang, vạch thấp nhất, vạch cao nhất. Trả độ cao từng vạch và bức SVG đặt lên tranh
  const caoVach = (v) => Array.from({ length: 7 }, (_, i) => v.y0 + (v.y1 - v.y0) * Math.pow(i / 6, 0.92));
  const vachSVG = (v) => `<svg class="ph-vach" viewBox="0 0 1600 900" aria-hidden="true">${caoVach(v).map((y, i) => `<g data-i="${i}"><path d="M${v.x} ${y + 3}l${v.w * 0.3} -5 ${v.w * 0.36} 4 ${v.w * 0.34} -5"/><path d="${SO[i]}" transform="translate(${v.x + v.w + (v.so || 46)} ${y}) scale(${v.to || 1.25})"/></g>`).join('')}</svg>`;

  /* ================= PHIM 4. "KHUỶU TAY TRÁI" ================= */
  CUA_FILE[4] = { ten: 'Khuỷu tay trái', canh: [
    { anh: '4-1', bien: [592, 736], nv: { d: 1.08, tho: 0.003 }, giay: 9, may: [[0, 0.71, 0.62, 1.5], [3.4, 0.45, 0.5, 1.04], [9, 0.4, 0.5, 1]], mua: 'len', muaTo: 0.5, muaMau: 'nuoc', muaSau: 1.5, moc: [[0, 'tatNhac', 1]] },
    { anh: '4-2', bien: [450, 890], nv: { d: 1.12, tho: 0.004, nhip: 1.1 }, ria: [600, 429, 362, 106], giay: 4, may: [[0, 0.5, 0.42, 1.02], [12, 0.5, 0.36, 1.16]], den: [{ x: 684, y: 354, r: 74, nhip: 0.9, to: 0.34 }, { x: 906, y: 350, r: 74, nhip: 0.9, to: 0.34 }], loi: [fe('Con không nhớ ta.', 1.3), fe('Không sao.', 0, { nghi: 700 }), fe('Về đi, trời lạnh.', 0, { nghi: 500 })] },
    { anh: '4-3', bien: [356, 680], nv: { d: 1.16, tho: 0.005, nhip: 2 }, giay: 6.4, may: [[0, 0.5, 0.5, 1.12], [6.4, 0.5, 0.46, 1]], loi: [lk('Con xin lỗi chú.', 1.4)] },
    { anh: '4-4', giay: 3.4, may: [[0, 0.5, 0.5, 1.04], [3.4, 0.5, 0.5, 1.1]], moc: [[1.1, 'tieng', 'ket', 1], [1.15, 'vay', 0.47, 0.37, 12]] },
    { anh: '4-5', bien: [450, 780], nv: { d: 1.14, tho: 0.005, nhip: 2 }, mat: [755, 309, 230, 104, [1.5, 1.78, 3.7]], giay: 4.2, may: [[0, 0.52, 0.42, 1.04], [4.2, 0.52, 0.4, 1.12]], moc: [[0, 'im', 2.6]] },
    { anh: '4-6', giay: 4.8, vao: 'mo', may: [[0, 0.5, 0.5, 1.02], [4.8, 0.5, 0.5, 1.1]], moc: [[1.1, 'tieng', 'xi', 0.9]] },
    { anh: '4-7', giay: 4.6, vao: 'mo', may: [[0, 0.5, 0.5, 1.14], [4.6, 0.5, 0.5, 1.04]], moc: [[1.4, 'tieng', 'giay', 0.22]] },
    { anh: '4-8', bien: [434, 890], nv: { d: 1.08, tho: 0.004, nhip: 1.1 }, ria: RIA_48, den: MAT_48, giay: 4, may: [[0, 0.5, 0.42, 1.02], [6, 0.5, 0.4, 1.14]], loi: [fe('Sao con biết phải lau chỗ đó trước?', 1.2)] },
    { anh: '4-9', bien: [356, 790], nv: { d: 1.12, tho: 0.005, nhip: 2.2 }, mat: [672, 327, 207, 88, [0.9, 4.1]], mieng: [753, 465, 60, 36], giay: 5.4, may: [[0, 0.47, 0.62, 1.12], [2.4, 0.48, 0.5, 1.04], [6, 0.5, 0.44, 1.08]], loi: [lk('Con không biết.', 1.8)] },
    { anh: '4-10', bien: [500, 890], nv: { d: 1.14, tho: 0.008, nhip: 2.6 }, mat: [740, 326, 301, 127, [[1.3, 0.24], [5.1, 0.5]]], giay: 6.6, vao: 'mo', may: [[0, 0.5, 0.45, 1], [7, 0.5, 0.42, 1.14]], moc: [[0, 'im', 2]], loi: [lk('Tay con biết.', 2.4)] },
    { anh: '4-11', vao: 'mo', may: [[0, 0.62, 0.5, 1], [3, 0.65, 0.5, 1.08]], lam: 'lauTay', can: ['4-11-ri', 'tay'], ri: '4-11-ri',
      // vai trái, khuỷu tay, bàn tay và ống chân trái (ông ngồi đối mặt với mình nên bên trái của ông nằm bên phải tranh)
      vung: { d: 'M900 300L1000 296L1070 340L1130 326Q1190 340 1194 400L1192 470L1170 560L1180 620L1202 770L1090 780L1060 640L1010 600L930 640L890 610L900 560L1010 450L980 470L930 440L890 390Z' } },
    { anh: '4-12', vao: 'mo', may: [[0, 0.5, 0.5, 1], [3, 0.5, 0.52, 1.06]], lam: 'lauChan', can: ['4-12-ri', 'tay'], ri: '4-12-ri', vung: { d: 'M575 30L815 150L880 40L925 260L940 460L1000 660L1040 800L920 750L700 885L655 850L660 700L600 460L585 250Z' }, vach: { x: 702, w: 150, y0: 722, y1: 218, so: 38, to: 1.1 } }, // ống chân trái, chỗ có bảy vạch
    { anh: '4-13', nv: { d: 1.08, tho: 0.005, nhip: 2 }, mat: [769, 255, 153, 63, [1.5, 4.4]], html: vachSVG({ x: 1052, w: 96, y0: 790, y1: 196, so: 30, to: 0.9 }), giay: 7, vao: 'mo', may: [[0, 0.52, 0.62, 1.12], [7, 0.52, 0.42, 1.12]], moc: [[0, 'nhac', 'doi-tay-1', 0.3, 1]], loi: [fe('Con lớn rồi.', 2.4)] },
    { anh: '4-14', giay: 4.8, may: [[0, 0.46, 0.6, 1.22], [4.8, 0.5, 0.6, 1.06]], moc: [[0, 'im', 0.9], [1.3, 'tieng', 'khac', 0.8], [1.5, 'bui', 0.41, 0.71, 10, '#ffd98a']] },
    { anh: '4-15', nv: { d: 1.08, tho: 0.004, nhip: 1.1 }, giay: 17, vao: 'mo', may: [[0, 0.5, 0.5, 1.34], [4, 0.5, 0.5, 1.26], [17, 0.5, 0.5, 1]], mua: 'len', muaTo: 0.34, muaSau: 3, den: [{ x: 800, y: 520, r: 420, nhip: 0.8, to: 0.26, mau: '255,200,120' }],
      moc: [[0, 'nhac', 'doi-tay-2', 0.95, 0.5], [2.6, 'bui', 0.5, 0.55, 16, '#ffd98a'], [6, 'bui', 0.5, 0.6, 14, '#ffd98a'], [10, 'bui', 0.5, 0.6, 12, '#ffd98a']] }
  ] };

  // Miếng giẻ trong tay Liko
  const GIE = (a) => `<img src="${a.duong('tay')}" alt="">`;
  // Nhạc chạy theo tay: tay đi thì nhạc nền lên và từng nốt hộp nhạc rơi ra, ngừng tay thì nhạc lặng theo
  function nhacTheoTay(st, k, a, not) {
    let nghi = 9, quang = 0, cho = 0, chay = false; const T = a.T;
    k.c.moiKhung = (_, __, dt) => { nghi += dt; cho -= dt; const d = nghi < 0.55; if (d !== chay && T) { chay = d; if (d) T.nhac('doi-tay-1', { to: 0.42, vao: 0.6 }); else T.nghi(1.3); } };
    return { khiDi: (d) => { nghi = 0; quang += d; if (not && quang > 300 && cho <= 0) { quang = 0; cho = 0.42; not(); } }, dung: () => { k.c.moiKhung = null; } };
  }
  async function phuRi(st, k, a, them) { // phủ lớp rỉ lên tranh sạch rồi trả đồ nghề lau
    const khung = document.createElement('div'); khung.className = 'ph-tay ph-lau'; k.may.appendChild(khung); if (k.c.duoiRi) khung.insertAdjacentHTML('beforeend', k.c.duoiRi);
    const ri = await a.nap(k.c.ri); return { khung, L: LauRi.tao({ khung, W: a.W, H: a.H, vung: k.c.vung, anh: ri, hat: 5, den: true, to: 92, nguong: 0.86, gie: GIE(a), ...them }) };
  }
  TAY.lauTay = async (st, k, a) => {
    const B = BAI(); let so = 0; const N = nhacTheoTay(st, k, a, () => { a.T && a.T.not(dich(B[so++ % 7], 2), { to: 0.8 }); });
    const { L } = await phuRi(st, k, a, { khiDi: N.khiDi }); nhac(st, 'Cầm giẻ lau cho ông. Cứ từ từ.'); const giup = nutGiup(st, 'Lau giúp tôi', 14, () => L.tuLau());
    await L.xong; giup.remove(); nhac(st, ''); await st.doi(1.6); N.dung();
  };
  TAY.lauChan = async (st, k, a) => {
    const v = k.c.vach, B = BAI(), cao = caoVach(v);
    k.c.duoiRi = vachSVG(v);
    const N = nhacTheoTay(st, k, a), { khung, L } = await phuRi(st, k, a, { khiDi: N.khiDi, to: 104 }), con = new Set(cao.map((_, i) => i)), ngan = []; let den = 0;
    const cu = k.c.moiKhung; k.c.moiKhung = (s, q, dt) => { cu(s, q, dt); den -= dt; for (const i of con) if (L.daSach(v.x + v.w * 0.5, cao[i], 62)) { con.delete(i); ngan.push(i); } if (ngan.length && den <= 0) { khung.querySelector(`[data-i="${ngan.shift()}"]`).classList.add('hien'); const n = 7 - con.size - ngan.length - 1; den = 1.05; if (a.T) { a.T.not(dich(B[n * 2], 2), { to: 1 }); setTimeout(() => a.T.not(dich(B[n * 2 + 1], 2), { to: 1 }), 480 / Phim.nhanh); } } };
    const giup = nutGiup(st, 'Lau giúp tôi', 14, () => L.tuLau()); await L.xong; giup.remove(); while (con.size || ngan.length) await st.doi(0.2); await st.doi(3.2); N.dung();
  };

  /* ================= PHIM 5. "MƯA ĐỔI CHIỀU" ================= */
  CUA_FILE[5] = { ten: 'Mưa đổi chiều', canh: [
    { anh: '5-1', bien: [706, 890], giay: 6, vao: 'mo', may: [[0, 0.515, 0.5, 1.02], [6, 0.505, 0.4, 1.24]], mua: 'len', muaTo: 0.8, muaMau: 'nuoc', muaSau: 0.8, moc: [[0, 'tatNhac', 1], [0.8, 'tieng', 'nut', 0.8], [0.8, 'rung', 12, 0.5], [2.3, 'tieng', 'nut', 0.9], [2.3, 'rung', 14, 0.5], [3.4, 'tieng', 'nut', 1], [3.4, 'rung', 18, 0.6], [4.2, 'tieng', 'nut', 1], [4.2, 'rung', 20, 0.9], [0.8, 'da', 0.435, 0.4, 0.03, 5, 0.5, 0.7, 'dem'], [2.3, 'da', 0.665, 0.5, 0.04, 7, 0.6, 0.8, 'dem'], [3.4, 'da', 0.53, 0.14, 0.18, 9, 0.8, 1, 'dem'], [4.2, 'da', 0.45, 0.3, 0.12, 16, 1.6, 1.3, 'dem']] },
    { anh: '2-9', kieu: 'ph-dai', html: '<svg class="ph-dai-mg" viewBox="0 0 1600 900" aria-hidden="true"><path d="M604 340L772 322L779 384L611 403Z" fill="#dfe6ec" stroke="#2b3340" stroke-width="5" stroke-linejoin="round"/><path d="M620 354L762 339" stroke="#fff" stroke-width="6" stroke-linecap="round"/></svg>', giay: 5, may: [[0, 0.46, 0.4, 1.2], [5, 0.48, 0.4, 1.32]], moc: [[0.5, 'tieng', 'lach', 0.8], [2.6, 'tieng', 'nut', 0.8], [2.6, 'rung', 10, 0.5]], loi: [ke('Dải magie ngắn quá. Không đủ.', 1.2)] },
    { anh: '5-2', giay: 6, vao: 'mo', may: [[0, 0.5, 0.42, 1.02], [6, 0.514, 0.58, 1.55]], mua: 'len', muaTo: 0.4, moc: [[0.6, 'nhac', 'hy-vong', 0.4, 3]], loi: [lk('Chữ này...', 1.6), lk('Xấu y chang chữ con.', 0, { nghi: 500 })] },
    { anh: '5-3', nv: { d: 1.08, tho: 0.003, nhip: 1.7 }, mat: [731, 518, 140, 57, [0.7, 4.3]], noi: [798, 609, 35, 18, 'lk'], den: [{ x: 733, y: 201, r: 80, nhip: 1.3, to: 0.35 }, { x: 887, y: 201, r: 80, nhip: 1.3, to: 0.35 }], giay: 5.6, vao: 'mo', may: [[0, 0.5, 0.46, 1.03], [1.2, 0.5, 0.48, 1.06], [5.6, 0.505, 0.62, 1.5]], loi: [lk('Gắn vô đó là nó mòn mất đó chú.', 1.2)] },
    { anh: '5-4', nv: { d: 1.07, tho: 0.004, nhip: 1.6 }, ria: [629, 396, 394, 115], den: [{ x: 703, y: 328, r: 112, nhip: 0.6, to: 0.45 }, { x: 953, y: 328, r: 112, nhip: 0.6, to: 0.45 }], giay: 8, vao: 'mo', may: [[0, 0.5, 0.45, 1.02], [8, 0.515, 0.4, 1.18]], loi: [fe('Bá tước thì ta làm đủ rồi.', 1.4), fe('Ta làm chú của con thôi.', 0, { nghi: 700 })] },
    { anh: '2-9', can: ['huan'], may: [[0, 0.5, 0.5, 1.03]], cho: { x: 800, y: 360, r: 175 }, lam: 'ganHuan' },
    { anh: '5-6', bien: [668, 890], giay: 15, may: [[0, 0.497, 0.7, 2.1], [3.6, 0.497, 0.69, 1.9], [13.5, 0.5, 0.5, 1], [15, 0.5, 0.5, 1]], mua: 'len', muaTo: 0.9, muaMau: 'nuoc', muaSau: 0.05, moc: [[0, 'mua', 'dung', 0.9, 1.2], [4.2, 'mua', 'xuong', 0.9, 2.4], [2.4, 'nhac', 'hy-vong', 0.85, 1.6, 95.6]] },
    { anh: '5-7', nv: { d: 1.06, tho: 0.005, nhip: 1.2 }, noi: [770, 356, 204, 196, 'lk'], giay: 10, vao: 'mo', may: [[0, 0.52, 0.5, 1.02], [10, 0.54, 0.4, 1.2]], mua: 'xuong', muaTo: 0.6, loi: [lk('Vậy là con về kịp nha chú!', 2)] }
  ] };
  // Kéo huân chương (trẻ con tự cắt bằng tấm magie, chữ khắc cũng méo) lên chỗ trống giữa bản lề
  TAY.ganHuan = async (st, k, a) => {
    const c = k.c.cho, T = a.T, o = document.createElement('div'); o.className = 'ph-tay'; k.may.appendChild(o);
    o.innerHTML = `<i class="ph-dich" style="left:${c.x - c.r}px;top:${c.y - c.r}px;width:${c.r * 2}px;height:${c.r * 2}px"></i><button type="button" class="ph-cam" aria-label="Huân chương magie. Bấm để gắn lên bản lề."><img class="ph-huan" src="${a.duong('huan')}" alt="" draggable="false"></button>`;
    const nut = o.querySelector('.ph-cam'); let x = c.x, y = 742, keo = null, het = false, tra, rung = 0; const xong = new Promise((r) => { tra = r; }), dat = () => { nut.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`; }; dat();
    const viTri = (e) => { const r = k.may.getBoundingClientRect(), s = r.width / a.W; return [(e.clientX - r.left) / s, (e.clientY - r.top) / s]; };
    const gan = () => { if (het) return; het = true; x = c.x; y = c.y; nut.classList.add('ve', 'gan'); dat(); setTimeout(tra, 260); };
    nut.addEventListener('pointerdown', (e) => { if (het) return; e.preventDefault(); const [mx, my] = viTri(e); keo = { dx: mx - x, dy: my - y, x: e.clientX, y: e.clientY, di: false }; nut.classList.remove('ve'); nut.classList.add('cam'); try { nut.setPointerCapture(e.pointerId); } catch (l) { /* chuột giả */ } });
    nut.addEventListener('pointermove', (e) => { if (!keo || het) return; if (Math.hypot(e.clientX - keo.x, e.clientY - keo.y) > 8) keo.di = true; const [mx, my] = viTri(e); x = mx - keo.dx; y = my - keo.dy; dat(); if (Math.hypot(x - c.x, y - c.y) < c.r * 0.5) gan(); });
    for (const n of ['pointerup', 'pointercancel']) nut.addEventListener(n, () => { if (!keo || het) return; const di = keo.di; keo = null; nut.classList.remove('cam'); if (di && Math.hypot(x - c.x, y - c.y) < c.r * 1.25) gan(); else { x = c.x; y = 742; nut.classList.add('ve'); dat(); } });
    nut.addEventListener('click', (e) => { e.stopPropagation(); if (e.detail === 0) gan(); }); const giup = nutGiup(st, 'Gắn giúp tôi', 10, gan);
    k.c.moiKhung = (_, __, dt) => { rung -= dt; if (rung <= 0 && !het) { rung = 1.5 + Math.random(); a.VIEC.rung(st, k, 9, 0.5); if (T) T.tieng('nut', { to: 0.5 }); } }; // cổng vẫn đang nứt cho tới khi gắn xong
    nhac(st, 'Kéo huân chương lên chỗ trống giữa bản lề.'); await xong; giup.remove(); k.c.moiKhung = null; nhac(st, ''); if (T) { T.tatNhac(0); T.mua(0, 0.05); T.tieng('trong', { to: 1 }); } a.VIEC.rung(st, k, 14, 0.5); a.VIEC.loe(st, k, '#fff4d8', 0.9, 0.5); a.VIEC.song(st, k, c.x / a.W, c.y / a.H, 0.8, 1, '#ffe7b0'); o.querySelector('.ph-dich').remove(); await st.doi(2.6);
  };

  /* ================= HÌNH CUỐI CHƯƠNG ================= hai cái ly, và một chiếc lá rơi nửa chừng thì dừng lại */
  CUA_FILE.ket = { ten: 'Hết chương 1', canh: [
    { anh: '6-1', den: [{ x: 1262, y: 455, r: 190, nhip: 0.35, to: 0.22 }], giay: 8.6, vao: 'mo', may: [[0, 0.42, 0.52, 1.1], [8.6, 0.42, 0.5, 1.01]], mua: '', moc: [[0, 'tatNhac', 1.5], [4.05, 'tieng', 'ngan', 0.7], [5.4, 'lop', 'ph-hien']], la: { x: 420, y0: 120, y1: 330 },
      html: '<svg class="ph-la" viewBox="0 0 60 40" aria-hidden="true"><path d="M4 30Q14 4 54 8Q48 34 12 32Z" fill="#d98a3a" stroke="#4a2410" stroke-width="2.4" stroke-linejoin="round"/><path d="M4 30Q26 24 48 12M20 25l4-9M30 21l5-8" fill="none" stroke="#4a2410" stroke-width="1.6" stroke-linecap="round"/></svg><p class="ph-het">Hết chương 1</p>',
      moiKhung(st, k) { // rơi lững lờ bốn giây rồi đứng yên hẳn giữa trời
        const l = k.c.la, p = Math.min(1, k.t / 4), e = k.may.querySelector('.ph-la'); if (!e) return; const y = l.y0 + (l.y1 - l.y0) * p, x = l.x + Math.sin(p * 9) * 46 * (1 - p * 0.3); e.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) rotate(${(Math.sin(p * 9 + 1) * 34).toFixed(1)}deg)`; } }
  ] };
})();
