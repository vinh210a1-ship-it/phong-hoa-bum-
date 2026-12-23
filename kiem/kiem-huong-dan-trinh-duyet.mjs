// Phép kiểm trên trình duyệt: hướng dẫn người mới (js/huong-dan.js), ở 1280 và 390 px.
//   A. người mới CHỈ bấm vào chỗ có dấu chấm than: phải tự đi hết lab → Xưởng → thầy uống thuốc, rồi 5 phản ứng → truyện chương 1
//   B. lạc đường: cho nhầm chất, tải lại giữa chừng, tắt, mở lại từ Sổ tay
//   C. người đã chơi từ trước (≥ 5 phản ứng) không bị nhắc; dữ liệu lưu hỏng không làm sập trang
// Chạy: node kiem/kiem-huong-dan-trinh-duyet.mjs [địa chỉ trang] [thư mục ảnh]
import { createRequire } from 'module'; import path from 'path'; import url from 'url';
const require = createRequire(import.meta.url);
let pw; try { pw = require('playwright'); } catch (e) { pw = createRequire(process.cwd() + '/x.js')('playwright'); }
const goc = path.join(path.dirname(url.fileURLToPath(import.meta.url)), '..');
const dich = process.argv[2] || url.pathToFileURL(path.join(goc, 'index.html')).href, anh = process.argv[3];
const loi = []; const b = await pw.chromium.launch();
const kiem = (dk, ten) => { if (!dk) loi.push(ten); };

async function moTrang(w, h, luu, ten) {
  const cx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: w < 500, deviceScaleFactor: anh ? 2 : 1 }); const p = await cx.newPage();
  p.on('pageerror', (e) => loi.push(`${ten} PAGEERR ${e.message}`));
  p.on('console', (m) => { if (m.type() === 'error' && !/fonts\.g|Failed to load resource/.test(m.text())) loi.push(`${ten} CONSOLE ${m.text()}`); });
  await cx.addInitScript((l) => { if (sessionStorage.x) return; sessionStorage.x = 1; localStorage.clear(); for (const k in l) localStorage.setItem(k, typeof l[k] === 'string' ? l[k] : JSON.stringify(l[k])); }, luu);
  await p.goto(dich, { waitUntil: 'load' });
  kiem(!(await p.isVisible('.hd-dau')), `${ten}: dấu hiện khi màn mở đầu còn che`);
  await p.click('#nVao');
  return p;
}
// Chờ dấu hiện rồi trả tên bước, lời, tâm đích; kiểm lời không tràn màn hình
async function dau(p, ten, han = 20000) {
  const co = await p.waitForFunction(() => { HuongDan.nhip(); return !document.querySelector('.hd-dau').hidden; }, null, { timeout: han, polling: 200 }).catch(() => null);
  if (!co) return null;
  await p.waitForTimeout(120);
  return p.evaluate(() => { const x = HuongDan.buoc(); if (!x || !x.el) return null; const r = x.el.getBoundingClientRect(), c = document.querySelector('.hd-chu').getBoundingClientRect(), g = document.querySelector('.hd-ghim').getBoundingClientRect(); return { id: x.id, chu: x.chu, x: r.left + r.width / 2, y: r.top + r.height / 2, tran: c.left < 0 || c.right > innerWidth + 1 || c.top < 0 || c.bottom > innerHeight + 1 || g.top < -12 || g.bottom > innerHeight + 12 }; });
}
async function dongHop(p) { // đóng thẻ phản ứng, màn khám phá
  await p.evaluate(() => { const m = document.getElementById('manThe'); if (!m.hidden) { const n = document.getElementById('nDong'); if (n) n.click(); else m.hidden = true; } });
  if (await p.isVisible('.st-kp')) { await p.keyboard.press('Escape'); await p.waitForTimeout(150); await p.evaluate(() => { const k = document.querySelector('.st-kp'); if (k) [...k.querySelectorAll('button')].pop().click(); }); }
}

async function nguoiMoi(w, h) {
  const ten = 'người mới ' + w, p = await moTrang(w, h, {}, ten), di = [];
  await p.evaluate(() => { Canh.tocDo = 4; });
  for (let i = 0; i < 24; i++) {
    if (await p.evaluate(() => !!HuongDan.S.da.dua)) break;
    const d = await dau(p, ten);
    if (!d) { loi.push(`${ten}: hết dấu sau các bước ${di.join(' > ')}`); break; }
    if (d.tran) loi.push(`${ten}: dấu "${d.chu}" tràn màn hình`);
    di.push(d.id);
    if (anh) { await p.waitForTimeout(350); await p.screenshot({ path: path.join(anh, `hd-${String(di.length).padStart(2, '0')}-${d.id}-${w}.png`) }); }
    await p.mouse.click(d.x, d.y); await p.waitForTimeout(300);
    if (d.id === 'tron') { await p.waitForFunction(() => HuongDan.S.da.pu && !__phb.G.dangChay, null, { timeout: 20000 }).catch(() => {}); await p.waitForTimeout(500); await dongHop(p); }
    if (d.id === 'dua') await p.waitForFunction(() => HuongDan.S.da.dua, null, { timeout: 12000 }).catch(() => {});
    if (d.id === 'nl-n-sua') { await p.waitForSelector('.st-kp', { timeout: 8000 }).catch(() => {}); await p.waitForTimeout(400); await dongHop(p); }
  }
  const mau = ['tu', 'lo-giam', 'lo-soda', 'xong-khoLab', 'tron', 'cua-xuong', 'tuX', 'nl-x-nam', 'nl-n-sua', 'xong-khoXuong', 'cua-gs', 'dua'];
  kiem(di.join() === mau.join(), `${ten}: thứ tự bước lạ: ${di.join(' > ')}`);
  kiem(await p.evaluate(() => HuongDan.S.da.pu && HuongDan.S.da.che && HuongDan.S.da.dua && __phb.G.khamPha.has('nui-lua') && CheTao.D.che.has('phatSang')), `${ten}: đi hết mà chưa đủ ba việc`);
  // còn thiếu phản ứng: chỉ về lab, rồi chỉ nút trợ giúp
  let d = await dau(p, ten); kiem(d && d.id === 'cua-lab' && /4 phản ứng/.test(d.chu), `${ten}: xong bài mở đầu mà không chỉ về lab`);
  if (anh) await p.screenshot({ path: path.join(anh, `hd-13-ve-lab-${w}.png`) });
  if (d) await p.mouse.click(d.x, d.y); d = await dau(p, ten); kiem(d && d.id === 'chi', `${ten}: về lab mà không chỉ nút trợ giúp`);
  if (d) await p.mouse.click(d.x, d.y); await p.waitForTimeout(300); kiem(await p.evaluate(() => !!HuongDan.S.thay.chi), `${ten}: bấm rồi mà dấu còn`);
  await p.evaluate(() => Kho.dong()); d = await dau(p, ten); kiem(d && d.id === 'soTay', `${ten}: không chỉ Sổ tay`);
  // phần 2 ở hai phòng kia: từng dấu một, bấm là hết
  await p.evaluate(() => { ['nui-lua', 'bapcai-giam', 'bapcai-soda', 'ran-den', 'dau-chay'].forEach((x) => __phb.G.khamPha.add(x)); Truyen.S.b = 'xong3'; Truyen.S.ket = 'B'; });
  for (const [ph, ds] of [['xuong', ['sach']], ['gs', ['banDo', 'liko', 'tuNB']]]) {
    await p.evaluate((ph) => Phong.diToi(ph), ph); await p.waitForTimeout(900);
    for (const id of ds) {
      d = await dau(p, ten); kiem(d && d.id === id, `${ten}: phòng ${ph} phải chỉ ${id}, đang chỉ ${d && d.id}`); if (!d) continue;
      if (d.tran) loi.push(`${ten}: dấu "${d.chu}" tràn màn hình`);
      if (anh) { await p.waitForTimeout(300); await p.screenshot({ path: path.join(anh, `hd-15-${id}-${w}.png`) }); }
      await p.mouse.click(d.x, d.y); await p.waitForTimeout(400); kiem(await p.evaluate((i) => !!HuongDan.S.thay[i], id), `${ten}: bấm ${id} rồi mà dấu còn`);
      if (id === 'banDo') kiem(await p.isVisible('#manThe'), `${ten}: chỉ vào bản đồ mà bấm không mở bản đồ`);
      await dongHop(p); await p.evaluate(() => { SachThuoc.dong(); NgauBien.dong(); });
    }
  }
  await p.evaluate(() => { Truyen.xoa(); Phong.diToi('lab'); });
  // đủ 5 phản ứng: dấu chỉ theo truyện
  await p.evaluate(() => { PHAN_UNG.slice(0, 8).forEach((x) => __phb.G.khamPha.add(x.id)); __phb.luu(); HuongDan.nhip(); });
  kiem(await p.evaluate(() => Truyen.buoc() === 'gs' && HuongDan.buoc().id === 'cua-gs'), `${ten}: truyện bắt đầu mà dấu không chỉ sang phòng thầy`);
  await p.context().close();
}
async function lacDuong() {
  const ten = 'lạc đường', p = await moTrang(1280, 800, {}, ten);
  await p.evaluate(() => { __phb.themChat('nuoc'); }); let d = await dau(p, ten); kiem(d && d.id === 'do', `${ten}: cho nhầm chất mà không chỉ nút đổ cốc`);
  if (d) await p.mouse.click(d.x, d.y); d = await dau(p, ten); kiem(d && d.id === 'tu', `${ten}: đổ cốc rồi mà không chỉ lại tủ`);
  await p.evaluate(() => { Kho.mo('khoLab'); [...document.getElementById('tab').children].find((x) => x.textContent === NHOM.find((n) => n.id === 'la').ten).click(); });
  d = await dau(p, ten); kiem(d && d.id === 'nhom', `${ten}: đang ở ngăn khác mà không chỉ ngăn đúng`); if (d) await p.mouse.click(d.x, d.y);
  d = await dau(p, ten); kiem(d && d.id === 'lo-giam', `${ten}: mở đúng ngăn mà không chỉ giấm`);
  await p.evaluate(() => { Kho.dong(); HuongDan.su('pu', 'x'); }); await p.reload({ waitUntil: 'load' }); await p.click('#nVao');
  d = await dau(p, ten); kiem(d && d.id === 'cua-xuong', `${ten}: tải lại trang thì quên bước`);
  await p.click('.hd-tat'); await p.waitForTimeout(400); kiem(!(await p.isVisible('.hd-dau')), `${ten}: bấm tắt mà dấu còn`);
  await p.reload({ waitUntil: 'load' }); await p.click('#nVao'); await p.waitForTimeout(700); kiem(!(await p.isVisible('.hd-dau')), `${ten}: tải lại thì dấu tự bật`);
  await p.click('#nSoTay'); await p.waitForTimeout(200); if (anh) await p.screenshot({ path: path.join(anh, 'hd-20-so-tay-1280.png') });
  await p.click('#nHuongDan'); d = await dau(p, ten); kiem(d && d.id === 'tu', `${ten}: mở lại từ Sổ tay không chạy từ đầu`);
  await p.context().close();
}
async function nguoiCu() {
  const p = await moTrang(1280, 800, {}, 'mẫu lưu'); // lấy đúng dạng bản lưu của game
  await p.evaluate(() => { PHAN_UNG.slice(0, 12).forEach((x) => __phb.G.khamPha.add(x.id)); __phb.luu(); localStorage.removeItem('phb:huong-dan'); });
  await p.reload({ waitUntil: 'load' }); await p.click('#nVao'); await p.waitForTimeout(900);
  kiem(await p.evaluate(() => HuongDan.S.tat) && !(await p.isVisible('.hd-dau')), 'người cũ: vẫn bị nhắc'); await p.context().close();
  const q = await moTrang(1280, 800, { 'phb:huong-dan': '{hỏng' }, 'lưu hỏng'); const d = await dau(q, 'lưu hỏng'); kiem(d && d.id === 'tu', 'lưu hỏng: không chạy lại từ đầu'); await q.context().close();
}
await Promise.all([nguoiMoi(1280, 800), nguoiMoi(390, 844), lacDuong(), nguoiCu()]);
await b.close();
if (loi.length) { console.log('LỖI:\n- ' + loi.join('\n- ')); process.exit(1); }
console.log('Hướng dẫn người mới: đi theo dấu chấm than (1280 và 390 px), lạc đường, tắt/mở lại, người cũ, lưu hỏng. ĐẠT');
