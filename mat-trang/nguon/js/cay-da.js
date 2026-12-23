// Cây đa của chú Cuội, hóa bạc. Thân, rễ, vỏ và chùm lá dựng bằng Blender (xem cong-cu/blender/ và README.md);
// file này chỉ mở gói hình đã dựng, gắn chất liệu bạc và rải các chùm lá lên tán.
import * as THREE from 'three';
import { taoNgauNhien, CHUNG, GLSL_GAN_MAT } from './chung.js';
import { doCao } from './dat-trang.js';
import { HINH, GOI, VO_PHAP, VO_MAU, LA_PHAP, LA_MAU } from '../tai-nguyen/cay-da.js';

const V = THREE.Vector3;
const napAnh = (url, lap) => new Promise((ok, hong) => new THREE.TextureLoader().load(url, t => {
	t.flipY = false; t.colorSpace = THREE.NoColorSpace; t.anisotropy = 8; if (lap) t.wrapS = t.wrapT = THREE.RepeatWrapping;
	ok(t);
}, undefined, () => hong(new Error('không mở được ảnh của cây đa'))));

// Gói nhị phân: vị trí và chỗ đứng trên ảnh vỏ (số 16 bit chia đều trong khung bao), pháp tuyến, khe tối, danh sách tam giác.
function moGoi() {
	const b = Uint8Array.from(atob(GOI), c => c.charCodeAt(0)).buffer, { dinh: n, mat, lo, hi, ulo, uhi } = HINH;
	const p16 = new Uint16Array(b, 0, n * 3), u16 = new Uint16Array(b, n * 6, n * 2), n8 = new Int8Array(b, n * 10, n * 3), k8 = new Uint8Array(b, n * 13, n);
	const p = new Float32Array(n * 3), uv = new Float32Array(n * 2), mau = new Uint8Array(n * 3);
	for (let i = 0; i < n; i++) { for (let a = 0; a < 3; a++) { p[i * 3 + a] = lo[a] + (hi[a] - lo[a]) * p16[i * 3 + a] / 65535; mau[i * 3 + a] = k8[i]; } for (let a = 0; a < 2; a++) uv[i * 2 + a] = ulo[a] + (uhi[a] - ulo[a]) * u16[i * 2 + a] / 65535; }
	const g = new THREE.BufferGeometry();
	g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
	g.setAttribute('normal', new THREE.BufferAttribute(n8.slice(), 3, true)); g.setAttribute('color', new THREE.BufferAttribute(mau, 3, true));
	g.setIndex(new THREE.BufferAttribute(new Uint16Array(b, n * 14 + (n * 14) % 2, mat * 3).slice(), 1));
	return g;
}

// vệt sáng không cháy trắng
const GLSL_BOT_CHAY = '{ float dl = max(outgoingLight.r, max(outgoingLight.g, outgoingLight.b)); if (dl > 0.9) outgoingLight *= (0.9 + (dl - 0.9) / (1.0 + 0.9 * (dl - 0.9))) / dl; }';

// Vỏ bạc cổ: gờ nổi sáng bóng, rãnh sâu bám gỉ đen. Ảnh vỏ có sẵn pháp tuyến và khe tối nên mỗi điểm ảnh chỉ đọc ảnh 3 lần.
function chatLieuVo(phap, mau) {
	const m = new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 1, roughness: 0.4, vertexColors: true, normalMap: phap });
	m.envMapIntensity = 1.15;
	m.onBeforeCompile = s => {
		Object.assign(s.uniforms, CHUNG, { uVoMau: { value: mau } });
		s.fragmentShader = s.fragmentShader
			.replace('#include <common>', '#include <common>\nuniform sampler2D uVoMau; uniform float uPhanChieu, uGocPx;')
			.replace('#include <map_fragment>', `
				vec3 voP = texture2D(normalMap, vNormalMapUv).xyz, voM = texture2D(uVoMau, vNormalMapUv).xyz, voN = vec3(0.5, 0.5, 1.0); // voP: pháp tuyến xy + khe tối; voM: gờ nổi, mã sợi
				float voXa = length(vViewPosition) * uGocPx, voGan = smoothstep(0.030, 0.006, voXa); // cỡ một điểm ảnh trên vỏ, tính bằng mét
				if (uPhanChieu < 0.5) voN = mix(voN, texture2D(normalMap, vNormalMapUv * vec2(3.0, 2.0) + vec2(0.37, 0.11)).xyz, voGan); // thớ nhỏ, chỉ hiện khi nhìn gần
				float voKhe = voP.z * mix(1.0, voN.z, 0.55), go = smoothstep(0.20, 0.60, voM.x + (voN.z - 1.0) * 0.12) * voKhe;
				diffuseColor.rgb *= mix(vec3(0.115, 0.12, 0.165), vec3(0.80, 0.81, 0.86) * (0.86 + 0.26 * voM.y), go);`)
			.replace('#include <roughnessmap_fragment>', 'float roughnessFactor = mix(0.74, 0.33 + 0.10 * voM.y, go) + 0.10 * smoothstep(0.02, 0.10, voXa);')
			.replace('#include <metalnessmap_fragment>', 'float metalnessFactor = mix(0.6, 1.0, go);')
			.replace('#include <normal_fragment_maps>', `if (uPhanChieu < 0.5) { vec2 nx = voP.xy * 2.0 - 1.0 + (voN.xy * 2.0 - 1.0) * 0.5; normal = normalize(tbn * vec3(nx, sqrt(max(1.0 - dot(nx, nx), 0.06)))); }`)
			.replace('#include <opaque_fragment>', GLSL_BOT_CHAY + '\n#include <opaque_fragment>');
	};
	m.customProgramCacheKey = () => 'vo-bac-blender';
	return m;
}

// Một chùm lá = một tấm tám cạnh hơi khum (8 tam giác) dán ảnh chụp chùm 10 đến 14 lá dựng thật trong Blender.
function hinhChum() {
	const p = [0, 0, 0.06], u = [0.5, 0.5], f = [];
	for (let i = 0; i < 8; i++) { const a = (i + 0.5) / 8 * Math.PI * 2, c = Math.cos(a), s = Math.sin(a); p.push(c * 0.74, s * 0.74, -0.24); u.push(0.5 + c * 0.5, 0.5 + s * 0.5); f.push(0, 1 + i, 1 + (i + 1) % 8); }
	const g = new THREE.BufferGeometry();
	g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); g.setIndex(f); g.computeVertexNormals();
	return g;
}
// ảnh lá có 4 chùm khác nhau (2 hàng, 2 cột); aO.x = số thứ tự chùm
const GLSL_O_LA = '#include <uv_vertex>\nvAlphaMapUv = (uv + vec2(mod(aO.x, 2.0), floor(aO.x * 0.5))) * 0.5;';
function chatLieuLa(phap, mau) {
	const m = new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 0.9, roughness: 0.38, side: THREE.DoubleSide, alphaMap: mau, alphaTest: 0.5, alphaToCoverage: true });
	m.envMapIntensity = 1.15;
	m.onBeforeCompile = s => {
		Object.assign(s.uniforms, CHUNG, { uLaPhap: { value: phap } });
		s.vertexShader = s.vertexShader
			.replace('#include <common>', '#include <common>\nattribute vec3 aTan; attribute vec2 aO; uniform float uTime, uPhanChieu; varying vec3 vX, vY, vTanN; varying vec2 vO;')
			.replace('#include <uv_vertex>', GLSL_O_LA)
			.replace('#include <begin_vertex>', `#include <begin_vertex>
				float pha = aTan.x * 37.0 + aTan.z * 23.0; vO = vec2(fract(pha * 1.7), aO.y); transformed.z += 0.035 * sin(uTime * 0.9 + pha) * dot(position.xy, vec2(cos(pha), sin(pha))); transformed *= 1.0 + 0.22 * uPhanChieu;
				mat3 mL = mat3(modelViewMatrix) * mat3(instanceMatrix); vX = normalize(mL[0]); vY = normalize(mL[1]); vTanN = mat3(modelViewMatrix) * aTan;`);
		s.fragmentShader = s.fragmentShader
			.replace('#include <common>', '#include <common>\nuniform sampler2D uLaPhap; varying vec3 vX, vY, vTanN; varying vec2 vO; uniform float uCauVong, uPhanChieu;')
			.replace('#include <map_fragment>', GLSL_GAN_MAT)
			.replace('#include <alphamap_fragment>', `vec4 laM = texture2D(alphaMap, vAlphaMapUv), laP = texture2D(uLaPhap, vAlphaMapUv); diffuseColor.a *= laM.g; // laM: gân, mép lá, mã lá; laP: pháp tuyến xy + khe tối
				float laKhe = laP.z, laMa = fract(laM.b * 3.7 + vO.x);
				diffuseColor.rgb *= vec3(0.76, 0.79, 0.84) * vO.y * (0.30 + 0.75 * laKhe) * (1.0 - 0.50 * laM.r) * (0.90 + 0.26 * laMa);`)
			.replace('#include <normal_fragment_maps>', `{
					vec2 nx = laP.xy * 2.0 - 1.0; float mat = gl_FrontFacing ? 1.0 : -1.0;
					normal = normalize(vX * nx.x + vY * nx.y + cross(vX, vY) * sqrt(max(1.0 - dot(nx, nx), 0.02))) * mat;
					vec3 tN = normalize(vTanN); normal = normalize(mix(normal, dot(tN, normal) < 0.0 ? -tN : tN, 0.30)); // trộn với hướng của cả tán để tán có khối sáng tối rõ
					float ct = abs(dot(normal, normalize(vViewPosition)));
					vec3 cv = 0.5 + 0.5 * cos(6.2831 * ((0.75 + 0.55 * laMa + 0.3 * ct) * vec3(1.0, 1.22, 1.5) + vec3(0.02, 0.10, 0.20)));
					cv.g = min(cv.g, 0.5 * (cv.r + cv.b) + 0.10);
					diffuseColor.rgb *= mix(vec3(1.0), 0.5 + 0.9 * cv, uCauVong * 0.55 * smoothstep(0.35, 0.9, laMa));
				}`);
		s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', GLSL_BOT_CHAY + '\n#include <opaque_fragment>');
	};
	m.customProgramCacheKey = () => 'la-bac-blender';
	return m;
}

export async function taoCayDa(o) {
	const nn = taoNgauNhien(77), [vP, vM, lP, lM] = await Promise.all([napAnh(VO_PHAP, true), napAnh(VO_MAU, true), napAnh(LA_PHAP), napAnh(LA_MAU)]);
	const nhom = new THREE.Group(); nhom.position.set(o.x, doCao(o.x, o.z) - 0.2, o.z);
	const than = new THREE.Mesh(moGoi(), chatLieuVo(vP, vM)); than.castShadow = than.receiveShadow = true; than.userData.giu = true; than.name = 'thân và rễ'; nhom.add(than);
	// ---- chùm lá: rải lần lượt từng cụm, nên nửa đầu danh sách vẫn phủ đều cả tán ----
	const tan = HINH.tan.map(c => ({ p: new V(c[0], c[1], c[2]), R: c[3] })), tong = tan.length * o.soChum, g = hinhChum(), aTan = new Float32Array(tong * 3), aO = new Float32Array(tong * 2);
	const la = new THREE.InstancedMesh(g, chatLieuLa(lP, lM), tong), m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), q2 = new THREE.Quaternion(), d = new V(), p = new V(), h = new V(), nT = new V(), nX = new V(), Z = new V(0, 0, 1), tam = new V(0, 13.2, 0);
	let i = 0;
	for (let k = 0; k < o.soChum; k++) for (const c of tan) {
		do d.set(nn() * 2 - 1, nn() * 2 - 1, nn() * 2 - 1); while (d.lengthSq() > 1 || d.lengthSq() < 0.02);
		d.normalize();
		const rr = c.R * (0.52 + 0.56 * Math.sqrt(nn())), co = nn.khoang(1.0, 1.42) * (o.coLa || 1), ru = nn() < 0.62 - 0.45 * d.y; // ru: nhánh rủ, nhiều ở rìa và mặt dưới tán
		p.set(c.p.x + d.x * rr, c.p.y + d.y * rr * 0.55, c.p.z + d.z * rr);
		h.set(d.x + nn.khoang(-0.5, 0.5), (ru ? 0.15 + d.y * 0.3 : d.y * 0.7 + 0.12) + nn.khoang(-0.45, 0.45), d.z + nn.khoang(-0.5, 0.5)).normalize(); // chùm lá hướng ra ngoài tán, hơi ngửa lên
		if (ru) { nX.set(h.z, 0, -h.x).normalize(); q.setFromRotationMatrix(m4.makeBasis(nX, nT.crossVectors(h, nX), h)); q2.setFromAxisAngle(Z, nn.khoang(-0.8, 0.8)); } // ngọn nhánh chúc xuống
		else { q.setFromUnitVectors(Z, h); q2.setFromAxisAngle(Z, nn() * 6.283); }
		q.multiply(q2);
		la.setMatrixAt(i, m4.compose(p, q, new V(co, co, co)));
		nT.copy(d).multiplyScalar(0.7).add(h.copy(p).sub(tam).normalize()).add(new V(0, 0.15, 0)).normalize(); aTan.set([nT.x, nT.y, nT.z], i * 3);
		aO[i * 2] = (ru ? 2 : 0) + (nn() < 0.5 ? 0 : 1); aO[i * 2 + 1] = 0.42 + 0.58 * THREE.MathUtils.smoothstep(rr / c.R, 0.55, 1.0) * (0.65 + 0.35 * Math.max(0, 0.5 + 0.5 * d.y)); // chùm sâu trong tán tối hơn
		i++;
	}
	g.setAttribute('aTan', new THREE.InstancedBufferAttribute(aTan, 3)); g.setAttribute('aO', new THREE.InstancedBufferAttribute(aO, 2));
	const bong = new THREE.MeshDepthMaterial(); // bóng đổ cũng cắt theo mép lá
	bong.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 aO;').replace('#include <uv_vertex>', GLSL_O_LA); };
	la.customDepthMaterial = bong; la.castShadow = la.receiveShadow = true; la.computeBoundingSphere(); la.name = 'tán lá'; nhom.add(la);
	nhom.userData.soi = b => { la.count = b ? tong >> 1 : tong; }; // ảnh soi dưới hồ: nửa số chùm, mỗi chùm to hơn (xem uPhanChieu)
	return nhom;
}
