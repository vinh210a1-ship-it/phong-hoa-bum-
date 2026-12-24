// Kiểm cảnh 3D ở Cổng Triều (js/cong-trieu.js): sáu ảnh thay thế đủ và đúng cỡ, 3D dựng được khi mở bằng file://, chơi hết các đoạn ở cổng,
// kéo để nhìn quanh mà không nhảy câu, đóng cổng thì dọn sạch. Phần "giữ ảnh" đã nằm trong kiem-truyen-2/-3-trinh-duyet.mjs (máy kiểm không có card thật nên tự giữ ảnh).
// Chạy: NODE_PATH=$(npm root -g) node kiem/kiem-cong-trieu-trinh-duyet.mjs [thư mục ảnh | -] [vinh | dua | tham]     cả ba mất khoảng một phút (vẽ 3D bằng chip thường)
import { createRequire } from 'module'; import path from 'path'; import url from 'url';
const require = createRequire(import.meta.url);
let pw; try { pw = require('playwright'); } catch (e) { pw = createRequire(process.cwd() + '/x.js')('playwright'); }
const trang = url.pathToFileURL(path.join(path.dirname(url.fileURLToPath(import.meta.url)), '..', 'index.html')).href;
const anh = process.argv[2] && process.argv[2] !== '-' ? process.argv[2] : '', chi = process.argv[3], loi = [];
const b = await pw.chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const kiem = (dk, ten) => { if (!dk) loi.push(ten); };
// Bản lưu để đứng ngay trước mỗi lần ra cổng: Cảnh 8 (đồ ở chân cổng đã xem) · đem Thuốc Hồi Âm tới · ghé thăm sau khi xong chương 1
const LUU = { vinh: { b: 'vinh', xong: [1], phim: [1], da: { vinh: 1 } }, dua: { b: 'ba3', xong: [1, 2], phim: [1, 2], da: { vinh: 2 } }, tham: { b: 'xong3', xong: [1, 2, 3], phim: [1, 2, 3, 4, 5] } };

async function mo(ten, w, h) {
  const cx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: w < 500 }), p = await cx.newPage();
  p.on('pageerror', (e) => loi.push(`${ten} PAGEERR ${e.message}`));
  p.on('console', (m) => { if (/Cổng Triều/.test(m.text()) || (m.type() === 'error' && !/fonts\.g|Failed to load|ERR_/.test(m.text()))) loi.push(`${ten} ${m.type()} ${m.text().slice(0, 200)}`); });
  p.on('requestfailed', (r) => { if (!/fonts\.g/.test(r.url())) loi.push(`${ten} thiếu file ${r.url().slice(-60)}`); });
  await cx.addInitScript((l) => { if (sessionStorage.x) return; sessionStorage.x = 1; localStorage.clear(); for (const k in l) localStorage.setItem(k, typeof l[k] === 'string' ? l[k] : JSON.stringify(l[k])); },
    { 'phb:arc1': { v: 2, bc: [], da: {}, goi: {}, lai: false, bao: true, ...LUU[ten] }, 'phb:mo': ['r-giaidieu', 'r-kim', 'r-nuocmatliko'], 'phb:huong-dan': { v: 1, tat: true, lai: false, da: {}, thay: {} }, 'phb:cong-3d': '1' });
  await p.goto(trang, { waitUntil: 'load' }); await p.click('#nVao');
  await p.evaluate((t) => { TruyenCanh.cong.thuTay = true; const G = __phb.G; PHAN_UNG.slice(0, 12).forEach((x) => G.khamPha.add(x.id)); if (t !== 'tham') Phong.themTui({ loai: 'thuoc', thuoc: t === 'dua' ? 'hoiAm' : 'muaNguoc', g: 20 }); CheTao.D.che.add('muaNguoc'); __phb.luu(); Phong.diToi('gs'); }, ten);
  const trong = (f, a) => p.evaluate(f, a);
  const o = {
    p, w, h, trong, chup: async (n) => { if (anh) await p.screenshot({ path: path.join(anh, `cong-${ten}-${n}-${w}.png`) }); },
    lay3D: async () => { await p.waitForFunction(() => TruyenCanh.cong.trong().May, null, { timeout: 60000, polling: 200 }).catch(() => loi.push(`${ten}: không dựng được cảnh 3D`)); await trong(() => { const t = TruyenCanh.cong.trong(); window.__c = t.May && t.May.c; }); },
    nhich: async (s) => { await trong(async (s) => { const t = TruyenCanh.cong.trong(); if (!t.hien) return; for (let i = 0; i < s * 30; i++) { __c.capNhat(1 / 30); await null; await null; } __c.ve(); }, s); await p.waitForTimeout(80); }, // tự nhích đồng hồ của cảnh, khỏi chờ thật
    doc: async (viec = {}) => { // đọc hết một đoạn thoại; viec = { chỉ số câu: hàm }
      await p.waitForFunction(() => !document.querySelector('.tr-lop').hidden, null, { timeout: 15000 });
      for (let i = 0; i < 40; i++) {
        const tt = await trong(() => { const l = document.querySelector('.tr-lop'); return l.hidden ? 'het' : ''; }); if (tt) return tt;
        if (viec[i] || i % 3 === 0) await o.nhich(viec[i] ? 3 : 0.4); await p.mouse.click(w / 2, h - 80); await p.waitForTimeout(40); if (viec[i]) await viec[i](); await p.mouse.click(w / 2, h - 80); await p.waitForTimeout(40);
      }
      loi.push(`${ten}: đọc mãi không hết cảnh`); return '';
    },
    dongSach: async () => { await p.waitForTimeout(1100); kiem(await trong(() => !document.querySelector('.ct-canh') && !/ct-(3d|kin)/.test(document.documentElement.className) && getComputedStyle(document.querySelector('.app')).visibility === 'visible'), `${ten}: đóng cổng chưa dọn sạch`); await p.context().close(); }
  };
  await p.waitForTimeout(600); return o;
}
const keo = async (o, tu, den) => { const g = (s) => o.trong((s) => { const r = document.querySelector(s).getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }, s); await o.p.waitForSelector('.tr-chai:not([hidden])', { timeout: 9000 }); await o.p.waitForTimeout(400); const [x, y] = await g(tu), [dx, dy] = await g(den); await o.p.mouse.move(x, y); await o.p.mouse.down(); await o.p.mouse.move((x + dx) / 2, (y + dy) / 2, { steps: 3 }); await o.p.mouse.move(dx, dy, { steps: 3 }); await o.p.mouse.up(); };
const moCong = async (o) => { if (o.w < 500) { await o.p.waitForSelector('.tr-chai:not([hidden])', { timeout: 9000 }); await o.p.waitForTimeout(400); await o.p.click('.tr-chai', { force: true }); } else await keo(o, '.tr-chai :is(svg, img)', '[data-dv="rem"]'); await o.p.waitForSelector('.ct-canh', { timeout: 40000 }); };

const CAC = {
  // Dựng sẵn từ trong phòng thầy, mở cổng là 3D ngay. Kèm: ảnh thay thế đủ cỡ, kéo để nhìn quanh, đọc hết Cảnh 8 và 9
  async vinh() {
    const o = await mo('vinh', 960, 600); await o.lay3D(); await moCong(o); kiem(await o.trong(() => TruyenCanh.cong.trong().hien), 'vinh: đã dựng sẵn mà mở cổng chưa có 3D ngay');
    for (const [ten, w, h] of [['ngang', 2376, 1080], ['doc', 1352, 1600], ['ngang-ri', 156, 452], ['ngang-khoi', 156, 452], ['doc-ri', 188, 428], ['doc-khoi', 188, 428]])
      kiem(await o.trong(([t, w, h]) => new Promise((r) => { const i = new Image(); i.onload = () => r(i.naturalWidth === w && i.naturalHeight === h); i.onerror = () => r(false); i.src = `cong-trieu/anh/${t}.webp`; }), [ten, w, h]), `ảnh ${ten}.webp thiếu hoặc sai cỡ`);
    await o.doc({ 1: async () => {
      const cau = () => o.trong(() => document.querySelector('#trChu').textContent), may = () => o.trong(() => __c.camera.position.toArray()), c0 = await cau(), m0 = await may();
      await o.p.mouse.move(300, 200); await o.p.mouse.down(); await o.p.mouse.move(420, 230, { steps: 4 }); await o.p.mouse.up(); await o.nhich(1); const m1 = await may();
      kiem(Math.hypot(...m0.map((v, i) => v - m1[i])) > 0.2, 'vinh: kéo chuột mà máy quay không xoay'); kiem(await cau() === c0, 'vinh: kéo chuột làm nhảy câu thoại'); await o.chup('3d');
    } });
    // Cảnh 8 nối thẳng sang Cảnh 9: máy chậm thì lần đọc trên đã đọc luôn cả hai, máy nhanh thì còn một cảnh nữa
    for (let i = 0; i < 3; i++) { await o.p.waitForFunction(() => Truyen.S.b === 'muc' || !document.querySelector('.tr-lop').hidden, null, { timeout: 15000 }); if (await o.trong(() => Truyen.S.b === 'muc')) break; await o.doc(); }
    await o.dongSach();
  },
  // Màn hình điện thoại: cũng dựng sẵn từ trong phòng, Bá tước uống thuốc, rồi màn đen để vào PHIM 3
  async dua() {
    const o = await mo('dua', 390, 844); await o.lay3D(); await moCong(o); kiem(await o.trong(() => TruyenCanh.cong.trong().hien), 'dua: đã dựng sẵn mà mở cổng chưa có 3D ngay');
    await o.doc({ 1: () => o.chup('uong') }); await o.p.waitForSelector('.ph-lop', { timeout: 15000 });
    kiem(await o.trong(() => Truyen.S.b === 'phim3' && !document.querySelector('.ct-canh') && !/ct-(3d|kin)/.test(document.documentElement.className)), 'dua: vào phim mà cổng chưa dọn sạch'); await o.p.context().close();
  },
  // Xong chương 1, bấm tấm danh thiếp để ghé thăm: 3D chưa kịp dựng nên hiện ảnh trước, sang câu sau thì đổi. Ông hết rỉ, mưa đã rơi xuống
  async tham() {
    const o = await mo('tham', 960, 600); await o.p.click('.tr-dt', { force: true }); await o.p.waitForSelector('.ct-canh', { timeout: 40000 });
    kiem(await o.trong(() => !!document.querySelector('.ct-anh image') && !document.documentElement.classList.contains('ct-3d')), 'tham: lúc chờ 3D phải thấy ảnh'); await o.chup('anh');
    await o.lay3D(); kiem(await o.trong(() => { const t = TruyenCanh.cong.trong(); return !t.hien || t.tt.cau <= 1; }), 'tham: đang đọc dở câu mà cảnh đã đổi'); // dựng kịp trước câu đầu tiên thì được hiện ngay kiem(await o.trong(() => TruyenCanh.cong.trong().tt.khoi), 'tham: ông đã khỏi mà cảnh vẫn là lúc rỉ');
    await o.doc({ 1: async () => { kiem(await o.trong(() => TruyenCanh.cong.trong().hien), 'tham: sang câu sau mà chưa đổi sang 3D'); await o.chup('khoi'); } }); await o.dongSach();
  }
};
await Promise.all(Object.keys(CAC).filter((k) => !chi || k === chi).map((k) => CAC[k]().catch((e) => loi.push(`DỪNG ${k}: ` + e.stack.split('\n').slice(0, 5).join(' | ')))));
await b.close();
if (loi.length) { console.log('LỖI:\n' + [...new Set(loi)].join('\n')); process.exit(1); } else console.log(`Cổng Triều 3D (${chi || 'vinh, dua, tham'}). ĐẠT`);
