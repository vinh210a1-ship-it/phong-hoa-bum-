// Phép kiểm trên trình duyệt cho gói 2 (ghép nhanh + Sách Thuốc + cửa ải + gợi ý).
// Chạy: node kiem/kiem-ghep-trinh-duyet.mjs <địa chỉ trang>   (cần máy chủ tĩnh, ví dụ python3 -m http.server)
// Cần Playwright. Kiểm:
//  1. Tiến độ cũ (localStorage mẫu) không mất; thuốc đã chế trước không bị khóa lại.
//  2. Người mới: Sách 0 trang, chương bậc 5–8 niêm phong; ghép thuốc bậc còn niêm phong thì không ra thuốc; mua gợi ý trừ đúng điểm.
//  3. Admin: mọi công thức ghép nhanh ra đúng món; cặp cần lửa hiện nồi; cặp sai không mất gì; đủ món lạ; Sách đủ trang.
//  4. Mọi công thức (cả 2 món không lửa) vẫn làm được bằng nồi.
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
let pw; try { pw = require('playwright'); } catch (e) { pw = createRequire(process.cwd() + '/x.js')('playwright'); }
const dich = process.argv[2] || 'http://localhost:5190/index.html';
const MA_BAM = '6pwoxvsn8n'; // bản băm admin đã nằm trong js/tram.js (không phải mã)
const b = await pw.chromium.launch();
const loi = [], hong = [];
const kiem = (dk, chu) => { if (!dk) hong.push(chu); };

async function moTrang(ls) {
  const p = await b.newPage({ viewport: { width: 1280, height: 860 }, reducedMotion: 'reduce' });
  p.on('pageerror', (e) => loi.push('PAGEERR ' + e.message));
  p.on('console', (m) => { if (m.type() === 'error' && !/fonts\.g|three|WebGL/i.test(m.text())) loi.push('CONSOLE ' + m.text()); });
  await p.goto(dich); await p.waitForTimeout(400);
  await p.evaluate((ls) => { localStorage.clear(); for (const [k, v] of Object.entries(ls)) localStorage.setItem(k, JSON.stringify(v)); }, ls);
  await p.reload(); await p.waitForTimeout(700);
  const vao = await p.$('#nVao'); if (vao && await vao.isVisible()) await vao.click();
  await p.evaluate(() => { Phong.diToi('xuong'); Kho.mo('khoXuong'); }); await p.waitForTimeout(200);
  return p;
}
const tatCaMo = async (p) => p.evaluate(() => NGUYEN_LIEU.filter((n) => n.mo || n.che).map((n) => n.id));

/* ---------- 1. tiến độ cũ ---------- */
{
  const p0 = await moTrang({}); const moHet = await tatCaMo(p0); await p0.close();
  const CU = { 'phb:cong-thuc': ['tiHon', 'coBap', 'dauThan'], 'phb:mo': moHet.slice(0, 20), 'phb:tui': [{ ma: 'a1', loai: 'thuoc', thuoc: 'tiHon', g: 20 }], 'phb:gram': { xuong: { g: 10, tuDong: true } } };
  const p = await moTrang(CU);
  const r = await p.evaluate(() => ({
    daLam: ['tiHon', 'coBap', 'dauThan'].every((k) => Phong.daLam(k)), tui: Phong.TUI.some((t) => t.ma === 'a1'),
    khoaDauThan: SachThuoc.khoa('dauThan'), khoaMeo: !!SachThuoc.khoa('meoKhongLo'),
    ct: JSON.parse(localStorage.getItem('phb:cong-thuc')), mo: JSON.parse(localStorage.getItem('phb:mo')).length
  }));
  kiem(r.daLam, '1: mất công thức đã làm'); kiem(r.tui, '1: mất đồ trong túi');
  kiem(r.khoaDauThan === null, '1: thuốc bậc 5 đã chế từ trước bị khóa lại'); kiem(r.khoaMeo, '1: thuốc bậc 5 chưa chế lẽ ra phải niêm phong (mới 1 thuốc bậc 4)');
  kiem(['tiHon', 'coBap', 'dauThan'].every((k) => r.ct.includes(k)) && r.mo >= 20, '1: khóa lưu cũ bị đổi');
  console.log('1. Tiến độ cũ:', JSON.stringify(r));
  await p.close();
}

/* ---------- 2. người mới ---------- */
{
  const p = await moTrang({ 'phb:gram': { xuong: { g: 10, tuDong: true } } });
  const r = await p.evaluate(async () => {
    SachThuoc.mo(); await new Promise((x) => setTimeout(x, 100));
    // Gói 4: Phụ lục (thuốc phụ từ chất lạ) chỉ hiện khi đã có chất lạ, nên người mới không thấy
    const o = { trang: document.querySelectorAll('.st-chuong:not(.st-phu-luc) .st-o').length, co: document.querySelectorAll('.st-o.co').length, niem: document.querySelectorAll('.st-chuong.niem').length, tong: SachThuoc.DS.length, phuLuc: document.querySelectorAll('.st-phu-luc').length };
    SachThuoc.dong();
    const tui0 = Phong.TUI.length;
    await GhepNhanh.ghep('b-vaysang', 'x-khoi'); // Ma Trơi, bậc 5
    o.niemGhep = Phong.TUI.length === tui0 && !Phong.daLam('maTroi') && /Niêm phong/.test(document.getElementById('gnLoi').textContent);
    window.__phb.G.diem = 1000;
    SachThuoc.mo('tiHon'); await new Promise((x) => setTimeout(x, 50));
    document.querySelector('[data-mua="tiHon"]').click();
    o.diemSau = window.__phb.G.diem; o.goiY = JSON.parse(localStorage.getItem('phb:goi-y') || '{}').tiHon;
    o.lo = SachThuoc.lamTu('tiHon').nl.filter((x) => x.lo).length;
    SachThuoc.dong();
    return o;
  });
  kiem(r.trang === r.tong && r.co === 0, '2: Sách người mới phải toàn trang chưa biết');
  kiem(r.phuLuc === 0, '2: người mới chưa có chất lạ mà đã thấy Phụ lục');
  kiem(r.niem === 4, '2: phải có 4 chương niêm phong (bậc 5–8), đang có ' + r.niem);
  kiem(r.niemGhep, '2: ghép thuốc bậc còn niêm phong vẫn ra thuốc');
  kiem(r.diemSau === 1000 - 20 * 3 && r.goiY === 1 && r.lo === 1, '2: mua gợi ý nấc 1 sai (điểm, nấc hoặc số nguyên liệu lộ)');
  console.log('2. Người mới:', JSON.stringify(r));
  await p.close();
}

/* ---------- 3 + 4. admin ---------- */
{
  const p0 = await moTrang({}); const moHet = await tatCaMo(p0); await p0.close();
  const p = await moTrang({ 'phb:admin': MA_BAM, 'phb:mo': moHet, 'phb:gram': { xuong: { g: 10, tuDong: true } } });
  const r = await p.evaluate(async () => {
    const o = { sai: [] }; const NL = Phong.NL;
    o.admin = Tram.laAdmin();
    const nhanh = CONG_THUC.filter((c) => c.can.length === 2 && !c.lua);
    for (const c of nhanh) {
      const tui0 = Phong.TUI[0] && Phong.TUI[0].ma;
      await GhepNhanh.ghep(c.can[1], c.can[0]); // thứ tự ngược cũng phải ra
      document.querySelectorAll('.st-kp').forEach((e) => e.remove());
      const ok = c.thuoc ? Phong.TUI[0].thuoc === c.thuoc && Phong.TUI[0].ma !== tui0 : CheTao.MO.has(c.vat) && document.getElementById('gnLoi').textContent.includes(NL[c.vat].ten);
      if (!ok) o.sai.push('ghép ' + (c.thuoc || c.vat));
    }
    o.nhanh = nhanh.length;
    const tui1 = Phong.TUI.length;
    await GhepNhanh.ghep('x-long', 'n-muoi'); // Tóc Xù: đúng cặp nhưng cần lửa
    o.noi = document.getElementById('gnRa').classList.contains('gn-noi') && Phong.TUI.length === tui1;
    await GhepNhanh.ghep('n-nuoc', 'n-sua'); // không có công thức
    o.saiCap = !!document.querySelector('#gnRa .gn-x') && Phong.TUI.length === tui1;
    for (const m of MON_LA) await GhepNhanh.ghep(m.can[0], m.can[1]);
    o.monLa = JSON.parse(localStorage.getItem('phb:mon-la')).length;
    o.tuiSauMonLa = Phong.TUI.length === tui1;
    SachThuoc.mo(); await new Promise((x) => setTimeout(x, 50));
    o.sachCo = document.querySelectorAll('.st-chuong:not(.st-phu-luc) .st-o.co').length; o.sachTong = SachThuoc.DS.length; o.niem = document.querySelectorAll('.st-niem').length;
    o.phuCo = document.querySelectorAll('.st-phu-luc .st-o.co').length; o.phuTong = (SachThuoc.PHU || []).length;
    SachThuoc.dong();
    // 4. nồi
    GhepNhanh.datCheDo('noi');
    const cho = (ms) => new Promise((x) => setTimeout(x, ms));
    for (const c of CONG_THUC) {
      document.getElementById('xDo').click(); await cho(20);
      const lua = document.getElementById('xLuaNut'); if ((lua.getAttribute('aria-pressed') === 'true') !== !!c.lua) lua.click();
      let thieu = false;
      for (const id of c.can) { const n = document.querySelector(`#xNL .nl[data-nl="${id}"]`); if (!n) { thieu = true; break; } n.click(); await cho(15); }
      if (thieu) { o.sai.push('nồi thiếu nút ' + (c.thuoc || c.vat)); continue; }
      for (let i = 0; i < 3; i++) document.getElementById('xKhuayNut').click();
      const tui0 = Phong.TUI[0] && Phong.TUI[0].ma;
      document.getElementById('xMuc').click(); await cho(1000);
      document.querySelectorAll('.st-kp').forEach((e) => e.remove());
      const kq = document.getElementById('xKetQua').textContent;
      const ok = c.thuoc ? Phong.TUI[0].thuoc === c.thuoc && Phong.TUI[0].ma !== tui0 : kq.includes(NL[c.vat].ten);
      if (!ok) o.sai.push('nồi ' + (c.thuoc || c.vat));
    }
    o.noiTong = CONG_THUC.length;
    return o;
  });
  kiem(r.admin, '3: không bật được admin từ bản băm');
  kiem(!r.sai.length, '3/4: ' + r.sai.join(', '));
  kiem(r.noi, '3: cặp cần lửa không hiện nồi hoặc lỡ ra thuốc');
  kiem(r.saiCap, '3: cặp sai không hiện khói hoặc lỡ ra thuốc');
  kiem(r.monLa === 8 && r.tuiSauMonLa, '3: món lạ chưa đủ 8 hoặc lỡ vào túi');
  kiem(r.sachCo === r.sachTong && r.niem === 0, '3: admin chưa thấy đủ sách');
  kiem(r.phuCo === r.phuTong, '3: admin chưa thấy đủ Phụ lục (' + r.phuCo + '/' + r.phuTong + ')');
  console.log(`3. Admin: ghép nhanh ${r.nhanh} công thức, món lạ ${r.monLa}, Sách ${r.sachCo}/${r.sachTong}, Phụ lục ${r.phuCo}/${r.phuTong}, niêm phong ${r.niem}`);
  console.log(`4. Nồi: ${r.noiTong} công thức`);
  await p.close();
}
await b.close();
if (loi.length) console.log('Lỗi trang:\n' + [...new Set(loi)].slice(0, 20).join('\n'));
if (hong.length) { console.log('HỎNG:\n' + hong.join('\n')); process.exit(1); }
if (loi.length) process.exit(1);
console.log('ĐẠT');
