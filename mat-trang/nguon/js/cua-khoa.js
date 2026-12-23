// Cánh cửa khóa trong vách đá, và hàng dấu chân dẫn từ bệ đáp tới đó.
// Quanh vành cửa có sáu ống khí hiếm, mỗi ống phát đúng màu của khí khi phóng điện; ống thứ sáu (radon) tắt.
// Trên cánh cửa là tám viên bi quây kín: lớp vỏ ngoài đủ tám electron nên không cần ai, không cần gì.
import * as THREE from 'three';
import { CHUNG, GLSL_NHIEU, taoNgauNhien } from './chung.js';
import { taoChatLieuDong, tienTien } from './kien-truc.js';
import { taoDaNgoc } from './dai-thien-van.js';
import { BO_CUC, doCao, kcHo, hinhDa, taoChatLieuDaTang, TRANG } from './dat-trang.js';

const V = THREE.Vector3;
const bong = o => { o.castShadow = o.receiveShadow = true; return o; };

// Ống phóng điện: cung tròn quanh vành cửa. mau = màu khí; k = 0 là ống tắt.
function matOng() {
	return new THREE.ShaderMaterial({
		uniforms: { uTime: CHUNG.uTime },
		vertexShader: 'attribute vec4 aKhi; varying vec4 vK; varying vec3 vN, vV; varying vec2 vUv; void main(){ vK = aKhi; vUv = uv; vec4 p = modelMatrix * vec4(position, 1.0); vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - p.xyz); gl_Position = projectionMatrix * viewMatrix * p; }',
		fragmentShader: `uniform float uTime; varying vec4 vK; varying vec3 vN, vV; varying vec2 vUv;
			${GLSL_NHIEU}
			void main(){
				float m = max(dot(normalize(vN), normalize(vV)), 0.0);
				float song = 0.75 + 0.25 * sin(vUv.x * 60.0 - uTime * 5.0 + 3.0 * nh_noise(vec3(vUv.x * 9.0, uTime * 0.8, vK.a * 3.0)));
				vec3 c = vK.rgb * (pow(m, 2.0) * 1.7 * song + 0.35) * vK.a + vec3(0.22) * pow(m, 16.0) * vK.a + vec3(0.05, 0.06, 0.08) * pow(1.0 - m, 2.0) + vec3(0.012);
				gl_FragColor = vec4(c, 1.0);
			}`
	});
}

export function taoCuaKhoa() {
	const C = BO_CUC.cua, nhom = new THREE.Group(), R = 2.55, yT = 3.55; // bán kính cửa, độ cao tâm cửa so với thềm
	const nen = doCao(C.x, C.z) + 0.55; nhom.position.set(C.x, nen, C.z);
	const huong = new V(BO_CUC.be.x - 14 - C.x, 0, BO_CUC.be.z + 30 - C.z).normalize(); nhom.rotation.y = Math.atan2(huong.x, huong.z); // mặt cửa = +z
	const T = new V(C.x, 0, C.z);
	const da = taoDaNgoc(T, { mau: 0x807d8a, bk: 6, dai: 1.7, hang: 0.62 }), thepToi = taoChatLieuDong({ gi: 0, nham: 0.34, mau: 0x55607a }), thepSang = taoChatLieuDong({ gi: 0, nham: 0.16, mau: 0xaab4c8 }), dong = taoChatLieuDong({ gi: 0.3, nham: 0.26, mau: 0xc98f42 });
	// --- vách đá ---
	const matDa = taoChatLieuDaTang(), nn = taoNgauNhien(909);
	for (const [x, y, z, rx, ry, rz, q, hat] of [[-9.0, 2.2, -2.2, 5.0, 6.6, 4.7, 0.4, 5], [9.2, 1.9, -2.4, 5.2, 5.9, 4.9, 2.1, 12], [0.3, 11.2, -3.0, 6.9, 4.0, 4.6, 1.2, 19], [0, 4.4, -6.6, 8.0, 8.4, 5.6, 0.7, 82], [-6.8, 8.6, -3.4, 4.0, 3.8, 3.8, 5.8, 89], [7.1, 8.3, -3.6, 4.2, 3.9, 3.9, 3.3, 96], [-13.6, 0.3, -3.2, 4.4, 4.3, 4.0, 3.0, 26], [14.1, 0.1, -3.7, 4.7, 3.8, 4.2, 4.4, 33], [-4.4, 11.0, -7.4, 5.2, 4.8, 4.6, 5.2, 40], [5.8, 10.0, -7.9, 5.8, 5.6, 5.2, 0.9, 47], [-7.2, -0.2, 2.1, 1.35, 1.05, 1.2, 1.1, 61], [7.7, -0.3, 1.9, 1.6, 1.2, 1.4, 3.8, 68], [9.4, -0.4, 3.8, 0.75, 0.6, 0.65, 0.2, 75]]) {
		const m = bong(new THREE.Mesh(hinhDa(hat, rx > 3 ? 5 : 4), matDa)); m.position.set(x, y, z); m.scale.set(rx, ry, rz); m.rotation.set(nn.khoang(-0.15, 0.15), q, nn.khoang(-0.15, 0.15)); nhom.add(m);
	}
	// --- khung đá quanh cửa: vòng cuốn bằng các viên đá nêm ---
	const cua = new THREE.Group(); cua.position.set(0, yT, 0.6); nhom.add(cua);
	for (let i = 0; i < 20; i++) {
		const a = i / 20 * Math.PI * 2, s = new THREE.Shape(), d = 0.148, r0 = 3.42, r1 = 4.35 + (Math.sin(a) > -0.5 ? (i % 2) * 0.22 : 0); // viên thấp sát bậc thềm thì không nhô ra
		s.moveTo(Math.cos(-d) * r0, Math.sin(-d) * r0); s.lineTo(Math.cos(-d) * r1, Math.sin(-d) * r1); s.absarc(0, 0, r1, -d, d, false); s.lineTo(Math.cos(d) * r0, Math.sin(d) * r0); s.absarc(0, 0, r0, d, -d, true);
		const m = bong(new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 1.5, bevelEnabled: true, bevelThickness: 0.07, bevelSize: 0.05, bevelSegments: 2, curveSegments: 5 }).translate(0, 0, -1.5), da)); m.rotation.z = a; cua.add(m);
	}
	// --- vành thép và chốt ---
	const xoayZ = g => g.rotateX(Math.PI / 2);
	cua.add(bong(new THREE.Mesh(xoayZ(tienTien([[2.62, -1.5], [2.62, -0.12], [2.72, 0.02], [3.0, 0.02], [3.06, -0.05], [3.3, -0.05], [3.36, 0.04], [3.46, 0.06], [3.5, -0.02], [3.5, -1.5]], 128)), thepToi)));
	cua.add(bong(new THREE.Mesh(new THREE.TorusGeometry(2.66, 0.055, 10, 120), dong)));
	const bu = new THREE.InstancedMesh(xoayZ(new THREE.CylinderGeometry(0.075, 0.085, 0.1, 6)), dong, 36), m4 = new THREE.Matrix4();
	for (let i = 0; i < 36; i++) { const a = (i + 0.5) / 36 * Math.PI * 2; bu.setMatrixAt(i, m4.makeRotationZ(a).setPosition(Math.cos(a) * 3.41, Math.sin(a) * 3.41, 0.08)); } cua.add(bong(bu));
	// sáu ống khí hiếm: heli, neon, argon, krypton, xenon, và radon (tắt)
	// màu theo bảng ở en.wikipedia.org/wiki/Gas-discharge_lamp: He trắng tới cam, Ne đỏ cam, Ar tím, Kr trắng đục tới lục, Xe trắng xám lam
	const KHI = [[1.0, 0.46, 0.20, 1.0], [1.0, 0.11, 0.02, 1.35], [0.40, 0.13, 1.0, 1.3], [0.42, 0.95, 0.52, 0.85], [0.26, 0.46, 1.0, 1.05], [0.3, 0.3, 0.3, 0.0]];
	const mO = matOng();
	KHI.forEach((k, i) => {
		const g = new THREE.TorusGeometry(3.17, 0.072, 12, 60, Math.PI / 3 - 0.24); g.rotateZ(Math.PI / 2 - i * Math.PI / 3 - (Math.PI / 3 - 0.24) / 2);
		const a = new Float32Array(g.attributes.position.count * 4); for (let j = 0; j < a.length; j += 4) a.set(k, j); g.setAttribute('aKhi', new THREE.BufferAttribute(a, 4));
		const m = new THREE.Mesh(g, mO); m.position.z = 0.07; m.userData.giu = true; cua.add(m);
		for (const s of [-1, 1]) { const t = Math.PI / 2 - i * Math.PI / 3 + s * (Math.PI / 6 - 0.10), c = new THREE.Mesh(new THREE.SphereGeometry(0.115, 14, 10), dong); c.position.set(Math.cos(t) * 3.17, Math.sin(t) * 3.17, 0.07); cua.add(bong(c)); }
	});
	// --- cánh cửa: đĩa thép nhiều bậc ---
	cua.add(bong(new THREE.Mesh(xoayZ(tienTien([[2.6, -0.5], [2.6, -0.16], [2.5, -0.10], [2.18, -0.10], [2.12, -0.02], [1.62, -0.02], [1.56, 0.07], [0.92, 0.07], [0.86, 0.15], [0.52, 0.17], [0, 0.17]], 128)), thepToi)));
	for (const [r, z, d] of [[2.34, -0.09, 0.035], [1.86, -0.01, 0.03], [1.24, 0.08, 0.03]]) cua.add(new THREE.Mesh(new THREE.TorusGeometry(r, d, 8, 110), thepSang).translateZ(z));
	// rãnh tỏa tia
	for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2, b = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.035, 0.03), thepSang); b.position.set(Math.cos(a) * 2.02, Math.sin(a) * 2.02, -0.005); b.rotation.z = a; cua.add(b); }
	// tám viên bi: đủ tám electron lớp ngoài
	for (let i = 0; i < 8; i++) { const a = (i + 0.5) / 8 * Math.PI * 2, b = new THREE.Mesh(new THREE.SphereGeometry(0.155, 24, 16), thepSang); b.position.set(Math.cos(a) * 1.24, Math.sin(a) * 1.24, 0.15); cua.add(bong(b)); const o = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.03, 8, 28), dong); o.position.set(b.position.x, b.position.y, 0.09); cua.add(o); }
	// tay quay sáu nan
	const tay = new THREE.Group(); tay.position.z = 0.42; cua.add(tay);
	tay.add(bong(new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.05, 10, 60), dong)));
	for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2, t = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.045, 0.86, 8).translate(0, 0.43, 0), dong); t.rotation.z = a; tay.add(bong(t)); const c = new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 8), thepSang); c.position.set(-Math.sin(a) * 0.9, Math.cos(a) * 0.9, 0); tay.add(bong(c)); }
	tay.add(bong(new THREE.Mesh(xoayZ(tienTien([[0, 0.16], [0.13, 0.15], [0.2, 0.08], [0.22, -0.3], [0, -0.3]], 28)), dong)));
	// lỗ khóa tối om ở giữa trục
	const lk = new THREE.Shape(); lk.absarc(0, 0.03, 0.045, -0.9, Math.PI + 0.9, false); lk.lineTo(-0.045, -0.09); lk.lineTo(0.045, -0.09); const lm = new THREE.Mesh(new THREE.ShapeGeometry(lk, 10), new THREE.MeshBasicMaterial({ color: 0x010102 })); lm.position.z = 0.165; tay.add(lm);
	// ba bản lề bên trái
	for (const y of [-1.35, 0, 1.35]) { const x = -Math.sqrt(3.0 * 3.0 - y * y), b = new THREE.Mesh(new THREE.CapsuleGeometry(0.15, 0.62, 6, 14), dong); b.position.set(x + 0.05, y, 0.16); cua.add(bong(b)); const t = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.2, 0.09), thepSang); t.position.set(x + 0.58, y, 0.06); cua.add(bong(t)); }
	// --- thềm, bậc, hai trụ đá ---
	for (const [w, y, d, z] of [[7.6, -0.18, 2.6, 1.7], [8.6, -0.50, 3.8, 2.1], [9.6, -0.82, 5.0, 2.5]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, 0.36, d), da); b.position.set(0, y, z); nhom.add(bong(b)); }
	const duoi = new THREE.Mesh(new THREE.BoxGeometry(9.54, 3, 4.94), da); duoi.position.set(0, -2.4, 2.5); duoi.receiveShadow = true; nhom.add(duoi); // hẹp hơn bậc dưới cùng, để hai mặt không trùng nhau mà nhấp nháy
	for (const s of [-1, 1]) {
		const t = new THREE.Group(); t.position.set(s * 4.35, 0, 3.6); nhom.add(t);
		t.add(bong(new THREE.Mesh(tienTien([[0, -2], [0.62, -2], [0.62, 0.1], [0.5, 0.24], [0.4, 0.34], [0.34, 2.5], [0.44, 2.66], [0.52, 2.78], [0.52, 2.94], [0, 2.94]], 10), da)));
		t.add(bong(new THREE.Mesh(new THREE.IcosahedronGeometry(0.42, 1).translate(0, 3.42, 0), thepToi)));
		const v = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.028, 8, 48), dong); v.position.y = 3.42; v.rotation.set(1.2, 0.3 * s, 0); t.add(bong(v));
	}
	nhom.userData.tam = new V(0, yT, 0.6).applyEuler(nhom.rotation).add(nhom.position);
	nhom.userData.mat = huong.clone();
	return nhom;
}

// ---------- Dấu chân ----------
// Đế ủng: một ô ảnh độ cao (đen = lún). Bóng nắng trong dấu tính theo hướng mặt trời, rồi nhân vào màu đất sẵn có.
function anhDe() {
	const W = 128, H = 256, cv = document.createElement('canvas'); cv.width = W; cv.height = H; const g = cv.getContext('2d');
	g.fillStyle = '#808080'; g.fillRect(0, 0, W, H);
	const de = (k) => { g.beginPath(); g.moveTo(64 - 34 * k, 78); g.bezierCurveTo(64 - 40 * k, 20, 64 + 40 * k, 20, 64 + 36 * k, 78); g.bezierCurveTo(64 + 34 * k, 118, 64 + 24 * k, 140, 64 + 27 * k, 176); g.bezierCurveTo(64 + 34 * k, 244, 64 - 34 * k, 244, 64 - 27 * k, 176); g.bezierCurveTo(64 - 22 * k, 140, 64 - 32 * k, 118, 64 - 34 * k, 78); g.closePath(); };
	g.filter = 'blur(7px)'; de(1.28); g.fillStyle = '#a8a8a8'; g.fill(); // bụi trồi lên quanh mép
	g.filter = 'blur(2.5px)'; de(1.0); g.fillStyle = '#3c3c3c'; g.fill();
	g.filter = 'blur(2.2px)'; g.save(); de(0.94); g.clip(); g.fillStyle = '#5e5e5e'; for (let y = 40; y < 236; y += 19) g.fillRect(0, y, W, 9); g.restore();
	const t = new THREE.CanvasTexture(cv); t.anisotropy = 8; t.colorSpace = THREE.NoColorSpace; return t;
}
export function taoDauChan(duong, o = {}) {
	const cao = o.cao || doCao; // độ cao của lưới đất, để dấu chân không bị vùi
	const d = new THREE.CatmullRomCurve3(duong.map(([x, z]) => new V(x, 0, z))), dai = d.getLength(), buoc = o.buoc || 1.12, so = Math.floor(dai / buoc), nn = taoNgauNhien(o.hat || 17), ds = [];
	for (let i = 0; i < so; i++) {
		const t = (i + 0.5) / so, p = d.getPointAt(t), h = d.getTangentAt(t), s = i % 2 ? 1 : -1, x = p.x - h.z * 0.24 * s + nn.khoang(-0.03, 0.03), z = p.z + h.x * 0.24 * s + nn.khoang(-0.03, 0.03);
		if (kcHo(x, z) < 0.3) continue;
		ds.push([x, z, Math.atan2(-h.x, -h.z) + s * -0.10 + nn.khoang(-0.06, 0.06)]);
	}
	// mỗi dấu là một ô vuông nhỏ trải sát mặt đất, chia 2x4 để ôm theo chỗ gồ ghề
	const nx = 2, nz = 4, W = 0.62, H = 1.08, vi = [], uv = [], gocA = [], thu = [], cm = [];
	ds.forEach(([x, z, q], k) => {
		const c = Math.cos(q), s = Math.sin(q);
		for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) { const a = (i / nx - 0.5) * W * (k % 2 ? -1 : 1), b = (j / nz - 0.5) * H, X = x + a * c + b * s, Z = z - a * s + b * c; vi.push(X, cao(X, Z) + 0.022, Z); thu.push(k); uv.push(i / nx, 1 - j / nz); gocA.push(q, k % 2 ? -1 : 1); }
		for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const e = k * (nx + 1) * (nz + 1) + j * (nx + 1) + i; cm.push(e, e + nx + 1, e + 1, e + 1, e + nx + 1, e + nx + 2); }
	});
	const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(vi, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('aGoc', new THREE.Float32BufferAttribute(gocA, 2)); g.setAttribute('aThu', new THREE.Float32BufferAttribute(thu, 1)); g.setIndex(cm);
	const m = new THREE.Mesh(g, new THREE.ShaderMaterial({
		uniforms: { tDe: { value: anhDe() }, uSunDir: CHUNG.uSunDir, uGocPx: TRANG.uGocPx },
		vertexShader: 'attribute vec2 aGoc; varying vec2 vUv, vG; varying float vD; void main(){ vUv = uv; vG = aGoc; vec4 p = viewMatrix * modelMatrix * vec4(position, 1.0); vD = -p.z; gl_Position = projectionMatrix * p; }',
		fragmentShader: /* glsl */`
			uniform sampler2D tDe; uniform vec3 uSunDir; varying vec2 vUv, vG; varying float vD;
			void main(){
				vec2 e = vec2(1.0 / 64.0, 1.0 / 128.0);
				float h = texture2D(tDe, vUv).r;
				vec2 g = vec2(texture2D(tDe, vUv + vec2(e.x, 0.0)).r - texture2D(tDe, vUv - vec2(e.x, 0.0)).r, texture2D(tDe, vUv + vec2(0.0, e.y)).r - texture2D(tDe, vUv - vec2(0.0, e.y)).r);
				// độ dốc theo trục của dấu chân (mét/mét): sâu 5 cm
				vec2 doc = g * 0.10 / (2.0 * e * vec2(${W.toFixed(2)}, ${H.toFixed(2)})) * vec2(vG.y, -1.0);
				float c = cos(vG.x), s = sin(vG.x);
				vec3 n = normalize(vec3(-(doc.x * c + doc.y * s), 1.0, -(-doc.x * s + doc.y * c)));
				float k = (max(dot(n, uSunDir), 0.0) + 0.05) / (max(uSunDir.y, 0.0) + 0.05);
				k = mix(1.0, clamp(k, 0.2, 2.0), 0.72) * mix(1.0, 0.46, smoothstep(0.48, 0.30, h));
				vec2 b = min(vUv, 1.0 - vUv); float mo = smoothstep(0.0, 0.10, b.x) * smoothstep(0.0, 0.05, b.y) * smoothstep(70.0, 35.0, vD);
				gl_FragColor = vec4(vec3(mix(1.0, k, mo)), 1.0);
			}`,
		blending: THREE.CustomBlending, blendSrc: THREE.DstColorFactor, blendDst: THREE.ZeroFactor, blendEquation: THREE.AddEquation, depthWrite: false, transparent: true, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3
	}));
	m.renderOrder = 1; m.layers.set(1);
	// Đáy dấu chân còn đọng chút bụi phát sáng. Sáng chạy từng nhịp về phía cửa, để trong bóng tối vẫn lần theo được.
	const sang = new THREE.Mesh(g, new THREE.ShaderMaterial({
		uniforms: { tDe: { value: anhDe() }, uTime: CHUNG.uTime },
		vertexShader: 'attribute float aThu; varying vec2 vUv; varying float vD, vThu; void main(){ vUv = uv; vThu = aThu; vec4 p = viewMatrix * modelMatrix * vec4(position, 1.0); vD = -p.z; gl_Position = projectionMatrix * p; }',
		fragmentShader: /* glsl */`
			uniform sampler2D tDe; uniform float uTime; varying vec2 vUv; varying float vD, vThu;
			void main(){
				float trong = smoothstep(0.52, 0.20, texture2D(tDe, vUv).r), hao = smoothstep(0.50, 0.30, texture2D(tDe, vUv, 3.5).r) * 0.24; // hao: ánh hắt lên bụi quanh mép
				float song = 0.5 + 0.5 * sin(uTime * 1.3 - vThu * 0.55);
				vec2 b = min(vUv, 1.0 - vUv); float mo = smoothstep(0.0, 0.10, b.x) * smoothstep(0.0, 0.05, b.y) * smoothstep(90.0, 45.0, vD);
				gl_FragColor = vec4(mix(vec3(0.05, 0.13, 0.50), vec3(0.20, 0.46, 1.60), song * song) * (trong * trong + hao) * mo, 1.0);
			}`,
		blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4
	}));
	sang.renderOrder = 2; sang.layers.set(1); m.add(sang);
	return m;
}
