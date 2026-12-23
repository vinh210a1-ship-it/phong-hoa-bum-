// Phép kiểm trình duyệt cho hiệu ứng thuốc bậc 5–8 (gói 7).
// Chạy: node kiem/kiem-hieu-ung.mjs <địa chỉ trang>. Kiểm: mọi thuốc bậc ≥ 5 chạy hiệu ứng không lỗi, tự kết thúc đúng
// thời lượng (bậc 5 ~1,6 s ... bậc 8 ~5,8 s), bấm là bỏ qua, nút Giảm chớp lưu được, lần sau chạy bản ngắn,
// chế lần đầu thì hiệu ứng chạy rồi mới hiện thẻ "Trang ... đã phục hồi".
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
let pw; try { pw = require('playwright'); } catch (e) { pw = createRequire(process.cwd() + '/x.js')('playwright'); }
const dich = process.argv[2] || 'http://localhost:5190/index.html';
const b = await pw.chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 800 } });
const loi = []; p.on('pageerror', (e) => loi.push(e.message));
await p.goto(dich); await p.evaluate(() => { localStorage.clear(); localStorage.setItem('phb:admin', JSON.stringify('6pwoxvsn8n')); }); await p.reload(); await p.waitForTimeout(800);
const r = await p.evaluate(async () => {
  const cho = (ms) => new Promise((x) => setTimeout(x, ms)); const o = { sai: [], ds: 0 };
  const ds = Object.keys(THUOC).filter((k) => HieuUng.coHieuUng(k));
  o.ds = ds.length;
  for (const id of ds) {
    const bd = performance.now(); await HieuUng.chay(id, { xemLai: true }); const giay = (performance.now() - bd) / 1000;
    const can = { 5: 1.6, 6: 2.6, 7: 3.6, 8: 5.8 }[THUOC[id].hiem];
    if (Math.abs(giay - can) > 0.6) o.sai.push(`${id}: chạy ${giay.toFixed(2)} s, cần ~${can} s`);
    await cho(320); if (document.querySelector('.hu-lop')) o.sai.push(id + ': lớp hiệu ứng không tự gỡ');
  }
  // bấm để bỏ qua
  const pr = HieuUng.chay('voCuc', { xemLai: true }); await cho(300); document.querySelector('.hu-lop').click();
  const kq = await Promise.race([pr.then(() => 'xong'), cho(800).then(() => 'treo')]); if (kq !== 'xong') o.sai.push('bấm không bỏ qua được');
  // Giảm chớp lưu được
  HieuUng.chay('disco', { xemLai: true }); await cho(100); const g0 = HieuUng.giamChop; document.querySelector('.hu-giam').click();
  o.giam = HieuUng.giamChop !== g0 && JSON.parse(localStorage.getItem('phb:giam-chop')) === HieuUng.giamChop && !!document.querySelector('.hu-lop');
  document.querySelector('.hu-lop').click(); await cho(300);
  // lần sau bản ngắn
  const bd = performance.now(); await HieuUng.chay('sieuSao'); o.ngan = (performance.now() - bd) / 1000 < 1.6;
  // chế lần đầu: hiệu ứng rồi mới thẻ trang mới
  SachThuoc.khamPha('meoKhongLo', 20); await cho(200);
  o.thuTu = !!document.querySelector('.hu-lop') && !document.querySelector('.st-kp');
  document.querySelector('.hu-lop').click(); await cho(350); o.theSau = !!document.querySelector('.st-kp');
  return o;
});
await b.close();
const hong = [...r.sai];
if (!r.giam) hong.push('nút Giảm chớp không lưu'); if (!r.ngan) hong.push('lần sau không chạy bản ngắn'); if (!r.thuTu || !r.theSau) hong.push('thứ tự hiệu ứng → thẻ trang mới sai');
console.log(`Hiệu ứng: ${r.ds} thuốc bậc 5–8.`);
if (loi.length) hong.push(...loi.map((x) => 'Lỗi trang: ' + x));
if (hong.length) { console.log('HỎNG:\n' + hong.join('\n')); process.exit(1); } else console.log('ĐẠT');
