// Phép kiểm dữ liệu gói 2 (ghép nhanh + Sách Thuốc), chạy bằng node, không cần trình duyệt.
// - Đếm công thức ghép nhanh (2 nguyên liệu, không lửa) và trang Sách Thuốc (đọc từ THUOC, không gõ cứng).
// - Mọi thuốc trong sách có câu đố; câu đố không chứa nguyên văn tên nguyên liệu.
// - Cửa ải: mỗi bậc có cửa thì bậc trước có đủ thuốc để mở.
// - Món lạ: 6–8 cặp, không trùng công thức nào, dùng nguyên liệu có sẵn từ đầu, không trùng nhau, có lời phản ứng.
import fs from 'fs'; import vm from 'vm'; import path from 'path'; import url from 'url';
const goc = path.join(path.dirname(url.fileURLToPath(import.meta.url)), '..', 'js');
const ctx = { window: {}, console }; vm.createContext(ctx);
vm.runInContext(['du-lieu.js', 'du-lieu-2.js', 'du-lieu-3.js', 'du-lieu-4.js', 'du-lieu-5.js', 'du-lieu-6.js', 'du-lieu-7.js', 'du-lieu-8.js', 'du-lieu-9.js'].map((f) => fs.readFileSync(path.join(goc, f), 'utf8')).join('\n;\n')
  + '\n;globalThis.__d={NGUYEN_LIEU,CONG_THUC,THUOC,DO_HIEM,CUA_AI,CAU_DO,MON_LA,GIA_GOI_Y};', ctx);
const { NGUYEN_LIEU, CONG_THUC, THUOC, DO_HIEM, CUA_AI, CAU_DO, MON_LA, GIA_GOI_Y } = ctx.__d;
const loi = [];
const NL = new Map(NGUYEN_LIEU.map((n) => [n.id, n]));
const nhanh = CONG_THUC.filter((c) => c.can.length === 2 && !c.lua);
const coCT = (k) => k !== 'thatBai' && CONG_THUC.some((c) => c.thuoc === k);
const sach = Object.keys(THUOC).filter((k) => coCT(k) && !THUOC[k].bonus); // gói 4: thuốc phụ nằm ở Phụ lục
const phuLuc = Object.keys(THUOC).filter((k) => coCT(k) && THUOC[k].bonus);
console.log(`Ghép nhanh: ${nhanh.length} công thức (${nhanh.filter((c) => c.thuoc).length} thuốc, ${nhanh.filter((c) => c.vat).length} bán thành phẩm/tinh chất). Nồi: ${CONG_THUC.length - nhanh.length}.`);
console.log(`Sách Thuốc: ${sach.length} trang + ${phuLuc.length} trang Phụ lục; theo bậc 1..8: ${[1, 2, 3, 4, 5, 6, 7, 8].map((h) => sach.filter((k) => (THUOC[k].hiem || 1) === h).length).join(' / ')}`);
// cặp ghép nhanh không được trùng bộ với công thức khác (kể cả có lửa), nếu không bàn ghép sẽ ra món mơ hồ
const bo = (c) => [...c.can].sort().join('+');
for (const c of nhanh) { const trung = CONG_THUC.filter((d) => d !== c && bo(d) === bo(c)); if (trung.length) loi.push('cặp ghép nhanh trùng công thức khác: ' + bo(c)); }
// câu đố
for (const k of [...sach, ...phuLuc]) {
  const cd = CAU_DO[k]; if (!cd) { loi.push('thiếu câu đố: ' + k); continue; }
  if (cd.length > 110) loi.push(`câu đố dài quá một dòng (${cd.length} ký tự): ${k}`);
  const c = CONG_THUC.find((x) => x.thuoc === k);
  for (const id of c.can) { const ten = NL.get(id).ten.toLowerCase(); if (ten.length > 5 && cd.toLowerCase().includes(ten)) loi.push(`câu đố ${k} lộ nguyên văn tên "${ten}"`); }
}
for (const k of Object.keys(CAU_DO)) if (!sach.includes(k) && !phuLuc.includes(k)) loi.push('câu đố cho thuốc không có trong sách: ' + k);
// cửa ải
for (const [b, c] of Object.entries(CUA_AI)) {
  if (!DO_HIEM[b] || !DO_HIEM[c.bac]) loi.push('cửa ải bậc lạ ' + b);
  const co = sach.filter((k) => (THUOC[k].hiem || 1) === c.bac && !THUOC[k].bom).length;
  if (co < c.so) loi.push(`cửa bậc ${b} cần ${c.so} thuốc bậc ${c.bac} nhưng sách chỉ có ${co}`);
  if (c.bac >= +b) loi.push('cửa ải phải dựa vào bậc thấp hơn: ' + b);
}
if (!(GIA_GOI_Y[1] > 0 && GIA_GOI_Y[2] > 0 && GIA_GOI_Y[3] > 0)) loi.push('giá gợi ý thiếu');
// món lạ
if (MON_LA.length < 6 || MON_LA.length > 8) loi.push('món lạ phải 6–8 cặp, đang có ' + MON_LA.length);
const daCap = new Set();
for (const m of MON_LA) {
  if (m.can.length !== 2 || m.can[0] === m.can[1]) loi.push('món lạ phải đúng 2 nguyên liệu khác nhau: ' + m.id);
  for (const id of m.can) { const n = NL.get(id); if (!n) loi.push(`món lạ ${m.id} dùng món lạ ${id}`); else if (n.mo || n.che) loi.push(`món lạ ${m.id} dùng nguyên liệu chưa có sẵn từ đầu: ${id}`); }
  const k = [...m.can].sort().join('+');
  if (CONG_THUC.some((c) => c.can.length === 2 && bo(c) === k)) loi.push('món lạ trùng một công thức: ' + m.id);
  if (daCap.has(k)) loi.push('hai món lạ cùng cặp: ' + k); daCap.add(k);
  if (THUOC[m.id] || NL.has(m.id)) loi.push('id món lạ trùng thuốc/nguyên liệu: ' + m.id);
  if (!m.ten || !m.noi || !['vinh', 'liko'].includes(m.ai)) loi.push('món lạ thiếu tên, lời hoặc người phản ứng: ' + m.id);
}
console.log(`Món lạ: ${MON_LA.length}. Cửa ải: ${Object.entries(CUA_AI).map(([b, c]) => `bậc ${b} ← ${c.so} thuốc bậc ${c.bac}`).join('; ')}`);
if (loi.length) { console.log('LỖI:\n' + loi.join('\n')); process.exit(1); } else console.log('ĐẠT');
