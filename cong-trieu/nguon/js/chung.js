// Phần dùng chung: số ngẫu nhiên có hạt giống, nhiễu GLSL, sương mù theo độ cao.
import * as THREE from 'three';
import { SimplexNoise } from 'three/addons/math/SimplexNoise.js';

// Số ngẫu nhiên lặp lại được (cùng hạt giống thì cảnh giống hệt mỗi lần mở).
export function taoNgauNhien(hat = 1) {
	let a = hat >>> 0;
	const r = () => {
		a |= 0; a = (a + 0x6D2B79F5) | 0;
		let t = Math.imul(a ^ (a >>> 15), 1 | a);
		t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
	r.random = r;
	r.khoang = (a0, b0) => a0 + (b0 - a0) * r();
	return r;
}

export const NN = taoNgauNhien(20261220);
export const NHIEU = new SimplexNoise({ random: taoNgauNhien(7) });

export function fbm3(x, y, z, bac = 4) {
	let s = 0, a = 0.5, f = 1;
	for (let i = 0; i < bac; i++) {
		s += a * NHIEU.noise3d(x * f, y * f, z * f);
		f *= 2.03; a *= 0.5;
	}
	return s;
}

// Uniform dùng chung cho mọi vật liệu (cập nhật một chỗ, mọi nơi thấy).
export const CHUNG = {
	uTime: { value: 0 },
	uSunDir: { value: new THREE.Vector3(0, 1, 0) },
	uSunCol: { value: new THREE.Color(1, 0.8, 0.6) },
	uDem: { value: 0 },
	uNuoc: { value: 0 }, // mực nước biển lúc này (mét)
	// 1 trong lúc vẽ ảnh phản chiếu nước (vật liệu dùng bản rẻ), 0 lúc vẽ thường
	uPhanChieu: { value: 0 },
	// sương: hướng nắng, màu tán xạ quanh mặt trời, (mốc độ cao, độ giảm theo độ cao)
	uSuongMt: { value: new THREE.Vector3(0, 0, -1) },
	uSuongMtMau: { value: new THREE.Color(1, 0.7, 0.4) },
	uSuongCao: { value: new THREE.Vector2(0, 0.02) }
};

// Nhiễu gradient 3D + fbm, viết bằng GLSL (chạy trên card đồ họa).
export const GLSL_NHIEU = /* glsl */`
vec3 nh_hash33(vec3 p){
	p = fract(p * vec3(0.1031, 0.1030, 0.0973));
	p += dot(p, p.yxz + 33.33);
	return fract((p.xxy + p.yxx) * p.zyx) * 2.0 - 1.0;
}
float nh_noise(vec3 p){
	vec3 i = floor(p); vec3 f = fract(p);
	vec3 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
	return mix(mix(mix(dot(nh_hash33(i), f),
	                   dot(nh_hash33(i + vec3(1,0,0)), f - vec3(1,0,0)), u.x),
	               mix(dot(nh_hash33(i + vec3(0,1,0)), f - vec3(0,1,0)),
	                   dot(nh_hash33(i + vec3(1,1,0)), f - vec3(1,1,0)), u.x), u.y),
	           mix(mix(dot(nh_hash33(i + vec3(0,0,1)), f - vec3(0,0,1)),
	                   dot(nh_hash33(i + vec3(1,0,1)), f - vec3(1,0,1)), u.x),
	               mix(dot(nh_hash33(i + vec3(0,1,1)), f - vec3(0,1,1)),
	                   dot(nh_hash33(i + vec3(1,1,1)), f - vec3(1,1,1)), u.x), u.y), u.z);
}
float nh_fbm(vec3 p, int bac){
	float s = 0.0, a = 0.5;
	for (int i = 0; i < 6; i++){
		if (i >= bac) break;
		s += a * nh_noise(p);
		p = p * 2.03 + vec3(1.7, 9.2, 3.1);
		a *= 0.5;
	}
	return s;
}
float nh_hash12(vec2 p){
	vec3 p3 = fract(vec3(p.xyx) * 0.1031);
	p3 += dot(p3, p3.yzx + 33.33);
	return fract((p3.x + p3.y) * p3.z);
}
`;

// Nhiễu có sẵn đạo hàm: gồ ghề tính thẳng bằng công thức nên không bị vỡ hạt ở xa.
export const GLSL_TRANG = /* glsl */`
vec3 tr_vn(vec2 p){
	vec2 i = floor(p), f = fract(p);
	vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
	vec2 du = 30.0 * f * f * (f * (f - 2.0) + 1.0);
	float a = nh_hash12(i), b = nh_hash12(i + vec2(1.0, 0.0)), c = nh_hash12(i + vec2(0.0, 1.0)), d = nh_hash12(i + vec2(1.0, 1.0));
	float k = a - b - c + d;
	return vec3(a + (b - a) * u.x + (c - a) * u.y + k * u.x * u.y - 0.5, du * (vec2(b - a, c - a) + k * u.yx));
}
// Hố nhỏ: mỗi ô vuông tối đa một hố tròn, lòng chảo có gờ. Trả về (độ cao, độ dốc x, độ dốc z).
vec3 tr_ho(vec2 q, float hat, float matDo){
	vec2 i = floor(q), f = fract(q);
	float a = nh_hash12(i + hat), b = nh_hash12(i * 1.71 + hat + 11.3), c = nh_hash12(i * 2.33 + hat + 5.1);
	if (c > matDo) return vec3(0.0);
	float R = mix(0.09, 0.32, a * a);
	float le = R * 1.45;
	vec2 tam = vec2(mix(le, 1.0 - le, b), mix(le, 1.0 - le, fract(a * 7.3 + b * 3.1)));
	vec2 e = f - tam;
	float r = length(e), t = r / R;
	if (t > 1.45 || r < 1e-5) return vec3(0.0);
	float sau = R * 0.42, vanh = R * 0.1;
	float h, dh;
	if (t < 1.0) { h = -sau + (sau + vanh) * t * t; dh = 2.0 * (sau + vanh) * t; }
	else { float k = 1.0 - (t - 1.0) / 0.45; h = vanh * k * k; dh = -2.0 * vanh * k / 0.45; }
	return vec3(h, dh / R * e / r);
}
`;

// Sương mù theo độ cao (công thức tích phân sương mù mũ của Inigo Quilez),
// có tán xạ ấm quanh hướng mặt trời. Thay khối sương có sẵn của three.js.
// Cành lá quá sát mắt thì tan dần thành hạt, để máy quay không chui vào trong tinh thể (cần uPhanChieu và vViewPosition).
export const GLSL_GAN_MAT = /* glsl */`{ float gm = length(vViewPosition); if (gm < 0.7 && uPhanChieu < 0.5 && fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) >= smoothstep(0.24, 0.7, gm)) discard; }`;
export function caiSuongMu() {
	const C = THREE.ShaderChunk;
	C.fog_pars_vertex = '#ifdef USE_FOG\n\tvarying vec3 vSuongW;\n#endif';
	C.fog_vertex = '#ifdef USE_FOG\n\tvSuongW = transpose(mat3(viewMatrix)) * (mvPosition.xyz - viewMatrix[3].xyz);\n#endif';
	C.fog_pars_fragment = `#ifdef USE_FOG
	uniform vec3 fogColor;
	uniform float fogDensity;
	varying vec3 vSuongW;
	uniform vec3 uSuongMt;
	uniform vec3 uSuongMtMau;
	uniform vec2 uSuongCao;
#endif`;
	C.fog_fragment = `#ifdef USE_FOG
	vec3 sgRd = vSuongW - cameraPosition;
	float sgT = length(sgRd);
	vec3 sgDir = sgRd / max(sgT, 1e-4);
	float sgB = max(uSuongCao.y, 1e-4);
	float sgRo = cameraPosition.y - uSuongCao.x;
	float sgDy = sgDir.y;
	if (abs(sgDy) < 1e-3) sgDy = (sgDy < 0.0 ? -1e-3 : 1e-3);
	float sgAmt = fogDensity * exp(-sgRo * sgB) * (1.0 - exp(-sgT * sgDy * sgB)) / (sgDy * sgB);
	float sgF = 1.0 - exp(-max(sgAmt, 0.0));
	float sgSun = pow(max(dot(sgDir, uSuongMt), 0.0), 10.0);
	vec3 sgCol = mix(fogColor, uSuongMtMau, sgSun);
	gl_FragColor.rgb = mix(gl_FragColor.rgb, sgCol, sgF);
#endif`;
}

// Khung bản đồ bóng chỉ phủ vùng quanh hồ. Ra tới mép khung thì cho bóng nhạt dần, để không hiện một vạch thẳng cắt ngang sườn núi.
export function caiMepBong() {
	const C = THREE.ShaderChunk, dich = 'return mix( 1.0, shadow, shadowIntensity );', so = C.shadowmap_pars_fragment.split(dich).length - 1;
	if (!so) { console.error('caiMepBong: không tìm thấy chỗ sửa trong three.js'); return; }
	C.shadowmap_pars_fragment = C.shadowmap_pars_fragment.split(dich).join(
		'if (shadow < 1.0) { vec2 mepBong = smoothstep(vec2(0.0), vec2(0.07), min(shadowCoord.xy, 1.0 - shadowCoord.xy)); shadow = mix(1.0, shadow, mepBong.x * mepBong.y); }\n\t\t\t' + dich);
}

// Đèn không chiếu tới (ở ngoài tầm, bị che bóng, hoặc đang tắt) thì phần cộng thêm đúng bằng 0: bỏ qua phép tính phản xạ của nó. Hình giữ nguyên, card đỡ việc.
export function caiBoDenTat() {
	const C = THREE.ShaderChunk, goi = 'RE_Direct( directLight, geometryPosition', so = C.lights_fragment_begin.split(goi).length - 1;
	if (!so) { console.error('caiBoDenTat: không tìm thấy chỗ sửa trong three.js'); return; }
	C.lights_fragment_begin = C.lights_fragment_begin.split(goi).join('if ( dot( directLight.color, vec3( 1.0 ) ) > 0.0 ) ' + goi);
}

// Gắn uniform dùng chung vào một vật liệu (giữ cả onBeforeCompile cũ nếu có).
export function ganChung(mat) {
	if (mat.userData.daGan) return mat;
	mat.userData.daGan = true;
	const cu = mat.onBeforeCompile;
	mat.onBeforeCompile = (shader, renderer) => {
		Object.assign(shader.uniforms, CHUNG);
		if (cu) cu.call(mat, shader, renderer);
	};
	return mat;
}

export function ganChungChoCanh(canh) {
	canh.traverse(o => {
		if (!o.material) return;
		(Array.isArray(o.material) ? o.material : [o.material]).forEach(ganChung);
	});
}

// Gộp nhiều BufferGeometry không chỉ mục (đã toNonIndexed) hoặc có chỉ mục, cùng thuộc tính.
export function gopHinh(ds) {
	const tenThuocTinh = Object.keys(ds[0].attributes);
	const coChiMuc = ds[0].index !== null;
	let tong = 0, tongChiMuc = 0;
	for (const g of ds) { tong += g.attributes.position.count; if (coChiMuc) tongChiMuc += g.index.count; }
	const ra = new THREE.BufferGeometry();
	for (const ten of tenThuocTinh) {
		const kich = ds[0].attributes[ten].itemSize;
		const mang = new Float32Array(tong * kich);
		let o = 0;
		for (const g of ds) { mang.set(g.attributes[ten].array, o); o += g.attributes[ten].array.length; }
		ra.setAttribute(ten, new THREE.BufferAttribute(mang, kich));
	}
	if (coChiMuc) {
		const cm = new Uint32Array(tongChiMuc);
		let o = 0, dich = 0;
		for (const g of ds) {
			for (let i = 0; i < g.index.count; i++) cm[o + i] = g.index.array[i] + dich;
			o += g.index.count; dich += g.attributes.position.count;
		}
		ra.setIndex(new THREE.BufferAttribute(cm, 1));
	}
	return ra;
}

// Ghép các đỉnh trùng nhau thành hình có chỉ mục (để pháp tuyến mượt, không lộ mặt phẳng).
export function ghepDinh(g, sai = 1e-4) {
	const p = g.attributes.position;
	const map = new Map();
	const moi = [], chiMuc = [];
	for (let i = 0; i < p.count; i++) {
		const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
		const k = Math.round(x / sai) + '_' + Math.round(y / sai) + '_' + Math.round(z / sai);
		let id = map.get(k);
		if (id === undefined) { id = moi.length / 3; map.set(k, id); moi.push(x, y, z); }
		chiMuc.push(id);
	}
	const ra = new THREE.BufferGeometry();
	ra.setAttribute('position', new THREE.Float32BufferAttribute(moi, 3));
	ra.setIndex(chiMuc);
	return ra;
}
