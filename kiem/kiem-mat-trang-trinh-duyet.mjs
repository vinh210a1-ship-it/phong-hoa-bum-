// Kiểm Mặt Trăng Bạc trong game (js/mat-trang.js, mat-trang/): mở bằng file:// từ hàng nút Khảo sát, chơi hết vòng thả dây → leo → lấy muối, muối có ở Xưởng, đóng cảnh thì dọn sạch.
//   anh = máy không có card thật thì tự chơi bằng ảnh (đủ tám ảnh, đúng cỡ)  ·  3d = dựng 3D thật, tự nhích đồng hồ của cảnh cho khỏi chờ
// Chạy: NODE_PATH=$(npm root -g) node kiem/kiem-mat-trang-trinh-duyet.mjs [thư mục ảnh | -] [anh | 3d]     phần 3d mất khoảng một phút (vẽ 3D bằng chip thường)
import { createRequire } from 'module'; import path from 'path'; import url from 'url';
const require = createRequire(import.meta.url);
let pw; try { pw = require('playwright'); } catch (e) { pw = createRequire(process.cwd() + '/x.js')('playwright'); }
const trang = url.pathToFileURL(path.join(path.dirname(url.fileURLToPath(import.meta.url)), '..', 'index.html')).href;
const anh = process.argv[2] && process.argv[2] !== '-' ? process.argv[2] : '', chi = process.argv[3], loi = [];
const b = await pw.chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const kiem = (dk, ten) => { if (!dk) loi.push(ten); };

async function mo(ten, w, h, nho = {}) {
  const cx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: w < 500 }), p = await cx.newPage();
  p.on('pageerror', (e) => loi.push(`${ten} PAGEERR ${e.message}`));
  p.on('console', (m) => { if (/Mặt Trăng Bạc: không/.test(m.text()) || (m.type() === 'error' && !/fonts\.g|Failed to load|ERR_/.test(m.text()))) loi.push(`${ten} ${m.type()} ${m.text().slice(0, 200)}`); });
  p.on('requestfailed', (r) => { if (!/fonts\.g/.test(r.url())) loi.push(`${ten} thiếu file ${r.url().slice(-60)}`); });
  await cx.addInitScript((l) => { if (parent !== window) return; for (const k in l) if (!localStorage.getItem(k)) localStorage.setItem(k, l[k]); }, nho);
  await p.goto(trang, { waitUntil: 'load' });
  const luu = () => p.evaluate(() => ({ mo: CheTao.coNL('r-muoitrang'), da: localStorage.getItem('phb:mat-trang'), nho: localStorage.getItem('phb:trang-3d') }));
  // bốn vùng cũ không cần dựng ở bài này: thay bằng động cơ rỗng cho nhanh
  await p.evaluate(() => { window.taoHaiTrinh = () => new Proxy({}, { get: () => () => 0 }); });
  const vao = async () => {
    await p.evaluate(() => document.querySelector('#vExplore').click()); await p.waitForSelector('#vBay[open] .mt-nut'); const chu = await p.evaluate(() => [...document.querySelectorAll('#vRoutes button')].map((n) => n.textContent.trim()).join('|'));
    await p.click('.mt-nut'); await p.waitForSelector('.mt-hop[open] iframe'); const k = await (await p.$('.mt-hop iframe')).contentFrame(); await k.waitForFunction(() => document.body.className); return [k, chu];
  };
  const sach = () => p.evaluate(() => !document.querySelector('.mt-hop') && !document.documentElement.classList.contains('mt-kin') && !document.querySelector('#vBay').open && getComputedStyle(document.querySelector('.app')).visibility === 'visible');
  return { p, vao, luu, sach, chup: async (n) => { if (anh) await p.screenshot({ path: path.join(anh, `trang-${ten}-${n}-${w}.png`) }); }, xong: () => cx.close() };
}
const nut = (k) => k.evaluate(() => [document.querySelector('#nChinh').textContent, document.querySelector('#nChinh').disabled]);

const CAC = {
  async anh() {
    for (const [w, h] of [[1280, 800], [390, 844]]) {
      const o = await mo('anh', w, h), [k, chu] = await o.vao(); kiem(/^Vịnh.*\|Rừng.*\|Thành mây.*\|Vực sâu.*\|Mặt trăng$/.test(chu), 'hàng nút: ' + chu);
      kiem(await k.evaluate(() => document.body.className === 'bang-anh'), 'máy không có card thật mà không chơi bằng ảnh'); kiem(!(await o.p.evaluate(() => document.querySelector('#vBay').open)), 'mở Mặt Trăng mà vùng cũ còn mở');
      for (const t of ['mo', 'moc', 'dinh', 'lay']) for (const [kieu, rong, cao] of [['ngang', 2376, 1080], ['doc', 1080, 2400]]) kiem(await k.evaluate(([s, r, c]) => new Promise((xong) => { const i = new Image(); i.onload = () => xong(i.naturalWidth === r && i.naturalHeight === c); i.onerror = () => xong(false); i.src = s; }), [`anh/${kieu}-${t}.webp`, rong, cao]), `ảnh ${kieu}-${t}.webp thiếu hoặc sai cỡ`);
      await k.waitForSelector('#anh img.hien'); await o.p.waitForTimeout(1100); await o.chup('1-mo'); kiem(!(await o.luu()).mo, 'chưa chơi mà đã có muối mặt trăng');
      for (const [n, ten] of [['Thả dây đồng', '2-moc'], ['Leo lên', '3-dinh'], ['Lấy muối mặt trăng', '4-lay'], ['Xuống hồ', '5-xuong']]) {
        await k.waitForFunction((n) => { const x = document.querySelector('#nChinh'); return x.textContent === n && !x.disabled; }, n, { timeout: 12000 }).catch(async () => loi.push(`${w}: đợi nút "${n}" mà thấy ${await nut(k)}`)); if (n !== 'Thả dây đồng') { await o.p.waitForTimeout(900); await o.chup(ten); }
        await k.click('#nChinh'); if (n === 'Lấy muối mặt trăng') { await k.waitForSelector('#nhan.hien'); await o.p.waitForTimeout(500); await o.chup('nhan'); }
      }
      const l = await o.luu(); kiem(l.mo && l.da === '1', 'lấy muối rồi mà Xưởng chưa mở: ' + JSON.stringify(l));
      await k.click('#nVe'); await o.p.waitForFunction(() => !document.querySelector('.mt-hop')); kiem(await o.sach(), 'đóng cảnh chưa dọn sạch');
      const [k2, chu2] = await o.vao(); kiem(/Mặt trăng ✓$/.test(chu2), 'lấy rồi mà nút chưa có dấu ✓: ' + chu2); await k2.press('body', 'Escape'); await o.p.waitForFunction(() => !document.querySelector('.mt-hop'), null, { timeout: 5000 }).catch(() => loi.push('Escape không đóng được cảnh')); await o.xong();
    }
  },
  async '3d'() {
    const o = await mo('3d', 640, 400, { 'phb:trang-3d': '1', 'phb:trang-muc': 'thap' }), [k] = await o.vao();
    kiem(await k.evaluate(() => document.body.className === 'dang-mo' && document.querySelector('#nChinh').offsetParent === null), 'lúc dựng 3D phải hiện thanh chờ, chưa cho bấm'); kiem((await o.luu()).nho.startsWith('dang:'), 'chưa ghi dấu đang dựng'); await k.waitForSelector('#anh img.hien'); await o.p.waitForTimeout(900); await o.chup('0-cho');
    await k.waitForFunction(() => document.body.classList.contains('co-3d'), null, { timeout: 150000, polling: 300 }).catch(async () => loi.push('không dựng được 3D: ' + await k.evaluate(() => (window.__mau || {}).loi)));
    await k.evaluate(() => __mau.dung()); kiem((await o.luu()).nho === '1', 'dựng xong mà dấu đang dựng chưa xóa'); const buoc = (s) => k.evaluate((s) => __mau.buoc(s).pha, s), ve = () => k.evaluate(() => { __mau.veKhung(0); });
    await o.p.waitForTimeout(1700); await ve(); await o.chup('1-mo');
    for (const [n, s, pha] of [['Thả dây đồng', 40, 'leoDuoc'], ['Leo lên', 30, 'dinh'], ['Lấy muối mặt trăng', 3, 'layXong'], ['Xuống hồ', 6, 'het']]) { const [chu, tat] = await nut(k); kiem(chu === n && !tat, `3d: đáng lẽ là nút "${n}", đang là "${chu}"`); await k.evaluate(() => document.querySelector('#nChinh').click()); const p = await buoc(s); kiem(p === pha, `3d: sau "${n}" phải tới ${pha}, đang ở ${p}`); await ve(); await o.chup(pha); }
    const l = await o.luu(); kiem(l.mo && l.da === '1', '3d: lấy muối rồi mà Xưởng chưa mở'); await k.press('body', 'Escape'); await o.p.waitForFunction(() => !document.querySelector('.mt-hop'), null, { timeout: 8000 }).catch(() => loi.push('3d: Escape không đóng được cảnh')); kiem(await o.sach(), '3d: đóng cảnh chưa dọn sạch'); await o.xong();
  }
};
for (const t of Object.keys(CAC)) if (!chi || chi === t) { try { await CAC[t](); } catch (e) { loi.push(`${t}: ${String(e.message || e).slice(0, 300)}`); } }
await b.close(); console.log(loi.length ? 'LỖI:\n- ' + [...new Set(loi)].join('\n- ') : 'Mặt Trăng Bạc' + (chi ? ' (' + chi + ')' : '') + ': ĐẠT'); process.exit(loi.length ? 1 : 0);
