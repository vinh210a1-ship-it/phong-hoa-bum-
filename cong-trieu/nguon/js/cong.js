// Cổng Triều: cổng đá xếp khối giữa biển. Hình khối, đá, đồng khảm, rong, đèn.
import * as THREE from 'three';
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { taoNgauNhien, CHUNG, GLSL_NHIEU, fbm3, NHIEU } from './chung.js';
import { VAN, GLSL_DOC_KHOI } from './van-san.js';

const V = THREE.Vector3;
// Kích thước chính (mét). Mặt nước ở độ cao 0.
export const C = { sanY: 1.0, sanR: 7.5, cx: 5.0, rong: 2.7, day: 2.5, tru: 6.6, r0: 3.65, r1: 6.4, get yVom() { return this.sanY + this.tru; } };

// Đá đẽo xanh xám: đậm nhạt theo khối (màu đỉnh), vết đục, rạn; phần dưới ướt, có rêu và vạch muối của triều.
export function taoDaDeo(o = {}) {
	const m = new THREE.MeshStandardMaterial({ color: o.mau || 0xffffff, roughness: 0.86, metalness: 0, vertexColors: true });
	m.envMapIntensity = o.env ?? 0.9;
	m.onBeforeCompile = s => {
		Object.assign(s.uniforms, CHUNG, VAN);
		s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vDW, vDN;')
			.replace('#include <project_vertex>', '#include <project_vertex>\nvDW = (modelMatrix * vec4(transformed, 1.0)).xyz; vDN = normalize(mat3(modelMatrix) * objectNormal);');
		s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vDW, vDN; float dUot; uniform float uTime, uNuoc; ${GLSL_NHIEU}\n${GLSL_DOC_KHOI}`)
			.replace('#include <map_fragment>', `
				float a = vs_may(vDW * 0.42), b = vs_may(vDW * 1.7 + 3.7), c = vs_don(vDW * 6.0);
				vec3 mau = mix(vec3(0.135, 0.175, 0.250), vec3(0.400, 0.455, 0.530), clamp(0.5 + 1.0 * a + 0.5 * b, 0.0, 1.0));
				mau = mix(mau, vec3(0.42, 0.36, 0.30), 0.34 * smoothstep(0.05, 0.45, vs_may(vDW * 0.8 + 11.0)));
				float ran = pow(1.0 - abs(vs_don(vDW * 0.9 + b * 1.4)), 26.0);
				mau *= (1.0 - 0.45 * ran) * (0.93 + 0.14 * c);
				float y = vDW.y + 1.1 * a + 0.35 * b;
				dUot = 1.0 - smoothstep(1.5, 3.0, y);
				float reu = smoothstep(3.5, 1.4, y) * smoothstep(-0.25, 0.30, b + 0.22 * vDN.y);
				mau = mix(mau, mix(vec3(0.030, 0.095, 0.050), vec3(0.105, 0.225, 0.085), clamp(0.5 + b + 0.6 * c, 0.0, 1.0)), reu * 0.82);
				mau = mix(mau, vec3(0.62, 0.68, 0.70), 0.42 * smoothstep(0.32, 0.0, abs(y - 3.55)) * smoothstep(-0.1, 0.35, c + b));
				mau *= mix(1.0, 0.52, dUot);
				diffuseColor.rgb *= mau;`)
			.replace('#include <roughnessmap_fragment>', 'float roughnessFactor = mix(roughness, 0.50 + 0.16 * b, dUot);')
			.replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
				{	// vết đục: nghiêng pháp tuyến theo độ dốc của nhiễu, cỡ ảnh chọn theo khoảng cách
					float f = length(fwidth(vDW)); vec3 gN = normalize(vDN), g = vec3(0.0);
					g += vs_donMuc(vDW * 1.9, log2(max(f * 1.9 * 8.0, 1e-4))).yzw * 0.19;
					g += vs_donMuc(vDW * vec3(6.5, 4.0, 6.5) + 5.0, log2(max(f * 6.5 * 8.0, 1e-4))).yzw * 0.15 * smoothstep(0.10, 0.02, f);
					g -= dot(g, gN) * gN; g *= 1.0 - 0.55 * dUot;
					normal = normalize(normal - mat3(viewMatrix) * g * faceDirection);
				}`)
			.replace('#include <fog_fragment>', `
				{ float yn = vDW.y - uNuoc; if (yn < 0.0) gl_FragColor.rgb = gl_FragColor.rgb * exp(yn * vec3(4.2, 1.35, 1.10)) * 1.15 + vec3(0.010, 0.088, 0.112) * (1.0 - exp(yn * 1.5));
				float mepN = yn - 0.012 - 0.010 * sin(uTime * 1.3 + vDW.x * 2.1 + vDW.z * 1.7); gl_FragColor.rgb += vec3(0.30, 0.62, 0.70) * smoothstep(0.022, 0.0, abs(mepN)) * 0.55; }
				#include <fog_fragment>`);
	};
	m.customProgramCacheKey = () => 'da-deo';
	return m;
}

// Một khối đá: hộp bo góc, mặt gồ nhẹ, cạnh sứt. uon(p) để bẻ cong (dùng cho vòm và bậc tròn).
export function khoiDa(w, h, d, hat, { o = 0.17, bo = 0.11, gh = 0.05, uon = null, sac = 1 } = {}) {
	const n = v => Math.max(2, Math.round(v / o));
	const g0 = new THREE.BoxGeometry(w, h, d, n(w), n(h), n(d)); g0.deleteAttribute('uv'); g0.deleteAttribute('normal');
	const g = mergeVertices(g0, 1e-4), p = g.attributes.position, mau = new Float32Array(p.count * 3), v = new V(), q = new V(), e = new V();
	const nn = taoNgauNhien(hat * 131 + 7), dam = sac * nn.khoang(0.80, 1.16), lanh = nn.khoang(-0.05, 0.05);
	for (let i = 0; i < p.count; i++) {
		v.fromBufferAttribute(p, i); const x = v.x, y = v.y, z = v.z;
		q.set(Math.max(-w / 2 + bo, Math.min(w / 2 - bo, x)), Math.max(-h / 2 + bo, Math.min(h / 2 - bo, y)), Math.max(-d / 2 + bo, Math.min(d / 2 - bo, z)));
		e.copy(v).sub(q); const xa = e.length(); if (xa > 1e-6) e.divideScalar(xa);
		const goc = Math.min(1, xa / bo - 0.99 > 0 ? (xa / bo - 1) / 0.73 : 0); // 0 giữa mặt, 1 ở đúng góc
		const sut = Math.max(0, NHIEU.noise3d(x * 1.5 + hat, y * 1.5, z * 1.5 - hat) - 0.15) * goc * 0.22;
		const go = gh * (fbm3(x * 0.8 + hat * 3.1, y * 0.8, z * 0.8, 3) * 1.6);
		v.copy(q).addScaledVector(e, bo * (1 - 0.15 * goc) + go - sut);
		const canh = [w / 2 - Math.abs(x), h / 2 - Math.abs(y), d / 2 - Math.abs(z)].sort((a, b) => a - b)[1]; // cách mép khối bao xa
		const toi = 0.50 + 0.50 * Math.min(1, canh / 0.16);
		mau[i * 3] = dam * toi * (1 + lanh); mau[i * 3 + 1] = dam * toi; mau[i * 3 + 2] = dam * toi * (1 - lanh);
		if (uon) uon(v);
		p.setXYZ(i, v.x, v.y, v.z);
	}
	g.setAttribute('color', new THREE.BufferAttribute(mau, 3)); g.computeVertexNormals();
	return g;
}
const dat = (g, x, y, z, rx = 0, ry = 0, rz = 0) => g.applyMatrix4(new THREE.Matrix4().compose(new V(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new V(1, 1, 1)));

export function taoCongDa(matDa) {
	const nn = taoNgauNhien(77), ds = [];
	// hai trụ: hàng xen kẽ một khối to và hai khối ghép, hơi lệch nhau như xếp tay
	for (const ben of [-1, 1]) {
		let y = C.sanY - 0.15; const hang = [1.45, 1.2, 1.35, 1.15, 1.45];
		hang.forEach((h, k) => {
			const w = C.rong * (k === 0 ? 1.16 : 1) + nn.khoang(-0.08, 0.08), d = C.day * (k === 0 ? 1.12 : 1) + nn.khoang(-0.06, 0.06), x = ben * C.cx + nn.khoang(-0.05, 0.05), hat = 10 + k + (ben > 0 ? 20 : 0);
			if ((k + (ben > 0 ? 1 : 0)) % 2 === 0) ds.push(dat(khoiDa(w, h - 0.02, d, hat), x, y + h / 2, nn.khoang(-0.04, 0.04), 0, nn.khoang(-0.02, 0.02), 0));
			else { const t = nn.khoang(0.42, 0.58) * w; ds.push(dat(khoiDa(t - 0.02, h - 0.02, d, hat), x - w / 2 + t / 2, y + h / 2, 0.03), dat(khoiDa(w - t - 0.02, h - 0.02, d, hat + 50), x + t / 2, y + h / 2, -0.03, 0, nn.khoang(-0.02, 0.02), 0)); }
			y += h;
		});
		ds.push(dat(khoiDa(C.rong * 1.2, 0.34, C.day * 1.16, 90 + ben, { bo: 0.07 }), ben * C.cx, C.yVom - 0.02, 0)); // gờ đỡ chân vòm
	}
	// vòm: 13 khối nêm, khối đỉnh to hơn và nhô ra
	const so = 13, rm = (C.r0 + C.r1) / 2, buoc = Math.PI / so;
	const uon = v => { const r = rm + v.y, a = v.x / rm; v.x = Math.sin(a) * r; v.y = Math.cos(a) * r; };
	const quay = (g, a) => g.applyMatrix4(new THREE.Matrix4().makeRotationZ(-a)).applyMatrix4(new THREE.Matrix4().makeTranslation(0, C.yVom + 0.14, 0));
	for (let k = 0; k < so; k++) {
		const a = (k - (so - 1) / 2) * buoc, dinh = k === (so - 1) / 2, cao = C.r1 - C.r0 + (dinh ? 1.0 : nn.khoang(-0.12, 0.16));
		const g = khoiDa(buoc * rm - 0.03, cao, C.day * (dinh ? 1.2 : 0.96) + nn.khoang(-0.05, 0.05), 200 + k, { uon: v => { v.y += (cao - (C.r1 - C.r0)) / 2; uon(v); }, sac: dinh ? 1.08 : 1 });
		ds.push(quay(g, a));
	}
	const m = new THREE.Mesh(mergeGeometries(ds), matDa); m.castShadow = m.receiveShadow = true; m.name = 'cổng đá';
	return m;
}

// Nền tròn ba bậc, xếp bằng khối cong.
export function taoNen(matDa) {
	const ds = [], nn = taoNgauNhien(5);
	const vong = (r0, r1, y, h, so, hat) => { const rm = (r0 + r1) / 2; for (let k = 0; k < so; k++) { const a = k / so * 6.2832, da = 6.2832 / so;
		ds.push(khoiDa(da * rm - 0.04, h, r1 - r0 - 0.03, hat + k, { o: 0.34, bo: 0.07, gh: 0.03, uon: v => { const r = rm + v.z, g = a - v.x / rm, yy = y - h / 2 + v.y + nnY[k % 17]; v.set(Math.cos(g) * r, yy, Math.sin(g) * r); } })); } };
	const nnY = Array.from({ length: 17 }, () => nn.khoang(-0.02, 0.02));
	vong(0.02, 2.2, C.sanY, 0.5, 6, 300); vong(2.2, 4.9, C.sanY, 0.5, 13, 330); vong(4.9, C.sanR, C.sanY, 0.5, 20, 360);
	vong(C.sanR - 0.5, C.sanR + 0.95, C.sanY - 0.36, 0.5, 28, 400); vong(C.sanR + 0.4, C.sanR + 1.95, C.sanY - 0.72, 0.7, 32, 440);
	vong(C.sanR + 1.45, C.sanR + 3.35, C.sanY - 1.13, 0.6, 34, 480); vong(C.sanR + 2.9, C.sanR + 5.1, C.sanY - 1.62, 0.6, 36, 520); // hai bậc nằm dưới mặt nước
	const m = new THREE.Mesh(mergeGeometries(ds), matDa); m.castShadow = m.receiveShadow = true; m.name = 'nền'; return m;
}

// Đá bước chân và mỏm đá
export function taoDaBuoc(matDa, ds) {
	const g = mergeGeometries(ds.map(([x, z, r, cao, hat]) => {
		const k = mergeVertices((() => { const s = new THREE.IcosahedronGeometry(1, 12); s.deleteAttribute('uv'); s.deleteAttribute('normal'); return s; })(), 1e-4), p = k.attributes.position, mau = new Float32Array(p.count * 3), v = new V();
		for (let i = 0; i < p.count; i++) {
			v.fromBufferAttribute(p, i); const n = fbm3(v.x * 1.2 + hat, v.y * 1.2, v.z * 1.2 - hat, 4), g2 = 1 - Math.abs(NHIEU.noise3d(v.x * 2.1 + hat, v.y * 2.1, v.z * 2.1));
			const R = r * (1 + 0.42 * n - 0.10 * Math.pow(g2, 6)); let y = v.y * cao * (1 + 0.5 * n); if (y > cao * 0.72) y = cao * 0.72 + (y - cao * 0.72) * 0.25;
			p.setXYZ(i, x + v.x * R, y, z + v.z * R); const t = 0.72 + 0.4 * n + 0.18 * v.y; mau.fill(t, i * 3, i * 3 + 3);
		}
		k.setAttribute('color', new THREE.BufferAttribute(mau, 3)); k.computeVertexNormals(); return k;
	}));
	const m = new THREE.Mesh(g, matDa); m.castShadow = m.receiveShadow = true; return m;
}

export const DONG = (mau = 0xd59a45, nham = 0.3) => new THREE.MeshStandardMaterial({ color: mau, metalness: 1, roughness: nham, envMapIntensity: 1.5 });
export const SANG = (r, g, b, k = 1) => new THREE.MeshBasicMaterial({ color: new THREE.Color(r * k, g * k, b * k) });

// Đồ đồng: huy hiệu trên khối đỉnh (cổng, sóng), dải khảm quanh vòm, giọt nước phát sáng trên từng khối nêm, đèn treo.
export function taoDoDong(dong, sang) {
	const n = new THREE.Group(), z = C.day / 2, zv = C.day * 0.97 / 2, yv = C.yVom + 0.14; // zv: mặt trước của khối vòm
	const hh = new THREE.Group(); hh.position.set(0, yv + C.r1 - 0.72, z * 1.2 + 0.07); n.add(hh);
	const dia = new THREE.Mesh(new THREE.CylinderGeometry(0.98, 1.04, 0.13, 48).rotateX(Math.PI / 2), dong); hh.add(dia);
	const long = new THREE.Mesh(new THREE.CylinderGeometry(0.84, 0.84, 0.05, 48).rotateX(Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x0d3a48, metalness: 0.4, roughness: 0.35 })); long.position.z = 0.06; hh.add(long);
	const vom = new THREE.Mesh(new THREE.TorusGeometry(0.33, 0.085, 12, 40, Math.PI), dong); vom.position.set(0, 0.10, 0.12); hh.add(vom);
	for (const b of [-1, 1]) { const t = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.36, 12), dong); t.position.set(b * 0.33, -0.08, 0.12); hh.add(t); }
	for (const k of [0, 1]) { const c = new THREE.CatmullRomCurve3(Array.from({ length: 13 }, (_, i) => new V(-0.54 + i * 0.09, -0.36 - k * 0.17 + (i % 2 ? 0.045 : -0.045), 0.12))); hh.add(new THREE.Mesh(new THREE.TubeGeometry(c, 60, 0.032, 8), dong)); }
	for (const [x, y] of [[-0.1, 0.12], [0.1, 0.2], [0, -0.02]]) { const g = giot(0.055); const m = new THREE.Mesh(g, sang); m.position.set(x, y, 0.12); hh.add(m); }
	// dải đồng mảnh ở mép trong và mép ngoài của mặt vòm
	for (const [r, day] of [[C.r0 + 0.24, 0.055], [C.r1 - 0.30, 0.055]]) { const t = new THREE.Mesh(new THREE.TorusGeometry(r, day, 8, 120, Math.PI), dong); t.position.set(0, yv, zv - 0.01); t.scale.z = 0.8; n.add(t); }
	const so = 13;
	for (let k = 0; k < so; k++) { if (k === 6) continue; const a = (k - 6) * Math.PI / so, r = (C.r0 + C.r1) / 2; const m = new THREE.Mesh(giot(0.30), sang); m.position.set(Math.sin(a) * r, yv + Math.cos(a) * r, zv - 0.055); m.rotation.z = -a; m.scale.z = 0.35; n.add(m);
		const v = new THREE.Mesh(new THREE.TorusGeometry(0.44, 0.035, 8, 40), dong); v.position.set(m.position.x, m.position.y, zv - 0.005); n.add(v); }
	return n;
}
export function giot(c) { // giọt nước, đầu nhọn hướng xuống vì mưa ở đây bay lên
	const p = []; for (let i = 0; i <= 16; i++) { const t = i / 16; p.push(new THREE.Vector2(Math.max(0, c * 0.62 * Math.sin(Math.PI * Math.pow(t, 0.62)) * Math.pow(t, 0.35)), c * (-1.15 + 1.95 * t))); }
	return new THREE.LatheGeometry(p, 18);
}

export function taoDenTreo(dong) {
	const n = new THREE.Group(); const kinh = SANG(1.0, 0.60, 0.24, 5.0);
	const tay = new THREE.CatmullRomCurve3([new V(0, 0.7, 0), new V(0, 0.95, 0.35), new V(0, 0.85, 0.78), new V(0, 0.5, 0.86)]);
	n.add(new THREE.Mesh(new THREE.TubeGeometry(tay, 24, 0.045, 8), dong));
	const l = new THREE.Group(); l.position.set(0, 0, 0.86); n.add(l);
	l.add(new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.3, 6).translate(0, 0.42, 0), dong), new THREE.Mesh(new THREE.ConeGeometry(0.30, 0.26, 6).translate(0, 0.33, 0), dong), new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.2, 0.07, 6).translate(0, -0.30, 0), dong), new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 8).translate(0, -0.38, 0), dong));
	for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3; l.add(new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.5, 5).translate(Math.cos(a) * 0.215, -0.03, Math.sin(a) * 0.215), dong)); }
	l.add(new THREE.Mesh(new THREE.SphereGeometry(0.13, 16, 12).scale(1, 1.35, 1), kinh));
	n.traverse(o => { if (o.isMesh && o.material === dong) o.castShadow = true; });
	n.userData.long = l; return n;
}

// Rong biển: từng chùm mọc ở gờ đá, vắt qua mép rồi rủ xuống; chừa chỗ vạch đếm ngày của Ferro.
export function taoRong(THAP = false) {
	const nn = taoNgauNhien(9), vi = [], cm = [], ma = [], ph = [], N = THAP ? 6 : 9;
	// mặt: hướng ra (ox, oz); (u) chạy ngang mặt đá; nho0: mép gờ, nho1: mặt đá phía dưới
	const soi = (x, y, z, ox, oz, L, w, mau) => { const b = vi.length / 3, tx = -oz, tz = ox, s = nn() * 6.283, le = nn.khoang(-0.22, 0.22) * L, xoan = nn.khoang(-0.9, 0.9), ra = nn.khoang(0.05, 0.10);
		for (let i = 0; i <= N; i++) { const t = i / N, vat = Math.min(1, t * 5), l = le * t * t + 0.035 * Math.sin(s + t * 7) * t, r = -0.09 + (0.09 + ra) * Math.sin(vat * Math.PI / 2) + 0.03 * Math.sin(s * 1.7 + t * 5) * t, ha = t < 0.2 ? -0.02 * Math.sin(t * 5 * Math.PI) : 0, yy = y - ha - Math.max(0, t - 0.10) / 0.90 * L, ww = w * (0.55 + 0.45 * Math.sin(Math.min(1, t * 1.4) * Math.PI / 2)) * (1 - Math.pow(t, 3) * 0.9), q = xoan * t * 1.4, cx = Math.cos(q) * ww, cr = Math.sin(q) * ww;
			for (const k of [-1, 1]) { vi.push(x + ox * (r + k * cr) + tx * (l + k * cx), yy, z + oz * (r + k * cr) + tz * (l + k * cx)); const c = (0.62 + 0.55 * t) * (k > 0 ? 1.12 : 0.9); ma.push(mau[0] * c, mau[1] * c, mau[2] * c); ph.push(t * t * L, s); }
			if (i) cm.push(b + i * 2 - 2, b + i * 2 - 1, b + i * 2, b + i * 2 - 1, b + i * 2 + 1, b + i * 2); } };
	const chum = (x, y, z, ox, oz, Lm, so) => { const nau = nn() < 0.3, g = nn.khoang(0.75, 1.2); for (let i = 0; i < so; i++) { const u = nn.khoang(-0.17, 0.17), L = Lm * nn.khoang(0.45, 1.1), m = nau ? [0.085 * g, 0.075 * g, 0.022 * g] : [0.022 * g, nn.khoang(0.085, 0.150) * g, 0.040 * g]; soi(x - oz * u, y + nn.khoang(-0.01, 0.02), z + ox * u, ox, oz, L, nn.khoang(0.007, 0.019), m); } };
	const so = THAP ? 7 : 13;
	for (const ben of [-1, 1]) for (const [y, rx, rz, Lm, n] of [[2.29, 1.56, 1.39, 0.95, 12], [3.49, 1.40, 1.29, 0.62, 7]]) for (let i = 0; i < n; i++) {
		const mat = nn(), cao = y > 3; if (mat < 0.56) { const x = nn.khoang(-rx + 0.2, rx - 0.2); chum(ben * C.cx + x, y, rz, 0, 1, cao && ben > 0 && Math.abs(x) < 1.05 ? 0.12 : Lm, cao && ben > 0 ? 6 : so); }
		else if (mat < 0.80) chum(ben * C.cx - ben * rx, y, nn.khoang(-1, 1), -ben, 0, Lm, so); else chum(ben * C.cx + ben * rx, y, nn.khoang(-1, 1), ben, 0, Lm, so); }
	for (let i = 0; i < 16; i++) { const a = nn() * 6.283, r = i % 2 ? 8.44 : 7.49; chum(Math.cos(a) * r, i % 2 ? 0.64 : 0.99, Math.sin(a) * r, Math.cos(a), Math.sin(a), 0.42, so); }
	const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(vi, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(ma, 3)); g.setAttribute('aG', new THREE.Float32BufferAttribute(ph, 2)); g.setIndex(cm); g.computeVertexNormals();
	const vl = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.30, side: THREE.DoubleSide, envMapIntensity: 1.2 });
	vl.onBeforeCompile = s => { s.uniforms.uTime = CHUNG.uTime; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 aG; uniform float uTime;').replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed.x += aG.x * 0.055 * sin(uTime * 1.1 + aG.y + position.y * 2.5); transformed.z += aG.x * 0.045 * sin(uTime * 0.8 + aG.y * 1.7);'); };
	const m = new THREE.Mesh(g, vl); m.receiveShadow = true; m.name = 'rong'; return m;
}
