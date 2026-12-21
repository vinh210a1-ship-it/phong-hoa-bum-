// Cây, bụi, dây leo: tán lá dựng từ nhiều tấm lá (ảnh lá vẽ bằng canvas),
// pháp tuyến hướng ra từ tâm chùm lá nên tán sáng mềm như tranh; có gió lay và nắng xuyên lá.
import * as THREE from 'three';
import { taoNgauNhien, CHUNG, gopHinh } from './chung.js';

// Ảnh lá: vẽ ~46 chiếc lá có gân lên nền trong suốt.
function veAnhLa() {
	const N = 512;
	const cv = document.createElement('canvas');
	cv.width = cv.height = N;
	const g = cv.getContext('2d');
	const nn = taoNgauNhien(31);
	for (let k = 0; k < 46; k++) {
		const r = Math.sqrt(nn()) * N * 0.4;
		const a = nn() * Math.PI * 2;
		const x = N / 2 + Math.cos(a) * r, y = N / 2 + Math.sin(a) * r;
		const dai = nn.khoang(48, 92), rong = dai * nn.khoang(0.32, 0.46);
		g.save();
		g.translate(x, y);
		g.rotate(a + Math.PI / 2 + nn.khoang(-0.7, 0.7));
		const sang = nn.khoang(38, 62), sac = nn.khoang(78, 108);
		const grad = g.createLinearGradient(0, -dai / 2, 0, dai / 2);
		grad.addColorStop(0, `hsl(${sac},${nn.khoang(38, 55)}%,${sang + 8}%)`);
		grad.addColorStop(1, `hsl(${sac - 8},${nn.khoang(40, 58)}%,${sang - 10}%)`);
		g.fillStyle = grad;
		g.beginPath();
		g.moveTo(0, -dai / 2);
		g.bezierCurveTo(rong, -dai / 4, rong * 0.8, dai / 4, 0, dai / 2);
		g.bezierCurveTo(-rong * 0.8, dai / 4, -rong, -dai / 4, 0, -dai / 2);
		g.fill();
		g.strokeStyle = `hsla(${sac + 10},40%,${sang + 22}%,0.55)`;
		g.lineWidth = 1.6;
		g.beginPath(); g.moveTo(0, -dai / 2 + 3); g.lineTo(0, dai / 2 - 2); g.stroke();
		g.lineWidth = 0.9;
		for (let s = -3; s <= 3; s++) {
			if (!s) continue;
			const yy = s * dai / 9;
			g.beginPath(); g.moveTo(0, yy); g.lineTo(Math.sign(s) * rong * 0.55, yy - dai / 9); g.stroke();
			g.beginPath(); g.moveTo(0, yy); g.lineTo(-Math.sign(s) * rong * 0.55, yy - dai / 9); g.stroke();
		}
		g.restore();
	}
	const t = new THREE.CanvasTexture(cv);
	t.colorSpace = THREE.SRGBColorSpace;
	t.anisotropy = 4;
	return t;
}

let ANH_LA = null;
export function anhLa() { return ANH_LA || (ANH_LA = veAnhLa()); }

// Vật liệu lá: cạnh lá sắc nhờ alpha-to-coverage, gió lay, nắng xuyên khi nhìn ngược sáng.
export function taoChatLieuLa() {
	const m = new THREE.MeshStandardMaterial({
		map: anhLa(), vertexColors: true, side: THREE.DoubleSide,
		roughness: 0.78, metalness: 0, alphaTest: 0.42
	});
	m.envMapIntensity = 0.5;
	m.onBeforeCompile = (s) => {
		Object.assign(s.uniforms, CHUNG);
		s.vertexShader = s.vertexShader
			.replace('#include <common>', '#include <common>\nuniform float uTime;')
			.replace('#include <begin_vertex>', `#include <begin_vertex>
				{
					vec3 goc = vec3(0.0);
					#ifdef USE_INSTANCING
					goc = instanceMatrix[3].xyz;
					#endif
					float gio = sin(uTime * 1.6 + goc.x * 0.13 + goc.z * 0.11 + position.y * 0.45) * 0.55
					          + sin(uTime * 3.3 + position.x * 1.9 + position.z * 1.7) * 0.25;
					transformed.xz += gio * 0.05 * max(position.y, 0.0) * vec2(1.0, 0.6);
					transformed.y += sin(uTime * 4.1 + position.x * 3.0 + goc.z) * 0.03;
				}`);
		s.fragmentShader = s.fragmentShader
			.replace('#include <common>', '#include <common>\nuniform vec3 uSunDir; uniform vec3 uSunCol; uniform float uDem;')
			.replace('#include <alphatest_fragment>', `
				diffuseColor.a = clamp((diffuseColor.a - 0.42) / max(fwidth(diffuseColor.a), 0.0001) + 0.5, 0.0, 1.0);
				if (diffuseColor.a < 0.45) discard;`)
			.replace('#include <opaque_fragment>', `
				{
					vec3 sunV = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz);
					float xuyen = pow(max(dot(-normalize(vViewPosition), sunV), 0.0), 4.0);
					outgoingLight += diffuseColor.rgb * uSunCol * xuyen * 0.5 * (1.0 - uDem * 0.85);
				}
				#include <opaque_fragment>`);
	};
	m.customProgramCacheKey = () => 'la';
	return m;
}

export function taoChatLieuVo() {
	const m = new THREE.MeshStandardMaterial({ color: 0x4a3426, roughness: 0.95, vertexColors: true });
	return m;
}

// Ống thuôn (thân, cành) dọc một đường cong.
function ongThuon(diem, r0, r1, vong = 7, mau = [1, 1, 1]) {
	const cong = new THREE.CatmullRomCurve3(diem);
	const doan = Math.max(3, diem.length * 3);
	const khung = cong.computeFrenetFrames(doan, false);
	const vi = [], ch = [], cm = [];
	for (let j = 0; j <= doan; j++) {
		const t = j / doan;
		const p = cong.getPointAt(t);
		const n = khung.normals[j], b = khung.binormals[j];
		const r = r0 + (r1 - r0) * t;
		for (let i = 0; i < vong; i++) {
			const a = i / vong * Math.PI * 2;
			const ca = Math.cos(a), sa = Math.sin(a);
			vi.push(p.x + r * (ca * n.x + sa * b.x), p.y + r * (ca * n.y + sa * b.y), p.z + r * (ca * n.z + sa * b.z));
			const sang = 0.7 + 0.3 * t;
			ch.push(mau[0] * sang, mau[1] * sang, mau[2] * sang);
		}
	}
	for (let j = 0; j < doan; j++) for (let i = 0; i < vong; i++) {
		const a = j * vong + i, b = j * vong + (i + 1) % vong, c = (j + 1) * vong + i, d = (j + 1) * vong + (i + 1) % vong;
		cm.push(a, b, c, b, d, c);
	}
	const g = new THREE.BufferGeometry();
	g.setAttribute('position', new THREE.Float32BufferAttribute(vi, 3));
	g.setAttribute('color', new THREE.Float32BufferAttribute(ch, 3));
	g.setIndex(cm);
	g.computeVertexNormals();
	return g;
}

// Một chùm lá: nhiều tấm lá đặt trong khối cầu, pháp tuyến hướng ra từ tâm.
function chumLa(nn, tam, R, soTam, coTam, aoGoc = 1) {
	const vi = [], pt = [], uv = [], ch = [], cm = [];
	const q = new THREE.Quaternion(), e = new THREE.Euler();
	const goc = [[-0.5, -0.5], [0.5, -0.5], [0.5, 0.5], [-0.5, 0.5]];
	for (let k = 0; k < soTam; k++) {
		const d = new THREE.Vector3(nn() * 2 - 1, nn() * 2 - 1, nn() * 2 - 1);
		if (d.lengthSq() > 1 || d.lengthSq() < 0.01) { k--; continue; }
		d.normalize();
		const rr = R * (0.55 + 0.45 * Math.sqrt(nn()));
		const p = tam.clone().addScaledVector(d, rr);
		p.y -= (d.y < 0 ? 0.25 * R * -d.y : 0);
		e.set(nn() * Math.PI * 2, nn() * Math.PI * 2, nn() * Math.PI * 2);
		q.setFromEuler(e);
		const s = coTam * (0.75 + 0.5 * nn());
		const n = d.clone().multiplyScalar(0.85).add(new THREE.Vector3(0, 0.35, 0)).normalize();
		const sang = aoGoc * (0.32 + 0.68 * Math.min(1, Math.max(0, 0.5 + 0.5 * d.y)) * (0.55 + 0.45 * rr / R));
		const lech = nn() * 0.12;
		const base = vi.length / 3;
		for (const [gx, gy] of goc) {
			const v = new THREE.Vector3(gx * s, gy * s, 0).applyQuaternion(q).add(p);
			vi.push(v.x, v.y, v.z); pt.push(n.x, n.y, n.z);
			uv.push(gx + 0.5, gy + 0.5);
			ch.push(sang * (1 - lech), sang, sang * (1 - lech * 2));
		}
		cm.push(base, base + 1, base + 2, base, base + 2, base + 3);
	}
	const g = new THREE.BufferGeometry();
	g.setAttribute('position', new THREE.Float32BufferAttribute(vi, 3));
	g.setAttribute('normal', new THREE.Float32BufferAttribute(pt, 3));
	g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
	g.setAttribute('color', new THREE.Float32BufferAttribute(ch, 3));
	g.setIndex(cm);
	return g;
}

// Mẫu cây: 'tan' (cây tán rộng), 'bui' (bụi thấp), 'tung' (cây tùng thon).
export function taoMauCay(kieu, hat = 1, mat = 1, xa = false) {
	const nn = taoNgauNhien(hat);
	const than = [], la = [];
	const mauVo = [0.85, 0.78, 0.72];
	if (kieu === 'tan') {
		const cao = 7;
		const cong = [new THREE.Vector3(0, -0.6, 0)];
		let x = 0, z = 0;
		for (let i = 1; i <= 4; i++) { x += nn.khoang(-0.4, 0.4); z += nn.khoang(-0.4, 0.4); cong.push(new THREE.Vector3(x, cao * i / 4, z)); }
		than.push(ongThuon(cong, 0.38, 0.12, 8, mauVo));
		const tamTan = [new THREE.Vector3(x, cao + 1.2, z)];
		const soCanh = 4 + Math.floor(nn() * 2);
		for (let k = 0; k < soCanh; k++) {
			const a = k / soCanh * Math.PI * 2 + nn() * 0.8;
			const h = cao * nn.khoang(0.5, 0.85);
			const goc = new THREE.Vector3(x * h / cao, h, z * h / cao);
			const dai = nn.khoang(2.4, 3.6);
			const dau = goc.clone().add(new THREE.Vector3(Math.cos(a) * dai, nn.khoang(1.0, 2.2), Math.sin(a) * dai));
			const giua = goc.clone().lerp(dau, 0.5).add(new THREE.Vector3(0, 0.4, 0));
			if(!xa) than.push(ongThuon([goc, giua, dau], 0.16, 0.05, 6, mauVo));
			tamTan.push(dau.clone().add(new THREE.Vector3(0, 0.6, 0)));
		}
		tamTan.forEach((t, i) => la.push(chumLa(nn, t, i ? nn.khoang(1.8, 2.4) : 2.7, Math.round((i ? 46 : 64) * mat), 1.7, 0.85 + 0.15 * (t.y / (cao + 2)))));
	} else if (kieu === 'bui') {
		for (let k = 0; k < 3; k++) {
			const t = new THREE.Vector3(nn.khoang(-1.2, 1.2), nn.khoang(0.5, 1.1), nn.khoang(-1.2, 1.2));
			la.push(chumLa(nn, t, nn.khoang(1.0, 1.5), Math.round(26 * mat), 1.15, 0.8));
		}
		than.push(ongThuon([new THREE.Vector3(0, -0.4, 0), new THREE.Vector3(0.1, 0.6, 0)], 0.12, 0.06, 5, mauVo));
	} else {
		const cao = 11;
		than.push(ongThuon([new THREE.Vector3(0, -0.6, 0), new THREE.Vector3(nn.khoang(-0.2, 0.2), cao * 0.5, 0), new THREE.Vector3(0, cao, 0)], 0.3, 0.06, 7, mauVo));
		const tang = 7;
		for (let k = 0; k < tang; k++) {
			const y = 2.4 + k * (cao - 2) / tang;
			const R = 2.1 * (1 - k / tang) + 0.5;
			la.push(chumLa(nn, new THREE.Vector3(0, y, 0), R, Math.round(26 * mat), 1.25, 0.65 + 0.35 * k / tang));
		}
	}
	return { than: gopHinh(than), la: gopHinh(la) };
}

// Trồng một loại cây theo danh sách vị trí: hai InstancedMesh (thân, lá) dùng chung ma trận.
export function trongCay(mau, viTri, matLa, matVo) {
	const n = viTri.length;
	const imLa = new THREE.InstancedMesh(mau.la, matLa, n);
	const imThan = new THREE.InstancedMesh(mau.than, matVo, n);
	const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3();
	const mau3 = new THREE.Color();
	viTri.forEach((v, i) => {
		p.set(v.x, v.y, v.z);
		q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), v.xoay || 0);
		if (v.nghieng) q.multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(v.nghieng[0], 0, v.nghieng[1])));
		s.setScalar(v.co || 1);
		m4.compose(p, q, s);
		imLa.setMatrixAt(i, m4); imThan.setMatrixAt(i, m4);
		mau3.setHSL(v.sac ?? 0.27, v.dam ?? 0.55, v.sang ?? 0.5);
		imLa.setColorAt(i, mau3);
	});
	imLa.userData.tanLa = true;
 imLa.castShadow = imThan.castShadow = true;
	imLa.receiveShadow = imThan.receiveShadow = true;
	imLa.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: anhLa(), alphaTest: 0.5, side: THREE.DoubleSide });
	imLa.computeBoundingSphere(); imThan.computeBoundingSphere();
	const nhom = new THREE.Group();
	nhom.add(imThan, imLa);
	return nhom;
}

// Dây leo rủ xuống từ mép đá (toạ độ thế giới, gộp thành một hình).
export function taoDayLeo(diemTreo, hat = 3) {
	const nn = taoNgauNhien(hat);
	const vi = [], pt = [], uv = [], ch = [], cm = [];
	const goc = [[-0.5, -0.5], [0.5, -0.5], [0.5, 0.5], [-0.5, 0.5]];
	for (const d of diemTreo) {
		const [x, y, z, nx, nz] = d;
		const dai = nn.khoang(3, d[5] || 13);
		const soLa = Math.round(dai / 0.45);
		const lenN = Math.hypot(nx, nz) || 1;
		const ux = nx / lenN, uz = nz / lenN;
		for (let k = 0; k < soLa; k++) {
			const t = k / soLa;
			const yy = y - t * dai;
			const lac = Math.sin(t * 3 + x) * 0.12;
			const px = x + ux * (0.4 + t * 0.6) + uz * lac, pz = z + uz * (0.4 + t * 0.6) - ux * lac;
			const s = (1.1 - t * 0.5) * nn.khoang(0.8, 1.2);
			const a = nn() * Math.PI * 2;
			const ca = Math.cos(a), sa = Math.sin(a);
			const base = vi.length / 3;
			const sang = 0.3 + 0.3 * (1 - t) * nn.khoang(0.7, 1);
			for (const [gx, gy] of goc) {
				const lx = (gx * ca - gy * sa) * s, ly = (gx * sa + gy * ca) * s;
				vi.push(px - uz * lx, yy + ly, pz + ux * lx);
				pt.push(ux * 0.8, 0.45, uz * 0.8);
				uv.push(gx + 0.5, gy + 0.5);
				ch.push(sang * 0.9, sang, sang * 0.75);
			}
			cm.push(base, base + 1, base + 2, base, base + 2, base + 3);
		}
	}
	const g = new THREE.BufferGeometry();
	g.setAttribute('position', new THREE.Float32BufferAttribute(vi, 3));
	g.setAttribute('normal', new THREE.Float32BufferAttribute(pt, 3));
	g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
	g.setAttribute('color', new THREE.Float32BufferAttribute(ch, 3));
	g.setIndex(cm);
	return g;
}
