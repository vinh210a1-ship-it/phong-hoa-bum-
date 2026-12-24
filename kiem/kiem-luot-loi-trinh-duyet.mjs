// Phép kiểm trên trình duyệt: mỗi lúc chỉ một khung chữ (js/luot-loi.js) và dấu chấm than không đè lên lời nào, ở 1366 và 390 px.
//   Cứ 100 ms đọc mọi khung chữ đang hiện; hai người cùng nói, hoặc hai khung chồng lên nhau quá 0,2 giây là lỗi.
//   A. người mới đi theo dấu chấm than   B. vào thẳng phòng thầy rồi bấm lung tung, nhiều lời đến cùng lúc
//   C. truyện phần 1 từ tiếng thầy gọi tới buổi chiều có ván cờ     D. người đang giữa truyện bấm "Hướng dẫn": dấu phải hiện lại
// Chạy: node kiem/kiem-luot-loi-trinh-duyet.mjs <địa chỉ trang> [thư mục ảnh khi có lỗi, hoặc -] [chạy riêng: moi | thay | truyen | molai]
import { createRequire } from 'module'; import path from 'path'; import url from 'url';
const require = createRequire(import.meta.url);
let pw; try { pw = require('playwright'); } catch (e) { pw = createRequire(process.cwd() + '/x.js')('playwright'); }
const goc = path.join(path.dirname(url.fileURLToPath(import.meta.url)), '..');
const dich = process.argv[2] || url.pathToFileURL(path.join(goc, 'index.html')).href, anh = process.argv[3] === '-' ? '' : process.argv[3], rieng = process.argv[4];
const loi = []; const b = await pw.chromium.launch();

function doChong() { // chạy trong trang
  const S = { labThay: '#loi.hien', xuongThay: '#xLoi.hien', thay: '#gsLoi.hien', liko: '#likoLoi.hien', thongBao: '#toast > div', nhiemVu: '.bang-bao', dauChu: '.hd-dau:not([hidden]) .hd-chu', dauGhim: '.hd-dau:not([hidden]) .hd-ghim', manhMoi: '.tr-nhat', truyen: '.tr-lop:not([hidden]) .tr-khung', the: '#manThe:not([hidden]) .hop', khamPha: '.st-kp' };
  const DUOI = ['labThay', 'xuongThay', 'thay', 'liko']; // nằm dưới lớp tối của thẻ và màn khám phá, không tính là chồng
  const NOI = ['labThay', 'xuongThay', 'thay', 'liko', 'truyen'];
  window.__chong = {}; window.__dau = [];
  setInterval(() => {
    const r = [];
    for (const k in S) document.querySelectorAll(S[k]).forEach((e) => { const c = getComputedStyle(e), q = e.getBoundingClientRect(); if (c.visibility !== 'hidden' && c.display !== 'none' && q.width && +c.opacity > 0.3) r.push({ k, q, t: e.textContent.trim().slice(0, 50) }); });
    for (let i = 0; i < r.length; i++) for (let j = i + 1; j < r.length; j++) {
      const x = r[i], y = r[j]; if (x.k.startsWith('dau') && y.k.startsWith('dau')) continue; if (DUOI.includes(x.k) && ['the', 'khamPha'].includes(y.k)) continue;
      const de = Math.min(x.q.right, y.q.right) - Math.max(x.q.left, y.q.left) > 3 && Math.min(x.q.bottom, y.q.bottom) - Math.max(x.q.top, y.q.top) > 3;
      if (!de && !(NOI.includes(x.k) && NOI.includes(y.k))) continue;
      const k = x.k + '+' + y.k; (__chong[k] = __chong[k] || { n: 0, a: x.t, b: y.t }).n++;
    }
    const d = document.querySelector('.hd-dau'), h = d.hidden ? '' : d.querySelector('span').textContent, c = __dau[__dau.length - 1];
    if (!c || c.h !== h) __dau.push({ h, t: performance.now() });
  }, 100);
}
const cho = (p, t) => p.waitForTimeout(t);
const dong = (p) => p.evaluate(() => { const m = document.getElementById('manThe'); if (!m.hidden) { const n = document.getElementById('nDong') || m.querySelector('[data-tr-dong]'); if (n) n.click(); else m.hidden = true; } });
const dongKP = async (p) => { await p.waitForSelector('.st-kp', { timeout: 8000 }).catch(() => {}); await cho(p, 500); await p.keyboard.press('Escape'); await cho(p, 200); await p.evaluate(() => { const k = document.querySelector('.st-kp'); if (k) [...k.querySelectorAll('button')].pop().click(); }); };
const docCanh = async (p) => { await p.waitForSelector('.tr-lop:not([hidden])', { timeout: 25000 }); for (let i = 0; i < 60 && await p.isVisible('.tr-lop'); i++) { await cho(p, 180); await p.keyboard.press('Space'); } };

async function chay(ten, w, h, fn) {
  const cx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: w < 500 }), p = await cx.newPage(); ten += ' ' + w;
  p.on('pageerror', (e) => loi.push(`${ten} PAGEERR ${e.message}`));
  await p.goto(dich, { waitUntil: 'load' }); await p.evaluate(doChong); await p.click('#nVao');
  let dang = true; const da = new Set();
  const canh = (async () => { while (dang && anh) { for (const k of await p.evaluate(() => Object.keys(__chong).filter((k) => __chong[k].n > 2)).catch(() => [])) if (!da.has(k)) { da.add(k); await p.screenshot({ path: path.join(anh, `chong-${ten}-${k}.png`.replace(/ /g, '-')) }).catch(() => {}); } await new Promise((r) => setTimeout(r, 200)); } })();
  try { await fn(p, ten); } catch (e) { loi.push(`${ten}: ${e.message.split('\n')[0]}`); if (anh) await p.screenshot({ path: path.join(anh, `hong-${ten}.png`.replace(/ /g, '-')) }); }
  dang = false; await canh;
  const { chong, dau } = await p.evaluate(() => ({ chong: __chong, dau: __dau }));
  for (const k in chong) if (chong[k].n > 2) loi.push(`${ten}: ${k} chồng nhau ${(chong[k].n / 10).toFixed(1)} s ("${chong[k].a}" / "${chong[k].b}")`);
  for (let i = 1; i + 1 < dau.length; i++) if (!dau[i].h && dau[i - 1].h === dau[i + 1].h && dau[i + 1].t - dau[i].t < 350) loi.push(`${ten}: dấu "${dau[i - 1].h}" nhấp nháy`);
  await cx.close();
}
async function nguoiMoi(p, ten) {
  await p.evaluate(() => { Canh.tocDo = 3; }); const di = [];
  for (let i = 0; i < 14; i++) {
    await p.waitForFunction(() => !document.querySelector('.hd-dau').hidden, null, { timeout: 15000 }); await cho(p, 500);
    const d = await p.evaluate(() => { const x = HuongDan.buoc(); if (!x || !x.el) return null; const r = x.el.getBoundingClientRect(); return { id: x.id, x: r.left + r.width / 2, y: r.top + r.height / 2 }; }); if (!d) continue;
    di.push(d.id); await p.mouse.click(d.x, d.y); await cho(p, 350);
    if (d.id === 'tron') { await p.waitForFunction(() => HuongDan.S.da.pu && !__phb.G.dangChay, null, { timeout: 20000 }); await cho(p, 1500); await dong(p); }
    if (d.id === 'nl-n-sua') await dongKP(p);
    if (d.id === 'dua') { await cho(p, 11000); return; }
  }
  loi.push(`${ten}: không đi hết: ${di.join(' > ')}`);
}
async function phongThay(p, ten) {
  await p.evaluate(() => Phong.diToi('gs')); if (!(await p.waitForFunction(() => document.getElementById('likoLoi').classList.contains('hien'), null, { timeout: 14000 }).catch(() => null))) loi.push(`${ten}: thầy nói xong mà Liko không nói tiếp`);
  await p.evaluate(() => { const l = document.getElementById('likoLoi'); l.click(); l.click(); }); await cho(p, 200); // hiện hết câu, rồi qua
  if (await p.evaluate(() => document.getElementById('likoLoi').classList.contains('hien'))) loi.push(`${ten}: bấm vào khung lời mà không qua`);
  await p.evaluate(() => { CheTao.noiLiko('Câu một của Liko.', 'vui', { cho: true }); Phong.noiGS('Câu của thầy.', 'vui', { cho: true }); __phb.toast('Một thông báo'); __phb.toast('Thông báo thứ hai'); PHAN_UNG.slice(0, 3).forEach((x) => { __phb.G.khamPha.add(x.id); CheTao.su('pu', x.id); }); });
  await cho(p, 3000); await p.click('#gsKhung', { force: true }); await cho(p, 400); await p.click('#likoKhung', { force: true }); await cho(p, 12000);
}
async function truyen(p, ten) {
  await p.evaluate(() => { Canh.tocDo = 3; HuongDan.S.da = { pu: 1, che: 1, dua: 1 }; BanDo.S.truyen.gt = 1; PHAN_UNG.slice(0, 6).forEach((x) => __phb.G.khamPha.add(x.id)); __phb.luu(); CheTao.su('pu', PHAN_UNG[0].id); });
  const coDau = async (chu, lau = 15000) => { if (!(await p.waitForFunction((c) => !document.querySelector('.hd-dau').hidden && document.querySelector('.hd-dau span').textContent === c, chu, { timeout: lau }).catch(() => null))) loi.push(`${ten}: thiếu dấu "${chu}"`); };
  await coDau('Thầy vừa kêu lên, sang xem!'); await p.evaluate(() => Phong.diToi('gs')); await docCanh(p);
  await coDau('Về lab hỏi mấy cái đinh'); await p.evaluate(() => Phong.diToi('lab')); await docCanh(p); await coDau('Bí thì bấm đây');
  for (const m of [['dinhsat', 'nuoc'], ['dinhsat', 'dau', 'nuoc']]) { await p.evaluate(async (m) => { for (const x of m) await __phb.themChat(x); }, m); await p.click('#nTron'); await cho(p, 300); await p.waitForFunction(() => !__phb.G.dangChay, null, { timeout: 20000 }); await cho(p, 900); await dong(p); await cho(p, 500); }
  await docCanh(p); await coDau('Sang Xưởng'); await p.evaluate(() => { Phong.diToi('xuong'); Kho.mo('khoXuong'); }); await cho(p, 900); await p.evaluate(() => { GhepNhanh.ghep('n-dau', 'x-khoi'); }); await dongKP(p); await docCanh(p);
  await coDau('Đem chai về lau đồng hồ'); await p.evaluate(() => Phong.diToi('gs')); await coDau('Lau giúp thầy nhé'); if (anh) await p.screenshot({ path: path.join(anh, `chai-${ten}.png`.replace(/ /g, '-')) });
  await p.click('.tr-chai', { force: true }); await docCanh(p); await p.waitForSelector('.lr-lop', { timeout: 9000 }); await cho(p, 500); await p.mouse.move(p.viewportSize().width / 2, 380); await p.mouse.down(); await p.mouse.move(p.viewportSize().width / 2 + 60, 420, { steps: 6 }); await p.mouse.up(); await p.click('.lr-giup'); await p.waitForSelector('.lr-lop', { state: 'detached', timeout: 9000 });
  await docCanh(p); await cho(p, 1800); if (await p.isVisible('.tr-lop')) await docCanh(p); const o = await p.evaluate(() => Truyen.buoc()); // câu thầy khen, rồi lời mở đầu buổi chiều if (o !== 'chieu') loi.push(`${ten}: lau xong đồng hồ mà chưa sang buổi chiều (đang ở ${o})`);
  await coDau('Đánh cờ với Liko', 32000);
}
async function moLai(p, ten) {
  await p.evaluate(() => { PHAN_UNG.slice(0, 12).forEach((x) => __phb.G.khamPha.add(x.id)); __phb.luu(); Truyen.S.b = 'lab'; HuongDan.S.tat = true; });
  await cho(p, 1500); if (await p.isVisible('.tr-lop')) await docCanh(p);
  await p.evaluate(() => HuongDan.choiLai()); await cho(p, 700);
  if (await p.evaluate(() => { const x = HuongDan.buoc(); return !x || x.id !== 'tu'; })) loi.push(`${ten}: bấm Hướng dẫn giữa truyện mà không có dấu`);
  await p.evaluate(() => { HuongDan.S.da = { pu: 1, che: 1 }; Phong.themTui({ loai: 'thuoc', thuoc: 'dauPhuSuong', g: 20 }); Phong.diToi('gs'); });
  if (await p.evaluate(() => { const x = HuongDan.buoc(); return x && x.id === 'dua'; })) loi.push(`${ten}: mời thầy uống mất chai dùng để phủ đồng hồ`);
}
const MUC = { moi: ['người mới', nguoiMoi], thay: ['phòng thầy', phongThay], truyen: ['truyện', truyen] };
await Promise.all([1366, 390].flatMap((w) => Object.keys(MUC).filter((k) => !rieng || k === rieng).map((k) => chay(MUC[k][0], w, w > 500 ? 768 : 844, MUC[k][1]))).concat(!rieng || rieng === 'molai' ? [chay('mở lại', 1280, 800, moLai)] : []));
await b.close();
if (loi.length) { console.log('LỖI:\n- ' + loi.join('\n- ')); process.exit(1); }
console.log(`Lượt lời: ${rieng ? 'riêng mục ' + rieng : 'người mới, phòng thầy, truyện phần 1 (1366 và 390 px), mở lại hướng dẫn giữa truyện'}. Mỗi lúc một khung chữ. ĐẠT`);
