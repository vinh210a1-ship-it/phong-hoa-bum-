// Đài thiên văn bằng đồng trên mỏm đá, bệ và Thỏ Ngọc máy giã thuốc, cột đèn, đá kê bước qua hồ.
import * as THREE from 'three';
import { taoNgauNhien, CHUNG, GLSL_NHIEU } from './chung.js';
import { VAN, GLSL_DOC_KHOI } from './van-san.js';
import { taoChatLieuDong, chatLieuCuaSo, hinhCuaVom, khungCuaVom, quanhTruc, tienTien } from './kien-truc.js';
import { taoChatLieuBac } from './cay-bac.js';
import { BO_CUC, doCao } from './dat-trang.js';

const V = THREE.Vector3;
const bong = o => { o.castShadow = o.receiveShadow = true; return o; };

// Đá trắng xám mài nhẵn, xếp hàng, mạch mảnh.
export function taoDaNgoc(tam, o = {}) {
	const m = new THREE.MeshStandardMaterial({ color: o.mau || 0xb9b6bd, roughness: 0.62, metalness: 0 });
	const cao = (o.hang || 0.7).toFixed(3), dai = (o.dai || 1.5).toFixed(3), bk = (o.bk || 8).toFixed(3);
	m.onBeforeCompile = s => {
		Object.assign(s.uniforms, CHUNG, VAN);
		s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vDW, vDN;')
			.replace('#include <project_vertex>', `#include <project_vertex>
				{ mat4 dm = modelMatrix;
				#ifdef USE_INSTANCING
				dm = modelMatrix * instanceMatrix;
				#endif
				vDW = (dm * vec4(transformed, 1.0)).xyz; vDN = normalize(mat3(dm) * objectNormal); }`);
		s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vDW, vDN; ${GLSL_NHIEU}\n${GLSL_DOC_KHOI}`)
			.replace('#include <map_fragment>', `
				float vanD = vs_may(vDW * vec3(0.9, 1.6, 0.9));
				float soi = pow(1.0 - abs(vs_don(vDW * 0.55 + vanD * 1.6)), 12.0);
				diffuseColor.rgb *= 0.86 + 0.34 * vanD - 0.22 * soi;
				if (abs(vDN.y) < 0.6) {
					float hang = vDW.y / ${cao}; float lech = mod(floor(hang), 2.0) * 0.5;
					float goc = atan(vDW.z - (${tam.z.toFixed(3)}), vDW.x - (${tam.x.toFixed(3)})) * ${bk} / ${dai} + lech;
					vec2 q = vec2(fract(goc), fract(hang));
					vec2 w = max(fwidth(vec2(goc, hang)), vec2(1e-4));
					float mach = min(min(q.x, 1.0 - q.x) * ${dai}, min(q.y, 1.0 - q.y) * ${cao});
					float mo = clamp(max(w.x, w.y) * 2.5, 0.0, 1.0);
					diffuseColor.rgb *= mix(mix(0.42, 1.0, smoothstep(0.012, 0.045, mach)), 0.95, mo) * (0.92 + 0.16 * nh_hash12(floor(vec2(goc, hang))) * (1.0 - mo));
				}`);
	};
	m.customProgramCacheKey = () => 'da-ngoc' + [tam.x, tam.z, cao, dai, bk].join('_');
	return m;
}

const den = (mau, k) => { const m = new THREE.MeshBasicMaterial({ color: new THREE.Color(...mau).multiplyScalar(k) }); m.userData.den = { mau, k }; return m; };

// Cột đèn: thân đồng thanh, lồng kính, lõi ấm.
function cotDen(dong, matDen, cao = 2.6) {
	const n = new THREE.Group();
	n.add(bong(new THREE.Mesh(tienTien([[0, 0], [0.24, 0], [0.24, 0.1], [0.12, 0.22], [0.07, 0.5], [0.06, cao - 0.6], [0.13, cao - 0.5], [0.06, cao - 0.42], [0.06, cao - 0.1], [0.2, cao], [0, cao]], 14), dong)));
	const l = new THREE.Mesh(new THREE.SphereGeometry(0.15, 14, 10), matDen); l.position.y = cao + 0.24; n.add(l);
	for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2; const g = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.5, 5), dong); g.position.set(Math.cos(a) * 0.19, cao + 0.25, Math.sin(a) * 0.19); n.add(g); }
	n.add(bong(new THREE.Mesh(tienTien([[0.26, cao + 0.5], [0.24, cao + 0.54], [0.1, cao + 0.68], [0.03, cao + 0.86], [0, cao + 0.86]], 14), dong)));
	return n;
}

export function taoDaiThienVan() {
	const B = BO_CUC.dai, nhom = new THREE.Group();
	nhom.position.set(B.x, B.y, B.z);
	const T = new V(B.x, 0, B.z);
	const dong = taoChatLieuDong({ gi: 0.42, nham: 0.3 }), dongSang = taoChatLieuDong({ gi: 0.08, nham: 0.2, mau: 0xe0ab52 }), dongDo = taoChatLieuDong({ gi: 0.5, nham: 0.34, mau: 0xb8693c });
	const da = taoDaNgoc(T, { bk: 9 }), daToi = taoDaNgoc(T, { mau: 0x8d8a94, bk: 12, hang: 0.45 });
	const kinh = chatLieuCuaSo(new THREE.Color(1.0, 0.66, 0.30));
	const den1 = den([1.0, 0.68, 0.34], 6);
	// hướng: h = về phía người xem, p = sang phải màn hình
	const h = new V(BO_CUC.may.x - B.x, 0, BO_CUC.may.z - B.z).normalize(), p = new V(-h.z, 0, h.x).multiplyScalar(-1);
	const gocH = Math.atan2(h.z, h.x);

	// --- nền tròn nhiều bậc ---
	nhom.add(bong(new THREE.Mesh(tienTien([[0, -8], [13.6, -8], [13.45, -4.6], [13.2, -4.4], [13.2, 0.1], [12.9, 0.25], [12.4, 0.25], [12.4, 0.65], [11.9, 0.7], [11.6, 0.7], [11.6, 1.1], [11.2, 1.18], [0, 1.18]], 128), daToi)));
	nhom.add(bong(new THREE.Mesh(tienTien([[11.28, 1.16], [11.34, 1.3], [11.1, 1.32], [11.06, 1.18]], 128), dongSang)));
	// --- thân trống ---
	nhom.add(bong(new THREE.Mesh(tienTien([[9.3, 1.1], [9.3, 1.6], [9.0, 1.85], [8.75, 1.95], [8.6, 7.6]], 128), da)));
	const kinhG = hinhCuaVom(1.7, 3.7); kinhG.translate(0, 0, 0.04);
	const khungG = khungCuaVom(1.7, 3.7, 0.24, 0.3); khungG.translate(0, 0, -0.12);
	quanhTruc(nhom, kinhG, kinh, 14, 8.73, 2.5, 0.5); /* nhô ra khỏi tường, nếu không bụng tường lòi qua kính */ quanhTruc(nhom, khungG, dong, 14, 8.62, 2.5, 0.5);
	const tru = new THREE.CylinderGeometry(0.3, 0.36, 5.5, 14).translate(0, 2.75, 0);
	quanhTruc(nhom, tru, dong, 14, 9.0, 1.9, 0);
	const mu = new THREE.BoxGeometry(0.95, 0.35, 0.75); quanhTruc(nhom, mu, dongSang, 14, 8.98, 7.45, 0); quanhTruc(nhom, mu.clone(), dongSang, 14, 9.02, 2.02, 0);
	nhom.add(bong(new THREE.Mesh(tienTien([[8.5, 7.55], [9.6, 7.7], [9.9, 8.0], [9.9, 8.25], [9.5, 8.4], [0, 8.4]], 128), da)));
	// lan can ban công
	const con = new THREE.LatheGeometry([[0, 0], [0.09, 0], [0.09, 0.07], [0.045, 0.14], [0.1, 0.38], [0.045, 0.64], [0.045, 0.8], [0.09, 0.86], [0, 0.88]].map(([a, b]) => new THREE.Vector2(a, b)), 8);
	quanhTruc(nhom, con, dong, 72, 9.62, 8.4, 0);
	const tay = new THREE.Mesh(new THREE.TorusGeometry(9.62, 0.075, 8, 160), dongSang); tay.rotation.x = Math.PI / 2; tay.position.y = 9.32; nhom.add(bong(tay));
	// vành răng cưa cho mái xoay
	nhom.add(bong(new THREE.Mesh(tienTien([[8.35, 8.4], [8.35, 8.95], [8.7, 9.0], [8.7, 9.3], [8.2, 9.4]], 128), dongDo)));
	quanhTruc(nhom, new THREE.BoxGeometry(0.34, 0.36, 0.34), dongSang, 96, 8.78, 8.72, 0);

	// --- mái vòm có khe mở, kính thiên văn thò ra ---
	const R = 8.15, W = 1.55, mai = new THREE.Group();
	mai.position.y = 9.35; nhom.add(mai);
	const manh = (b0, b1, a0, a1, nb, na, r = R) => { // mảnh vỏ cầu: b = góc lệch khỏi mặt khe, a = góc dọc khe
		const vi = [], cm = [];
		for (let i = 0; i <= nb; i++) for (let j = 0; j <= na; j++) {
			const b = b0 + (b1 - b0) * i / nb, a = a0 + (a1 - a0) * j / na;
			vi.push(r * Math.cos(b) * Math.cos(a), r * Math.cos(b) * Math.sin(a), r * Math.sin(b));
		}
		for (let i = 0; i < nb; i++) for (let j = 0; j < na; j++) { const x = i * (na + 1) + j; cm.push(x, x + 1, x + na + 1, x + na + 1, x + 1, x + na + 2); }
		const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(vi, 3)); g.setIndex(cm);
		g.setAttribute('normal', new THREE.Float32BufferAttribute(vi.map(v => v / r), 3));
		return g;
	};
	const bk0 = Math.asin(W / R), maiMat = taoChatLieuDong({ gi: 0.34, nham: 0.26, mau: 0xd39a48 }); maiMat.side = THREE.DoubleSide;
	for (const g of [manh(bk0, Math.PI / 2, 0, Math.PI, 40, 72), manh(-Math.PI / 2, -bk0, 0, Math.PI, 40, 72), manh(-bk0, bk0, Math.PI * 0.60, Math.PI, 4, 30)]) mai.add(bong(new THREE.Mesh(g, maiMat)));
	const trong = new THREE.Mesh(new THREE.SphereGeometry(R - 0.35, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2), den([1.0, 0.60, 0.26], 1.5)); trong.material.side = THREE.BackSide; mai.add(trong);
	// gân mái và ray hai mép khe
	const cung = (b, a0, a1, r, day) => { const d = []; for (let j = 0; j <= 40; j++) { const a = a0 + (a1 - a0) * j / 40; d.push(new V(r * Math.cos(b) * Math.cos(a), r * Math.cos(b) * Math.sin(a), r * Math.sin(b))); } return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(d), 64, day, 7, false); };
	for (const s of [-1, 1]) mai.add(bong(new THREE.Mesh(cung(s * bk0, 0, Math.PI, R + 0.07, 0.17), dongSang)));
	for (let k = 0; k < 20; k++) {
		const a = k / 20 * Math.PI * 2; if (Math.abs(Math.sin(a)) * R < W + 0.7 && Math.cos(a) > 0) continue;
		const d = []; for (let j = 0; j <= 24; j++) { const e = j / 24 * Math.PI * 0.44; d.push(new V((R + 0.05) * Math.cos(e) * Math.cos(a), (R + 0.05) * Math.sin(e), (R + 0.05) * Math.cos(e) * Math.sin(a))); }
		mai.add(bong(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(d), 36, 0.09, 6, false), dongSang)));
	}
	for (const e of [0.42, 0.86]) { const v = new THREE.Mesh(new THREE.TorusGeometry((R + 0.05) * Math.cos(e), 0.07, 6, 96, Math.PI * 1.72), dongSang); v.rotation.set(Math.PI / 2, 0, 0.44); v.position.y = (R + 0.05) * Math.sin(e); mai.add(v); }
	// ống kính: chĩa sang trái, lên cao, cắt ngang nền trời trong khung hình đầu
	const huongKinh = new V(Math.sin(-62 * Math.PI / 180), 0, -Math.cos(-62 * Math.PI / 180));
	mai.rotation.y = -Math.atan2(huongKinh.z, huongKinh.x);
	const ongKinh = new THREE.Group(); ongKinh.position.y = 1.2; ongKinh.rotation.z = 36 * Math.PI / 180; mai.add(ongKinh);
	const doc = g => g.rotateZ(-Math.PI / 2); // trục y -> trục x
	ongKinh.add(bong(new THREE.Mesh(doc(tienTien([[0, -3], [0.9, -3], [1.0, -2.6], [1.0, 9.5], [1.12, 9.6], [1.12, 10.4], [0.98, 10.5], [0.98, 13.2], [1.25, 13.6], [1.42, 16.4], [1.5, 16.5], [1.5, 16.9], [1.32, 16.95], [1.28, 14.2]], 40)), dong)));
	for (const [x, r] of [[2, 1.1], [5.2, 1.1], [8.2, 1.12], [11.6, 1.1], [13.5, 1.32], [16.7, 1.56]]) { const v = new THREE.Mesh(new THREE.TorusGeometry(r, 0.12, 8, 40).rotateY(Math.PI / 2), dongSang); v.position.x = x; ongKinh.add(bong(v)); }
	const thau = new THREE.Mesh(new THREE.SphereGeometry(1.6, 32, 12, 0, Math.PI * 2, 0, 0.92).rotateZ(-Math.PI / 2).translate(14.9, 0, 0), new THREE.MeshPhysicalMaterial({ color: 0x9fd4ff, roughness: 0.04, metalness: 0, clearcoat: 1, emissive: 0x2a7bd8, emissiveIntensity: 0.9 })); ongKinh.add(thau);
	const phu = new THREE.Mesh(doc(tienTien([[0, 0], [0.26, 0], [0.26, 5.6], [0.36, 5.8], [0.36, 6.6], [0, 6.6]], 18)), dongDo); phu.position.set(5.2, 1.55, 0); ongKinh.add(bong(phu));
	for (const x of [6.2, 10.4]) { const g = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.7, 0.3), dongSang); g.position.set(x, 1.25, 0); ongKinh.add(g); }

	// --- tháp phụ, chóp đồng đỏ, quả cầu thiên văn ---
	const tp = p.clone().multiplyScalar(10.6).addScaledVector(h, -0.5), thap = new THREE.Group(); thap.position.copy(tp); nhom.add(thap);
	const daThap = taoDaNgoc(T.clone().add(tp), { bk: 2.3, dai: 1.1, hang: 0.6 });
	thap.add(bong(new THREE.Mesh(tienTien([[2.9, -8], [2.9, 0.9], [2.6, 1.2], [2.35, 1.4], [2.2, 14.4], [2.75, 14.9], [2.85, 15.2], [2.6, 15.4], [0, 15.4]], 48), daThap)));
	const kN = hinhCuaVom(0.8, 1.7); kN.translate(0, 0, 0.03); const khN = khungCuaVom(0.8, 1.7, 0.16, 0.22); khN.translate(0, 0, -0.1);
	for (const [y, l] of [[4.2, 0], [7.8, 0.5], [11.4, 0]]) { quanhTruc(thap, kN, kinh, 5, 2.3 - (y - 1.4) * 0.0115 + 0.065, y, l); quanhTruc(thap, khN, dong, 5, 2.3 - (y - 1.4) * 0.0115, y, l); }
	const cot = new THREE.CylinderGeometry(0.11, 0.13, 2.3, 9).translate(0, 1.15, 0); quanhTruc(thap, cot, dong, 9, 2.25, 15.4, 0);
	const chuong = new THREE.Mesh(new THREE.SphereGeometry(0.62, 20, 14), den1); chuong.position.y = 16.5; thap.add(chuong);
	thap.add(bong(new THREE.Mesh(tienTien([[2.75, 17.65], [2.8, 17.85], [2.45, 18.1], [1.5, 19.6], [0.75, 21.4], [0.28, 23.0], [0.1, 23.4], [0, 23.4]], 48), dongDo)));
	for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2; thap.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[2.8, 17.9], [2.45, 18.15], [1.5, 19.65], [0.75, 21.45], [0.28, 23.05]].map(([r, y]) => new V(Math.cos(a) * r, y, Math.sin(a) * r))), 20, 0.05, 5, false), dongSang)); }
	const cau = new THREE.Group(); cau.position.y = 25.0; thap.add(cau);
	const vong = [];
	for (let i = 0; i < 3; i++) { const v = new THREE.Mesh(new THREE.TorusGeometry(1.5 - i * 0.22, 0.05, 8, 80), dongSang); v.rotation.set(i * 0.9 + 0.3, i * 0.6, i * 0.4); v.userData.dong = true; cau.add(bong(v)); vong.push(v); }
	const hd = new THREE.Mesh(new THREE.TorusGeometry(1.72, 0.11, 8, 90), dongSang); hd.rotation.x = Math.PI / 2 + 0.41; cau.add(bong(hd));
	cau.add(new THREE.Mesh(new THREE.SphereGeometry(0.4, 20, 14), den([0.45, 0.85, 1.5], 3)));

	// --- nhà kính nhỏ bên trái: vòm kính gân đồng, bên trong có ánh xanh ---
	const nk = new THREE.Group(); nk.position.copy(p).multiplyScalar(-11.4).addScaledVector(h, 1.6); nk.position.y = -0.2; nhom.add(nk);
	nk.add(bong(new THREE.Mesh(tienTien([[3.5, -8], [3.5, 0.7], [3.3, 0.9], [3.2, 0.95]], 48), daToi)));
	const kv = new THREE.Mesh(new THREE.SphereGeometry(3.15, 36, 18, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshPhysicalMaterial({ color: 0xbfe9ff, roughness: 0.05, metalness: 0, transparent: true, opacity: 0.22, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false })); kv.position.y = 0.95; nk.add(kv);
	for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI, d = []; for (let j = 0; j <= 24; j++) { const e = j / 24 * Math.PI; d.push(new V(3.2 * Math.cos(e) * Math.cos(a), 0.95 + 3.2 * Math.sin(e), 3.2 * Math.cos(e) * Math.sin(a))); } nk.add(bong(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(d), 40, 0.06, 5, false), dongSang))); }
	for (const e of [0, 0.5, 0.95]) { const v = new THREE.Mesh(new THREE.TorusGeometry(3.2 * Math.cos(e), 0.06, 6, 60), dongSang); v.rotation.x = Math.PI / 2; v.position.y = 0.95 + 3.2 * Math.sin(e); nk.add(v); }
	// nấm sáng: mũ có bóng sáng tối nên nhìn gần vẫn ra hình nấm, không thành đĩa trắng
	const namSang = (mau, sang) => new THREE.MeshStandardMaterial({ color: mau, emissive: mau, emissiveIntensity: sang, roughness: 0.4, metalness: 0 });
	const nnk = taoNgauNhien(5), hoaSang = [namSang(0x2fd6a4, 0.75), namSang(0x5a86ff, 0.85)], cauHoa = tienTien([[0, -0.3], [0.16, -0.3], [0.2, -0.12], [0.62, -0.02], [0.96, -0.2], [1, -0.1], [0.9, 0.22], [0.62, 0.5], [0.3, 0.66], [0, 0.7]], 18);
	for (let k = 0; k < 16; k++) { const a = nnk() * 6.28, r = nnk.khoang(0.3, 2.3), c = nnk.khoang(0.5, 1.5); const m = new THREE.Mesh(cauHoa, hoaSang[k % 3 ? 0 : 1]); m.scale.setScalar(nnk.khoang(0.12, 0.3)); m.position.set(Math.cos(a) * r, 0.9 + c, Math.sin(a) * r); nk.add(m); const cd = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.04, c, 5), dongDo); cd.position.set(Math.cos(a) * r, 0.9 + c / 2, Math.sin(a) * r); nk.add(cd); }

	// --- cầu thang xuống mép hồ và cột đèn ---
	const bac = new THREE.InstancedMesh(new THREE.BoxGeometry(4.2, 0.42, 0.75), daToi, 18), m4 = new THREE.Matrix4(), q = new THREE.Quaternion().setFromAxisAngle(new V(0, 1, 0), Math.PI / 2 - gocH);
	for (let i = 0; i < 18; i++) { const r = 11.7 + i * 0.52; bac.setMatrixAt(i, m4.compose(h.clone().multiplyScalar(r).setY(0.98 - i * 0.355), q, new V(1, 1, 1))); }
	nhom.add(bong(bac));
	// nẹp đồng ở mép từng bậc và hai tường kẹp hai bên cho cầu thang nổi rõ
	const nep = new THREE.InstancedMesh(new THREE.BoxGeometry(4.24, 0.07, 0.09), dongSang, 18);
	for (let i = 0; i < 18; i++) nep.setMatrixAt(i, m4.compose(h.clone().multiplyScalar(11.7 + i * 0.52 + 0.37).setY(0.98 - i * 0.355 + 0.19), q, new V(1, 1, 1)));
	nhom.add(bong(nep));
	for (const s of [-1, 1]) {
		const f = new THREE.Shape(); f.moveTo(0, 1.6); f.lineTo(9.6, -4.95); f.lineTo(9.6, -8); f.lineTo(0, -8); f.lineTo(0, 1.6);
		const t = new THREE.Mesh(new THREE.ExtrudeGeometry(f, { depth: 0.42, bevelEnabled: false }).translate(0, 0, -0.21), daToi), k = new THREE.Group();
		k.position.copy(h).multiplyScalar(11.5).addScaledVector(p, s * 2.35); k.rotation.y = -gocH; k.add(bong(t));
		const tv = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 11.7, 10).rotateZ(Math.PI / 2 - Math.atan2(6.55, 9.6)).translate(4.8, -1.62, 0), dongSang); k.add(bong(tv)); nhom.add(k);
	}
	const viDen = [];
	for (const [r, y, s] of [[11.4, 1.18, 2.7], [16.4, -2.35, 2.7]]) for (const b of [-1, 1]) { const c = cotDen(dongSang, den1); c.position.copy(h).multiplyScalar(r).addScaledVector(p, b * s).setY(y); nhom.add(c); viDen.push(c.position.clone().add(new V(0, 2.9, 0))); }
	const sang1 = new THREE.PointLight(0xffb468, 90, 34, 1.8); sang1.position.copy(h).multiplyScalar(13.5).setY(3.6); nhom.add(sang1);
	nhom.userData.capNhat = t => { vong.forEach((v, i) => { v.rotation.y = i * 0.6 + t * 0.14 * (i + 1); v.rotation.x = i * 0.9 + 0.3 + t * 0.09 * (2 - i); }); };
	nhom.userData.diem = sang1;
	return nhom;
}

// ---------- Thỏ Ngọc máy ----------
// Hoa văn vòng tròn giả kim khắc trên mặt bệ (vẽ canvas).
function anhVong() {
	const N = 1024, cv = document.createElement('canvas'); cv.width = cv.height = N; const g = cv.getContext('2d'); g.translate(N / 2, N / 2);
	g.strokeStyle = g.fillStyle = '#fff'; const vong = (r, w) => { g.lineWidth = w; g.beginPath(); g.arc(0, 0, r * N / 2, 0, 7); g.stroke(); };
	vong(0.94, 9); vong(0.89, 3); vong(0.72, 6); vong(0.68, 2.5); vong(0.36, 5);
	for (const l of [0, Math.PI]) { g.lineWidth = 5; g.beginPath(); for (let k = 0; k <= 3; k++) { const a = -Math.PI / 2 + l + k * Math.PI * 2 / 3; g[k ? 'lineTo' : 'moveTo'](Math.cos(a) * 0.68 * N / 2, Math.sin(a) * 0.68 * N / 2); } g.stroke(); }
	const kh = ['☽', '♀', '☿', '☉', '♂', '♃', '♄', '☽', '♀', '☿', '☉', '♂'];
	g.font = 'bold 62px serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
	kh.forEach((c, i) => { const a = i / 12 * Math.PI * 2; g.save(); g.rotate(a); g.translate(0, -0.805 * N / 2); g.fillText(c, 0, 0); g.restore(); });
	for (let i = 0; i < 72; i++) { const a = i / 72 * Math.PI * 2; g.lineWidth = i % 6 ? 2 : 5; g.beginPath(); g.moveTo(Math.cos(a) * 0.89 * N / 2, Math.sin(a) * 0.89 * N / 2); g.lineTo(Math.cos(a) * 0.94 * N / 2, Math.sin(a) * 0.94 * N / 2); g.stroke(); }
	const t = new THREE.CanvasTexture(cv); t.anisotropy = 8; return t;
}

export function taoThoNgoc() {
	const nhom = new THREE.Group(), B = BO_CUC.tho; nhom.position.set(B.x, 0, B.z);
	const dong = taoChatLieuDong({ gi: 0.12, nham: 0.22, mau: 0xdca550 }), dongDo = taoChatLieuDong({ gi: 0.1, nham: 0.28, mau: 0xc0703f }), bac = taoChatLieuBac({ tinh: false, nham: 0.24, env: 1.0, mau: 0xb9bcc6 });
	const matDen = new THREE.MeshPhysicalMaterial({ color: 0x05070c, roughness: 0.08, clearcoat: 1 });
	const T = new V(B.x, 0, B.z), da = taoDaNgoc(T, { mau: 0x9a97a2, bk: 3.2, dai: 1.0, hang: 0.5 });
	nhom.add(bong(new THREE.Mesh(tienTien([[3.3, -2], [3.3, 0.16], [3.22, 0.3], [3.1, 0.34], [0, 0.34]], 96), da)));
	nhom.add(bong(new THREE.Mesh(tienTien([[3.34, 0.05], [3.4, 0.12], [3.36, 0.24], [3.3, 0.24]], 96), dong)));
	const vong = new THREE.Mesh(new THREE.CircleGeometry(3.0, 72).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: anhVong(), color: new THREE.Color(1.0, 0.75, 0.4).multiplyScalar(1.6), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }));
	vong.position.y = 0.352; nhom.add(vong);
	// đá kê bước vào bờ phải
	for (let i = 0; i < 5; i++) { const r = 4.6 + i * 2.15, k = new THREE.Group(); k.position.set(0.19 * r + (i % 2 ? 0.25 : -0.2), 0, 0.98 * r); k.add(bong(new THREE.Mesh(tienTien([[0.82, -2], [0.82, 0.1], [0.74, 0.18], [0, 0.18]], 40), da))); k.add(new THREE.Mesh(tienTien([[0.83, 0.02], [0.87, 0.07], [0.82, 0.13]], 40), dong)); nhom.add(k); }
	const tho = new THREE.Group(); tho.position.set(-0.25, 0.34, -0.35); tho.rotation.y = -1.02; nhom.add(tho);
	const cau = (rx, ry, rz, x, y, z, m, cha = tho) => { const o = bong(new THREE.Mesh(new THREE.SphereGeometry(1, 40, 28), m)); o.scale.set(rx, ry, rz); o.position.set(x, y, z); cha.add(o); return o; };
	const vanh = (r, day, x, y, z, m, rx = Math.PI / 2, ry = 0, cha = tho) => { const o = bong(new THREE.Mesh(new THREE.TorusGeometry(r, day, 10, 56), m)); o.position.set(x, y, z); o.rotation.set(rx, ry, 0); cha.add(o); return o; };
	const noi = (a, b, r0, r1, m, cha = tho) => { const d = b.clone().sub(a), o = bong(new THREE.Mesh(new THREE.CylinderGeometry(r1, r0, d.length(), 18), m)); o.position.copy(a).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(new V(0, 1, 0), d.normalize()); cha.add(o); return o; };
	// mâm xoay bánh răng
	tho.add(bong(new THREE.Mesh(tienTien([[1.25, 0], [1.25, 0.16], [1.12, 0.22], [0, 0.22]], 60), dongDo)));
	quanhTruc(tho, new THREE.BoxGeometry(0.16, 0.13, 0.16), dong, 30, 1.3, 0.09, 0);
	// thân, đùi, chân
	cau(0.80, 0.98, 0.72, 0, 1.18, -0.08, dong); cau(0.60, 0.72, 0.50, 0, 1.16, 0.18, bac);
	vanh(0.77, 0.035, 0, 1.62, -0.06, dongDo); vanh(0.80, 0.035, 0, 0.92, -0.08, dongDo);
	for (const s of [-1, 1]) {
		cau(0.36, 0.50, 0.58, s * 0.70, 0.66, 0.08, dong); vanh(0.30, 0.03, s * 1.02, 0.68, 0.10, dongDo, 0, Math.PI / 2); cau(0.09, 0.09, 0.09, s * 1.05, 0.68, 0.10, bac);
		cau(0.21, 0.14, 0.50, s * 0.62, 0.34, 0.66, bac);
	}
	const tim = new THREE.Mesh(new THREE.SphereGeometry(0.2, 24, 16), den([0.10, 0.80, 0.95], 1.6)); tim.position.set(0, 1.12, 0.60); tim.scale.z = 0.5; tho.add(tim); vanh(0.24, 0.05, 0, 1.12, 0.63, dong, 0);
	// cổ, đầu, tai
	vanh(0.36, 0.09, 0, 2.02, 0.02, dongDo); vanh(0.31, 0.06, 0, 2.12, 0.04, bac);
	const dau = new THREE.Group(); dau.position.set(0, 2.5, 0.10); dau.rotation.x = 0.16; tho.add(dau);
	cau(0.54, 0.50, 0.55, 0, 0, 0, dong, dau); cau(0.33, 0.25, 0.27, 0, -0.14, 0.42, bac, dau); cau(0.075, 0.055, 0.06, 0, -0.03, 0.68, dongDo, dau);
	for (const s of [-1, 1]) {
		cau(0.25, 0.23, 0.20, s * 0.29, -0.17, 0.30, dong, dau);
		const m = new THREE.Mesh(new THREE.SphereGeometry(0.105, 20, 14), den([0.10, 0.80, 0.95], 1.35)); m.position.set(s * 0.28, 0.12, 0.43); dau.add(m); cau(0.052, 0.062, 0.03, s * 0.305, 0.12, 0.535, matDen, dau);
		const v = vanh(0.13, 0.032, s * 0.285, 0.12, 0.44, dongDo, 0, s * 0.5, dau); v.rotation.order = 'YXZ';
		for (let k = 0; k < 3; k++) noi(new V(s * 0.24, -0.12 - k * 0.04, 0.58), new V(s * 0.86, -0.06 - k * 0.13, 0.62), 0.008, 0.004, bac, dau);
		const tai = new THREE.Group(); tai.position.set(s * 0.22, 0.40, -0.08); tai.rotation.set(-0.12, 0, -s * 0.17); dau.add(tai);
		cau(0.155, 0.66, 0.085, 0, 0.58, 0, dong, tai); cau(0.095, 0.52, 0.05, 0, 0.56, 0.055, dongDo, tai); vanh(0.13, 0.04, 0, 0.05, 0, bac, Math.PI / 2, 0, tai);
	}
	// chày, cối, hai tay
	const coi = new V(0, 0.22, 1.42);
	const cM = bong(new THREE.Mesh(tienTien([[0, 0], [0.40, 0], [0.42, 0.08], [0.24, 0.2], [0.24, 0.28], [0.44, 0.45], [0.58, 0.85], [0.62, 0.92], [0.56, 0.93], [0.50, 0.84], [0.36, 0.55], [0, 0.5]], 48), bac)); cM.position.copy(coi); tho.add(cM);
	vanh(0.59, 0.035, coi.x, coi.y + 0.88, coi.z, dong); vanh(0.25, 0.04, coi.x, coi.y + 0.24, coi.z, dong);
	const botSang = new THREE.Mesh(new THREE.CircleGeometry(0.46, 32).rotateX(-Math.PI / 2), den([0.55, 0.9, 1.4], 2.6)); botSang.position.copy(coi).add(new V(0, 0.76, 0)); tho.add(botSang);
	const chay = new THREE.Group(); tho.add(chay); chay.userData.dong = dau.userData.dong = true; // hai phần cử động: không gộp vào thân
	noi(new V(0, 1.02, 1.42), new V(0, 2.75, 1.02), 0.075, 0.06, bac, chay); cau(0.15, 0.17, 0.15, 0, 1.02, 1.42, bac, chay); cau(0.11, 0.11, 0.11, 0, 2.78, 1.01, dong, chay);
	for (const s of [-1, 1]) {
		const vai = new V(s * 0.68, 1.70, 0.08), khuyu = new V(s * 0.80, 1.36, 0.66), tay = new V(s * 0.07, 1.98 + s * 0.16, 1.20 - s * 0.03);
		cau(0.20, 0.20, 0.20, vai.x, vai.y, vai.z, dongDo); noi(vai, khuyu, 0.13, 0.10, dong); cau(0.13, 0.13, 0.13, khuyu.x, khuyu.y, khuyu.z, bac); noi(khuyu, tay, 0.10, 0.08, dong); cau(0.13, 0.12, 0.13, tay.x, tay.y, tay.z, bac);
	}
	// đuôi và chìa lên dây cót sau lưng
	cau(0.2, 0.2, 0.2, 0, 0.62, -0.80, bac); noi(new V(0, 1.4, -0.7), new V(0, 1.4, -1.15), 0.05, 0.05, dongDo);
	for (const s of [-1, 1]) vanh(0.17, 0.045, s * 0.19, 1.4, -1.18, dong, 0);
	const sang = new THREE.PointLight(0x8fd0ff, 14, 9, 1.7); sang.position.set(0.3, 2.2, 1.6); nhom.add(sang);
	nhom.userData = { diem: sang, chay, dau, capNhat: t => { const f = (t * 0.8) % 1, y = f < 0.7 ? 0.34 * Math.sin(f / 0.7 * Math.PI / 2) : 0.34 * (1 - Math.pow((f - 0.7) / 0.3, 2)); chay.position.set(0, y, -y * 0.23); dau.rotation.z = 0.05 * Math.sin(t * 0.7); } };
	return nhom;
}
export { cotDen, den };
