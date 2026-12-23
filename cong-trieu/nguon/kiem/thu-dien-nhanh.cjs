// Bấm nút đưa thuốc rồi tua đồng hồ của cảnh (không vẽ), ghi lại từng mốc: node kiem/thu-dien-nhanh.cjs <url>
const { chromium } = require('playwright');
(async () => {
	const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 390, height: 700 } }), loi = [];
	p.on('pageerror', e => loi.push(e.message)); p.on('console', m => { if (m.type() === 'error') loi.push(m.text().slice(0, 300)); });
	await p.goto(process.argv[2] + (process.argv[2].includes('?') ? '&' : '?') + 'chup=1'); await p.waitForFunction(() => window.__mau && (window.__mau.san || window.__mau.loi), null, { timeout: 60000 });
	const chay = () => p.evaluate(async () => { const $ = id => document.getElementById(id), c = window.__mau.noiBo, ghi = []; let cu = ''; $('nChinh').click(); for (let t = 0; t < 30; t += 1 / 15) { c.capNhat(1 / 15); for (let i = 0; i < 12; i++) await null; const n = $('loi').textContent + ' | mưa ' + c.mua.S.ten + ' | góc ' + c.goc; if (n !== cu) { ghi.push(t.toFixed(1) + ' s: ' + n); cu = n; } if (t > 1 && !$('nChinh').disabled) { ghi.push(t.toFixed(1) + ' s: xong, nút = ' + $('nChinh').textContent + ', rỉ ' + c.ferro.userData.U.uRi.value.toFixed(2) + ', kính ' + c.ferro.userData.U.uTrong.value.toFixed(2)); break; } } return ghi; });
	console.log((await chay()).join('\n')); console.log('--- xem lại'); console.log((await chay()).join('\n')); console.log(loi.join('\n') || 'không lỗi'); await b.close();
})();
