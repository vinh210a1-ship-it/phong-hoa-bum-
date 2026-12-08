// Phép kiểm trên trình duyệt: chạy lần lượt cả 94 phản ứng trong game thật (tua nhanh x4),
// sự cố nào thì dập bằng giaiQuyet, báo phản ứng nào lỗi hoặc treo.
// Chạy: node kiem/kiem-trinh-duyet.mjs [địa chỉ trang]   (mặc định: file index.html cạnh thư mục kiem)
// Cần Playwright (npm i -D playwright, hoặc bản cài sẵn).
import { createRequire } from 'module'; import path from 'path'; import url from 'url';
const require = createRequire(import.meta.url);
let pw; try { pw = require('playwright'); } catch (e) { pw = createRequire('/home/user/phong-hoa-bum/x.js')('playwright'); }
const goc = path.join(path.dirname(url.fileURLToPath(import.meta.url)), '..');
const dich = process.argv[2] || url.pathToFileURL(path.join(goc, 'index.html')).href;
const b = await pw.chromium.launch();
const p = await b.newPage({ viewport: { width: 1280, height: 860 } });
const loi = []; p.on('pageerror', (e) => loi.push('PAGEERR ' + e.message)); p.on('console', (m) => { if (m.type() === 'error' && !/fonts\.g/.test(m.text())) loi.push('CONSOLE ' + m.text()); });
await p.goto(dich); await p.waitForTimeout(600);
await p.evaluate(() => { try { localStorage.clear(); } catch (e) {} });
await p.reload(); await p.waitForTimeout(600);
const vao = await p.$('#nVao'); if (vao) await vao.click(); await p.waitForTimeout(300);
const ds = await p.evaluate(() => PHAN_UNG.map((x) => x.id));
const ketQua = []; const t0 = Date.now();
for (const id of ds) {
  const r = await p.evaluate(async (id) => {
    const P = window.__phb, G = P.G, pu = PHAN_UNG.find((x) => x.id === id);
    document.getElementById('manThe').hidden = true;
    G.suCo = null; G.dangChay = false; G.canDon = false; G.doan = null;
    Canh.lamMoi(); Canh.st.lua = !!pu.lua; Canh.tocDo = 4;
    G.coc = pu.can.map((c) => (c === '@nuoc' ? 'nuoc' : c)); G.gram = G.coc.map(() => 20);
    const chon = P.timPU(); if (!chon || chon.id !== id) return { id, loi: 'máy chọn ' + (chon ? chon.id : 'không gì') };
    const bd = performance.now();
    P.chay(pu);
    const doi = (f, ms) => new Promise((ok) => { const t = setInterval(() => { if (f() || performance.now() - bd > ms) { clearInterval(t); ok(); } }, 50); });
    await doi(() => !G.dangChay || G.suCo, 20000);
    let suCo = null;
    if (G.suCo) { suCo = G.suCo.loai; await P.giaiQuyet(); await doi(() => !G.dangChay, 26000); }
    const xong = !G.dangChay && !G.suCo;
    return { id, ms: Math.round(performance.now() - bd), suCo, kp: G.khamPha.has(id), xong };
  }, id);
  ketQua.push(r);
  if (r.loi || !r.kp || !r.xong) process.stdout.write(`\n  ✗ ${JSON.stringify(r)}`); else process.stdout.write('.');
}
const hong = ketQua.filter((r) => r.loi || !r.kp || !r.xong);
const lau = ketQua.filter((r) => r.ms).sort((a, z) => z.ms - a.ms).slice(0, 3);
console.log(`\nChạy ${ketQua.length} phản ứng trong ${Math.round((Date.now() - t0) / 1000)} s (tua x4). Hỏng: ${hong.length}. Sự cố đã dập: ${ketQua.filter((r) => r.suCo).length}. Lâu nhất: ${lau.map((r) => r.id + ' ' + r.ms + 'ms').join(', ')}`);
if (loi.length) console.log('Lỗi trang:\n' + [...new Set(loi)].slice(0, 20).join('\n'));
await b.close();
process.exit(hong.length || loi.length ? 1 : 0);
