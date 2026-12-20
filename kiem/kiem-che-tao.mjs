// Phép kiểm cây chế tạo: món tồn tại, công thức không trùng, mọi món đều làm ra được, đếm số bước
import fs from 'fs'; import vm from 'vm'; import path from 'path';
const goc = path.join(path.dirname(new URL(import.meta.url).pathname), '..', 'js');
const ctx = { window: {}, console }; vm.createContext(ctx);
vm.runInContext(['du-lieu.js', 'du-lieu-2.js', 'du-lieu-3.js', 'du-lieu-4.js', 'du-lieu-5.js', 'du-lieu-6.js', 'du-lieu-7.js', 'du-lieu-8.js'].map((f) => fs.readFileSync(path.join(goc, f), 'utf8')).join('\n;\n') + '\n;globalThis.__d={NGUYEN_LIEU,CONG_THUC,THUOC,NHIEM_VU,DO_HIEM};', ctx);
const { NGUYEN_LIEU, CONG_THUC, THUOC, NHIEM_VU } = ctx.__d;
const loi = []; const NL = new Map(NGUYEN_LIEU.map((n) => [n.id, n]));
if (NL.size !== NGUYEN_LIEU.length) loi.push('trùng id nguyên liệu');
const khoa = new Map();
for (const c of CONG_THUC) {
  for (const k of c.can) if (!NL.has(k)) loi.push(`công thức ${c.vat || c.thuoc} dùng món lạ ${k}`);
  if (c.thuoc && !THUOC[c.thuoc]) loi.push('thuốc lạ ' + c.thuoc);
  if (c.vat && !NL.has(c.vat)) loi.push('vật lạ ' + c.vat);
  const s = [...c.can].sort().join('+') + (c.lua ? '|lua' : '');
  const s2 = [...c.can].sort().join('+');
  if (khoa.has(s2)) loi.push(`hai công thức cùng bộ nguyên liệu: ${khoa.get(s2)} và ${c.vat || c.thuoc}`); khoa.set(s2, c.vat || c.thuoc);
  if (new Set(c.can).size !== c.can.length) loi.push('lặp nguyên liệu ' + (c.vat || c.thuoc));
  if (c.can.length > 5) loi.push('quá 5 thứ ' + (c.vat || c.thuoc));
}
// thưởng nhiệm vụ
const thuongNL = new Set(NHIEM_VU.flatMap((n) => (n.thuong.nl || [])));
for (const id of thuongNL) if (!NL.has(id)) loi.push('nhiệm vụ thưởng món lạ ' + id);
for (const n of NGUYEN_LIEU) if (n.mo && n.mo.nv && !thuongNL.has(n.id)) loi.push('món mở bằng nhiệm vụ nhưng không nhiệm vụ nào thưởng: ' + n.id);
for (const n of NHIEM_VU) for (const k of ['id']) if (n.dk.id && !THUOC[n.dk.id] && !NL.has(n.dk.id)) loi.push('nhiệm vụ nhắm món lạ ' + n.dk.id);
// tới được: nguyên liệu tầng 1 coi như lấy được (mở bằng điều kiện); tính số bước chế
const buoc = new Map(); NGUYEN_LIEU.filter((n) => !n.che).forEach((n) => buoc.set(n.id, 0));
let doi = true; while (doi) { doi = false; for (const c of CONG_THUC) { const ra = c.vat || 'T:' + c.thuoc; if (c.can.every((k) => buoc.has(k))) { const b = 1 + Math.max(...c.can.map((k) => buoc.get(k))); if (!buoc.has(ra) || buoc.get(ra) > b) { buoc.set(ra, b); doi = true; } } } }
for (const n of NGUYEN_LIEU) if (n.che && !buoc.has(n.id)) loi.push('không làm ra được: ' + n.id);
for (const k of Object.keys(THUOC)) if (k !== 'thatBai' && !buoc.has('T:' + k)) loi.push('không làm ra được thuốc: ' + k);
const dem = {}; for (const n of NGUYEN_LIEU) dem[n.hiem] = (dem[n.hiem] || 0) + 1; for (const t of Object.values(THUOC)) dem[t.hiem] = (dem[t.hiem] || 0) + 1;
console.log(`Nguyên liệu ${NGUYEN_LIEU.length} (chế được ${NGUYEN_LIEU.filter((n) => n.che).length}), thuốc ${Object.keys(THUOC).length}, công thức ${CONG_THUC.length}, nhiệm vụ ${NHIEM_VU.length} (ẩn ${NHIEM_VU.filter((n) => n.an).length})`);
console.log('Số món theo bậc hiếm 1..8:', [1, 2, 3, 4, 5, 6, 7, 8].map((h) => dem[h] || 0).join(' / '));
console.log('Số bước chế sâu nhất:', Math.max(...buoc.values()), ' Thuốc Vô Cực:', buoc.get('T:voCuc'), ' Huyền thoại:', buoc.get('T:huyenThoai'));
if (loi.length) { console.log('LỖI:\n' + loi.join('\n')); process.exit(1); } else console.log('ĐẠT');
