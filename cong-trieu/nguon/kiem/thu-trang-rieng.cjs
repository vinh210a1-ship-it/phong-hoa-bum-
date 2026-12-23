// Mở thử trang riêng trước khi cập nhật lên claude.ai: file của trang lấy từ thư mục đã dựng, three.js lấy từ gói npm chính thức thay cho CDN, phông Google bỏ qua.
// Chuẩn bị: node cong-cu/dung-trang-rieng.mjs <thư mục trang>; npm pack three@0.187.0 rồi giải nén.
// Chạy: node kiem/thu-trang-rieng.cjs <thư mục trang> <thư mục package của three> [ảnh ra.jpg]
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const T = path.resolve(process.argv[2] || ''), P = path.resolve(process.argv[3] || ''), RA = process.argv[4];
if (!process.argv[3]) { console.error('Thiếu thư mục trang hoặc thư mục gói three.'); process.exit(1); }
const LOAI = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.jpg': 'image/jpeg' };
(async () => {
	const sv = http.createServer((q, r) => { const f = path.join(T, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html')); if (!f.startsWith(T) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': LOAI[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(5191);
	const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
	const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); const cdn = new Set(), thieu = [], loi = [], ngoai = new Set();
	p.on('pageerror', e => loi.push(e.message)); p.on('console', m => { if (m.type() === 'error') loi.push('console: ' + m.text().slice(0, 200)); });
	p.on('response', r => { if (r.status() >= 400) thieu.push(r.status() + ' ' + r.url()); });
	await p.route(u => !/^http:\/\/127\.0\.0\.1:5191/.test(u.href) && !/^(data|blob):/.test(u.href), async (rt) => {
		const u = rt.request().url(), m = u.match(/^https:\/\/cdn\.jsdelivr\.net\/npm\/three@0\.187\.0\/(.+)$/);
		if (m) { const f = path.join(P, m[1]); cdn.add(m[1]); if (!fs.existsSync(f)) { thieu.push('không có trong gói npm: ' + m[1]); return rt.fulfill({ status: 404 }); } return rt.fulfill({ status: 200, contentType: 'text/javascript', headers: { 'access-control-allow-origin': '*' }, body: fs.readFileSync(f) }); }
		ngoai.add(u.replace(/\?.*/, '')); return rt.abort();
	});
	await p.goto('http://127.0.0.1:5191/?cl=thap&codinh=1&chup=1'); await p.waitForFunction(() => window.__mau && (window.__mau.san || window.__mau.loi), null, { timeout: 90000 });
	console.log('sẵn sàng', await p.evaluate(() => ({ san: !!window.__mau.san, loi: window.__mau.loi || null, tieuDe: document.title })));
	await p.evaluate(() => window.__mau.ve({ goc: 'ferro' })); if (RA) await p.screenshot({ path: RA, type: 'jpeg', quality: 88 });
	console.log('tệp lấy từ CDN', cdn.size, [...cdn].join(' ')); console.log('địa chỉ ngoài khác', [...ngoai].join(' ') || 'không có'); console.log('thiếu', thieu.filter(x => !/favicon/.test(x)).join(' | ') || 'không'); console.log('lỗi', loi.filter(x => !/ERR_FAILED|favicon/.test(x)).join(' | ') || 'không');
	await b.close(); sv.close();
})();
