// Phần dùng chung của ba phép kiểm cốt truyện (kiem-truyen-trinh-duyet.mjs, -2-, -3-): mở trang, đọc cảnh thoại, chạy phản ứng, lau rỉ, đánh cờ, xem phim tua nhanh.
import { createRequire } from 'module'; import path from 'path'; import url from 'url';
const require = createRequire(import.meta.url);
let pw; try { pw = require('playwright'); } catch (e) { pw = createRequire(process.cwd() + '/x.js')('playwright'); }
const goc = path.join(path.dirname(url.fileURLToPath(import.meta.url)), '..');
const dich = process.argv[2] || url.pathToFileURL(path.join(goc, 'index.html')).href, anh = process.argv[3] === '-' ? '' : process.argv[3];
export const loi = []; export const b = await pw.chromium.launch(process.env.TRINH_DUYET ? { channel: process.env.TRINH_DUYET } : {}); // TRINH_DUYET=msedge: dùng Edge có sẵn trên máy
export const kiem = (dk, ten) => { if (!dk) loi.push(ten); };

export async function moTrang(w, h, luu, ten) {
  const cx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: w < 500, deviceScaleFactor: anh && process.env.NET ? 2 : 1 }); const p = await cx.newPage();
  p.on('pageerror', (e) => loi.push(`${ten} PAGEERR ${e.message}`));
  p.on('console', (m) => { if (m.type() === 'error' && !/fonts\.g|Failed to load resource/.test(m.text())) loi.push(`${ten} CONSOLE ${m.text()}`); });
  luu = { 'phb:cong-3d': '0', ...luu }; // Cổng Triều dùng ảnh chụp sẵn cho nhanh; bản 3D có phép kiểm riêng (kiem-cong-trieu-trinh-duyet.mjs)
  // Đặt bản lưu từ một trang nhẹ cùng chỗ rồi mới mở game. Đừng dùng addInitScript: chạm localStorage lúc đó ở file:// thì tải lại trang hay thấy kho trống.
  await p.goto(new URL('phim/xem.html', dich).href); await p.evaluate((l) => { localStorage.clear(); for (const k in l) localStorage.setItem(k, typeof l[k] === 'string' ? l[k] : JSON.stringify(l[k])); }, luu);
  await p.goto(dich, { waitUntil: 'load' }); await p.click('#nVao'); await tua(p);
  const chup = async (n) => { if (anh) await p.screenshot({ path: path.join(anh, `${n}-${w}.png`) }); };
  const buoc = () => p.evaluate(() => Truyen.buoc());
  const doi = (f, a) => p.waitForFunction(f, a, { timeout: 12000 }).catch(async () => loi.push(`${ten} (${w}): đợi mãi không thấy ${String(f).slice(0, 90)} (đang ở bước ${await buoc().catch(() => '?')}, phòng ${await p.evaluate(() => Phong.phong).catch(() => '?')})`));
  // đọc hết một cảnh bằng cách bấm; anhO: { chỉ số câu: tên ảnh }
  async function docCanh(anhO = {}) {
    await doi(() => !document.querySelector('.tr-lop').hidden); const cau = [];
    for (let i = 0; i < 60; i++) {
      if (await p.evaluate(() => document.querySelector('.tr-lop').hidden)) break; // hết cảnh
      if (await p.evaluate(() => document.querySelector('.tr-lop').classList.contains('tr-chon'))) { if (anhO.chon) await chup(anhO.chon); await p.click('#trGiua button'); await p.waitForTimeout(120); continue; } // tới chỗ người chơi chọn câu hỏi: chọn câu đầu
      const hai = await p.evaluate(() => [...document.querySelectorAll('.tr-khung, #loi.hien, #xLoi.hien, .ph-loi.hien, #toast.hien')].filter((n) => n.getClientRects().length && getComputedStyle(n).visibility !== 'hidden').length); if (hai > 1) loi.push(`${ten} (${w}): hai khung chữ cùng lúc`);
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
export const tua = (p) => p.evaluate(() => { if (window.Phim) Phim.nhanh = 24; }); // phim chạy nhanh gấp 24 lần
export const giua = (p, s) => p.evaluate((s) => { const r = document.querySelector(s).getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }, s);
export const sanSang = async (t, b) => { await t.doi((b) => Truyen.buoc() === b && document.querySelector('.tr-lop').hidden, b); await t.p.waitForTimeout(400); };
export async function taiLai(t, b) { const { p, ten } = t; await p.reload(); await p.click('#nVao'); await tua(p); await p.waitForTimeout(500); kiem(await t.buoc() === b, `${ten}: tải lại trang ở bước ${b} thì thành ${await t.buoc()}`); }
export const sangPhong = (p, id) => p.evaluate((id) => { if (Phong.phong !== id) Phong.diToi(id); }, id);
export async function dongThe(p) { if (await p.waitForSelector('.st-kp', { timeout: 6000 }).catch(() => null)) { await p.waitForTimeout(500); await p.keyboard.press('Escape'); await p.waitForTimeout(250); } }
export async function ghep(t, a, b) { // bàn ghép nhanh ở Xưởng
  const { p } = t; await p.waitForTimeout(700); await p.evaluate(() => { GhepNhanh.datCheDo('ghep'); Kho.mo('khoXuong'); }); await p.waitForTimeout(300);
  await p.click(`.nl[data-nl="${a}"]`); await p.click(`.nl[data-nl="${b}"]`); await dongThe(p);
}
export async function nau(t, ds) { // nồi thật ở Xưởng
  const { p } = t; await sangPhong(p, 'xuong'); await p.waitForTimeout(900); await p.evaluate(() => { GhepNhanh.datCheDo('noi'); Kho.mo('khoXuong'); }); await p.waitForTimeout(300);
  for (const id of ds) { await p.click(`.nl[data-nl="${id}"]`); await p.waitForSelector('#manGram:not([hidden])'); await p.keyboard.press('Enter'); await p.waitForTimeout(450); }
  await p.evaluate(() => Kho.dong()); await p.waitForTimeout(300); for (let i = 0; i < 3; i++) await p.click('#xKhuayNut', { force: true }); await p.click('#xMuc', { force: true }); await p.waitForTimeout(1300);
  if (await p.$('.st-kp')) { await p.keyboard.press('Escape'); await p.waitForTimeout(300); }
}
// món cầm tay ở phòng thầy: máy tính thì kéo thả lên đích, điện thoại thì chạm vào món (đích có thể nằm ngoài màn hình)
export async function dungMon(t, mon, dich, anhTen) {
  const { p, w, ten } = t; await sangPhong(p, 'gs'); await t.doi((m) => { const c = document.querySelector('.tr-chai'); return !c.hidden && c.dataset.mon === m; }, mon); await p.waitForTimeout(1000);
  kiem(await p.isVisible(`.tr-chai[data-mon="${mon}"]`), `${ten}: không thấy món cầm tay ở bước ${mon}`); if (anhTen) await t.chup(anhTen);
  if (w < 500) { await p.click('.tr-chai', { force: true }); return; }
  const [x, y] = await giua(p, '.tr-chai :is(svg, img)'), [dx, dy] = await giua(p, dich); await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move((x + dx) / 2, (y + dy) / 2, { steps: 5 }); await p.mouse.move(dx, dy, { steps: 5 }); await p.mouse.up();
}
// lau rỉ: kéo giẻ thật vài đường rồi nhờ "Lau giúp tôi"
export async function lauRi(t, anhTen) {
  const { p, chup, ten } = t; if (!(await p.waitForSelector('.lr-lop', { timeout: 9000 }).catch(() => null))) { loi.push(`${ten}: không thấy màn lau rỉ`); return; } await p.waitForTimeout(500);
  const r = await p.evaluate(() => { const r = document.querySelector('.lr-khung').getBoundingClientRect(); return [r.left, r.top, r.width, r.height]; }); kiem(r[0] >= 0 && r[0] + r[2] <= t.w + 1, `${ten}: màn lau rỉ tràn ngang`);
  await p.mouse.move(r[0] + r[2] * 0.3, r[1] + r[3] * 0.4); await p.mouse.down(); for (let i = 0; i <= 10; i++) await p.mouse.move(r[0] + r[2] * (0.3 + i * 0.04), r[1] + r[3] * (i % 2 ? 0.4 : 0.55)); await p.mouse.up(); if (anhTen) { await p.waitForTimeout(450); await chup(anhTen); }
  await p.click('.lr-giup'); await t.doi(() => !document.querySelector('.lr-lop')); await p.waitForTimeout(150);
}
// ván cờ buổi chiều: chạm quân đang sáng rồi chạm ô sáng, đủ bảy nước
export async function vanCo(t, anhTen) {
  const { p, chup, ten, w } = t; if (!(await p.waitForSelector('.cv-lop', { timeout: 9000 }).catch(() => null))) { loi.push(`${ten}: không mở được bàn cờ`); return; }
  const r = await p.evaluate(() => { const r = document.querySelector('.cv-ban svg').getBoundingClientRect(); return [r.left, r.right]; }); kiem(r[0] >= -1 && r[1] <= w + 1, `${ten}: bàn cờ tràn ngang`);
  for (let i = 0; i < 7; i++) {
    if (!(await p.waitForSelector('.cv-moi', { timeout: 9000 }).catch(() => null))) { loi.push(`${ten}: ván cờ kẹt ở nước ${i + 1}`); return; } await p.waitForTimeout(120);
    const [x, y] = await giua(p, '.cv-moi'); await p.mouse.click(x, y); await p.waitForTimeout(80); const [dx, dy] = await giua(p, '.cv-dich'); if (i === 3 && anhTen) await chup(anhTen); await p.mouse.click(dx, dy); await p.waitForTimeout(150);
  }
  await t.doi(() => !document.querySelector('.cv-lop'));
}
// xem một phim tua nhanh; gặp đoạn tự tay làm thì làm giúp. Trả về danh sách câu đã hiện
export async function xemPhim(t, xong) {
  const { p, ten } = t; if (!(await p.waitForSelector('.ph-lop', { timeout: 15000 }).catch(() => null))) { loi.push(`${ten}: phim không mở`); return []; } const cau = [], t0 = Date.now();
  while (Date.now() - t0 < 60000) {
    const v = await p.evaluate(() => {
      const L = document.querySelector('.ph-lop'); if (!L) return { mat: true }; const l = L.querySelector('.ph-loi'), n = L.querySelector('.ph-nhac');
      const g = L.querySelector('.ph-giup'); if (g) { g.hidden = false; g.click(); } const d = L.querySelector('.ph-dong.moi, .ph-mon:not(.da), .ph-tiep:not([hidden])'); if (d) d.click();
      return { chu: l.classList.contains('hien') ? l.textContent : '', hai: l.classList.contains('hien') && n.classList.contains('hien') };
    });
    if (v.mat) { if (await p.evaluate(xong)) return cau; } else { if (v.chu && cau[cau.length - 1] !== v.chu) cau.push(v.chu); if (v.hai) loi.push(`${ten}: phim hiện hai dòng chữ cùng lúc`); }
    await p.waitForTimeout(40);
  }
  loi.push(`${ten}: phim chạy mãi không hết (đang ở bước ${await t.buoc()})`); return cau;
}
export async function ket(ten) {
  await b.close();
  if (loi.length) { console.log('LỖI:\n' + [...new Set(loi)].join('\n')); process.exit(1); } else console.log(ten + '. ĐẠT');
}
