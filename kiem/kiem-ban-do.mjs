// Phép kiểm bản đồ Sphaera Chemica (gói 1, không cần trình duyệt):
// 1) đủ 12 vùng, id không trùng, đủ trường; 2) mọi phản ứng của vùng có thật trong PHAN_UNG, mỗi vùng ≥ 2 phản ứng;
// 3) mỗi vùng 2 câu hỏi, mỗi câu 3 đáp án khác nhau, có gợi ý và lời giải; 4) khóa nguồn có trong NGUON;
// 5) biểu tượng có trong Ao.IC (đọc thẳng ao.js); 6) nhiệm vụ không trùng id, kiểu mới có trong CheTao.tienDo;
// 7) đủ lời kể (TRUYEN); 8) cảnh báo nếu đáp án đúng thường là câu dài nhất (người chơi đoán mò được).
import fs from 'fs'; import vm from 'vm'; import path from 'path';
const goc = path.join(import.meta.dirname, '..', 'js');
const doc = (f) => fs.readFileSync(path.join(goc, f), 'utf8');
const ctx = { window: {}, console }; vm.createContext(ctx);
vm.runInContext(['du-lieu.js', 'du-lieu-2.js', 'du-lieu-3.js', 'du-lieu-4.js', 'du-lieu-5.js', 'du-lieu-6.js', 'du-lieu-7.js', 'du-lieu-8.js', 'du-lieu-9.js'].map(doc).join('\n;\n')
  + '\n;globalThis.__d={PHAN_UNG,NGUON,NHIEM_VU,VUNG,TRUYEN};', ctx);
const { PHAN_UNG, NGUON, NHIEM_VU, VUNG, TRUYEN } = ctx.__d;
const loi = [], bao = [];

// biểu tượng: lấy tên khóa trong khối "const IC = { ... };" của ao.js
const ao = doc('ao.js');
const khoiIC = ao.slice(ao.indexOf('const IC = {'), ao.indexOf('\n  };', ao.indexOf('const IC = {')));
const IC = new Set([...khoiIC.matchAll(/^\s{4}([A-Za-z0-9]+):\s*'/gm)].map((m) => m[1]));
if (IC.size < 20) loi.push(`chỉ đọc được ${IC.size} biểu tượng trong ao.js, cách đọc hỏng?`);

const PU = new Map(PHAN_UNG.map((p) => [p.id, p]));
if (VUNG.length !== 12) loi.push(`cần 12 vùng, có ${VUNG.length}`);
const ids = new Set(), dem = new Map();
let dungDaiNhat = 0, tongCau = 0;
for (const v of VUNG) {
  if (ids.has(v.id)) loi.push('trùng id vùng ' + v.id); ids.add(v.id);
  for (const k of ['ten', 'ic', 'mau', 'banChat', 'coChe', 'doiThuong', 'thay', 'manh']) if (!v[k] || typeof v[k] !== 'string') loi.push(`${v.id}: thiếu ${k}`);
  if (!/^#[0-9a-f]{6}$/i.test(v.mau || '')) loi.push(`${v.id}: màu lạ ${v.mau}`);
  if (!IC.has(v.ic)) loi.push(`${v.id}: biểu tượng ${v.ic} không có trong ao.js`);
  if (!Array.isArray(v.ds) || v.ds.length < 2) loi.push(`${v.id}: cần ≥ 2 phản ứng`);
  for (const id of v.ds || []) { if (!PU.has(id)) loi.push(`${v.id}: phản ứng lạ ${id}`); dem.set(id, (dem.get(id) || 0) + 1); }
  if (new Set(v.ds).size !== (v.ds || []).length) loi.push(`${v.id}: phản ứng lặp trong vùng`);
  if (!(v.nguon || []).length) loi.push(`${v.id}: không có nguồn`);
  if (!Array.isArray(v.noi) || v.noi.length < 3) loi.push(`${v.id}: thầy cần ≥ 3 câu nói`);
  for (const c of v.noi || []) if (c.length > 90) loi.push(`${v.id}: câu nói quá dài (${c.length} ký tự): ${c.slice(0, 30)}…`);
  for (const k of v.nguon || []) { const n = NGUON[k]; if (!n) loi.push(`${v.id}: nguồn lạ ${k}`); else if (!n.ten) loi.push(`${v.id}: nguồn ${k} thiếu tên`); }
  if (!Array.isArray(v.hoi) || v.hoi.length !== 2) loi.push(`${v.id}: cần đúng 2 câu hỏi`);
  (v.hoi || []).forEach((q, i) => {
    const t = `${v.id} câu ${i + 1}`;
    for (const k of ['h', 'g', 'v']) if (!q[k] || typeof q[k] !== 'string') loi.push(`${t}: thiếu ${k}`);
    if (!Array.isArray(q.d) || q.d.length !== 3) { loi.push(`${t}: cần 3 đáp án`); return; }
    if (new Set(q.d.map((s) => s.trim().toLowerCase())).size !== 3) loi.push(`${t}: đáp án trùng nhau`);
    if (q.d.some((s) => !s || s.length < 3)) loi.push(`${t}: đáp án rỗng`);
    tongCau++; if (q.d[0].length > Math.max(q.d[1].length, q.d[2].length)) dungDaiNhat++;
  });
  for (const s of [v.banChat, v.coChe, v.doiThuong, v.thay, v.manh, ...(v.hoi || []).flatMap((q) => [q.h, q.g, q.v, ...(q.d || [])])])
    if (typeof s === 'string' && /undefined|null|NaN|\$\{/.test(s)) loi.push(`${v.id}: chữ lạ trong "${s.slice(0, 40)}…"`);
}
const trung = [...dem].filter(([, n]) => n > 1).map(([id]) => id);
if (trung.length) bao.push(`phản ứng thuộc hơn một vùng: ${trung.join(', ')}`);
const le = PHAN_UNG.filter((p) => !dem.has(p.id)).map((p) => p.id);
bao.push(`phản ứng chưa thuộc vùng nào (${le.length}): ${le.join(', ') || 'không'}`);
if (tongCau && dungDaiNhat / tongCau > 0.5) loi.push(`đáp án đúng là câu dài nhất ở ${dungDaiNhat}/${tongCau} câu: người chơi đoán mò được, viết lại đáp án sai cho dài tương đương`);
else bao.push(`đáp án đúng dài nhất ở ${dungDaiNhat}/${tongCau} câu (ngưỡng báo lỗi: quá nửa)`);

// lời kể
for (const k of ['chaoGS', 'likoGS', 'likoMoc12', 'likoChuaHoi']) if (!TRUYEN[k]) loi.push(`TRUYEN thiếu ${k}`);
for (const k of ['likoHoi', 'likoDung', 'likoSai']) if (!(TRUYEN[k] || []).length) loi.push(`TRUYEN thiếu ${k}`);
for (const m of [3, 6, 9, 12]) if (!(TRUYEN.moc || {})[m]) loi.push(`TRUYEN thiếu mốc ${m}`);

// nhiệm vụ
const nv = new Set(); for (const n of NHIEM_VU) { if (nv.has(n.id)) loi.push('trùng id nhiệm vụ ' + n.id); nv.add(n.id); }
const ct = doc('che-tao.js');
for (const k of new Set(NHIEM_VU.map((n) => n.dk && n.dk.k).filter(Boolean))) if (!ct.includes(`case '${k}'`)) loi.push(`nhiệm vụ kiểu ${k} chưa có trong CheTao.tienDo`);
for (const n of NHIEM_VU.filter((x) => x.dk && ['manh', 'vungMo'].includes(x.dk.k))) if (n.dk.so > 12) loi.push(`${n.id}: cần ${n.dk.so} > 12`);

console.log(`Bản đồ: ${VUNG.length} vùng, ${tongCau} câu hỏi, ${dem.size}/${PHAN_UNG.length} phản ứng có vùng, ${IC.size} biểu tượng, ${NHIEM_VU.length} nhiệm vụ.`);
bao.forEach((b) => console.log('  ghi chú: ' + b));
if (loi.length) { console.log(`LỖI (${loi.length}):\n  ` + loi.join('\n  ')); process.exit(1); }
console.log('ĐẠT');
