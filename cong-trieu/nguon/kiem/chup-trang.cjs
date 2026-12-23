// Chụp nhiều góc: node chup-trang.cjs <url> <thư mục ra> '<json [{ten, cam, nhin, cheDo, kieu, t, fov}]>' [w] [h] [tỉ lệ điểm ảnh] [an = ẩn chữ]
const { chromium } = require('playwright');
(async () => {
	const [url, ra, json, w = '1280', h = '720', dsf = '1', an = ''] = process.argv.slice(2);
	const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
	const p = await b.newPage({ viewport: { width: +w, height: +h }, deviceScaleFactor: +dsf });
	const loi = [];
	p.on('console', m => { if (m.type() === 'error' || (m.type() === 'warning' && /THREE|shader|GL_|WebGL/i.test(m.text()))) loi.push(m.type() + ': ' + m.text().slice(0, 1500)); });
	let hong = null; const baoHong = new Promise((_, r) => { hong = r; }); baoHong.catch(() => {});
	p.on('pageerror', e => { loi.push('pageerror: ' + e.message); hong(new Error(e.message)); }); // lỗi cú pháp thì dừng ngay, không chờ
	const t0 = Date.now();
	await p.goto(url + (url.includes('?') ? '&' : '?') + 'chup=1');
	try { await Promise.race([baoHong, p.waitForFunction(() => window.__mau && (window.__mau.san || window.__mau.loi), null, { timeout: 90000, polling: 250 })]); }
	catch (e) { console.log('KHÔNG DỰNG ĐƯỢC:', e.message.split('\n')[0], '|', await p.evaluate(() => (document.getElementById('ttTai') || {}).textContent).catch(() => ''), '\n' + loi.join('\n')); await b.close(); process.exit(1); }
	const loiDung = await p.evaluate(() => window.__mau.loi);
	if (loiDung) { console.log('LỖI DỰNG:', loiDung, loi.join('\n')); await b.close(); process.exit(1); }
	console.log('dựng xong', ((Date.now() - t0) / 1000).toFixed(1), 's');
	await p.addStyleTag({ content: '#man{display:none!important}' + (an ? 'header,.nhom,.vien,#chinh,#nhan,#goc{display:none!important}' : '') });
	for (const v of JSON.parse(json)) {
		const ms = await p.evaluate(o => window.__mau.ve(o), v);
		await p.screenshot({ path: ra + '/' + v.ten + '.jpg', type: 'jpeg', quality: 92, timeout: 300000 });
		console.log('xong', v.ten, ms, 'ms');
	}
	console.log(JSON.stringify(await p.evaluate(() => window.__mau.thongTin())));
	console.log([...new Set(loi)].slice(0, 12).join('\n') || 'không lỗi');
	await b.close();
})();
