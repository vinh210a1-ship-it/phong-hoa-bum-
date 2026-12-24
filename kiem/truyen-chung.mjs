// Phần dùng chung của hai phép kiểm cốt truyện (kiem-truyen-trinh-duyet.mjs, kiem-truyen-2-trinh-duyet.mjs): mở trang, đọc cảnh thoại, chạy phản ứng.
import { createRequire } from 'module'; import path from 'path'; import url from 'url';
const require = createRequire(import.meta.url);
let pw; try { pw = require('playwright'); } catch (e) { pw = createRequire(process.cwd() + '/x.js')('playwright'); }
const goc = path.join(path.dirname(url.fileURLToPath(import.meta.url)), '..');
const dich = process.argv[2] || url.pathToFileURL(path.join(goc, 'index.html')).href, anh = process.argv[3] === '-' ? '' : process.argv[3];
export const loi = []; export const b = await pw.chromium.launch();
export const kiem = (dk, ten) => { if (!dk) loi.push(ten); };

export async function moTrang(w, h, luu, ten) {
  const cx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: w < 500, deviceScaleFactor: anh ? 2 : 1 }); const p = await cx.newPage();
  p.on('pageerror', (e) => loi.push(`${ten} PAGEERR ${e.message}`));
  p.on('console', (m) => { if (m.type() === 'error' && !/fonts\.g|Failed to load resource/.test(m.text())) loi.push(`${ten} CONSOLE ${m.text()}`); });
  await cx.addInitScript((l) => { if (sessionStorage.x) return; sessionStorage.x = 1; localStorage.clear(); for (const k in l) localStorage.setItem(k, typeof l[k] === 'string' ? l[k] : JSON.stringify(l[k])); }, luu);
  await p.goto(dich, { waitUntil: 'load' }); await p.click('#nVao');
  const chup = async (n) => { if (anh) await p.screenshot({ path: path.join(anh, `${n}-${w}.png`) }); };
  const buoc = () => p.evaluate(() => Truyen.buoc());
  const doi = (f, a) => p.waitForFunction(f, a, { timeout: 12000 }).catch(async () => loi.push(`${ten} (${w}): đợi mãi không thấy ${String(f).slice(0, 90)} (đang ở bước ${await buoc().catch(() => '?')}, phòng ${await p.evaluate(() => Phong.phong).catch(() => '?')})`));
  // đọc hết một cảnh bằng cách bấm; anhO: { chỉ số câu: tên ảnh }
  async function docCanh(anhO = {}) {
    await doi(() => !document.querySelector('.tr-lop').hidden); const cau = [];
    for (let i = 0; i < 20; i++) {
      if (await p.evaluate(() => { const l = document.querySelector('.tr-lop'); return l.hidden || l.classList.contains('tr-chon'); })) break; // hết cảnh, hoặc tới chỗ người chơi phải chọn
      await p.mouse.click(w / 2, h - 90); await p.waitForTimeout(60); // hiện hết câu
      cau.push(await p.evaluate(() => document.querySelector('#trTen').textContent + ': ' + document.querySelector('#trChu').textContent));
      if (anhO[i]) { await p.waitForTimeout(900); await chup(anhO[i]); }
      const tran = await p.evaluate(() => { const k = document.querySelector('.tr-khung').getBoundingClientRect(); return k.left < 0 || k.right > innerWidth + 1 || k.bottom > innerHeight + 1; });
      if (tran) loi.push(`${ten} (${w}): khung thoại tràn màn hình`);
      await p.mouse.click(w / 2, h - 90); await p.waitForTimeout(60);
    }
    return cau;
  }
  // chạy một phản ứng qua luật thật của phòng lab (tua nhanh), rồi đóng thẻ
  async function phanUng(id, chupTen) {
    await p.evaluate((id) => { const P = __phb, pu = PHAN_UNG.find((x) => x.id === id); Canh.lamMoi(); Canh.st.lua = !!pu.lua; Canh.tocDo = 4; Canh.st.muc = 0.7; P.G.coc = pu.can.map((c) => (c === '@nuoc' ? 'nuoc' : c)); P.G.gram = P.G.coc.map(() => 20); if (P.timPU().id !== id) throw new Error('máy chọn sai cho ' + id); P.chay(P.timPU()); }, id);
    if (chupTen) { await p.waitForTimeout(900); await chup(chupTen); }
    await doi(() => !__phb.G.dangChay && !__phb.G.suCo);
    await p.waitForTimeout(150); await p.evaluate(() => { document.getElementById('manThe').hidden = true; });
  }
  return { p, chup, buoc, doi, docCanh, phanUng, w, ten };
}
export async function ket(ten) {
  await b.close();
  if (loi.length) { console.log('LỖI:\n' + [...new Set(loi)].join('\n')); process.exit(1); } else console.log(ten + '. ĐẠT');
}
