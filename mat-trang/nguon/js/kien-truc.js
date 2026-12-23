// Kiến trúc: tháp giả kim (đá xây, mái vòm đồng, đồng hồ, quả cầu thiên văn),
// cầu đá vòm kiểu cầu dẫn nước, đảo nổi, tinh thể trong vòng đồng.
import * as THREE from 'three';
import { taoNgauNhien, CHUNG, GLSL_NHIEU, NHIEU, fbm3, ghepDinh } from './chung.js';
import { taoChatLieuDa } from './da.js';
import { VAN, GLSL_DOC_KHOI } from './van-san.js';

// Đồng thau có lớp gỉ xanh (patina) ở chỗ khuất và mặt ngửa.
export function taoChatLieuDong(o = {}) {
	const m = new THREE.MeshPhysicalMaterial({
		color: o.mau || 0xc8923e, metalness: 1, roughness: o.nham ?? 0.3,
		clearcoat: 0.25, clearcoatRoughness: 0.4
	});
	m.envMapIntensity = 1.15;
	const gi = o.gi ?? 0.5;
	m.onBeforeCompile = (s) => {
		Object.assign(s.uniforms, CHUNG, VAN);
		s.vertexShader = s.vertexShader
			.replace('#include <common>', '#include <common>\nvarying vec3 vDW; varying vec3 vDN;')
			.replace('#include <project_vertex>', `#include <project_vertex>
				{ mat4 dm = modelMatrix;
				#ifdef USE_INSTANCING
				dm = modelMatrix * instanceMatrix;
				#endif
				vDW = (dm * vec4(transformed, 1.0)).xyz; vDN = normalize(mat3(dm) * objectNormal); }`);
		s.fragmentShader = s.fragmentShader
			.replace('#include <common>', `#include <common>\nuniform float uDem; varying vec3 vDW; varying vec3 vDN;\n${GLSL_DOC_KHOI}`)
			.replace('#include <map_fragment>', `#include <map_fragment>
				float giN = vs_may(vDW * 1.3) * 0.5 + 0.5;
				float gi = smoothstep(0.52, 0.75, giN + vDN.y * 0.18 - 0.05) * ${gi.toFixed(2)};
				float xuoc = vs_don(vDW * vec3(9.0, 0.6, 9.0)) * 0.5 + 0.5;
				diffuseColor.rgb *= 0.86 + 0.22 * xuoc;
				diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.13, 0.36, 0.28), gi);`)
			.replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, 0.75, gi);')
			.replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\nmetalnessFactor = mix(metalnessFactor, 0.15, gi);')
			// ban đêm bầu trời chỉ có xanh và tím nên đồng dễ thành đen: cho nó soi thêm quầng đèn lồng ấm ở gần
			.replace('#include <opaque_fragment>', `{ float am = smoothstep(0.62, 1.0, uDem);
				if (am > 0.0) {
					vec3 r = reflect(normalize(vDW - cameraPosition), inverseTransformDirection(normal, viewMatrix));
					float a = pow(max(dot(r, vec3(-0.348, 0.278, 0.895)), 0.0), 7.0), b = pow(max(dot(r, vec3(0.802, -0.172, 0.573)), 0.0), 9.0), c = pow(max(dot(r, vec3(-0.874, 0.150, -0.462)), 0.0), 8.0);
					outgoingLight += diffuseColor.rgb * vec3(1.0, 0.70, 0.40) * am * (1.15 * a + 0.60 * b + 0.45 * c + 0.055) * (1.0 - gi);
				} }
				#include <opaque_fragment>`);
	};
	m.customProgramCacheKey = () => 'dong' + gi;
	return m;
}

// Kính cửa sổ phát sáng: khung song cửa vẽ bằng shader, sáng hơn khi đêm.
export function chatLieuCuaSo(mau = new THREE.Color(1.0, 0.62, 0.28)) {
	return new THREE.ShaderMaterial({
		uniforms: Object.assign({ uMau: { value: mau } }, CHUNG, THREE.UniformsUtils.clone(THREE.UniformsLib.fog)),
		vertexShader: /* glsl */`
			varying vec2 vUv; varying vec3 vW;
			#include <fog_pars_vertex>
			void main(){ vUv = uv; vW = (modelMatrix * vec4(position,1.0)).xyz;
				vec4 mvPosition = viewMatrix * vec4(vW, 1.0); gl_Position = projectionMatrix * mvPosition;
				#include <fog_vertex>
			}`,
		fragmentShader: /* glsl */`
			uniform vec3 uMau; uniform float uDem; uniform float uTime;
			varying vec2 vUv; varying vec3 vW;
			${GLSL_NHIEU}
			#include <fog_pars_fragment>
			void main(){
				vec2 q = vUv;
				float songDoc = smoothstep(0.035, 0.0, abs(q.x - 0.5));
				float songNgang = smoothstep(0.03, 0.0, abs(q.y - 0.42)) + smoothstep(0.03, 0.0, abs(q.y - 0.72));
				float o = max(songDoc, songNgang);
				float lap = 0.85 + 0.15 * sin(uTime * 2.3 + vW.x * 3.0) * nh_noise(vec3(vW.xz, uTime * 0.7));
				float trong = (0.55 + 0.45 * (1.0 - q.y)) * lap;
				vec3 c = uMau * trong * mix(0.9, 5.5, uDem);
				c = mix(c, vec3(0.05, 0.035, 0.02), o * 0.92);
				gl_FragColor = vec4(c, 1.0);
				#include <fog_fragment>
			}`,
		fog: true
	});
}

// Hình cửa vòm (chữ nhật + nửa tròn trên đỉnh), toạ độ uv 0..1.
export function hinhCuaVom(rong, cao) {
	const s = new THREE.Shape();
	const r = rong / 2, h = cao - r;
	s.moveTo(-r, 0); s.lineTo(r, 0); s.lineTo(r, h);
	s.absarc(0, h, r, 0, Math.PI, false);
	s.lineTo(-r, 0);
	const g = new THREE.ShapeGeometry(s, 12);
	const p = g.attributes.position, uv = g.attributes.uv;
	for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) + r) / rong, p.getY(i) / cao);
	return g;
}
export function khungCuaVom(rong, cao, day = 0.32, sau = 0.35) {
	const r = rong / 2, h = cao - r;
	const s = new THREE.Shape();
	s.moveTo(-r - day, -0.2); s.lineTo(r + day, -0.2); s.lineTo(r + day, h);
	s.absarc(0, h, r + day, 0, Math.PI, false);
	s.lineTo(-r - day, -0.2);
	const lo = new THREE.Path();
	lo.moveTo(-r, 0); lo.lineTo(r, 0); lo.lineTo(r, h);
	lo.absarc(0, h, r, 0, Math.PI, false); lo.lineTo(-r, 0);
	s.holes.push(lo);
	return new THREE.ExtrudeGeometry(s, { depth: sau, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.06, bevelSegments: 2, curveSegments: 12 });
}

// Đặt một hình quanh trục tháp, quay mặt ra ngoài.
export function quanhTruc(nhom, hinh, mat, so, bk, y, lech = 0, chiSo = null) {
	const im = new THREE.InstancedMesh(hinh, mat, so);
	const m4 = new THREE.Matrix4(), q = new THREE.Quaternion();
	for (let i = 0; i < so; i++) {
		const a = (i + lech) / so * Math.PI * 2;
		q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.PI / 2 - a);
		m4.compose(new THREE.Vector3(Math.cos(a) * bk, y, Math.sin(a) * bk), q, new THREE.Vector3(1, 1, 1));
		im.setMatrixAt(i, m4);
	}
	im.castShadow = true; im.receiveShadow = true;
	nhom.add(im);
	return im;
}

export function tienTien(diem, phan = 64) {
	return new THREE.LatheGeometry(diem.map(([r, y]) => new THREE.Vector2(r, y)), phan);
}

// Mặt đồng hồ giả kim: vạch giờ + ký hiệu hành tinh cổ (vẽ canvas).
function anhMatDongHo() {
	const N = 512, cv = document.createElement('canvas');
	cv.width = cv.height = N;
	const g = cv.getContext('2d');
	const grad = g.createRadialGradient(N / 2, N / 2, 10, N / 2, N / 2, N / 2);
	grad.addColorStop(0, '#f3e6c4'); grad.addColorStop(0.85, '#e2cf9e'); grad.addColorStop(1, '#a8874a');
	g.fillStyle = grad; g.beginPath(); g.arc(N / 2, N / 2, N / 2, 0, Math.PI * 2); g.fill();
	g.strokeStyle = '#3a2814'; g.fillStyle = '#3a2814';
	g.lineWidth = 3; g.beginPath(); g.arc(N / 2, N / 2, N * 0.44, 0, Math.PI * 2); g.stroke();
	g.lineWidth = 1.5; g.beginPath(); g.arc(N / 2, N / 2, N * 0.30, 0, Math.PI * 2); g.stroke();
	const kyHieu = ['☉', '☽', '☿', '♀', '♂', '♃', '♄', '☉', '☽', '☿', '♀', '♂'];
	g.font = 'bold 44px serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
	for (let i = 0; i < 60; i++) {
		const a = i / 60 * Math.PI * 2;
		const dai = i % 5 ? 0.025 : 0.06;
		g.lineWidth = i % 5 ? 2 : 5;
		g.beginPath();
		g.moveTo(N / 2 + Math.cos(a) * N * 0.44, N / 2 + Math.sin(a) * N * 0.44);
		g.lineTo(N / 2 + Math.cos(a) * N * (0.44 - dai), N / 2 + Math.sin(a) * N * (0.44 - dai));
		g.stroke();
	}
	for (let i = 0; i < 12; i++) {
		const a = i / 12 * Math.PI * 2 - Math.PI / 2;
		g.fillText(kyHieu[i], N / 2 + Math.cos(a) * N * 0.36, N / 2 + Math.sin(a) * N * 0.36);
	}
	g.lineWidth = 1;
	for (let k = 0; k < 24; k++) {
		const a = k / 24 * Math.PI * 2;
		g.beginPath(); g.moveTo(N / 2 + Math.cos(a) * N * 0.12, N / 2 + Math.sin(a) * N * 0.12);
		g.lineTo(N / 2 + Math.cos(a) * N * 0.29, N / 2 + Math.sin(a) * N * 0.29); g.stroke();
	}
	const t = new THREE.CanvasTexture(cv);
	t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
	return t;
}

// ===== THÁP GIẢ KIM =====
export function taoThap(x, y0, z, huongNhin) {
	const nhom = new THREE.Group();
	nhom.position.set(x, y0, z);
	const dong = taoChatLieuDong({ gi: 0.55 });
	const dongSang = taoChatLieuDong({ gi: 0.12, nham: 0.22, mau: 0xd9a54a });
	const da = taoChatLieuDa({ coAO: false, reu: 0.55 });
	const daXay = taoChatLieuDa({ coAO: false, reu: 0.35, gach: true, tamGach: new THREE.Vector3(x, z, 6.6) });
	const daXay2 = taoChatLieuDa({ coAO: false, reu: 0.2, gach: true, tamGach: new THREE.Vector3(x, z, 5.2) });
	const kinh = chatLieuCuaSo();
	const bong = o => { o.castShadow = true; o.receiveShadow = true; return o; };

	// Chân đế nhiều gờ
	nhom.add(bong(new THREE.Mesh(tienTien([[0, 0], [8.4, 0], [8.4, 1.0], [8.0, 1.25], [7.6, 1.3], [7.5, 2.0], [7.9, 2.2], [7.9, 2.6], [6.9, 2.8], [6.9, 3.0], [0, 3.0]]), da)));
	// Thân tháp (đá xây) hơi thon
	nhom.add(bong(new THREE.Mesh(tienTien([[6.75, 2.9], [6.6, 10], [6.45, 19.2]], 96), daXay)));
	// Gờ chỉ ngang
	for (const [yy, r] of [[8.9, 6.95], [14.6, 6.85]]) nhom.add(bong(new THREE.Mesh(tienTien([[r - 0.4, yy - 0.3], [r, yy - 0.2], [r, yy + 0.15], [r - 0.15, yy + 0.3], [r - 0.45, yy + 0.32]], 96), da)));
	// Cửa sổ vòm hai tầng + khung đá
	const kinhG = hinhCuaVom(1.3, 2.5); kinhG.translate(0, 0, 0.02);
	const khungG = khungCuaVom(1.3, 2.5); khungG.translate(0, 0, -0.18);
	quanhTruc(nhom, kinhG, kinh, 8, 6.62, 5.0, 0.5);
	quanhTruc(nhom, khungG, da, 8, 6.6, 5.0, 0.5);
	quanhTruc(nhom, kinhG, kinh, 8, 6.52, 10.7, 0);
	quanhTruc(nhom, khungG, da, 8, 6.5, 10.7, 0);
	const kinhNho = hinhCuaVom(0.9, 1.6); kinhNho.translate(0, 0, 0.02);
	const khungNho = khungCuaVom(0.9, 1.6, 0.22, 0.3); khungNho.translate(0, 0, -0.15);
	quanhTruc(nhom, kinhNho, kinh, 12, 6.48, 16.0, 0.25);
	quanhTruc(nhom, khungNho, da, 12, 6.46, 16.0, 0.25);
	// Ban công: sàn + chân đỡ (công-xôn) + lan can đồng
	nhom.add(bong(new THREE.Mesh(tienTien([[0, 19.0], [8.2, 19.1], [8.35, 19.4], [8.2, 19.65], [0, 19.65]], 96), da)));
	const conXon = new THREE.BoxGeometry(0.55, 1.6, 1.7); conXon.translate(0, -0.8, 0.6);
	const cx = conXon.attributes.position;
	for (let i = 0; i < cx.count; i++) if (cx.getY(i) < -1.0) cx.setZ(i, cx.getZ(i) * 0.35);
	conXon.computeVertexNormals();
	quanhTruc(nhom, conXon, da, 28, 6.9, 19.1, 0.5);
	const conTien = new THREE.LatheGeometry([[0, 0], [0.09, 0], [0.09, 0.08], [0.05, 0.15], [0.11, 0.42], [0.05, 0.7], [0.05, 0.9], [0.09, 0.95], [0, 0.98]].map(([a, b]) => new THREE.Vector2(a, b)), 10);
	quanhTruc(nhom, conTien, dong, 64, 7.85, 19.65, 0);
	const tayVin = new THREE.Mesh(new THREE.TorusGeometry(7.85, 0.07, 8, 160), dong);
	tayVin.rotation.x = Math.PI / 2; tayVin.position.y = 20.65; nhom.add(bong(tayVin));
	const tayVin2 = tayVin.clone(); tayVin2.position.y = 19.95; tayVin2.scale.setScalar(1); nhom.add(tayVin2);
	// Tầng trên: trụ áp tường, cửa tròn, đồng hồ
	nhom.add(bong(new THREE.Mesh(tienTien([[5.3, 19.6], [5.2, 26.2]], 80), daXay2)));
	const tru = new THREE.BoxGeometry(0.7, 6.4, 0.5);
	quanhTruc(nhom, tru, da, 10, 5.28, 22.9, 0.5);
	const tronK = new THREE.CircleGeometry(0.62, 28); tronK.translate(0, 0, 0.03);
	const tronUv = tronK.attributes.uv;
	for (let i = 0; i < tronUv.count; i++) tronUv.setXY(i, tronUv.getX(i), tronUv.getY(i) * 0.9);
	quanhTruc(nhom, tronK, kinh, 10, 5.22, 23.6, 0);
	const vongTron = new THREE.TorusGeometry(0.66, 0.13, 8, 28);
	quanhTruc(nhom, vongTron, dong, 10, 5.27, 23.6, 0);
	// Đồng hồ giả kim hướng ra người xem
	const dongHo = new THREE.Group();
	const anhDH = anhMatDongHo();
	const matDH = new THREE.Mesh(new THREE.CircleGeometry(2.05, 64), new THREE.MeshStandardMaterial({ map: anhDH, roughness: 0.55, emissive: 0xffc27a, emissiveMap: anhDH, emissiveIntensity: 0 }));
	matDH.userData.laMatDongHo = true;
	dongHo.add(matDH);
	const vien = new THREE.Mesh(new THREE.TorusGeometry(2.12, 0.2, 12, 72), dongSang); dongHo.add(bong(vien));
	const kimGio = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.15, 0.05).translate(0, 0.5, 0.1), dong);
	const kimPhut = new THREE.Mesh(new THREE.BoxGeometry(0.09, 1.7, 0.05).translate(0, 0.75, 0.14), dong);
	dongHo.add(kimGio, kimPhut);
	const a = huongNhin;
	dongHo.position.set(Math.cos(a) * 5.75, 23.2, Math.sin(a) * 5.75);
	dongHo.rotation.y = Math.PI / 2 - a;
	nhom.add(dongHo);
	// Gờ đỡ mái
	nhom.add(bong(new THREE.Mesh(tienTien([[5.0, 26.1], [5.85, 26.3], [6.05, 26.7], [5.9, 27.0], [5.5, 27.1], [0, 27.1]], 96), da)));
	// Mái vòm đồng (dáng củ hành nhẹ) + gân mái
	const vom = [];
	for (let k = 0; k <= 32; k++) {
		const t = k / 32;
		const r = 5.55 * Math.sin(Math.PI * 0.5 * (1 - t)) * (1 + 0.16 * Math.sin(Math.PI * t)) * (1 - 0.35 * Math.pow(t, 3));
		vom.push([Math.max(0.35, r), 27.0 + t * 6.8]);
	}
	nhom.add(bong(new THREE.Mesh(tienTien(vom, 96), dong)));
	const duongGan = vom.map(([r, yy]) => new THREE.Vector3(r + 0.08, yy, 0));
	const gan = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(duongGan), 48, 0.13, 6, false);
	for (let i = 0; i < 16; i++) {
		const g = new THREE.Mesh(gan, dongSang);
		g.rotation.y = i / 16 * Math.PI * 2; nhom.add(bong(g));
	}
	// Lồng đèn trên đỉnh: 6 cột nhỏ, lõi sáng, mũ nhỏ
	nhom.add(bong(new THREE.Mesh(tienTien([[1.6, 33.6], [1.6, 33.9], [0, 33.9]], 32), dongSang)));
	const cotNho = new THREE.CylinderGeometry(0.1, 0.1, 2.0, 8); cotNho.translate(0, 1.0, 0);
	quanhTruc(nhom, cotNho, dongSang, 6, 1.35, 33.9, 0);
	const loi = new THREE.Mesh(new THREE.SphereGeometry(0.75, 24, 16), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.0, 0.7, 0.35).multiplyScalar(3) }));
	loi.position.y = 34.9; loi.userData.loiDen = [1.0, 0.7, 0.35]; nhom.add(loi);
	nhom.add(bong(new THREE.Mesh(tienTien([[1.75, 35.9], [1.7, 36.1], [1.1, 36.7], [0.3, 37.4], [0.12, 39.2], [0, 39.2]], 32), dong)));
	// Quả cầu thiên văn (vòng đồng xoay) trên chóp
	const cau = new THREE.Group();
	cau.position.y = 41.0;
	const vongs = [];
	for (let i = 0; i < 3; i++) {
		const v = new THREE.Mesh(new THREE.TorusGeometry(1.55 - i * 0.22, 0.055, 8, 96), dongSang);
		v.rotation.set(i * 0.9, i * 0.6, i * 0.4);
		cau.add(bong(v)); vongs.push(v);
	}
	const hoangDao = new THREE.Mesh(new THREE.TorusGeometry(1.75, 0.12, 8, 96), dongSang);
	hoangDao.rotation.x = Math.PI / 2 + 0.41; cau.add(bong(hoangDao));
	const tamCau = new THREE.Mesh(new THREE.SphereGeometry(0.42, 24, 16), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.4, 1.5, 1.3).multiplyScalar(2) }));
	tamCau.userData.loiDen = [0.4, 1.5, 1.3];
	cau.add(tamCau);
	const hanhTinh = [];
	for (let i = 0; i < 3; i++) {
		const h = new THREE.Mesh(new THREE.SphereGeometry(0.13 + i * 0.04, 12, 8), dongSang);
		cau.add(h); hanhTinh.push(h);
	}
	nhom.add(cau);
	// Ống đồng xoắn ốc chạy dọc thân tháp (chất giả kim chảy giữa các tầng)
	for (let k = 0; k < 2; k++) {
		const diem = [];
		for (let i = 0; i <= 60; i++) {
			const t = i / 60;
			const aa = t * Math.PI * 2.2 + k * Math.PI;
			const yy = 18.6 - t * 15.2;
			diem.push(new THREE.Vector3(Math.cos(aa) * 7.0, yy, Math.sin(aa) * 7.0));
		}
		const ong = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(diem), 240, 0.2, 8, false), dong);
		nhom.add(bong(ong));
		const vanh = new THREE.TorusGeometry(0.28, 0.07, 6, 16);
		const im = new THREE.InstancedMesh(vanh, dongSang, 14);
		const cong = new THREE.CatmullRomCurve3(diem);
		for (let i = 0; i < 14; i++) {
			const t = (i + 0.5) / 14;
			const p = cong.getPointAt(t), tg = cong.getTangentAt(t);
			const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), tg);
			im.setMatrixAt(i, new THREE.Matrix4().compose(p, q, new THREE.Vector3(1, 1, 1)));
		}
		nhom.add(im);
	}
	// Ống khói nhỏ trên ban công
	const khoi = new THREE.Mesh(tienTien([[0.55, 0], [0.5, 2.6], [0.7, 2.8], [0.7, 3.2], [0.45, 3.25], [0.45, 3.0], [0, 3.0]], 20), dong);
	khoi.position.set(Math.cos(a + 0.9) * 7.2, 19.65, Math.sin(a + 0.9) * 7.2);
	nhom.add(bong(khoi));

	nhom.userData.capNhat = (t) => {
		kimPhut.rotation.z = -t * 0.08;
		kimGio.rotation.z = -t * 0.08 / 12 - 1.2;
		vongs.forEach((v, i) => { v.rotation.y += 0.004 * (i + 1); v.rotation.x += 0.0025 * (2 - i); });
		hanhTinh.forEach((h, i) => {
			const aa = t * (0.6 + i * 0.35) + i * 2;
			h.position.set(Math.cos(aa) * (0.75 + i * 0.25), Math.sin(aa * 0.7) * 0.25, Math.sin(aa) * (0.75 + i * 0.25));
		});
	};
	nhom.userData.miengKhoi = new THREE.Vector3(x + khoi.position.x, y0 + 19.65 + 3.3, z + khoi.position.z);
	nhom.userData.matDongHo = matDH;
	return nhom;
}

// ===== CẦU ĐÁ VÒM (kiểu cầu dẫn nước) =====
export function taoCau(o) {
	const { z, x0, x1, ySan, cacTru } = o;
	const nhom = new THREE.Group();
	const da = taoChatLieuDa({ coAO: false, reu: 0.6, gach: true, tamGach: new THREE.Vector3(0, 0, -1) });
	const daVien = taoChatLieuDa({ coAO: false, reu: 0.9 });
	const rongCau = 6.4;
	const bong = m => { m.castShadow = true; m.receiveShadow = true; return m; };
	// Các nhịp vòm giữa các trụ
	const nhip = [];
	const moc = [x0, ...cacTru, x1];
	for (let i = 0; i < moc.length - 1; i++) {
		const trai = moc[i] + (i === 0 ? 0 : 2.6), phai = moc[i + 1] - (i === moc.length - 2 ? 0 : 2.6);
		nhip.push([trai, phai]);
	}
	const yChan = ySan - 15;
	const khoiVom = new THREE.BoxGeometry(1, 1, rongCau + 0.3);
	let soKhoi = 0;
	const dsKhoi = [];
	for (const [a, b] of nhip) {
		const tam = (a + b) / 2, R = (b - a) / 2;
		const so = Math.round(Math.PI * R / 1.25);
		for (let k = 0; k < so; k++) {
			const th = Math.PI * (k + 0.5) / so;
			dsKhoi.push({ x: tam + Math.cos(th) * (R + 0.75), y: yChan + Math.sin(th) * (R + 0.75), goc: th, dai: Math.PI * R / so * 0.94, day: 1.5 });
		}
		// tường chèn (spandrel): phần giữa lưng vòm và mặt cầu
		const Rn = R + 1.5;
		const yE = yChan + Math.sqrt(Rn * Rn - R * R);
		const te = Math.atan2(yE - yChan, R);
		const s = new THREE.Shape();
		s.moveTo(a, yE); s.lineTo(a, ySan); s.lineTo(b, ySan); s.lineTo(b, yE);
		s.absarc(tam, yChan, Rn, te, Math.PI - te, false);
		s.lineTo(a, yE);
		const g = new THREE.ExtrudeGeometry(s, { depth: rongCau, bevelEnabled: false, curveSegments: 48 });
		g.translate(0, 0, -rongCau / 2);
		nhom.add(bong(new THREE.Mesh(g, da)));
	}
	const imVom = new THREE.InstancedMesh(khoiVom, daVien, dsKhoi.length);
	dsKhoi.forEach((k, i) => {
		const q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), k.goc - Math.PI / 2);
		imVom.setMatrixAt(i, new THREE.Matrix4().compose(new THREE.Vector3(k.x, k.y, 0), q, new THREE.Vector3(k.dai, k.day, 1)));
	});
	nhom.add(bong(imVom));
	soKhoi += dsKhoi.length;
	// Trụ cầu dưới nước + mũ trụ
	for (const tx of cacTru) {
		const tru = new THREE.BoxGeometry(5.2, yChan + 8, rongCau + 0.6);
		tru.translate(tx, (yChan - 8) / 2, 0);
		nhom.add(bong(new THREE.Mesh(tru, da)));
		const mu = new THREE.BoxGeometry(6.2, 0.7, rongCau + 1.4); mu.translate(tx, yChan + 0.2, 0);
		nhom.add(bong(new THREE.Mesh(mu, daVien)));
	}
	// Mặt cầu, gờ, lan can có lỗ châu mai
	const san = new THREE.BoxGeometry(x1 - x0, 1.0, rongCau + 1.2); san.translate((x0 + x1) / 2, ySan + 0.3, 0);
	nhom.add(bong(new THREE.Mesh(san, daVien)));
	const lc = [];
	for (let x = x0 + 0.6; x < x1 - 0.6; x += 1.4) lc.push(x);
	const khoiLc = new THREE.BoxGeometry(1.1, 1.3, 0.55);
	const imLc = new THREE.InstancedMesh(khoiLc, daVien, lc.length * 2);
	lc.forEach((x, i) => {
		for (const s of [0, 1]) imLc.setMatrixAt(i * 2 + s, new THREE.Matrix4().makeTranslation(x, ySan + 1.45 + (i % 2) * 0.25, s ? rongCau / 2 + 0.3 : -rongCau / 2 - 0.3));
	});
	nhom.add(bong(imLc));
	// Cột đèn lồng trên cầu
	const dong = taoChatLieuDong({ gi: 0.4 });
	const dens = [];
	for (let x = x0 + 8; x < x1 - 4; x += 15) {
		for (const s of [-1, 1]) {
			const zz = s * (rongCau / 2 + 0.3);
			const cot = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 3.2, 8).translate(0, 1.6, 0), dong);
			cot.position.set(x, ySan + 0.8, zz); nhom.add(bong(cot));
			const den = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.7, 0.55), new THREE.MeshBasicMaterial({ color: new THREE.Color(1, 0.62, 0.3) }));
			den.position.set(x, ySan + 4.25, zz); den.userData.denLong = true;
			nhom.add(den); dens.push(den);
			const mu = new THREE.Mesh(new THREE.ConeGeometry(0.5, 0.45, 4).rotateY(Math.PI / 4), dong);
			mu.position.set(x, ySan + 4.83, zz); nhom.add(mu);
		}
	}
	nhom.position.z = z;
	nhom.userData.dens = dens;
	nhom.userData.soKhoi = soKhoi;
	return nhom;
}

// ===== ĐẢO NỔI =====
export function taoDaoNoi(x, y, z, R, sau) {
	const vong = 120, hang = 70;
	const vi = [], ao = [];
	const ox = 37.1, oz = -12.4;
	for (let j = 0; j <= hang; j++) {
		const t = j / hang; // 0 = mép trên, 1 = mũi dưới
		for (let i = 0; i < vong; i++) {
			const th = i / vong * Math.PI * 2;
			const cx = Math.cos(th), cz = Math.sin(th);
			const vien = 1 + 0.18 * fbm3(cx * 1.2 + ox, 0, cz * 1.2 + oz, 3);
			const ranh = Math.pow(1 - Math.abs(NHIEU.noise3d(cx * 4 + ox, t * 1.5, cz * 4)), 6);
			const r = R * vien * Math.pow(1 - t, 0.85) * (1 - 0.12 * ranh) * (1 + 0.1 * fbm3(cx * 3, t * 5, cz * 3, 2));
			const yy = y - sau * Math.pow(t, 1.15) * (1 + 0.15 * fbm3(cx * 2 + 5, 0, cz * 2, 2)) + (t < 0.04 ? 0 : 0);
			vi.push(x + cx * r, yy, z + cz * r);
			ao.push(Math.max(0.3, 1 - ranh * 0.6 - t * 0.35));
		}
	}
	// mặt trên: vòng thu vào tâm, gò nhẹ
	const C = 14;
	const vienTren = [];
	for (let i = 0; i < vong; i++) { const k = i * 3; vienTren.push([vi[k] - x, vi[k + 2] - z]); }
	for (let k = 1; k <= C; k++) {
		const s = 1 - k / (C + 1);
		for (let i = 0; i < vong; i++) {
			const [px, pz] = vienTren[i];
			const xx = px * s, zz = pz * s;
			vi.push(x + xx, y + 2.5 * Math.sin(Math.PI / 2 * (1 - s)) + 1.6 * fbm3(xx * 0.08 + 3, 0, zz * 0.08, 3), z + zz);
			ao.push(1);
		}
	}
	vi.push(x, y + 3.2, z); ao.push(1);
	const tam = vi.length / 3 - 1;
	const cm = [];
	// mặt bên: thứ tự đảo vì hàng đi xuống
	for (let j = 0; j < hang; j++) for (let i = 0; i < vong; i++) {
		const a = j * vong + i, b = j * vong + (i + 1) % vong, c = (j + 1) * vong + i, d = (j + 1) * vong + (i + 1) % vong;
		cm.push(a, b, c, b, d, c);
	}
	// mặt trên: hàng 0 (mép) rồi các vòng trên
	const vongTren = [0];
	for (let k = 1; k <= C; k++) vongTren.push((hang + k) * vong);
	for (let k = 0; k < C; k++) for (let i = 0; i < vong; i++) {
		const a = vongTren[k] + i, b = vongTren[k] + (i + 1) % vong, c = vongTren[k + 1] + i, d = vongTren[k + 1] + (i + 1) % vong;
		cm.push(a, c, b, b, c, d);
	}
	for (let i = 0; i < vong; i++) cm.push(vongTren[C] + i, tam, vongTren[C] + (i + 1) % vong);
	const g = new THREE.BufferGeometry();
	g.setAttribute('position', new THREE.Float32BufferAttribute(vi, 3));
	g.setAttribute('aAO', new THREE.Float32BufferAttribute(ao, 1));
	g.setIndex(cm);
	g.computeVertexNormals();
	const p = g.attributes.position, n = g.attributes.normal;
	const dinh = [], mep = [];
	for (let v = 0; v < p.count; v++) {
		if (n.getY(v) > 0.7 && p.getY(v) > y - 1) dinh.push([p.getX(v), p.getY(v), p.getZ(v), n.getY(v)]);
		if (v < vong * 4 && v % 3 === 0) mep.push([p.getX(v), p.getY(v) - 1, p.getZ(v), n.getX(v), n.getZ(v), 16]);
	}
	return { hinh: g, dinh, mep, mui: new THREE.Vector3(x, y - sau, z) };
}

// ===== TINH THỂ TRONG VÒNG ĐỒNG (vật nhiệm vụ) =====
export function taoTinhThe(x, y, z) {
	const nhom = new THREE.Group();
	nhom.position.set(x, y, z);
	// Tinh thể kiểu thạch anh: lăng trụ sáu cạnh, hai đầu chóp; vỏ trong mờ + lõi phát sáng bên trong.
	const tinh = (r, h, chop) => new THREE.LatheGeometry([
		new THREE.Vector2(0, -h / 2 - chop), new THREE.Vector2(r * 0.96, -h / 2), new THREE.Vector2(r * 1.04, -h * 0.1),
		new THREE.Vector2(r, h / 2), new THREE.Vector2(0, h / 2 + chop)
	], 6);
	const mat = new THREE.MeshPhysicalMaterial({
		color: 0x3fd9c8, emissive: 0x0a6a62, emissiveIntensity: 0.55, roughness: 0.04, metalness: 0,
		clearcoat: 1, clearcoatRoughness: 0.02, iridescence: 0.7, iridescenceIOR: 1.5, flatShading: true,
		transparent: true, opacity: 0.5, side: THREE.DoubleSide, depthWrite: false
	});
	mat.envMapIntensity = 3.0;
	const matLoi = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.25, 2.0, 1.8) });
	const tt = new THREE.Group();
	const vo = new THREE.Mesh(tinh(1.05, 2.6, 1.3), mat);
	vo.renderOrder = 7;
	const loi = new THREE.Mesh(tinh(0.42, 2.0, 0.7), matLoi);
	loi.userData.loiDen = [0.25, 2.0, 1.8];
	tt.add(loi, vo);
	for (let k = 0; k < 4; k++) {
		const nho = new THREE.Mesh(tinh(0.38, 0.9, 0.5), mat);
		const a = k / 4 * Math.PI * 2 + 0.4;
		nho.position.set(Math.cos(a) * 0.75, -1.4 + k * 0.12, Math.sin(a) * 0.75);
		nho.rotation.set(Math.sin(a) * 0.7, 0, -Math.cos(a) * 0.7);
		nho.renderOrder = 7;
		tt.add(nho);
	}
	nhom.add(tt);
	const manh = [];
	const matManh = mat.clone(); matManh.opacity = 0.75;
	for (let i = 0; i < 6; i++) {
		const m = new THREE.Mesh(tinh(0.14, 0.4, 0.2), matManh);
		m.renderOrder = 7;
		nhom.add(m); manh.push(m);
	}
	const dong = taoChatLieuDong({ gi: 0.2, nham: 0.25, mau: 0xd6a04a });
	const v1 = new THREE.Mesh(new THREE.TorusGeometry(3.0, 0.11, 10, 120), dong);
	const v2 = new THREE.Mesh(new THREE.TorusGeometry(3.4, 0.07, 8, 120), dong);
	// tấm khắc chữ rune trên vòng
	const imRune = new THREE.InstancedMesh(new THREE.BoxGeometry(0.42, 0.22, 0.08), dong, 24);
	for (let i = 0; i < 24; i++) {
		const a = i / 24 * Math.PI * 2;
		imRune.setMatrixAt(i, new THREE.Matrix4().compose(new THREE.Vector3(Math.cos(a) * 3.0, Math.sin(a) * 3.0, 0), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), a + Math.PI / 2), new THREE.Vector3(1, 1, 1)));
	}
	const vongNgoai = new THREE.Group(); vongNgoai.add(v1, imRune);
	const vongTrong = new THREE.Group(); vongTrong.add(v2);
	nhom.add(vongNgoai, vongTrong);
	[v1, v2].forEach(o => { o.castShadow = true; });
	const den = new THREE.PointLight(0x40e8d0, 60, 45, 1.6);
	nhom.add(den);
	// vòng phù văn sáng trên mặt nước bên dưới
	const vongNuoc = new THREE.Mesh(new THREE.PlaneGeometry(14, 14).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({
		uniforms: Object.assign({}, CHUNG),
		vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
		fragmentShader: /* glsl */`
			uniform float uTime; uniform float uDem; varying vec2 vUv;
			${GLSL_NHIEU}
			void main(){
				vec2 q = vUv * 2.0 - 1.0; float r = length(q); float a = atan(q.y, q.x);
				float v1 = smoothstep(0.02, 0.0, abs(r - 0.82)) + smoothstep(0.015, 0.0, abs(r - 0.7));
				float ky = step(0.5, fract(a * 24.0 / 6.2832 + uTime * 0.05)) * smoothstep(0.03, 0.0, abs(r - 0.76)) * step(0.3, nh_hash12(vec2(floor(a * 24.0 / 6.2832 + uTime * 0.05), 1.0)));
				float tia = smoothstep(0.012, 0.0, abs(sin(a * 3.0 + uTime * 0.2)) * r) * step(r, 0.68) * step(0.2, r);
				float m = (v1 + ky * 0.8 + tia * 0.5) * (0.75 + 0.25 * sin(uTime * 2.0));
				vec3 c = vec3(0.2, 1.4, 1.25) * m * mix(0.8, 2.0, uDem);
				gl_FragColor = vec4(c, 1.0);
			}`,
		transparent: true, depthWrite: false, blending: THREE.AdditiveBlending
	}));
	vongNuoc.position.y = -y + 0.12;
	nhom.add(vongNuoc);
	nhom.userData.capNhat = (t) => {
		tt.rotation.y = t * 0.4;
		tt.position.y = Math.sin(t * 1.1) * 0.35;
		vongNgoai.rotation.set(Math.PI / 2 + Math.sin(t * 0.3) * 0.35, t * 0.25, 0);
		vongTrong.rotation.set(t * 0.4, Math.PI / 3, t * 0.2);
		manh.forEach((m, i) => {
			const a = t * 0.7 + i / 6 * Math.PI * 2;
			m.position.set(Math.cos(a) * 2.1, Math.sin(a * 2 + i) * 0.6, Math.sin(a) * 2.1);
			m.rotation.y = t * 2 + i;
		});
		den.intensity = 45 + 15 * Math.sin(t * 2.0);
	};
	nhom.userData.den = den;
	return nhom;
}
