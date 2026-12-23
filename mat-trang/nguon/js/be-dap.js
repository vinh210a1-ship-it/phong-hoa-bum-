// Bệ đáp của con tàu Sphaera: bệ đá tròn, đài hoa năm cánh bằng đồng chờ ôm con tàu hình cầu, tháp neo và cầu lên tàu.
// Trên mặt bệ có mười ô tròn, để dành cho mười bộ phận của tàu.
import * as THREE from 'three';
import { CHUNG } from './chung.js';
import { taoChatLieuDong, quanhTruc, tienTien } from './kien-truc.js';
import { taoDaNgoc, cotDen, den } from './dai-thien-van.js';
import { BO_CUC, doCao } from './dat-trang.js';

const V = THREE.Vector3;
const bong = o => { o.castShadow = o.receiveShadow = true; return o; };
export const XANH_DAN = [0.30, 0.78, 1.35], VANG_DEN = [1.0, 0.66, 0.30];

// Đèn mốc nháy đuổi nhau: mỗi bóng có pha riêng (0..1) và màu riêng.
export function denDuoi(ds, bk = 0.2, chuKy = 3.6) {
	const g = new THREE.SphereGeometry(1, 14, 10), im = new THREE.InstancedMesh(g, new THREE.ShaderMaterial({
		uniforms: { uTime: CHUNG.uTime, uChuKy: { value: chuKy }, uManh: { value: 1 } },
		vertexShader: 'attribute vec4 aMau; varying vec4 vM; void main(){ vM = aMau; gl_Position = projectionMatrix * viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.0); }',
		fragmentShader: `uniform float uTime, uChuKy, uManh; varying vec4 vM;
			void main(){ float p = fract(uTime / uChuKy - vM.w); float s = 0.30 + 1.0 * exp(-p * 7.0) + 0.5 * exp(-(1.0 - p) * 30.0); gl_FragColor = vec4(vM.rgb * s * uManh, 1.0); }`
	}), ds.length);
	const m = new THREE.Matrix4(), a = new Float32Array(ds.length * 4);
	ds.forEach((d, i) => { im.setMatrixAt(i, m.makeScale(bk, bk, bk).setPosition(d.p)); a.set([...d.mau, d.pha], i * 4); });
	g.setAttribute('aMau', new THREE.InstancedBufferAttribute(a, 4));
	im.computeBoundingSphere(); im.userData.giu = true;
	return im;
}

// Hình khắc trên mặt bệ: vành độ, mười ô tròn, hoa la bàn, trăng lưỡi liềm ở giữa.
function anhMatBe() {
	const N = 2048, cv = document.createElement('canvas'); cv.width = cv.height = N; const g = cv.getContext('2d'); g.translate(N / 2, N / 2);
	const R = N / 2; g.strokeStyle = g.fillStyle = '#fff';
	const vong = (r, w, x = 0, y = 0) => { g.lineWidth = w; g.beginPath(); g.arc(x * R, y * R, r * R, 0, 7); g.stroke(); };
	vong(0.975, 10); vong(0.935, 4); vong(0.66, 7); vong(0.635, 3); vong(0.30, 6); vong(0.275, 2.5);
	for (let i = 0; i < 180; i++) { const a = i / 180 * Math.PI * 2, d = i % 18 === 0 ? 0 : i % 9 === 0 ? 0.012 : 0.024; g.lineWidth = i % 9 ? 2.5 : 6; g.beginPath(); g.moveTo(Math.cos(a) * (0.935 + d) * R, Math.sin(a) * (0.935 + d) * R); g.lineTo(Math.cos(a) * 0.975 * R, Math.sin(a) * 0.975 * R); g.stroke(); }
	for (let i = 0; i < 10; i++) {
		const a = (i + 0.5) / 10 * Math.PI * 2, x = Math.cos(a) * 0.80, y = Math.sin(a) * 0.80;
		vong(0.105, 7, x, y); vong(0.086, 2.5, x, y);
		// ký hiệu trong ô: đa giác tăng dần số cạnh, chưa sáng cho tới khi có bộ phận tàu
		g.save(); g.translate(x * R, y * R); g.rotate(a + Math.PI / 2); g.lineWidth = 4; const c = 3 + (i % 5), b = i < 5 ? 1 : 2; g.beginPath();
		for (let k = 0; k <= c; k++) { const t = k * b / c * Math.PI * 2 - Math.PI / 2; g[k ? 'lineTo' : 'moveTo'](Math.cos(t) * 0.058 * R, Math.sin(t) * 0.058 * R); } g.stroke(); g.restore();
		const a2 = i / 10 * Math.PI * 2; g.lineWidth = 3; g.beginPath(); g.moveTo(Math.cos(a2) * 0.30 * R, Math.sin(a2) * 0.30 * R); g.lineTo(Math.cos(a2) * 0.635 * R, Math.sin(a2) * 0.635 * R); g.stroke();
	}
	for (let i = 0; i < 20; i++) { const a = i / 20 * Math.PI * 2, d = i % 2 ? 0.10 : 0.23, w = i % 2 ? 0.05 : 0.075; g.lineWidth = 3.5; g.beginPath(); g.moveTo(Math.cos(a - w) * 0.32 * R, Math.sin(a - w) * 0.32 * R); g.lineTo(Math.cos(a) * (0.34 + d) * R, Math.sin(a) * (0.34 + d) * R); g.lineTo(Math.cos(a + w) * 0.32 * R, Math.sin(a + w) * 0.32 * R); g.stroke(); }
	g.beginPath(); g.arc(0, 0, 0.19 * R, 0.7715, Math.PI * 2 - 0.7715); g.arc(0.085 * R, 0, 0.142 * R, Math.PI * 2 - 1.2021, 1.2021, true); g.closePath(); g.fill(); // hai cung gặp nhau đúng ở hai đầu nhọn
	const t = new THREE.CanvasTexture(cv); t.anisotropy = 8; return t;
}

// Hoa văn chạm nổi trên cánh: dây leo cuộn hai bên gân giữa. Trắng = nổi, đen = chìm.
function anhCanhHoa() {
	const W = 2048, H = 512, cv = document.createElement('canvas'); cv.width = W; cv.height = H; const g = cv.getContext('2d'); g.fillStyle = '#777'; g.fillRect(0, 0, W, H); g.lineCap = g.lineJoin = 'round';
	const DAI = 9.6, RONG = 1.75, X = m => m / DAI * W, Y = m => H / 2 + m / RONG * H; // đổi mét trên cánh ra điểm ảnh
	const net = (ds, w) => { for (const [k, mau] of [[2.0, '#5a5a5a'], [1.25, '#9d9d9d'], [0.7, '#d5d5d5'], [0.28, '#fff']]) { g.strokeStyle = mau; g.lineWidth = Math.max(1.2, w * k * (W / DAI)); g.beginPath(); ds.forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](X(x), Y(y))); g.stroke(); } };
	const la = (x, y, q, l) => { g.save(); g.translate(X(x), Y(y)); g.scale(W / DAI, H / RONG); g.rotate(q); for (const [k, mau] of [[1.25, '#5a5a5a'], [1, '#b5b5b5'], [0.6, '#e8e8e8']]) { g.fillStyle = mau; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(l * 0.45, l * 0.30 * k, l, 0); g.quadraticCurveTo(l * 0.45, -l * 0.30 * k, 0, 0); g.fill(); } g.restore(); };
	for (let i = 0; i < 9; i++) for (const s of [-1, 1]) {
		const x0 = 0.75 + i * 0.93, w = 0.46 * Math.sin(Math.PI * Math.min(1, 0.2 + i / 9 * 0.84)) + 0.10, cx = x0 + 0.52, cy = s * (0.12 + w * 0.62), R = w * 0.50, ds = [];
		// cuống nối tiếp tuyến vào vòng xoáy (đường cong Hermite)
		const q0 = Math.PI - s * 0.35, bx = cx + Math.cos(q0) * R, by = cy + Math.sin(q0) * R, kc = Math.hypot(bx - x0, by - s * 0.03);
		for (let k = 0; k <= 18; k++) { const u = k / 18, u2 = u * u, u3 = u2 * u, h1 = 2 * u3 - 3 * u2 + 1, h2 = u3 - 2 * u2 + u, h3 = 1 - h1, h4 = u3 - u2; ds.push([h1 * x0 + h2 * kc * 1.1 + h3 * bx + h4 * kc * 0.34, h1 * s * 0.03 + h3 * by + h4 * kc * 0.94 * s]); }
		for (let k = 0; k <= 70; k++) { const u = k / 70, q = Math.PI + s * -1 * (0.35 + u * 10.2), r = R * (1 - 0.86 * u); ds.push([cx + Math.cos(q) * r, cy + Math.sin(q) * r]); }
		net(ds, 0.030); la(x0 + 0.20, s * 0.10, s * 0.75, 0.26 + w * 0.3); la(cx + R * 0.9, cy - s * R * 0.2, s * -0.35, 0.24 + w * 0.25);
	}
	for (const s of [-1, 1]) net([[0.1, s * 0.80], [9.5, s * 0.80]], 0.028);
	// đổi độ cao thành hướng mặt (ảnh pháp tuyến), để ánh sáng bắt vào từng nét chạm
	const A = g.getImageData(0, 0, W, H), D = A.data, cao = new Float32Array(W * H), NOI = 0.030; for (let i = 0; i < cao.length; i++) cao[i] = D[i * 4] / 255 * NOI;
	for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
		const i = y * W + x, dx = (cao[y * W + Math.min(W - 1, x + 1)] - cao[y * W + Math.max(0, x - 1)]) / (2 * DAI / W), dy = (cao[Math.max(0, y - 1) * W + x] - cao[Math.min(H - 1, y + 1) * W + x]) / (2 * RONG / H), l = 1 / Math.hypot(dx, dy, 1);
		D[i * 4] = 127.5 * (1 - dx * l); D[i * 4 + 1] = 127.5 * (1 - dy * l); D[i * 4 + 2] = 127.5 * (1 + l);
	}
	g.putImageData(A, 0, 0);
	const t = new THREE.CanvasTexture(cv); t.anisotropy = 8; return t;
}

export function taoBeDap() {
	const B = BO_CUC.be, nhom = new THREE.Group(); nhom.position.set(B.x, B.y, B.z); // y = 0 là mặt bệ
	const T = new V(B.x, 0, B.z);
	const dong = taoChatLieuDong({ gi: 0.36, nham: 0.3 }), dongSang = taoChatLieuDong({ gi: 0.08, nham: 0.2, mau: 0xe0ab52 }), dongDo = taoChatLieuDong({ gi: 0.4, nham: 0.32, mau: 0xb8693c });
	const da = taoDaNgoc(T, { mau: 0xa5a2ae, bk: 9, dai: 1.8, hang: 0.55 }), daToi = taoDaNgoc(T, { mau: 0x84818d, bk: 10, dai: 1.6, hang: 0.5 });
	const h = new V(BO_CUC.may.x - B.x, 0, BO_CUC.may.z - B.z).normalize(), gocH = Math.atan2(h.z, h.x); // hướng về phía người xem
	const o = (a, r, y = 0) => new V(Math.cos(gocH + a) * r, y, Math.sin(gocH + a) * r); // điểm quanh trục, a tính từ hướng người xem

	// --- thân bệ ---
	nhom.add(bong(new THREE.Mesh(tienTien([[11.0, -8], [10.9, -2.2], [10.5, -1.95], [10.5, -1.3], [10.0, -1.2], [9.9, -0.42]], 128), daToi)));
	nhom.add(bong(new THREE.Mesh(tienTien([[9.9, -0.42], [10.12, -0.36], [10.16, -0.1], [10.0, 0.02], [9.62, 0.04], [9.6, 0]], 128), dongSang)));
	nhom.add(bong(new THREE.Mesh(tienTien([[9.62, 0], [0, 0.005]], 96), da)));
	quanhTruc(nhom, new THREE.SphereGeometry(0.075, 8, 6), dong, 80, 10.13, -0.23, 0);
	quanhTruc(nhom, new THREE.BoxGeometry(0.5, 0.85, 0.3), dong, 40, 10.05, -0.85, 0.5);
	const matKhac = new THREE.MeshBasicMaterial({ map: anhMatBe(), color: new THREE.Color(0.13, 0.46, 1.0).multiplyScalar(1.35), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, side: THREE.DoubleSide });
	const khac = new THREE.Mesh(new THREE.CircleGeometry(9.5, 96).rotateX(-Math.PI / 2), matKhac); khac.position.y = 0.03; khac.rotation.y = -gocH + Math.PI / 2; nhom.add(khac);

	// --- đài hoa năm cánh: hai cánh trước, hai cánh bên, một cánh sau ---
	const dsDen = [], dongKhac = taoChatLieuDong({ gi: 0.10, nham: 0.26, mau: 0xc9933f }); dongKhac.normalMap = anhCanhHoa();
	// sống cánh trong mặt phẳng đứng qua trục (x = ra ngoài)
	const song = new THREE.CatmullRomCurve3([[4.1, 0], [5.6, 0.45], [6.9, 1.7], [7.55, 3.5], [7.35, 5.3], [6.6, 6.9], [6.15, 7.7]].map(([x, y]) => new V(x, y, 0)));
	const rongC = t => 0.16 + 0.74 * Math.pow(Math.sin(Math.PI * Math.min(1, 0.16 + t * 0.86)), 1.2), dayC = t => 0.13 * (1 - 0.65 * t);
	// điểm trên cánh: t dọc, s ngang (-1..1), k = 1 mặt trong, -1 mặt ngoài; cánh khum vào trong như cánh hoa thật
	const diemC = (t, s, k, noi = 0) => { const p = song.getPointAt(Math.min(1, Math.max(0, t))), tt = song.getTangentAt(Math.min(1, Math.max(0, t))), w = rongC(t), lech = 0.30 * w * s * s + k * (dayC(t) * (1 - s * s) + noi); return new V(p.x - tt.y * lech, p.y + tt.x * lech, s * w); };
	const matC = k => { // một mặt cánh, pháp tuyến mượt
		const n = 56, m = 12, vi = [], uv = [], cm = [];
		for (let j = 0; j <= n; j++) for (let i = 0; i <= m; i++) { const s = -1 + 2 * i / m, q = diemC(j / n, s, k); vi.push(q.x, q.y, q.z); uv.push(j / n, i / m); }
		for (let j = 0; j < n; j++) for (let i = 0; i < m; i++) { const x = j * (m + 1) + i, y = x + m + 1; if (k > 0) cm.push(x, y, x + 1, x + 1, y, y + 1); else cm.push(x, x + 1, y, x + 1, y + 1, y); }
		const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(vi, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(cm); g.computeVertexNormals(); return g;
	};
	const gan = (f, r0, r1, n = 40, canhO = 7) => { // gân nổi: ống thon dần theo đường f(u)
		const c = new THREE.CatmullRomCurve3(Array.from({ length: 16 }, (_, i) => f(i / 15))), g = new THREE.TubeGeometry(c, n, 1, canhO, false), p = g.attributes.position, q = g.attributes.normal;
		for (let i = 0; i < p.count; i++) { const u = Math.floor(i / (canhO + 1)) / n, o2 = c.getPointAt(Math.min(1, u)), r = r0 + (r1 - r0) * u; p.setXYZ(i, o2.x + q.getX(i) * r, o2.y + q.getY(i) * r, o2.z + q.getZ(i) * r); } return g;
	};
	const hinhC = { trong: matC(1), ngoai: matC(-1), mep: [-1, 1].map(s => gan(u => diemC(u, s, 0), 0.062, 0.046, 60, 8)), song: gan(u => diemC(0.02 + 0.97 * u, 0, -1, 0.02), 0.105, 0.04, 60, 9), songTrong: gan(u => diemC(0.05 + 0.92 * u, 0, 1, 0.01), 0.055, 0.022, 60, 7), nhanh: [] };
	for (let i = 0; i < 6; i++) for (const s of [-1, 1]) hinhC.nhanh.push(gan(u => diemC(0.10 + i * 0.125 + 0.13 * Math.pow(u, 1.5), s * (0.04 + 0.92 * u), -1, 0.012), 0.048, 0.018, 16, 6));
	const taiBL = (() => { const s = new THREE.Shape(); s.moveTo(-0.82, -0.32); s.lineTo(0.82, -0.32); s.quadraticCurveTo(0.78, 0.02, 0.45, 0.26); s.absarc(0, 0.32, 0.46, -0.1, Math.PI + 0.1, false); s.quadraticCurveTo(-0.78, 0.02, -0.82, -0.32); return new THREE.ExtrudeGeometry(s, { depth: 0.14, bevelEnabled: true, bevelSize: 0.035, bevelThickness: 0.035, bevelSegments: 2, curveSegments: 16 }); })();
	for (let i = 0; i < 5; i++) {
		const a = (i + 0.5) / 5 * Math.PI * 2, canhHoa = new THREE.Group(); canhHoa.rotation.y = -(gocH + a); nhom.add(canhHoa);
		const them = (g, m, x = 0, y = 0, z = 0) => { const k = bong(new THREE.Mesh(g, m)); k.position.set(x, y, z); canhHoa.add(k); return k; };
		them(hinhC.trong, dongKhac); them(hinhC.ngoai, dongKhac); hinhC.mep.forEach(g => them(g, dongSang)); them(hinhC.song, dongDo); them(hinhC.songTrong, dongDo); hinhC.nhanh.forEach(g => them(g, dongSang));
		// gốc cánh: trục bản lề giữa hai tai đồng bo tròn, bắt bu lông xuống mặt bệ
		them(new THREE.CylinderGeometry(0.34, 0.34, 1.72, 28).rotateX(Math.PI / 2), dongDo, 4.35, 0.36, 0); them(new THREE.CylinderGeometry(0.15, 0.15, 2.36, 16).rotateX(Math.PI / 2), dongSang, 4.35, 0.36, 0);
		for (const s of [-1, 1]) {
			them(taiBL, dongSang, 4.35, 0.04, s * 0.96 - 0.07); them(new THREE.CylinderGeometry(0.24, 0.24, 0.06, 6).rotateX(Math.PI / 2), dongDo, 4.35, 0.36, s * 1.14);
			them(new THREE.BoxGeometry(1.9, 0.07, 0.5), dong, 4.35, 0.035, s * 1.12); for (const x of [-0.78, 0.78]) them(new THREE.CylinderGeometry(0.085, 0.085, 0.09, 6), dongSang, 4.35 + x, 0.11, s * 1.24);
			for (const z of [0.3, 0.62]) them(new THREE.TorusGeometry(0.35, 0.035, 6, 28), dongSang, 4.35, 0.36, s * z);
		}
		// pít tông đẩy cánh từ phía sau
		const p0 = new V(8.6, 0.12, 0), p1 = diemC(0.36, 0, -1, 0.08), d = p1.clone().sub(p0), lt = d.length(), qq = new THREE.Quaternion().setFromUnitVectors(new V(0, 1, 0), d.normalize());
		for (const [r, u0, u1, m] of [[0.15, 0, 0.58, dongSang], [0.19, 0.53, 0.60, dongDo], [0.19, 0.0, 0.07, dongDo], [0.085, 0.55, 1, dong]]) them(new THREE.CylinderGeometry(r, r, lt * (u1 - u0), 16), m).position.copy(p0).addScaledVector(d, lt * (u0 + u1) / 2), canhHoa.children[canhHoa.children.length - 1].quaternion.copy(qq);
		them(new THREE.SphereGeometry(0.17, 16, 12), dongDo).position.copy(p1); them(tienTien([[0.46, -0.12], [0.46, 0.0], [0.32, 0.08], [0.24, 0.2], [0, 0.24]], 24), dongDo, 8.6, 0, 0);
		// vòng đệm đỡ thân tàu và nụ đèn ở ngọn cánh
		const dem = diemC(0.60, 0, 1, 0.10); them(new THREE.TorusGeometry(0.34, 0.10, 10, 32).rotateY(Math.PI / 2), dongDo).position.copy(dem); them(new THREE.SphereGeometry(0.2, 18, 12), dongSang).position.copy(dem);
		them(tienTien([[0, -0.2], [0.17, -0.12], [0.2, 0.02], [0.1, 0.1], [0.24, 0.2], [0.24, 0.26], [0, 0.26]], 24), dongSang, 6.13, 7.75, 0);
		dsDen.push({ p: o(a, 6.13, 8.2), mau: VANG_DEN.map(v => v * 5.5), pha: i / 5 });
	}
	// mười mốc sáng quanh vành, chạy đuổi vào tâm
	for (let i = 0; i < 10; i++) { const a = (i + 0.5) / 10 * Math.PI * 2, p = o(a, 9.86, 0.16); dsDen.push({ p, mau: XANH_DAN.map(v => v * 3.6), pha: (i % 5) / 5 }); }
	nhom.add(denDuoi(dsDen, 0.19));

	// --- tháp neo: giàn đồng bốn chân, đài quan sát nhỏ, cầu lên tàu ---
	const thap = new THREE.Group(); thap.position.copy(o(1.35, 12.6, -2.4)); thap.rotation.y = -(gocH + 1.35) + Math.PI; nhom.add(thap); // +x quay vào bệ
	thap.add(bong(new THREE.Mesh(tienTien([[0, -5], [2.3, -5], [2.2, 0.3], [2.0, 0.5], [0, 0.5]], 40), daToi)));
	const H = 14, chan = (k, y) => { const r = 1.45 * Math.pow(1 - y / (H + 7), 1.6) + 0.18, a = k * Math.PI / 2 + Math.PI / 4; return new V(Math.cos(a) * r, y + 0.5, Math.sin(a) * r); };
	const thanh = (a, b, r, m) => { const d = b.clone().sub(a), t = new THREE.Mesh(new THREE.CylinderGeometry(r, r, d.length(), 6), m); t.position.copy(a).addScaledVector(d, 0.5); t.quaternion.setFromUnitVectors(new V(0, 1, 0), d.normalize()); thap.add(bong(t)); };
	const tang = [0, 2.6, 5, 7.2, 9.2, 11, 12.6, H];
	for (let j = 0; j < tang.length - 1; j++) for (let k = 0; k < 4; k++) {
		const a = chan(k, tang[j]), b = chan(k, tang[j + 1]), c = chan((k + 1) % 4, tang[j]), d = chan((k + 1) % 4, tang[j + 1]);
		thanh(a, b, 0.085, dongSang); thanh(b, d, 0.05, dong); thanh(a, d, 0.035, dong); thanh(c, b, 0.035, dong);
	}
	thap.add(bong(new THREE.Mesh(tienTien([[0.35, H + 0.2], [1.25, H + 0.5], [1.35, H + 0.62], [1.35, H + 0.74], [0, H + 0.74]], 32), dongSang)));
	const lc = new THREE.Mesh(new THREE.TorusGeometry(1.28, 0.04, 6, 40).rotateX(Math.PI / 2), dongSang); lc.position.y = H + 1.55; thap.add(lc); quanhTruc(thap, new THREE.CylinderGeometry(0.025, 0.025, 0.8, 5), dong, 14, 1.28, H + 1.15, 0);
	quanhTruc(thap, new THREE.CylinderGeometry(0.045, 0.045, 1.7, 6), dong, 6, 0.62, H + 1.6, 0);
	const hd = den(VANG_DEN, 7), qc = new THREE.Mesh(new THREE.SphereGeometry(0.42, 18, 12), hd); qc.position.y = H + 1.55; thap.add(qc);
	thap.add(bong(new THREE.Mesh(tienTien([[0.95, H + 2.4], [0.9, H + 2.55], [0.45, H + 3.1], [0.12, H + 3.9], [0.05, H + 4.7], [0, H + 4.7]], 28), dongDo)));
	// cầu lên tàu: vươn vào giữa bệ, dừng cách tâm 5 m
	const yC = 7.0, cau = new THREE.Group(); cau.position.y = yC; thap.add(cau);
	const san = new THREE.Mesh(new THREE.BoxGeometry(7.0, 0.1, 1.15), dongDo); san.position.set(4.1, 0, 0); cau.add(bong(san));
	for (const s of [-1, 1]) {
		for (const [y, r] of [[-0.12, 0.07], [0.98, 0.045]]) { const t = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 7.0, 8).rotateZ(Math.PI / 2), dongSang); t.position.set(4.1, y, s * 0.58); cau.add(bong(t)); }
		for (let i = 0; i <= 10; i++) { const t = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.95, 5), dong); t.position.set(0.75 + i * 0.67, 0.5, s * 0.58); cau.add(t); }
		const d = new V(7.2, 1.0, s * 0.58), e = new V(0.35, 5.2, s * 0.3), l = d.clone().sub(e), c = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, l.length(), 5), dong); c.position.copy(e).addScaledVector(l, 0.5); c.quaternion.setFromUnitVectors(new V(0, 1, 0), l.normalize()); cau.add(c);
	}

	// --- bậc lên bệ (phía đài thiên văn và phía cánh cửa) ---
	for (const a of [-0.95, 2.15]) for (let i = 0; i < 9; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.34, 3.2), daToi), p = o(a, 10.15 + i * 0.5, -0.2 - i * 0.32); b.position.copy(p); b.rotation.y = -(gocH + a); nhom.add(bong(b)); }
	nhom.userData.khac = matKhac;
	return nhom;
}

// Đường đèn ven hồ nối bệ đáp với đài thiên văn.
export function taoDuongDen() {
	const nhom = new THREE.Group(), dong = taoChatLieuDong({ gi: 0.12, nham: 0.24, mau: 0xdca550 }), da = taoDaNgoc(new V(BO_CUC.be.x, 0, BO_CUC.be.z), { mau: 0x9a97a2, bk: 3, dai: 1, hang: 0.5 }), sang = den([1.0, 0.68, 0.34], 6);
	const d = new THREE.CatmullRomCurve3(BO_CUC.duong.map(([x, z]) => new V(x, 0, z))), dai = d.getLength(), so = Math.round(dai / 1.25);
	for (let i = 0; i <= so; i++) { const p = d.getPointAt(i / so); const y = Math.max(doCao(p.x, p.z), 0.05), k = new THREE.Mesh(tienTien([[0.52, -1.2], [0.52, 0.06], [0.46, 0.12], [0, 0.12]], 22), da); k.position.set(p.x + (i % 2 ? 0.12 : -0.12), y, p.z); k.rotation.y = i; nhom.add(bong(k)); }
	const sd = 6; for (let i = 0; i < sd; i++) { const t = (i + 0.5) / sd, p = d.getPointAt(t), n = d.getTangentAt(t), s = i % 2 ? 1 : -1, x = p.x - n.z * 1.25 * s, z = p.z + n.x * 1.25 * s; const c = cotDen(dong, sang, 2.7); c.position.set(x, doCao(x, z) - 0.05, z); nhom.add(c); }
	return nhom;
}
