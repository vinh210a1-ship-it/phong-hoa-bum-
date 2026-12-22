// Phép kiểm trên trình duyệt: đi hết phần 1 (chương 1) của cốt truyện (js/truyen.js), ở 1280 và 390 px.
//   A. người mới: 5 phản ứng → thầy gọi → danh thiếp → hai cái đinh → chế Dầu Phủ Sương → kéo chai lên đồng hồ → +20 bánh răng
//   B. tiến độ cũ (đã có phb:* từ trước, chưa có phb:arc1): vào phòng thầy là truyện bắt đầu, không mất gì
//   C. tải lại trang giữa chừng, chơi lại chương (không cộng thưởng lần hai), dữ liệu lưu hỏng, bấm "Bỏ qua"
// Chạy: node kiem/kiem-truyen-trinh-duyet.mjs [địa chỉ trang] [thư mục ảnh]
import { createRequire } from 'module'; import path from 'path'; import url from 'url';
const require = createRequire(import.meta.url);
let pw; try { pw = require('playwright'); } catch (e) { pw = createRequire(process.cwd() + '/x.js')('playwright'); }
const goc = path.join(path.dirname(url.fileURLToPath(import.meta.url)), '..');
const dich = process.argv[2] || url.pathToFileURL(path.join(goc, 'index.html')).href, anh = process.argv[3];
const loi = []; const b = await pw.chromium.launch();
const kiem = (dk, ten) => { if (!dk) loi.push(ten); };

async function moTrang(w, h, luu, ten) {
  const cx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: w < 500, deviceScaleFactor: anh ? 2 : 1 }); const p = await cx.newPage();
  p.on('pageerror', (e) => loi.push(`${ten} PAGEERR ${e.message}`));
  p.on('console', (m) => { if (m.type() === 'error' && !/fonts\.g|Failed to load resource/.test(m.text())) loi.push(`${ten} CONSOLE ${m.text()}`); });
  await cx.addInitScript((l) => { if (sessionStorage.x) return; sessionStorage.x = 1; localStorage.clear(); for (const k in l) localStorage.setItem(k, typeof l[k] === 'string' ? l[k] : JSON.stringify(l[k])); }, luu);
  await p.goto(dich, { waitUntil: 'load' }); await p.click('#nVao');
  const chup = async (n) => { if (anh) await p.screenshot({ path: path.join(anh, `${n}-${w}.png`) }); };
  const buoc = () => p.evaluate(() => Truyen.buoc());
  const doi = (f, a) => p.waitForFunction(f, a, { timeout: 25000 }).catch(() => loi.push(`${ten} (${w}): đợi mãi không thấy ${String(f).slice(0, 90)}`));
  // đọc hết một cảnh bằng cách bấm; anhO: { chỉ số câu: tên ảnh }
  async function docCanh(anhO = {}) {
    await doi(() => !document.querySelector('.tr-lop').hidden); const cau = [];
    for (let i = 0; i < 20; i++) {
      if (await p.evaluate(() => document.querySelector('.tr-lop').hidden)) break;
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
async function tuLabToiHet(t, moiTinh) {
  const { p, chup, buoc, doi, docCanh, phanUng, w, ten } = t;
  // LAB
  await p.evaluate(() => Phong.diToi('lab')); await docCanh({ 1: moiTinh && '04-lab-liko' });
  kiem(await buoc() === 'lab', `${ten}: phải ở bước lab`);
  kiem(/Câu hỏi 1/.test(await p.textContent('.viec small')), `${ten}: thẻ việc ở lab không đổi theo truyện`);
  if (moiTinh) { await p.evaluate(() => { document.querySelectorAll('#tab button').forEach((x) => { if (x.textContent === NHOM.find((n) => n.id === 'la').ten) x.click(); }); Kho.mo('khoLab'); }); await p.waitForTimeout(500); await chup('05-ke-ri'); await p.evaluate(() => Kho.dong()); }
  await phanUng('dinh-ri', moiTinh && '06-dinh-tran'); await doi(() => Truyen.S.bc.includes('dinh-ri')); await p.waitForTimeout(500); if (moiTinh) await chup('07-manh-moi');
  await phanUng('dinh-dau', moiTinh && '08-dinh-dau');
  await docCanh(); kiem(await buoc() === 'xuong', `${ten}: đủ hai đinh mà chưa sang bước xưởng`);
  // XƯỞNG: ghép bằng cách bấm hai lọ thật
  await p.evaluate(() => Phong.diToi('xuong')); await p.waitForTimeout(700);
  kiem(await p.isVisible('.tr-ghim'), `${ten}: không thấy mẩu giấy nhắc việc ở Xưởng`); if (moiTinh) await chup('09-xuong');
  await p.evaluate(() => { GhepNhanh.datCheDo('ghep'); Kho.mo('khoXuong'); }); await p.waitForTimeout(300);
  await p.click('.nl[data-nl="n-dau"]'); await p.click('.nl[data-nl="x-khoi"]');
  if (await p.waitForSelector('.st-kp', { timeout: moiTinh ? 8000 : 3000 }).catch(() => null)) { await p.waitForTimeout(700); if (moiTinh) await chup('10-dau-phu-suong'); await p.keyboard.press('Escape'); await p.waitForTimeout(200); await p.evaluate(() => { const k = document.querySelector('.st-kp'); if (k) (k.querySelector('button') || k).click(); }); }
  await docCanh(); kiem(await buoc() === 'dung', `${ten}: chế xong mà chưa sang bước dùng`);
  // PHÒNG THẦY: kéo chai lên đồng hồ (máy tính) hoặc bấm đồng hồ (điện thoại)
  await p.evaluate(() => Phong.diToi('gs')); await p.waitForTimeout(3500);
  kiem(await p.isVisible('.tr-chai'), `${ten}: không thấy chai để phủ`); if (moiTinh) await chup('11-chai');
  const giua = (s) => p.evaluate((s) => { const r = document.querySelector(s).getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }, s);
  const [dx, dy] = await giua('[data-dv="dongho"] circle');
  const nl0 = await p.evaluate(() => NgauBien.soDu());
  if (w > 500) { const [x, y] = await giua('.tr-chai svg, .tr-chai img, .tr-chai'); await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move((x + dx) / 2, (y + dy) / 2, { steps: 5 }); await p.mouse.move(dx, dy, { steps: 5 }); await p.mouse.up(); }
  else await p.mouse.click(dx, dy);
  await p.waitForTimeout(1500); if (moiTinh) await chup('12-phu');
  const cau = await docCanh({ 3: moiTinh && '13-tinh' });
  kiem(cau.some((c) => /Cửa sổ vẫn đóng kín/.test(c)), `${ten}: cảnh cuối thiếu câu`);
  await p.waitForTimeout(500); if (moiTinh) await chup('14-het-chuong');
  kiem(await buoc() === 'xong', `${ten}: hết chương mà chưa xong`);
  kiem(!(await p.evaluate(() => Phong.TUI.some((m) => m.thuoc === 'dauPhuSuong'))), `${ten}: chai đã dùng vẫn còn trong túi`);
  return (await p.evaluate(() => NgauBien.soDu())) - nl0;
}

/* A. người mới */
async function A(w, h) {
  const t = await moTrang(w, h, {}, 'người mới'); const { p, chup, doi, buoc, docCanh, phanUng } = t;
  await p.evaluate(() => Phong.diToi('gs')); await p.waitForTimeout(600);
  kiem(await buoc() === 'cho', 'người mới: truyện chạy quá sớm'); await p.waitForTimeout(4500); await chup('00-truoc-truyen');
  await p.evaluate(() => Phong.diToi('lab'));
  for (const id of ['nui-lua', 'bapcai-giam', 'bapcai-soda', 'ran-den', 'tim-gali']) await phanUng(id);
  await doi(() => Truyen.S.bao); kiem(await buoc() === 'gs', 'người mới: đủ 5 phản ứng mà thầy chưa gọi');
  kiem(await p.evaluate(() => document.querySelector('.cua-phong[data-phong="gs"]').classList.contains('tr-day-ne')), 'người mới: tab Phòng thầy không có dấu ?');
  await p.evaluate(() => Phong.diToi('gs'));
  const cau = await docCanh({ 1: '01-dong-ho-ri', 2: '02-danh-thiep', 5: '02b-thay', 6: '02c-liko', 8: '03-cau-hoi' });
  kiem(cau.length === 9, `người mới: cảnh mở đầu có ${cau.length} câu, phải 9`);
  await p.waitForTimeout(400); await chup('03b-phong-ri');
  kiem(await p.evaluate(() => getComputedStyle(document.querySelector('.kim-dai')).animationPlayState) === 'paused', 'người mới: kim đồng hồ chưa đứng');
  const them = await tuLabToiHet(t, true); kiem(them === 20, `người mới: thưởng ${them} bánh răng, phải 20`);
  await p.click('[data-tr-so]'); await p.waitForTimeout(400); await chup('15-so-cau-hoi'); await p.click('[data-tr-dong]');
  await p.waitForTimeout(300); await chup('16-sau-chuong');
  kiem(await p.evaluate(() => getComputedStyle(document.querySelector('.kim-dai')).animationPlayState) === 'running', 'người mới: kim đồng hồ chưa chạy lại');
  kiem(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `người mới (${w}): trang bị tràn ngang`);
}
/* B + C. tiến độ cũ, tải lại giữa chừng, chơi lại */
async function B() {
  const cu = { 'phb:cong-thuc': ['tangHinh'], 'phb:ban-do': null };
  const t = await moTrang(1280, 800, cu, 'tiến độ cũ'); const { p, buoc, doi, docCanh } = t;
  await p.evaluate(() => { const G = __phb.G; PHAN_UNG.slice(0, 30).forEach((x) => G.khamPha.add(x.id)); G.diem = 200; __phb.luu(); BanDo.S.truyen.gt = 1; });
  await p.evaluate(() => Phong.diToi('gs')); await docCanh(); kiem(await buoc() === 'lab', 'tiến độ cũ: vào phòng thầy mà truyện không chạy');
  // gợi ý trừ đúng Điểm lab
  await p.evaluate(() => Truyen.moSo()); const d0 = await p.evaluate(() => __phb.G.diem); await p.click('[data-tr-goi]'); kiem(await p.evaluate(() => __phb.G.diem) === d0 - 10, 'gợi ý nấc 1 phải trừ 10 Điểm lab'); await p.click('[data-tr-dong]');
  await p.reload(); await p.click('#nVao'); kiem(await buoc() === 'lab', 'tải lại trang thì mất bước'); kiem(await p.evaluate(() => __phb.G.khamPha.size) === 30, 'mất phản ứng cũ');
  await p.evaluate(() => { document.querySelector('.tr-lop').hidden || document.querySelector('#trQua').click(); Phong.diToi('xuong'); });
  await p.waitForTimeout(900); if (!(await p.evaluate(() => document.querySelector('.tr-lop').hidden))) await p.click('#trQua');
  await p.evaluate(() => { Truyen.S.da = {}; });
  const them = await tuLabToiHet(t, false); kiem(them === 20, `tiến độ cũ: thưởng ${them}, phải 20`);
  await p.evaluate(() => { document.getElementById('manThe').hidden = true; Truyen.choiLai(); });
  await doi(() => !document.querySelector('.tr-lop').hidden); await p.click('#trQua'); await doi(() => Truyen.buoc() === 'lab');
  kiem(await p.evaluate(() => document.documentElement.dataset.tr) === 'hong', 'bỏ qua cảnh mở đầu thì đồng hồ vẫn phải rỉ');
  const lan2 = await tuLabToiHet(t, false); kiem(lan2 === 0, `chơi lại vẫn cộng ${lan2} bánh răng`);
}
async function D() {
  const t = await moTrang(1280, 800, { 'phb:arc1': '{"b":"lung tung","bc":["x",5],"xong":[9,1,1],"da":3}' }, 'lưu hỏng');
  kiem(await t.buoc() === 'cho' && await t.p.evaluate(() => Truyen.soChuong() === 1 && !Truyen.S.bc.length), 'dữ liệu lưu hỏng không được làm sạch');
}
await Promise.all([A(1280, 800), A(390, 844), B(), D()].map((x) => x.catch((e) => loi.push('DỪNG: ' + e.message.split('\n').slice(0, 3).join(' | ')))));
await b.close();
if (loi.length) { console.log('LỖI:\n' + [...new Set(loi)].join('\n')); process.exit(1); } else console.log('Truyện chương 1, phần 1: người mới (1280 và 390 px), tiến độ cũ, tải lại, chơi lại, lưu hỏng. ĐẠT');
