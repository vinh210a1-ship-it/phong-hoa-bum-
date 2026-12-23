// Cần cẩu đồng thả dây đồng xuống hồ, rồi một cây bạc tự mọc thành cầu thang xoắn.
// Phản ứng gốc là mục "Cây bạc" trong Lab: Cu + 2AgNO3 → Cu(NO3)2 + 2Ag. Đồng tan ra làm chỗ nước quanh dây ngả xanh lam,
// bạc bám vào đồng thành cành. Mọi chuyển động là hàm của số giây kể từ lúc thả, nên chụp lại lúc nào cũng ra đúng hình đó.
import * as THREE from 'three';
import { CHUNG, GLSL_NHIEU, taoNgauNhien } from './chung.js';
import { TRANG, BO_CUC, doCao } from './dat-trang.js';
import { Gom, kim, canhLa, taoChatLieuBac } from './cay-bac.js';
import { taoChatLieuDong, quanhTruc, tienTien } from './kien-truc.js';
import { taoDaNgoc, den } from './dai-thien-van.js';
import { gopTinh } from './gop.js';

const V = THREE.Vector3, TREN = new V(0, 1, 0), P = BO_CUC.can, T = BO_CUC.moc, TAU = Math.PI * 2;
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const bong = o => { o.castShadow = o.receiveShadow = true; return o; };

// ---------- Bậc thang ----------
// Mười tám bông tinh thể sáu cạnh xoắn một vòng rưỡi quanh thân; bông cuối rộng hơn, đứng đó thấy cả quả cầu lẫn Trái Đất.
export const BAC = (() => {
	const a0 = Math.atan2(P.z - T.z, P.x - T.x), a1 = 0.92 - 4 * Math.PI, ds = [];
	for (let i = 0; i <= 17; i++) { const a = a0 + (a1 - a0) * i / 17, R = i === 17 ? 2.12 : 1.95; ds.push({ a, R, bk: i === 17 ? 1.32 : 0.76, y: 0.36 + 0.62 * i, luc: 0.10 + 0.60 * i / 17, p: new V(T.x + Math.cos(a) * R, 0.36 + 0.62 * i, T.z + Math.sin(a) * R) }); }
	return ds;
})();
// Chỗ đứng trên bậc cuối: sát mép phía nam, để quả cầu và Trái Đất nằm cạnh nhau, màn hình điện thoại dọc cũng thấy cả hai.
const DUNG = { a: BAC[17].a + 0.38, R: 2.27, y: BAC[17].y };
const CAO_COT = 11.25;
export const QUA = new V(T.x, CAO_COT + 1.12, T.z); // chỗ quả cầu bụi trăng

// Tấm tinh thể sáu cạnh, mặt trên lên từng bậc mỏng như tinh thể thật lớn dần.
function tamSau(g, c, R, q, day) {
	const goc = (r, y) => Array.from({ length: 6 }, (_, k) => new V(c.x + Math.cos(q + k * TAU / 6) * r * R, c.y + y * day, c.z + Math.sin(q + k * TAU / 6) * r * R));
	const vong = [[0, -0.95, 0.2], [0.40, -0.95, 0.3], [0.44, -0.75, 0.6], [0.88, -0.75, 0.5], [1, -0.4, 0.8], [1, 0.1, 0.8], [0.95, 0.42, 0.7], [0.72, 0.42, 0.25], [0.69, 0.68, 0.6], [0.40, 0.68, 0.2], [0.37, 0.92, 0.5], [0, 0.92, 0.1]];
	for (let j = 0; j < vong.length - 1; j++) {
		const [r0, y0, m0] = vong[j], [r1, y1, m1] = vong[j + 1], A = goc(r0, y0), B = goc(r1, y1);
		for (let k = 0; k < 6; k++) { const l = (k + 1) % 6; if (r1 > 0) g.tg(A[k], B[k], B[l], m0, m1, m1, 0); if (r0 > 0) g.tg(A[k], B[l], A[l], m0, m1, m0, 0); }
	}
}

function hinhCay(giam) {
	const g = new Gom(true), nn = taoNgauNhien(1869), H = CAO_COT;
	const truc = y => new V(0.13 * Math.sin(y * 0.62), y, 0.13 * Math.cos(y * 0.81) - 0.13), bk = y => 0.30 - 0.15 * smooth(0, H, y), luc = y => 0.02 + 0.47 * Math.max(0, y) / H;
	// ba sợi dây đồng tự duỗi, xoắn vào nhau mà vươn lên
	for (let s = 0; s < 3; s++) {
		const n = Math.round(120 / giam), yy = i => -1.4 + (H + 1.4) * i / n;
		g.ong(Array.from({ length: n + 1 }, (_, i) => { const y = yy(i), q = s / 3 * TAU + y * 1.7; return truc(y).add(new V(Math.cos(q) * bk(y) * 0.54, 0, Math.sin(q) * bk(y) * 0.54)); }), t => bk(yy(t * n)) * 0.56, giam > 1.5 ? 6 : 9, t => 1 - 0.5 * smooth(0.5, 1, t), () => 0.12, t => luc(yy(t * n)));
	}
	// bạc lởm chởm bám quanh dây
	for (let i = 0; i < 760 / giam; i++) {
		const y = 0.05 + (H - 0.1) * Math.pow(nn(), 0.92), q = nn() * TAU, h = new V(Math.cos(q), nn.khoang(0.15, 1.15), Math.sin(q)).normalize(), l = (0.13 + 0.62 * Math.pow(nn(), 2.2)) * (0.8 + 0.35 * smooth(0, H, y)), goc = truc(y).add(new V(Math.cos(q), 0, Math.sin(q)).multiplyScalar(bk(y) * 0.82));
		g.chot(goc, luc(y) + 0.02 + 0.06 * nn());
		kim(g, goc, h, new V().crossVectors(h, new V(-Math.sin(q), 0, Math.cos(q))).normalize(), l, l * 0.27, l * 0.19, false, 0, 0.1, 0.8);
	}
	// hoa bạc loang trên mặt hồ
	for (let k = 0; k < 11; k++) {
		const q = k / 11 * TAU + nn.khoang(-0.12, 0.12), r = new V(Math.cos(q), 0.012, Math.sin(q)), ng = new V(-Math.sin(q), 0, Math.cos(q)), dai = nn.khoang(2.3, 3.7);
		canhLa(g, taoNgauNhien(700 + k), new V(Math.cos(q) * 0.2, 0.05, Math.sin(q) * 0.2), r, ng, dai, 1, { buoc: 0.20 * giam, nhoDan: 0.66, day: 0.030, cong: 0.22, keo: ng.clone().multiplyScalar(k % 2 ? 1 : -1), xoe: 0.46, mu: 0.75, rongKim: 0.075, dong: 0.7, re: true, b0: 0.03, v: dai / 0.30 });
	}
	BAC.forEach((b, i) => {
		const r = new V(Math.cos(b.a), 0, Math.sin(b.a)), ng = new V(-Math.sin(b.a), 0, Math.cos(b.a)), c = r.clone().multiplyScalar(b.R).setY(b.y - 0.09);
		g.chot(r.clone().multiplyScalar(b.R - b.bk * 0.95).setY(b.y - 0.1), b.luc);
		tamSau(g, c, b.bk * 0.66, b.a + TAU / 12, 0.10);
		for (let k = 0; k < 6; k++) {
			const q = b.a + TAU / 12 + k * TAU / 6, d = new V(Math.cos(q), 0, Math.sin(q));
			canhLa(g, taoNgauNhien(500 + i), c.clone().addScaledVector(d, b.bk * 0.42).setY(c.y + 0.012), d, new V(-Math.sin(q), 0, Math.cos(q)), b.bk * 0.72, 1, { buoc: 0.082 * giam, nhoDan: 0.72, day: 0.026, cong: 0, keo: TREN, xoe: 0.60, mu: 0.8, rongKim: 0.05, dong: 0, re: false, b0: b.luc + 0.03, v: b.bk / 0.07 });
		}
		// cành lá đỡ dưới mỗi bậc
		const dai = b.R + b.bk * 0.62, so = i === 17 ? 3 : 1;
		for (let j = 0; j < so; j++) {
			const lech = (j - (so - 1) / 2) * 0.42, r2 = r.clone().applyAxisAngle(TREN, lech), n2 = ng.clone().applyAxisAngle(TREN, lech);
			canhLa(g, taoNgauNhien(800 + i * 7 + j), truc(Math.max(0.1, b.y - 0.86)), r2.clone().multiplyScalar(0.90).setY(0.44).normalize(), n2, dai, 1, { buoc: 0.19 * giam, nhoDan: 0.70, day: 0.042, cong: 0.34, keo: r2, xoe: 0.36, mu: 0.7, rongKim: 0.095, dong: 0.6, re: true, b0: b.luc - 0.09, v: dai / 0.10 });
		}
		// lan can: lá dương xỉ mọc ở mép ngoài
		if (i < 17) for (const s of [-0.17, 0.17]) {
			const a = b.a + s, r3 = new V(Math.cos(a), 0, Math.sin(a)), l = nn.khoang(0.78, 1.18);
			canhLa(g, taoNgauNhien(900 + i * 5 + (s > 0 ? 1 : 0)), r3.clone().multiplyScalar(b.R + b.bk * 0.80).setY(b.y - 0.02), r3.clone().multiplyScalar(0.24).setY(0.97).normalize(), new V(-r3.z, 0, r3.x), l, 1, { buoc: 0.112 * giam, nhoDan: 0.66, day: 0.014, cong: 0.55, keo: r3, xoe: 0.34, mu: 0.8, rongKim: 0.052, dong: 0, re: true, b0: b.luc + 0.05, v: l / 0.10 });
		}
	});
	// hai sợi dây đồng chạy theo mép ngoài: một sợi viền chân bậc, một sợi làm tay vịn
	for (const [cao, r, day] of [[-0.10, 2.52, 0.026], [0.96, 2.86, 0.022]]) {
		const n = Math.round(190 / giam), diem = Array.from({ length: n + 1 }, (_, i) => { const t = i / n * 17, k = Math.min(16, Math.floor(t)), f = t - k, a = BAC[k].a + (BAC[k + 1].a - BAC[k].a) * f, y = BAC[k].y + (BAC[k + 1].y - BAC[k].y) * f; const r2 = r - (r - 2.3) * smooth(15.6, 17, t); return new V(Math.cos(a) * r2, y + cao + 0.02 * Math.sin(t * 9), Math.sin(a) * r2); });
		{ // đầu dây cuộn lại thành vòng xoáy
			const c = diem[n], h = c.clone().sub(diem[n - 2]).setY(0).normalize(), k0 = 0.30; for (let i = 1; i <= 34; i++) { const s = i / 34, q = -Math.PI / 2 + s * 11, k = k0 * (1 - 0.85 * s); diem.push(new V(c.x + h.x * Math.cos(q) * k, c.y + k0 + Math.sin(q) * k, c.z + h.z * Math.cos(q) * k)); }
		}
		g.ong(diem, () => day, 6, 0.95, () => 0.15, t => 0.13 + 0.62 * Math.min(1, t * (n + 34) / n));
	}
	// vương miện: chừa khoảng trống phía bậc cuối để người leo thấy quả cầu và Trái Đất
	const la = (so, y, daiGoc, eMin, eMax, chua, b0, o) => { for (let k = 0; k < so; k++) {
		const q = (k + 0.5) / so * TAU, ve = Math.atan2(-Math.cos(q), Math.sin(q)) - (BAC[17].a + DUNG.a) / 2; if (Math.abs(Math.atan2(Math.sin(ve), Math.cos(ve))) < chua) continue;
		const e = (eMin + (eMax - eMin) * (0.5 - 0.5 * Math.cos(q)) ** 0.7) * Math.PI / 180, h = new V(Math.sin(q) * Math.cos(e), Math.sin(e), -Math.cos(q) * Math.cos(e)), l = daiGoc * nn.khoang(0.88, 1.12);
		canhLa(g, taoNgauNhien(1100 + so * 31 + k), truc(y), h, new V(Math.cos(q), 0, Math.sin(q)), l, 1, { buoc: 0.17 * giam, nhoDan: 0.70, day: 0.036, cong: 0.55, keo: TREN, xoe: 0.46, mu: 0.75, rongKim: 0.072, dong: 0.5, re: true, b0: b0 + 0.012 * k, v: l / 0.15, ...o });
	} };
	la(10, H - 1.15, 3.2, -4, 12, 0.46, 0.66, { rongKim: 0.095, day: 0.046, cong: 0.85 }); la(7, H - 0.62, 2.0, 16, 26, 0.62, 0.75, { cong: 0.8, rongKim: 0.08 });
	la(6, H - 0.02, 1.02, 8, 8, 0, 0.90, { buoc: 0.10 * giam, day: 0.022, rongKim: 0.045, cong: 2.3, xoe: 0.30, v: 1.02 / 0.1 });
	return g.hinh();
}

// ---------- Quả cầu bụi trăng ----------
function taoQuaCau(thap) {
	const u = { uTime: CHUNG.uTime, uHien: { value: 0 }, uHut: { value: 0 }, uCaoPx: { value: 1080 } }, n = new THREE.Group(); n.position.copy(QUA);
	const cau = new THREE.Mesh(new THREE.SphereGeometry(0.33, 40, 28), new THREE.ShaderMaterial({
		uniforms: u,
		vertexShader: 'uniform float uHien; varying vec3 vN, vV, vP; void main(){ vP = position; vec4 p = modelMatrix * vec4(position * uHien, 1.0); vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - p.xyz); gl_Position = projectionMatrix * viewMatrix * p; }',
		fragmentShader: `uniform float uTime, uHien; varying vec3 vN, vV, vP; ${GLSL_NHIEU}
			void main(){
				float m = max(dot(normalize(vN), normalize(vV)), 0.0), c = cos(uTime * 0.5), s = sin(uTime * 0.5);
				vec3 q = vP * 6.0; q.xz = mat2(c, s, -s, c) * q.xz; q += 0.8 * vec3(nh_noise(q * 1.1 + uTime * 0.2), nh_noise(q.zxy + 4.0), 0.0);
				float may = smoothstep(-0.32, 0.42, nh_fbm(q, 4));
				vec3 k = mix(vec3(0.26, 0.09, 0.20), vec3(1.0, 0.50, 0.09), may) * (0.30 + 0.95 * may * may);
				k += vec3(1.0, 0.56, 0.16) * pow(m, 4.0) * 0.30 + vec3(0.45, 0.68, 1.0) * pow(1.0 - m, 3.0) * 0.9;
				gl_FragColor = vec4(k, 1.0);
			}`
	}));
	cau.name = 'bụi trăng'; n.add(cau);
	const nn = taoNgauNhien(55), so = thap ? 50 : 130, vt = [], ng = [];
	for (let i = 0; i < so; i++) { vt.push(0, 0, 0); ng.push(nn(), nn(), nn(), nn()); }
	const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(vt, 3)); g.setAttribute('aNg', new THREE.Float32BufferAttribute(ng, 4));
	const hat = new THREE.Points(g, new THREE.ShaderMaterial({
		uniforms: u,
		vertexShader: `attribute vec4 aNg; uniform float uTime, uHien, uHut, uCaoPx; varying float vS;
			void main(){
				float r = mix(0.36, 1.05, aNg.x * aNg.x), a = aNg.y * 6.2831 + uTime * (0.9 - 0.6 * aNg.x) * (aNg.w > 0.5 ? 1.0 : -1.0), h = (aNg.z * 2.0 - 1.0) * 0.8;
				vec4 w = modelMatrix * vec4(vec3(cos(a) * r, h * r + 0.05 * sin(uTime + aNg.w * 40.0), sin(a) * r) * uHien, 1.0);
				float hut = smoothstep(aNg.z * 0.5, aNg.z * 0.5 + 0.5, uHut); w.xyz = mix(w.xyz, cameraPosition - vec3(0.0, 0.28, 0.0), hut) + vec3(sin(hut * 9.0 + a), 0.6 * sin(hut * 7.0), cos(hut * 8.0 + a)) * 0.22 * hut * (1.0 - hut); // lúc nhặt: bụi bay về phía người chơi
				vec4 mv = viewMatrix * w;
				gl_Position = projectionMatrix * mv; gl_PointSize = clamp(uCaoPx * (0.010 + 0.022 * aNg.w * aNg.w) / max(-mv.z, 0.3), 1.0, uCaoPx * 0.02);
				vS = uHien * (1.0 - smoothstep(0.86, 1.0, hut)) * (1.0 + 2.0 * step(0.001, uHut)) * (0.25 + 0.75 * pow(0.5 + 0.5 * sin(uTime * (1.0 + 2.0 * aNg.z) + aNg.w * 50.0), 3.0));
			}`,
		fragmentShader: 'varying float vS; void main(){ vec2 q = gl_PointCoord * 2.0 - 1.0; float r = dot(q, q); if (r > 1.0) discard; gl_FragColor = vec4(vec3(1.0, 0.84, 0.54) * (exp(-r * 8.0) * 2.4 + exp(-r * 2.2) * 0.15) * vS, 1.0); }',
		blending: THREE.AdditiveBlending, transparent: true, depthWrite: false
	}));
	hat.frustumCulled = false; hat.layers.set(1); n.add(hat);
	// quầng sáng mềm để từ xa vẫn thấy quả cầu như một ngôi sao vàng
	const g1 = new THREE.BufferGeometry(); g1.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0], 3));
	const quang = new THREE.Points(g1, new THREE.ShaderMaterial({
		uniforms: u,
		vertexShader: 'uniform float uHien, uCaoPx; varying float vG; void main(){ vec4 mv = viewMatrix * modelMatrix * vec4(0.0, 0.0, 0.0, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = clamp(uCaoPx * 2.6 / max(-mv.z, 0.5), 8.0, uCaoPx * 0.62); vG = uHien * smoothstep(1.2, 6.0, -mv.z); }',
		fragmentShader: 'uniform float uTime; varying float vG; void main(){ vec2 q = gl_PointCoord * 2.0 - 1.0; float r = length(q); if (r > 1.0) discard; float a = atan(q.y, q.x), tia = pow(abs(cos(a * 2.0)), 60.0) * exp(-r * 5.0) * 0.5; gl_FragColor = vec4(vec3(1.0, 0.70, 0.30) * (exp(-r * 6.5) * 0.85 + exp(-r * 2.6) * 0.10 * (1.0 - r) + tia) * vG, 1.0); }',
		blending: THREE.AdditiveBlending, transparent: true, depthWrite: false
	}));
	quang.frustumCulled = false; n.add(quang);
	n.userData = { u, cau }; n.visible = false;
	return n;
}

// ---------- Cần cẩu đồng trên trụ đá giữa hồ ----------
const TAM_VOI = Math.hypot(T.x - P.x, T.z - P.z), MAT_TRU = 0.62, Y_ROC = 4.25; // tầm với, mặt trụ, độ cao ròng rọc so với mặt trụ
const Y_CUON = 2.7, DAY = Y_ROC - Y_CUON - 0.46;
function taoCanCau() {
	const nhom = new THREE.Group(); nhom.position.set(P.x, MAT_TRU, P.z);
	const dong = taoChatLieuDong({ gi: 0.30, nham: 0.28 }), sang = taoChatLieuDong({ gi: 0.06, nham: 0.2, mau: 0xe0ab52 }), dongDo = taoChatLieuDong({ gi: 0.22, nham: 0.28, mau: 0xb8693c }), day = taoChatLieuDong({ gi: 0, nham: 0.22, mau: 0xd9824f });
	const da = taoDaNgoc(new V(P.x, 0, P.z), { mau: 0x9a97a4, bk: 1.6, dai: 0.9, hang: 0.44 });
	const m = (g, mat, x = 0, y = 0, z = 0) => { const o = bong(new THREE.Mesh(g, mat)); o.position.set(x, y, z); return o; };
	// trụ đá và các tấm đá dẫn vào đảo cây đa
	nhom.add(m(tienTien([[2.05, -4], [1.95, -0.75], [1.8, -0.62], [1.8, -0.16], [1.68, -0.06], [0, -0.05]], 56), da), m(tienTien([[1.70, -0.10], [1.74, -0.04], [1.72, 0.03], [1.58, 0.05], [1.55, 0]], 72), sang));
	nhom.add(m(new THREE.CylinderGeometry(1.58, 1.58, 0.02, 56), da, 0, -0.01));
	quanhTruc(nhom, new THREE.SphereGeometry(0.05, 8, 6), dong, 28, 1.735, -0.03);
	for (const [x, z, r] of [[-12.35, -16.25, 0.62], [-13.55, -17.0, 0.56]]) { const y = Math.max(doCao(x, z), 0); nhom.add(m(tienTien([[r * 1.08, -1.6], [r * 1.06, 0.12], [r, 0.2], [0, 0.2]], 30), da, x - P.x, y - MAT_TRU, z - P.z)); }
	// cột: đế, vành răng, ổ xoay
	nhom.add(m(tienTien([[0.62, 0], [0.62, 0.10], [0.50, 0.18], [0.44, 0.34], [0.30, 0.42], [0.24, 0.62], [0.20, 0.9], [0.17, 2.9], [0.22, 3.02], [0.22, 3.14], [0.13, 3.2], [0.12, 3.75]], 36), sang));
	quanhTruc(nhom, new THREE.CylinderGeometry(0.045, 0.05, 0.08, 6), dong, 8, 0.54, 0.13);
	const tay = new THREE.Group(); tay.userData.dong = true; tay.rotation.y = -Math.atan2(T.z - P.z, T.x - P.x); nhom.add(tay); // +x là hướng tay cẩu
	const q0 = tay.rotation.y;
	tay.add(m(tienTien([[0.30, 0.94], [0.52, 0.98], [0.52, 1.08], [0.30, 1.12]], 48), dongDo)); quanhTruc(tay, new THREE.BoxGeometry(0.075, 0.1, 0.09), dongDo, 26, 0.545, 1.03);
	tay.add(m(tienTien([[0.27, 3.16], [0.30, 3.2], [0.30, 3.58], [0.24, 3.66], [0.16, 3.7]], 32), dongDo));
	const L = TAM_VOI, cong = ds => new THREE.CatmullRomCurve3(ds.map(([x, y]) => new V(x, y, 0)), false, 'centripetal');
	const tren = cong([[0.05, 3.42], [1.2, 4.35], [2.7, 4.92], [4.2, 4.95], [L - 0.35, 4.62], [L + 0.04, Y_ROC + 0.16]]), duoi = cong([[0.12, 1.34], [1.0, 2.5], [2.2, 3.62], [3.7, 4.32], [4.9, 4.5], [L - 0.35, 4.56]]);
	const ongThon = (c, r0, r1) => { const g = new THREE.TubeGeometry(c, 60, 1, 10, false), p = g.attributes.position, n = g.attributes.normal; for (let i = 0; i < p.count; i++) { const t = Math.floor(i / 11) / 60, k = c.getPointAt(Math.min(1, t)), r = r0 + (r1 - r0) * t; p.setXYZ(i, k.x + n.getX(i) * r, k.y + n.getY(i) * r, k.z + n.getZ(i) * r); } return g; };
	tay.add(bong(new THREE.Mesh(ongThon(tren, 0.10, 0.055), sang)), bong(new THREE.Mesh(ongThon(duoi, 0.075, 0.04), sang)));
	const noi = (a, b, r, mat) => { const d = b.clone().sub(a), t = bong(new THREE.Mesh(new THREE.CylinderGeometry(r, r, d.length(), 7), mat)); t.position.copy(a).addScaledVector(d, 0.5); t.quaternion.setFromUnitVectors(TREN, d.normalize()); tay.add(t); return t; };
	for (let i = 0; i < 7; i++) { const a = tren.getPointAt(0.12 + i * 0.115), b = duoi.getPointAt(0.20 + i * 0.112); noi(a, b, 0.024, dong); if (i < 6) noi(b, tren.getPointAt(0.12 + (i + 1) * 0.115), 0.018, dong); }
	// hoa văn cuộn ở gốc tay cẩu
	{ const c = Array.from({ length: 40 }, (_, i) => { const t = i / 39, a = 0.6 + t * 9.2, r = 0.42 * Math.pow(1 - t, 0.9) + 0.05; return new V(0.98 + Math.cos(a) * r, 3.12 + Math.sin(a) * r, 0); }); tay.add(bong(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(c), 80, 0.03, 7), dongDo))); }
	// đối trọng phía sau
	noi(new V(0, 3.42, 0), new V(-1.35, 3.02, 0), 0.06, sang); tay.add(m(new THREE.SphereGeometry(0.36, 28, 18), dongDo, -1.55, 2.92)); { const v = m(new THREE.TorusGeometry(0.39, 0.035, 8, 44), sang, -1.55, 2.92); v.rotation.y = Math.PI / 2; tay.add(v); } noi(new V(0.02, 3.7, 0), new V(-1.35, 3.12, 0), 0.018, dong);
	// tời quấn dây và tay quay sáu nan
	const toi = new THREE.Group(); toi.position.set(0.42, 1.62, 0); tay.add(toi);
	toi.add(m(new THREE.CylinderGeometry(0.17, 0.17, 0.62, 24).rotateX(Math.PI / 2), dong)); for (const s of [-1, 1]) toi.add(m(new THREE.CylinderGeometry(0.29, 0.29, 0.04, 28).rotateX(Math.PI / 2), sang, 0, 0, s * 0.31)); for (let i = 0; i < 11; i++) toi.add(m(new THREE.TorusGeometry(0.195, 0.026, 6, 28), day, 0, 0, -0.26 + i * 0.052));
	const quay = new THREE.Group(); quay.position.z = 0.46; toi.add(quay); quay.add(m(new THREE.TorusGeometry(0.40, 0.030, 8, 44), sang)); for (let i = 0; i < 6; i++) { const s = m(new THREE.CylinderGeometry(0.018, 0.024, 0.4, 6).translate(0, 0.2, 0), dong); s.rotation.z = i / 6 * TAU; quay.add(s); } quay.add(m(new THREE.CylinderGeometry(0.03, 0.035, 0.24, 10).rotateX(Math.PI / 2), dongDo, 0.4, 0, 0.12), m(new THREE.CylinderGeometry(0.075, 0.075, 0.2, 14).rotateX(Math.PI / 2), dongDo));
	for (const s of [-1, 1]) noi(new V(0.1, 1.5, s * 0.36), new V(0.62, 1.62, s * 0.36), 0.045, sang);
	// ròng rọc và dây chạy dọc tay cẩu
	const roc = new THREE.Group(); roc.position.set(L, Y_ROC, 0); tay.add(roc);
	roc.add(m(new THREE.TorusGeometry(0.17, 0.035, 8, 32), dongDo), m(new THREE.CylinderGeometry(0.04, 0.04, 0.2, 10).rotateX(Math.PI / 2), sang)); for (let i = 0; i < 5; i++) { const s = m(new THREE.CylinderGeometry(0.014, 0.014, 0.17, 5).translate(0, 0.085, 0), dong); s.rotation.z = i / 5 * TAU; roc.add(s); }
	for (const s of [-1, 1]) tay.add(m(new THREE.BoxGeometry(0.1, 0.46, 0.025), sang, L, Y_ROC + 0.1, s * 0.075));
	noi(new V(0.42, 1.82, 0), new V(0.16, 3.62, 0), 0.012, day); { const c = Array.from({ length: 30 }, (_, i) => tren.getPointAt(0.02 + 0.95 * i / 29).add(new V(0, 0.15, 0))); tay.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(c), 60, 0.012, 5), day)); }
	// đèn trên đỉnh cột
	const qd = new THREE.Mesh(new THREE.SphereGeometry(0.15, 16, 12), den([1.0, 0.66, 0.30], 7)); qd.position.y = 3.98; nhom.add(qd); quanhTruc(nhom, new THREE.CylinderGeometry(0.013, 0.013, 0.46, 5), dong, 5, 0.2, 3.97); nhom.add(m(tienTien([[0.27, 4.2], [0.25, 4.25], [0.10, 4.40], [0.03, 4.62], [0, 4.66]], 18), dongDo));
	// dây treo, kẹp ba càng, cuộn dây đồng
	const treo = new THREE.Group(); treo.position.set(L + 0.17, Y_ROC, 0); treo.userData.dong = true; tay.add(treo);
	treo.add(m(new THREE.CylinderGeometry(0.013, 0.013, DAY, 6), day, 0, -DAY / 2));
	const kep = new THREE.Group(); kep.position.y = -DAY; treo.add(kep); kep.add(m(tienTien([[0.02, 0.1], [0.09, 0.06], [0.13, -0.02], [0.10, -0.10], [0, -0.12]], 20), sang));
	const cang = []; for (let i = 0; i < 3; i++) { const h = new THREE.Group(), g2 = new THREE.Group(); h.rotation.y = i / 3 * TAU; h.add(g2); g2.position.set(0.06, -0.08, 0); g2.add(bong(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[0, 0], [0.26, -0.08], [0.50, -0.30], [0.50, -0.52], [0.34, -0.60]].map(([x, y]) => new V(x, y, 0))), 20, 0.026, 7), sang))); kep.add(h); cang.push(g2); }
	const cuon = new THREE.Group(); { const c = []; for (let i = 0; i <= 260; i++) { const t = i / 260, a = t * TAU * 8, r = 0.33 + 0.045 * Math.sin(t * TAU * 3.7); c.push(new V(Math.cos(a) * r, -0.16 + 0.32 * t + 0.012 * Math.sin(a * 2), Math.sin(a) * r)); } cuon.add(bong(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(c), 420, 0.027, 6), day))); for (const a of [0.4, 2.5, 4.6]) { const b = m(new THREE.TorusGeometry(0.2, 0.012, 5, 20), dong, Math.cos(a) * 0.33, 0, Math.sin(a) * 0.33); b.scale.set(0.36, 1, 1); b.rotation.y = -a; cuon.add(b); } }
	nhom.add(cuon);
	[quay, roc, cuon].forEach(o => { o.userData.dong = true; });
	gopTinh(nhom); // phần tay cẩu quay riêng nên gộp trong chính nó
	for (const o of [tay, toi, quay, roc, treo, kep, cuon, ...cang]) gopTinh(o);
	return { nhom, tay, q0, quay, roc, treo, cang, cuon };
}

// ---------- Kịch bản ----------
export const GIAY = { mo: 0.35, roi: Math.sqrt(2 * (Y_CUON + MAT_TRU - 0.05) / 1.62), nghi: 0.7, moc: 11 };
GIAY.cham = GIAY.mo + GIAY.roi; GIAY.bat = GIAY.cham + GIAY.nghi; GIAY.xong = GIAY.bat + GIAY.moc; // rơi theo trọng lực Mặt Trăng 1,62 m/s²

export function taoCayMoc({ chatLuong, ho }) {
	const giam = { cao: 1, vua: 1.25, thap: 1.9 }[chatLuong] || 1.25, nhom = new THREE.Group(), C = taoCanCau();
	const mat = taoChatLieuBac({ moc: true }), U = mat.userData.u, cay = bong(new THREE.Mesh(hinhCay(giam), mat)); cay.position.set(T.x, 0, T.z); cay.name = 'cây bậc thang'; cay.visible = false;
	U.uQua.value.set(QUA.x, QUA.y, QUA.z, 0);
	const mb = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, side: THREE.DoubleSide });
	mb.onBeforeCompile = s => { s.uniforms.uMoc = U.uMoc; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aMoc; uniform float uMoc;').replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed = mix(aMoc.xyz, transformed, smoothstep(0.0, 0.085, uMoc - aMoc.w));'); };
	cay.customDepthMaterial = mb;
	const qua = taoQuaCau(chatLuong === 'thap'), uH = ho.material.uniforms;
	nhom.add(C.nhom, cay, qua);
	uH.uCham.value.set(T.x, T.z, 0, 0);
	const V0 = new V(), tamRoc = new V();
	let nhat = 0; // 0: bụi trăng còn nguyên, 1: đã lấy
	return {
		nhom, qua, cay, soTamGiac: cay.geometry.attributes.position.count / 3,
		// s = số giây từ lúc thả (âm: chưa thả); t = giờ chung của cảnh; tan = 0..1 cây rút xuống hồ
		dat(s, t, tan = 0) {
			const dung = s < 0, lac = 0.045 * Math.sin(t * 0.72) * (dung ? 1 : Math.exp(-s * 1.2)), xoay = 1.42 * smooth(GIAY.cham + 0.2, GIAY.cham + 3.4, s) * (1 - tan);
			C.tay.rotation.y = C.q0 + xoay; C.quay.rotation.z = -xoay * 5; C.treo.rotation.z = lac + 0.10 * Math.sin((s - GIAY.mo) * 2.1) * Math.exp(-Math.max(0, s - GIAY.mo) * 0.5) * (dung ? 0 : smooth(0.3, 0.6, s)); C.roc.rotation.z = -xoay * 2;
			const mo = dung ? 0 : smooth(0, GIAY.mo, s) * (1 - smooth(0.6, 1, tan)); C.cang.forEach(c => { c.rotation.z = 0.62 * mo; });
			// cuộn dây: treo dưới kẹp, rồi rơi thẳng
			tamRoc.set(TAM_VOI + 0.17, Y_ROC, 0).applyAxisAngle(TREN, C.q0);
			const tr = Math.max(0, s - GIAY.mo), roi = 0.5 * 1.62 * tr * tr;
			C.cuon.position.set(tamRoc.x, Y_CUON - roi, tamRoc.z).add(V0.set(Math.sin(lac) * DAY, 0, 0).applyAxisAngle(TREN, C.q0)); C.cuon.rotation.set(0.12 * Math.min(tr, 2), tr * 0.5, 0.08 * tr);
			C.cuon.visible = (s < GIAY.cham + 0.12 || tan > 0.6);
			if (tan > 0.6) { C.cuon.position.set(tamRoc.x, Y_CUON, tamRoc.z); C.cuon.rotation.set(0, 0, 0); }
			// mặt hồ
			const c = s - GIAY.cham, con = 1 - smooth(0, 1, tan);
			uH.uCham.value.z = Math.max(0, c); uH.uCham.value.w = c > 0 ? con : 0;
			uH.uLoang.value.set(0.4 + 3.9 * (1 - Math.exp(-Math.max(0, c) * 0.42)), c > 0 ? smooth(0, 1.4, c) * (0.62 + 0.38 * Math.exp(-Math.max(0, c - 6) * 0.2)) * con : 0);
			// cây
			const x = Math.min(1, Math.max(0, (s - GIAY.bat) / GIAY.moc)); let k = 1.34 * (0.45 * x + 0.55 * x * x * (3 - 2 * x)); k *= 1 - smooth(0, 0.85, tan);
			U.uMoc.value = k; cay.visible = k > 0.001; const h = smooth(1.02, 1.22, k) * (1 - 0.55 * nhat);
			qua.visible = h > 0.001; qua.userData.u.uHien.value = h * (1 + 0.03 * Math.sin(t * 2.2)); U.uQua.value.w = h * (0.30 + 0.03 * Math.sin(t * 2.2)); U.uXanh.value = 1.5 * uH.uLoang.value.y; qua.rotation.y = t * 0.2;
		},
		get moc() { return U.uMoc.value; }, datHut(v) { qua.userData.u.uHut.value = v; }, datNhat(v) { nhat = v; }, datCaoPx(h) { qua.userData.u.uCaoPx.value = h; }
	};
}

// ---------- Leo thang ----------
// Trọng lực chỉ bằng khoảng 1/6 Trái Đất nên nhảy hai bậc một, bay chậm. Trả về mắt và điểm nhìn theo số giây leo.
const MAT = 1.58;
export const LEO = (() => {
	const chang = []; let t = 0;
	for (let i = 0; i < 17;) { const j = i ? i + 2 : 1, dy = BAC[j].y - BAC[i].y, dinh = dy + 0.13, v0 = Math.sqrt(2 * 1.62 * dinh), bay = v0 / 1.62 + Math.sqrt(2 * (dinh - dy) / 1.62); chang.push({ i, j, t0: t, nhun: 0.16, bay, v0 }); t += 0.16 + bay; i = j; }
	return { chang, dai: t, dich: -0.16 }; // dich: hướng nhìn khi tới đỉnh, main.js đổi theo bề ngang màn hình
})();
export function matLeo(t, mat = new V(), nhin = new V()) {
	const c = LEO.chang.find(k => t < k.t0 + k.nhun + k.bay) || LEO.chang[LEO.chang.length - 1], u = Math.min(1, Math.max(0, (t - c.t0 - c.nhun) / c.bay)), A = BAC[c.i], B = c.j === 17 ? DUNG : BAC[c.j];
	const a = A.a + (B.a - A.a) * u, R = A.R + (B.R - A.R) * u, tb = Math.max(0, Math.min(c.bay, t - c.t0 - c.nhun)), y = A.y + c.v0 * tb - 0.81 * tb * tb;
	// nhún gối lúc chạm và lúc bật
	const q = t - c.t0, nhun = -0.11 * Math.exp(-Math.pow((q - 0.06) / 0.11, 2)) - 0.07 * Math.exp(-Math.pow((q - c.nhun - c.bay) / 0.09, 2));
	mat.set(T.x + Math.cos(a) * R, y + MAT + nhun, T.z + Math.sin(a) * R);
	// nhìn theo hướng đi (xoay ngược chiều kim đồng hồ theo góc giảm), hơi ra ngoài; tới bậc cuối thì quay vào quả cầu và Trái Đất
	const k = smooth(LEO.dai - 2.6, LEO.dai - 0.1, t), tx = Math.sin(a), tz = -Math.cos(a);
	const hx = tx * 0.9 + Math.cos(a) * 0.42, hz = tz * 0.9 + Math.sin(a) * 0.42, cu = Math.atan2(hx, -hz); let lech = LEO.dich - cu; lech = Math.atan2(Math.sin(lech), Math.cos(lech));
	const g = cu + lech * k, len = 0.10 - 0.16 * k + 0.05 * (1 - k) * Math.sin(u * Math.PI);
	nhin.set(mat.x + Math.sin(g) * 3, mat.y + len * 3, mat.z - Math.cos(g) * 3);
	return { mat, nhin };
}

