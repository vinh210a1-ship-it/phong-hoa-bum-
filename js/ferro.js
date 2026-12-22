/* PHÒNG HÓA BÙM! — BÁ TƯỚC FERRO, "Bá tước Rỉ Sét" (nhân vật hư cấu, phản diện chương 1)
   Lính gác Cổng Triều bằng sắt: mặt nạ thợ lặn, mắt là hai ô kính, vương miện tự làm từ bánh răng, ria đồng uốn.
   Dùng như Liko: Ferro.tao(khung, { ri }) → { el, bc, bieuCam(tên), noi(bật), ri(mức) }
   ri: 1 = rỉ kín (lúc mới gặp) · 0 = đã khỏi, chỉ còn vài vết. Khóc = nước dâng lên trong ô kính.
   Lớp CSS: fe-*, nằm ở truyen.css. */
const Ferro = (() => {
  const MUC = '#22150c';
  const BIEU_CAM = {
    trangTrong: { ten: 'Trang trọng', may: 'ngang', mat: 'thang', mieng: 'ngang' },
    tuHao: { ten: 'Tự hào', may: 'cao', mat: 'nua', mieng: 'cuoi' },
    nghiNgo: { ten: 'Nghi ngờ', may: 'lech', mat: 'liec', mieng: 'lech' },
    gian: { ten: 'Giận', may: 'chau', mat: 'nho', mieng: 'tre' },
    buon: { ten: 'Buồn', may: 'lo', mat: 'xuong', mieng: 'tre' },
    choDoi: { ten: 'Chờ đợi', may: 'lo', mat: 'xa', mieng: 'ngang' },
    ngoNgang: { ten: 'Ngỡ ngàng', may: 'vot', mat: 'to', mieng: 'o' },
    khoc: { ten: 'Khóc', may: 'lo', mat: 'xuong', mieng: 'meu', nuoc: true },
    vui: { ten: 'Vui', may: 'cao', mat: 'cong', mieng: 'cuoi' }
  };
  function rng(h) { return () => { h = (h + 0x6D2B79F5) | 0; let t = Math.imul(h ^ (h >>> 15), 1 | h); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  const f1 = (x) => x.toFixed(1);
  function dom(r, x, y, co, mau) { // một đốm rỉ méo mó
    const n = 8, d = Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2, k = co * (0.6 + r() * 0.65); return [x + Math.cos(a) * k, y + Math.sin(a) * k]; });
    const g = (p, q) => `${f1((p[0] + q[0]) / 2)} ${f1((p[1] + q[1]) / 2)}`;
    return `<path d="M${g(d[n - 1], d[0])}${d.map((p, i) => `Q${f1(p[0])} ${f1(p[1])} ${g(p, d[(i + 1) % n])}`).join('')}Z" fill="${mau}"/>`;
  }
  const RI = ['#5a210c', '#7a3212', '#97451a', '#b35a22', '#cb7431', '#3c1508'];
  // rỉ bám dày quanh vài "ổ", thưa dần ra ngoài
  function dam(hat, o, so, lon) {
    const r = rng(hat); let s = '';
    for (let i = 0; i < so; i++) { const [cx, cy, bk] = o[Math.floor(r() * o.length)], a = r() * 6.283, d = Math.pow(r(), 0.7) * bk; s += dom(r, cx + Math.cos(a) * d, cy + Math.sin(a) * d * 0.9, 1.4 + r() * r() * lon, RI[Math.floor(r() * r() * 6)]); }
    for (let i = 0; i < so * 0.8; i++) { const [cx, cy, bk] = o[Math.floor(r() * o.length)], a = r() * 6.283, d = Math.sqrt(r()) * bk * 1.25; s += `<circle cx="${f1(cx + Math.cos(a) * d)}" cy="${f1(cy + Math.sin(a) * d)}" r="${f1(0.4 + r() * 0.9)}" fill="${r() > 0.55 ? '#e08a4a' : '#2c0f05'}"/>`; }
    return s;
  }
  const chay = (ds) => ds.map(([x, y, d, w]) => `<path d="M${x - w} ${y}q${w} ${f1(d * 0.55)} ${w} ${d}q0 -${f1(d * 0.45)} ${w} -${d}Z" fill="#8a3c16" opacity=".75"/>`).join('');
  const DINH = (ds) => ds.map(([x, y, k = 2.6]) => `<circle cx="${x}" cy="${y}" r="${k}" fill="url(#PDinh)" stroke="${MUC}" stroke-width=".8"/>`).join('');
  const v = (k) => `data-v="${k}" style="display:none"`;

  const MU = 'M62 120C60 62 92 36 130 36C168 36 200 62 198 120L196 160Q194 172 182 176L78 176Q66 172 64 160Z';
  const NGUC = 'M66 226Q98 206 130 206Q162 206 194 226Q206 262 200 330H60Q54 262 66 226Z';
  const oKinh = (cx) => `<g transform="translate(${cx} 118)">
    <circle r="25" fill="url(#PDong)" stroke="${MUC}" stroke-width="2"/><circle r="19.5" fill="none" stroke="#5c3a12" stroke-width="1.2"/>
    ${Array.from({ length: 8 }, (_, i) => `<circle cx="${f1(Math.cos(i * 0.785 + 0.39) * 22)}" cy="${f1(Math.sin(i * 0.785 + 0.39) * 22)}" r="1.5" fill="#6b4517" stroke="#f3d794" stroke-width=".5"/>`).join('')}
    <circle r="17.5" fill="url(#PKinh)" stroke="${MUC}" stroke-width="1.8"/></g>`;
  const mat = (ten, s) => `<g ${v('mat:' + ten)}>${s}</g>`;
  const haiMat = (fn) => fn(100, 1) + fn(160, -1);
  const den = (x, y, k) => `<circle cx="${x}" cy="${y}" r="${k * 1.9}" fill="url(#PQuang)"/><circle cx="${x}" cy="${y}" r="${k}" fill="#ffd98a"/><circle cx="${f1(x - k * 0.3)}" cy="${f1(y - k * 0.3)}" r="${f1(k * 0.45)}" fill="#fffbe6"/>`;
  const may = (ten, t1, t2) => `<g ${v('may:' + ten)}>${[[100, t1, 1], [160, t2, -1]].map(([x, t, s]) => `<g transform="translate(${x} 96) ${t} scale(${s} 1)"><path d="M-27 6Q-20 -9 2 -9Q20 -8 27 4Q14 0 0 1Q-14 1 -27 6Z" fill="url(#PSat)" stroke="${MUC}" stroke-width="1.8" stroke-linejoin="round"/><path d="M-20 -1Q-8 -6.5 6 -6" stroke="#dfe7ea" stroke-width="1.1" fill="none" opacity=".7"/></g>`).join('')}</g>`;

  // mí mắt: tấm thép sập xuống trong ô kính; tr = mép phía sống mũi, ng = mép phía tai (độ cao trên hình)
  const mi = (tr, ng) => [[100, 1, 'PkK1'], [160, -1, 'PkK2']].map(([x, s, k]) => `<g clip-path="url(#${k})"><path d="M${x - 20 * s} 96H${x + 20 * s}V${tr}L${x - 20 * s} ${ng}Z" fill="url(#PSat)" stroke="${MUC}" stroke-width="2"/></g>`).join('');

  let dem = 0; const tatCa = [];
  function svg(p) {
    const s = `<svg class="gs ferro" viewBox="0 0 260 330" role="img" aria-label="Bá tước Ferro">
<defs>
<linearGradient id="PSat" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b9c4ca"/><stop offset=".4" stop-color="#7f8c94"/><stop offset="1" stop-color="#3a444b"/></linearGradient>
<radialGradient id="PMu" cx=".34" cy=".24" r=".95"><stop offset="0" stop-color="#cdd7db"/><stop offset=".3" stop-color="#93a0a8"/><stop offset=".68" stop-color="#5a666e"/><stop offset="1" stop-color="#262d33"/></radialGradient>
<linearGradient id="PNguc" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#39434a"/><stop offset=".3" stop-color="#93a0a8"/><stop offset=".55" stop-color="#6d7a82"/><stop offset="1" stop-color="#272e34"/></linearGradient>
<linearGradient id="PDong" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f8e2a6"/><stop offset=".42" stop-color="#c08f42"/><stop offset="1" stop-color="#5f3c12"/></linearGradient>
<radialGradient id="PDinh" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#e6edf0"/><stop offset="1" stop-color="#46515a"/></radialGradient>
<radialGradient id="PKinh" cx=".5" cy=".6" r=".7"><stop offset="0" stop-color="#1d4650"/><stop offset="1" stop-color="#07161b"/></radialGradient>
<radialGradient id="PQuang"><stop offset="0" stop-color="#ffc861" stop-opacity=".85"/><stop offset="1" stop-color="#ff9a2e" stop-opacity="0"/></radialGradient>
<linearGradient id="PAo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2d5560"/><stop offset="1" stop-color="#10252c"/></linearGradient>
<linearGradient id="PLot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8e2f2a"/><stop offset="1" stop-color="#3e100f"/></linearGradient>
<linearGradient id="PNuoc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c8f2f6" stop-opacity=".85"/><stop offset="1" stop-color="#4fa9ba" stop-opacity=".75"/></linearGradient>
<clipPath id="PkMu"><path d="${MU}"/></clipPath><clipPath id="PkNg"><path d="${NGUC}"/></clipPath>
<clipPath id="PkK1"><circle cx="100" cy="118" r="17"/></clipPath><clipPath id="PkK2"><circle cx="160" cy="118" r="17"/></clipPath>
<clipPath id="PkV1"><ellipse cx="46" cy="256" rx="36" ry="33"/></clipPath><clipPath id="PkV2"><ellipse cx="214" cy="256" rx="36" ry="33"/></clipPath>
</defs>
<g class="fe-nguoi">
  <!-- áo choàng cổ đứng, gấu rách -->
  <path d="M40 330L10 330Q2 268 30 226Q46 196 34 148Q62 166 78 206H182Q198 166 226 148Q214 196 230 226Q258 268 250 330L236 322L226 330Z" fill="url(#PAo)" stroke="${MUC}" stroke-width="2.4" stroke-linejoin="round"/>
  <path d="M34 148Q62 166 78 206L66 226Q52 188 34 148ZM226 148Q198 166 182 206L194 226Q208 188 226 148Z" fill="url(#PLot)" stroke="${MUC}" stroke-width="2" stroke-linejoin="round"/>
  <path d="M20 312Q16 270 34 236M240 312Q244 270 226 236" stroke="#5f97a4" stroke-width="1.2" fill="none" opacity=".5"/>
  <!-- giáp ngực -->
  <path d="${NGUC}" fill="url(#PNguc)" stroke="${MUC}" stroke-width="2.4"/>
  <path d="M130 210V330" stroke="#2a3238" stroke-width="1.6"/><path d="M132.4 212V330" stroke="#c9d4d9" stroke-width="1" opacity=".55"/>
  <path d="M74 236Q100 222 122 222M186 236Q160 222 138 222" stroke="#d3dce0" stroke-width="1.3" fill="none" opacity=".6"/>
  <!-- huy hiệu Cổng Triều: cổng đá, sóng, mưa rơi ngược -->
  <g transform="translate(130 272)"><path d="M0 -36L30 -26V2Q30 26 0 40Q-30 26 -30 2V-26Z" fill="url(#PDong)" stroke="${MUC}" stroke-width="2"/><path d="M0 -29L24 -21V2Q24 21 0 32Q-24 21 -24 2V-21Z" fill="#12323b" stroke="#6b4517" stroke-width="1.2"/>
    <path d="M-13 8V-6Q-13 -19 0 -19Q13 -19 13 -6V8H7V-5Q7 -12 0 -12Q-7 -12 -7 -5V8Z" fill="#e9cf8d" stroke="#5c3a12" stroke-width="1"/><path d="M-20 12q5 -5 10 0t10 0t10 0t10 0M-15 19q5 -5 10 0t10 0t10 0" stroke="#e9cf8d" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M-3 4v-5M3 1v-5M0 -4v-4" stroke="#a9e4ec" stroke-width="1.3" stroke-linecap="round"/></g>
  <!-- huân chương nắp chai tự gắn -->
  <g transform="translate(90 256) rotate(-6)"><path d="M-7 -14H7L4 0H-4Z" fill="#8e2f2a" stroke="${MUC}" stroke-width="1.2"/><circle cy="7" r="9.5" fill="url(#PDong)" stroke="${MUC}" stroke-width="1.4" stroke-dasharray="2.6 1"/><path d="M0 1.2l1.8 3.7 4 .5-3 2.8.8 4-3.6-2-3.6 2 .8-4-3-2.8 4-.5Z" fill="#6e2018"/></g>
  <g class="fe-ri" clip-path="url(#PkNg)">${dam(77, [[182, 236, 34], [184, 290, 40], [176, 318, 34], [188, 262, 34], [78, 312, 22]], 230, 9)}</g>
  <!-- cầu vai -->
  ${[[46, 1], [214, 2]].map(([x, k]) => `<ellipse cx="${x}" cy="256" rx="36" ry="33" fill="url(#PMu)" stroke="${MUC}" stroke-width="2.4"/><path d="M${x - 31} 268Q${x} 288 ${x + 31} 268M${x - 34} 254Q${x} 274 ${x + 34} 254" stroke="#2a3238" stroke-width="1.6" fill="none"/><path d="M${x - 24} 236Q${x - 8} 226 ${x + 10} 228" stroke="#eef4f6" stroke-width="2" fill="none" opacity=".6" stroke-linecap="round"/>${DINH([[x - 20, 268, 2.4], [x, 273, 2.4], [x + 20, 268, 2.4]])}<g class="fe-ri" clip-path="url(#PkV${k})">${dam(30 + k, k === 1 ? [[40, 276, 16]] : [[222, 246, 30], [204, 268, 26], [230, 270, 22]], k === 1 ? 26 : 150, 8)}</g>`).join('')}
  <!-- hà bám, rong biển -->
  <g class="fe-bien"><path d="M22 272Q10 292 18 312Q24 296 30 326M32 282Q28 300 38 316" stroke="#3f7a4a" stroke-width="4.5" fill="none" stroke-linecap="round"/><path d="M22 272Q10 292 18 312Q24 296 30 326" stroke="#8fc07a" stroke-width="1.1" fill="none" opacity=".7"/>
  ${[[228, 232, 7], [240, 240, 5.4], [231, 243, 4.6]].map(([x, y, k]) => `<path d="M${x - k} ${y + k * 0.7}L${x - k * 0.45} ${y - k * 0.8}H${x + k * 0.45}L${x + k} ${y + k * 0.7}Z" fill="#e7dcc4" stroke="${MUC}" stroke-width="1.2" stroke-linejoin="round"/><ellipse cx="${x}" cy="${y - k * 0.8}" rx="${k * 0.45}" ry="${k * 0.22}" fill="#4a3a2c"/>`).join('')}</g>
  <!-- vòng cổ đồng -->
  <path d="M78 192Q130 222 182 192L186 206Q130 238 74 206Z" fill="url(#PDong)" stroke="${MUC}" stroke-width="2.2" stroke-linejoin="round"/><path d="M80 198Q130 226 180 198" stroke="#fdf0c4" stroke-width="1.1" fill="none" opacity=".7"/>${DINH([[92, 208, 2.4], [130, 217, 2.4], [168, 208, 2.4]])}
  <g class="fe-dau">
    <!-- hàm dưới: tấm riêng, mở ra khi nói -->
    <path d="M80 168H180L172 194Q130 210 88 194Z" fill="#0c0705"/><path class="fe-lua" d="M96 172H164L158 186Q130 194 102 186Z" fill="#d9691e" opacity=".55"/>
    <g class="fe-ham"><path d="M74 168Q130 186 186 168L178 192Q130 212 82 192Z" fill="url(#PSat)" stroke="${MUC}" stroke-width="2.2" stroke-linejoin="round"/><path d="M104 183v13M117 186v13M130 187v13M143 186v13M156 183v13" stroke="#141a1e" stroke-width="3.4" stroke-linecap="round"/>
      <g class="fe-ri">${dam(12, [[92, 188, 8], [164, 186, 18]], 60, 5)}</g></g>
    <!-- mũ -->
    <path d="${MU}" fill="url(#PMu)" stroke="${MUC}" stroke-width="2.8"/>
    <path d="M122 37Q130 34 138 37L136 128L130 140L124 128Z" fill="url(#PSat)" stroke="${MUC}" stroke-width="1.6" stroke-linejoin="round"/><path d="M127 42V124" stroke="#eef4f6" stroke-width="1.2" opacity=".6"/>
    <path d="M76 82Q92 54 116 47" stroke="#f4f8f9" stroke-width="3" fill="none" stroke-linecap="round" opacity=".65"/><path d="M65 156Q130 176 195 156" stroke="#252c31" stroke-width="1.6" fill="none"/><path d="M66 158.5Q130 178.5 194 158.5" stroke="#c4cfd4" stroke-width=".9" fill="none" opacity=".6"/>
    <g class="fe-ri" clip-path="url(#PkMu)">${dam(5, [[176, 70, 34], [186, 104, 26], [184, 150, 32], [160, 52, 24], [172, 84, 30], [74, 160, 18]], 330, 9)}</g>
    <g class="fe-ri-nhe" clip-path="url(#PkMu)">${dam(9, [[192, 152, 12], [72, 164, 9]], 26, 4)}</g>
    ${DINH([[72, 164], [92, 169], [168, 169], [188, 164], [118, 60, 2.2], [142, 60, 2.2], [118, 78, 2.2], [142, 78, 2.2]])}
    ${[[60, 128], [200, 128]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="12" fill="url(#PDong)" stroke="${MUC}" stroke-width="2"/><circle cx="${x}" cy="${y}" r="6.4" fill="#6b4517" stroke="${MUC}" stroke-width="1"/><path d="M${x - 4} ${y - 3}L${x + 4} ${y + 3}" stroke="#f3d794" stroke-width="1.8"/>`).join('')}
    <!-- hai ô kính -->
    ${oKinh(100)}${oKinh(160)}
    ${mat('thang', haiMat((x) => den(x, 118, 6)))}
    ${mat('nua', haiMat((x) => den(x, 121, 6)) + mi(114, 114))}
    ${mat('liec', haiMat((x) => den(x + 7, 119, 5.6)) + mi(111, 111))}
    ${mat('nho', haiMat((x) => den(x + (x < 130 ? 3 : -3), 122, 4.4)) + mi(121, 104))}
    ${mat('xuong', haiMat((x) => den(x, 125, 5.4)) + mi(105, 118))}
    ${mat('xa', haiMat((x) => den(x - 5, 111, 4.8)))}
    ${mat('to', haiMat((x) => den(x, 117, 8.6)))}
    ${mat('cong', haiMat((x) => `<circle cx="${x}" cy="119" r="12" fill="url(#PQuang)"/><path d="M${x - 9} 123Q${x} 108 ${x + 9} 123" stroke="#ffe2a0" stroke-width="4" fill="none" stroke-linecap="round"/>`))}
    <g class="fe-nuoc" ${v('nuoc')}><path d="M80 121q5 -4 10 0t10 0t10 0t10 0V138H80Z" fill="url(#PNuoc)" clip-path="url(#PkK1)"/><path d="M140 121q5 -4 10 0t10 0t10 0t10 0V138H140Z" fill="url(#PNuoc)" clip-path="url(#PkK2)"/><path class="fe-giot" d="M84 140q-5 9 0 12q5 -3 0 -12ZM176 140q-5 9 0 12q5 -3 0 -12Z" fill="#a9e4ec" stroke="#2f7484" stroke-width=".8"/></g>
    <g class="fe-mo">${haiMat((x) => `<circle cx="${x}" cy="118" r="17" fill="#a8693a" opacity=".3"/><path d="M${x - 15} 112Q${x - 6} 104 ${x + 3} 108Q${x + 12} 112 ${x + 15} 124Q${x + 4} 118 ${x - 4} 122Q${x - 12} 124 ${x - 15} 112Z" fill="#d9b48a" opacity=".22"/>`)}</g>
    ${haiMat((x) => `<path d="M${x - 11} 110Q${x - 7} 104 ${x} 103" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".8"/><circle cx="${x + 9}" cy="127" r="1.8" fill="#fff" opacity=".5"/>`)}
    <g class="fe-ri">${chay([[88, 141, 20, 2], [172, 142, 26, 2.4], [181, 134, 18, 1.6], [152, 142, 13, 1.5]])}</g>
    ${may('ngang', '', '')}${may('cao', 'translate(0 -4)', 'translate(0 -4)')}${may('vot', 'translate(0 -9)', 'translate(0 -9)')}${may('chau', 'translate(3 5) rotate(27)', 'translate(-3 5) rotate(-27)')}${may('lo', 'translate(0 0) rotate(-24)', 'translate(0 0) rotate(24)')}${may('lech', 'translate(0 5)', 'translate(0 -7) rotate(8)')}
    <!-- miệng: khe dưới ria -->
    <g ${v('mieng:ngang')}><path d="M112 166H148" stroke="#120a06" stroke-width="4" stroke-linecap="round"/></g>
    <g ${v('mieng:cuoi')}><path d="M110 162Q130 177 150 162" stroke="#120a06" stroke-width="4.4" fill="none" stroke-linecap="round"/></g>
    <g ${v('mieng:tre')}><path d="M112 170Q130 159 148 170" stroke="#120a06" stroke-width="4.2" fill="none" stroke-linecap="round"/></g>
    <g ${v('mieng:lech')}><path d="M114 168Q132 168 148 161" stroke="#120a06" stroke-width="4.2" fill="none" stroke-linecap="round"/></g>
    <g ${v('mieng:o')}><ellipse cx="130" cy="167" rx="8" ry="7" fill="#120a06"/></g>
    <g ${v('mieng:meu')}><path d="M111 170q6 -8 12 -2t13 0t13 2" stroke="#120a06" stroke-width="4" fill="none" stroke-linecap="round"/></g>
    <g class="fe-ria"><path d="M130 148Q118 142 106 149Q94 157 82 151Q74 146 78 139Q82 135 86 139Q88 143 84 145Q92 149 99 142Q112 130 130 143Q148 130 161 142Q168 149 176 145Q172 143 174 139Q178 135 182 139Q186 146 178 151Q166 157 154 149Q142 142 130 148Z" fill="url(#PDong)" stroke="${MUC}" stroke-width="1.8" stroke-linejoin="round"/><path d="M102 145Q114 137 126 144M158 145Q146 137 134 144" stroke="#fff3cd" stroke-width="1.1" fill="none" opacity=".75"/></g>
    <!-- vương miện tự làm: bánh răng bẻ cong, vỏ ốc -->
    <g transform="translate(140 34) rotate(9)"><path d="M-34 6L-38 -18L-24 -8L-17 -28L-6 -11L0 -34L7 -11L18 -28L24 -8L38 -18L34 6Q0 16 -34 6Z" fill="url(#PDong)" stroke="${MUC}" stroke-width="2.2" stroke-linejoin="round"/><path d="M-33 1Q0 11 33 1" stroke="#5c3a12" stroke-width="1.4" fill="none"/><path d="M-30 -3L-32 -11M-15 -20L-11 -8M2 -26L4 -8" stroke="#fff3cd" stroke-width="1.3" opacity=".7"/>
      <circle cy="-36" r="4.6" fill="#f3ece0" stroke="${MUC}" stroke-width="1.3"/><circle cx="-1.4" cy="-37.4" r="1.5" fill="#fff"/><circle cx="-17" cy="-30" r="3.4" fill="#c2453a" stroke="${MUC}" stroke-width="1.1"/><circle cx="18" cy="-30" r="3.4" fill="#3f8b98" stroke="${MUC}" stroke-width="1.1"/>
      <path d="M-22 5q-6 -7 1 -10q8 -1 7 6q-2 5 -6 3q-3 -3 1 -4" fill="#efdcc0" stroke="${MUC}" stroke-width="1.1"/></g>
  </g>
  <!-- mưa rơi ngược: giọt nước bay lên từ vai -->
  <g class="fe-mua" fill="#a9e4ec" stroke="#2f7484" stroke-width=".7">${[[24, 214, 0], [54, 206, 1.1], [206, 210, 0.5], [236, 204, 1.7], [12, 190, 2.1], [248, 186, 2.6]].map(([x, y, t]) => `<path style="animation-delay:-${t}s" d="M${x} ${y}q-3.4 -8 0 -11q3.4 3 0 11Z"/>`).join('')}</g>
</g></svg>`;
    return s.replace(/(id="|url\(#)P/g, `$1${p}`);
  }
  function tao(khung, o = {}) {
    khung.insertAdjacentHTML('beforeend', svg('fe' + (++dem) + '-')); const el = khung.lastElementChild;
    const ins = { el, bc: 'trangTrong', hen: 0 };
    ins.bieuCam = (ten) => {
      const b = BIEU_CAM[ten] || BIEU_CAM.trangTrong; ins.bc = BIEU_CAM[ten] ? ten : 'trangTrong';
      const bat = new Set(['may:' + b.may, 'mat:' + b.mat, 'mieng:' + b.mieng, b.nuoc && 'nuoc']);
      el.querySelectorAll('[data-v]').forEach((g) => { g.style.display = bat.has(g.dataset.v) ? '' : 'none'; });
    };
    ins.noi = (bat) => { clearInterval(ins.hen); el.classList.remove('fe-ha'); if (bat) { let k = 0; ins.hen = setInterval(() => el.classList.toggle('fe-ha', ++k % 2 === 1), 130); } };
    ins.ri = (muc) => { el.classList.toggle('fe-khoi', !muc); };
    ins.bieuCam(o.bc || 'trangTrong'); ins.ri(o.ri === undefined ? 1 : o.ri); tatCa.push(ins); return ins;
  }
  return { tao, BIEU_CAM, tatCa };
})();
