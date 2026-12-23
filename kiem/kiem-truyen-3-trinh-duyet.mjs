// Phép kiểm trên trình duyệt: đi hết phần 3 (phần kết chương 1), ở 1280 và 390 px.
//   A. từ bản lưu vừa xong phần 2: trang sách cháy → đinh quấn magie → mời thầy uống 3 lọ lấy cây kim → nước mắt cười → chế gần đúng → Thuốc Hồi Âm → chọn A → Bá tước về phòng thầy
//   B. có sẵn cây kim, tải lại trang ngay lúc đang chọn, chọn B → bấm danh thiếp để thăm; rồi chơi lại phần 1 và phần 3
// Chạy: node kiem/kiem-truyen-3-trinh-duyet.mjs [địa chỉ trang] [thư mục ảnh, hoặc -] [chạy riêng: A1280 | A390 | B]
import { loi, kiem, moTrang, ket } from './truyen-chung.mjs';

const BC2 = ['the', 'dinh-ri', 'dinh-dau', 'tinh', 'cola-gi', 'chan', 'chuL', 'baiHat', 'giay', 'ferro', 'aoXam'];
const luu = () => ({ 'phb:arc1': { v: 1, b: 'xong2', bc: BC2, da: {}, goi: {}, xong: [1, 2], lai: false, bao: true }, 'phb:mo': ['r-giaidieu'], 'phb:huong-dan': { v: 1, tat: true, lai: false, da: {}, thay: {} } });
async function chuanBi(p) { await p.evaluate(() => { const G = __phb.G; PHAN_UNG.filter((x) => !/^dinh-(magie|dong)/.test(x.id)).slice(0, 12).forEach((x) => G.khamPha.add(x.id)); G.diem = 200; __phb.luu(); BanDo.S.truyen.gt = 1; }); }
const giua = (p, s) => p.evaluate((s) => { const r = document.querySelector(s).getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }, s);
const sanSang = async (t, b) => { await t.doi((b) => Truyen.buoc() === b && document.querySelector('.tr-lop').hidden, b); await t.p.waitForTimeout(400); };
async function lenCuaSo(t) { // máy tính kéo lọ lên cửa sổ, điện thoại chạm vào lọ
  const { p, w } = t; await p.evaluate(() => Phong.phong === 'gs' || Phong.diToi('gs')); await p.waitForSelector('.tr-chai:not([hidden])', { timeout: 9000 }); await p.waitForTimeout(1000);
  if (w < 500) { await p.click('.tr-chai', { force: true }); return; }
  const [x, y] = await giua(p, '.tr-chai :is(svg, img)'), [dx, dy] = await giua(p, '[data-dv="rem"]'); await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move((x + dx) / 2, (y + dy) / 2, { steps: 5 }); await p.mouse.move(dx, dy, { steps: 5 }); await p.mouse.up();
}
async function nau(t, ds) { // nấu bằng nồi thật
  const { p } = t; await p.evaluate(() => { Phong.phong === 'xuong' || Phong.diToi('xuong'); }); await p.waitForTimeout(900);
  await p.evaluate(() => { GhepNhanh.datCheDo('noi'); Kho.mo('khoXuong'); }); await p.waitForTimeout(300);
  for (const id of ds) { await p.click(`.nl[data-nl="${id}"]`); await p.waitForSelector('#manGram:not([hidden])'); await p.keyboard.press('Enter'); await p.waitForTimeout(450); }
  await p.evaluate(() => Kho.dong()); await p.waitForTimeout(300);
  for (let i = 0; i < 3; i++) await p.click('#xKhuayNut', { force: true }); await p.click('#xMuc', { force: true }); await p.waitForTimeout(1300);
  if (await p.$('.st-kp')) { await p.keyboard.press('Escape'); await p.waitForTimeout(300); }
}
async function toiChon(t, dau) {
  const { p, chup, docCanh, phanUng, buoc, doi, ten } = t;
  await docCanh({ 2: dau && '50-trang-chay' }); await sanSang(t, 'lab3');
  await p.evaluate(() => Phong.diToi('lab')); await docCanh(); kiem(/Câu hỏi 4/.test(await p.textContent('.viec small')), `${ten}: thẻ việc ở lab chưa sang câu 4`);
  if (dau) { await phanUng('dinh-ri'); await p.waitForFunction(() => /dải kim loại/.test(document.querySelector('#toast').textContent), null, { timeout: 40000 }).catch(() => loi.push(`${ten}: đinh trần rỉ mà Liko không nhắc`)); }
  await phanUng('dinh-magie', dau && '51-dinh-magie'); await docCanh();
  if (dau) {
    await sanSang(t, 'kim'); await p.evaluate(() => { for (const x of ['caramen', 'traChanh', 'suaDong']) Phong.themTui({ loai: 'thuoc', thuoc: x, g: 20 }); Phong.diToi('gs'); }); await p.waitForTimeout(1500);
    for (let i = 0; i < 3; i++) { await p.click(`#tuiGS .mon[data-ma="${await p.evaluate(() => Phong.TUI.find((m) => m.loai === 'thuoc').ma)}"] [data-dua]`, { force: true }); await p.waitForTimeout(4600); }
    kiem(await p.evaluate(() => CheTao.coNL('r-kim')), `${ten}: thầy uống đủ 3 lọ mà chưa có cây kim`); await p.waitForFunction(() => !document.querySelector('.tr-lop').hidden, null, { timeout: 40000 }); await docCanh();
  }
  await sanSang(t, 'mat');
  await lenCuaSo(t); await docCanh({ 1: dau && '52-thang-chuc', 9: dau && '53-liko-cuoi' }); await sanSang(t, 'che3'); kiem(await p.evaluate(() => CheTao.coNL('r-nuocmatliko')), `${ten}: chưa có nước mắt cười`);
  if (dau) { // chế gần đúng: thay kim bằng bụi sao, thay giai điệu bằng đôi giày
    await nau(t, ['x-sao', 'r-nuocmatliko', 'r-giaidieu']); const c = await docCanh(); kiem(c.some((x) => /Hôm kìa nữa/.test(x)), `${ten}: chế với bụi sao mà không có cảnh nhớ sai`); await sanSang(t, 'che3');
    await p.evaluate(() => CheTao.moNL('r-giay', 'che')); await nau(t, ['r-kim', 'r-nuocmatliko', 'r-giay']); await docCanh(); const h = await docCanh(); kiem(/cả trăm đôi giày/.test(h.join()), `${ten}: thầy chưa chối chuyện đôi giày`); await sanSang(t, 'che3');
    await p.waitForTimeout(400); kiem(await p.evaluate(() => Truyen.S.bc.includes('doiGiay')) && !(await p.evaluate(() => Phong.TUI.some((m) => m.thuoc === 'thatBai'))), `${ten}: manh mối đôi giày`);
  }
  await nau(t, ['r-kim', 'r-nuocmatliko', 'r-giaidieu']); await docCanh(); await sanSang(t, 'dua'); await lenCuaSo(t);
  const u = await docCanh({ 3: dau && '54-nho-lai', 9: dau && '55-khoc' }); kiem(u.length === 10, `${ten}: cảnh uống thuốc có ${u.length} câu`);
  await p.waitForSelector('[data-tr-chon="A"]'); await p.waitForTimeout(700); if (dau) await chup('56-chon'); kiem(await buoc() === 'chon', `${ten}: chưa lưu bước chọn`);
}
async function A(w, h) {
  const t = await moTrang(w, h, luu(), 'phần 3, kết A'), { p, chup, docCanh } = t; await chuanBi(p);
  kiem(await t.buoc() === 'gs3', 'bản lưu xong phần 2 phải vào phần 3'); await p.evaluate(() => Phong.diToi('gs')); await toiChon(t, true);
  const ch = () => p.evaluate(() => Truyen.soChuong()), truoc = await ch(); await p.click('[data-tr-chon="A"]');
  await docCanh({ 7: '57-dai-magie', 9: '58-mua-doi-chieu' }); await docCanh({ 1: '59-ve-phong-thay', 5: '60-dem', 8: '61-cau-hoi-5' }); await p.waitForTimeout(700); await chup('62-het-chuong');
  kiem(await ch() === truoc + 1, 'phần 3 chưa cộng thưởng'); kiem(await p.evaluate(() => CheTao.coNL('g-rangtho')), 'chưa có quà Bánh răng biết thở');
  kiem(await t.buoc() === 'xong3' && !(await p.$('.cg-canh')), 'chưa hết phần 3'); await p.click('[data-tr-so]'); await p.waitForTimeout(300); await chup('63-so-cau-5'); await p.click('[data-tr-trang="3"]'); await p.waitForTimeout(300); await chup('64-so-cau-4'); await p.click('[data-tr-dong]');
  await p.waitForTimeout(6000); await chup('65-ferro-o-phong'); await p.click('.tr-fe-phong', { position: { x: 30, y: 60 } }); kiem((await docCanh()).length > 0, 'bấm Bá tước không nói');
  kiem(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `phần 3 (${w}): trang tràn ngang`);
}
async function B() {
  const t = await moTrang(1280, 800, luu(), 'phần 3, kết B'), { p, docCanh, chup } = t; await chuanBi(p); await p.evaluate(() => { CheTao.moNL('r-kim', 'che'); Phong.diToi('gs'); });
  const truoc = t.docCanh; let lan = 0; t.docCanh = async (o) => { lan++; return truoc(o); }; await toiChon(t, false);
  await p.reload(); await p.click('#nVao'); await p.waitForTimeout(500); kiem(await t.buoc() === 'chon', 'tải lại lúc đang chọn thì mất bước'); await p.evaluate(() => Phong.diToi('gs'));
  await p.waitForSelector('[data-tr-chon="B"]', { timeout: 12000 }); await p.click('[data-tr-chon="B"]'); await docCanh({ 5: '66-cung-hat' }); await docCanh(); await p.waitForTimeout(600);
  kiem(await p.evaluate(() => Truyen.S.ket) === 'B' && await p.isHidden('.tr-fe-phong'), 'kết B mà Bá tước lại ở phòng thầy'); await p.click('[data-tr-dong]'); await p.waitForTimeout(300);
  await p.evaluate(() => document.querySelector('#trDanhThiep').dispatchEvent(new MouseEvent('click'))); await docCanh({ 0: '67-tham-bien' }); await p.waitForTimeout(900);
  // chơi lại phần 1 giữ nguyên cái kết; chơi lại phần 3 không cộng thưởng lần hai
  await p.evaluate(() => Truyen.choiLai(1)); kiem(await p.evaluate(() => Truyen.S.truoc && Truyen.S.truoc.b === 'xong3' && Truyen.S.ket === 'B'), 'chơi lại phần 1 làm mất cái kết');
  await p.evaluate(() => { const l = JSON.parse(localStorage['phb:arc1']); l.b = 'xong3'; l.truoc = null; l.lai = false; localStorage['phb:arc1'] = JSON.stringify(l); }); await p.reload(); await p.click('#nVao'); await p.waitForTimeout(500);
  const n = await p.evaluate(() => Truyen.soChuong()); await p.evaluate(() => Truyen.choiLai(3)); kiem(await p.evaluate(() => Truyen.S.b === 'xong2' && !Truyen.S.bc.includes('haiNguoi')), 'chơi lại phần 3 chưa về đầu phần'); kiem(await p.evaluate(() => Truyen.soChuong()) === n, 'chơi lại làm mất phần đã xong');
}
const CAC = { A1280: () => A(1280, 800), A390: () => A(390, 844), B }, chi = process.argv[4];
await Promise.all(Object.keys(CAC).filter((k) => !chi || k === chi).map((k) => CAC[k]().catch((e) => loi.push(`DỪNG ${k}: ` + e.stack.split('\n').slice(0, 8).join(' | ')))));
await ket(`Truyện chương 1, phần 3 (${chi || '1280 và 390 px, cả hai cái kết'})`);
