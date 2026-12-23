// Chụp lại tám ảnh thay thế (anh/) từ chính cảnh 3D: lúc mở đầu, lúc cây mọc xong, lúc đứng trên đỉnh, lúc lấy muối xong (quả cầu nhỏ lại); mỗi lúc một ảnh ngang và một ảnh dọc.
// Chạy: NODE_PATH=$(npm root -g) node mat-trang/nguon/cong-cu/chup-anh.mjs [ngang|doc]     cần Playwright. Máy không có card đồ họa thì mỗi kiểu mất khoảng một phút.
// Ảnh ngang 2,2:1 và ảnh dọc 0,45:1 rộng hơn mọi màn hình thường gặp, nên khi cắt vừa màn hình thì trùng khít góc nhìn mở đầu của cảnh 3D.
import { createRequire } from 'node:module';
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright');
const TRANG = new URL('../../index.html', import.meta.url).href, RA = fileURLToPath(new URL('../../anh/', import.meta.url));
const KHUNG = { ngang: { width: 2376, height: 1080 }, doc: { width: 1080, height: 2400 } };
const trinhDuyet = await chromium.launch({ args: ['--allow-file-access-from-files'] });
for (const kieu of process.argv[2] ? [process.argv[2]] : Object.keys(KHUNG)) {
	const trang = await trinhDuyet.newPage({ viewport: KHUNG[kieu] }); trang.setDefaultTimeout(600000);
	trang.on('pageerror', e => console.error('Lỗi trang:', e.message));
	await trang.goto(TRANG + '?nho=1&cl=cao&chup'); await trang.waitForFunction(() => window.__mau && (window.__mau.san || window.__mau.loi));
	console.log(kieu, 'dựng xong', await trang.evaluate(() => window.__mau.loi || 'không lỗi'));
	for (const ten of ['mo', 'moc', 'dinh', 'lay']) {
		const [giay, chu] = await trang.evaluate(ten => {
			const m = window.__mau, { GIAY, LEO, XEM } = m.noiBo, xem = { mo: { t: 40 }, moc: { t: 60, moc: GIAY.xong + 1.5, cam: XEM[1][0].toArray(), nhin: XEM[1][1].toArray() }, dinh: { t: 80, leo: LEO.dai }, lay: { t: 84, leo: LEO.dai } }[ten];
			m.noiBo.mocCay.datNhat(ten === 'lay' ? 1 : 0); const ms = m.ve(xem); return [Math.round(ms / 1000), m.noiBo.renderer.domElement.toDataURL('image/webp', 0.84)];
		}, ten);
		writeFileSync(RA + kieu + '-' + ten + '.webp', Buffer.from(chu.split(',')[1], 'base64')); console.log(kieu, ten, giay + ' giây', Math.round(chu.length * 0.75 / 1024) + ' KB');
	}
	await trang.close();
}
await trinhDuyet.close();
