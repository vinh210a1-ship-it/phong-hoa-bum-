/* PHÒNG HÓA BÙM! — LIKO RONALDO: cậu bé mũm mĩm học cờ vua trong phòng Mr. Vinh Messi (nhân vật hư cấu).
   Cùng kiểu dùng với GiaoSu: Liko.tao(khung) → {el, bc, bh, bieuCam, noi, bienHinh, xoaBienHinh} */
const Liko = (() => {
  const MUC = '#2b1a4a', DA = '#ffe3cf', DA_TOI = '#f5c4a6', TOC = '#7a4a26';
  const BIEU_CAM = {
    binhThuong: { ten: 'Bình thường', may: 'ngang', mat: 'tron', mieng: 'mim', them: [] },
    vui: { ten: 'Vui', may: 'cao', mat: 'cong', mieng: 'cuoi', them: ['ma-hong'] },
    cuoiLon: { ten: 'Cười khanh khách', may: 'cao', mat: 'nham', mieng: 'ha', them: ['ma-hong'] },
    ngacNhien: { ten: 'Ngạc nhiên', may: 'cao', mat: 'to', mieng: 'o', them: [] },
    buon: { ten: 'Buồn', may: 'lo', mat: 'tron', mieng: 'tre', them: [] },
    khoc: { ten: 'Mếu máo', may: 'lo', mat: 'nham', mieng: 'meu', them: ['nuoc-mat'] },
    them: { ten: 'Thèm ăn', may: 'cao', mat: 'sao', mieng: 'ha', them: ['nuoc-dai'] },
    nghiNgo: { ten: 'Nghi ngờ', may: 'lech', mat: 'nheo', mieng: 'lech', them: [] },
    soHai: { ten: 'Sợ hãi', may: 'lo', mat: 'to', mieng: 'meu', them: ['mo-hoi'] },
    tuHao: { ten: 'Tự hào', may: 'cao', mat: 'nham', mieng: 'cuoi', them: ['lap-lanh'] },
    ngai: { ten: 'Ngượng', may: 'lo', mat: 'liec', mieng: 'mim', them: ['ma-hong2'] },
    suyNghi: { ten: 'Suy nghĩ nước cờ', may: 'lech', mat: 'liec', mieng: 'lech', them: ['hoi'] },
    an: { ten: 'Nhai nhồm nhoàm', may: 'cao', mat: 'nham', mieng: 'nhai', them: ['ma-hong'] },
    tucGian: { ten: 'Phụng phịu', may: 'chau', mat: 'nheo', mieng: 'phung', them: ['ma-hong2'] }
  };
  let dem = 0;
  const tatCa = [];
  /* đợt 6: cùng chất liệu với thầy: mực nâu nét mảnh, da và áo chuyển sắc, màu trầm lại */
  function chatLieu(s, p) {
    s = s.replace(/#2b1a4a/g, '#35200f')
      .replace(/(stroke="#35200f"[^>]*?stroke-width=")([\d.]+)(")/g, (m, a, w, b) => a + +(w * 0.62).toFixed(2) + b)
      .replace(/fill="#ffe3cf"/g, `fill="url(#${p}da)"`)
      .replace(/fill="#ff2a4a"/g, `fill="url(#${p}ao)"`)
      .replace('font-family="Baloo 2, sans-serif" font-weight="800" font-size="30"', 'font-family="Cormorant Garamond, Georgia, serif" font-weight="700" font-size="33"');
    const dau = s.indexOf('>', s.indexOf('<svg')) + 1;
    return s.slice(0, dau) + `<defs>
  <radialGradient id="${p}da" cx=".38" cy=".34" r=".8"><stop offset="0" stop-color="#fdeadb"/><stop offset=".62" stop-color="#f2cdae"/><stop offset="1" stop-color="#c48f6c"/></radialGradient>
  <linearGradient id="${p}ao" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6e1c14"/><stop offset=".35" stop-color="#b23a28"/><stop offset=".65" stop-color="#bd4430"/><stop offset="1" stop-color="#75201a"/></linearGradient>
</defs>` + s.slice(dau);
  }
  function svg(p) { return chatLieu(svgGoc(p), p); }
  function svgGoc(p) {
    const v = (k) => `data-v="${k}" style="display:none"`;
    return `<svg class="gs liko" viewBox="0 0 200 240" role="img" aria-label="Liko Ronaldo">
<defs><radialGradient id="${p}sang"><stop offset="0" stop-color="#fff6a0" stop-opacity=".95"/><stop offset="1" stop-color="#ffd23f" stop-opacity="0"/></radialGradient>
<linearGradient id="${p}cv" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff2a4a"/><stop offset=".3" stop-color="#ffd23f"/><stop offset=".6" stop-color="#8be33d"/><stop offset="1" stop-color="#7b5cff"/></linearGradient></defs>
<g class="gs-sang"><circle cx="100" cy="130" r="120" fill="url(#${p}sang)"/></g>
<g class="gs-canh"><path d="M48 170 Q8 140 14 104 Q34 130 56 156 Z M152 170 Q192 140 186 104 Q166 130 144 156 Z" fill="#fff" stroke="${MUC}" stroke-width="3"/></g>
<g class="gs-nguoi">
  <path d="M30 240 Q26 168 100 158 Q174 168 170 240 Z" fill="#ff2a4a" stroke="${MUC}" stroke-width="4"/>
  <path d="M84 162 L100 178 L116 162" fill="none" stroke="#fff" stroke-width="5"/>
  <text x="100" y="222" text-anchor="middle" font-family="Baloo 2, sans-serif" font-weight="800" font-size="30" fill="#fff" stroke="${MUC}" stroke-width="1.5">7</text>
  <g class="lk-tay"><ellipse cx="40" cy="214" rx="15" ry="20" fill="#ff2a4a" stroke="${MUC}" stroke-width="3.5"/><circle cx="46" cy="232" r="11" fill="${DA}" stroke="${MUC}" stroke-width="3"/><ellipse cx="160" cy="214" rx="15" ry="20" fill="#ff2a4a" stroke="${MUC}" stroke-width="3.5"/><circle cx="154" cy="232" r="11" fill="${DA}" stroke="${MUC}" stroke-width="3"/></g>
  <g class="tay-co" style="display:none"><ellipse cx="34" cy="200" rx="26" ry="30" fill="${DA_TOI}" stroke="${MUC}" stroke-width="3.5"/><ellipse cx="166" cy="200" rx="26" ry="30" fill="${DA_TOI}" stroke="${MUC}" stroke-width="3.5"/><path d="M22 196 q12 -12 24 0 M154 196 q12 -12 24 0" stroke="${MUC}" stroke-width="2.5" fill="none"/></g>
  <rect x="86" y="140" width="28" height="22" rx="8" fill="${DA}" stroke="${MUC}" stroke-width="3"/>
  <g class="rau-dai" style="display:none"><path d="M64 120 Q70 200 100 226 Q130 200 136 120 Q118 140 100 138 Q82 140 64 120 Z" fill="#c9a27a" stroke="${MUC}" stroke-width="3"/></g>
  <g class="gs-dau">
    <circle cx="44" cy="96" r="12" fill="${DA}" stroke="${MUC}" stroke-width="3"/><circle cx="156" cy="96" r="12" fill="${DA}" stroke="${MUC}" stroke-width="3"/>
    <g class="tai-meo" style="display:none"><path d="M50 66 L42 20 L82 46 Z M150 66 L158 20 L118 46 Z" fill="${TOC}" stroke="${MUC}" stroke-width="3"/><path d="M54 58 L50 34 L72 48 Z M146 58 L150 34 L128 48 Z" fill="#ffb0c8"/></g>
    <ellipse cx="100" cy="94" rx="58" ry="56" fill="${DA}" stroke="${MUC}" stroke-width="4"/>
    <ellipse cx="66" cy="112" rx="15" ry="11" fill="#ff9aa8" opacity=".5"/><ellipse cx="134" cy="112" rx="15" ry="11" fill="#ff9aa8" opacity=".5"/>
    <g class="toc-thuong"><path d="M44 84 Q40 40 82 34 Q96 22 116 32 Q156 34 158 80 Q140 58 118 56 Q120 46 108 44 Q104 56 80 56 Q60 60 44 84 Z" fill="${TOC}" stroke="${MUC}" stroke-width="3.5"/><path d="M104 32 Q108 14 124 12 Q114 22 116 34" fill="${TOC}" stroke="${MUC}" stroke-width="3"/></g>
    <g class="toc-afro" style="display:none"><path d="M40 96 Q8 80 22 50 Q18 16 56 12 Q76 -6 104 6 Q138 -4 154 18 Q188 26 178 58 Q194 84 160 96 Q152 62 100 58 Q50 62 40 96 Z" class="toc-afro-to" fill="${TOC}" stroke="${MUC}" stroke-width="3.5"/></g>
    <g ${v('may:ngang')}><path d="M66 74 h20 M114 74 h20" stroke="${MUC}" stroke-width="5" stroke-linecap="round"/></g>
    <g ${v('may:cao')}><path d="M64 70 q12 -8 22 -2 M114 68 q10 -6 22 2" stroke="${MUC}" stroke-width="5" fill="none" stroke-linecap="round"/></g>
    <g ${v('may:lo')}><path d="M66 78 l20 -7 M134 78 l-20 -7" stroke="${MUC}" stroke-width="5" stroke-linecap="round"/></g>
    <g ${v('may:chau')}><path d="M66 70 l20 10 M134 70 l-20 10" stroke="${MUC}" stroke-width="5.5" stroke-linecap="round"/></g>
    <g ${v('may:lech')}><path d="M66 70 q10 -6 20 0 M114 78 h20" stroke="${MUC}" stroke-width="5" fill="none" stroke-linecap="round"/></g>
    <g ${v('mat:tron')}><circle cx="78" cy="92" r="8" fill="${MUC}"/><circle cx="122" cy="92" r="8" fill="${MUC}"/><circle cx="81" cy="89" r="2.6" fill="#fff"/><circle cx="125" cy="89" r="2.6" fill="#fff"/></g>
    <g ${v('mat:cong')}><path d="M68 94 q10 -12 20 0 M112 94 q10 -12 20 0" stroke="${MUC}" stroke-width="5" fill="none" stroke-linecap="round"/></g>
    <g ${v('mat:to')}><circle cx="78" cy="92" r="12" fill="#fff" stroke="${MUC}" stroke-width="3"/><circle cx="122" cy="92" r="12" fill="#fff" stroke="${MUC}" stroke-width="3"/><circle cx="78" cy="93" r="5" fill="${MUC}"/><circle cx="122" cy="93" r="5" fill="${MUC}"/></g>
    <g ${v('mat:nham')}><path d="M68 92 q10 8 20 0 M112 92 q10 8 20 0" stroke="${MUC}" stroke-width="5" fill="none" stroke-linecap="round"/></g>
    <g ${v('mat:nheo')}><path d="M68 92 h20 M112 92 h20" stroke="${MUC}" stroke-width="5.5" stroke-linecap="round"/></g>
    <g ${v('mat:sao')}><path d="M78 80 l3 8 8 1 -6 5 2 8 -7 -4 -7 4 2 -8 -6 -5 8 -1 Z M122 80 l3 8 8 1 -6 5 2 8 -7 -4 -7 4 2 -8 -6 -5 8 -1 Z" fill="#ffd23f" stroke="${MUC}" stroke-width="2"/></g>
    <g ${v('mat:liec')}><circle cx="78" cy="92" r="9" fill="#fff" stroke="${MUC}" stroke-width="3"/><circle cx="122" cy="92" r="9" fill="#fff" stroke="${MUC}" stroke-width="3"/><circle cx="83" cy="90" r="4.5" fill="${MUC}"/><circle cx="127" cy="90" r="4.5" fill="${MUC}"/></g>
    <g class="kinh-to" style="display:none"><circle cx="78" cy="92" r="16" fill="none" stroke="${MUC}" stroke-width="3.5"/><circle cx="122" cy="92" r="16" fill="none" stroke="${MUC}" stroke-width="3.5"/><path d="M94 92 h12" stroke="${MUC}" stroke-width="3.5"/></g>
    <ellipse cx="100" cy="106" rx="6" ry="4.5" fill="#f4a98a"/>
    <g class="lk-mieng">
      <g ${v('mieng:mim')}><path d="M88 122 q12 8 24 0" stroke="${MUC}" stroke-width="4" fill="none" stroke-linecap="round"/></g>
      <g ${v('mieng:cuoi')}><path d="M84 118 q16 18 32 0 Z" fill="#c0203a" stroke="${MUC}" stroke-width="3.5"/></g>
      <g ${v('mieng:ha')}><path d="M82 116 q18 30 36 0 Z" fill="#c0203a" stroke="${MUC}" stroke-width="3.5"/><path d="M90 130 q10 6 20 0" fill="#ff8aa0"/></g>
      <g ${v('mieng:o')}><ellipse cx="100" cy="124" rx="8" ry="10" fill="#c0203a" stroke="${MUC}" stroke-width="3.5"/></g>
      <g ${v('mieng:tre')}><path d="M88 128 q12 -9 24 0" stroke="${MUC}" stroke-width="4" fill="none" stroke-linecap="round"/></g>
      <g ${v('mieng:meu')}><path d="M86 128 q7 -8 14 0 q7 -8 14 0" stroke="${MUC}" stroke-width="4" fill="none" stroke-linecap="round"/></g>
      <g ${v('mieng:lech')}><path d="M90 124 l20 -4" stroke="${MUC}" stroke-width="4" stroke-linecap="round"/></g>
      <g ${v('mieng:nhai')}><ellipse cx="72" cy="118" rx="14" ry="11" fill="${DA}" stroke="${MUC}" stroke-width="2"/><ellipse cx="128" cy="118" rx="14" ry="11" fill="${DA}" stroke="${MUC}" stroke-width="2"/><path d="M92 124 h16" stroke="${MUC}" stroke-width="4" stroke-linecap="round"/></g>
      <g ${v('mieng:phung')}><ellipse cx="100" cy="124" rx="9" ry="5" fill="#ff8aa0" stroke="${MUC}" stroke-width="3"/></g>
      <g class="mieng-noi" style="display:none"><ellipse cx="100" cy="122" rx="10" ry="8" fill="#c0203a" stroke="${MUC}" stroke-width="3.5"/></g>
    </g>
    <g ${v('them:ma-hong')}><ellipse cx="64" cy="112" rx="12" ry="7" fill="#ff6b8b" opacity=".45"/><ellipse cx="136" cy="112" rx="12" ry="7" fill="#ff6b8b" opacity=".45"/></g>
    <g ${v('them:ma-hong2')}><ellipse cx="64" cy="110" rx="15" ry="9" fill="#ff4f6b" opacity=".6"/><ellipse cx="136" cy="110" rx="15" ry="9" fill="#ff4f6b" opacity=".6"/></g>
    <g ${v('them:nuoc-mat')}><path class="giot-roi" d="M74 102 q-4 14 -2 28 M126 102 q4 14 2 28" stroke="#5ab8ff" stroke-width="6" fill="none" stroke-linecap="round"/></g>
    <g ${v('them:nuoc-dai')}><path d="M112 128 q2 12 -2 18 q-6 -4 -2 -16" fill="#bfe9ff" stroke="${MUC}" stroke-width="2"/></g>
    <g ${v('them:mo-hoi')}><path d="M150 66 q8 12 0 16 q-8 -4 0 -16 Z" fill="#7fd0ff" stroke="${MUC}" stroke-width="2"/></g>
    <g ${v('them:lap-lanh')}><g class="nhay"><path d="M30 50 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3 Z M170 46 l2.5 6 6 2.5 -6 2.5 -2.5 6 -2.5 -6 -6 -2.5 6 -2.5 Z" fill="#ffd23f" stroke="${MUC}" stroke-width="1.5"/></g></g>
    <g ${v('them:hoi')}><text class="zzz" x="152" y="44" font-family="Baloo 2, sans-serif" font-weight="800" font-size="30" fill="#7b5cff" stroke="#fff" stroke-width="1">?</text></g>
    <g class="bong-den" style="display:none"><circle cx="100" cy="20" r="12" fill="#ffe14a" stroke="${MUC}" stroke-width="3"/><rect x="94" y="30" width="12" height="7" fill="#c0c8d8" stroke="${MUC}" stroke-width="2"/></g>
  </g>
  <g class="bang" style="display:none"><rect x="22" y="30" width="156" height="210" rx="18" fill="#bfefff" opacity=".55" stroke="#7fd0ff" stroke-width="4"/></g>
</g>
</svg>`;
  }
  function tao(khung, o = {}) {
    const p = 'lk' + (++dem) + '-';
    khung.insertAdjacentHTML('beforeend', svg(p));
    const el = khung.querySelector('svg.liko:last-of-type');
    const ins = { el, bc: 'binhThuong', bh: new Set(), hen: {}, noiId: null };
    ins.bieuCam = (ten) => {
      const b = BIEU_CAM[ten] || BIEU_CAM.binhThuong; ins.bc = BIEU_CAM[ten] ? ten : 'binhThuong';
      const bat = new Set(['may:' + b.may, 'mat:' + b.mat, 'mieng:' + b.mieng, ...b.them.map((t) => 'them:' + t)]);
      el.querySelectorAll('[data-v]').forEach((g) => { g.style.display = bat.has(g.dataset.v) ? '' : 'none'; });
      if (ins.bh.has('thongMinh')) el.querySelectorAll('[data-v^="mat:"]').forEach((g) => { if (g.dataset.v === 'mat:' + b.mat) g.style.display = ''; });
      if (o.ghi) o.ghi(ins.bc);
    };
    ins.noi = (bat) => {
      clearInterval(ins.noiId);
      const m = el.querySelector('.mieng-noi');
      if (!bat) { m.style.display = 'none'; ins.bieuCam(ins.bc); return; }
      let k = 0;
      ins.noiId = setInterval(() => {
        k++; const mo = k % 2 === 0; m.style.display = mo ? '' : 'none';
        el.querySelectorAll('.lk-mieng [data-v]').forEach((g) => { g.style.display = !mo && g.dataset.v === 'mieng:' + BIEU_CAM[ins.bc].mieng ? '' : 'none'; });
      }, 120);
    };
    ins.apBienHinh = () => {
      ['coBap', 'khongLo', 'tiHon', 'tangHinh', 'bay', 'tocAfro', 'tocCauVong', 'phatSang', 'meoTai', 'rauDai', 'dongBang', 'nhayMua', 'thongMinh', 'giongChuot'].forEach((t) => el.classList.toggle('bh-' + t, ins.bh.has(t)));
      const co = (t) => ins.bh.has(t);
      el.querySelector('.tay-co').style.display = co('coBap') ? '' : 'none';
      el.querySelector('.lk-tay').style.display = co('coBap') ? 'none' : '';
      const afro = co('tocAfro') || co('tocCauVong');
      el.querySelector('.toc-afro').style.display = afro ? '' : 'none';
      el.querySelector('.toc-thuong').style.display = afro ? 'none' : '';
      el.querySelector('.toc-afro-to').setAttribute('fill', co('tocCauVong') ? `url(#${p}cv)` : TOC);
      el.querySelector('.tai-meo').style.display = co('meoTai') ? '' : 'none';
      el.querySelector('.rau-dai').style.display = co('rauDai') ? '' : 'none';
      el.querySelector('.bang').style.display = co('dongBang') ? '' : 'none';
      el.querySelector('.bong-den').style.display = co('thongMinh') ? '' : 'none';
      el.querySelector('.kinh-to').style.display = co('thongMinh') ? '' : 'none';
      ins.bieuCam(ins.bc);
    };
    ins.bienHinh = (ten, giay, xong) => {
      ins.bh.add(ten); ins.apBienHinh(); clearTimeout(ins.hen[ten]);
      if (giay) ins.hen[ten] = setTimeout(() => { ins.bh.delete(ten); ins.apBienHinh(); xong && xong(ten); }, giay * 1000);
    };
    ins.xoaBienHinh = () => { Object.values(ins.hen).forEach(clearTimeout); ins.hen = {}; ins.bh.clear(); ins.apBienHinh(); };
    ins.bieuCam('binhThuong'); ins.apBienHinh();
    tatCa.push(ins);
    return ins;
  }
  return { tao, BIEU_CAM, tatCa };
})();
