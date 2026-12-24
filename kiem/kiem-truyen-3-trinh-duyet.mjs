// Phép kiểm trên trình duyệt: đi hết phần 3 (Cảnh 10–13, PHIM 3, 4, 5 và hình cuối) của chương 1, ở 1280 và 390 px. Mỗi mục chạy riêng chừng một phút.
//   A. từ bản lưu vừa xong phần 2: trang sách kê chân bàn → lau biển tên → đinh quấn magie → cây kim → chế gần đúng → Thuốc Hồi Âm → phim mở
//   C. ba phim liền → Bá tước tới phòng thầy → nước cờ cuối → hình cuối → hết chương
//   B. tải lại trang lúc phim đang chiếu dở thì xem tiếp đúng phim đó; hết chương thì bấm danh thiếp để thăm; chơi lại phần 3
// Chạy: node kiem/kiem-truyen-3-trinh-duyet.mjs [địa chỉ trang, bỏ trống = mở thẳng file] [thư mục ảnh, hoặc -] [chạy riêng: A1280 | A390 | C1280 | C390 | B]
import { loi, kiem, moTrang, ket, sanSang, taiLai, sangPhong, nau, dungMon, lauRi, xemPhim } from './truyen-chung.mjs';

const BC2 = ['the', 'dinh-ri', 'dinh-dau', 'cola-gi', 'muaNguoc', 'doiLiko', 'bayGiay', 'chaiDau', 'aoXam', 'thu'];
const luu = (them = {}) => ({ 'phb:arc1': { v: 2, b: 'xong2', bc: BC2, da: { co: 1 }, goi: {}, xong: [1, 2], phim: [1, 2], lai: false, bao: true, ...them }, 'phb:huong-dan': { v: 1, tat: true, lai: false, da: {}, thay: {} } });
const chuanBi = (p) => p.evaluate(() => { const G = __phb.G; PHAN_UNG.filter((x) => !/^dinh-(magie|dong)/.test(x.id)).slice(0, 12).forEach((x) => G.khamPha.add(x.id)); G.diem = 200; __phb.luu(); BanDo.S.truyen.gt = 1; });

async function ketPhim(t, dau) { // ba phim liền, rồi Cảnh 13
  const { p, chup, docCanh, ten } = t, cau = await xemPhim(t, () => !document.querySelector('.tr-lop').hidden);
  for (const x of [/Áo nó số bảy/, /Tay con biết/, /Con lớn rồi/, /Ta làm chú của con thôi/, /con về kịp/]) kiem(cau.some((c) => x.test(c)), `${ten}: phim thiếu câu ${x} (${cau.length} câu)`);
  const c13 = await docCanh({ 1: dau && '34-chao-thay', 5: dau && '35-cam-on' }); kiem(c13.some((c) => /Khoan cảm ơn/.test(c)) && !c13.some((c) => /Vinh.*Liko/.test(c)), `${ten}: cảnh 13 thiếu câu hoặc thầy gọi tên Liko`);
  await p.waitForSelector('.cv-ngoi:not([hidden])', { timeout: 9000 }); if (dau) await chup('36-nuoc-co-cuoi'); await p.click('.cv-ngoi'); await t.doi(() => !document.querySelector('.cv-lop')); await docCanh();
  await xemPhim(t, () => Truyen.buoc() === 'xong3'); await p.waitForSelector('#hopThe.tr-ket', { timeout: 9000 }).catch(() => loi.push(`${ten}: không thấy bảng hết chương`)); if (dau) await chup('37-het-chuong');
}
async function toiPhim(t, dau) {
  const { p, chup, docCanh, phanUng, doi, ten } = t;
  // Cảnh 10
  await sangPhong(p, 'gs'); await docCanh({ 1: dau && '30-trang-sach' }); await sanSang(t, 'bien'); await dungMon(t, 'bien', '#trHopNhac .tr-hn-than'); await lauRi(t, dau && '31-lau-bien'); await docCanh(); await sanSang(t, 'lab3');
  kiem(await p.evaluate(() => CheTao.coNL('r-giaidieu')), `${ten}: chưa có Giai điệu đóng lọ`);
  // Cảnh 11
  await sangPhong(p, 'lab'); await docCanh(); kiem(/Câu hỏi 4/.test(await p.textContent('.viec small')), `${ten}: thẻ việc ở lab chưa sang câu 4`); await phanUng('dinh-magie'); await docCanh();
  // Cảnh 12
  await doi(() => ['kim', 'che3'].includes(Truyen.buoc())); await sangPhong(p, 'gs'); if (await t.buoc() === 'kim') await docCanh({ 0: dau && '32-be-kim' }); await sanSang(t, 'che3');
  if (dau) { await nau(t, ['r-nuocmatliko', 'x-sao', 'r-giaidieu']); const c = await docCanh(); kiem(c.length >= 2, `${ten}: chế gần đúng mà Bá tước không thử`); kiem(await t.buoc() === 'che3', `${ten}: chế gần đúng mà mất bước`); }
  await nau(t, ['r-kim', 'r-nuocmatliko', 'r-giaidieu']); await docCanh(); await sanSang(t, 'dua'); await dungMon(t, 'dua', '[data-dv="rem"]'); await docCanh();
}
const BC3 = [...BC2, 'trangChay', 'chuL', 'baiHat', 'dinh-magie', 'nguoiVoi'], coMon3 = (p) => p.evaluate(() => { CheTao.moNL('r-kim', 'che'); CheTao.moNL('r-giaidieu', 'che'); });
async function A(w, h) {
  const t = await moTrang(w, h, luu(), 'phần 3'), { p } = t; await chuanBi(p); kiem(await t.buoc() === 'gs3', 'bản lưu xong phần 2 phải vào phần 3');
  await toiPhim(t, true); await p.waitForSelector('.ph-lop', { timeout: 15000 }).catch(() => loi.push('uống thuốc xong mà phim không mở')); kiem(await t.buoc() === 'phim3', 'uống thuốc xong phải tới PHIM 3');
}
async function C(w, h) {
  const t = await moTrang(w, h, luu({ b: 'phim3', bc: BC3 }), 'phần 3, ba phim'), { p, chup } = t; await chuanBi(p); await coMon3(p); await sangPhong(p, 'gs');
  await ketPhim(t, true); await p.click('[data-tr-so]'); await p.waitForTimeout(300); await chup('38-so-cuoi'); kiem(await p.evaluate(() => document.querySelectorAll('[data-tr-phim]').length) === 5, 'hết chương mà chưa xem lại được đủ năm phim'); await p.click('[data-tr-dong]');
  await p.waitForTimeout(300); await chup('39-phong-sau-chuong'); kiem(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `phần 3 (${w}): trang tràn ngang`);
}
async function B() {
  const t = await moTrang(1280, 800, luu({ b: 'phim4', bc: BC3, phim: [1, 2, 3] }), 'phần 3, phim dở'), { p, docCanh } = t; await chuanBi(p); await coMon3(p);
  await sangPhong(p, 'gs'); await p.waitForSelector('.ph-lop', { timeout: 15000 }); await taiLai(t, 'phim4'); await sangPhong(p, 'gs'); const n0 = await p.evaluate(() => NgauBien.soDu());
  const cau = await xemPhim(t, () => !document.querySelector('.tr-lop').hidden); kiem(!cau.some((c) => /Áo nó số bảy/.test(c)) && cau.some((c) => /Tay con biết/.test(c)), 'tải lại lúc xem PHIM 4 mà chiếu nhầm phim'); await docCanh();
  await p.waitForSelector('.cv-ngoi:not([hidden])', { timeout: 9000 }); await p.click('.cv-ngoi'); await t.doi(() => !document.querySelector('.cv-lop')); await docCanh(); await xemPhim(t, () => Truyen.buoc() === 'xong3'); await p.waitForSelector('#hopThe.tr-ket');
  kiem(await p.evaluate(() => NgauBien.soDu()) - n0 === 20, 'phần 3 phải thưởng 20 bánh răng'); await p.click('[data-tr-dong]'); await p.waitForTimeout(500);
  await p.evaluate(() => document.querySelector('#trDanhThiep').dispatchEvent(new MouseEvent('click', { bubbles: true }))); kiem((await docCanh()).length >= 2, 'hết chương mà bấm danh thiếp không sang thăm được'); await p.waitForTimeout(1500);
  await taiLai(t, 'xong3'); const so = await p.evaluate(() => Truyen.soChuong()); await p.evaluate(() => Truyen.choiLai(3)); kiem(await p.evaluate(() => Truyen.S.b === 'xong2' && !Truyen.S.bc.includes('chuL')), 'chơi lại phần 3 chưa về đầu phần'); kiem(await p.evaluate(() => Truyen.soChuong()) === so, 'chơi lại phần 3 mà mất phần đã xong');
}
const CAC = { A1280: () => A(1280, 800), A390: () => A(390, 844), C1280: () => C(1280, 800), C390: () => C(390, 844), B }, chi = process.argv[4];
await Promise.all(Object.keys(CAC).filter((k) => !chi || k === chi).map((k) => CAC[k]().catch((e) => loi.push(`DỪNG ${k}: ` + e.stack.split('\n').slice(0, 6).join(' | ')))));
await ket(`Truyện chương 1, phần 3 (${chi || '1280 và 390 px, tải lại lúc xem phim, thăm lại, chơi lại'})`);
