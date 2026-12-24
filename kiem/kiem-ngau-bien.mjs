// Phép kiểm gói 4 "Máy Ngẫu Biến" (gacha có rào), chạy bằng node, không cần trình duyệt.
// Kiểm: tổng tỉ lệ = 100% (cả tỉ lệ cơ bản lẫn tỉ lệ dài hạn tính cả bảo đảm); 100 lượt quay không lỗi, không ra món
// không tồn tại; số ngẫu nhiên xấu nhất thì lượt 10 vẫn ≥ Vàng, lượt 50 vẫn ≥ Huyền bí; 5 mảnh → 1 động cơ;
// trùng → sao, tối đa 3 rồi hoàn bánh răng; mọi nguyên liệu thường trong máy đều có đường mở khác;
// chất lạ chỉ dùng cho thuốc phụ; thuốc phụ không chặn gì (không nhiệm vụ, không công thức nào cần).
import fs from 'fs'; import vm from 'vm'; import path from 'path'; import url from 'url';
const goc = path.join(path.dirname(url.fileURLToPath(import.meta.url)), '..', 'js');
const ctx = { window: {}, console }; vm.createContext(ctx);
vm.runInContext(['du-lieu.js', 'du-lieu-2.js', 'du-lieu-3.js', 'du-lieu-4.js', 'du-lieu-5.js', 'du-lieu-6.js', 'du-lieu-7.js', 'du-lieu-8.js', 'du-lieu-9.js', 'ngau-bien-loi.js']
  .map((f) => fs.readFileSync(path.join(goc, f), 'utf8')).join('\n;\n')
  + '\n;globalThis.__d={NGUYEN_LIEU,CONG_THUC,THUOC,NHIEM_VU,MON_LA,CHE_BOM,CAU_DO,NGAU_BIEN,DONG_CO,BO_DONG_CO,NgauBienLoi};', ctx);
const { NGUYEN_LIEU, CONG_THUC, THUOC, NHIEM_VU, MON_LA, CHE_BOM, CAU_DO, NGAU_BIEN: C, DONG_CO, BO_DONG_CO, NgauBienLoi: L } = ctx.__d;
const loi = [];
const NL = new Map(NGUYEN_LIEU.map((n) => [n.id, n]));
const gan = (a, b, e = 1e-9) => Math.abs(a - b) <= e;

/* ---------- 1. tỉ lệ ---------- */
const tong = C.bac.reduce((a, b) => a + b.tl, 0);
if (!gan(tong, 100)) loi.push(`tổng tỉ lệ cơ bản = ${tong}%, phải 100%`);
if (C.bac.length !== 5) loi.push('phải có đúng 5 bậc');
if (C.bac.some((b, i) => i && b.tl > C.bac[i - 1].tl)) loi.push('bậc cao phải hiếm hơn bậc thấp');
const dh = L.tiLeDaiHan(), tongDH = dh.reduce((a, b) => a + b, 0);
if (!gan(tongDH, 1, 1e-9)) loi.push(`tổng tỉ lệ dài hạn = ${tongDH}, phải 1`);
for (let i = 2; i < 5; i++) if (dh[i] + 1e-12 < C.bac[i].tl / 100) loi.push(`tỉ lệ dài hạn bậc ${C.bac[i].ten} (${dh[i]}) phải ≥ tỉ lệ cơ bản (bảo đảm chỉ cộng thêm)`);
// đối chiếu bằng cách khác: tần suất ≥ Vàng dài hạn phải ≥ 1/10, ≥ Huyền bí phải ≥ 1/50 (vì bảo đảm)
if (dh[2] + dh[3] + dh[4] < 1 / C.baoDamVang) loi.push('tần suất ≥ Vàng dài hạn nhỏ hơn 1/10, bảo đảm hỏng');
if (dh[3] + dh[4] < 1 / C.baoDamHuyen) loi.push('tần suất ≥ Huyền bí dài hạn nhỏ hơn 1/50, bảo đảm hỏng');
console.log('Tỉ lệ mỗi lượt:  ' + C.bac.map((b) => `${b.ten} ${b.tl}%`).join(' · ') + ` (tổng ${tong}%)`);
console.log('Tính cả bảo đảm: ' + C.bac.map((b, i) => `${b.ten} ${(dh[i] * 100).toFixed(3)}%`).join(' · ') + ` (tổng ${(tongDH * 100).toFixed(6)}%)`);

/* ---------- 2. bể món ---------- */
const BE = L.BE;
for (const k of ['dong', 'bac', 'vang', 'la', 'dc']) if (!BE[k].length) loi.push('bể rỗng: ' + k);
const coDuongKhac = (n) => {
  if (!n.mo) return true; // có sẵn từ đầu
  const m = n.mo;
  if (m.ngauBien) return false;
  if (m.doan || m.kp || m.dap || m.diem || m.tram) return true;
  if (m.nv) return NHIEM_VU.some((v) => (v.thuong.nl || []).includes(n.id));
  return false;
};
for (const k of ['dong', 'bac', 'vang']) for (const id of BE[k]) {
  const n = NL.get(id);
  if (!n) { loi.push(`bể ${k} có món không tồn tại: ${id}`); continue; }
  if (n.che) loi.push(`bể ${k} có món tự chế: ${id}`);
  if (!coDuongKhac(n)) loi.push(`nguyên liệu ${id} trong máy nhưng KHÔNG có đường mở khác`);
}
// chất lạ
const LA = new Set(BE.la);
if (LA.size < 6 || LA.size > 10) loi.push(`chất lạ phải 6–10 món, đang có ${LA.size}`);
const congThucPhu = new Set();
for (const id of LA) {
  const n = NL.get(id);
  if (!n || n.that !== false) loi.push(`chất lạ ${id} phải có that: false (KHÔNG CÓ THẬT)`);
  if (!n.mo || !n.mo.ngauBien || Object.keys(n.mo).length !== 1) loi.push(`chất lạ ${id} chỉ được mở bằng Máy Ngẫu Biến`);
  const dung = CONG_THUC.filter((c) => c.can.includes(id));
  if (!dung.length) loi.push(`chất lạ ${id} không dùng cho công thức nào`);
  for (const c of dung) {
    if (!c.thuoc || !THUOC[c.thuoc] || !THUOC[c.thuoc].bonus) loi.push(`chất lạ ${id} dùng cho ${c.thuoc || c.vat}, nhưng chỉ được dùng cho thuốc phụ (bonus)`);
    else congThucPhu.add(c.thuoc);
  }
  if (MON_LA.some((m) => m.can.includes(id))) loi.push(`món lạ (ghép nhanh) dùng chất lạ ${id}`);
  if (CHE_BOM.some((b) => (b.can || []).includes(id))) loi.push(`chuỗi bom dùng chất lạ ${id}`);
}
// thuốc phụ
const PHU = Object.keys(THUOC).filter((k) => THUOC[k].bonus);
for (const k of PHU) {
  const t = THUOC[k];
  if (t.nhan !== 'khongThat') loi.push(`thuốc phụ ${k} phải ghi nhan: 'khongThat'`);
  if (!CAU_DO[k]) loi.push(`thuốc phụ ${k} thiếu câu đố`);
  const ct = CONG_THUC.filter((c) => c.thuoc === k);
  if (!ct.length) loi.push(`thuốc phụ ${k} không có công thức`);
  if (!ct.some((c) => c.can.some((x) => LA.has(x)))) loi.push(`thuốc phụ ${k} không cần chất lạ nào`);
  if (CONG_THUC.some((c) => c.can.includes(k))) loi.push(`thuốc phụ ${k} bị công thức khác cần`);
  if (NHIEM_VU.some((v) => v.dk && v.dk.id === k)) loi.push(`nhiệm vụ cần thuốc phụ ${k} (không được chặn truyện)`);
}
for (const v of NHIEM_VU) if (v.dk && LA.has(v.dk.id)) loi.push(`nhiệm vụ cần chất lạ ${v.dk.id}`);
for (const v of NHIEM_VU) for (const id of v.thuong.nl || []) if (LA.has(id)) loi.push(`nhiệm vụ thưởng chất lạ ${id} (chất lạ chỉ có từ máy)`);
// động cơ
if (DONG_CO.length !== 10) loi.push('phải đúng 10 động cơ');
if (new Set(DONG_CO.map((d) => d.id)).size !== DONG_CO.length) loi.push('trùng id động cơ');
if (new Set(DONG_CO.map((d) => d.goc)).size !== 10 || DONG_CO.some((d) => !(d.goc >= 0 && d.goc <= 9))) loi.push('mỗi động cơ phải ứng một máy Hộp Máy khác nhau (goc 0–9)');
for (const d of DONG_CO) { if (!BO_DONG_CO.some((b) => b.id === d.bo)) loi.push('động cơ thuộc bộ lạ: ' + d.id); if (!d.ten || !d.nang || !d.ta) loi.push('động cơ thiếu chữ: ' + d.id); }
const CAM = /urani|uranium|plutoni|plutonium|cobalt|coban-60|co-60|PWR/i; // không ghi tên vật liệu hạt nhân thật trong game
for (const d of DONG_CO) if (CAM.test(d.ten + d.ta + d.nang)) loi.push('động cơ ghi tên vật liệu/máy hạt nhân thật: ' + d.id);
console.log(`Bể món: Đồng ${BE.dong.length} · Bạc ${BE.bac.length} · Vàng ${BE.vang.length} nguyên liệu + ${BE.la.length} chất lạ · ${BE.dc.length} động cơ. Thuốc phụ: ${PHU.length}.`);

/* ---------- 3. quay 100 lượt ---------- */
function taoCtx() {
  const mo = new Set(NGUYEN_LIEU.filter((n) => !n.mo && !n.che).map((n) => n.id)); let diem = 0;
  return { mo, get diem() { return diem; }, coNL: (id) => mo.has(id), moNL: (id) => { if (!NL.has(id)) throw new Error('mở món không tồn tại ' + id); mo.add(id); }, themDiem: (n) => { diem += n; } };
}
function rngHat(h) { return () => { h |= 0; h = (h + 0x6D2B79F5) | 0; let t = Math.imul(h ^ (h >>> 15), 1 | h); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const TIEN0 = { kp: 0, che: 0, nv: 0, manh: 0 };
{
  const st = L.moi(); const c = taoCtx(); st.them = 2000; // đủ bánh răng cho 100 lượt
  const rng = rngHat(20261220); const ra = [];
  try { for (let i = 0; i < 10; i++) ra.push(...L.quay(st, 10, TIEN0, rng, c)); } catch (e) { loi.push('quay 100 lượt bị lỗi: ' + e.message); }
  if (ra.length !== 100) loi.push(`quay 100 lượt chỉ ra ${ra.length} kết quả`);
  if (st.tieu !== 100 * C.gia || st.tong !== 100) loi.push('đếm bánh răng / số lượt sai');
  let chuoiV = 0, chuoiH = 0, maxV = 0, maxH = 0;
  for (const r of ra) {
    if (!C.bac[r.b]) loi.push('bậc lạ ' + r.b);
    const id = r.rap ? r.rap.id : r.id;
    if ((r.kieu === 'nl' || r.kieu === 'la') && !NL.has(r.id)) loi.push('ra nguyên liệu không tồn tại ' + r.id);
    if ((r.kieu === 'manh' || r.kieu === 'dc') && r.kq !== 'hoan' && !L.DC[id]) loi.push('ra động cơ không tồn tại ' + id);
    chuoiV = r.b >= 2 ? 0 : chuoiV + 1; chuoiH = r.b >= 3 ? 0 : chuoiH + 1; maxV = Math.max(maxV, chuoiV); maxH = Math.max(maxH, chuoiH);
  }
  if (maxV > C.baoDamVang - 1) loi.push(`có ${maxV} lượt liền chưa ra Vàng trở lên (tối đa ${C.baoDamVang - 1})`);
  if (maxH > C.baoDamHuyen - 1) loi.push(`có ${maxH} lượt liền chưa ra Huyền bí trở lên (tối đa ${C.baoDamHuyen - 1})`);
  const dem = C.bac.map((_, i) => ra.filter((r) => r.b === i).length);
  console.log(`100 lượt (hạt cố định): ${C.bac.map((b, i) => `${b.ten} ${dem[i]}`).join(' · ')}; chuỗi dài nhất chưa ≥ Vàng ${maxV}, chưa ≥ Huyền bí ${maxH}; Điểm lab đổi được ${c.diem}.`);
  // lưu rồi đọc lại phải giữ nguyên
  const lai = L.chuan(JSON.parse(JSON.stringify(st)));
  if (JSON.stringify(lai) !== JSON.stringify(st)) loi.push('lưu rồi đọc lại trạng thái bị lệch');
}
// Quay 10 = đúng 10 lượt lẻ (cùng dãy số ngẫu nhiên thì cùng kết quả)
{
  const a = L.moi(), b = L.moi(); a.them = b.them = 1000;
  const ra10 = L.quay(a, 10, TIEN0, rngHat(7), taoCtx()), r1 = rngHat(7), c1 = taoCtx(), ra1 = [];
  for (let i = 0; i < 10; i++) ra1.push(...L.quay(b, 1, TIEN0, r1, c1));
  if (JSON.stringify(ra10) !== JSON.stringify(ra1) || JSON.stringify(a) !== JSON.stringify(b)) loi.push('Quay 10 khác 10 lượt lẻ');
}
// thiếu bánh răng thì không quay
{ const st = L.moi(); if (L.quay(st, 10, TIEN0, Math.random, taoCtx()) !== null) loi.push('thiếu bánh răng (40 < 100) vẫn quay được'); if (st.tieu) loi.push('quay hỏng vẫn trừ bánh răng'); }
if (L.thuNhap(TIEN0) !== C.khoiDau) loi.push('người mới phải có đúng ' + C.khoiDau + ' bánh răng');

/* ---------- 4. số ngẫu nhiên xấu nhất ---------- */
{
  const st = L.moi(); st.them = 5000; const c = taoCtx(); const ra = L.quay(st, 100, TIEN0, () => 0, c);
  for (let i = 0; i < 100; i++) {
    const so = i + 1, b = ra[i].b;
    const can = so % 50 === 0 ? 3 : so % 10 === 0 ? 2 : 0;
    if (b !== can) loi.push(`số xấu nhất: lượt ${so} ra bậc ${C.bac[b].ten}, phải ${C.bac[can].ten}`);
    if ((so % 10 === 0) !== !!ra[i].baoDam) loi.push(`lượt ${so}: cờ "Bảo đảm" sai`);
  }
  console.log('Số ngẫu nhiên xấu nhất (luôn 0): lượt 10, 20, 30, 40 ra Vàng; lượt 50, 100 ra Huyền bí; còn lại Đồng. ' + (loi.some((x) => x.startsWith('số xấu')) ? 'SAI' : 'đúng'));
  // số gần 1 nhất: toàn Động cơ
  const s2 = L.moi(); s2.them = 500; const r2 = L.quay(s2, 40, TIEN0, () => 0.9999999, taoCtx());
  if (r2.some((r) => r.b !== 4)) loi.push('số gần 1 phải luôn ra Động cơ');
  // 40 lượt cùng 1 động cơ: 1 lần nhận + 3 sao + 36 lần hoàn
  const dcId = r2[0].id;
  if (r2[0].kq !== 'dcMoi' || r2[1].kq !== 'sao' || r2[3].sao !== 3 || r2[4].kq !== 'hoan' || s2.dc[dcId] !== 3) loi.push('trùng động cơ: nhận → ★1 → ★2 → ★3 → hoàn bánh răng sai');
  if (s2.them !== 500 + 36 * C.hoan.dc) loi.push('hoàn bánh răng khi đủ 3 sao sai');
}

/* ---------- 5. mảnh bản vẽ ---------- */
{
  const st = L.moi(); st.them = 100000; const c = taoCtx();
  const rHuyen = (() => { const lo = (C.bac[0].tl + C.bac[1].tl + C.bac[2].tl) / 100, hi = lo + C.bac[3].tl / 100; return (lo + hi) / 2; })();
  const ra = L.quay(st, 5, TIEN0, () => rHuyen, c);
  const d0 = DONG_CO[0].id;
  if (ra.some((r) => r.kieu !== 'manh' || r.id !== d0)) loi.push('mảnh phải vào động cơ đầu tiên chưa có (Bàn vẽ tự chọn)');
  if (!ra[4].rap || ra[4].rap.kq !== 'dcMoi' || !(d0 in st.dc) || st.manh[d0] !== 0) loi.push('5 mảnh phải ráp thành 1 động cơ');
  if (L.dichManh(st) !== DONG_CO[1].id) loi.push('ráp xong thì Bàn vẽ phải chuyển sang động cơ chưa có tiếp theo');
  // tự chọn bản vẽ của động cơ đã có → mảnh lên sao, tối đa 3
  st.theo = d0;
  const r3 = L.quay(st, 15, TIEN0, () => rHuyen, c);
  if (st.dc[d0] !== 3) loi.push(`15 mảnh cho động cơ đã có phải thức tỉnh tới 3 sao, đang ${st.dc[d0]}`);
  if (r3[4].rap.kq !== 'sao' || r3[14].rap.sao !== 3) loi.push('mảnh trùng phải ra sao');
  if (L.dichManh(st) === d0) loi.push('động cơ đủ 3 sao thì Bàn vẽ không được theo nữa');
  // cả 10 đủ 3 sao: mảnh hoàn bánh răng
  DONG_CO.forEach((d) => { st.dc[d.id] = 3; }); const truoc = st.them;
  const r4 = L.quay(st, 1, TIEN0, () => rHuyen, c);
  if (r4[0].kq !== 'hoan' || st.them !== truoc + C.hoan.manh) loi.push('mảnh khi mọi động cơ đủ 3 sao phải hoàn bánh răng');
  console.log('Mảnh: 5 mảnh → 1 động cơ; Bàn vẽ tự chuyển; mảnh trùng → sao tới 3; đủ sao → hoàn bánh răng.');
}
// trạng thái hỏng / cũ không làm vỡ
{ const s = L.chuan({ tieu: -5, demV: 99, demH: 'x', dc: { la: 2, phuongHoang: 9 }, manh: { phuongHoang: 12 }, theo: 'khongCo', lich: [null, { b: 9 }, { b: 1 }] });
  if (s.tieu !== 0 || s.demV !== C.baoDamVang - 1 || s.demH !== 0 || s.dc.phuongHoang !== 3 || 'la' in s.dc || s.manh.phuongHoang !== C.manhCan - 1 || s.theo !== null || s.lich.length !== 1) loi.push('chuan() không dọn được trạng thái hỏng'); }

if (loi.length) { console.log('LỖI:\n' + loi.join('\n')); process.exit(1); } else console.log('ĐẠT');
