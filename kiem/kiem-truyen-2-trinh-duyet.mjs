// Phép kiểm trên trình duyệt: đi hết phần 2 (Cảnh 6–9 và PHIM 2) của chương 1, ở 1280 và 390 px. Mỗi mục chạy riêng dưới một phút.
//   A. từ bản lưu vừa xong phần 1: ghế Liko trống → chế Thuốc Mưa Ngược → nhỏ lên cửa sổ → nhìn quanh chân cổng → chuyện con cua → tờ giấy trắng → pha mực nước chanh
//   C. đem tờ giấy qua cửa sổ → PHIM 2 → +20 bánh răng, bảng hết phần
//   B. đã có hai món thuốc từ trước nên bỏ qua bước chế, tải lại trang giữa chừng
//   D. chơi lại phần 2: phải chế lại, xong không cộng thưởng lần hai
// Chạy: node kiem/kiem-truyen-2-trinh-duyet.mjs [địa chỉ trang, bỏ trống = mở thẳng file] [thư mục ảnh, hoặc -] [chạy riêng: A1280 | A390 | C1280 | C390 | B | D]
import { loi, kiem, moTrang, ket, sanSang, taiLai, sangPhong, ghep, dungMon, xemPhim } from './truyen-chung.mjs';

const BC1 = ['the', 'dinh-ri', 'dinh-dau', 'cola-gi', 'muaNguoc', 'doiLiko'];
const luu = (them = {}) => ({ 'phb:arc1': { v: 2, b: 'xong', bc: BC1, da: { co: 1 }, goi: {}, xong: [1], phim: [1], lai: false, bao: true, ...them }, 'phb:huong-dan': { v: 1, tat: true, lai: false, da: {}, thay: {} } });
const chuanBi = (p) => p.evaluate(() => { const G = __phb.G; PHAN_UNG.filter((x) => !/^dinh-(magie|dong)/.test(x.id)).slice(0, 12).forEach((x) => G.khamPha.add(x.id)); G.diem = 200; __phb.luu(); BanDo.S.truyen.gt = 1; });

async function toiMuc(t, dau, coSan) { // Cảnh 6 tới lúc hiểu ra tờ giấy
  const { p, chup, docCanh, ten } = t;
  await sangPhong(p, 'gs'); const c6 = await docCanh({ 1: dau && '20-ghe-trong', chon: dau && '20-chon-cau' }); kiem(c6.length >= 5 && !c6.some((c) => /Vinh.*Liko/.test(c)), `${ten}: cảnh 6 thiếu câu hoặc thầy gọi tên Liko`);
  kiem(await p.isHidden('#likoKhung') || await p.evaluate(() => getComputedStyle(document.querySelector('#likoKhung')).visibility === 'hidden' || +getComputedStyle(document.querySelector('#likoKhung')).opacity < 0.1), `${ten}: Liko đi rồi mà còn ngồi trong phòng`);
  if (!coSan) { await sanSang(t, 'cheMua'); await sangPhong(p, 'xuong'); await ghep(t, 'n-nuoc', 'x-sao'); await docCanh(); }
  await sanSang(t, 'cuaSo'); await dungMon(t, 'cuaSo', '[data-dv="rem"]', dau && '21-cua-so');
  // Cảnh 7: nhìn quanh, bấm từng món
  if (dau) { await p.waitForSelector('.ph-mon', { timeout: 15000 }).catch(() => loi.push(`${ten}: không thấy món nào để nhìn ở chân cổng`)); await p.waitForTimeout(400); await chup('22-chan-cong'); }
  const c7 = await xemPhim(t, () => !document.querySelector('.tr-lop').hidden); kiem(c7.length >= 5, `${ten}: chân cổng chỉ có ${c7.length} câu`);
  // Cảnh 8, 9 nối liền nhau
  const c8 = await docCanh({ 0: dau && '23-cong-trieu', 9: dau && '24-giot-am', 18: dau && '24-dem-vinh' });
  for (const x of [/Tảng Đá Bên Trái/, /Ngươi sẽ tiếc/, /Ngươi nhìn giùm ta/, /thơm mùi chanh/]) kiem(c8.some((c) => x.test(c)), `${ten}: cảnh 8, 9 thiếu câu ${x} (${c8.length} câu)`); await p.waitForTimeout(300);
  if (coSan) await docCanh(); else { await sanSang(t, 'muc'); await sangPhong(p, 'xuong'); await ghep(t, 'n-chanh', 'n-nuoc'); await docCanh(); }
  await sanSang(t, 'dua2');
}
async function phim2(t, dau) {
  const { p, chup, ten } = t; await dungMon(t, 'dua2', '[data-dv="rem"]', dau && '25-to-giay'); const cau = await xemPhim(t, () => Truyen.buoc() === 'gs3' || Truyen.S.b === 'xong2');
  kiem(cau.some((c) => /Ngươi đọc cho ta/.test(c)) && cau.some((c) => /Nó dặn ta từ đầu/.test(c)), `${ten}: PHIM 2 thiếu câu (${cau.length})`);
  await p.waitForSelector('#hopThe.tr-ket', { timeout: 9000 }).catch(() => loi.push(`${ten}: không thấy bảng hết phần 2`)); if (dau) await chup('26-het-phan-2'); kiem(!(await p.$('.ph-lop')), `${ten}: phim chưa đóng`);
}
async function A(w, h) {
  const t = await moTrang(w, h, luu(), 'phần 2'), { p } = t; await chuanBi(p); kiem(await t.buoc() === 'gs2', 'bản lưu xong phần 1 phải vào phần 2'); await toiMuc(t, true, false);
  kiem(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `phần 2 (${w}): trang tràn ngang`);
}
const DA_MUC = { b: 'muc', bc: [...BC1, 'bayGiay', 'chaiDau', 'aoXam'], da: { co: 1, vinh: 2, muaNguoc: 1, mucTangHinh: 1 } };
async function C(w, h) {
  const t = await moTrang(w, h, luu(DA_MUC), 'phần 2, đọc thư'), { p } = t; await chuanBi(p); kiem(await t.buoc() === 'dua2', 'có mực rồi thì phải tới bước đem tờ giấy qua cửa sổ'); const nl0 = await p.evaluate(() => NgauBien.soDu());
  await phim2(t, true); const them = await p.evaluate(() => NgauBien.soDu()) - nl0; kiem(them >= 20, `phần 2 thưởng ${them} bánh răng, phải từ 20`); await p.click('[data-tr-dong]'); await taiLai(t, 'gs3');
}
async function B() {
  const t = await moTrang(1280, 800, luu(), 'phần 2, đồ có sẵn'), { p } = t; await chuanBi(p); await p.evaluate(() => { CheTao.D.che.add('mucTangHinh'); CheTao.D.che.add('muaNguoc'); CheTao.su('x'); });
  await toiMuc(t, false, true); await taiLai(t, 'dua2');
}
async function D() {
  const t = await moTrang(1280, 800, luu({ ...DA_MUC, b: 'xong2', bc: [...DA_MUC.bc, 'thu'], xong: [1, 2], phim: [1, 2] }), 'phần 2, chơi lại'), { p } = t; await chuanBi(p);
  await p.evaluate(() => { CheTao.D.che.add('muaNguoc'); Truyen.choiLai(2); }); kiem(await p.evaluate((n) => Truyen.S.bc.length === n && Truyen.S.b === 'xong', BC1.length), 'chơi lại phần 2 phải bỏ manh mối phần 2');
  await t.docCanh(); await sanSang(t, 'cheMua'); // đang chơi lại thì phải chế lại
  await p.evaluate((o) => { Object.assign(Truyen.S, o); Truyen.capNhat(); }, { b: 'muc', da: DA_MUC.da }); await sanSang(t, 'dua2'); const so = await p.evaluate(() => [Truyen.soChuong(), NgauBien.soDu()].join()); await phim2(t, false); kiem(await p.evaluate(() => [Truyen.soChuong(), NgauBien.soDu()].join()) === so, 'chơi lại phần 2 mà cộng thêm thưởng');
}
const CAC = { A1280: () => A(1280, 800), A390: () => A(390, 844), C1280: () => C(1280, 800), C390: () => C(390, 844), B, D }, chi = process.argv[4];
await Promise.all(Object.keys(CAC).filter((k) => !chi || k === chi).map((k) => CAC[k]().catch((e) => loi.push(`DỪNG ${k}: ` + e.stack.split('\n').slice(0, 6).join(' | ')))));
await ket(`Truyện chương 1, phần 2 (${chi || '1280 và 390 px, đồ có sẵn, tải lại, chơi lại'})`);
