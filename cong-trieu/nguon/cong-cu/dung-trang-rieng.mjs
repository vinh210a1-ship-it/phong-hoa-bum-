// Dựng thư mục cho trang riêng trên claude.ai: chép index.html, js/ và đổi chỗ lấy three.js từ lib/ sang CDN jsdelivr.
// Chạy: node cong-cu/dung-trang-rieng.mjs <thư mục đích>
import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const goc = resolve(dirname(fileURLToPath(import.meta.url)), '..'), dich = process.argv[2] && resolve(process.argv[2]);
if (!dich) { console.error('Thiếu thư mục đích.'); process.exit(1); }
const CDN = 'https://cdn.jsdelivr.net/npm/three@0.187.0/';
const trang = readFileSync(join(goc, 'index.html'), 'utf8'), mau = /(<script type="importmap">\s*)\{[\s\S]*?\}\s*\}(\s*<\/script>)/;
if (!mau.test(trang)) { console.error('Không thấy import map trong index.html.'); process.exit(1); }
const banDo = JSON.stringify({ imports: { three: CDN + 'build/three.module.js', 'three/addons/': CDN + 'examples/jsm/' } });
mkdirSync(dich, { recursive: true });
writeFileSync(join(dich, 'index.html'), trang.replace(mau, (_, a, b) => a + banDo + b).replaceAll('../da-nan.js', './js/da-nan.js').replaceAll('../ferro-nan.js', './js/ferro-nan.js'));
cpSync(join(goc, 'js'), join(dich, 'js'), { recursive: true });
for (const f of ['da-nan.js', 'ferro-nan.js']) if (existsSync(join(goc, '..', f))) cpSync(join(goc, '..', f), join(dich, 'js', f)); // trong repo của game, hai file khối nặn nằm ngoài nguon/
if (existsSync(join(goc, 'tai-nguyen'))) cpSync(join(goc, 'tai-nguyen'), join(dich, 'tai-nguyen'), { recursive: true });
console.log('Đã dựng', dich);
