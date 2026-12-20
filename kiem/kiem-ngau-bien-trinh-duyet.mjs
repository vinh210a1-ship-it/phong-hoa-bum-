// Phép kiểm trên trình duyệt cho gói 4: Máy Ngẫu Biến trong rương Hộp Máy.
// Chạy: node kiem/kiem-ngau-bien-trinh-duyet.mjs <địa chỉ trang> [thư mục ảnh]
//   Cần máy chủ tĩnh (ví dụ python3 -m http.server) và Playwright. Có thư mục ảnh thì chụp thêm ảnh ở 1280 và 390 px.
// Kiểm:
//  1. Người mới: chip rương 40 bánh răng; Hộp Máy có nút Máy Ngẫu Biến; mở máy thì Hộp Máy dừng vẽ, đóng thì vẽ lại;
//     Quay 1 trừ đúng 10; thiếu bánh răng thì Quay 10 bị chặn, không trừ; Bỏ qua hiện kết quả ngay;
//     bảng tỉ lệ đủ 5 bậc, cột "Mỗi lượt" cộng 100%; Esc đóng lớp trên cùng, không lọt xuống đóng Hộp Máy;
//     tải lại giữ trạng thái; người chưa có chất lạ không thấy Phụ lục.
//  2. Tiến độ cũ (lưu từ trước gói 4): khóa cũ giữ nguyên, bánh răng = 40 + thưởng theo tiến độ có sẵn.
//  3. Ép một lượt ra Động cơ (thay Math.random đúng một lượt): thẻ lớn "Động cơ mới!", ngăn Động cơ 1/10.
//  4. Có chất lạ: Xưởng hiện nhóm "Chất lạ", Sách Thuốc hiện Phụ lục.
//  5. Admin: menu có 2 nút mới; cho bánh răng; quay 10 nhiều lần không lỗi, mọi món có trong dữ liệu; mở cả 10 động cơ.
import { createRequire } from 'module';
import fs from 'fs';
import path from 'path';
const require = createRequire(import.meta.url);
let pw; try { pw = require('playwright'); } catch (e) { pw = createRequire(process.cwd() + '/x.js')('playwright'); }
const dich = process.argv[2] || 'http://localhost:5190/index.html';
const ANH = process.argv[3] || '';
if (ANH) fs.mkdirSync(ANH, { recursive: true });
const MA_BAM = '6pwoxvsn8n'; // bản băm admin đã nằm trong js/tram.js (không phải mã)
const b = await pw.chromium.launch();
const loi = [], hong = [];
const kiem = (dk, chu) => { if (!dk) hong.push(chu); };
const cho = (p, ms) => p.waitForTimeout(ms);
const MAN = { rong: { width: 1280, height: 800 }, hep: { width: 390, height: 844 } };

async function moTrang(ls, o = {}) {
  const p = await b.newPage({ viewport: MAN[o.man || 'rong'], deviceScaleFactor: ANH ? 2 : 1, reducedMotion: o.giam ? 'reduce' : 'no-preference' });
  p.on('pageerror', (e) => loi.push('PAGEERR ' + e.message));
  p.on('console', (m) => { if (m.type() === 'error' && !/fonts\.g|three|WebGL|GPU stall/i.test(m.text())) loi.push('CONSOLE ' + m.text()); });
  await p.goto(dich); await cho(p, 300);
  await p.evaluate((ls) => { localStorage.clear(); for (const [k, v] of Object.entries(ls)) localStorage.setItem(k, JSON.stringify(v)); }, ls);
  await p.reload(); await cho(p, 700);
  const vao = await p.$('#nVao'); if (vao && await vao.isVisible()) await vao.click();
  await p.evaluate(() => Phong.diToi('gs')); await cho(p, 500);
  return p;
}
const chup = async (p, ten) => { if (ANH) await p.screenshot({ path: path.join(ANH, ten + '.jpg'), type: 'jpeg', quality: 84 }); };
const moHopMay = async (p, doiVe = 3800) => {
  await p.click('#nHopMay');
  await p.waitForSelector('#nNgauBien', { state: 'visible', timeout: 6000 });
  await cho(p, doiVe); // chờ Hộp Máy tự mở nắp (0,7 s) và bóc tách (2,6 s)
};
const holdHopMay = (p) => p.evaluate(() => { const f = document.querySelector('.hop-may-lop .hm-khung'); try { return f && f.contentWindow ? !!f.contentWindow.HOLD : null; } catch (e) { return null; } });
// Ép lượt tới ra số định sẵn: mỗi lượt dùng 2 số (bậc, món). Chỉ ảnh hưởng đúng lần bấm này.
const epQuay = (p, so, nut = '#nbQ1') => p.evaluate(([so, nut]) => {
  const goc = Math.random, q = [...so]; Math.random = () => (q.length ? q.shift() : goc());
  try { document.querySelector(nut).click(); } finally { Math.random = goc; }
}, [so, nut]);

/* ---------- 1. người mới (màn rộng) ---------- */
{
  const p = await moTrang({});
  const r0 = await p.evaluate(() => ({ chip: (document.querySelector('#nHopMay .nb-chip') || {}).textContent, du: NgauBien.soDu() }));
  kiem(r0.chip && r0.chip.trim() === '40' && r0.du === 40, '1: chip rương phải là 40, đang ' + JSON.stringify(r0));
  await chup(p, '01-phong-thay-chip-ruong-1280');
  await moHopMay(p);
  await chup(p, '02-hop-may-co-nut-may-ngau-bien-1280');
  const truocHold = await holdHopMay(p);
  await p.click('#nNgauBien');
  await p.waitForSelector('#nbLop:not([hidden])');
  await cho(p, 250);
  const r1 = await p.evaluate(() => ({ du: document.getElementById('nbSoDu').textContent, con: document.getElementById('nbConV').textContent }));
  kiem(r1.du === '40', '1: trong máy phải hiện 40 bánh răng, đang ' + r1.du);
  kiem(truocHold === false && await holdHopMay(p) === true, '1: mở máy mà Hộp Máy chưa dừng vẽ (HOLD ' + truocHold + ')');
  await chup(p, '03-may-ngau-bien-nguoi-moi-1280');

  // Quay 1: chụp giữa lúc quay, rồi kết quả
  await p.click('#nbQ1');
  await cho(p, 1200);
  const giua = await p.evaluate(() => ({ quay: document.getElementById('nbMay').classList.contains('quay'), boQua: !document.getElementById('nbBoQua').hidden, hien: !!document.querySelector('.nb-hien') }));
  kiem(giua.quay && giua.boQua && !giua.hien, '1: lúc đang quay phải có hoạt ảnh và nút Bỏ qua ' + JSON.stringify(giua));
  await chup(p, '04-dang-quay-1280');
  await p.waitForSelector('.nb-hien', { timeout: 5000 }); await cho(p, 800);
  await chup(p, '05-ket-qua-quay-1-1280');
  const r2 = await p.evaluate(() => ({ du: NgauBien.soDu(), tong: NgauBien.st.tong, the: document.querySelectorAll('.nb-hien .nb-kq').length, luu: JSON.parse(localStorage.getItem('phb:ngau-bien')).tong }));
  kiem(r2.du === 30 && r2.tong === 1 && r2.the === 1 && r2.luu === 1, '1: Quay 1 sai ' + JSON.stringify(r2));
  await p.click('.nb-hien [data-nhan]'); await cho(p, 200);

  // Quay 10 khi thiếu bánh răng: bị chặn, không trừ
  // nút mang aria-disabled nhưng vẫn bấm được để báo thiếu bao nhiêu (Playwright cần force)
  await p.click('#nbQ10', { force: true }); await cho(p, 400);
  const r3 = await p.evaluate(() => ({ hien: !!document.querySelector('.nb-hien'), quay: document.getElementById('nbMay').classList.contains('quay'), du: NgauBien.soDu(), toast: document.getElementById('toast').textContent }));
  kiem(!r3.hien && !r3.quay && r3.du === 30 && /Cần 100 bánh răng/.test(r3.toast), '1: Quay 10 khi thiếu không bị chặn ' + JSON.stringify(r3));

  // Bỏ qua: kết quả hiện ngay
  await p.click('#nbQ1'); await cho(p, 250);
  const t0 = Date.now(); await p.click('#nbBoQua');
  await p.waitForSelector('.nb-hien', { timeout: 1500 });
  kiem(Date.now() - t0 < 1500, '1: Bỏ qua không hiện kết quả ngay');
  // Esc lần 1 đóng màn kết quả, không đóng máy
  await p.keyboard.press('Escape'); await cho(p, 150);
  const r4 = await p.evaluate(() => ({ hien: !!document.querySelector('.nb-hien'), lop: !document.getElementById('nbLop').hidden, du: NgauBien.soDu() }));
  kiem(!r4.hien && r4.lop && r4.du === 20, '1: Esc trên màn kết quả sai ' + JSON.stringify(r4));

  // Bảng tỉ lệ
  await p.click('#nbTiLe'); await p.waitForSelector('#nbTL'); await cho(p, 200);
  const r5 = await p.evaluate(() => {
    const so = (s) => parseFloat(s.replace('%', '').replace(/\./g, '').replace(',', '.'));
    const hang = [...document.querySelectorAll('#nbTL tbody tr')];
    return { hang: hang.length, tong: hang.reduce((a, tr) => a + so(tr.children[1].textContent), 0), tongDH: hang.reduce((a, tr) => a + so(tr.children[2].textContent), 0), chan: document.querySelector('#nbTL tfoot').textContent };
  });
  kiem(r5.hang === 5 && Math.abs(r5.tong - 100) < 1e-6 && Math.abs(r5.tongDH - 100) < 0.05 && /100%/.test(r5.chan), '1: bảng tỉ lệ sai ' + JSON.stringify(r5));
  await chup(p, '06-bang-ti-le-1280');
  await p.keyboard.press('Escape'); await cho(p, 150);
  kiem(await p.evaluate(() => !document.getElementById('nbTL') && !document.getElementById('nbLop').hidden), '1: Esc phải đóng bảng tỉ lệ, giữ máy');

  // Ngăn Động cơ của người mới: 10 thẻ, chưa có cái nào, 1 thẻ "Đang theo"
  await p.click('#nbTabDC'); await cho(p, 300);
  const r6 = await p.evaluate(() => ({ the: document.querySelectorAll('.nb-the').length, chua: document.querySelectorAll('.nb-the.chua').length, dich: document.querySelectorAll('.nb-the.dich').length, dem: document.getElementById('nbDemDC').textContent }));
  kiem(r6.the === 10 && r6.chua === 10 && r6.dich === 1 && r6.dem === '0/10', '1: ngăn Động cơ người mới sai ' + JSON.stringify(r6));
  await chup(p, '07-dong-co-nguoi-moi-1280');
  await p.click('#nbTabQuay'); await cho(p, 100);

  // Esc đóng máy, Hộp Máy vẫn mở và vẽ lại; Esc lần nữa mới đóng Hộp Máy
  await p.keyboard.press('Escape'); await cho(p, 400);
  const r7 = await p.evaluate(() => ({ lop: !document.getElementById('nbLop').hidden, hm: !document.querySelector('.hop-may-lop').hidden }));
  kiem(!r7.lop && r7.hm, '1: Esc đóng máy mà đóng luôn Hộp Máy ' + JSON.stringify(r7));
  kiem(await holdHopMay(p) === false, '1: đóng máy mà Hộp Máy chưa vẽ lại');
  await p.keyboard.press('Escape'); await cho(p, 200);
  kiem(await p.evaluate(() => document.querySelector('.hop-may-lop').hidden), '1: Esc lần hai phải đóng Hộp Máy');

  // Cây chế tạo của người chưa có chất lạ: không có chất lạ và thuốc phụ
  kiem(await p.evaluate(async () => { CheTao.moCay(); await new Promise((x) => setTimeout(x, 80)); const chu = document.getElementById('luoiCay').textContent; document.getElementById('manThe').hidden = true; return !NGUYEN_LIEU.some((n) => n.la && chu.includes(n.ten)); }), '1: chưa có chất lạ mà Cây chế tạo đã hiện chất lạ');
  // Sách Thuốc của người chưa có chất lạ: không có Phụ lục
  kiem(await p.evaluate(async () => { SachThuoc.mo(); await new Promise((x) => setTimeout(x, 80)); const n = document.querySelectorAll('.st-phu-luc').length; SachThuoc.dong(); return n === 0 || NGUYEN_LIEU.some((x) => x.la && CheTao.coNL(x.id)); }), '1: chưa có chất lạ mà Sách đã hiện Phụ lục');

  // Tải lại: giữ trạng thái
  await p.reload(); await cho(p, 700);
  const vao = await p.$('#nVao'); if (vao && await vao.isVisible()) await vao.click();
  const r8 = await p.evaluate(() => ({ tong: NgauBien.st.tong, du: NgauBien.soDu(), chip: document.querySelector('#nHopMay .nb-chip').textContent.trim() }));
  kiem(r8.tong === 2 && r8.du === 20 && r8.chip === '20', '1: tải lại mất trạng thái ' + JSON.stringify(r8));
  console.log('1. Người mới:', JSON.stringify({ ...r0, ...r2, boQua: true, tiLe: r5.hang, dongCo: r6.the, taiLai: r8 }));
  await p.close();
}

/* ---------- 2. tiến độ cũ ---------- */
{
  const p0 = await moTrang({});
  const mau = await p0.evaluate(() => ({ kp: PHAN_UNG.slice(0, 12).map((x) => x.id), mo: NGUYEN_LIEU.filter((n) => n.mo && !n.la).slice(0, 6).map((n) => n.id), nv: NHIEM_VU.slice(0, 3).map((v) => v.id) }));
  await p0.close();
  const CU = {
    'phb:tien-do': { kp: mau.kp, mang: [], diem: 55, sc: 2 },
    'phb:mo': mau.mo,
    'phb:dem': { che: ['tiHon', 'coBap'], dap: 1 },
    'phb:nv': mau.nv,
    'phb:cong-thuc': ['tiHon', 'coBap'],
    'phb:tui': [{ ma: 'a1', loai: 'thuoc', thuoc: 'tiHon', g: 20 }]
  };
  const p = await moTrang(CU);
  const r = await p.evaluate((CU) => {
    const o = { du: NgauBien.soDu(), tien: { kp: window.__phb.G.khamPha.size, che: CheTao.D.che.size, nv: CheTao.NV.size, manh: BanDo.soManh() } };
    o.giu = Object.keys(CU).every((k) => { const v = JSON.parse(localStorage.getItem(k) || 'null'); return Array.isArray(CU[k]) ? CU[k].every((x) => JSON.stringify(v).includes(JSON.stringify(x))) : !!v; });
    o.diem = window.__phb.G.diem;
    return o;
  }, CU);
  const mong = 40 + 3 * r.tien.kp + 5 * r.tien.che + 6 * r.tien.nv + 4 * r.tien.manh;
  kiem(r.giu && r.diem === 55, '2: tiến độ cũ bị đổi ' + JSON.stringify(r));
  kiem(r.du === mong && r.tien.kp === 12 && r.tien.che === 2, `2: bánh răng từ tiến độ cũ phải ${mong}, đang ${r.du}`);
  console.log('2. Tiến độ cũ:', JSON.stringify(r), '→ bánh răng', mong);
  await p.close();
}

/* ---------- 3 + 4. ép ra Động cơ, chất lạ, Phụ lục (màn rộng rồi màn hẹp) ---------- */
for (const man of ['rong', 'hep']) {
  const w = man === 'rong' ? '1280' : '390';
  const p = await moTrang({}, { man });
  if (man === 'hep') await chup(p, '01-phong-thay-chip-ruong-390');
  await moHopMay(p, man === 'hep' ? 3800 : 1500);
  if (man === 'hep') await chup(p, '02-hop-may-co-nut-may-ngau-bien-390');
  await p.click('#nNgauBien'); await p.waitForSelector('#nbLop:not([hidden])'); await cho(p, 250);
  if (man === 'hep') {
    await chup(p, '03-may-ngau-bien-nguoi-moi-390');
    await p.click('#nbQ1'); await cho(p, 1200); await chup(p, '04-dang-quay-390');
    await p.waitForSelector('.nb-hien'); await cho(p, 800); await chup(p, '05-ket-qua-quay-1-390');
    await p.click('.nb-hien [data-nhan]'); await cho(p, 150);
  }
  // Lượt ép: bậc 0,9999 (Động cơ) và món 0 (máy đầu tiên: Lõi đẩy Phượng Hoàng)
  await epQuay(p, [0.9999, 0]);
  await p.waitForSelector('.nb-hien', { timeout: 6000 }); await cho(p, 1300);
  const r = await p.evaluate(() => ({ lon: !!document.querySelector('.nb-hien .nb-kq.lon.la-dc'), moc: (document.querySelector('.nb-hien .nb-moc') || {}).textContent, ten: (document.querySelector('.nb-hien .nb-ten') || {}).textContent, dc: Object.keys(NgauBien.st.dc) }));
  kiem(r.lon && /Động cơ mới/.test(r.moc) && r.dc.length === 1 && r.dc[0] === 'phuongHoang', `3 (${w}): kết quả Động cơ sai ` + JSON.stringify(r));
  await chup(p, '08-ket-qua-dong-co-' + w);
  await p.click('.nb-hien [data-nhan]'); await cho(p, 150);
  // Lượt ép ra chất lạ: bậc Vàng (0,9 rơi vào 85–95%) và món 0 (< 0,5 = nửa chất lạ, món đầu)
  await epQuay(p, [0.9, 0]);
  await p.waitForSelector('.nb-hien', { timeout: 6000 }); await cho(p, 1000);
  const la = await p.evaluate(() => ({ moc: (document.querySelector('.nb-hien .nb-moc') || {}).textContent, co: NGUYEN_LIEU.filter((n) => n.la && CheTao.coNL(n.id)).map((n) => n.id) }));
  kiem(/Chất lạ mới/.test(la.moc) && la.co.length === 1, `4 (${w}): lượt chất lạ sai ` + JSON.stringify(la));
  await chup(p, '09-ket-qua-chat-la-' + w);
  await p.click('.nb-hien [data-nhan]'); await cho(p, 150);
  await p.click('#nbTabDC'); await cho(p, 300);
  const r2 = await p.evaluate(() => ({ dem: document.getElementById('nbDemDC').textContent, co: document.querySelectorAll('.nb-the.co').length }));
  kiem(r2.dem === '1/10' && r2.co === 1, `3 (${w}): ngăn Động cơ sau khi có 1 động cơ sai ` + JSON.stringify(r2));
  if (man === 'hep') await chup(p, '07-dong-co-nguoi-moi-390');
  await p.click('#nbTabQuay'); await cho(p, 100);
  if (man === 'hep') { await p.click('#nbTiLe'); await p.waitForSelector('#nbTL'); await cho(p, 200); await chup(p, '06-bang-ti-le-390'); await p.keyboard.press('Escape'); }
  await p.keyboard.press('Escape'); await cho(p, 200); await p.keyboard.press('Escape'); await cho(p, 200);
  // Có chất lạ: Xưởng có nhóm Chất lạ, Sách có Phụ lục
  const r3 = await p.evaluate(async () => {
    Phong.diToi('xuong'); await new Promise((x) => setTimeout(x, 300));
    const nhom = [...document.querySelectorAll('#xNL h3.nhom-nl')].some((h) => /^Chất lạ/.test(h.textContent));
    const nut = NGUYEN_LIEU.filter((n) => n.la && CheTao.coNL(n.id)).every((n) => !!document.querySelector(`#xNL .nl[data-nl="${n.id}"]`));
    SachThuoc.mo(); await new Promise((x) => setTimeout(x, 100));
    const phu = document.querySelectorAll('.st-phu-luc .st-o').length;
    return { nhom, nut, phu, tong: SachThuoc.PHU.length };
  });
  kiem(r3.nhom && r3.nut, `4 (${w}): Xưởng chưa hiện nhóm/nút chất lạ ` + JSON.stringify(r3));
  kiem(r3.phu === r3.tong && r3.tong === 9, `4 (${w}): Sách chưa hiện đủ Phụ lục ` + JSON.stringify(r3));
  if (man === 'rong') { await p.evaluate(() => { const e = document.querySelector('.st-phu-luc'); if (e) e.scrollIntoView({ block: 'center' }); }); await cho(p, 200); await chup(p, '10-sach-thuoc-phu-luc-1280'); }
  await p.evaluate(() => SachThuoc.dong());
  console.log(`3+4 (${w}): Động cơ ${r.ten} · chất lạ ${la.co.join(',')} · Phụ lục ${r3.phu}/${r3.tong}`);
  await p.close();
}

/* ---------- 5. admin ---------- */
for (const man of ['rong', 'hep']) {
  const w = man === 'rong' ? '1280' : '390';
  const p = await moTrang({ 'phb:admin': MA_BAM }, { man, giam: true });
  // Menu Admin: bấm logo 5 lần
  // logo bị ẩn ở màn ≤ 600 px (gon.css), nên bấm bằng JS cho cả hai cỡ màn
  const moMenuAD = () => p.evaluate(() => { const lg = document.querySelector('.app .dau .logo'); for (let i = 0; i < 5; i++) lg.click(); });
  await moMenuAD();
  await p.waitForSelector('#manAD:not([hidden]) [data-ad="banhRang"]', { timeout: 3000 });
  const coNut = await p.evaluate(() => ['banhRang', 'dongCo'].every((k) => !!document.querySelector(`#manAD [data-ad="${k}"]`)));
  kiem(coNut, `5 (${w}): menu Admin thiếu nút Máy Ngẫu Biến`);
  if (man === 'rong') await chup(p, '11-menu-admin-1280');
  for (let i = 0; i < 3; i++) { await p.click('#manAD [data-ad="banhRang"]'); await cho(p, 80); }
  await p.click('#manAD #adDong'); await cho(p, 150);
  const du0 = await p.evaluate(() => NgauBien.soDu());
  kiem(du0 === 340, `5 (${w}): cho 3 × 100 bánh răng phải ra 340, đang ${du0}`);
  // Quay 10 ba lần (giảm chuyển động: hiện ngay), mọi món phải có trong dữ liệu
  await p.evaluate(() => NgauBien.mo()); await cho(p, 200);
  for (let i = 0; i < 3; i++) {
    await p.click('#nbQ10'); await p.waitForSelector('.nb-hien', { timeout: 4000 }); await cho(p, 150);
    if (i === 2 && man === 'rong') await chup(p, '12-ket-qua-quay-10-admin-1280');
    if (i === 2 && man === 'hep') await chup(p, '12-ket-qua-quay-10-admin-390');
    const n = await p.evaluate(() => document.querySelectorAll('.nb-hien .nb-hien-ds .nb-kq').length);
    kiem(n === 10, `5 (${w}): Quay 10 phải ra 10 thẻ, ra ${n}`);
    await p.click('.nb-hien [data-nhan]'); await cho(p, 100);
  }
  const r = await p.evaluate(() => {
    const st = NgauBien.st, sai = st.lich.filter((x) => x.id && !(x.k === 'manh' || x.k === 'dc' ? DONG_CO.some((d) => d.id === x.id) : NGUYEN_LIEU.some((n) => n.id === x.id)));
    return { tong: st.tong, du: NgauBien.soDu(), them: st.them, sai: sai.length, dem: st.dem };
  });
  // số dư = 40 (người mới) + bánh răng cho thêm (300 của admin + hoàn lại nếu có) − 300 đã quay
  kiem(r.tong === 30 && r.du === 40 + r.them - 300 && r.them >= 300 && r.sai === 0, `5 (${w}): 30 lượt admin sai ` + JSON.stringify(r));
  // Mở cả 10 động cơ qua menu Admin
  await p.keyboard.press('Escape'); await cho(p, 150);
  await moMenuAD();
  await p.waitForSelector('#manAD:not([hidden]) [data-ad="dongCo"]');
  await p.click('#manAD [data-ad="dongCo"]'); await cho(p, 100); await p.click('#manAD #adDong'); await cho(p, 150);
  await p.evaluate(() => NgauBien.mo({ tab: 'dc' })); await cho(p, 300);
  const r2 = await p.evaluate(() => ({ dem: document.getElementById('nbDemDC').textContent, co: document.querySelectorAll('.nb-the.co').length, ad: !document.getElementById('nbAd').hidden }));
  kiem(r2.dem === '10/10' && r2.co === 10 && r2.ad, `5 (${w}): admin mở 10 động cơ sai ` + JSON.stringify(r2));
  await chup(p, '13-dong-co-admin-' + w);
  console.log(`5. Admin (${w}):`, JSON.stringify({ ...r, ...r2 }));
  await p.close();
}

await b.close();
if (loi.length) console.log('Lỗi trang:\n' + [...new Set(loi)].slice(0, 20).join('\n'));
if (hong.length) { console.log('HỎNG:\n' + hong.join('\n')); process.exit(1); }
if (loi.length) process.exit(1);
console.log('ĐẠT');
