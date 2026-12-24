// Vân lưu sẵn: đất trăng, đá ngọc, đồng, bạc trước đây tính vân lại ở từng điểm ảnh, mỗi khung hình, nên card đồ họa mệt nhất ở đó.
// Ở đây card vẽ vân một lần lúc mở cảnh thành "tấm" lặp lại được (mép trái khớp mép phải), sau đó mỗi khung chỉ đọc lại.
// Hai loại: tấm phẳng cho mặt đất, khối vuông ba chiều cho vật có mặt cong (đá ngọc, đồng, bạc). Không phải tải thêm file nào.
import * as THREE from 'three';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import { GLSL_NHIEU, GLSL_TRANG } from './chung.js';

// Kích thước thật của từng tấm (mét) và của từng khối (số ô nhiễu trên một cạnh).
export const TAM = { gan: 6.2, rong: 1024 };
export const VAN = {
	tDatGan: { value: null },  // đất ở gần: độ dốc x, z của hố nhỏ và bụi sần, độ đậm nhạt
	tDatRong: { value: null }, // cả vùng đất nhìn thấy: gò rộng ở xa (độ dốc x, z) và mảng sáng tối, đặt cố định nên không lặp lại
	tMay: { value: null },     // khối: nhiễu 4 tầng cộng lại (gỉ đồng, vân đá ngọc, váng mặt hồ)
	tDon: { value: null }      // khối: nhiễu một tầng (giá trị, độ dốc x, y, z)
};

// Khai báo và cách đọc, ghép vào shader của vật liệu.
export const GLSL_DOC_DAT = /* glsl */`
	uniform sampler2D tDatGan, tDatRong;
	const mat2 XOAY_GAN = mat2(0.819, 0.574, -0.574, 0.819);
	// (độ dốc x, độ dốc z, độ đậm nhạt)
	vec3 docDatGan(vec2 p){ vec3 t = texture2D(tDatGan, p * XOAY_GAN / ${TAM.gan.toFixed(3)}, -0.4).rgb; return vec3(XOAY_GAN * (t.rg - 0.5) * 5.0, (t.b - 0.5) * 0.32); }
	vec3 docDatRong(vec2 p){ vec3 t = texture2D(tDatRong, p / ${TAM.rong.toFixed(3)} + 0.5).rgb; return vec3((t.rg - 0.5) * 2.6, (t.b - 0.5) * 2.0); }
`;
export const GLSL_DOC_KHOI = /* glsl */`
	uniform highp sampler3D tMay, tDon;
	// thay cho nh_fbm(p, 4) và nh_noise(p): cùng thang đo, đọc một lần là xong
	float vs_may(vec3 p){ return (texture(tMay, p * 0.25).r - 0.5) * 1.6; }
	float vs_don(vec3 p){ return (texture(tDon, p * 0.0625).r - 0.5) * 2.0; }
	// bản tự chọn cỡ ảnh (mức 0 = nét nhất): dùng được bên trong lệnh if; trả về (giá trị, độ dốc theo p)
	vec4 vs_donMuc(vec3 p, float muc){ return (textureLod(tDon, p * 0.0625, muc) - 0.5) * vec4(2.0, 6.0, 6.0, 6.0); }
`;

// ---------- Công thức vẽ tấm ----------
// Lưới ô của mỗi lớp xoay một góc riêng mà tấm vẫn khép kín: chọn hai số nguyên (a, b), số ô trên cạnh tấm là căn(a² + b²), góc xoay là atan(b / a).
const GLSL_CHUNG = /* glsl */`
precision highp float; precision highp int;
varying vec2 vUv;
uvec3 tron(uvec3 v){ v = v * 1664525u + 1013904223u; v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y; v ^= v >> 16u; v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y; return v; }
vec3 so3(ivec3 k, int hat){ return vec3(tron(uvec3(k) + uvec3(hat, hat * 7, hat * 13)) >> 8u) / 16777216.0; } // ba số ngẫu nhiên 0..1
`;
const GLSL_PHANG = GLSL_CHUNG + /* glsl */`
ivec3 khoa(ivec2 o, ivec2 ab){ int D = ab.x * ab.x + ab.y * ab.y; ivec2 k = ivec2(ab.x * o.x - ab.y * o.y, ab.y * o.x + ab.x * o.y); return ivec3(((k % D) + D) % D, 0); }
vec2 vao(vec2 uv, ivec2 ab){ return vec2(float(ab.x) * uv.x + float(ab.y) * uv.y, -float(ab.y) * uv.x + float(ab.x) * uv.y); }
vec2 ra(vec2 g, ivec2 ab){ return vec2(float(ab.x) * g.x - float(ab.y) * g.y, float(ab.y) * g.x + float(ab.x) * g.y) / sqrt(float(ab.x * ab.x + ab.y * ab.y)); }
float soO(ivec2 ab){ return sqrt(float(ab.x * ab.x + ab.y * ab.y)); }
// nhiễu giá trị: (giá trị, độ dốc theo mét khi biên độ là A mét và tấm dài L mét)
vec3 on(vec2 uv, ivec2 ab, int hat, float A, float L){
	vec2 q = vao(uv, ab), i = floor(q), f = q - i, u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0), du = 30.0 * f * f * (f * (f - 2.0) + 1.0); ivec2 o = ivec2(i);
	float a = so3(khoa(o, ab), hat).x, b = so3(khoa(o + ivec2(1, 0), ab), hat).x, c = so3(khoa(o + ivec2(0, 1), ab), hat).x, d = so3(khoa(o + ivec2(1, 1), ab), hat).x, k = a - b - c + d;
	return vec3(a + (b - a) * u.x + (c - a) * u.y + k * u.x * u.y - 0.5, ra(du * (vec2(b - a, c - a) + k * u.yx), ab) * A * soO(ab) / L);
}
// hố nhỏ: mỗi ô tối đa một hố tròn có gờ (giống tr_ho trong dat-trang.js)
vec3 ho(vec2 uv, ivec2 ab, int hat, float matDo){
	vec2 q = vao(uv, ab), i = floor(q), f = q - i; vec3 s = so3(khoa(ivec2(i), ab), hat);
	if (s.z > matDo) return vec3(0.0);
	float R = mix(0.09, 0.32, s.x * s.x), le = R * 1.45;
	vec2 e = f - vec2(mix(le, 1.0 - le, s.y), mix(le, 1.0 - le, fract(s.x * 7.3 + s.y * 3.1)));
	float r = length(e), t = r / R; if (t > 1.45 || r < 1e-5) return vec3(0.0);
	float sau = R * 0.42, vanh = R * 0.1, h, dh;
	if (t < 1.0) { h = -sau + (sau + vanh) * t * t; dh = 2.0 * (sau + vanh) * t; } else { float k = 1.0 - (t - 1.0) / 0.45; h = vanh * k * k; dh = -2.0 * vanh * k / 0.45; }
	return vec3(h, ra(dh / R * e / r, ab));
}
`;
const VE_GAN = GLSL_PHANG + /* glsl */`
uniform float uTho; const float L = ${TAM.gan.toFixed(3)};
void main(){
	vec2 g = vec2(0.0); vec3 k; float s;
	k = ho(vUv, ivec2(8, 6), 3, 0.72); g += k.yz * 0.9; s = 0.5 * k.x;       // hố cỡ 0,62 m
	k = ho(vUv, ivec2(23, 12), 5, 0.62); g += k.yz * 0.78;                   // hố cỡ 0,24 m
	g += uTho * (on(vUv, ivec2(9, 5), 11, 0.050, L).yz + on(vUv, ivec2(19, 19), 12, 0.0145, L).yz + on(vUv, ivec2(60, 5), 13, 0.0085, L).yz + on(vUv, ivec2(65, 112), 14, 0.0048, L).yz + on(vUv, ivec2(264, 66), 15, 0.0028, L).yz);
	s += 0.18 * on(vUv, ivec2(14, 8), 16, 1.0, L).x;
	gl_FragColor = vec4(g / 5.0 + 0.5, s / 0.32 + 0.5, 1.0);
}`;
const VE_RONG = /* glsl */`precision highp float; varying vec2 vUv; ${GLSL_NHIEU} ${GLSL_TRANG}
void main(){
	vec2 p = (vUv - 0.5) * ${TAM.rong.toFixed(3)};
	vec2 g = tr_vn(p * 0.021).yz * 0.021 * 9.0 + tr_vn(p * 0.063).yz * 0.063 * 3.4 + tr_vn(p * 0.17).yz * 0.17 * 1.2;
	float m = tr_vn(p * 0.022 + 7.0).x + 0.6 * tr_vn(p * 0.071).x + 0.35 * tr_vn(p * 0.31).x;
	gl_FragColor = vec4(g / 2.6 + 0.5, m * 0.5 + 0.5, 1.0);
}`;

// ---------- Công thức vẽ khối ----------
const GLSL_KHOI = GLSL_CHUNG + /* glsl */`
uniform float uLop; // độ sâu của lát đang vẽ, 0..1
ivec3 quay(ivec3 o, int N){ return ((o % N) + N) % N; }
// nhiễu gradient (giống nh_noise trong chung.js) lặp lại sau N ô: (giá trị, độ dốc)
vec4 gd(vec3 p, int N, int hat){
	vec3 i = floor(p), f = p - i, u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0), du = 30.0 * f * f * (f * (f - 2.0) + 1.0); ivec3 o = ivec3(i);
	vec3 g0 = so3(quay(o, N), hat) * 2.0 - 1.0, g1 = so3(quay(o + ivec3(1, 0, 0), N), hat) * 2.0 - 1.0, g2 = so3(quay(o + ivec3(0, 1, 0), N), hat) * 2.0 - 1.0, g3 = so3(quay(o + ivec3(1, 1, 0), N), hat) * 2.0 - 1.0;
	vec3 g4 = so3(quay(o + ivec3(0, 0, 1), N), hat) * 2.0 - 1.0, g5 = so3(quay(o + ivec3(1, 0, 1), N), hat) * 2.0 - 1.0, g6 = so3(quay(o + ivec3(0, 1, 1), N), hat) * 2.0 - 1.0, g7 = so3(quay(o + ivec3(1), N), hat) * 2.0 - 1.0;
	float a = dot(g0, f), b = dot(g1, f - vec3(1, 0, 0)), c = dot(g2, f - vec3(0, 1, 0)), d = dot(g3, f - vec3(1, 1, 0)), e = dot(g4, f - vec3(0, 0, 1)), h = dot(g5, f - vec3(1, 0, 1)), k = dot(g6, f - vec3(0, 1, 1)), l = dot(g7, f - vec3(1));
	float x0 = mix(mix(a, b, u.x), mix(c, d, u.x), u.y), x1 = mix(mix(e, h, u.x), mix(k, l, u.x), u.y);
	vec3 g = mix(mix(mix(g0, g1, u.x), mix(g2, g3, u.x), u.y), mix(mix(g4, g5, u.x), mix(g6, g7, u.x), u.y), u.z);
	g += du * vec3(mix(mix(b - a, d - c, u.y), mix(h - e, l - k, u.y), u.z), mix(mix(c - a, d - b, u.x), mix(k - e, l - h, u.x), u.z), x1 - x0);
	return vec4(mix(x0, x1, u.z), g);
}
`;
const VE_MAY = GLSL_KHOI + /* glsl */`
void main(){
	vec3 p = vec3(vUv, uLop);
	float s = 0.5 * gd(p * 4.0, 4, 41).x + 0.25 * gd(p * 8.0, 8, 42).x + 0.125 * gd(p * 16.0, 16, 43).x + 0.0625 * gd(p * 32.0, 32, 44).x;
	gl_FragColor = vec4(s / 1.6 + 0.5, 0.0, 0.0, 1.0);
}`;
const VE_DON = GLSL_KHOI + /* glsl */`
void main(){ gl_FragColor = gd(vec3(vUv, uLop) * 16.0, 16, 51) / vec4(2.0, 6.0, 6.0, 6.0) + 0.5; }`;

const DINH = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';
const chatLieuVe = (fragmentShader, uniforms = {}) => new THREE.ShaderMaterial({ vertexShader: DINH, fragmentShader, uniforms, depthTest: false, depthWrite: false, toneMapped: false });
const LOC = { depthBuffer: false, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, magFilter: THREE.LinearFilter, minFilter: THREE.LinearMipmapLinearFilter, generateMipmaps: true };

// Vẽ mọi tấm vân. Gọi một lần, trước khi dựng vật liệu.
export function veVanSan(renderer, chatLuong) {
	const thap = chatLuong === 'thap', nghieng = Math.min(thap ? 4 : 8, renderer.capabilities.getMaxAnisotropy()), cu = renderer.getRenderTarget(), quad = new FullScreenQuad();
	// tấm phẳng: 10 bit mỗi kênh, để sườn hố thoải không bị vằn bậc thang
	const phang = (ve, N, uniforms, aniso, lap = THREE.RepeatWrapping) => {
		const rt = new THREE.WebGLRenderTarget(N, N, { ...LOC, wrapS: lap, wrapT: lap, type: 'UNSIGNED_INT_2_10_10_10_REV', internalFormat: 'RGB10_A2', anisotropy: aniso });
		quad.material = chatLieuVe(ve, uniforms); renderer.setRenderTarget(rt); quad.render(renderer); quad.material.dispose(); return rt.texture;
	};
	const khoi = (ve, N, format) => {
		const rt = new THREE.WebGL3DRenderTarget(N, N, N, { ...LOC, format }), u = { uLop: { value: 0 } };
		quad.material = chatLieuVe(ve, u); rt.texture.wrapR = THREE.RepeatWrapping; rt.texture.mipmapsAutoUpdate = false; // ảnh thu nhỏ chỉ tính một lần, sau lát cuối
		for (let k = 0; k < N; k++) { u.uLop.value = (k + 0.5) / N; if (k === N - 1) rt.texture.mipmapsAutoUpdate = true; renderer.setRenderTarget(rt, k); quad.render(renderer); }
		quad.material.dispose(); return rt.texture;
	};
	const tuXoa = renderer.autoClear; renderer.autoClear = false;
	VAN.tDatGan.value = phang(VE_GAN, thap ? 1024 : 2048, { uTho: { value: 1.15 } }, nghieng);
	VAN.tDatRong.value = phang(VE_RONG, 1024, {}, 1, THREE.MirroredRepeatWrapping);
	VAN.tMay.value = khoi(VE_MAY, 128, THREE.RedFormat);
	VAN.tDon.value = khoi(VE_DON, 128, THREE.RGBAFormat);
	renderer.autoClear = tuXoa; renderer.setRenderTarget(cu); quad.dispose();
}
