/* PHÒNG HÓA BÙM! — MẶT HÀI CỦA THẦY VINH (bộ mặt vẽ kiểu truyện tranh, dùng cho lúc vừa ngầu vừa hài)
   MatTruyen.svg(ten) trả một bức SVG 260 × 260 gồm đầu, cổ, ve áo. Nét riêng của game, không chép tranh có sẵn. Tên MatTruyen (không phải MatThay) để không trùng với js/thay-mat.js của việc "Thầy Vinh".
   Mỗi mặt = { ten, khi (dùng lúc nào), nen, bong (mảng tối trên mặt), may, mat, mui, mieng, them, dau (biến dạng đầu), kinh } */
window.MatTruyen = (() => {
  const M = '#1d110d', DA = '#c07a45', TOI = '#8c4e2a', SAU = '#5f301b', SANG = '#e0a068', TOC = '#17100f';
  let dem = 0;
  const net = (d, w = 4, mau = M, them = '') => `<path d="${d}" fill="none" stroke="${mau}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${them}/>`;
  const mang = (d, mau, w = 0, them = '') => `<path d="${d}" fill="${mau}" ${w ? `stroke="${M}" stroke-width="${w}" stroke-linejoin="round"` : ''} ${them}/>`;
  // mắt: hình mắt trắng + mí nặng + con ngươi nhỏ
  const mat = (x, y, o = {}) => {
    const { r = 17, c = 9, mi = 0, nx = 0, ny = 0, ng = 3.2, ngh = 0 } = o, id = 'mt' + (++dem);
    const h = `M${x - r} ${y} Q${x} ${y - c * 2} ${x + r} ${y} Q${x} ${y + c * 1.7} ${x - r} ${y} Z`;
    const ym = y - c + mi * c * 1.9;
    return `<clipPath id="${id}"><path d="${h}"/></clipPath>` + mang(h, '#fffaf0', 3.4) + `<g clip-path="url(#${id})"><circle cx="${x + nx}" cy="${y + ny}" r="${ng}" fill="${M}"/>` +
      (mi ? `<path d="M${x - r - 4} ${y - 40} H${x + r + 4} V${ym + ngh} L${x - r - 4} ${ym - ngh} Z" fill="${TOI}"/>` + net(`M${x - r - 4} ${ym - ngh} L${x + r + 4} ${ym + ngh}`, 5) : '') + '</g>';
  };
  const DAU = 'M70 92 L68 138 Q69 166 80 188 Q92 212 113 223 Q130 229 146 222 Q168 209 178 184 Q188 160 188 134 L186 92 Z';
  const DAI = 'M70 92 L68 144 Q70 178 82 204 Q94 234 116 244 Q132 249 146 243 Q168 230 178 200 Q188 168 188 138 L186 92 Z';
  const rang = (d, vach) => mang(d, '#fffaf0', 3.6) + net(vach, 1.8);

  const BO = {
    tinhBo: { ten: 'Tỉnh bơ', khi: 'phòng lab vừa nổ, thầy vẫn đứng đó', nen: '#f3dfb0',
      may: mang('M76 106 L118 109 L117 120 L77 118 Z M138 109 L181 104 L180 116 L139 120 Z', TOC),
      mat: mat(98, 134, { mi: .55, ny: 3, ng: 3.4 }) + mat(159, 134, { mi: .55, ny: 3, ng: 3.4 }),
      mieng: net('M108 197 L148 195', 5) + net('M116 207 L138 206', 2.4, SAU),
      them: net('M84 151 Q98 158 112 152 M145 152 Q160 158 174 150', 2.4, SAU) },
    cuoiDeu: { ten: 'Cười đểu', khi: 'biết trước kết quả mà không nói', nen: '#f0b46a', nghieng: -9,
      bong: 'M70 92 H187 V136 Q160 128 134 146 Q104 126 68 138 Z',
      may: mang('M72 100 L122 122 L117 133 L72 114 Z M138 122 L186 92 L187 107 L142 133 Z', TOC),
      mat: mat(98, 139, { mi: .5, ngh: 5, nx: 8, ny: 2, r: 19 }) + mat(160, 137, { mi: .5, ngh: -5, nx: 8, ny: 2, r: 19 }),
      mieng: rang('M88 178 Q130 194 178 166 Q176 206 140 212 Q100 212 88 178 Z', 'M91 193 Q134 206 175 184 M106 185 L109 208 M122 188 L124 212 M138 187 L140 211 M154 182 L156 206 M167 175 L168 195') + net('M80 172 Q84 180 91 180 M184 158 Q184 167 176 169', 4),
      them: net('M80 158 Q76 172 82 186 M186 150 Q192 160 187 172', 2.6, SAU) + mang('M224 150 l5 14 14 5 -14 5 -5 14 -5 -14 -14 -5 14 -5 Z', '#ffe27a', 2.6) },
    chanDoi: { ten: 'Chán không buồn nói', khi: 'người chơi đổ nhầm lần thứ ba', nen: '#dcd2b4', nghieng: 7, dau: DAI,
      may: mang('M74 114 Q98 100 119 108 L119 118 Q98 111 76 125 Z M138 108 Q162 100 184 114 L181 125 Q160 111 138 118 Z', TOC),
      mat: mat(98, 136, { mi: .68, nx: -9, ny: 4, r: 18, c: 10 }) + mat(159, 136, { mi: .68, nx: -9, ny: 4, r: 18, c: 10 }),
      mieng: net('M106 216 Q124 198 152 214', 5) + net('M118 224 Q130 218 142 223', 2.4, SAU),
      them: net('M82 152 Q98 164 114 154 M85 159 Q99 170 112 161 M144 154 Q160 164 176 152 M147 161 Q160 170 173 159', 2.3, SAU) + net('M96 186 Q90 200 96 214 M164 184 Q170 198 165 212', 2.6, SAU) },
    tuMan: { ten: 'Tự mãn', khi: 'người chơi làm đúng, thầy nhận công', nen: '#f7dc8a', nghieng: 8,
      may: mang('M76 104 Q98 88 120 104 L118 114 Q98 100 78 115 Z M138 104 Q160 88 182 102 L180 113 Q160 100 140 114 Z', TOC),
      mat: net('M80 134 Q98 146 116 134 M141 134 Q159 146 177 133', 6) + net('M83 142 L79 148 M92 145 L90 151 M165 145 L167 151 M174 141 L178 147', 2.8),
      mieng: net('M98 188 Q130 208 164 182', 5) + net('M94 182 Q96 189 102 190 M168 175 Q168 183 161 185 M120 207 Q132 211 143 206', 3),
      them: `<ellipse cx="86" cy="162" rx="13" ry="7" fill="#d9573b" opacity=".45"/><ellipse cx="172" cy="161" rx="13" ry="7" fill="#d9573b" opacity=".45"/>` + mang('M34 60 l5 14 14 5 -14 5 -5 14 -5 -14 -14 -5 14 -5 Z M226 96 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4 Z', '#fff6cf', 2.6) },
    soc: { ten: 'Sốc tận óc', khi: 'bình đổi màu không đúng sách', nen: '#e9e2cf', dau: DAI, tia: 1,
      may: mang('M74 98 Q94 78 118 92 L116 102 Q94 90 78 108 Z M139 92 Q164 78 184 98 L180 108 Q164 90 141 102 Z', TOC),
      mat: `<ellipse cx="97" cy="134" rx="20" ry="22" fill="#fffaf0" stroke="${M}" stroke-width="4"/><ellipse cx="160" cy="134" rx="20" ry="22" fill="#fffaf0" stroke="${M}" stroke-width="4"/><circle cx="99" cy="135" r="2.8" fill="${M}"/><circle cx="158" cy="135" r="2.8" fill="${M}"/>` + net('M80 152 Q97 166 114 153 M143 153 Q160 166 178 152', 2.4, SAU),
      mieng: mang('M106 186 Q130 172 154 186 Q164 214 152 232 Q130 244 108 232 Q96 212 106 186 Z', '#4a0c12', 4.5) + mang('M108 187 Q130 176 152 187 L150 196 Q130 188 110 196 Z', '#fffaf0', 2.4) + mang('M112 230 Q130 212 148 230 Q130 240 112 230 Z', '#c8505a'),
      them: giot(66, 112) + giot(196, 124) + giot(188, 80) },
    cuoiPha: { ten: 'Cười không thở nổi', khi: 'Liko lỡ nói câu ngớ ngẩn', nen: '#ffcf6b', nghieng: -12, dau: DAI, kinh: 'mat',
      may: mang('M72 104 Q94 84 118 98 L116 109 Q94 97 76 115 Z M140 98 Q164 84 186 104 L182 115 Q164 97 142 109 Z', TOC), mat: '',
      mieng: mang('M84 176 Q130 188 180 172 Q182 226 138 238 Q92 236 84 176 Z', '#4a0c12', 5) + mang('M87 178 Q130 189 177 174 L174 189 Q130 202 92 192 Z', '#fffaf0', 2.6) + mang('M104 226 Q132 204 164 220 Q152 236 136 236 Q116 236 104 226 Z', '#d4626b') + net('M112 188 V197 M130 190 V199 M148 187 V196', 1.8),
      them: net('M76 166 Q70 178 76 192 M188 162 Q196 176 189 190', 3, SAU) + giot(58, 134) + giot(200, 128) },
    nghien: { ten: 'Nghiến răng nhịn', khi: 'Ngài Trơ khen game nhàm', nen: '#e98a5a', tia: 1,
      bong: 'M70 92 H187 V128 L160 134 L130 128 L98 136 L68 130 Z',
      may: mang('M70 98 L124 126 L119 139 L70 114 Z M136 126 L188 96 L189 112 L141 139 Z', TOC) + net('M126 104 L124 118 M133 104 L135 118', 3, SAU),
      mat: mat(97, 142, { r: 16, c: 7, mi: .3, ngh: 5, nx: 4, ng: 2.6 }) + mat(161, 141, { r: 16, c: 7, mi: .3, ngh: -5, nx: -4, ng: 2.6 }),
      mieng: rang('M90 182 Q130 170 170 180 L174 206 Q130 216 88 208 Z', 'M89 195 Q130 191 172 193 M104 178 L103 211 M118 176 L117 213 M132 175 L132 213 M146 176 L147 212 M160 178 L161 209'),
      them: net('M80 172 L74 186 M182 168 L187 182 M88 154 L78 160 M172 153 L182 158 M96 218 L104 222 M156 220 L164 215', 2.8, SAU) + net('M182 62 q8 8 0 16 M194 62 q-8 8 0 16 M178 70 h20', 4.5, '#c4241c') },
    nghiNgo: { ten: 'Khoan, cái gì cơ?', khi: 'Bá tước nói một câu nghe sai sai', nen: '#cfe0d0', nghieng: 5,
      may: mang('M76 118 L119 123 L118 134 L77 130 Z M138 100 Q160 82 184 94 L182 106 Q160 95 141 111 Z', TOC),
      mat: mat(98, 140, { mi: .62, r: 16, c: 6, nx: 5, ny: 2 }) + mat(160, 133, { r: 18, c: 11, nx: -2, ng: 3.4 }),
      mieng: net('M108 200 Q122 190 134 196 Q148 202 158 188', 5) + net('M160 180 Q168 186 162 194', 3),
      them: net('M150 72 Q164 68 178 74 M152 80 Q164 77 175 81', 2.4, SAU) + net('M84 152 Q98 159 112 153', 2.4, SAU) },
    ngau: { ten: 'Ngầu thật', khi: 'một giây trước khi búng tay', nen: '#24365c', dem: 1, dau: DAI,
      bong: 'M70 92 H187 L188 138 Q186 176 176 204 Q164 232 142 245 Q150 214 138 190 L146 168 L130 140 L100 148 L68 146 Z',
      may: mang('M72 108 L122 124 L118 134 L74 121 Z M138 124 L186 104 L186 117 L142 134 Z', TOC),
      mat: mat(98, 139, { mi: .5, ngh: 3, r: 18, c: 8, ny: 1, ng: 4 }) + mat(160, 139, { mi: .5, ngh: -3, r: 18, c: 8, ny: 1, ng: 4 }),
      mieng: net('M108 212 Q132 216 158 203', 5) + net('M160 197 Q166 201 161 207', 3),
      them: net('M87 160 L96 178 M84 168 L91 182 M172 158 L164 176 M176 166 L169 180', 2.4, '#3f1f12') },
    huytSao: { ten: 'Tôi có làm gì đâu', khi: 'chính thầy vừa làm nổ', nen: '#bfe0e6', nghieng: -6,
      may: mang('M76 100 Q98 84 120 98 L118 108 Q98 96 79 111 Z M138 98 Q160 84 182 100 L179 111 Q160 96 140 108 Z', TOC),
      mat: mat(98, 132, { r: 17, c: 11, nx: 9, ny: -5 }) + mat(159, 132, { r: 17, c: 11, nx: 9, ny: -5 }),
      mieng: mang('M128 188 Q142 178 152 190 Q156 204 143 209 Q128 208 128 188 Z', '#a35a3a', 4) + `<ellipse cx="143" cy="195" rx="4.5" ry="5.5" fill="${M}"/>` + net('M118 184 Q112 196 120 208', 2.8, SAU),
      them: `<g fill="${M}">` + net('M206 176 V150 L222 146 V171', 4) + `<ellipse cx="201" cy="177" rx="6" ry="4.6"/><ellipse cx="217" cy="172" rx="6" ry="4.6"/></g>` + giot(66, 108) },
    lietLuoi: { ten: 'Dở không nuốt nổi', khi: 'uống nhầm thuốc người chơi chế', nen: '#c6d59a', nghieng: 6, dau: DAI, da: '#a98a4a',
      may: mang('M72 104 L122 128 L117 139 L73 119 Z M137 128 L186 102 L187 117 L142 139 Z', TOC),
      mat: net('M80 134 L112 145 L82 153 M178 132 L146 145 L177 152', 5.5),
      mieng: mang('M98 184 Q130 168 162 184 Q168 206 158 218 H102 Q92 204 98 184 Z', '#4a0c12', 4.5) + mang('M101 184 Q130 172 159 184 L157 192 Q130 182 103 192 Z', '#fffaf0', 2.2) + mang('M112 204 Q130 194 148 204 L150 238 Q146 256 131 256 Q115 255 112 236 Z', '#d4626b', 4) + net('M131 210 V238', 2.6, '#8f2f3a'),
      them: net('M88 160 L78 168 M92 168 L84 178 M170 158 L181 166 M167 167 L175 176 M124 112 L122 124 M134 112 L136 124', 2.8, SAU) + giot(194, 118) },
    camDong: { ten: 'Bụi bay vào mắt', khi: 'được Liko khen, cố không khóc', nen: '#f2c6a8', nghieng: -4,
      may: mang('M76 118 Q96 98 120 102 L119 112 Q98 109 82 127 Z M138 102 Q162 98 182 118 L176 127 Q160 109 139 112 Z', TOC),
      mat: mat(98, 136, { r: 18, c: 12, ng: 5, ny: -1 }) + mat(160, 136, { r: 18, c: 12, ng: 5, ny: -1 }) + mang('M80 141 Q98 152 116 141 Q114 156 98 157 Q82 156 80 141 Z M142 141 Q160 152 178 141 Q176 156 160 157 Q144 156 142 141 Z', '#8fd0ee', 2.6),
      mieng: net('M102 202 q7 -9 14 0 t14 0 t14 0 t13 -2', 5) + net('M118 214 Q130 208 142 213', 2.6, SAU),
      them: `<ellipse cx="84" cy="168" rx="12" ry="6" fill="#d9573b" opacity=".5"/><ellipse cx="175" cy="168" rx="12" ry="6" fill="#d9573b" opacity=".5"/>` }
  };

  // ===== Nhóm hề hề: mặt chính của thầy, má tròn hơn, mắt to hơn =====
  const TRON = 'M68 92 L64 134 Q60 160 68 186 Q80 214 110 225 Q130 230 150 224 Q180 212 190 184 Q196 160 191 134 L187 92 Z';
  const cong = (x, y, r = 19) => net(`M${x - r} ${y + 7} Q${x} ${y - 19} ${x + r} ${y + 7}`, 6.5);
  const mayCao = (l = 0, p = 0) => mang(`M74 ${104 + l} Q95 ${80 + l} 120 ${94 + l} L118 ${106 + l} Q96 ${94 + l} 78 ${114 + l} Z M138 ${94 + p} Q163 ${80 + p} 184 ${104 + p} L180 ${114 + p} Q162 ${94 + p} 140 ${106 + p} Z`, TOC);
  const ma = (y = 164) => `<ellipse cx="80" cy="${y}" rx="14" ry="9" fill="#e0573b" opacity=".5"/><ellipse cx="179" cy="${y}" rx="14" ry="9" fill="#e0573b" opacity=".5"/>`;
  const matTo = (x, y, r, nx, ny, ng = 4.5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fffaf0" stroke="${M}" stroke-width="4"/><circle cx="${x + nx}" cy="${y + ny}" r="${ng}" fill="${M}"/>`;
  const ngon = (d) => net(d, 19) + net(d, 11.5, DA);
  const HE = {
    heHe: { ten: 'Hề hề', khi: 'mặt mặc định khi vào phòng', nen: '#ffd873', dau: TRON, nghieng: -6, may: mayCao(-2, -2), mat: cong(97, 134) + cong(160, 134),
      mieng: rang('M80 172 Q130 188 182 170 Q184 214 132 217 Q82 216 80 172 Z', 'M84 194 Q132 206 180 192 M101 178 L103 213 M117 180 L119 217 M150 179 L149 216 M166 175 L165 211') + mang('M119 181 L148 180 L147 200 L121 201 Z', '#fffaf0', 3) + net('M134 181 V200', 3.4) + net('M72 166 Q74 176 84 176 M190 163 Q188 173 179 174', 4.5), them: ma(160) },
    ngoNgo: { ten: 'Ngáo ngơ', khi: 'Liko hỏi câu quá dễ, thầy đứng hình', nen: '#bfe6c8', dau: TRON, nghieng: 9, may: mayCao(-6, 6), mat: matTo(95, 134, 22, 10, 8) + matTo(161, 137, 17, 5, -6, 3.6),
      mieng: mang('M100 184 Q130 194 160 182 Q160 208 131 210 Q104 208 100 184 Z', '#4a0c12', 4.5) + mang('M118 189 h13 v13 h-12 Z M133 189 h13 l-1 12 h-12 Z', '#fffaf0', 2.8) + net('M158 190 Q164 206 160 220', 5, '#8fd0ee'), them: ma(168) },
    nhayMat: { ten: 'Nháy mắt lè lưỡi', khi: '"Dễ mà." trước mỗi việc rất khó', nen: '#ffb98a', dau: TRON, nghieng: -11, may: mayCao(4, -8), mat: net('M78 140 L114 132 M80 128 L114 132', 6.5) + matTo(160, 132, 20, -4, 1, 6) + `<circle cx="160" cy="129" r="2" fill="#fff"/>`,
      mieng: mang('M88 178 Q132 192 178 170 Q176 210 134 212 Q96 212 88 178 Z', '#4a0c12', 5) + mang('M92 180 Q132 192 174 173 L171 186 Q132 202 97 192 Z', '#fffaf0', 2.6) + mang('M134 200 Q152 190 166 198 L172 222 Q170 238 155 238 Q140 236 138 220 Z', '#e0707a', 4) + net('M153 204 L156 222', 2.6, '#8f2f3a'), them: ma(162) + mang('M34 92 l5 14 14 5 -14 5 -5 14 -5 -14 -14 -5 14 -5 Z', '#fff6cf', 2.6) },
    nhinCuoi: { ten: 'Phồng má nhịn cười', khi: 'người chơi sắp làm nổ mà chưa biết', nen: '#ffc2b0', dau: 'M68 92 L64 132 Q42 158 54 188 Q74 220 110 224 Q130 228 150 224 Q188 216 204 186 Q214 158 191 132 L187 92 Z', may: mayCao(2, 2), mat: net('M78 128 L112 138 L80 146 M180 128 L146 138 L178 146', 6),
      mieng: net('M112 190 q5 -6 9 0 t9 0 t9 0 t8 -1', 5) + net('M104 182 Q100 190 105 198 M154 181 Q159 189 154 197', 3.4), them: ma(172) + giot(56, 104) + giot(204, 104) + net('M36 178 L24 174 M38 194 L27 200 M222 178 L234 174 M220 194 L231 200', 4) },
    bumMieng: { ten: 'Bụm miệng khúc khích', khi: 'Bá tước kể chuyện cua đi ngang', nen: '#f6d1e0', dau: TRON, nghieng: 7, may: mayCao(-4, -4), mat: cong(97, 136, 18) + cong(160, 136, 18),
      mieng: net('M88 176 Q92 186 100 186', 4.5), them: ma(162) + mang('M150 262 Q176 246 178 214 L160 180 L104 184 Q96 196 104 212 Q112 246 118 262 Z', DA, 5) + ngon('M150 184 Q126 176 106 182') + ngon('M154 196 Q126 189 100 195') + ngon('M154 209 Q128 203 104 208') + ngon('M150 221 Q130 217 112 220') + net('M220 120 l12 -6 M224 134 h13 M220 148 l12 6', 4) },
    gaiDau: { ten: 'Ấy chết, lỡ tay', khi: 'chính thầy vừa làm nổ', nen: '#bfe0f0', dau: TRON, nghieng: 6, may: mayCao(-3, 2), mat: matTo(97, 134, 18, -7, -3) + matTo(160, 134, 18, -7, -3),
      mieng: rang('M88 180 Q130 172 174 180 Q174 208 131 208 Q90 208 88 180 Z', 'M90 194 Q131 190 172 194 M104 178 V206 M118 176 V208 M132 176 V208 M146 176 V208 M160 178 V205'), them: ma(166) + giot(202, 96) + giot(58, 100) + net('M212 34 L224 24 M218 48 L232 44', 4) },
    haoHung: { ten: 'Khoái quá', khi: 'người chơi tìm ra phản ứng mới', nen: '#ffe27a', dau: TRON, nghieng: -5, tia: 1, may: mayCao(-8, -8),
      mat: [97, 160].map((x) => mang(`M${x} 112 l6.5 14 15.5 2 -11.5 10.5 3 15.5 -13.5 -7.5 -13.5 7.5 3 -15.5 -11.5 -10.5 15.5 -2 Z`, '#ffcf3a', 4)).join(''),
      mieng: mang('M82 170 Q130 182 180 168 Q184 222 132 222 Q80 222 82 170 Z', '#4a0c12', 5) + mang('M86 172 Q130 183 176 170 L174 185 Q130 197 89 187 Z', '#fffaf0', 2.6) + mang('M100 212 Q130 192 162 210 Q150 221 131 221 Q112 221 100 212 Z', '#e0707a'), them: ma(160) },
    hutCola: { ten: 'Hút nước ngọt', khi: 'xem người chơi xoay xở', nen: '#cfe3ff', dau: TRON, nghieng: 4, may: mayCao(-2, -7), mat: matTo(97, 134, 18, 7, 6) + matTo(160, 134, 18, 0, 6),
      mieng: net('M112 186 Q100 190 106 200 M146 184 Q156 190 150 200', 3.4) + mang('M118 184 Q130 176 142 184 Q146 198 130 201 Q115 198 118 184 Z', '#a35a3a', 4), them: ma(168) + net('M130 191 L144 206 L150 226', 10) + net('M130 191 L144 206 L150 226', 5, '#f4ead2') + mang('M124 226 H178 L173 270 H129 Z', '#c9d2d8', 5) + mang('M126 238 H176 L174 254 H128 Z', '#c8402e') + net('M124 226 H178', 6, '#8d99a1') }
  };
  Object.assign(BO, HE);
  function giot(x, y) { return mang(`M${x} ${y} q11 17 0 24 q-13 -5 0 -24 Z`, '#8fd0ee', 2.8); }

  function kinh(o) {
    const mot = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="11" fill="#9fd4d2" stroke="${M}" stroke-width="8"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="11" fill="none" stroke="#d1a045" stroke-width="3.6"/><path d="M${x + 8} ${y + h - 7} L${x + 19} ${y + 7} M${x + 17} ${y + h - 7} L${x + 24} ${y + 14}" stroke="#f4fffb" stroke-width="3.4" stroke-linecap="round"/>`;
    return o.kinh === 'mat' ? net('M66 134 H190', 9) + mot(74, 116, 50, 36) + mot(136, 116, 50, 36) : net('M66 84 Q128 66 190 84', 9) + net('M68 84 Q128 67 188 84', 3.4, '#8a5a34') + mot(83, 60, 41, 27) + mot(133, 60, 41, 27);
  }
  function svg(ten, o2 = {}) {
    const o = BO[ten]; if (!o) return '';
    const id = 'mh' + (++dem), D = o.dau || DAU, da = o.da || DA, ha = D === DAI ? 14 : 0;
    const tia = o.tia ? Array.from({ length: 26 }, (_, i) => { const a = i / 26 * 6.283, r = 122 + (i % 3) * 9; return `<path d="M${130 + Math.cos(a - .035) * 200} ${130 + Math.sin(a - .035) * 200} L${130 + Math.cos(a) * r} ${130 + Math.sin(a) * r} L${130 + Math.cos(a + .035) * 200} ${130 + Math.sin(a + .035) * 200} Z" fill="${M}" opacity=".5"/>`; }).join('') : '';
    return `<svg class="mt-hai" viewBox="0 0 260 260" role="img" aria-label="Thầy Vinh: ${o.ten}">
<clipPath id="${id}"><path d="${D}"/></clipPath>
${o2.khongNen ? '' : `<rect width="260" height="260" fill="${o.nen}"/>${tia}`}
<g>${mang('M14 262 Q24 232 88 222 L172 222 Q236 232 248 262 Z', o.dem ? '#8d98b5' : '#f4ead2', 5)}
${mang('M100 214 L96 262 H164 L160 214 Z', TOI, 4.5)}${mang('M94 224 L78 262 H122 Z M166 224 L182 262 H138 Z', o.dem ? '#4d6690' : '#8fb4c9', 4)}${net('M92 238 L100 262 M168 238 L160 262', 5, o.dem ? '#8d98b5' : '#f4ead2')}</g>
<g transform="rotate(${o.nghieng || 0} 128 200) translate(${ha ? 9 : 5} ${ha ? 5 : 8}) scale(${ha ? .93 : .96})">
${mang('M74 60 H186 V104 H72 Z', o.bong || o.da ? TOI : da)}
${mang('M70 128 Q50 118 50 140 Q52 164 74 164 Z M187 128 Q207 118 207 140 Q205 164 183 164 Z', da, 4.5)}${net('M66 136 Q57 134 59 146 Q61 152 68 152 M191 136 Q200 134 198 146 Q196 152 189 152', 2.6, SAU)}
${mang(D, da, 5.5)}
<g clip-path="url(#${id})">${mang('M166 84 L172 140 Q168 176 152 200 Q140 222 118 240 L200 250 V84 Z', TOI, 0, 'opacity=".55"')}${mang('M66 84 H190 V103 Q160 95 128 104 Q100 94 66 106 Z', TOI)}${o.bong ? mang(o.bong, o.dem ? '#4b2a2a' : TOI) : ''}${mang('M78 150 Q84 146 90 152 L88 166 Q80 164 78 150 Z', SANG, 0, 'opacity=".7"')}</g>
${o.may}${o.mat}
${net('M126 142 Q121 158 117 167 Q118 174 128 173 Q136 174 138 169', 4)}${mang('M129 146 L139 166 L130 170 Z', TOI)}
${o.mieng}${o.them || ''}
${mang('M66 116 Q56 70 78 50 Q72 40 82 28 Q100 34 112 22 Q142 6 176 18 Q168 24 180 28 Q212 34 206 58 Q200 62 204 72 Q202 96 190 118 L184 92 Q172 82 150 84 Q160 72 152 66 Q130 86 92 86 L78 92 L74 116 Z', TOC, 4)}
${net('M92 48 Q118 30 150 30 M104 58 Q136 44 172 48 M160 38 Q182 42 190 58', 2.6, '#6b4a3a')}
${kinh(o)}
${mang('M150 30 Q196 28 216 62 Q204 56 196 58 Q206 72 200 88 Q190 62 160 56 Q172 48 150 30 Z', TOC, 3)}
</g></svg>`;
  }
  return { svg, BO, HE: Object.keys(HE) };
})();
