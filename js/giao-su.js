/* PHÒNG HÓA BÙM! — GIÁO SƯ MR. VINH MESSI (nhân vật hư cấu, vẽ bằng SVG)
   Da nâu rám nắng, tóc đen vuốt, kính bảo hộ trên trán, áo blouse trắng khoác ngoài áo sọc xanh trắng.
   Một hàm tao(container) dựng một bản vẽ; có 15 biểu cảm và 13 kiểu "biến hình" (từ thuốc hư cấu). */
const GiaoSu = (() => {
  const DA = '#b06b3b', DA_TOI = '#8a4f28', DA_SANG = '#c98a58', TOC = '#1f1517', MUC = '#2b1a4a';
  let dem = 0;
  const tatCa = [];

  /* Mỗi biểu cảm = lông mày + mắt + miệng + phần thêm */
  const BIEU_CAM = {
    binhThuong: { ten: 'Bình thường', may: 'ngang', mat: 'tron', mieng: 'mim', them: [] },
    vui: { ten: 'Vui', may: 'cao', mat: 'cong', mieng: 'cuoi', them: ['ma-hong'] },
    cuoiLon: { ten: 'Cười ngặt nghẽo', may: 'cao', mat: 'nham', mieng: 'ha', them: ['ma-hong', 'nuoc-mat-cuoi'] },
    gian: { ten: 'Giận', may: 'chau', mat: 'nho', mieng: 'meo', them: ['do-mat', 'gan-tuc'] },
    bocHoa: { ten: 'Bốc hỏa', may: 'chau', mat: 'lua', mieng: 'gao', them: ['do-mat2', 'gan-tuc', 'khoi-tai'] },
    ngacNhien: { ten: 'Ngạc nhiên', may: 'vut', mat: 'to', mieng: 'o', them: [] },
    soHai: { ten: 'Sợ hãi', may: 'lo', mat: 'hoang', mieng: 'run', them: ['mo-hoi', 'tai-xanh'] },
    buon: { ten: 'Buồn', may: 'lo', mat: 'tron', mieng: 'tre', them: [] },
    khoc: { ten: 'Khóc', may: 'lo', mat: 'nham', mieng: 'tre', them: ['nuoc-mat'] },
    nghiNgo: { ten: 'Nghi ngờ', may: 'lech', mat: 'nheo', mieng: 'lech', them: [] },
    meMan: { ten: 'Mê mẩn', may: 'cao', mat: 'sao', mieng: 'cuoi', them: ['ma-hong', 'lap-lanh'] },
    ngai: { ten: 'Ngượng', may: 'lo', mat: 'liec', mieng: 'song', them: ['ma-hong2', 'mo-hoi'] },
    choang: { ten: 'Choáng váng', may: 'lech', mat: 'xoay', mieng: 'song', them: ['sao-quay'] },
    ngu: { ten: 'Ngủ gật', may: 'ngang', mat: 'nham-ngang', mieng: 'nho', them: ['zzz'] },
    tuHao: { ten: 'Tự hào', may: 'cao', mat: 'nham', mieng: 'mim', them: ['lap-lanh'] }
  };
  const BIEN_HINH = ['coBap', 'khongLo', 'tiHon', 'tangHinh', 'bay', 'tocAfro', 'tocCauVong', 'phatSang', 'meoTai', 'rauDai', 'dongBang', 'nhayMua', 'thongMinh', 'giongChuot'];


  /* đợt 6: đổi chất liệu (không đổi hình): mực nâu nét mảnh, da và áo chuyển sắc, nét gạch bóng kiểu bản khắc */
  function chatLieu(s, p) {
    s = s.replace(/#2b1a4a/g, '#35200f')
      .replace(/(stroke="#35200f"[^>]*?stroke-width=")([\d.]+)(")/g, (m, a, w, b) => a + (+w >= 20 ? +w - 2.5 : +(w * 0.62).toFixed(2)) + b)
      .replace(/(stroke="#fff" stroke-width="20")/g, 'stroke="#eadfc6" stroke-width="20"');
    s = s.replace(/fill="#b06b3b"/g, `fill="url(#${p}da)"`)
      .replace(/(L112 320 L36 320 Z" fill=")#fff/, `$1url(#${p}vai)`).replace(/(L128 320 L204 320 Z" fill=")#fff/, `$1url(#${p}vai)`);
    s = s.replace(/<rect x="(86|124)" y="74" width="30" height="22" rx="9"[^>]*\/>/g, (m, x) =>
      `<rect x="${x}" y="74" width="30" height="22" rx="9" fill="url(#${p}kinh)" stroke="#35200f" stroke-width="5.4"/><rect x="${x}" y="74" width="30" height="22" rx="9" fill="none" stroke="#c99a45" stroke-width="2.8"/><path d="M${+x + 6} 90 L${+x + 15} 78 M${+x + 12} 92 L${+x + 17} 86" stroke="#fff8e6" stroke-width="2" stroke-linecap="round" opacity=".8"/>`);
    const dau = s.indexOf('>', s.indexOf('<svg')) + 1;
    const dn = `<defs>
  <radialGradient id="${p}da" cx=".38" cy=".34" r=".78"><stop offset="0" stop-color="#d79a66"/><stop offset=".55" stop-color="#b06b3b"/><stop offset="1" stop-color="#6f3a1c"/></radialGradient>
  <linearGradient id="${p}vai" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#a8977c"/><stop offset=".28" stop-color="#eee3ca"/><stop offset=".62" stop-color="#fbf3de"/><stop offset="1" stop-color="#c4ae8a"/></linearGradient>
  <linearGradient id="${p}kinh" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d6ecec"/><stop offset=".5" stop-color="#7fa9b4"/><stop offset="1" stop-color="#3f6470"/></linearGradient>
  <pattern id="${p}gach" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><path d="M0 0V5" stroke="#4a2e16" stroke-width="1" opacity=".5"/></pattern>
</defs>`;
    return s.slice(0, dau) + dn + s.slice(dau);
  }
  function svg(p) { return chatLieu(svgGoc(p), p); }

  function svgGoc(p) {
    const v = (k, s) => `data-v="${k}" style="display:none"`;
    return `<svg class="gs" viewBox="0 0 240 320" role="img" aria-label="Giáo sư Mr. Vinh Messi">
<defs>
  <linearGradient id="${p}cv" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff2a4a"/><stop offset=".2" stop-color="#ff8a1f"/><stop offset=".4" stop-color="#ffd23f"/><stop offset=".6" stop-color="#8be33d"/><stop offset=".8" stop-color="#2ec4f1"/><stop offset="1" stop-color="#7b5cff"/></linearGradient>
  <radialGradient id="${p}sang"><stop offset="0" stop-color="#fff6a0" stop-opacity=".95"/><stop offset="1" stop-color="#ffd23f" stop-opacity="0"/></radialGradient>
  <pattern id="${p}soc" width="14" height="10" patternUnits="userSpaceOnUse"><rect width="14" height="10" fill="#efe6d0"/><rect width="7" height="10" fill="#7fa3b8"/></pattern>
</defs>
<g class="gs-sang"><circle cx="120" cy="170" r="150" fill="url(#${p}sang)"/></g>
<g class="gs-canh"><path d="M64 214 Q14 170 22 132 Q44 160 70 196 Z M176 214 Q226 170 218 132 Q196 160 170 196 Z" fill="#fff" stroke="${MUC}" stroke-width="3"/></g>
<g class="gs-nguoi">
  <!-- thân -->
  <g class="ao-trong"><path d="M66 214 Q120 190 174 214 L196 320 L44 320 Z" fill="url(#${p}soc)" stroke="${MUC}" stroke-width="3.5"/></g>
  <g class="nguc-co" style="display:none">
    <path d="M52 220 Q120 186 188 220 L206 320 L34 320 Z" fill="${DA}" stroke="${MUC}" stroke-width="3.5"/>
    <path d="M80 236 Q100 226 118 238 Q116 262 96 264 Q78 260 80 236 Z M160 236 Q140 226 122 238 Q124 262 144 264 Q162 260 160 236 Z" fill="${DA_SANG}" stroke="${DA_TOI}" stroke-width="2.5"/>
    <path d="M104 276 H136 M106 292 H134 M108 306 H132 M120 270 V318" stroke="${DA_TOI}" stroke-width="2.5" fill="none"/>
  </g>
  <g class="ao-blouse">
    <path d="M60 214 Q84 204 100 210 L112 320 L36 320 Z" fill="#fff" stroke="${MUC}" stroke-width="3.5"/>
    <path d="M180 214 Q156 204 140 210 L128 320 L204 320 Z" fill="#fff" stroke="${MUC}" stroke-width="3.5"/>
    <path d="M100 210 L92 246 L108 260 M140 210 L148 246 L132 260" fill="none" stroke="${MUC}" stroke-width="3"/>
    <rect x="137" y="262" width="44" height="18" rx="3" fill="#d9b25e" stroke="${MUC}" stroke-width="2.5"/>
    <text x="159" y="274" text-anchor="middle" font-family="Cormorant Garamond, Georgia, serif" font-weight="700" font-size="7.8" textLength="39" lengthAdjust="spacingAndGlyphs" fill="${MUC}">MR. VINH MESSI</text>
    <path d="M56 270 H86 V296 H56 Z" fill="none" stroke="${MUC}" stroke-width="2.5"/>
    <path d="M62 270 V258 M70 270 V254 M78 270 V260" stroke="#ff4f8b" stroke-width="3.5" stroke-linecap="round"/><path d="M70 270 V254" stroke="#2ec4f1" stroke-width="3.5" stroke-linecap="round"/>
  </g>
  <g class="ao-bong" pointer-events="none"><path d="M60 214 Q72 210 80 211 Q62 250 66 320 L36 320 Z M180 214 Q172 211 166 211 Q186 250 184 320 L204 320 Z M100 212 L92 246 L108 260 L103 232 Z M140 212 L148 246 L132 260 L137 232 Z" fill="url(#${p}gach)"/></g>
  <!-- tay thường: buông xuống -->
  <g class="tay-xuong">
    <path d="M62 218 Q40 250 46 300" fill="none" stroke="${MUC}" stroke-width="26" stroke-linecap="round"/><path d="M62 218 Q40 250 46 300" fill="none" stroke="#fff" stroke-width="20" stroke-linecap="round"/>
    <circle cx="46" cy="306" r="11" fill="${DA}" stroke="${MUC}" stroke-width="3"/>
  </g>
  <!-- tay chỉ trỏ (khi mắng) -->
  <g class="tay-chi">
    <path d="M178 218 Q206 190 198 150" fill="none" stroke="${MUC}" stroke-width="26" stroke-linecap="round"/><path d="M178 218 Q206 190 198 150" fill="none" stroke="#fff" stroke-width="20" stroke-linecap="round"/>
    <circle cx="198" cy="142" r="12" fill="${DA}" stroke="${MUC}" stroke-width="3"/><rect x="193" y="112" width="9" height="26" rx="4.5" fill="${DA}" stroke="${MUC}" stroke-width="3"/>
  </g>
  <g class="tay-xuong2">
    <path d="M178 218 Q200 250 194 300" fill="none" stroke="${MUC}" stroke-width="26" stroke-linecap="round"/><path d="M178 218 Q200 250 194 300" fill="none" stroke="#fff" stroke-width="20" stroke-linecap="round"/>
    <circle cx="194" cy="306" r="11" fill="${DA}" stroke="${MUC}" stroke-width="3"/>
  </g>
  <!-- tay cơ bắp (thuốc hư cấu) -->
  <g class="tay-co" style="display:none">
    <path d="M58 222 Q18 214 14 168 Q12 140 34 128 Q52 122 58 140 Q50 160 62 176 Q80 168 84 196 Z" fill="${DA}" stroke="${MUC}" stroke-width="3.5"/>
    <path d="M24 160 Q34 140 52 150" fill="none" stroke="${DA_TOI}" stroke-width="3"/><circle cx="40" cy="126" r="15" fill="${DA}" stroke="${MUC}" stroke-width="3.5"/>
    <path d="M182 222 Q222 214 226 168 Q228 140 206 128 Q188 122 182 140 Q190 160 178 176 Q160 168 156 196 Z" fill="${DA}" stroke="${MUC}" stroke-width="3.5"/>
    <path d="M216 160 Q206 140 188 150" fill="none" stroke="${DA_TOI}" stroke-width="3"/><circle cx="200" cy="126" r="15" fill="${DA}" stroke="${MUC}" stroke-width="3.5"/>
    <path d="M52 206 l6 -8 l5 9 l6 -9 l5 8 M188 206 l-6 -8 l-5 9 l-6 -9 l-5 8" fill="none" stroke="#fff" stroke-width="4"/>
    <path d="M30 186 l8 3 M28 176 l9 0 M210 186 l-8 3 M212 176 l-9 0" stroke="#ffd23f" stroke-width="3" stroke-linecap="round"/>
  </g>
  <rect x="106" y="188" width="28" height="26" fill="${DA}" stroke="${MUC}" stroke-width="3"/>
  <!-- râu dài (thuốc) -->
  <g class="rau-dai" style="display:none"><path d="M86 160 Q90 250 120 290 Q150 250 154 160 Q138 178 120 176 Q102 178 86 160 Z" fill="${TOC}" stroke="${MUC}" stroke-width="3"/><path d="M106 200 Q112 240 120 270 M134 200 Q128 240 120 270" stroke="#4a3a3c" stroke-width="2" fill="none"/></g>
  <!-- đầu -->
  <g class="gs-dau">
    <g class="tai-meo" style="display:none"><path d="M70 74 L64 22 L104 56 Z M170 74 L176 22 L136 56 Z" fill="${TOC}" stroke="${MUC}" stroke-width="3"/><path d="M74 64 L70 36 L94 56 Z M166 64 L170 36 L146 56 Z" fill="#ff9ab8"/></g>
    <circle cx="70" cy="128" r="12" fill="${DA}" stroke="${MUC}" stroke-width="3"/><circle cx="170" cy="128" r="12" fill="${DA}" stroke="${MUC}" stroke-width="3"/>
    <path d="M70 124 Q66 128 70 132 M170 124 Q174 128 170 132" stroke="${DA_TOI}" stroke-width="2.5" fill="none"/>
    <ellipse cx="120" cy="124" rx="51" ry="58" fill="${DA}" stroke="${MUC}" stroke-width="4"/>
    <path d="M76 150 Q84 176 120 182 Q156 176 164 150 Q150 170 120 172 Q90 170 76 150 Z" fill="${DA_TOI}" opacity=".28"/>
    <ellipse class="do-mat" cx="120" cy="124" rx="49" ry="56" fill="#ff3020" opacity=".22" style="display:none"/>
    <ellipse class="do-mat2" cx="120" cy="124" rx="49" ry="56" fill="#ff2010" opacity=".42" style="display:none"/>
    <ellipse class="tai-xanh" cx="120" cy="110" rx="46" ry="36" fill="#7fd0ff" opacity=".25" style="display:none"/>
    <!-- tóc -->
    <g class="toc-thuong"><path d="M70 104 Q64 62 96 50 Q104 30 132 36 Q160 34 170 64 Q176 82 170 104 Q166 84 156 78 Q146 70 126 76 Q138 62 130 56 Q118 70 96 74 Q80 80 70 104 Z" fill="${TOC}" stroke="${MUC}" stroke-width="3"/><path d="M84 66 Q100 50 122 46 M92 70 Q112 60 124 50 M134 44 Q154 48 163 68 M142 54 Q158 62 166 84 M74 90 Q76 76 86 68" stroke="#6a4a3c" stroke-width="1.5" fill="none" stroke-linecap="round"/></g>
    <g class="toc-afro" style="display:none"><path d="M60 112 Q22 96 36 60 Q30 22 70 18 Q92 -6 124 8 Q160 -4 178 22 Q214 30 204 66 Q222 96 180 112 Q170 76 120 72 Q72 76 60 112 Z" class="toc-afro-to" fill="${TOC}" stroke="${MUC}" stroke-width="3"/></g>
    <!-- kính bảo hộ trên trán -->
    <path d="M72 88 Q120 78 168 88" stroke="${MUC}" stroke-width="5" fill="none"/>
    <rect x="86" y="74" width="30" height="22" rx="9" fill="#9be8ff" stroke="${MUC}" stroke-width="3.5"/><rect x="124" y="74" width="30" height="22" rx="9" fill="#9be8ff" stroke="${MUC}" stroke-width="3.5"/>
    <path d="M92 80 l8 -3 M130 80 l8 -3" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
    <!-- lông mày -->
    <g ${v('may:ngang')}><path d="M88 106 h22 M130 106 h22" stroke="${TOC}" stroke-width="6" stroke-linecap="round"/></g>
    <g ${v('may:cao')}><path d="M88 102 q11 -8 22 -2 M130 100 q11 -6 22 2" stroke="${TOC}" stroke-width="6" fill="none" stroke-linecap="round"/></g>
    <g ${v('may:chau')}><path d="M86 100 L110 110 M154 100 L130 110" stroke="${TOC}" stroke-width="7" stroke-linecap="round"/></g>
    <g ${v('may:vut')}><path d="M88 96 q11 -10 22 -4 M130 92 q11 -6 22 4" stroke="${TOC}" stroke-width="6" fill="none" stroke-linecap="round"/></g>
    <g ${v('may:lo')}><path d="M88 108 L110 100 M152 108 L130 100" stroke="${TOC}" stroke-width="6" stroke-linecap="round"/></g>
    <g ${v('may:lech')}><path d="M88 108 h22 M130 96 q11 -6 22 2" stroke="${TOC}" stroke-width="6" fill="none" stroke-linecap="round"/></g>
    <!-- mắt -->
    <g ${v('mat:tron')}><ellipse cx="100" cy="120" rx="9" ry="10" fill="#fff" stroke="${MUC}" stroke-width="3"/><ellipse cx="140" cy="120" rx="9" ry="10" fill="#fff" stroke="${MUC}" stroke-width="3"/><circle cx="101" cy="122" r="4.5" fill="${MUC}"/><circle cx="141" cy="122" r="4.5" fill="${MUC}"/><circle cx="103" cy="120" r="1.5" fill="#fff"/><circle cx="143" cy="120" r="1.5" fill="#fff"/></g>
    <g ${v('mat:cong')}><path d="M90 124 q10 -12 20 0 M130 124 q10 -12 20 0" stroke="${MUC}" stroke-width="4.5" fill="none" stroke-linecap="round"/></g>
    <g ${v('mat:nham')}><path d="M90 120 q10 10 20 0 M130 120 q10 10 20 0" stroke="${MUC}" stroke-width="4.5" fill="none" stroke-linecap="round"/></g>
    <g ${v('mat:nham-ngang')}><path d="M90 122 h20 M130 122 h20" stroke="${MUC}" stroke-width="4.5" stroke-linecap="round"/></g>
    <g ${v('mat:nho')}><ellipse cx="100" cy="121" rx="8" ry="6" fill="#fff" stroke="${MUC}" stroke-width="3"/><ellipse cx="140" cy="121" rx="8" ry="6" fill="#fff" stroke="${MUC}" stroke-width="3"/><circle cx="100" cy="122" r="3" fill="${MUC}"/><circle cx="140" cy="122" r="3" fill="${MUC}"/></g>
    <g ${v('mat:lua')}><ellipse cx="100" cy="121" rx="9" ry="8" fill="#fff" stroke="${MUC}" stroke-width="3"/><ellipse cx="140" cy="121" rx="9" ry="8" fill="#fff" stroke="${MUC}" stroke-width="3"/><path d="M96 126 q4 -12 4 -6 q2 -8 4 6 Z M136 126 q4 -12 4 -6 q2 -8 4 6 Z" fill="#ff5a1a"/></g>
    <g ${v('mat:to')}><circle cx="100" cy="120" r="13" fill="#fff" stroke="${MUC}" stroke-width="3"/><circle cx="140" cy="120" r="13" fill="#fff" stroke="${MUC}" stroke-width="3"/><circle cx="100" cy="120" r="5" fill="${MUC}"/><circle cx="140" cy="120" r="5" fill="${MUC}"/></g>
    <g ${v('mat:hoang')}><circle cx="100" cy="120" r="12" fill="#fff" stroke="${MUC}" stroke-width="3"/><circle cx="140" cy="120" r="12" fill="#fff" stroke="${MUC}" stroke-width="3"/><circle cx="100" cy="120" r="2.4" fill="${MUC}"/><circle cx="140" cy="120" r="2.4" fill="${MUC}"/></g>
    <g ${v('mat:nheo')}><path d="M90 122 h20" stroke="${MUC}" stroke-width="4.5" stroke-linecap="round"/><ellipse cx="140" cy="120" rx="9" ry="10" fill="#fff" stroke="${MUC}" stroke-width="3"/><circle cx="137" cy="121" r="4.5" fill="${MUC}"/></g>
    <g ${v('mat:sao')}><path d="M100 108 l3.5 7.5 8 1 -6 5.5 1.5 8 -7 -4 -7 4 1.5 -8 -6 -5.5 8 -1 Z M140 108 l3.5 7.5 8 1 -6 5.5 1.5 8 -7 -4 -7 4 1.5 -8 -6 -5.5 8 -1 Z" fill="#ffd23f" stroke="${MUC}" stroke-width="2.5"/></g>
    <g ${v('mat:liec')}><ellipse cx="100" cy="120" rx="9" ry="10" fill="#fff" stroke="${MUC}" stroke-width="3"/><ellipse cx="140" cy="120" rx="9" ry="10" fill="#fff" stroke="${MUC}" stroke-width="3"/><circle cx="94" cy="123" r="4.5" fill="${MUC}"/><circle cx="134" cy="123" r="4.5" fill="${MUC}"/></g>
    <g ${v('mat:xoay')}><path d="M100 120 m-1 0 a2 2 0 1 1 3 1 a5 5 0 1 1 -8 -3 a8 8 0 1 1 13 6 M140 120 m-1 0 a2 2 0 1 1 3 1 a5 5 0 1 1 -8 -3 a8 8 0 1 1 13 6" stroke="${MUC}" stroke-width="3" fill="none"/></g>
    <!-- mũi -->
    <path d="M116 128 Q112 142 118 145 Q124 147 127 142" fill="none" stroke="${DA_TOI}" stroke-width="3.5" stroke-linecap="round"/>
    <!-- miệng -->
    <g class="gs-mieng">
      <g ${v('mieng:mim')}><path d="M104 158 Q120 168 136 158" stroke="${MUC}" stroke-width="4" fill="none" stroke-linecap="round"/></g>
      <g ${v('mieng:cuoi')}><path d="M100 154 Q120 178 140 154 Z" fill="#7a0016" stroke="${MUC}" stroke-width="3.5" stroke-linejoin="round"/><path d="M104 156 H136 L134 161 H106 Z" fill="#fff"/></g>
      <g ${v('mieng:ha')}><path d="M98 152 Q120 192 142 152 Z" fill="#7a0016" stroke="${MUC}" stroke-width="3.5" stroke-linejoin="round"/><path d="M102 154 H138 L136 160 H104 Z" fill="#fff"/><ellipse cx="120" cy="172" rx="10" ry="5" fill="#ff6b9a"/></g>
      <g ${v('mieng:meo')}><path d="M104 166 Q112 156 120 162 Q128 156 136 166" stroke="${MUC}" stroke-width="4" fill="none" stroke-linecap="round"/></g>
      <g ${v('mieng:gao')}><rect x="100" y="152" width="40" height="20" rx="8" fill="#7a0016" stroke="${MUC}" stroke-width="3.5"/><path d="M102 155 H138 M102 169 H138" stroke="#fff" stroke-width="4"/></g>
      <g ${v('mieng:o')}><ellipse cx="120" cy="162" rx="8" ry="10" fill="#7a0016" stroke="${MUC}" stroke-width="3.5"/></g>
      <g ${v('mieng:run')}><path d="M102 162 l5 -4 l5 4 l5 -4 l5 4 l5 -4 l5 4 l5 -4" stroke="${MUC}" stroke-width="3.5" fill="none" stroke-linejoin="round"/></g>
      <g ${v('mieng:tre')}><path d="M104 166 Q120 154 136 166" stroke="${MUC}" stroke-width="4" fill="none" stroke-linecap="round"/></g>
      <g ${v('mieng:lech')}><path d="M106 162 Q122 160 136 154" stroke="${MUC}" stroke-width="4" fill="none" stroke-linecap="round"/></g>
      <g ${v('mieng:song')}><path d="M104 162 q4 -5 8 0 t8 0 t8 0 t8 0" stroke="${MUC}" stroke-width="3.5" fill="none" stroke-linecap="round"/></g>
      <g ${v('mieng:nho')}><ellipse cx="120" cy="162" rx="5" ry="3" fill="#7a0016" stroke="${MUC}" stroke-width="2.5"/></g>
      <g class="mieng-noi" style="display:none"><ellipse cx="120" cy="161" rx="12" ry="8" fill="#7a0016" stroke="${MUC}" stroke-width="3.5"/><ellipse cx="120" cy="165" rx="6" ry="2.5" fill="#ff6b9a"/></g>
    </g>
    <!-- phần thêm -->
    <g ${v('them:ma-hong')}><ellipse cx="88" cy="142" rx="10" ry="5" fill="#ff6b6b" opacity=".45"/><ellipse cx="152" cy="142" rx="10" ry="5" fill="#ff6b6b" opacity=".45"/></g>
    <g ${v('them:ma-hong2')}><ellipse cx="88" cy="140" rx="13" ry="7" fill="#ff4f6b" opacity=".6"/><ellipse cx="152" cy="140" rx="13" ry="7" fill="#ff4f6b" opacity=".6"/><path d="M82 138 l4 4 M88 137 l4 4 M146 138 l4 4 M152 137 l4 4" stroke="#c0203a" stroke-width="1.6"/></g>
    <g ${v('them:gan-tuc')}><path d="M150 80 q6 6 0 12 M158 80 q-6 6 0 12 M146 86 h16" stroke="#ff2a4a" stroke-width="3.5" fill="none" stroke-linecap="round" transform="translate(6 -6)"/></g>
    <g ${v('them:khoi-tai')}><g class="khoi-bay"><circle cx="58" cy="116" r="8" fill="#fff" stroke="${MUC}" stroke-width="2"/><circle cx="48" cy="100" r="6" fill="#fff" stroke="${MUC}" stroke-width="2"/><circle cx="182" cy="116" r="8" fill="#fff" stroke="${MUC}" stroke-width="2"/><circle cx="192" cy="100" r="6" fill="#fff" stroke="${MUC}" stroke-width="2"/></g></g>
    <g ${v('them:mo-hoi')}><path d="M160 92 q8 12 0 16 q-8 -4 0 -16 Z" fill="#7fd0ff" stroke="${MUC}" stroke-width="2"/></g>
    <g ${v('them:nuoc-mat')}><path class="giot-roi" d="M94 128 q-4 14 -2 30 M146 128 q4 14 2 30" stroke="#5ab8ff" stroke-width="6" fill="none" stroke-linecap="round"/></g>
    <g ${v('them:nuoc-mat-cuoi')}><path d="M86 118 q-6 4 -4 10 M154 118 q6 4 4 10" stroke="#5ab8ff" stroke-width="4" fill="none" stroke-linecap="round"/></g>
    <g ${v('them:sao-quay')}><g class="quay"><path d="M120 46 l3 6 6 1 -5 4 1 6 -5 -3 -5 3 1 -6 -5 -4 6 -1 Z" fill="#ffd23f" stroke="${MUC}" stroke-width="2" transform="translate(-50 10)"/><path d="M120 46 l3 6 6 1 -5 4 1 6 -5 -3 -5 3 1 -6 -5 -4 6 -1 Z" fill="#ffd23f" stroke="${MUC}" stroke-width="2" transform="translate(50 10)"/><path d="M120 46 l3 6 6 1 -5 4 1 6 -5 -3 -5 3 1 -6 -5 -4 6 -1 Z" fill="#ffd23f" stroke="${MUC}" stroke-width="2" transform="translate(0 -14)"/></g></g>
    <g ${v('them:zzz')}><text class="zzz" x="168" y="70" font-family="Baloo 2, sans-serif" font-weight="800" font-size="22" fill="#7b5cff" stroke="#fff" stroke-width="1">Z z z</text></g>
    <g ${v('them:lap-lanh')}><g class="nhay"><path d="M60 70 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3 Z M184 64 l2.5 6 6 2.5 -6 2.5 -2.5 6 -2.5 -6 -6 -2.5 6 -2.5 Z" fill="#ffd23f" stroke="${MUC}" stroke-width="1.5"/></g></g>
    <!-- biến hình trên đầu -->
    <g class="bong-den" style="display:none"><circle cx="120" cy="22" r="16" fill="#ffe14a" stroke="${MUC}" stroke-width="3"/><rect x="112" y="36" width="16" height="10" fill="#9aa3ad" stroke="${MUC}" stroke-width="2.5"/><path d="M98 10 l-8 -6 M142 10 l8 -6 M120 0 v-6" stroke="#ffd23f" stroke-width="3" stroke-linecap="round"/></g>
    <g class="kinh-to" style="display:none"><circle cx="100" cy="120" r="17" fill="rgba(200,240,255,.35)" stroke="${MUC}" stroke-width="4"/><circle cx="140" cy="120" r="17" fill="rgba(200,240,255,.35)" stroke="${MUC}" stroke-width="4"/><path d="M117 120 h6" stroke="${MUC}" stroke-width="4"/></g>
  </g>
</g>
<g class="bang" style="display:none"><rect x="22" y="20" width="196" height="300" rx="18" fill="#bfefff" opacity=".55" stroke="#5ab8ff" stroke-width="4"/><path d="M40 40 l30 30 M180 60 l20 20 M60 260 l24 -24" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/></g>
</svg>`;
  }

  function tao(khung, o = {}) {
    const p = 'gs' + (++dem) + '-';
    khung.insertAdjacentHTML('beforeend', svg(p));
    const el = khung.querySelector('svg.gs:last-of-type');
    const ins = { el, bc: 'binhThuong', bh: new Set(), hen: {}, noiId: null };
    ins.bieuCam = (ten) => {
      const b = BIEU_CAM[ten] || BIEU_CAM.binhThuong; ins.bc = BIEU_CAM[ten] ? ten : 'binhThuong';
      el.dataset.bc = ins.bc;
      const bat = new Set(['may:' + b.may, 'mat:' + b.mat, 'mieng:' + b.mieng, ...b.them.map((t) => 'them:' + t)]);
      el.querySelectorAll('[data-v]').forEach((g) => { g.style.display = bat.has(g.dataset.v) ? '' : 'none'; });
      ['do-mat', 'do-mat2', 'tai-xanh'].forEach((c) => { const g = el.querySelector('.' + c); if (g) g.style.display = b.them.includes(c) ? '' : 'none'; });
      const mang = ins.bc === 'gian' || ins.bc === 'bocHoa';
      el.querySelector('.tay-chi').style.display = mang && !ins.bh.has('coBap') ? '' : 'none';
      el.querySelector('.tay-xuong2').style.display = mang || ins.bh.has('coBap') ? 'none' : '';
      if (o.ghi) o.ghi(ins.bc);
    };
    ins.noi = (bat) => {
      clearInterval(ins.noiId);
      const m = el.querySelector('.mieng-noi');
      if (!bat) { m.style.display = 'none'; ins.bieuCam(ins.bc); return; }
      let k = 0;
      ins.noiId = setInterval(() => {
        k++; const mo = k % 2 === 0;
        m.style.display = mo ? '' : 'none';
        el.querySelectorAll('.gs-mieng [data-v]').forEach((g) => { g.style.display = !mo && g.dataset.v === 'mieng:' + BIEU_CAM[ins.bc].mieng ? '' : 'none'; });
      }, 120);
    };
    ins.apBienHinh = () => {
      BIEN_HINH.forEach((t) => el.classList.toggle('bh-' + t, ins.bh.has(t)));
      const co = ins.bh.has('coBap');
      el.querySelector('.tay-co').style.display = co ? '' : 'none';
      el.querySelector('.nguc-co').style.display = co ? '' : 'none';
      el.querySelector('.ao-trong').style.display = co ? 'none' : '';
      el.querySelector('.ao-blouse').style.opacity = co ? '0' : '1';
      el.querySelector('.tay-xuong').style.display = co ? 'none' : '';
      el.querySelector('.toc-afro').style.display = ins.bh.has('tocAfro') || ins.bh.has('tocCauVong') ? '' : 'none';
      el.querySelector('.toc-thuong').style.display = ins.bh.has('tocAfro') || ins.bh.has('tocCauVong') ? 'none' : '';
      el.querySelector('.toc-afro-to').setAttribute('fill', ins.bh.has('tocCauVong') ? `url(#${p}cv)` : TOC);
      el.querySelector('.tai-meo').style.display = ins.bh.has('meoTai') ? '' : 'none';
      el.querySelector('.rau-dai').style.display = ins.bh.has('rauDai') ? '' : 'none';
      el.querySelector('.bang').style.display = ins.bh.has('dongBang') ? '' : 'none';
      el.querySelector('.bong-den').style.display = ins.bh.has('thongMinh') ? '' : 'none';
      el.querySelector('.kinh-to').style.display = ins.bh.has('thongMinh') ? '' : 'none';
      ins.bieuCam(ins.bc);
    };
    ins.bienHinh = (ten, giay, xong) => {
      ins.bh.add(ten); ins.apBienHinh();
      clearTimeout(ins.hen[ten]);
      if (giay) ins.hen[ten] = setTimeout(() => { ins.bh.delete(ten); ins.apBienHinh(); xong && xong(ten); }, giay * 1000);
    };
    ins.xoaBienHinh = () => { Object.values(ins.hen).forEach(clearTimeout); ins.hen = {}; ins.bh.clear(); ins.apBienHinh(); };
    ins.bieuCam('binhThuong'); ins.apBienHinh();
    tatCa.push(ins);
    return ins;
  }
  return { tao, BIEU_CAM, BIEN_HINH, tatCa };
})();
