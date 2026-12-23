// Hồ bạc: gương kim loại lỏng. Vẽ lại cả cảnh từ phía dưới mặt hồ (soi gương thật), rồi lệch ảnh rất nhẹ theo gợn.
import * as THREE from 'three';
import { Water } from 'three/addons/objects/Water.js';
import { CHUNG, GLSL_NHIEU, taoNgauNhien, GLSL_TRANG } from './chung.js';
import { VAN, GLSL_DOC_KHOI } from './van-san.js';
import { TRANG, KHUNG_BO, taoAnhBo, kcHo, doCao, BO_CUC } from './dat-trang.js';

const KICH = { cao: 2048, vua: 1280, thap: 512 };

// Phần hồ đang nằm trong màn hình, đo bằng khung chữ nhật bao quanh (tọa độ màn hình -1..1); null nếu không thấy hồ.
// Ảnh soi chỉ cần vẽ trong khung đó, nên rẻ hơn mà từng điểm ảnh vẫn y như khi vẽ cả tấm.
const O = 5, MEP_MAN = 0.14;
function taoKhungHo(x0, x1, z0, z1) {
	const o = [], m = new THREE.Matrix4(), X = new Float64Array(4), Y = new Float64Array(4), W = new Float64Array(4), GAN = 0.05;
	for (let x = x0; x < x1; x += O) for (let z = z0; z < z1; z += O) if (kcHo(x + O / 2, z + O / 2) < O * 0.75 + 2.5) o.push(x, z);
	return camera => {
		const e = m.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse).elements; let a0 = 2, a1 = -2, b0 = 2, b1 = -2;
		const them = (x, y, w) => { const u = Math.max(-1, Math.min(1, x / w)), v = Math.max(-1, Math.min(1, y / w)); if (u < a0) a0 = u; if (u > a1) a1 = u; if (v < b0) b0 = v; if (v > b1) b1 = v; };
		for (let i = 0; i < o.length; i += 2) {
			let trai = 0, phai = 0, duoi = 0, tren = 0, sau = 0;
			for (let k = 0; k < 4; k++) {
				const x = o[i] + (k === 1 || k === 2 ? O : 0), z = o[i + 1] + (k > 1 ? O : 0);
				X[k] = e[0] * x + e[8] * z + e[12]; Y[k] = e[1] * x + e[9] * z + e[13]; W[k] = e[3] * x + e[11] * z + e[15];
				if (X[k] < -W[k]) trai++; if (X[k] > W[k]) phai++; if (Y[k] < -W[k]) duoi++; if (Y[k] > W[k]) tren++; if (W[k] < GAN) sau++;
			}
			if (trai === 4 || phai === 4 || duoi === 4 || tren === 4 || sau === 4) continue;
			for (let k = 0; k < 4; k++) {
				const j = (k + 1) & 3;
				if (W[k] >= GAN) them(X[k], Y[k], W[k]);
				if ((W[k] >= GAN) !== (W[j] >= GAN)) { const t = (W[k] - GAN) / (W[k] - W[j]); them(X[k] + t * (X[j] - X[k]), Y[k] + t * (Y[j] - Y[k]), GAN); }
			}
		}
		return a1 > a0 && b1 > b0 ? [Math.max(-1, a0 - MEP_MAN), Math.min(1, a1 + MEP_MAN), Math.max(-1, b0 - MEP_MAN), Math.min(1, b1 + MEP_MAN)] : null;
	};
}

export function taoHoBac(chatLuong, tiLe = 16 / 9) {
	const g = new THREE.PlaneGeometry(170, 165);
	const rong = KICH[chatLuong] || 1280;
	const ho = new Water(g, { textureWidth: rong, textureHeight: Math.round(rong / Math.max(1, tiLe)), fog: false });
	const u = ho.material.uniforms;
	if (chatLuong !== 'thap') u.mirrorSampler.value.renderTarget.samples = 4; // khử răng cưa cho ảnh soi, nếu không bóng cây bạc bị vỡ ô
	Object.assign(u, CHUNG, TRANG, VAN, {
		tBo: { value: taoAnhBo() },
		uKhungBo: { value: new THREE.Vector4(KHUNG_BO.x0, KHUNG_BO.z0, 1 / KHUNG_BO.rong, 1 / KHUNG_BO.dai) },
		uBac: { value: new THREE.Color(0.92, 0.95, 0.98) }, uVan: { value: 0.3 }, uGon: { value: 1 }, uPhan: { value: new THREE.Vector2(1, 1) }, uFov: { value: new THREE.Vector2(1.2, 0.8) },
		uMang: { value: new THREE.Color(0.02, 0.025, 0.035) },
		uCham: { value: new THREE.Vector4() }, uLoang: { value: new THREE.Vector2() }, // chỗ dây đồng chạm hồ: (x, z, số giây, độ mạnh) và (bán kính vùng xanh, độ sáng)
		uGiot: { value: [new THREE.Vector3(-11.5, -14, 0), new THREE.Vector3(6.5, 17, 2.2), new THREE.Vector3(-17, -7.5, 4.1), new THREE.Vector3(24, -24, 1.3)] }
	});
	ho.material.fragmentShader = /* glsl */`
		uniform sampler2D mirrorSampler, tBo; uniform vec3 eye, uBac, uVienHo, uMang; uniform vec4 uKhungBo; uniform vec2 uFov, uPhan;
		uniform float uTime, uVan, uGon; uniform vec3 uGiot[4]; uniform vec4 uCham; uniform vec2 uLoang;
		varying vec4 mirrorCoord; varying vec4 worldPosition;
		${GLSL_NHIEU}
		${GLSL_TRANG}
		${GLSL_DOC_KHOI}
		float doBo(vec2 p){ return texture2D(tBo, (p - uKhungBo.xy) * uKhungBo.zw).r; }
		void main(){
			vec3 P = worldPosition.xyz, E = eye - P; float D = length(E); vec3 Vv = E / D;
			float trong = -doBo(P.xz); // mét từ bờ vào lòng hồ
			if (trong < -2.5) discard;
			vec2 g = vec2(0.0);
			mat2 q1 = mat2(0.8, 0.6, -0.6, 0.8);
			g += tr_vn(P.xz * 0.16 + vec2(uTime * 0.05, -uTime * 0.035)).yz * 0.0042;
			g += q1 * tr_vn(P.xz * q1 * 0.55 + vec2(-uTime * 0.11, uTime * 0.09)).yz * 0.0022;
			g += tr_vn(P.xz * 2.1 + vec2(uTime * 0.2, uTime * 0.26)).yz * 0.0010 * smoothstep(60.0, 8.0, D);
			for (int i = 0; i < 4; i++) {
				vec2 q = P.xz - uGiot[i].xy; float r = length(q) + 1e-3;
				float dau = mod(uTime * 1.1 + uGiot[i].z * 3.0, 14.0);
				float w = exp(-pow((r - dau * 1.15) / 1.5, 2.0)) * exp(-r * 0.10) * smoothstep(14.0, 10.0, dau);
				g += q / r * cos((r - dau * 1.15) * 7.0) * w * 0.018;
			}
			float rC = length(P.xz - uCham.xy) + 1e-3;
			if (uCham.w > 0.001) {
				vec2 q = (P.xz - uCham.xy) / rC; float t = uCham.z;
				g += q * cos((rC - t * 1.9) * 4.4) * exp(-pow((rC - t * 1.9) / 2.0, 2.0)) * exp(-t * 0.24) * 0.075 * uCham.w;
				g += q * sin(rC * 7.0 - t * 9.0) * exp(-rC * 1.3 - t * 1.1) * 0.16 * uCham.w;
			}
			g *= uGon;
			// mép hồ: bạc lỏng không thấm đất nên mặt vồng lên rồi cụp xuống
			vec2 e = vec2(0.35, 0.0);
			vec2 hB = vec2(doBo(P.xz + e.xy) - doBo(P.xz - e.xy), doBo(P.xz + e.yx) - doBo(P.xz - e.yx));
			float mep = smoothstep(0.42, 0.0, trong);
			g += -normalize(hB + 1e-5) * mep * mep * 0.16;
			// đổi độ nghiêng mặt gương thành độ lệch ảnh (ảnh soi quay gấp đôi góc nghiêng)
			vec2 toi = -normalize(Vv.xz + 1e-6), ben = vec2(-toi.y, toi.x);
			vec2 lech = vec2(2.0 * dot(g, ben) * max(Vv.y, 0.06) / uFov.x, 2.0 * dot(g, toi) / uFov.y);
			vec2 uv = mirrorCoord.xy / mirrorCoord.w * uPhan + lech; // uPhan: phần tấm ảnh soi thật sự được vẽ
			vec3 soi = min(texture2D(mirrorSampler, clamp(uv, vec2(0.001), uPhan - 0.001)).rgb, vec3(40.0));
			float F = 0.90 + 0.10 * pow(1.0 - max(Vv.y, 0.0), 5.0);
			vec3 c = soi * uBac * F;
			// váng màu cầu vồng rất mỏng trên mặt bạc, cuộn chậm
			float cuon = vs_may(vec3(P.xz * 0.045 + 0.4 * tr_vn(P.xz * 0.07 + uTime * 0.01).yz, uTime * 0.012));
			vec3 cv = 0.5 + 0.5 * cos(6.2831 * (cuon * 3.2 + 0.25 * Vv.y + vec3(0.0, 0.33, 0.62)));
			float dai = smoothstep(0.02, 0.28, abs(cuon)) * (1.0 - 0.5 * smoothstep(40.0, 110.0, D));
			c *= mix(vec3(1.0), 0.72 + 0.6 * cv, uVan * dai);
			c += uMang * (0.6 + 0.8 * cv * uVan) * (0.6 + 1.2 * dai);
			c += uVienHo * (exp(-max(trong, 0.0) * 1.1) * 0.8 + exp(-max(trong, 0.0) * 0.35) * 0.07) * (0.75 + 0.7 * tr_vn(P.xz * 0.7 + uTime * 0.06).x);
			// đồng tan vào hồ: vùng nước ngả xanh lam loang ra từ chân dây
			if (uLoang.y > 0.001) {
				float rn = rC + 0.9 * tr_vn(P.xz * 0.5 + uTime * 0.07).x + 0.35 * tr_vn(P.xz * 1.7 - uTime * 0.12).x;
				float vung = smoothstep(uLoang.x, uLoang.x * 0.15, rn), mepX = exp(-pow((rn - uLoang.x * 0.92) / 0.34, 2.0));
				c = mix(c, c * vec3(0.35, 0.72, 1.05), vung * 0.6 * uLoang.y) + vec3(0.015, 0.30, 0.62) * (vung * vung * 0.55 + mepX * 0.55) * uLoang.y;
			}
			c += vec3(0.75, 0.85, 1.0) * mep * (1.0 - mep) * 0.35;
			gl_FragColor = vec4(c, 1.0);
			#include <tonemapping_fragment>
			#include <colorspace_fragment>
		}`;
	ho.rotation.x = -Math.PI / 2;
	ho.position.set(0, 0, -12);
	ho.userData.soi = [];
	const veGoc = ho.onBeforeRender, rt = u.mirrorSampler.value.renderTarget, khungHo = taoKhungHo(-85, 85, -94.5, 70.5), mayCat = new THREE.PerspectiveCamera(), cat = new THREE.Matrix4();
	mayCat.matrixAutoUpdate = false; rt.scissorTest = true;
	let le = 0; const matCu = new THREE.Vector3(1e9, 0, 0), quayCu = new THREE.Quaternion(); ho.userData.catKhung = true;
	ho.onBeforeRender = function (renderer, scene, camera) {
		u.uFov.value.set(2 * Math.atan(Math.tan(camera.fov * Math.PI / 360) * camera.aspect), camera.fov * Math.PI / 180);
		// mức Điện thoại: hai khung mới vẽ lại ảnh soi một lần, trừ khi máy quay vừa đi quá xa hoặc quay quá nhanh
		if (chatLuong === 'thap' && (le++ & 1) && matCu.distanceTo(camera.position) < 0.35 && quayCu.angleTo(camera.quaternion) < 0.03) return;
		matCu.copy(camera.position); quayCu.copy(camera.quaternion);
		const ck = ho.userData.catKhung, k = Array.isArray(ck) ? ck : ck ? khungHo(camera) : [-1, 1, -1, 1]; if (!k) return;
		// ảnh soi lật trái phải so với màn hình; mép khung đặt đúng bội 16 điểm ảnh để răng cưa rơi y chỗ cũ, hình không nhấp nháy khi máy quay đi
		const R = rt.width, C = rt.height, x0 = Math.floor((1 - k[1]) / 32 * R) * 16, x1 = Math.ceil((1 - k[0]) / 2 * R), y0 = Math.floor((1 + k[2]) / 32 * C) * 16, y1 = Math.ceil((1 + k[3]) / 2 * C), w = x1 - x0, h = y1 - y0;
		rt.viewport.set(0, 0, w, h); rt.scissor.set(0, 0, w, h); u.uPhan.value.set(w / R, h / C);
		mayCat.matrixWorld.copy(camera.matrixWorld); mayCat.far = camera.far;
		mayCat.projectionMatrix.multiplyMatrices(cat.set(R / w, 0, 0, (R - x0 - x1) / w, 0, C / h, 0, (C - y0 - y1) / h, 0, 0, 1, 0, 0, 0, 0, 1), camera.projectionMatrix);
		const doi = ho.userData.soi; // các khối có bản riêng cho ảnh soi thì đổi bản ở đây
		CHUNG.uPhanChieu.value = 1; doi.forEach(f => f(true));
		try { veGoc.call(this, renderer, scene, mayCat); } finally { CHUNG.uPhanChieu.value = 0; doi.forEach(f => f(false)); }
	};
	return ho;
}

// Giọt bạc đọng ven bờ: bạc lỏng co tròn như giọt thủy ngân.
export function taoGiotBac(matBac, so = 150) {
	const nn = taoNgauNhien(88);
	const g = new THREE.SphereGeometry(1, 18, 11);
	const p = g.attributes.position;
	for (let i = 0; i < p.count; i++) if (p.getY(i) < 0) p.setY(i, p.getY(i) * 0.55);
	g.computeVertexNormals();
	const ds = [];
	for (let thu = 0; ds.length < so && thu < so * 60; thu++) {
		const gan = nn() < 0.6;
		const a = nn() * Math.PI * 2, r = gan ? nn.khoang(1, 13) : nn.khoang(10, 60);
		const x = BO_CUC.may.x + Math.cos(a) * r, z = BO_CUC.may.z - 3 + Math.sin(a) * r;
		const d = kcHo(x, z);
		if (d < 0.25 || d > 3.2 || nn() > Math.exp(-d * 0.7)) continue;
		const c = 0.03 + 0.2 * Math.pow(nn(), 3.2);
		ds.push([x, doCao(x, z) + c * 0.42, z, c]);
	}
	const im = new THREE.InstancedMesh(g, matBac, ds.length);
	const m4 = new THREE.Matrix4();
	ds.forEach(([x, y, z, c], i) => im.setMatrixAt(i, m4.compose(new THREE.Vector3(x, y, z), new THREE.Quaternion(), new THREE.Vector3(c * 1.15, c * 0.8, c * 1.15))));
	im.castShadow = im.receiveShadow = true;
	return im;
}
