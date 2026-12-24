// Phép kiểm phản ứng (không cần trình duyệt):
// 1) mọi chất trong công thức đều có trên kệ; 2) đúng công thức thì máy chọn đúng phản ứng đó;
// 3) đi lần lượt từ đầu (khóa mở dần) thì khám phá được cả 94; 4) liệt kê các cặp cùng bộ chất (dễ nhầm)
import fs from 'fs'; import vm from 'vm'; import path from 'path';
const goc = path.join(import.meta.dirname, '..', 'js');
const ctx = { window: {}, console }; vm.createContext(ctx);
vm.runInContext(['du-lieu.js', 'du-lieu-2.js', 'du-lieu-3.js', 'du-lieu-4.js', 'du-lieu-5.js', 'du-lieu-6.js', 'du-lieu-7.js', 'du-lieu-8.js', 'du-lieu-9.js'].map((f) => fs.readFileSync(path.join(goc, f), 'utf8')).join('\n;\n') + '\n;globalThis.__d={PHAN_UNG,CHAT,NHOM_NUOC,NGUON};', ctx);
const { PHAN_UNG, CHAT, NHOM_NUOC, NGUON } = ctx.__d;
const loi = [];
const C = new Map(CHAT.map((c) => [c.id, c]));
if (C.size !== CHAT.length) loi.push('trùng id chất');
const ids = new Set(); PHAN_UNG.forEach((p) => { if (ids.has(p.id)) loi.push('trùng id phản ứng ' + p.id); ids.add(p.id); });
// cùng logic với tro-choi.js
function khop(pu, coc, lua) {
  if (pu.lua && !lua) return false;
  const con = coc.slice();
  for (const can of pu.can) {
    const j = can === '@nuoc' ? con.findIndex((x) => x && NHOM_NUOC.includes(x)) : con.indexOf(can);
    if (j < 0) return false; con[j] = null;
  }
  if (pu.thuTu) { const [a, b] = pu.thuTu; if (!(coc.indexOf(a) < coc.indexOf(b))) return false; }
  return true;
}
function timPU(coc, lua) { let tot = null, d0 = -1; for (const pu of PHAN_UNG) { if (!khop(pu, coc, lua)) continue; const d = pu.can.length * 10 + (pu.lua ? 5 : 0) + (pu.thuTu ? 3 : 0); if (d > d0) { tot = pu; d0 = d; } } return tot; }
const cocCua = (pu) => pu.can.map((c) => (c === '@nuoc' ? 'nuoc' : c));
for (const pu of PHAN_UNG) {
  for (const c of pu.can) if (c !== '@nuoc' && !C.has(c)) loi.push(`${pu.id}: chất lạ ${c}`);
  if (pu.can.length > 4) loi.push(`${pu.id}: quá 4 chất (cốc chỉ chứa 4)`);
  const ra = timPU(cocCua(pu), !!pu.lua);
  if (!ra || ra.id !== pu.id) loi.push(`${pu.id}: cho đúng công thức nhưng máy chọn ${ra ? ra.id : 'không gì'}`);
  for (const k of ['ten', 'pt', 'game', 'ngoaiDoi', 'nhan', 'doan', 'fx']) if (!pu[k]) loi.push(`${pu.id}: thiếu ${k}`);
  if (!['A', 'A-abs', 'B', 'G'].includes(pu.nhan)) loi.push(`${pu.id}: nhãn lạ ${pu.nhan}`);
  if (pu.nhan !== 'G' && !(pu.nguon || []).length) loi.push(`${pu.id}: nhãn ${pu.nhan} mà không có nguồn`);
  for (const n of pu.nguon || []) if (!NGUON[n]) loi.push(`${pu.id}: nguồn lạ ${n}`);
}
// đi từ đầu: chất bị khóa chỉ dùng được khi đủ điều kiện
const kp = new Set(); let doi = true, vong = 0;
const coChat = (id) => { const c = C.get(id); if (!c || !c.khoa) return true; if (c.khoa.pu) return kp.has(c.khoa.pu); if (c.khoa.so) return kp.size >= c.khoa.so; return true; };
while (doi) { doi = false; vong++; for (const pu of PHAN_UNG) { if (kp.has(pu.id)) continue; if (pu.can.every((c) => c === '@nuoc' || coChat(c))) { kp.add(pu.id); doi = true; } } }
for (const pu of PHAN_UNG) if (!kp.has(pu.id)) loi.push(`${pu.id}: không bao giờ mở được (chất khóa: ${pu.can.filter((c) => c !== '@nuoc' && !coChat(c)).join(', ')})`);
// cặp cùng bộ chất
const nhom = new Map(); for (const pu of PHAN_UNG) { const k = [...pu.can].sort().join('+'); (nhom.get(k) || nhom.set(k, []).get(k)).push(pu); }
const cap = [...nhom.values()].filter((v) => v.length > 1);
console.log(`Phản ứng ${PHAN_UNG.length}, chất ${CHAT.length}, mở hết sau ${vong - 1} vòng. Cặp cùng bộ chất: ${cap.length}`);
cap.forEach((v) => console.log('  ' + v.map((p) => `${p.id}${p.lua ? '(lửa)' : ''}${p.thuTu ? '(thứ tự)' : ''}`).join(' | ')));
const doan = {}; PHAN_UNG.forEach((p) => (doan[p.doan] = (doan[p.doan] || 0) + 1)); console.log('Theo loại:', JSON.stringify(doan));
if (loi.length) { console.log('LỖI:\n' + loi.join('\n')); process.exit(1); } else console.log('ĐẠT');
