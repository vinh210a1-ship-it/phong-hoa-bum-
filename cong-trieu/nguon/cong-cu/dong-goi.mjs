// Gói cảnh thành MỘT file canh.js cho game (không cần máy chủ, không cần thư viện ngoài).
// Chạy: node cong-cu/dong-goi.mjs <thư mục three đã giải nén (bản 0.187.0)> <file ra>     cần rolldown (npm i rolldown)
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
const [three, ra] = process.argv.slice(2).map(p => resolve(p));
const { rolldown } = await import(pathToFileURL(createRequire(resolve(process.cwd(), 'x.js')).resolve('rolldown')).href);
const goi = await rolldown({ input: new URL('../js/vao-game.js', import.meta.url).pathname, resolve: { alias: { 'three/addons': three + '/examples/jsm', three: three + '/build/three.module.js' } } });
await goi.write({ format: 'iife', file: ra, minify: true });
await goi.close();
writeFileSync(ra, '/* Cổng Triều 3D, đóng gói bằng cong-cu/dong-goi.mjs: đừng sửa tay. Trong gói có three.js 0.187.0 (giấy phép MIT). */\n' + readFileSync(ra, 'utf8'));
