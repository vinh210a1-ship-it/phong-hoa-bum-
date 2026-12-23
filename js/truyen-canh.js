/* PHÒNG HÓA BÙM! — BA CẢNH LỚN CỦA CỐT TRUYỆN PHẦN 2 (nạp ngay trước truyen.js)
   window.TruyenCanh = { muaRi(o), hoGiay(loi), cong: { mo(), dong(), nhin() } }
     muaRi  : màn Mưa rỉ, đi qua ba phòng. Trả Promise: true = cứu xong, false = người chơi bấm "Để sau".
     hoGiay : rê ánh đèn lên mảnh giấy cho chữ nước chanh hiện ra. Trả Promise khi đọc được hết.
     mua, bongSVG : mưa ngược và miếng bông, truyen.js dùng lại.
     cong   : tranh nền 2D của Cổng Triều, truyen.js mở khi gặp Bá tước.
   CHỖ NỐI 3D: khi có Cổng Triều 3D thì gán window.TruyenCanh.cong = { mo, dong, nhin } khác là xong, truyen.js không phải sửa.
   Mưa rỉ không đếm giờ, không thua: thử nhầm thì mưa lan thêm một món, lau lại là được.
   Lớp CSS: mr- (Mưa rỉ), hg- (hơ giấy), cg- (Cổng Triều), nằm ở truyen-canh.css. */
window.TruyenCanh = (() => {
  const giam = matchMedia('(prefers-reduced-motion: reduce)');
  const am = (k, ...a) => { try { if (typeof AmThanh !== 'undefined' && AmThanh[k]) AmThanh[k](...a); } catch (e) { /* không có tiếng */ } };
  const cho = (ms) => new Promise((r) => setTimeout(r, ms));
  function rng(h) { return () => { h = (h + 0x6D2B79F5) | 0; let t = Math.imul(h ^ (h >>> 15), 1 | h); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  const f1 = (x) => x.toFixed(1);
  const muaNguoc = (so, hat) => { const r = rng(hat); return Array.from({ length: so }, () => `<i style="left:${f1(r() * 100)}%;--c:${f1(12 + r() * 20)}px;--t:${f1(1.1 + r() * 1.3)}s;animation-delay:-${f1(r() * 3)}s;opacity:${f1(0.3 + r() * 0.6)}"></i>`).join(''); };

  /* ================= 1. MƯA RỈ ================= */
  const MUC = '#1c110a', V = `stroke="${MUC}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"`;
  const SAT = `fill="url(#mrSat)" ${V}`, DONG = `fill="url(#mrDong)" ${V}`, VANG = `fill="url(#mrVang)" ${V}`;
  // Mỗi món: hinh = nét vẽ, d = bóng của phần bằng sắt (rỉ chỉ mọc trong đó), o = khung chạm [x, y, rộng, cao], tt: 'ri' đã đỏ · 'sach' còn sáng · null không phải sắt
  const CANH = [
    { ten: 'Phòng lab', mau: ['#5a3a1c', '#24150a'], vao: 'Kệ dụng cụ! Cái nào bằng sắt thì cứu trước!', xong: 'Phòng lab khô ráo rồi!',
      nen: `<rect x="-900" y="352" width="2400" height="900" fill="#3a2212"/><rect x="-900" y="346" width="2400" height="12" fill="#7a4e28" stroke="${MUC}" stroke-width="2"/><path d="M-900 349H1500" stroke="#c9955a" opacity=".5"/>
<rect x="300" y="168" width="280" height="12" rx="2" fill="#7a4e28" stroke="${MUC}" stroke-width="2"/><path d="M330 180v14M550 180v14" stroke="${MUC}" stroke-width="6"/>
<g opacity=".55"><rect x="36" y="36" width="150" height="112" rx="4" fill="#1d3a34" stroke="#8a5a2e" stroke-width="7"/><path d="M54 66h70M54 86h100M54 106h52" stroke="#bfe0cf" stroke-width="3" stroke-linecap="round"/><circle cx="150" cy="118" r="11" fill="none" stroke="#bfe0cf" stroke-width="3"/></g>`,
      mon: [
        { ten: 'Giá đỡ bằng sắt', tt: 'ri', o: [36, 176, 132, 174], d: 'M44 334H160V348H44ZM92 184H104V334H92ZM98 214H150V224H98ZM146 208a16 16 0 1 1 0 22Z',
          hinh: `<path d="M44 334H160V348H44Z" ${SAT}/><path d="M92 184H104V334H92Z" ${SAT}/><path d="M98 214H146V224H98Z" ${SAT}/><path d="M146 206a15 15 0 1 1 0 26l5-7a7 7 0 1 0 0-12Z" ${SAT}/><circle cx="98" cy="219" r="9" ${SAT}/>` },
        { ten: 'Cốc thủy tinh', tt: null, sai: 'Thủy tinh mà rỉ được thì tôi đi bán kính luôn.', o: [196, 248, 92, 102],
          hinh: `<path d="M204 254H280L276 262V338Q276 347 267 347H217Q208 347 208 338V262Z" fill="rgba(190,230,236,.3)" stroke="#d8f0f2" stroke-width="2.6"/><path d="M209 304H275V338Q275 346 267 346H217Q209 346 209 338Z" fill="#4fb0a0" opacity=".75"/><path d="M217 268V332" stroke="#fff" stroke-width="4" opacity=".55" stroke-linecap="round"/><path d="M262 276h13M266 290h9" stroke="#d8f0f2" stroke-width="2"/>` },
        { ten: 'Khay đinh sắt', tt: 'sach', o: [312, 280, 118, 70], d: 'M334 328L372 286l5 5-34 43ZM352 332L398 290l5 6-42 42ZM372 336L412 308l4 6-34 26ZM318 328H424L416 347H326Z',
          hinh: `<path d="M366 280l12 10-3 4-3-2-32 40-5-4 32-40-4-3Z" ${SAT}/><path d="M394 284l13 10-3 4-4-2-40 38-5-5 40-37-4-4Z" ${SAT}/><path d="M416 300l7 13-4 2-3-3-34 22-3-5 34-22-2-4Z" ${SAT}/><path d="M316 326H428L420 347H324Z" ${SAT}/>` },
        { ten: 'Cuộn dây đồng', tt: null, sai: 'Đồng thì xỉn màu chứ không rỉ đỏ như sắt đâu.', o: [326, 96, 96, 74],
          hinh: `<ellipse cx="374" cy="136" rx="40" ry="30" ${DONG}/><ellipse cx="374" cy="136" rx="33" ry="24" fill="none" stroke="#6e3414" stroke-width="2"/><ellipse cx="374" cy="136" rx="26" ry="18" fill="none" stroke="#ffd0a0" stroke-width="2"/><ellipse cx="374" cy="136" rx="17" ry="11" fill="#2a170b" ${V}/><path d="M410 146q18 8 8 20" fill="none" stroke="#c8753a" stroke-width="5" stroke-linecap="round"/>` },
        { ten: 'Kẹp gắp bằng sắt', tt: 'ri', o: [456, 186, 100, 160], d: 'M500 192L512 192L534 330L522 334L506 240L490 334L478 330Z',
          hinh: `<path d="M506 178v18" stroke="${MUC}" stroke-width="4"/><path d="M500 194Q506 186 512 194L534 330L523 334L506 244L489 334L478 330Z" ${SAT}/><circle cx="506" cy="216" r="6" ${SAT}/>` }
      ] },
    { ten: 'Xưởng', mau: ['#2c4634', '#120f1e'], vao: 'Tới Xưởng! Mất kiềng là hết nấu nướng!', xong: 'Xưởng cũng xong! Còn phòng thầy!',
      nen: `<rect x="-900" y="364" width="2400" height="900" fill="#1c1426"/><rect x="-900" y="358" width="2400" height="10" fill="#54406a" stroke="${MUC}" stroke-width="2"/>
<path d="M330 70H584" stroke="${MUC}" stroke-width="12" stroke-linecap="round"/><path d="M330 68H584" stroke="#8a6a3a" stroke-width="7" stroke-linecap="round"/>
<g opacity=".5"><path d="M44 58h120v12H44ZM44 128h120v12H44Z" fill="#54406a" stroke="${MUC}" stroke-width="2"/><path d="M58 58V34h16v24M86 58V26h12v32M112 58V40q12-14 24 0v18" fill="#6fae8a" stroke="${MUC}" stroke-width="2"/><path d="M60 128V96h22v32M98 128l6-34h10l6 34M136 128v-24h18v24" fill="#a87ac0" stroke="${MUC}" stroke-width="2"/></g>
<path d="M188 344q14-34 26 0 10-46 26 0 12-28 20 0Z" fill="#e8792a" opacity=".5"/>`,
      mon: [
        { ten: 'Kiềng sắt', tt: 'ri', o: [120, 286, 208, 78], d: 'M128 292H320V306H128ZM140 306H156L144 360H128ZM292 306H308L320 360H304ZM216 306H232V356H216Z',
          hinh: `<path d="M216 304H232V356H216Z" ${SAT}/><path d="M140 304H157L145 361H127Z" ${SAT}/><path d="M291 304H308L321 361H303Z" ${SAT}/><path d="M126 290H322V306H126Z" ${SAT}/>` },
        { ten: 'Nồi đồng', tt: null, sai: 'Nồi này bằng đồng. Đồng xỉn màu thôi, không rỉ đỏ.', o: [130, 160, 190, 128],
          hinh: `<path d="M134 186Q128 288 224 288Q320 288 314 186Z" ${DONG}/><path d="M124 172H324V190H124Z" ${DONG}/><path d="M124 200q-16 14 0 34M324 200q16 14 0 34" fill="none" stroke="${MUC}" stroke-width="9" stroke-linecap="round"/><path d="M124 200q-16 14 0 34M324 200q16 14 0 34" fill="none" stroke="#c8753a" stroke-width="5" stroke-linecap="round"/><path d="M152 204Q150 252 182 272" stroke="#ffd6ac" stroke-width="6" fill="none" opacity=".7" stroke-linecap="round"/><path d="M150 172q18-20 36 0q14-16 30 0q16-22 34 0q14-12 28 0" fill="#7ad08a" ${V}/>` },
        { ten: 'Muôi sắt', tt: 'sach', o: [344, 70, 64, 212], d: 'M371 84H381V222H371ZM348 232a28 28 0 0 0 56 0Z',
          hinh: `<path d="M376 74a9 9 0 1 1 0 18" fill="none" stroke="${MUC}" stroke-width="7"/><path d="M371 88H381V226H371Z" ${SAT}/><path d="M346 226H406Q404 266 376 266Q348 266 346 226Z" ${SAT}/>` },
        { ten: 'Thìa gỗ', tt: null, sai: 'Gỗ sợ mối, chứ không sợ rỉ.', o: [424, 70, 60, 212],
          hinh: `<path d="M449 78H459L458 212H450Z" fill="#a9713c" ${V}/><ellipse cx="454" cy="236" rx="21" ry="32" fill="#b87f46" ${V}/><ellipse cx="454" cy="238" rx="13" ry="22" fill="#8a5a2c"/>` },
        { ten: 'Dao thái bằng sắt', tt: 'sach', o: [502, 70, 68, 212], d: 'M514 140H556V262L536 276L514 262Z',
          hinh: `<path d="M528 80h16v62h-16Z" fill="#6a3a1c" ${V}/><circle cx="536" cy="96" r="3" fill="#e8c98a"/><circle cx="536" cy="124" r="3" fill="#e8c98a"/><path d="M514 140H556V240Q556 268 530 276Q514 262 514 244Z" ${SAT}/><path d="M521 150V248" stroke="#fff" stroke-width="3" opacity=".6"/>` }
      ] },
    { ten: 'Phòng thầy', mau: ['#24366a', '#0c1024'], vao: 'Phòng thầy đây rồi. Ủa, thầy lau cái gì mà kỹ thế?', xong: 'Mưa ngừng rồi... Hết sạch rỉ luôn!',
      nen: `<rect x="-900" y="360" width="2400" height="900" fill="#2b1a10"/><rect x="-900" y="354" width="2400" height="10" fill="#6a3220" stroke="${MUC}" stroke-width="2"/>
<path d="M46 256V124A82 76 0 0 1 210 124V256Z" fill="#0a1530" stroke="#6a4322" stroke-width="10"/><circle cx="150" cy="116" r="22" fill="#f6ecd2"/><circle cx="143" cy="110" r="4" fill="#dccfa8"/><circle cx="157" cy="123" r="3" fill="#dccfa8"/><path d="M52 232q30-22 56-6t48-8 48 10v22H52Z" fill="#142450"/>
<rect x="34" y="256" width="188" height="13" rx="2" fill="#7a4e28" stroke="${MUC}" stroke-width="2"/><rect x="424" y="196" width="150" height="11" rx="2" fill="#7a4e28" stroke="${MUC}" stroke-width="2"/><path d="M444 207v12M554 207v12" stroke="${MUC}" stroke-width="6"/>`,
      mon: [
        { ten: 'Song cửa sổ bằng sắt', tt: 'ri', o: [44, 46, 168, 210], d: 'M82 66H92V254H82ZM123 48H133V254H123ZM164 66H174V254H164ZM50 146H206V156H50Z',
          hinh: `<path d="M82 68H92V254H82ZM123 52H133V254H123ZM164 68H174V254H164Z" ${SAT}/><path d="M50 146H206V157H50Z" ${SAT}/>` },
        { ten: 'Cúp vàng', tt: null, sai: 'Vàng không rỉ. Ít nhất một thứ trong đời tôi không rỉ.', o: [448, 74, 104, 124],
          hinh: `<path d="M472 90q-24-2-22 20t30 22M528 90q24-2 22 20t-30 22" fill="none" stroke="${MUC}" stroke-width="10"/><path d="M472 90q-24-2-22 20t30 22M528 90q24-2 22 20t-30 22" fill="none" stroke="#e0b048" stroke-width="5"/><path d="M470 80H530V110Q530 152 500 158Q470 152 470 110Z" ${VANG}/><path d="M493 156h14v22h-14ZM476 178h48v18h-48Z" ${VANG}/><path d="M480 90v24q0 18 8 28" stroke="#fffbe0" stroke-width="5" fill="none" opacity=".8" stroke-linecap="round"/>` },
        { ten: 'Chìa khóa sắt', tt: 'sach', o: [262, 92, 78, 150], d: 'M301 100a24 24 0 1 1-.1 0ZM295 144H307V230H295ZM307 200H326V210H307ZM307 218H320V228H307Z',
          hinh: `<circle cx="301" cy="88" r="5" fill="#c9a25a" ${V}/><path d="M301 94a27 27 0 1 1-.1 0ZM301 109a12 12 0 1 0 .1 0Z" fill-rule="evenodd" ${SAT}/><path d="M295 146H307V200H327V211H307V219H321V230H295Z" ${SAT}/>` },
        { ten: 'Ấm gang', tt: 'ri', o: [252, 252, 150, 104], d: 'M282 288Q280 350 330 350Q380 350 378 288ZM300 276H360V288H300ZM378 296L402 280L406 290L380 318Z',
          hinh: `<path d="M286 280Q330 214 374 280" fill="none" stroke="${MUC}" stroke-width="11"/><path d="M286 280Q330 214 374 280" fill="none" stroke="#6a747c" stroke-width="6"/><path d="M376 296L400 276L408 288L380 322Z" ${SAT}/><path d="M280 288Q276 352 330 352Q384 352 380 288Z" ${SAT}/><path d="M296 276H364L372 290H288Z" ${SAT}/><circle cx="330" cy="270" r="7" ${SAT}/><g fill="${MUC}" opacity=".35"><circle cx="304" cy="306" r="3"/><circle cx="322" cy="306" r="3"/><circle cx="340" cy="306" r="3"/><circle cx="358" cy="306" r="3"/><circle cx="313" cy="318" r="3"/><circle cx="331" cy="318" r="3"/><circle cx="349" cy="318" r="3"/></g>` },
        { ten: 'Chồng sách', tt: null, sai: 'Sách mà quét dầu thì chỉ có nước đem rán.', o: [434, 268, 130, 90],
          hinh: `<rect x="442" y="330" width="116" height="24" rx="2" fill="#1f4a32" ${V}/><rect x="452" y="306" width="98" height="24" rx="2" fill="#6e1f24" ${V}/><rect x="446" y="282" width="92" height="24" rx="2" fill="#8a6a2a" ${V}/><path d="M456 342h88M464 318h72M458 294h66" stroke="#efe0bc" stroke-width="3" opacity=".7"/>` }
      ] }
  ];
  const RI = ['#5a210c', '#7a2f12', '#97451a', '#b85a22', '#cf7432', '#3c1508'];
  function veRi(m, hat) { // rỉ mọc kín khung chạm, phần thừa bị cắt theo bóng sắt
    const r = rng(hat), [x, y, w, h] = m.o; let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#7a3414" opacity=".62"/>`;
    const so = Math.round(w * h / 75);
    for (let i = 0; i < so; i++) s += `<ellipse cx="${f1(x + r() * w)}" cy="${f1(y + r() * h)}" rx="${f1(1.5 + r() * r() * 8)}" ry="${f1(1.4 + r() * r() * 6)}" fill="${RI[Math.floor(r() * r() * 6)]}"/>`;
    return s;
  }
  const hinhMon = (m, i, k) => { const [x, y, w, h] = m.o, id = `mrK${k}${i}`;
    return `<g class="mr-mon" data-mr="${i}" data-tt="${m.tt || 'khong'}" role="button" tabindex="0" aria-label="${m.ten}"><rect x="${x - 4}" y="${y - 4}" width="${w + 8}" height="${h + 8}" fill="transparent"/>
<g class="mr-hinh">${m.hinh}</g>${m.tt ? `<clipPath id="${id}"><path d="${m.d}"/></clipPath><g clip-path="url(#${id})"><g class="mr-ri">${veRi(m, 90 + k * 9 + i)}</g><rect class="mr-den" x="${x}" y="${y}" width="${w}" height="${h}" fill="#17130f"/></g>
<g class="mr-dau" fill="none" stroke="#ffe48a" stroke-width="4" stroke-linejoin="round" opacity="0"><path d="${m.d}"/></g>` : ''}
<g class="mr-xong" transform="translate(${x + w - 10} ${y + 8})"><circle r="13" fill="#3f8a4e" stroke="#f3e2c0" stroke-width="2.5"/><path d="M-6 0l4 5 8-9" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></g></g>`; };
  const bongSVG = `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M10 38Q6 22 22 20Q28 8 40 16Q56 14 54 32Q60 48 42 50Q30 58 20 50Q10 50 10 38Z" fill="#f4ead6" stroke="#2a1a0e" stroke-width="2.6"/><path d="M14 40Q12 32 24 34Q30 28 38 34Q50 32 51 40Q50 48 41 48Q30 55 21 48Q14 47 14 40Z" fill="#6b3517" opacity=".85"/><g fill="#f0d6b0"><circle cx="24" cy="42" r="2"/><circle cx="33" cy="45" r="1.6"/><circle cx="41" cy="41" r="2"/></g></svg>`;
  const chaiDau = () => (window.SachThuoc ? window.SachThuoc.chaiSVG('dauPhuSuong') : Phong.chaiHTML(THUOC.dauPhuSuong.mau, 'dauPhuSuong'));

  // o.tu: phòng bắt đầu (0..2) · o.ghi(i): báo đã xong tới phòng nào để lưu
  function muaRi(o = {}) {
    return new Promise((ket) => {
      const lop = document.createElement('div'); lop.className = 'mr-lop'; lop.setAttribute('role', 'dialog'); lop.setAttribute('aria-modal', 'true'); lop.setAttribute('aria-label', 'Mưa rỉ');
      lop.innerHTML = `<header class="mr-dau-trang"><div><small>Mưa rỉ</small><b class="mr-ten"></b></div><span class="mr-con" aria-live="polite"></span><button type="button" class="mr-sau">Để sau</button></header>
<div class="mr-san"><div class="mr-khung"></div><div class="mr-mua" aria-hidden="true">${muaNguoc(giam.matches ? 14 : 46, 7)}</div></div>
<div class="mr-duoi"><div class="mr-do" role="group" aria-label="Chọn đồ dùng">
<button type="button" data-do="bong" aria-pressed="true"><span class="mr-ic">${bongSVG}</span><b>Bông nước ngọt</b><small>lau chỗ đã đỏ</small></button>
<button type="button" data-do="dau" aria-pressed="false"><span class="mr-ic">${chaiDau()}</span><b>Dầu Phủ Sương</b><small>che chỗ còn sáng</small></button></div>
<div class="mr-loi"><span class="mr-mat"></span><p aria-live="polite"></p></div></div>`;
      document.body.appendChild(lop); document.body.classList.add('tr-mo');
      const q = (s) => lop.querySelector(s), khung = q('.mr-khung'), loiEl = q('.mr-loi p');
      const mat = q('.mr-mat'), LK = Liko.tao(mat), GS = GiaoSu.tao(mat);
      for (const [K, n] of [[Liko, LK], [GiaoSu, GS]]) { const i = K.tatCa ? K.tatCa.indexOf(n) : -1; if (i >= 0) K.tatCa.splice(i, 1); }
      let k = Math.min(2, Math.max(0, o.tu || 0)), dung = 'bong', ban = false, tt = [], im = 0, daNhac = {};
      function noi(ai, bc, chu) { const N = ai === 'gs' ? GS : LK; mat.dataset.ai = ai; N.bieuCam(bc); N.noi(true); clearTimeout(im); im = setTimeout(() => N.noi(false), Math.min(2200, chu.length * 38)); loiEl.textContent = chu; }
      const con = () => tt.filter((x) => x === 'ri' || x === 'sach').length;
      const g = (i) => khung.querySelector(`[data-mr="${i}"]`);
      function ve() {
        tt.forEach((x, i) => { g(i).dataset.tt = x || 'khong'; });
        q('.mr-con').textContent = con() ? `Còn ${con()} món sắt` : 'Đủ rồi!';
      }
      function vaoCanh() {
        const C = CANH[k]; tt = C.mon.map((m) => m.tt); lop.classList.remove('mr-tanh');
        q('.mr-ten').textContent = `${C.ten} · ${k + 1}/3`;
        khung.innerHTML = `<svg viewBox="0 0 600 440" preserveAspectRatio="xMidYMid meet"><defs>
<linearGradient id="mrNen" gradientUnits="userSpaceOnUse" x1="0" y1="-60" x2="0" y2="400"><stop offset="0" stop-color="${C.mau[0]}"/><stop offset="1" stop-color="${C.mau[1]}"/></linearGradient>
<linearGradient id="mrSat" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e3eaee"/><stop offset=".45" stop-color="#98a4ac"/><stop offset="1" stop-color="#4c575f"/></linearGradient>
<linearGradient id="mrDong" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f5b27a"/><stop offset=".5" stop-color="#c06a30"/><stop offset="1" stop-color="#6e3414"/></linearGradient>
<linearGradient id="mrVang" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0b0"/><stop offset=".5" stop-color="#e0ac3c"/><stop offset="1" stop-color="#8a5c14"/></linearGradient></defs>
<rect x="-900" y="-900" width="2400" height="1300" fill="url(#mrNen)"/><g stroke="#000" stroke-width="2" opacity=".16">${Array.from({ length: 25 }, (_, i) => `<path d="M${-900 + i * 100} -900V346"/>`).join('')}</g>${C.nen}${C.mon.map((m, i) => hinhMon(m, i, k)).join('')}</svg>`;
        khung.classList.remove('mr-vao'); void khung.offsetWidth; khung.classList.add('mr-vao');
        ve(); noi('lk', k === 2 ? 'nghiNgo' : 'soHai', C.vao);
      }
      function lan(tru) { // thử nhầm: mưa làm đỏ thêm một món còn sáng
        const ds = tt.map((x, i) => (x === 'sach' && i !== tru ? i : -1)).filter((i) => i >= 0);
        if (ds.length) { const i = ds[Math.floor(Math.random() * ds.length)]; tt[i] = 'ri'; am('roRit', 0.5); }
      }
      async function dungLen(i) {
        if (ban) return; const m = CANH[k].mon[i], n = g(i);
        n.classList.remove('mr-rung'); void n.getBoundingClientRect();
        if (tt[i] === 'kin') { noi('lk', 'vui', `${m.ten} kín rồi, mưa trượt qua hết!`); return; }
        if (!m.tt) { am('tach', 0.5); n.classList.add('mr-rung'); noi('gs', 'tuHao', m.sai); lan(); ve(); return; }
        if (dung === 'bong') {
          if (tt[i] === 'sach') { am('tach', 0.5); n.classList.add('mr-rung'); noi('lk', 'nghiNgo', 'Chỗ này còn sáng mà. Lau hoài mưa vẫn tạt, phải che nó lại.'); lan(i); ve(); return; }
          ban = true; am('suiBot', 1); n.classList.add('mr-lau'); await cho(giam.matches ? 250 : 900); n.classList.remove('mr-lau');
          tt[i] = 'sach'; ve(); am('leng', 3); ban = false;
          noi('lk', 'ngacNhien', daNhac.sach ? `${m.ten} sáng lại rồi. Che liền tay!` : 'Rỉ hóa đen rồi bong ra! Nhưng sắt trần gặp mưa là đỏ lại, che nó đi!'); daNhac.sach = 1;
          return;
        }
        if (tt[i] === 'ri') { am('tach', 0.5); n.classList.add('mr-rung'); noi('gs', 'nghiNgo', 'Dầu chỉ chặn rỉ mới. Chỗ đã đỏ phải lau sạch trước đã.'); lan(); ve(); return; }
        tt[i] = 'kin'; am('xit', 0.5); ve(); n.classList.add('mr-phu'); setTimeout(() => n.classList.remove('mr-phu'), 1200);
        if (con()) { noi('lk', 'vui', m.ten === 'Ấm gang' ? 'Gang cũng là sắt, có thêm chút cacbon thôi. Thầy dạy em đó!' : 'Mưa trượt đi luôn! Món tiếp theo!'); return; }
        ban = true; lop.classList.add('mr-tanh'); am('khamPha'); noi('lk', 'tuHao', CANH[k].xong); if (o.ghi) o.ghi(k + 1);
        await cho(giam.matches ? 900 : 2300); if (!lop.isConnected) return; ban = false;
        if (k < 2) { k++; vaoCanh(); } else dong(true);
      }
      function chon(d) { dung = d; lop.querySelectorAll('[data-do]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.do === d))); }
      const oDau = (x, y) => { const e = document.elementFromPoint(x, y), n = e && e.closest && e.closest('[data-mr]'); return n && khung.contains(n) ? +n.dataset.mr : -1; };
      lop.querySelectorAll('[data-do]').forEach((b) => {
        b.onclick = () => { if (!b.dataset.vuaKeo) { chon(b.dataset.do); am('tach', 0.4); } };
        Phong.keo(b, { khongCuon: true,
          batDau: (e) => { chon(b.dataset.do); return Phong.bongKeo(`<span class="mr-ic">${b.querySelector('.mr-ic').innerHTML}</span>`, e.clientX, e.clientY); },
          di: (x, y, gh) => { Phong.dat(gh, x, y); const i = oDau(x, y); khung.querySelectorAll('.mr-mon').forEach((n) => n.classList.toggle('mr-nhan', +n.dataset.mr === i)); },
          tha: (x, y, gh) => { gh.remove(); khung.querySelectorAll('.mr-nhan').forEach((n) => n.classList.remove('mr-nhan')); const i = oDau(x, y); if (i >= 0) dungLen(i); } });
      });
      khung.addEventListener('click', (e) => { const n = e.target.closest('[data-mr]'); if (n) dungLen(+n.dataset.mr); });
      khung.addEventListener('keydown', (e) => { const n = e.target.closest('[data-mr]'); if (n && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); dungLen(+n.dataset.mr); } });
      const phim = (e) => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); dong(false); } };
      document.addEventListener('keydown', phim, true);
      function dong(xong) { clearTimeout(im); LK.noi(false); GS.noi(false); document.removeEventListener('keydown', phim, true); lop.remove(); document.body.classList.remove('tr-mo'); ket(xong); }
      q('.mr-sau').onclick = () => dong(false);
      chon('bong'); vaoCanh(); am('suiBot', 1.5);
    });
  }

  /* ================= 2. HƠ GIẤY ================= */
  // Giấy và chữ vẽ trên canvas. Chỗ nào được ánh đèn rê qua thì "ấm" lên, chữ ở đó ngả nâu và hiện ra.
  function hoGiay(loi) {
    return new Promise((ket) => {
      const lop = document.createElement('div'); lop.className = 'hg-lop'; lop.setAttribute('role', 'dialog'); lop.setAttribute('aria-modal', 'true'); lop.setAttribute('aria-label', 'Hơ ấm mảnh giấy');
      lop.innerHTML = `<div class="hg-den" aria-hidden="true"></div><p class="hg-nhac">Rê ánh đèn lên mảnh giấy</p><canvas width="1040" height="640" class="hg-giay" role="img" aria-label="Mảnh giấy trắng"></canvas>
<div class="hg-nut"><button type="button" class="nut hg-het">Hơ cả tờ giúp tôi</button><button type="button" class="tron hg-xong" hidden>Đọc xong</button></div><small class="hg-an">Chỉ làm trong game. Ngoài đời hơ giấy dễ cháy, phải có người lớn.</small>`;
      document.body.appendChild(lop); document.body.classList.add('tr-mo');
      const cv = lop.querySelector('canvas'), c = cv.getContext('2d'), W = cv.width, H = cv.height, r = rng(33);
      const lopVe = () => { const x = document.createElement('canvas'); x.width = W; x.height = H; return x; };
      const giay = lopVe(), chu = lopVe(), am2 = lopVe(), tam = lopVe();
      { const g = giay.getContext('2d'); // giấy cũ, mép rách nhẹ
        g.beginPath(); g.moveTo(26, 30); for (let x = 26; x < W - 26; x += 26) g.lineTo(x, 24 + r() * 10); for (let y = 30; y < H - 26; y += 26) g.lineTo(W - 24 - r() * 10, y); for (let x = W - 26; x > 26; x -= 26) g.lineTo(x, H - 24 - r() * 10); for (let y = H - 26; y > 30; y -= 26) g.lineTo(24 + r() * 10, y); g.closePath();
        const l = g.createLinearGradient(0, 0, W, H); l.addColorStop(0, '#fbf5e4'); l.addColorStop(1, '#eadfc2'); g.fillStyle = l; g.fill(); g.clip();
        for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(150,120,70,${(r() * 0.09).toFixed(3)})`; g.fillRect(r() * W, r() * H, 1 + r() * 16, 1); }
        g.strokeStyle = 'rgba(120,90,50,.16)'; g.lineWidth = 3; g.beginPath(); g.moveTo(W / 2, 20); g.lineTo(W / 2 + 6, H - 20); g.moveTo(20, H / 2); g.lineTo(W - 20, H / 2 - 5); g.stroke(); }
      { const g = chu.getContext('2d'); g.fillStyle = '#6a3410'; g.textAlign = 'center'; g.textBaseline = 'middle'; // nét chữ trẻ con: từng chữ nghiêng ngả một chút
        const dong = [[loi[0], 170, 78], [loi[1], 306, 66], [loi[2], 470, 150]];
        for (const [t, y, co] of dong) {
          g.font = `italic 700 ${co}px "Cormorant Garamond", Georgia, serif`; g.textAlign = 'left';
          const rong = g.measureText(t).width; let x = W / 2 - rong / 2;
          for (const k of t) { const w = g.measureText(k).width; g.save(); g.translate(x, y + (r() - 0.5) * 9); g.rotate((r() - 0.5) * 0.11); g.fillText(k, 0, 0); g.restore(); x += w; }
        } }
      const a = am2.getContext('2d'), o = Array.from({ length: 12 * 6 }, () => 0); // lưới 12×6 đo đã hơ tới đâu
      let xong = false, ban = false;
      function ve() {
        c.clearRect(0, 0, W, H); c.drawImage(giay, 0, 0);
        const t = tam.getContext('2d');
        t.globalCompositeOperation = 'source-over'; t.clearRect(0, 0, W, H); t.drawImage(am2, 0, 0); t.globalCompositeOperation = 'source-in'; t.fillStyle = 'rgba(214,150,70,.3)'; t.fillRect(0, 0, W, H); // giấy ấm ngả vàng
        c.save(); c.globalCompositeOperation = 'source-atop'; c.drawImage(tam, 0, 0); c.restore();
        t.globalCompositeOperation = 'source-over'; t.clearRect(0, 0, W, H); t.drawImage(chu, 0, 0); t.globalCompositeOperation = 'destination-in'; t.drawImage(am2, 0, 0);
        c.drawImage(tam, 0, 0);
      }
      function am1(x, y, R = 118) {
        const g = a.createRadialGradient(x, y, 4, x, y, R); g.addColorStop(0, 'rgba(0,0,0,.34)'); g.addColorStop(.6, 'rgba(0,0,0,.2)'); g.addColorStop(1, 'rgba(0,0,0,0)');
        a.fillStyle = g; a.beginPath(); a.arc(x, y, R, 0, 7); a.fill();
        for (let j = 0; j < 6; j++) for (let i = 0; i < 12; i++) if (Math.hypot((i + 0.5) * W / 12 - x, (j + 0.5) * H / 6 - y) < R * 0.8) o[j * 12 + i]++;
      }
      const du = () => { const trong = o.filter((_, i) => i % 12 > 0 && i % 12 < 11 && i >= 12 && i < 60); return trong.filter((v) => v >= 3).length / trong.length > 0.8; };
      async function het() {
        if (ban || xong) return; ban = true; lop.querySelector('.hg-het').hidden = true;
        for (let k = 0; k < (giam.matches ? 1 : 26); k++) { a.fillStyle = `rgba(0,0,0,${giam.matches ? 1 : 0.16})`; a.fillRect(0, 0, W, H); ve(); await cho(28); }
        xong = true; cv.setAttribute('aria-label', 'Chữ hiện ra: ' + loi.join(' ')); am('khamPha');
        lop.querySelector('.hg-nhac').textContent = 'Chữ hiện ra rồi!'; const b = lop.querySelector('.hg-xong'); b.hidden = false; b.focus({ preventScroll: true });
      }
      let tieng = 0;
      function re(e) {
        const q = cv.getBoundingClientRect(), x = (e.clientX - q.left) * W / q.width, y = (e.clientY - q.top) * H / q.height;
        lop.style.setProperty('--x', e.clientX + 'px'); lop.style.setProperty('--y', e.clientY + 'px'); lop.classList.add('hg-co');
        if (ban || xong || x < -40 || y < -40 || x > W + 40 || y > H + 40) return;
        am1(x, y); ve(); if (performance.now() - tieng > 420) { tieng = performance.now(); am('lepBep', 2, 0.3); }
        if (du()) het();
      }
      lop.addEventListener('pointermove', re); lop.addEventListener('pointerdown', re);
      lop.querySelector('.hg-het').onclick = het;
      lop.querySelector('.hg-xong').onclick = () => { lop.remove(); document.body.classList.remove('tr-mo'); ket(true); };
      const batDau = () => { if (lop.isConnected && !xong) ve(); };
      ve(); lop.querySelector('.hg-het').focus({ preventScroll: true }); if (document.fonts && document.fonts.ready) document.fonts.ready.then(batDau);
    });
  }

  /* ================= 3. CỔNG TRIỀU (tranh nền 2D, dùng ở phần 2 và 3) ================= */
  let congEl = null, nguoi = null;
  function tranhCong() {
    const r = rng(1905); let sao = '', da = '', song = '';
    for (let i = 0; i < 200; i++) sao += `<circle cx="${f1(r() * 1600)}" cy="${f1(r() * 800 - 380)}" r="${f1(0.6 + r() * 1.7)}" opacity="${f1(0.25 + r() * 0.7)}"/>`;
    // vòm cổng: các viên đá xếp vòng, mỗi viên một sắc
    const [cx, cy, R1, R2] = [800, 400, 158, 226];
    for (let i = 0; i < 13; i++) { const a0 = Math.PI + (i / 13) * Math.PI, a1 = Math.PI + ((i + 1) / 13) * Math.PI, p = (a, k) => `${f1(cx + Math.cos(a) * k)} ${f1(cy + Math.sin(a) * k)}`, j = i === 6 ? 14 : 0;
      da += `<path d="M${p(a0 + 0.008, R1)}L${p(a0 + 0.008, R2 + j)}L${p(a1 - 0.008, R2 + j)}L${p(a1 - 0.008, R1)}Z" fill="${['#54707a', '#4a636d', '#5f7d86', '#435a64'][Math.floor(r() * 4)]}"/>`; }
    for (const x of [574, 958]) for (let y = 402; y < 590; y += 38) da += `<path d="M${f1(x + r() * 4)} ${y}h${f1(66 + r() * 4)}v35h-${f1(68 + r() * 3)}Z" fill="${['#54707a', '#4a636d', '#5f7d86', '#435a64'][Math.floor(r() * 4)]}"/>`;
    for (let i = 0; i < 130; i++) { const y = 600 + Math.pow(r(), 1.7) * 800, w = 20 + (y - 590) * (0.3 + r() * 0.6); song += `<path d="M${f1(r() * 1600)} ${f1(y)}h${f1(w)}" stroke-width="${f1(1 + (y - 600) / 90)}" opacity="${f1(0.12 + r() * 0.35)}"/>`; }
    return `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>
<linearGradient id="cgTroi" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="600"><stop offset="0" stop-color="#0c1033"/><stop offset=".5" stop-color="#23416e"/><stop offset=".82" stop-color="#4f8f9e"/><stop offset="1" stop-color="#d9b98a"/></linearGradient>
<linearGradient id="cgBien" gradientUnits="userSpaceOnUse" x1="0" y1="596" x2="0" y2="900"><stop offset="0" stop-color="#c9b28c"/><stop offset=".08" stop-color="#4d8b98"/><stop offset=".45" stop-color="#1d4a60"/><stop offset="1" stop-color="#081a2c"/></linearGradient>
<radialGradient id="cgTrang"><stop offset="0" stop-color="#fff6da" stop-opacity=".85"/><stop offset=".3" stop-color="#ffe9b8" stop-opacity=".28"/><stop offset="1" stop-color="#ffe9b8" stop-opacity="0"/></radialGradient>
<linearGradient id="cgLong" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffdf9a" stop-opacity=".1"/><stop offset="1" stop-color="#ffd890" stop-opacity=".62"/></linearGradient>
<linearGradient id="cgPhan" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16323e" stop-opacity=".8"/><stop offset="1" stop-color="#16323e" stop-opacity="0"/></linearGradient></defs>
<rect y="-900" width="1600" height="1500" fill="url(#cgTroi)"/><g fill="#fff6da">${sao}</g>
<circle cx="800" cy="330" r="330" fill="url(#cgTrang)"/><circle cx="800" cy="340" r="112" fill="#fbeecb"/><g fill="#e6d2a0" opacity=".7"><circle cx="764" cy="312" r="19"/><circle cx="836" cy="364" r="25"/><circle cx="822" cy="292" r="10"/><circle cx="760" cy="374" r="12"/></g>
<g fill="#1b3a58" opacity=".55"><path d="M0 596Q120 540 230 566T470 586L470 600H0Z"/><path d="M1600 596Q1470 530 1350 562T1120 588L1120 600H1600Z"/></g>
<g class="cg-may" fill="#bcd6dc" opacity=".22"><path d="M120 250q40-44 92-22 34-40 86-10 60-10 70 32Z"/><path d="M1180 190q30-34 74-18 30-34 76-8 52-6 58 26Z"/></g>
<rect y="596" width="1600" height="1500" fill="url(#cgBien)"/>
<path d="M690 600L300 1500H1300L910 600Z" fill="#ffe3a8" opacity=".17"/><g stroke="#ffe9c0" fill="none" stroke-linecap="round">${song}</g>
<path d="M574 606H648V760H574ZM958 606H1032V760H958Z" fill="url(#cgPhan)"/>
<path d="M642 600V400A158 158 0 0 1 958 400V600Z" fill="url(#cgLong)"/>
<g stroke="#101c26" stroke-width="3" stroke-linejoin="round">${da}</g>
<g fill="none" stroke="#e9cf8d" stroke-width="4" opacity=".85"><path d="M786 196h28M772 206h56"/><circle cx="800" cy="180" r="13"/></g>
<path d="M548 612q18-22 116-20q24 4 20 20ZM936 612q0-20 26-20q90-2 100 20Z" fill="#2c434e" stroke="#101c26" stroke-width="3"/>
<g stroke="#3f7a4a" stroke-width="6" fill="none" stroke-linecap="round"><path d="M590 420q-14 34 0 60t-8 60M1016 440q14 30 2 58t10 50"/></g>
<g transform="translate(74 12)"><path d="M352 612Q344 546 396 532Q430 506 470 540Q508 556 500 612Z" fill="#3b5561" stroke="#101c26" stroke-width="4" stroke-linejoin="round"/><path d="M372 590q6-34 34-42M420 534q24 4 34 26" stroke="#8fb0b8" stroke-width="4" fill="none" opacity=".6" stroke-linecap="round"/><path d="M402 566h48v-20h-48Z" fill="#e9cf8d" stroke="#101c26" stroke-width="2.5" transform="rotate(-6 426 556)"/><path d="M410 557h32" stroke="#5c3a12" stroke-width="2.5" transform="rotate(-6 426 556)"/></g>
<g class="cg-nguoi"></g>
<ellipse cx="800" cy="606" rx="52" ry="7" fill="#0a1a26" opacity=".6"/></svg>`;
  }
  const cong = {
    mo() {
      if (congEl) return; congEl = document.createElement('div'); congEl.className = 'cg-canh'; congEl.setAttribute('aria-hidden', 'true');
      congEl.innerHTML = `<div class="cg-tranh">${tranhCong()}</div><div class="cg-mua">${muaNguoc(giam.matches ? 20 : 90, 21)}</div>`;
      const F = Ferro.tao(congEl.querySelector('.cg-nguoi'), { bc: 'trangTrong' }); nguoi = F; Ferro.tatCa.splice(Ferro.tatCa.indexOf(F), 1); // Bá tước đứng xa, ngược sáng
      for (const [k, v] of Object.entries({ x: 738, y: 452, width: 124, height: 157 })) F.el.setAttribute(k, v);
      document.body.appendChild(congEl);
    },
    nhin() { if (congEl) congEl.classList.add('cg-gan'); },
    yen() { if (congEl) congEl.classList.add('cg-yen'); }, // mưa khựng lại giữa trời
    doi(ngay) { // mưa đổi chiều, rơi xuống; Bá tước khỏi rỉ. ngay: vào cảnh đã như vậy sẵn
      if (!congEl) return; congEl.classList.remove('cg-yen'); congEl.classList.add('cg-xuoi'); if (ngay) congEl.classList.add('cg-ngay'); if (nguoi) nguoi.ri(0);
    },
    dong() { if (!congEl) return Promise.resolve(); const e = congEl; congEl = null; e.classList.add('cg-tat'); return cho(giam.matches ? 0 : 700).then(() => e.remove()); }
  };
  return { muaRi, hoGiay, cong, mua: muaNguoc, bongSVG };
})();
