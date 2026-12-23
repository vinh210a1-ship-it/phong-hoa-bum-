// Chụp ảnh thay thế cho máy yếu từ chính cảnh 3D: ba khung cùng một góc (vắng người, Ferro rỉ, Ferro khỏi).
// Chạy: node cong-cu/chup-anh-thay.cjs <địa chỉ trang xem thử> <thư mục ra> <ngang|doc>      rồi: python goi-anh.py
const { chromium } = require('playwright');
(async () => {
	const [url, ra, kieu] = process.argv.slice(2), [w, h] = kieu === 'doc' ? [1352, 1600] : [2376, 1080];
	const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
	const p = await b.newPage({ viewport: { width: w, height: h } }); p.on('pageerror', e => console.log('lỗi', e.message));
	await p.goto(url + '?cl=cao&chup=1'); await p.waitForFunction(() => window.__mau && (window.__mau.san || window.__mau.loi), null, { timeout: 90000, polling: 250 });
	await p.addStyleTag({ content: '#man,header,.nhom,.vien,#chinh,#nhan,#goc{display:none!important}' });
	for (const [ten, o] of [['trong', {}], ['ri', { net: 'choDoi' }], ['khoi', { ri: 0, trong: 1, net: 'vui', dai: true }]]) { await p.evaluate(v => window.__mau.ve(v), { goc: 'xa', t: 12, anh: ten, ...o }); await p.screenshot({ path: `${ra}/${kieu}-${ten}.png`, timeout: 120000 }); console.log(kieu, ten); }
	await b.close();
})();
