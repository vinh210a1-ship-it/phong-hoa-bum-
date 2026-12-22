// Phép kiểm trên trình duyệt: đi hết phần 2 (chương 1) của cốt truyện, ở 1280 và 390 px.
//   A. từ bản lưu vừa xong phần 1: hộp nhạc kêu → bột gỉ + nước ngọt → Mưa rỉ ba phòng → lau biển tên → mực nước chanh → hơ giấy → Thuốc Mưa Ngược → Cổng Triều → +20 bánh răng
//   B. đã có mực và Thuốc Mưa Ngược từ trước (bỏ qua bước chế), "Để sau" giữa cơn mưa, tải lại trang
//   C. chơi lại phần 1 lúc đang dở phần 2 thì xong lại về đúng chỗ cũ
//   D. chơi lại phần 2: phải chế lại từ đầu, không cộng thưởng lần hai
// Chạy: node kiem/kiem-truyen-2-trinh-duyet.mjs [địa chỉ trang] [thư mục ảnh, hoặc - nếu không chụp] [chạy riêng: A1280 | A390 | B | C | D]
import { loi, kiem, moTrang, ket } from './truyen-chung.mjs';

const BC1 = ['the', 'dinh-ri', 'dinh-dau', 'tinh'];
const luuP1 = (them = {}) => ({ 'phb:arc1': { v: 1, b: 'xong', bc: BC1, da: {}, goi: {}, xong: [1], lai: false, bao: true, ...them }, 'phb:huong-dan': { v: 1, tat: true, lai: false, da: {}, thay: {} } });
const giua = (p, s) => p.evaluate((s) => { const r = document.querySelector(s).getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }, s);
async function chuanBi(p) { await p.evaluate(() => { const G = __phb.G; PHAN_UNG.filter((x) => !['cola-gi'].includes(x.id)).slice(0, 12).forEach((x) => G.khamPha.add(x.id)); G.diem = 200; __phb.luu(); BanDo.S.truyen.gt = 1; }); }
async function keo(t, tu, toi) { // máy tính thì kéo thả, điện thoại thì bấm thẳng vào đích
  const { p, w } = t, [dx, dy] = await giua(p, toi);
  if (w < 500) { await p.mouse.click(dx, dy); return; }
  const [x, y] = await giua(p, tu); await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move((x + dx) / 2, (y + dy) / 2, { steps: 5 }); await p.mouse.move(dx, dy, { steps: 5 }); await p.mouse.up();
}
// vào phòng thầy: đợi món cầm tay hiện ra và cửa mở xong
async function coDo(t) { await t.p.waitForSelector('.tr-chai:not([hidden])', { timeout: 9000 }).catch(() => {}); await t.p.waitForTimeout(900); }
async function ghep(t, a, b) {
  const { p } = t; await p.evaluate(() => { GhepNhanh.datCheDo('ghep'); Kho.mo('khoXuong'); }); await p.waitForTimeout(300);
  await p.click(`.nl[data-nl="${a}"]`); await p.click(`.nl[data-nl="${b}"]`);
  if (await p.waitForSelector('.st-kp', { timeout: 5000 }).catch(() => null)) { await p.waitForTimeout(500); await p.keyboard.press('Escape'); await p.waitForTimeout(200); }
}
// một phòng trong cơn mưa; sai = thử nhầm trước cho đủ các câu nhắc
async function motPhong(t, k, sai) {
  const { p, chup, doi, ten, w } = t;
  await doi((k) => document.querySelector('.mr-ten') && document.querySelector('.mr-ten').textContent.endsWith(`${k + 1}/3`), k); await p.waitForTimeout(700);
  const tt = () => p.evaluate(() => [...document.querySelectorAll('[data-mr]')].map((n) => n.dataset.tt));
  const chon = (d) => p.click(`[data-do="${d}"]`), dung = async (i) => { const [x, y] = await giua(p, `[data-mr="${i}"] .mr-hinh`); await p.mouse.click(x, y + (await p.evaluate((i) => +(document.querySelector(`[data-mr="${i}"]`).dataset.lech || 0), i))); };
  if (sai) {
    await chup(`23-mua-${k + 1}`);
    let v = await tt(); const ri = v.indexOf('ri'), kh = v.indexOf('khong'), so = v.filter((x) => x === 'ri').length;
    await chon('dau'); await p.focus(`[data-mr="${ri}"]`); await p.keyboard.press('Enter'); await p.waitForTimeout(80);
    kiem(/Dầu chỉ chặn rỉ mới/.test(await p.textContent('.mr-loi p')), `${ten}: phủ dầu lên rỉ mà không nhắc`);
    v = await tt(); kiem(v[ri] === 'ri', `${ten}: dầu tẩy được rỉ là sai`); kiem(v.filter((x) => x === 'ri').length === so + 1, `${ten}: phòng ${k + 1} thử nhầm mà mưa không lan đúng một món (${so} → ${v})`);
    await p.focus(`[data-mr="${kh}"]`); await p.keyboard.press('Enter'); await p.waitForTimeout(80); kiem((await tt())[kh] === 'khong', `${ten}: món không phải sắt bị đổi`);
    if (k === 0) await chup('24-mua-sai');
  }
  for (let v = 0; v < 12; v++) {
    const ds = await tt(), i = ds.findIndex((x) => x === 'ri' || x === 'sach'); if (i < 0) break;
    await chon(ds[i] === 'ri' ? 'bong' : 'dau');
    if (v % 2 && w > 500) { const a = await giua(p, `[data-do="${ds[i] === 'ri' ? 'bong' : 'dau'}"]`); await p.focus(`[data-mr="${i}"]`); await p.keyboard.press('Enter'); void a; } else await p.click(`[data-mr="${i}"]`, { force: true });
    if (sai && k === 0 && v === 0) { await p.waitForTimeout(480); await chup('25-lau'); }
    await p.waitForTimeout(ds[i] === 'ri' ? 1050 : 150);
  }
  kiem(!(await tt()).some((x) => x === 'ri' || x === 'sach'), `${ten}: phòng ${k + 1} còn món chưa cứu`); if (sai && k === 2) await chup('26-mua-xong');
}
const sanSang = async (t, b) => { await t.doi((b) => Truyen.buoc() === b && document.querySelector('.tr-lop').hidden, b); await t.p.waitForTimeout(400); };

async function diHet(t, dau) {
  const { p, chup, buoc, doi, docCanh, phanUng, ten, w } = t;
  await docCanh({ 6: dau && '20-cau-hoi-2' }); await sanSang(t, 'lab2');
  // LAB
  await p.evaluate(() => Phong.diToi('lab')); await docCanh();
  kiem(await p.evaluate(() => __phb.moKhoa ? true : !!Truyen.moChat('fe2o3')), `${ten}: bột gỉ chưa mở`);
  kiem(/Câu hỏi 2/.test(await p.textContent('.viec small')), `${ten}: thẻ việc ở lab chưa sang câu 2`);
  kiem(/Giấm/.test(await p.evaluate(() => Truyen.thuSai(['fe2o3', 'giam']) || '')) && /chua thật/.test(await p.evaluate(() => Truyen.thuSai(['giam', 'fe2o3']))), `${ten}: thử giấm không có câu nhắc`);
  kiem(await p.evaluate(() => Truyen.thuSai(['giam', 'soda'])) === null, `${ten}: câu nhắc hiện nhầm chỗ`);
  if (dau) { // chọn chất thật trong tủ rồi trộn sai
    await p.evaluate(() => { document.querySelectorAll('#tab button').forEach((x) => { if (x.textContent === NHOM.find((n) => n.id === CHAT.find((c) => c.id === 'fe2o3').nhom).ten) x.click(); }); Kho.mo('khoLab'); }); await p.waitForTimeout(400);
    kiem(await p.evaluate(() => { const l = document.querySelector('#khoLab .lo[data-id="fe2o3"]'); return !!l && !l.disabled && !l.classList.contains('khoa'); }), `${ten}: lọ bột gỉ còn khóa`); await chup('21-tu-bot-gi'); await p.evaluate(() => Kho.dong());
  }
  await phanUng('cola-gi', dau && '22-tay-gi'); await docCanh();
  // MƯA RỈ
  for (let k = 0; k < 3; k++) {
    if (dau && k === 1) { // để sau rồi vào lại: phòng đã cứu vẫn tính
      await doi(() => document.querySelector('.mr-ten') && document.querySelector('.mr-ten').textContent.endsWith('2/3')); await p.click('.mr-sau'); await p.waitForTimeout(300); kiem(await buoc() === 'mua', `${ten}: để sau mà mất bước`);
      await p.evaluate(() => Phong.diToi('gs'));
    }
    await motPhong(t, k, dau);
  }
  await docCanh({ 0: dau && '27-sau-mua' }); await sanSang(t, 'bien'); kiem(await p.evaluate(() => Phong.phong) === 'gs', `${ten}: hết mưa phải về phòng thầy`);
  // LAU BIỂN TÊN
  await coDo(t); kiem(await p.isVisible('.tr-chai[data-mon="bien"]'), `${ten}: không thấy miếng bông`); if (dau) await chup('28-bong');
  await keo(t, '.tr-chai svg', '#trHopNhac .tr-hn-than'); await p.waitForTimeout(500);
  await docCanh({ 1: dau && '29-hop-mo', 7: dau && '30-manh-giay' }); // hai cảnh nối liền nhau
  kiem(await p.evaluate(() => CheTao.coNL('r-giaidieu')), `${ten}: chưa có Giai điệu đóng lọ`);
}
async function mucToiHet(t, dau) {
  const { p, chup, doi, docCanh, ten } = t;
  // MỰC
  await sanSang(t, 'muc'); await p.evaluate(() => Phong.diToi('xuong')); await p.waitForTimeout(900); kiem(await p.isVisible('.tr-ghim'), `${ten}: Xưởng thiếu mẩu giấy nhắc`);
  await ghep(t, 'n-chanh', 'n-nuoc'); await docCanh(); await sanSang(t, 'ho'); await hoVaCong(t, dau, true);
}
async function hoVaCong(t, dau, cheMua) {
  const { p, chup, doi, docCanh, ten } = t;
  await p.evaluate(() => Phong.phong === 'gs' || Phong.diToi('gs')); await coDo(t); if (dau) await chup('31-giay-den');
  await keo(t, '.tr-chai svg', '[data-dv="den"]'); await doi(() => !!document.querySelector('.hg-lop')); await p.waitForTimeout(500);
  const r = await p.evaluate(() => { const r = document.querySelector('.hg-giay').getBoundingClientRect(); return [r.left, r.top, r.width, r.height]; });
  if (dau) { // rê bằng tay cho tới khi chữ hiện hết
    for (let v = 0; v < 5 && await p.isHidden('.hg-xong'); v++) for (let y = 0.12; y < 0.95; y += 0.14) { for (let x = 0.05; x < 1; x += 0.07) await p.mouse.move(r[0] + r[2] * x, r[1] + r[3] * y); if (v === 0 && y > 0.5 && y < 0.6) await chup('32-ho-giay'); }
  } else await p.click('.hg-het');
  await doi(() => !document.querySelector('.hg-xong').hidden); await p.click('.hg-xong');
  await docCanh({ 0: dau && '33-loi-nhan' });
  if (cheMua) { await sanSang(t, 'cheMua'); await p.evaluate(() => Phong.diToi('xuong')); await p.waitForTimeout(700); await ghep(t, 'n-nuoc', 'x-sao'); await docCanh(); }
  await sanSang(t, 'cuaSo'); await p.evaluate(() => Phong.phong === 'gs' || Phong.diToi('gs')); await coDo(t); if (dau) await chup('34-cua-so');
  const nl0 = await p.evaluate(() => NgauBien.soDu());
  if (t.w < 500) await p.click('.tr-chai', { force: true }); else await keo(t, '.tr-chai :is(svg, img)', '[data-dv="rem"]'); await p.waitForTimeout(1600); if (dau) await chup('35-cong-trieu');
  const cau = await docCanh({ 1: dau && '36-thay-o-lai', 2: dau && '37-ferro', 7: dau && '38-ferro-buon', 8: dau && '39-ferro-nhin' });
  kiem(cau.length === 14 && cau.some((c) => /^Bá tước Ferro: /.test(c)), `${ten}: cảnh Cổng Triều có ${cau.length} câu`);
  await docCanh({ 4: dau && '40-den-sang' }); await p.waitForTimeout(600); if (dau) await chup('41-het-phan-2');
  kiem(await t.buoc() === 'xong2', `${ten}: chưa hết phần 2`); kiem(!(await p.$('.cg-canh')), `${ten}: Cổng Triều chưa đóng`);
  return (await p.evaluate(() => NgauBien.soDu())) - nl0;
}
async function A(w, h) {
  const t = await moTrang(w, h, luuP1(), 'phần 2'), { p, chup } = t; await chuanBi(p);
  kiem(await t.buoc() === 'gs2', 'bản lưu xong phần 1 phải vào phần 2'); await p.evaluate(() => Phong.diToi('gs'));
  await diHet(t, true); await mucToiHet(t, true);
  kiem(await p.evaluate(() => Truyen.S.xong.join()) === '1,2', 'phần 2: chưa ghi đã xong');
  await p.click('[data-tr-so]'); await p.waitForTimeout(300); await chup('42-so-cau-3'); await p.click('[data-tr-trang="1"]'); await p.waitForTimeout(300); await chup('43-so-cau-2'); await p.click('[data-tr-dong]');
  await p.evaluate(() => Phong.diToi('lab')); await p.waitForTimeout(500); kiem(await p.evaluate(() => Truyen.moChat('fe2o3')), 'phần 2 xong thì bột gỉ bị khóa lại');
  kiem(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `phần 2 (${w}): trang tràn ngang`);
}
async function B() {
  const t = await moTrang(1280, 800, luuP1(), 'phần 2, đồ có sẵn'), { p } = t; await chuanBi(p);
  await p.evaluate(() => { CheTao.D.che.add('mucTangHinh'); CheTao.D.che.add('muaNguoc'); CheTao.su('x'); Phong.diToi('gs'); });
  await diHet(t, false); await sanSang(t, 'ho');
  const taiLai = async (b) => { await p.reload(); await p.click('#nVao'); await p.waitForTimeout(500); kiem(await t.buoc() === b, `tải lại trang ở bước ${b} thì thành ${await t.buoc()}`); };
  await taiLai('ho'); const them = await hoVaCong(t, false, false); kiem(them === 20, `phần 2 thưởng ${them} bánh răng, phải 20`);
  await p.click('[data-tr-dong]'); await taiLai('xong2');
}
async function D() {
  const t = await moTrang(1280, 800, luuP1({ b: 'xong2', bc: [...BC1, 'cola-gi', 'chan', 'chuL', 'baiHat', 'giay', 'ferro', 'aoXam'], xong: [1, 2] }), 'chơi lại phần 2'), { p } = t; await chuanBi(p);
  await p.evaluate(() => { CheTao.D.che.add('mucTangHinh'); CheTao.D.che.add('muaNguoc'); Truyen.choiLai(2); }); kiem(await p.evaluate(() => Truyen.S.bc.length) === 4, 'chơi lại phần 2 phải giữ manh mối phần 1, bỏ manh mối phần 2');
  await diHet(t, false); const them = await mucToiHet(t, false); kiem(!them && await p.evaluate(() => Truyen.soChuong()) === 2, 'chơi lại phần 2 mà cộng thêm thưởng');
}
async function C() {
  const t = await moTrang(1280, 800, luuP1({ b: 'muc', bc: [...BC1, 'cola-gi', 'chan', 'chuL', 'baiHat'] }), 'chơi lại phần 1'), { p, docCanh, phanUng, doi } = t; await chuanBi(p);
  kiem(await t.buoc() === 'muc', 'bản lưu giữa phần 2 đọc sai'); await p.evaluate(() => Truyen.choiLai(1)); await docCanh(); await sanSang(t, 'lab');
  await phanUng('dinh-ri'); await doi(() => Truyen.S.bc.includes('dinh-ri')); await phanUng('dinh-dau'); await docCanh(); await p.evaluate(() => Phong.diToi('xuong')); await p.waitForTimeout(700); await ghep(t, 'n-dau', 'x-khoi'); await docCanh();
  await p.evaluate(() => Phong.diToi('gs')); await coDo(t); await keo(t, '.tr-chai :is(svg, img)', '[data-dv="dongho"] circle'); await docCanh();
  await p.waitForTimeout(500); kiem(await t.buoc() === 'muc' && await p.evaluate(() => Truyen.S.bc.includes('baiHat')), `chơi lại phần 1 xong phải về bước muc, đang ở ${await t.buoc()}`);
}
const CAC = { A1280: () => A(1280, 800), A390: () => A(390, 844), B, C, D }, chi = process.argv[4];
await Promise.all(Object.keys(CAC).filter((k) => !chi || k === chi).map((k) => CAC[k]().catch((e) => loi.push(`DỪNG ${k}: ` + e.stack.split('\n').slice(0, 8).join(' | ')))));
await ket(`Truyện chương 1, phần 2 (${chi || '1280 và 390 px, đồ có sẵn, để sau, tải lại, chơi lại phần 1 và phần 2'})`);
