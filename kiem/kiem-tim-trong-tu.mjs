// Phép kiểm trên trình duyệt: ô tìm nhanh (kính lúp) trong Tủ hóa chất và Tủ nguyên liệu (js/kho.js), ở 1280 và 390 px.
// Chạy: node kiem/kiem-tim-trong-tu.mjs [địa chỉ trang] [thư mục ảnh]
import { createRequire } from 'module'; import path from 'path'; import url from 'url';
const require = createRequire(import.meta.url);
let pw; try { pw = require('playwright'); } catch (e) { pw = createRequire(process.cwd() + '/x.js')('playwright'); }
const goc = path.join(path.dirname(url.fileURLToPath(import.meta.url)), '..');
const dich = process.argv[2] || url.pathToFileURL(path.join(goc, 'index.html')).href, anh = process.argv[3];
const loi = []; const b = await pw.chromium.launch();
const kiem = (dk, ten) => { if (!dk) loi.push(ten); };
const hien = (p, sel) => p.$$eval(sel, (ds) => ds.filter((e) => e.offsetParent).map((e) => e.textContent.trim()));

for (const [w, h] of [[1280, 800], [390, 844]]) {
  const cx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: w < 500, deviceScaleFactor: anh ? 2 : 1 }); const p = await cx.newPage();
  p.on('pageerror', (e) => loi.push(`${w} PAGEERR ${e.message}`));
  await p.goto(dich, { waitUntil: 'load' }); await p.click('#nVao');
  await p.evaluate(() => window.HuongDan && HuongDan.tat && HuongDan.tat());

  // --- lab: tìm khắp các ngăn, không dấu, công thức có chỉ số dưới
  await p.evaluate(() => Kho.mo('khoLab'));
  const o = '#khoLab .kt-o';
  kiem(await p.isVisible(o), `${w}: không thấy ô tìm trong tủ hóa chất`);
  await p.fill(o, 'dong');
  let ds = await hien(p, '#chat .lo'); kiem(ds.some((t) => /Đồng/.test(t)), `${w}: gõ "dong" không ra Đồng (${ds.join(' | ')})`);
  if (anh) await p.screenshot({ path: path.join(anh, `tu-lab-${w}.png`) });
  await p.fill(o, 'cuso4'); ds = await hien(p, '#chat .lo'); kiem(ds.length >= 1 && ds.every((t) => /CuSO/.test(t)), `${w}: gõ "cuso4" ra ${ds.join(' | ')}`);
  await p.fill(o, 'zzzz'); kiem(await p.isVisible('#khoLab .kt-trong'), `${w}: không báo "không thấy"`);
  await p.fill(o, 'nat'); await p.press(o, 'Enter');
  kiem(await p.evaluate(() => __phb.G.coc.length === 1), `${w}: Enter không cho chất đầu tiên vào cốc`);
  await p.evaluate(() => Kho.dong()); await p.evaluate(() => Kho.mo('khoLab'));
  kiem(await p.inputValue(o) === '' && (await hien(p, '#chat .lo')).length > 3, `${w}: mở lại tủ mà vẫn còn kết quả tìm cũ`);
  await p.evaluate(() => Kho.dong());

  // --- xưởng: ẩn món không khớp, ẩn tiêu đề nhóm trống
  await p.evaluate(() => Kho.mo('khoXuong'));
  const ox = '#khoXuong .kt-o', tong = (await hien(p, '#xNL .nl')).length;
  const ten1 = await p.$eval('#xNL .nl:last-of-type b', (e) => e.textContent);
  await p.fill(ox, ten1.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[đĐ]/g, 'd').slice(0, 6));
  ds = await hien(p, '#xNL .nl'); kiem(ds.length >= 1 && ds.length < tong && ds.some((t) => t.includes(ten1)), `${w}: tìm "${ten1}" ra ${ds.length}/${tong}`);
  if (anh) await p.screenshot({ path: path.join(anh, `tu-xuong-${w}.png`) });
  await p.keyboard.press('Escape'); kiem((await hien(p, '#xNL .nl')).length === tong && await p.isVisible('#khoXuong'), `${w}: Esc lần 1 phải xóa chữ, chưa đóng tủ`);
  await p.keyboard.press('Escape'); kiem(!(await p.isVisible('#khoXuong')), `${w}: Esc lần 2 không đóng tủ`);
  await cx.close();
}
await b.close();
console.log(loi.length ? 'LỖI:\n' + loi.join('\n') : 'ĐẠT: ô tìm trong tủ (1280, 390)');
process.exit(loi.length ? 1 : 0);
