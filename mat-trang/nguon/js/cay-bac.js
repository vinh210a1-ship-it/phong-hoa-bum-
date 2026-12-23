// Cây bạc: bạc kết tinh hình cành cây (cây Diana của các nhà giả kim) mọc trên lõi dây đồng.
// Mỗi cây có hai bản: bản gần dựng từng tinh thể có mặt vát thật; bản xa mỗi cành chỉ là một tấm mỏng in hình cành đó.
// Hai bản dùng chung vị trí cành nên đổi bản không lệch dáng.
import * as THREE from 'three';
import { CHUNG, taoNgauNhien, GLSL_GAN_MAT } from './chung.js';
import { VAN, GLSL_DOC_KHOI } from './van-san.js';
import { TRANG } from './dat-trang.js';

const V = THREE.Vector3;
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const C60 = 0.5, S60 = Math.sqrt(3) / 2;

// Gom tam giác. aTinh: (độ đồng 0..1, gần ngọn 0..1, về phía mép, về phía sống); hai số sau chỉ có ở mặt tinh thể, để vẽ gân khi nhìn gần. Khi có moc: ghi thêm lúc nảy ra (0..1) và điểm nảy, để cây tự mọc lên.
export class Gom {
	constructor(moc = false) { this.p = []; this.n = []; this.a = []; this.moc = moc; this.g = []; this.b = 0; this.goc = new V(); }
	chot(goc, b) { if (this.moc) { this.goc = goc.clone(); this.b = b; } }
	tg(a, b, c, ma, mb, mc, dong, mep = -1, song = -1) { // mep, song: đỉnh thứ mấy nằm ở mép ngoài, ở sống lá
		const ux = b.x - a.x, uy = b.y - a.y, uz = b.z - a.z, vx = c.x - a.x, vy = c.y - a.y, vz = c.z - a.z;
		let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
		const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l;
		this.p.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z);
		this.n.push(nx, ny, nz, nx, ny, nz, nx, ny, nz);
		this.a.push(dong, ma, +(mep === 0), +(song === 0), dong, mb, +(mep === 1), +(song === 1), dong, mc, +(mep === 2), +(song === 2));
		if (this.moc) for (let i = 0; i < 3; i++) this.g.push(this.goc.x, this.goc.y, this.goc.z, this.b);
	}
	// ống tròn mượt đi qua các điểm; bk = hàm bán kính theo t; b(t) = lúc mọc tới đó
	ong(diem, bk, canh, dong, m = () => 0.1, luc = null) {
		const n = diem.length, vg = [], u = new V(), w = new V(), h = new V(), truoc = new V(1, 0, 0);
		for (let i = 0; i < n; i++) {
			h.copy(diem[Math.min(n - 1, i + 1)]).sub(diem[Math.max(0, i - 1)]).normalize();
			u.copy(truoc).addScaledVector(h, -truoc.dot(h)).normalize(); w.crossVectors(h, u); truoc.copy(u);
			const r = bk(i / (n - 1)), v = [];
			for (let k = 0; k <= canh; k++) { const a = k / canh * Math.PI * 2, d = u.clone().multiplyScalar(Math.cos(a)).addScaledVector(w, Math.sin(a)); v.push([diem[i].clone().addScaledVector(d, r), d]); }
			vg.push(v);
		}
		for (let i = 0; i < n - 1; i++) for (let k = 0; k < canh; k++) {
			const A = vg[i][k], B = vg[i][k + 1], C = vg[i + 1][k], D = vg[i + 1][k + 1], m0 = m(i / (n - 1)), m1 = m((i + 1) / (n - 1)), d0 = typeof dong === 'function' ? dong(i / (n - 1)) : dong, d1 = typeof dong === 'function' ? dong((i + 1) / (n - 1)) : dong;
			for (const [X, mm, dd, l] of [[A, m0, d0, i], [B, m0, d0, i], [C, m1, d1, i + 1], [C, m1, d1, i + 1], [B, m0, d0, i], [D, m1, d1, i + 1]]) {
				this.p.push(X[0].x, X[0].y, X[0].z); this.n.push(X[1].x, X[1].y, X[1].z); this.a.push(dd, mm, 0, 0);
				if (this.moc) { const q = diem[l]; this.g.push(q.x, q.y, q.z, luc ? luc(l / (n - 1)) : this.b); } // mỗi vòng phồng ra từ tim ống của chính nó
			}
		}
	}
	hinh() {
		const g = new THREE.BufferGeometry();
		g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
		g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
		g.setAttribute('aTinh', new THREE.Float32BufferAttribute(this.a, 4));
		if (this.moc) g.setAttribute('aMoc', new THREE.Float32BufferAttribute(this.g, 4));
		return g;
	}
}

const t1 = new V(), t2 = new V();
// Một tinh thể: gốc, hướng, pháp tuyến mặt lá, dài, rộng, dày. re = true: chỉ hai mặt trên.
export function kim(g, goc, huong, phang, dai, rong, day, re, dong = 0, m0 = 0.35, m1 = 1) {
	const ben = t1.crossVectors(huong, phang).normalize();
	const giua = t2.copy(goc).addScaledVector(huong, dai * 0.3);
	const L = giua.clone().addScaledVector(ben, rong / 2), R = giua.clone().addScaledVector(ben, -rong / 2);
	const U = giua.clone().addScaledVector(phang, day / 2), T = goc.clone().addScaledVector(huong, dai);
	const mg = m0 + (m1 - m0) * 0.35;
	g.tg(goc, L, U, m0, mg, mg, dong, 1, 2); g.tg(goc, U, R, m0, mg, mg, dong, 2, 1);
	g.tg(T, U, L, m1, mg, mg, dong, 2, 1); g.tg(T, R, U, m1, mg, mg, dong, 1, 2);
	if (re) return;
	const D = giua.clone().addScaledVector(phang, -day / 2);
	g.tg(goc, R, D, m0, mg, mg, dong, 1, 2); g.tg(goc, D, L, m0, mg, mg, dong, 2, 1);
	g.tg(T, D, R, m1, mg, mg, dong, 2, 1); g.tg(T, L, D, m1, mg, mg, dong, 1, 2);
}
// Đoạn thân lăng trụ (canh mặt), từ a tới b.
export function thanh(g, a, b, r0, r1, canh, dong, m0 = 0, m1 = 0.2) {
	const h = b.clone().sub(a).normalize();
	const u = Math.abs(h.y) < 0.95 ? new V(0, 1, 0).cross(h).normalize() : new V(1, 0, 0).cross(h).normalize(), w = h.clone().cross(u);
	const A = [], B = [];
	for (let i = 0; i < canh; i++) {
		const t = i / canh * Math.PI * 2, c = Math.cos(t), s = Math.sin(t);
		A.push(a.clone().addScaledVector(u, c * r0).addScaledVector(w, s * r0));
		B.push(b.clone().addScaledVector(u, c * r1).addScaledVector(w, s * r1));
	}
	for (let i = 0; i < canh; i++) { const j = (i + 1) % canh; g.tg(A[i], A[j], B[i], m0, m0, m1, dong); g.tg(B[i], A[j], B[j], m1, m0, m1, dong); }
}

// Một lá dương xỉ bạc: sống cong, hai hàng nhánh xòe 60 độ, nhánh lại có nhánh con.
// o.b0, o.v: lúc bắt đầu mọc và tốc độ mọc (mét trên một đơn vị thời gian), chỉ dùng cho cây tự mọc.
export function canhLa(g, nn, goc, huong, ngang, dai, bac, o) {
	const doan = Math.max(3, Math.round(dai / o.buoc));
	let p = goc.clone();
	const h = huong.clone(), ng = ngang.clone(), luc = t => o.b0 === undefined ? 0 : o.b0 + t * dai / o.v;
	for (let i = 1; i <= doan; i++) {
		const t = i / doan, t0 = (i - 1) / doan;
		h.addScaledVector(o.keo, o.cong / doan).normalize();
		ng.addScaledVector(h, -ng.dot(h)).normalize();
		const phang = new V().crossVectors(ng, h).normalize();
		const p2 = p.clone().addScaledVector(h, dai / doan);
		const r0 = o.day * (1 - t0 * 0.88), r1 = o.day * (1 - t * 0.88);
		g.chot(p, luc(t0));
		if (i < doan) thanh(g, p, p2, r0, r1, o.re ? 3 : 4, o.dong * (1 - t0), t0 * 0.6, t * 0.6);
		else kim(g, p, h, phang, dai / doan * 1.7, r0 * 2.4, r0 * 1.6, o.re, 0, 0.6, 1);
		if (i < doan) {
			const L = dai * o.xoe * Math.pow(1 - t, o.mu) * smooth(0, 0.14, t) * (o.lech ? nn.khoang(1 - o.lech, 1 + 0.6 * o.lech) : nn.khoang(0.82, 1.12));
			for (const s of [-1, 1]) {
				const lech = nn.khoang(-0.09, 0.09) * (1 + 1.6 * (o.lech || 0));
				const dh = h.clone().multiplyScalar(C60 + lech).addScaledVector(ng, s * S60).addScaledVector(phang, nn.khoang(-0.12, 0.12)).normalize();
				if (bac > 0 && L > o.buoc * 2.6) {
					const ng2 = h.clone().multiplyScalar(-s * S60).addScaledVector(ng, C60);
					canhLa(g, nn, p2, dh, ng2, L, bac - 1, { ...o, buoc: o.buoc * o.nhoDan, day: o.day * 0.5 * (1 - t * 0.5), cong: o.cong * 0.4, dong: 0, mu: 0.9, xoe: 0.42, b0: o.b0 === undefined ? undefined : luc(t) });
				} else if (L > 0.012) { g.chot(p2, luc(t)); kim(g, p2, dh, phang, L * 1.25, Math.min(L * 0.32, o.rongKim), Math.min(L * 0.2, o.rongKim * 0.6), o.re, 0, 0.4, 1); }
			}
		}
		p = p2;
	}
}

// ---------- Ảnh cành lá cho bản xa ----------
// Dựng bốn cành thật rồi chụp thẳng từ trên xuống: đỏ, lục = độ nghiêng mặt tinh thể; lam = gần ngọn; độ đục = có lá hay không.
const KHUNG_LA = { x0: -0.03, x1: 1.12, y: 0.52 };
export function chupLa(renderer) {
	const N = 1024, rt = new THREE.WebGLRenderTarget(N, N, { samples: 4, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, anisotropy: 8 });
	const canh = new THREE.Scene(), cam = new THREE.OrthographicCamera(0, 2, 2, 0, -5, 5);
	canh.background = null;
	const mat = new THREE.ShaderMaterial({
		vertexShader: 'attribute vec2 aTinh; varying vec3 vN; varying float vT; void main(){ vN = normalize(mat3(modelMatrix) * normal); vT = aTinh.y; gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0); }',
		fragmentShader: 'varying vec3 vN; varying float vT; void main(){ vec3 n = normalize(vN); if (n.z < 0.0) n = -n; gl_FragColor = vec4(n.xy * 0.5 + 0.5, vT, 1.0); }',
		side: THREE.DoubleSide, toneMapped: false
	});
	for (let k = 0; k < 4; k++) {
		const g = new Gom(), nn = taoNgauNhien(300 + k * 17);
		canhLa(g, nn, new V(), new V(1, 0, 0), new V(0, 1, 0), 1, 1, { buoc: 0.066, nhoDan: 0.58, day: 0.009, cong: 0, keo: new V(0, 1, 0), xoe: 0.46, mu: 0.78, rongKim: 0.016, dong: 0, re: true, lech: 0.45 }); // nhánh dài ngắn không đều, nếu không nhìn xa giống vải đan
		const m = new THREE.Mesh(g.hinh(), mat); m.frustumCulled = false;
		// đưa khung [x0..x1] x [-y..y] vào ô của mình (mỗi ô 1 x 1, chừa mép 2%)
		const sx = 0.96 / (KHUNG_LA.x1 - KHUNG_LA.x0), sy = 0.96 / (2 * KHUNG_LA.y);
		m.scale.set(sx, sy, 1); m.position.set((k % 2) + 0.02 - KHUNG_LA.x0 * sx, (k >> 1) + 0.5, 0);
		canh.add(m);
	}
	const cu = renderer.getRenderTarget(), mauCu = renderer.getClearColor(new THREE.Color()), aCu = renderer.getClearAlpha();
	renderer.setRenderTarget(rt); renderer.setClearColor(new THREE.Color().setRGB(0.5, 0.5, 0.75, THREE.LinearSRGBColorSpace), 0); renderer.clear(); renderer.render(canh, cam);
	renderer.setRenderTarget(cu); renderer.setClearColor(mauCu, aCu);
	canh.children.forEach(c => c.geometry.dispose()); mat.dispose();
	return rt.texture;
}

// Tấm mỏng thay cho một cành: dải uốn theo đúng độ cong của cành thật.
class GomThe {
	constructor() { this.p = []; this.n = []; this.d = []; this.u = []; this.a = []; this.c = []; }
	canh(goc, huong, ngang, dai, cong, keo, k, doan = 4) {
		const h = huong.clone(), ng = ngang.clone(); let p = goc.clone().addScaledVector(h, KHUNG_LA.x0 * dai);
		const b0 = this.p.length / 3, dl = (KHUNG_LA.x1 - KHUNG_LA.x0) * dai / doan;
		for (let i = 0; i <= doan; i++) {
			if (i) { h.addScaledVector(keo, cong / doan).normalize(); ng.addScaledVector(h, -ng.dot(h)).normalize(); p = p.clone().addScaledVector(h, dl); }
			const ph = new V().crossVectors(ng, h).normalize();
			for (const s of [-1, 1]) {
				const q = p.clone().addScaledVector(ng, s * KHUNG_LA.y * dai);
				this.p.push(q.x, q.y, q.z); this.n.push(ph.x, ph.y, ph.z); this.d.push(h.x, h.y, h.z); this.a.push(0, i / doan);
				this.u.push(((k % 2) + 0.02 + 0.96 * i / doan) / 2, ((k >> 1) + 0.5 + s * 0.48) / 2);
			}
		}
		for (let i = 0; i < doan; i++) { const x = b0 + i * 2; this.c.push(x, x + 2, x + 1, x + 1, x + 2, x + 3); }
	}
	hinh() {
		const g = new THREE.BufferGeometry();
		g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
		g.setAttribute('aDoc', new THREE.Float32BufferAttribute(this.d, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(this.u, 2)); g.setAttribute('aTinh', new THREE.Float32BufferAttribute(this.a, 2));
		g.setIndex(this.c); return g;
	}
}

// ---------- Bụi dương xỉ bạc sát đất ----------
function laDuongXi(hat, cao, la) {
	const nn = taoNgauNhien(hat), ds = [];
	for (let k = 0; k < la; k++) {
		const a = k / la * Math.PI * 2 + nn.khoang(-0.25, 0.25), nga = nn.khoang(0.18, 0.62);
		const h = new V(Math.cos(a) * Math.sin(nga), Math.cos(nga), Math.sin(a) * Math.sin(nga));
		ds.push({ goc: new V(Math.cos(a) * 0.03, -0.05, Math.sin(a) * 0.03), h, ng: new V(-Math.sin(a), 0, Math.cos(a)).applyAxisAngle(h, nn.khoang(-0.5, 0.5)), dai: cao * nn.khoang(0.62, 1.05), cong: nn.khoang(0.25, 0.7), keo: new V(Math.cos(a), -0.35, Math.sin(a)), k });
	}
	return ds;
}
export function taoDuongXi(hat, { cao = 1.5, la = 8 } = {}) {
	const g = new Gom(), t = new GomThe();
	for (const c of laDuongXi(hat, cao, la)) {
		canhLa(g, taoNgauNhien(hat * 100 + c.k), c.goc, c.h, c.ng, c.dai, 1, { buoc: 0.10 * cao / 1.5, nhoDan: 0.62, day: 0.013 * cao, cong: c.cong, keo: c.keo, xoe: 0.42, mu: 0.8, rongKim: 0.036, dong: 1, re: true });
		t.canh(c.goc, c.h, c.ng, c.dai * 0.94, c.cong, c.keo, c.k % 4);
	}
	return { gan: g.hinh(), the: t.hinh(), than: null };
}

// ---------- Cây bạc đứng ----------
// Thân là ba sợi dây đồng xoắn vào nhau; các tầng cành là lá dương xỉ lớn chĩa lên, dáng ngọn lửa.
function dangCay(hat, { cao, ban, tang, canh }) {
	const nn = taoNgauNhien(hat), congX = nn.khoang(-0.5, 0.5), congZ = nn.khoang(-0.5, 0.5), tam = t => new V(congX * t * t, cao * t, congZ * t * t), ds = [];
	for (let j = 0; j < tang; j++) {
		const t = 0.13 + 0.85 * Math.pow(j / (tang - 1), 0.95), L = ban * Math.pow(1 - t, 0.72) * (0.55 + 0.45 * smooth(0.1, 0.34, t)) + 0.16 * cao / 8;
		for (let k = 0; k < canh; k++) {
			const a = (k + j * 0.382 * canh) / canh * Math.PI * 2 + nn.khoang(-0.18, 0.18), nga = (1.22 - 0.72 * t) * nn.khoang(0.9, 1.08); // cành dưới xòe, cành trên chĩa lên
			const h = new V(Math.cos(a) * Math.sin(nga), Math.cos(nga), Math.sin(a) * Math.sin(nga));
			ds.push({ t, goc: tam(t), h, ng: new V(-Math.sin(a), 0, Math.cos(a)).applyAxisAngle(h, nn.khoang(-0.35, 0.35)), dai: L * nn.khoang(0.8, 1.15), k: (j * canh + k) });
		}
	}
	return { tam, ds, congX, congZ, r0: cao * 0.019 };
}
export function taoCayBac(hat, { cao = 8, ban = 2.6, tang = 14, canh = 5 } = {}) {
	const D = dangCay(hat, { cao, ban, tang, canh }), g = new Gom(), t = new GomThe(), th = new Gom(), { tam, r0 } = D, TREN = new V(0, 1, 0), nn = taoNgauNhien(hat + 5000);
	// bản gần: thân xoắn, rễ, lớp bạc lởm chởm bám thân
	const bkT = a => r0 * (1 - 0.86 * a) * (1 + 0.7 * Math.pow(1 - a, 14));
	for (let s = 0; s < 3; s++) {
		const d = Array.from({ length: 61 }, (_, i) => { const a = i / 60, q = s / 3 * 6.283 + a * cao * 2.1, r = bkT(a) * 0.52; return tam(a).add(new V(Math.cos(q) * r, i ? 0 : -0.5, Math.sin(q) * r)); });
		g.ong(d, a => bkT(a) * 0.56, 7, a => 1 - smooth(0.5, 0.95, a) * 0.85);
	}
	for (let k = 0; k < 7; k++) {
		const a = k / 7 * 6.283 + nn(), d = []; let q = new V(Math.cos(a) * r0 * 0.7, 0.34, Math.sin(a) * r0 * 0.7), hx = Math.cos(a), hz = Math.sin(a);
		for (let i = 0; i <= 9; i++) { d.push(q.clone()); const b = nn.khoang(-0.35, 0.35), c = Math.cos(b), s = Math.sin(b); [hx, hz] = [hx * c - hz * s, hx * s + hz * c]; q = q.clone().add(new V(hx * 0.17, -0.10 + 0.075 * (i / 9), hz * 0.17)); }
		g.ong(d, u => r0 * 0.40 * (1 - 0.8 * u), 6, 1);
		if (k % 7 < 5) th.ong([d[0], d[3], d[6], d[9]], u => r0 * 0.42 * (1 - 0.8 * u), 4, 1); // bản xa cũng có rễ, để gốc cây không cụt phẳng
	}
	for (let i = 0; i < 260; i++) {
		const a = Math.pow(nn(), 0.8) * 0.96 + 0.02, q = nn() * 6.283, h = new V(Math.cos(q), nn.khoang(0.2, 1.1), Math.sin(q)).normalize(), l = nn.khoang(0.05, 0.24) * (0.6 + 0.8 * a);
		kim(g, tam(a).addScaledVector(new V(Math.cos(q), 0, Math.sin(q)), bkT(a) * 0.8), h, new V().crossVectors(h, new V(-Math.sin(q), 0, Math.cos(q))).normalize(), l, l * 0.24, l * 0.16, false, 0, 0.2, 0.9);
	}
	for (const c of D.ds) {
		const cong = 0.45;
		canhLa(g, taoNgauNhien(hat * 1000 + c.k), c.goc, c.h, c.ng, c.dai, 1, { buoc: 0.17, nhoDan: 0.70, day: r0 * 0.3 * (1 - c.t * 0.6), cong, keo: TREN, xoe: 0.46, mu: 0.75, rongKim: 0.065, dong: 0.9 * (1 - c.t), re: true });
		t.canh(c.goc, c.h, c.ng, c.dai * 0.96, cong, TREN, c.k % 4, 3);
	}
	kim(g, tam(0.97), new V(D.congX * 0.1, 1, D.congZ * 0.1).normalize(), new V(1, 0, 0), cao * 0.11, 0.07, 0.05, false, 0, 0.6, 1);
	// bản xa: thân gọn
	th.ong([-0.02, 0.035, 0.09, 0.22, 0.4, 0.6, 0.8, 1].map(a => tam(Math.max(0, a)).add(new V(0, Math.min(0, a) * cao * 3, 0))), a => bkT(a) * 1.05, 7, a => 1 - smooth(0.45, 0.9, a) * 0.85);
	kim(th, tam(0.96), TREN, new V(1, 0, 0), cao * 0.12, 0.08, 0.06, true, 0, 0.6, 1);
	return { gan: g.hinh(), the: t.hinh(), than: th.hinh() };
}

// ---------- Chất liệu bạc ----------
// o.the = ảnh cành lá: dùng cho tấm mỏng ở xa. o.moc = true: cây tự mọc. o.tan = true: có tan dần giữa hai bản.
export function taoChatLieuBac(o = {}) {
	const m = new THREE.MeshStandardMaterial({ color: o.mau ?? 0xe6e8ee, metalness: 1, roughness: o.nham ?? 0.28, side: THREE.DoubleSide });
	m.envMapIntensity = o.env ?? 1.15;
	const tinh = o.tinh !== false, the = !!o.the, tan = !!o.tan, moc = !!o.moc;
	if (the) { m.alphaTest = o.a2c ? 0.36 : 0.42; m.alphaToCoverage = !!o.a2c; }
	m.userData.tan = tan;
	if (moc) m.userData.u = { uMoc: { value: 0 }, uQua: { value: new THREE.Vector4() }, uXanh: { value: 0 } }; // uQua: quả cầu sáng trên đỉnh (xyz, độ sáng)
	m.onBeforeCompile = s => {
		Object.assign(s.uniforms, CHUNG, TRANG, VAN, m.userData.u || {});
		if (the) s.uniforms.tLa = { value: o.the };
		s.vertexShader = s.vertexShader
			.replace('#include <common>', `#include <common>
				varying vec3 vBW; ${tinh ? (the ? 'attribute vec2 aTinh; varying vec2 vTinh;' : 'attribute vec4 aTinh; varying vec2 vTinh, vCanh;') : ''} ${the ? 'attribute vec3 aDoc; varying vec3 vDoc; varying vec2 vLa;' : ''} ${tan ? 'attribute vec2 aTan; varying vec2 vTan;' : ''} ${moc ? 'attribute vec4 aMoc; uniform float uMoc; varying float vMoi;' : ''}`)
			.replace('#include <begin_vertex>', `#include <begin_vertex>
				${tinh ? (the ? 'vTinh = aTinh;' : 'vTinh = aTinh.xy; vCanh = aTinh.zw;') : ''} ${the ? 'vLa = uv;' : ''} ${tan ? 'vTan = aTan;' : ''}
				${moc ? 'float lon = smoothstep(0.0, 0.085, uMoc - aMoc.w); transformed = mix(aMoc.xyz, transformed, lon); vMoi = lon * (1.0 - smoothstep(0.02, 0.24, uMoc - aMoc.w));' : ''}`)
			.replace('#include <project_vertex>', `#include <project_vertex>
				{ mat4 bm = modelMatrix;
				#ifdef USE_INSTANCING
				bm = modelMatrix * instanceMatrix;
				#endif
				vBW = (bm * vec4(transformed, 1.0)).xyz; ${the ? 'vDoc = mat3(viewMatrix) * mat3(bm) * aDoc;' : ''} }`);
		s.fragmentShader = s.fragmentShader
			.replace('#include <common>', `#include <common>
				uniform float uCauVong, uPhanChieu; varying vec3 vBW; ${tinh ? 'varying vec2 vTinh;' : 'const vec2 vTinh = vec2(0.0, 0.25);'} ${tinh && !the ? 'varying vec2 vCanh;' : 'const vec2 vCanh = vec2(0.0);'} ${the ? 'uniform sampler2D tLa; varying vec3 vDoc; varying vec2 vLa;' : ''} ${tan ? 'varying vec2 vTan;' : ''} ${moc ? 'varying float vMoi; uniform vec4 uQua; uniform float uXanh;' : ''}
				${GLSL_DOC_KHOI}`)
			.replace('#include <color_fragment>', `#include <color_fragment>
				vec2 tinhB = vTinh;
				${the ? '' : GLSL_GAN_MAT}
				${tan ? '{ float ch = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))); if (uPhanChieu < 0.5 && (ch >= vTan.x || ch < vTan.y)) discard; }' : ''}
				${the ? `vec4 la = texture2D(tLa, vLa);
				vec2 lx = dFdx(vLa) * 1024.0, ly = dFdy(vLa) * 1024.0; float mucAnh = max(0.0, 0.5 * log2(max(dot(lx, lx), dot(ly, ly)))); la.a *= 1.0 + 0.10 * mucAnh;
				diffuseColor.a = min(la.a, 1.0); tinhB = vec2(0.0, la.b);` : ''}
				// dây đồng: chỗ mới sáng hồng, chỗ cũ nâu sẫm, vài đốm xanh
				vec3 mauDong = vec3(0.93, 0.53, 0.35);
				if (tinhB.x > 0.02 && uPhanChieu < 0.5) {
					float muc = max(0.0, log2(length(vViewPosition) * 0.036)), gd = vs_donMuc(vBW * vec3(5.0, 2.2, 5.0), muc).x * 0.5 + 0.5, gx = vs_donMuc(vBW * 3.1 + 7.0, muc).x;
					mauDong = mix(mauDong, vec3(0.42, 0.17, 0.09), smoothstep(0.42, 0.78, gd) * 0.75);
					mauDong = mix(mauDong, vec3(0.16, 0.42, 0.34), smoothstep(0.34, 0.60, gx) * 0.55);
				}
				diffuseColor.rgb *= mix(vec3(0.95, 0.955, 0.965), mauDong, tinhB.x);`)
			// ảnh thu càng nhỏ thì mặt tinh thể càng lẫn vào nhau: cho nhám hơn để không nhấp nháy
			.replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>\n${the ? 'roughnessFactor = min(0.62, roughnessFactor + 0.085 * mucAnh);' : ''}`)
			.replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
				${the ? `{
					vec3 N0 = normal, D0 = normalize(vDoc - dot(vDoc, N0) * N0), B0 = cross(N0, D0) * faceDirection;
					vec2 nt = la.xy * 2.0 - 1.0; normal = normalize(D0 * nt.x + B0 * nt.y + N0 * sqrt(max(0.05, 1.0 - dot(nt, nt))));
				}` : `{
					// nhìn gần: mặt tinh thể hơi lõm, có sống giữa và gân xiên như lông chim; que và thân có vết xước dọc
					float kcM = length(vViewPosition), gan = uPhanChieu > 0.5 ? 0.0 : 1.0 - smoothstep(7.0, 18.0, kcM), mucM = max(0.0, log2(kcM * 0.25));
					if (gan > 0.0) {
						vec3 px = dFdx(-vViewPosition), py = dFdy(-vViewPosition), r1 = cross(py, normal), r2 = cross(normal, px), nMoi = normal; float dau = dot(px, r1) < 0.0 ? -1.0 : 1.0;
						vec2 canh = max(vCanh, 0.0); float tong = canh.x + canh.y;
						if (tong > 0.002) {
							// số gân theo cỡ tinh thể, để gân luôn cách nhau chừng một phân
							float dai = abs(dot(px, r1)) / max(length(dFdx(tinhB.y) * r1 + dFdy(tinhB.y) * r2), 1e-6), so = dai < 0.9 ? max(floor(dai * 16.0 + 0.5) * 6.0, 18.0) : 84.0;
							float ngang = canh.x / tong, soc = tinhB.y * so + ngang * so * 0.10 + 0.55 * vs_donMuc(vBW * 14.0, mucM - 1.3).x, rongSoc = fwidth(soc), min_ = rongSoc < 0.5 ? 1.0 - smoothstep(0.16, 0.50, rongSoc) : 0.0;
							vec3 gS = (dFdx(soc) * r1 + dFdy(soc) * r2) * dau, gN = (dFdx(ngang) * r1 + dFdy(ngang) * r2) * dau;
							float song = cos(6.2831853 * soc);
							nMoi = normal - gan * (gS / max(length(gS), 1e-9) * song * 0.15 * min_ + gN / max(length(gN), 1e-9) * (ngang - 0.42) * 0.62);
							roughnessFactor = clamp(roughnessFactor + gan * (0.07 * song * min_ - 0.05), 0.12, 1.0);
							diffuseColor.rgb *= mix(1.0, 0.92 + 0.06 * song * min_ + 0.50 * smoothstep(0.86, 1.0, ngang) + 0.35 * smoothstep(0.12, 0.0, ngang), gan);
						} else {
							vec4 x1 = vs_donMuc(vBW * vec3(34.0, 9.0, 34.0), mucM); float x2 = vs_donMuc(vBW * vec3(9.0, 34.0, 21.0) + 5.0, mucM).x;
							vec3 gX = mat3(viewMatrix) * (x1.yzw * vec3(34.0, 9.0, 34.0)); gX -= dot(gX, normal) * normal;
							nMoi = normal - gan * gX / max(length(gX), 1e-6) * 0.22 * x2;
							roughnessFactor = clamp(roughnessFactor + gan * 0.12 * x1.x, 0.12, 1.0);
						}
						// tam giác mỏng như sợi tóc có thể cho đạo hàm vô cực: chỉ nhận pháp tuyến mới khi nó là số bình thường (so sánh với NaN luôn sai)
						float l2 = dot(nMoi, nMoi); if (l2 > 0.05 && l2 < 9.0) normal = nMoi * inversesqrt(l2);
					}
				}`}
				{
					// lớp gỉ bạc rất mỏng ở đầu nhánh: dày mỏng khác nhau nên ngả vàng, hồng, tím, lam như màng xà phòng
					float ct = abs(dot(normal, normalize(vViewPosition)));
					float dayMang = 0.55 + 0.75 * tinhB.y + 0.35 * ct;
					vec3 cv = 0.5 + 0.5 * cos(6.2831 * (dayMang * vec3(1.0, 1.22, 1.5) + vec3(0.02, 0.10, 0.20)));
					cv.g = min(cv.g, 0.5 * (cv.r + cv.b) + 0.12); // bỏ sắc lục, giữ vàng, hồng, tím, lam
					float k = uCauVong * smoothstep(0.30, 1.0, tinhB.y) * (1.0 - tinhB.x);
					diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * (0.42 + 1.0 * cv), k);
				}`);
		if (moc) s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', `{ vec3 lq = uQua.xyz - vBW; outgoingLight += vec3(1.0, 0.76, 0.42) * diffuseColor.rgb * uQua.w * (0.3 + 0.7 * abs(dot(normal, normalize(mat3(viewMatrix) * lq)))) / (0.12 + dot(lq, lq)); }
			// ánh xanh từ vùng nước đồng tan hắt lên phần chân cây
			outgoingLight += vec3(0.05, 0.42, 0.85) * diffuseColor.rgb * uXanh * exp(-max(vBW.y, 0.0) * 0.30) * (0.55 - 0.45 * (vec4(normal, 0.0) * viewMatrix).y);
			outgoingLight += vec3(0.25, 0.75, 1.3) * vMoi * 1.15;\n#include <opaque_fragment>`);
		// tấm mỏng ở xa: chặn đốm loá, nếu không tán cây lấm tấm trắng
		if (the) s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', `{ float dl = max(outgoingLight.r, max(outgoingLight.g, outgoingLight.b)); outgoingLight *= min(1.0, mix(7.0, 1.15, clamp(mucAnh * 0.6, 0.0, 1.0)) / max(dl, 1e-3)); }\n#include <opaque_fragment>`);
	};
	m.customProgramCacheKey = () => 'bac4' + [tinh, the, tan, moc, m.alphaToCoverage].join();
	return m;
}

// ---------- Cả đám cây, tự đổi bản gần/xa ----------
// mau: { gan, the, than }; ds: [{ x, y, z, q, co, cao, nx, nz }]; nguong: khoảng cách đổi bản (mét).
export class DamCay {
	constructor(mau, ds, { matGan, matThe, matThan, nguong, dai = 4, tLa, coGan = true }) {
		this.nhom = new THREE.Group(); this.nguong = nguong; this.dai = dai;
		const q = new THREE.Quaternion(), e = new THREE.Euler();
		this.ds = ds.map(v => ({ m: new THREE.Matrix4().compose(new V(v.x, v.y, v.z), q.setFromEuler(e.set(v.nx || 0, v.q || 0, v.nz || 0)).clone(), new V(v.co, v.co * (v.cao || 1), v.co)), t: new V(v.x, v.y + (v.co || 1) * 0.5, v.z) }));
		const tao = (g, mat, so = ds.length) => {
			const h = new THREE.InstancedMesh(g, mat, Math.max(1, so)); h.frustumCulled = false; h.count = 0; h.receiveShadow = true;
			if (mat.userData.tan) g.setAttribute('aTan', new THREE.InstancedBufferAttribute(new Float32Array(Math.max(1, so) * 2), 2).setUsage(THREE.DynamicDrawUsage));
			this.nhom.add(h); return h;
		};
		const toiDa = Math.min(ds.length, 14);
		this.gan = coGan ? tao(mau.gan, matGan, toiDa) : null; if (this.gan) { this.gan.name = 'cây gần'; this.gan.layers.set(1); }
		this.xa = [tao(mau.the, matThe)]; if (mau.than) this.xa.push(tao(mau.than, matThan)); this.xa.forEach(x => { x.name = 'cây xa'; });
		// bản đổ bóng: đủ mọi cây, chỉ bật lúc tính bóng
		this.bong = [mau.the.clone(), mau.than && mau.than.clone()].filter(Boolean).map((g, i) => {
			const h = new THREE.InstancedMesh(g, i ? matThan : matThe, ds.length); this.ds.forEach((d, j) => h.setMatrixAt(j, d.m)); h.castShadow = true; h.visible = false; h.name = 'cây bóng'; h.frustumCulled = false;
			if ((i ? matThan : matThe).userData.tan) g.setAttribute('aTan', new THREE.InstancedBufferAttribute(new Float32Array(ds.length * 2).map((_, j) => j % 2 ? 0 : 1), 2));
			if (!i) h.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: tLa, alphaTest: 0.5, side: THREE.DoubleSide });
			this.nhom.add(h); return h;
		});
		this.cu = new V(1e9, 0, 0);
	}
	capNhat(cam) {
		if (this.cu.distanceToSquared(cam) < 0.0025) return; this.cu.copy(cam);
		const a = this.nguong - this.dai / 2, b = this.nguong + this.dai / 2; let ng = 0, nx = 0;
		for (const d of this.ds) {
			const r = d.t.distanceTo(cam); let t = this.gan ? smooth(a, b, r) : 1;
			if (t < 1 && ng >= this.gan.instanceMatrix.count) t = 1;
			if (t < 1) { this.gan.setMatrixAt(ng, d.m); const k = this.gan.geometry.attributes.aTan; if (k) k.setXY(ng, 1, Math.max(0, 2 * t - 1)); ng++; }
			if (t > 0) { for (const x of this.xa) { x.setMatrixAt(nx, d.m); const k = x.geometry.attributes.aTan; if (k) k.setXY(nx, Math.min(1, 2 * t), 0); } nx++; } // nửa đầu bản xa hiện dần, nửa sau bản gần tan dần, nên lúc nào cũng có ít nhất một bản đủ nét
		}
		// xếp thêm các cây đang vẽ bằng bản gần vào cuối danh sách bản xa: chỉ dùng khi vẽ ảnh soi dưới hồ
		this.soThay = nx;
		for (const d of this.ds) { const r = d.t.distanceTo(cam); if (this.gan && smooth(a, b, r) <= 0 && nx < this.ds.length) { for (const x of this.xa) { x.setMatrixAt(nx, d.m); const k = x.geometry.attributes.aTan; if (k) k.setXY(nx, 1, 0); } nx++; } }
		this.soSoi = nx;
		for (const [h, n] of [[this.gan, ng], ...this.xa.map(x => [x, this.soThay])]) { if (!h) continue; h.count = n; h.visible = n > 0; h.instanceMatrix.needsUpdate = true; if (h.geometry.attributes.aTan) h.geometry.attributes.aTan.needsUpdate = true; }
	}
	soi(b) { this.xa.forEach(x => { x.count = b ? this.soSoi : this.soThay; x.visible = x.count > 0; }); }
	batBong(b) { this.bong.forEach(h => { h.visible = b; }); }
}
