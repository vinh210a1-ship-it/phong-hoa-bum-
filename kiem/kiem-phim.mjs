// Kiểm dữ liệu năm phim của chương 1, không cần trình duyệt: đủ tranh và đúng cỡ, đủ nhạc, gọi đúng tên tiếng động, thầy không gọi tên Liko, câu không quá dài.
// Chạy: node kiem/kiem-phim.mjs
import fs from 'fs'; import path from 'path'; import url from 'url'; import vm from 'vm';
const goc = path.join(path.dirname(url.fileURLToPath(import.meta.url)), '..'), doc = (f) => fs.readFileSync(path.join(goc, f), 'utf8'), loi = [];

// cỡ của một ảnh webp, đọc thẳng từ đầu file
function coAnh(ten) {
  const f = path.join(goc, 'phim', ten + '.webp'); if (!fs.existsSync(f)) return null; const b = fs.readFileSync(f).subarray(0, 30), k = b.toString('latin1', 12, 16);
  if (k === 'VP8X') return [b.readUIntLE(24, 3) + 1, b.readUIntLE(27, 3) + 1];
  if (k === 'VP8L') { const v = b.readUInt32LE(21); return [(v & 0x3fff) + 1, ((v >> 14) & 0x3fff) + 1]; }
  return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
}
const daXem = new Set();
function anh(ten, o, co = [1600, 900]) { // co = null: cỡ nào cũng được
  if (!ten || daXem.has(ten)) return; daXem.add(ten); const c = coAnh(ten);
  if (!c) loi.push(`${o}: thiếu tranh phim/${ten}.webp`); else if (co && c.join() !== co.join()) loi.push(`${o}: phim/${ten}.webp cỡ ${c.join(' × ')}, phải là ${co.join(' × ')}`);
}

const s = {}; s.window = s; s.Truyen = { NHAC: [[], []] }; vm.createContext(s); vm.runInContext(doc('js/phim-du-lieu.js'), s);
const tieng = doc('js/phim-tieng.js'), ten = (a, b) => [...tieng.slice(tieng.indexOf(a), tieng.indexOf(b, tieng.indexOf(a))).matchAll(/^ {4}(\w+)(?::|\()/gm)].map((m) => m[1]);
const TIENG = new Set([...ten('const TIENG = {', '\n  };'), ...ten('const TONG = {', '\n  };')]), VIEC = new Set([...doc('js/phim.js').matchAll(/^ {4}(\w+)\(st, k/gm)].map((m) => m[1]));
if (TIENG.size < 10) loi.push('không đọc được danh sách tiếng động trong js/phim-tieng.js'); if (VIEC.size < 8) loi.push('không đọc được danh sách việc trong js/phim.js');

let soCau = 0;
for (const [ma, F] of Object.entries(s.PHIM_CANH)) F.canh.forEach((c, i) => {
  const o = `Phim ${ma}, cảnh ${i + 1} (${c.anh})`; anh(c.anh, o); if (c.nv) anh(c.anh + '-nv', o); for (const l of c.lop || []) anh(l.anh, o, null); for (const a of c.can || []) anh(a, o, null); anh(c.ri, o);
  for (const [v, tang] of [['mat', 2], ['mieng', 1], ['noi', 1], ['ria', 1]]) if (c[v]) anh(`${c.anh}-${v}`, o, [c[v][2], c[v][3] * tang]); // miếng vá trên mặt: mí mắt có hai ô chồng dọc
  if (c.lam && !s.PHIM_TAY[c.lam]) loi.push(`${o}: không có đoạn tự tay làm tên ${c.lam}`); if (!c.lam && !(c.giay > 0)) loi.push(`${o}: chưa ghi dài mấy giây`);
  for (const m of c.moc || []) {
    if (!VIEC.has(m[1])) loi.push(`${o}: không có việc tên ${m[1]}`); if (m[1] === 'tieng' && !TIENG.has(m[2])) loi.push(`${o}: không có tiếng ${m[2]}`);
    if (m[1] === 'nhac' && !fs.existsSync(path.join(goc, 'phim/nhac', m[2] + '.mp3'))) loi.push(`${o}: thiếu bài nhạc ${m[2]}`); if (!c.lam && m[0] > c.giay + 0.01) loi.push(`${o}: mốc ở giây ${m[0]} nằm ngoài cảnh (${c.giay} giây)`);
  }
  for (const l of c.loi || []) { soCau++; if (l.ai === 'gs' && /Liko/.test(l.chu)) loi.push(`${o}: thầy gọi tên Liko`); if (l.chu.length > 64) loi.push(`${o}: câu dài ${l.chu.length} chữ, khó đọc trên điện thoại`); }
});
// tranh nhìn quanh chân cổng ở Cảnh 7
const c7 = /chanCong: \{[\s\S]*?anh: '([^']+)'/.exec(doc('js/du-lieu-9.js')); if (!c7) loi.push('Cảnh 7: chanCong chưa có tranh'); else anh(c7[1], 'Cảnh 7');

if (loi.length) { console.log('LỖI:\n' + loi.join('\n')); process.exit(1); }
console.log(`Phim chương 1: ${Object.keys(s.PHIM_CANH).length} phim, ${Object.values(s.PHIM_CANH).reduce((n, F) => n + F.canh.length, 0)} cảnh, ${soCau} câu, ${daXem.size} tranh. ĐẠT`);
