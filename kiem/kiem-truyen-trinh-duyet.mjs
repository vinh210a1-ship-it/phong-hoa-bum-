// Phép kiểm trên trình duyệt: đi hết phần 1 (Cảnh 1–5 và PHIM 1) của chương 1, ở 1280 và 390 px. Mỗi mục chạy riêng chừng một phút.
//   A. người mới: 5 phản ứng → thầy gọi → hai cái đinh → Dầu Phủ Sương → lau đồng hồ
//   D. một buổi chiều không có gì → ván cờ → nửa đêm mưa tới
//   E. bột gỉ + nước ngọt → Mưa rỉ ba phòng → PHIM 1 → +20 bánh răng, bảng hết phần, xem lại phim
//   B. tiến độ cũ (đã có phb:* từ trước): vào phòng thầy là truyện bắt đầu; gợi ý trừ đúng điểm; tải lại ở từng mốc không mất bước
//   C. bản lưu của truyện cũ (v: 1) chuyển sang truyện mới, dữ liệu hỏng, chơi lại không cộng thưởng lần hai
// Chạy: node kiem/kiem-truyen-trinh-duyet.mjs [địa chỉ trang, bỏ trống = mở thẳng file] [thư mục ảnh, hoặc -] [chạy riêng: A1280 | A390 | D1280 | D390 | E1280 | E390 | B | C]
import { loi, kiem, moTrang, ket, giua, sanSang, taiLai, sangPhong, ghep, dungMon, lauRi, vanCo, xemPhim } from './truyen-chung.mjs';

// một phòng trong cơn Mưa rỉ; sai = thử nhầm trước cho đủ các câu nhắc
async function motPhong(t, k, sai) {
  const { p, chup, doi, ten, w } = t;
  await doi((k) => document.querySelector('.mr-ten') && document.querySelector('.mr-ten').textContent.endsWith(`${k + 1}/3`), k); await p.waitForTimeout(700);
  const tt = () => p.evaluate(() => [...document.querySelectorAll('[data-mr]')].map((n) => n.dataset.tt)), chon = (d) => p.click(`[data-do="${d}"]`);
  if (sai) {
    let v = await tt(); const ri = v.indexOf('ri'), kh = v.indexOf('khong'), so = v.filter((x) => x === 'ri').length;
    await chon('dau'); await p.focus(`[data-mr="${ri}"]`); await p.keyboard.press('Enter'); await p.waitForTimeout(80);
    kiem(/Dầu chỉ chặn rỉ mới/.test(await p.textContent('.mr-loi p')), `${ten}: phủ dầu lên rỉ mà không nhắc`);
    v = await tt(); kiem(v[ri] === 'ri', `${ten}: dầu tẩy được rỉ là sai`); kiem(v.filter((x) => x === 'ri').length === so + 1, `${ten}: phòng ${k + 1} thử nhầm mà mưa không lan đúng một món`);
    await p.focus(`[data-mr="${kh}"]`); await p.keyboard.press('Enter'); await p.waitForTimeout(80); kiem((await tt())[kh] === 'khong', `${ten}: món không phải sắt bị đổi`); if (!k) await chup('09-mua-ri');
  }
  for (let v = 0; v < 12; v++) {
    const ds = await tt(), i = ds.findIndex((x) => x === 'ri' || x === 'sach'); if (i < 0) break; await chon(ds[i] === 'ri' ? 'bong' : 'dau');
    if (v % 2 && w > 500) { await p.focus(`[data-mr="${i}"]`); await p.keyboard.press('Enter'); } else await p.click(`[data-mr="${i}"]`, { force: true });
    await p.waitForTimeout(ds[i] === 'ri' ? 1050 : 150);
  }
  kiem(!(await tt()).some((x) => x === 'ri' || x === 'sach'), `${ten}: phòng ${k + 1} còn món chưa cứu`);
}

async function canh2toi3(t, dau) {
  const { p, buoc, doi, docCanh, phanUng, ten } = t;
  // Cảnh 2
  await sangPhong(p, 'lab'); await docCanh(); kiem(await buoc() === 'lab', `${ten}: phải ở bước lab`); kiem(/Câu hỏi 1/.test(await p.textContent('.viec small')), `${ten}: thẻ việc ở lab không đổi theo truyện`);
  await phanUng('dinh-ri'); await doi(() => Truyen.S.bc.includes('dinh-ri')); await phanUng('dinh-dau'); await docCanh(); await sanSang(t, 'xuong');
  // Cảnh 3
  await sangPhong(p, 'xuong'); await p.waitForTimeout(500); kiem(await p.isVisible('.tr-ghim'), `${ten}: không thấy mẩu giấy nhắc việc ở Xưởng`);
  await ghep(t, 'n-dau', 'x-khoi'); await docCanh(); await sanSang(t, 'dung'); if (!dau) await taiLai(t, 'dung');
  await dungMon(t, 'dung', '[data-dv="dongho"] circle', dau && '02-gie'); await docCanh(); await lauRi(t, dau && '03-lau-dong-ho'); await docCanh(); // câu thầy nói khi đồng hồ sạch
}
async function canh4(t, dau) {
  const { p, chup, buoc, doi, docCanh, ten } = t;
  await docCanh(); await p.waitForTimeout(500); kiem(await buoc() === 'chieu' && await p.evaluate(() => document.documentElement.dataset.trTroi) === 'chieu', `${ten}: chưa sang buổi chiều`); if (dau) await chup('04-buoi-chieu');
  for (const n of ['#trHopNhac', '[data-dv="rem"]', '#likoKhung']) { await p.evaluate((n) => document.querySelector(n).dispatchEvent(new MouseEvent('click', { bubbles: true })), n); await docCanh(); }
  await doi(() => Truyen.S.da.moiCo && document.querySelector('.tr-lop').hidden); if (await p.evaluate(() => !document.querySelector('.tr-lop').hidden)) await docCanh();
  await p.waitForTimeout(400); await p.evaluate(() => document.querySelector('#banCoLk').dispatchEvent(new MouseEvent('click', { bubbles: true }))); await vanCo(t, dau && '05-van-co');
  await docCanh(); await docCanh(); await sanSang(t, 'lab2'); if (dau) await chup('06-mua-nguoc-ngoai-cua-so'); // trời tối, rồi nửa đêm mưa tới
  kiem(await p.evaluate(() => document.documentElement.dataset.trCo) === 'do', `${ten}: ván cờ dở không còn trên bàn`);
}
async function canh5toiHet(t, dau) {
  const { p, chup, buoc, doi, docCanh, phanUng, ten } = t;
  await sangPhong(p, 'lab'); await docCanh(); kiem(await p.evaluate(() => !!Truyen.moChat('fe2o3')), `${ten}: bột gỉ chưa mở`);
  kiem(/Giấm/.test(await p.evaluate(() => Truyen.thuSai(['fe2o3', 'giam']) || '')), `${ten}: thử giấm không có câu nhắc`); kiem(await p.evaluate(() => Truyen.thuSai(['giam', 'soda'])) === null, `${ten}: câu nhắc hiện nhầm chỗ`);
  await phanUng('cola-gi'); await docCanh();
  for (let k = 0; k < 3; k++) {
    if (dau && k === 1) { // để sau rồi vào lại: phòng đã cứu vẫn tính
      await doi(() => document.querySelector('.mr-ten') && document.querySelector('.mr-ten').textContent.endsWith('2/3')); await p.click('.mr-sau'); await p.waitForTimeout(300); kiem(await buoc() === 'mua', `${ten}: để sau mà mất bước`); await sangPhong(p, 'gs');
    }
    await motPhong(t, k, dau);
  }
  const nl0 = await p.evaluate(() => NgauBien.soDu()), cau = await xemPhim(t, () => Truyen.buoc() === 'gs2');
  kiem(cau.some((c) => /Ướt hết sách/.test(c)) && cau.some((c) => /Nhóc chọn thì tôi nghe/.test(c)), `${ten}: PHIM 1 thiếu câu (${cau.length} câu)`); kiem(!cau.some((c) => /Vinh.*Liko/.test(c)), `${ten}: thầy gọi tên Liko trong phim`);
  await p.waitForSelector('#hopThe.tr-ket', { timeout: 9000 }).catch(() => loi.push(`${ten}: không thấy bảng hết phần 1`)); if (dau) await chup('07-het-phan-1');
  kiem(await p.evaluate(() => document.documentElement.dataset.trLiko) === 'vang', `${ten}: Liko đi rồi mà còn ngồi trong phòng`);
  return (await p.evaluate(() => NgauBien.soDu())) - nl0;
}

async function A(w, h) {
  const t = await moTrang(w, h, { 'phb:huong-dan': { v: 1, tat: true, lai: false, da: {}, thay: {} } }, 'người mới'), { p, chup, doi, buoc, docCanh, phanUng } = t;
  await sangPhong(p, 'gs'); await p.waitForTimeout(500); kiem(await buoc() === 'cho', 'người mới: truyện chạy quá sớm'); await p.waitForTimeout(3500); await sangPhong(p, 'lab');
  for (const id of ['nui-lua', 'bapcai-giam', 'bapcai-soda', 'ran-den', 'tim-gali']) await phanUng(id);
  await doi(() => Truyen.S.bao); kiem(await buoc() === 'gs', 'người mới: đủ 5 phản ứng mà thầy chưa gọi'); await sangPhong(p, 'gs'); await docCanh({ 3: '01-danh-thiep' });
  kiem(await p.evaluate(() => getComputedStyle(document.querySelector('.kim-dai')).animationPlayState) === 'paused', 'người mới: kim đồng hồ chưa đứng');
  await canh2toi3(t, true); kiem(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `người mới (${w}): trang bị tràn ngang`);
}
const TAT = { 'phb:huong-dan': { v: 1, tat: true, lai: false, da: {}, thay: {} } }, dangO = (b, bc, da) => ({ ...TAT, 'phb:arc1': { v: 2, b, bc: ['the', 'dinh-ri', 'dinh-dau', ...bc], da, goi: {}, xong: [], phim: [], lai: false, bao: true } });
async function D(w, h) {
  const t = await moTrang(w, h, dangO('chieu', [], {}), 'buổi chiều'); await t.p.evaluate(() => { BanDo.S.truyen.gt = 1; }); await sangPhong(t.p, 'gs'); // không nạp sẵn phản ứng: bản đồ mà có câu "tại sao?" đang đợi thì bấm Liko sẽ hỏi câu đó trước
  await canh4(t, true);
}
async function E(w, h) {
  const t = await moTrang(w, h, dangO('lab2', [], { co: 1 }), 'mưa rỉ'), { p, chup } = t; await damDo(p);
  const them = await canh5toiHet(t, true); kiem(them >= 20, `phần 1: thưởng ${them} bánh răng, phải từ 20`);
  await p.click('[data-tr-so]'); await p.waitForTimeout(400); await chup('08-so-cau-hoi'); kiem(await p.isVisible('[data-tr-phim="1"]'), 'xem xong PHIM 1 mà không xem lại được'); await p.click('[data-tr-dong]');
  kiem(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `phần 1 (${w}): trang bị tràn ngang`);
}
const damDo = (p) => p.evaluate(() => { const G = __phb.G; PHAN_UNG.filter((x) => !/^dinh-|cola-gi/.test(x.id)).slice(0, 30).forEach((x) => G.khamPha.add(x.id)); G.diem = 200; __phb.luu(); BanDo.S.truyen.gt = 1; });
async function B() {
  const t = await moTrang(1280, 800, { 'phb:cong-thuc': ['tangHinh'] }, 'tiến độ cũ'), { p, buoc, docCanh } = t; await damDo(p);
  await sangPhong(p, 'gs'); await docCanh(); kiem(await buoc() === 'lab', 'tiến độ cũ: vào phòng thầy mà truyện không chạy');
  await p.evaluate(() => Truyen.moSo()); const d0 = await p.evaluate(() => __phb.G.diem); await p.click('[data-tr-goi]'); kiem(await p.evaluate(() => __phb.G.diem) === d0 - 10, 'gợi ý nấc 1 phải trừ 10 Điểm lab'); await p.click('[data-tr-dong]');
  await taiLai(t, 'lab'); kiem(await p.evaluate(() => __phb.G.khamPha.size) === 30, 'mất phản ứng cũ'); await sangPhong(p, 'xuong'); await p.waitForTimeout(300);
  await canh2toi3(t, false); await taiLai(t, 'chieu');
}
async function C() {
  const X = { 'lung tung': 'cho', cho: 'cho', bien: 'phim1', muc: 'phim1', xong2: 'phim1', xong3: 'xong3' };
  await Promise.all(Object.entries(X).map(async ([b, moi]) => { const t = await moTrang(900, 700, { 'phb:arc1': { v: 1, b, bc: ['the', 5, 'x'], xong: [9, 1, 1], da: 3 } }, `bản lưu cũ ${b}`), S = await t.p.evaluate(() => Truyen.S); kiem(S.b === moi && S.xong.join() === '1' && S.v === 2, `bản lưu cũ ở bước ${b} phải thành ${moi}, đang là ${S.b}`); await t.p.close(); }));
  const t = await moTrang(1280, 800, { 'phb:arc1': { v: 2, b: 'cua', bc: ['the', 'dinh-ri', 'dinh-dau', 'cola-gi'], xong: [1], phim: [1], da: { co: 1 } } }, 'chơi lại phần 1'), { p, docCanh } = t; await damDo(p); await p.evaluate(() => Truyen.choiLai(1));
  await docCanh(); await sanSang(t, 'lab'); await sangPhong(p, 'xuong'); const lan2 = await phim1Lai(t); kiem(lan2 === 0, `chơi lại vẫn cộng ${lan2} bánh răng`);
}
// chơi lại: đi tắt tới PHIM 1 rồi xem có về đúng chỗ cũ không
async function phim1Lai(t) { const { p } = t, n = await p.evaluate(() => NgauBien.soDu()); await p.evaluate(() => { Truyen.S.b = 'phim1'; Phong.diToi('gs'); }); await xemPhim(t, () => ['cheMua', 'cuaSo'].includes(Truyen.buoc())); return (await p.evaluate(() => NgauBien.soDu())) - n; }

const CAC = { A1280: () => A(1280, 800), A390: () => A(390, 844), D1280: () => D(1280, 800), D390: () => D(390, 844), E1280: () => E(1280, 800), E390: () => E(390, 844), B, C }, chi = process.argv[4];
await Promise.all(Object.keys(CAC).filter((k) => !chi || k === chi).map((k) => CAC[k]().catch((e) => loi.push(`DỪNG ${k}: ` + e.stack.split('\n').slice(0, 6).join(' | ')))));
await ket(`Truyện chương 1, phần 1 (${chi || '1280 và 390 px, tiến độ cũ, bản lưu cũ, chơi lại'})`);
