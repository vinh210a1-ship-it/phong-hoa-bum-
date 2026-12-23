// Mặt đất trên Mặt Trăng: bờ hồ, miệng hố, gò, núi xa; chất liệu bụi trăng; đá tảng.
// Mọi vật khác hỏi độ cao đất qua doCao(x, z) và khoảng cách tới bờ hồ qua kcHo(x, z).
import * as THREE from 'three';
import { NHIEU, fbm3, taoNgauNhien, CHUNG, GLSL_NHIEU, GLSL_TRANG, ghepDinh } from './chung.js';
import { VAN, GLSL_DOC_DAT } from './van-san.js';

const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;
const smin = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * 0.25; };
const smax = (a, b, k) => -smin(-a, -b, k);

// Bố cục (đơn vị: mét; x sang phải, z về phía người xem, mặt hồ ở độ cao 0).
export const BO_CUC = {
	ho: [[-2, -12, 44], [32, 12, 24], [-41, 9, 21], [-14, -52, 20]], // các miệng hố nối nhau thành hồ
	cayDa: { x: -23, z: -20, r: 10.5, y: 2.1 },   // đảo nhỏ có cây đa
	dai: { x: 36, z: -31, r: 11.2, y: 5.2, gon: 0.2 }, // mỏm đá đặt đài thiên văn
	tho: { x: 6.5, z: 17 },                       // bệ Thỏ Ngọc giữa hồ
	doi: { x: -9.6, z: 25.6, r: 2.9, y: 0.75 },   // doi đất nhỏ bên trái, mọc một cây bạc ở gần
	may: { x: 0, z: 38 },                         // chỗ đứng lúc mới vào
	be: { x: 4.65, z: -68, r: 10.5, y: 2.9 },     // bệ đáp tàu Sphaera, thẳng dưới Trái Đất
	duong: [[16.6, -58.6], [20.2, -55.6], [23.0, -51.6], [24.4, -47.4], [25.0, -43.6]], // đường đèn từ bệ đáp tới chân đài thiên văn
	can: { x: -10.2, z: -15.2 },                  // trụ đá có cần cẩu đồng
	moc: { x: -4.7, z: -13.8 },                   // chỗ thả dây đồng, cây bạc mọc thành bậc thang
	cua: { x: -26, z: -85, r: 8 },                // cánh cửa khóa trong vách đá
	dauChan: [[-6.6, -76.2], [-10.5, -79.6], [-15.5, -78.4], [-19.0, -77.2], [-22.2, -78.6]] // dấu chân từ bệ đáp tới cửa
};

// Uniform riêng của Mặt Trăng (đổi theo kiểu hình và giờ).
export const TRANG = {
	uDatToi: { value: new THREE.Color(0.10, 0.105, 0.16) },
	uDatSang: { value: new THREE.Color(0.34, 0.34, 0.44) },
	uVienHo: { value: new THREE.Color(0.05, 0.4, 0.7) },
	uLapLanh: { value: 1 },
	uLS: { value: 0.45 },
	uXungDoi: { value: 0.7 },
	uCauVong: { value: 0.8 },
	uGocPx: { value: 0.0009 }, // góc nhìn của một điểm ảnh (radian), main.js cập nhật mỗi khung
	uTho: { value: 1 } // độ sần của lớp bụi ở gần
};

// Khoảng cách tới bờ hồ: âm = trong hồ, dương = trên đất.
export function kcHo(x, z) {
	let d = 1e9;
	for (const [cx, cz, r] of BO_CUC.ho) d = smin(d, Math.hypot(x - cx, z - cz) - r, 8);
	if (d < 40) d += 1.7 * NHIEU.noise(x * 0.05 + 3, z * 0.05) + 0.6 * NHIEU.noise(x * 0.17, z * 0.17 + 7) + 0.18 * NHIEU.noise(x * 0.55 + 1, z * 0.55);
	for (const D of [BO_CUC.cayDa, BO_CUC.dai, BO_CUC.doi]) {
		const q0 = Math.hypot(x - D.x, z - D.z) - D.r;
		if (q0 > 12) continue;
		const q = q0 + (D.gon ?? 1) * (1.0 * NHIEU.noise(x * 0.12 + 9, z * 0.12) + 0.3 * NHIEU.noise(x * 0.45, z * 0.45 + 2));
		d = smax(d, -q, D.r < 5 ? 1 : 2.5);
	}
	return d;
}

// Miệng hố va chạm: cỡ theo luật lũy thừa (nhiều hố nhỏ, ít hố to), tránh hồ và đài thiên văn.
const HO_VA = (() => {
	const nn = taoNgauNhien(314);
	const ds = [
		{ x: -4.6, z: 36.2, R: 1.15 }, { x: 4.4, z: 37.4, R: 0.8 }, { x: -9.5, z: 41, R: 2.4 }, { x: 10.5, z: 43.5, R: 3.2 },
		{ x: 1.6, z: 44.5, R: 1.7 }, { x: 58, z: -8, R: 7 }, { x: -66, z: -14, R: 9 }, { x: -58, z: -48, R: 11 }, { x: 22, z: -82, R: 7.5 },
		// hố trên sườn dốc quay về phía người xem, để nhìn từ mép hồ vẫn thấy rõ miệng hố
		{ x: -44, z: -88, R: 12 }, { x: -78, z: -74, R: 16 }, { x: -20, z: -104, R: 9 }, { x: 9, z: -112, R: 11 }, { x: 40, z: -104, R: 8 }, { x: 68, z: -86, R: 15 }, { x: -64, z: -116, R: 10 }, { x: -6, z: -88, R: 5 }, { x: 84, z: -52, R: 10 }, { x: -92, z: -36, R: 12 }, { x: 24, z: -132, R: 14 }, { x: -36, z: -138, R: 17 }
	];
	for (let thu = 0; ds.length < 330 && thu < 9000; thu++) {
		const R = Math.min(27, 1.1 * Math.pow(1 - nn(), -0.62));
		const a = nn() * Math.PI * 2, r = Math.sqrt(nn()) * 260;
		const x = Math.cos(a) * r, z = -10 + Math.sin(a) * r;
		if (kcHo(x, z) < R * 1.35 + 0.8) continue;
		if (Math.hypot(x - BO_CUC.dai.x, z - BO_CUC.dai.z) < R * 1.4 + 21) continue;
		if (Math.hypot(x - BO_CUC.may.x, z - BO_CUC.may.z) < R * 1.2 + 2.5) continue;
		if (ds.some(c => Math.hypot(c.x - x, c.z - z) < Math.max(c.R, R) * 0.9 + Math.min(c.R, R) * 0.3)) continue;
		ds.push({ x, z, R });
	}
	for (const c of ds) { c.sau = c.R * (c.R > 10 ? 0.24 : 0.31); c.vanh = c.R * 0.075; }
	return ds;
})();
const O = 20, LUOI = new Map();
for (const c of HO_VA) {
	const q = c.R * 2.4;
	for (let i = Math.floor((c.x - q) / O); i <= Math.floor((c.x + q) / O); i++)
		for (let j = Math.floor((c.z - q) / O); j <= Math.floor((c.z + q) / O); j++) {
			const k = i * 1000 + j;
			if (!LUOI.has(k)) LUOI.set(k, []);
			LUOI.get(k).push(c);
		}
}

export function doCao(x, z) {
	const d = kcHo(x, z);
	if (d < 0) return Math.max(-5, d * 0.5);
	let h = 1.25 * (1 - Math.exp(-d / 4.5)) + 1.6 * smooth(8, 60, d);
	const A = smooth(1.5, 26, d);
	h += A * (3.4 * fbm3(x * 0.016 + 4, 2.7, z * 0.016, 3) + 0.8 * fbm3(x * 0.06, 8.1, z * 0.06, 3));
	h += smooth(0.3, 4, d) * 0.12 * fbm3(x * 0.35, 1.3, z * 0.35, 2);
	const ds = LUOI.get(Math.floor(x / O) * 1000 + Math.floor(z / O));
	if (ds) for (const c of ds) {
		const t = Math.hypot(x - c.x, z - c.z) / c.R;
		if (t < 1) h += -c.sau + (c.sau + c.vanh) * Math.pow(t, 2.5);
		else if (t < 2.4) h += c.vanh * Math.pow(t, -3) * (1 - smooth(1.6, 2.4, t));
	}
	const R = Math.hypot(x, z + 20);
	const a = Math.atan2(x - 2, -(z - 38)), khe0 = smooth(0.12, 0.55, Math.abs(a - 0.045));
	if (R > 56) h += 40 * smooth(56, 215, R) * (0.75 + 0.7 * fbm3(x * 0.008, 5, z * 0.008, 3)) * lerp(0.36, 1, khe0) * lerp(0.12, 1, smooth(0.45, 0.95, Math.abs(a - 2.0))); // hạ thấp phía mặt trời mọc để nắng tới được bờ hồ
	if (R > 80) h += smooth(80, 145, R) * (1 - smooth(250, 340, R)) * 12 * fbm3(x * 0.03 + 7, 6.1, z * 0.03, 3); // đồi lô nhô ở tầm giữa, để đỉnh đồi không thành một đường thẳng băng
	if (R > 200) {
		// khe núi ngay dưới Trái Đất, hai bên cao dần
		const khe = lerp(0.2, 1, smooth(0.1, 0.62, Math.abs(a - 0.05)));
		const n = fbm3(x * 0.0026 + 2, 3.3, z * 0.0026, 5);
		const gan = 1 - Math.abs(NHIEU.noise(x * 0.0041 + 8, z * 0.0041));
		h += smooth(205, 620, R) * khe * (22 + 130 * Math.max(0, n + 0.3) + 30 * gan * gan) * (1 - 0.6 * smooth(900, 1500, R));
	}
	const P = BO_CUC.dai, p = Math.hypot(x - P.x, z - P.z);
	if (p < P.r + 8) h = lerp(h, P.y, (1 - smooth(P.r - 1.2, P.r + 7, p)) * smooth(0, 2.4, d));
	const C = BO_CUC.cayDa, c = Math.hypot(x - C.x, z - C.z);
	if (c < C.r + 3) h = Math.max(h, C.y * (1 - smooth(1.5, C.r, c)) * smooth(0, 2, d));
	// đáy hố trên cạn không được thấp hơn mặt hồ, nếu không mặt hồ sẽ lòi ra trong lòng hố
	h = smax(h, 0.34 * smooth(0, 2.2, d), 0.35);
	const D = BO_CUC.doi, c2 = Math.hypot(x - D.x, z - D.z);
	if (c2 < D.r + 2) h = Math.max(h, D.y * (1 - smooth(0.5, D.r, c2)) * smooth(0, 1, d));
	return h;
}

// Ảnh khoảng cách tới bờ (mét), để mặt hồ và đất tô viền bờ khớp nhau.
export const KHUNG_BO = { x0: -80, z0: -90, rong: 160, dai: 150 };
export function taoAnhBo(N = 512) {
	const d = new Uint16Array(N * N);
	for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
		const x = KHUNG_BO.x0 + (i + 0.5) / N * KHUNG_BO.rong, z = KHUNG_BO.z0 + (j + 0.5) / N * KHUNG_BO.dai;
		d[j * N + i] = THREE.DataUtils.toHalfFloat(Math.max(-20, Math.min(20, kcHo(x, z))));
	}
	const t = new THREE.DataTexture(d, N, N, THREE.RedFormat, THREE.HalfFloatType);
	t.minFilter = t.magFilter = THREE.LinearFilter;
	t.needsUpdate = true;
	return t;
}

// Hố từ 1,5 m trở lên (cả hố trên đồi xa) tính thẳng tại chỗ: gờ hố sắc ở mọi khoảng cách và không bao giờ lặp lại. Hố nhỏ hơn, bụi sần và các mảng sáng tối thì đọc từ tấm vẽ sẵn (van-san.js).
export function taoChatLieuDat() {
	const m = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, metalness: 0, alphaToCoverage: true }); // khử răng cưa cho đường bờ hồ
	m.onBeforeCompile = s => {
		Object.assign(s.uniforms, CHUNG, TRANG, VAN);
		s.vertexShader = s.vertexShader
			.replace('#include <common>', '#include <common>\nattribute float aBo; attribute float aAO; varying vec3 vW; varying vec3 vWN; varying float vBo; varying float vAO;')
			.replace('#include <project_vertex>', '#include <project_vertex>\nvW = (modelMatrix * vec4(transformed, 1.0)).xyz; vWN = objectNormal; vBo = aBo; vAO = aAO;');
		s.fragmentShader = s.fragmentShader
			.replace('#include <common>', `#include <common>
				varying vec3 vW; varying vec3 vWN; varying float vBo; varying float vAO;
				uniform vec3 uDatToi, uDatSang, uVienHo; uniform float uLapLanh, uLS, uXungDoi, uPhanChieu, uTime, uGocPx;
				${GLSL_NHIEU}
				${GLSL_TRANG}
				${GLSL_DOC_DAT}`)
			// Bụi trăng hắt sáng ngược về phía nguồn (không tối dần ở mép như đất thường) và loé sáng khi mặt trời ở sau lưng.
			.replace('#include <lights_physical_pars_fragment>', THREE.ShaderChunk.lights_physical_pars_fragment.replace(
				'float dotNL = saturate( dot( geometryNormal, directLight.direction ) );',
				`float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
				{
					float nv = saturate(dot(geometryNormal, geometryViewDir));
					float cg = clamp(dot(directLight.direction, geometryViewDir), -1.0, 1.0);
					float tg = sqrt(max(0.0, (1.0 - cg) / (1.001 + cg)));
					dotNL = mix(dotNL, 1.2 * dotNL / max(dotNL + nv, 0.1), uLS) * (1.0 + uXungDoi / (1.0 + tg / 0.08));
				}`))
			.replace('#include <map_fragment>', `
				float bien = clamp(vBo / max(fwidth(vBo), 1e-5) + 0.5, 0.0, 1.0); // 1 trên cạn, 0 dưới hồ
				if (bien < 0.02) discard;
				vec3 trV = cameraPosition - vW;
				float trD = length(trV); trV /= max(trD, 1e-3);
				vec3 trN = normalize(vWN);
				// độ dài một điểm ảnh khi chiếu lên đất (mét): nhìn càng xiên càng dài. Hố nhỏ hơn thì cho mờ dần.
				float trP = trD * uGocPx / max(dot(trN, trV), 0.04);
				vec2 p = vW.xz, g = vec2(0.0);
				float hMin = 0.0, dam = 0.0;
				vec3 vanGan = docDatGan(p), vanRong = docDatRong(p);
				if (uPhanChieu < 0.5) {
					mat2 q1 = mat2(0.8, 0.6, -0.6, 0.8);
					float w; vec3 k;
					w = smoothstep(2.4, 0.5, trP); if (w > 0.0) { k = tr_ho(p / 4.3, 3.7, 0.62); g += k.yz * w; hMin += k.x * w; }
					w = smoothstep(1.0, 0.22, trP); if (w > 0.0) { k = tr_ho(p * q1 / 1.55, 17.1, 0.66); g += (q1 * k.yz) * w; hMin += k.x * w * 0.6; }
					w = smoothstep(3.0, 0.6, trP); if (w > 0.0) g += tr_vn(p * 0.42).yz * 0.42 * 0.30 * w;
					g += vanGan.xy; dam = vanGan.z;
				}
				// ở xa: hố cỡ chục mét trên sườn dốc, để nhìn từ hồ vẫn ra Mặt Trăng chứ không ra đồi tuyết
				float xa2 = smoothstep(45.0, 90.0, trD);
				if (xa2 > 0.0) {
					mat2 q4 = mat2(0.6, 0.8, -0.8, 0.6), q5 = mat2(0.92, -0.39, 0.39, 0.92);
					vec3 k4 = tr_ho(p * q4 / 11.0, 5.3, 0.6), k5 = tr_ho(p * q5 / 29.0, 23.9, 0.62), k6 = tr_ho(p / 74.0, 61.7, 0.6);
					float w4 = xa2 * smoothstep(6.0, 1.3, trP), w5 = xa2 * smoothstep(15.0, 3.5, trP), w6 = smoothstep(160.0, 300.0, trD);
					g += (q4 * k4.yz) * w4 * 1.1 + (q5 * k5.yz) * w5 * 1.15 + k6.yz * w6 * 1.1;
					hMin += (k4.x * w4 + k5.x * w5 + k6.x * w6) * 1.6;
				}
				g += vanRong.xy * smoothstep(110.0, 320.0, trD);
				vec3 trN2 = normalize(trN - vec3(g.x, 0.0, g.y) * mix(1.0, 0.55, 1.0 - trN.y));
				vec3 cDat = mix(uDatToi, uDatSang, clamp(0.55 + 0.75 * vanRong.z + dam + 0.6 * hMin, 0.0, 1.0));
				cDat *= mix(1.0, vAO, 0.85) * (1.0 + 0.9 * min(hMin, 0.0));
				// ven hồ: một lớp bạc mỏng bám trên đất
				float bac = 0.0;
				if (vBo < 2.0) {
					float bo = 1.0 - smoothstep(0.05, 1.5, vBo + 0.7 * tr_vn(p * 1.3).x + 0.25 * tr_vn(p * 5.0).x);
					bac = bo * smoothstep(-0.25, 0.2, tr_vn(p * 3.1 + 4.0).x + bo - 0.35);
					cDat = mix(cDat, vec3(0.80, 0.83, 0.88), bac);
				}
				diffuseColor.rgb *= cDat;`)
			.replace('#include <roughnessmap_fragment>', 'float roughnessFactor = mix(1.0, 0.34, bac);')
			.replace('#include <metalnessmap_fragment>', 'float metalnessFactor = bac * 0.95;')
			.replace('#include <normal_fragment_maps>', 'normal = normalize((viewMatrix * vec4(trN2, 0.0)).xyz);')
			.replace('#include <opaque_fragment>', `
				{
					// hạt thủy tinh trong bụi trăng: chấm sáng li ti ở gần, đổi theo góc nhìn
					if (trD < 26.0 && uLapLanh > 0.0 && uPhanChieu < 0.5) {
						vec2 o = floor(p * 55.0);
						float h1 = nh_hash12(o), h2 = nh_hash12(o + 71.7);
						float goc = fract(h2 + dot(trV, vec3(3.1, 2.3, 4.7)) * 1.7);
						float loe = step(0.988, h1) * smoothstep(0.12, 0.0, abs(goc - 0.5)) * smoothstep(26.0, 3.0, trD);
						vec2 trongO = fract(p * 55.0) - 0.5;
						loe *= smoothstep(0.5, 0.1, length(trongO));
						outgoingLight += mix(vec3(0.7, 0.85, 1.0), vec3(1.0, 0.8, 0.95), h2) * loe * uLapLanh * 1.6;
					}
					if (vBo < 4.5) outgoingLight += uVienHo * exp(-max(vBo, 0.0) * 1.5) * (0.55 + 0.9 * tr_vn(p * 0.8 + uTime * 0.05).x) * 0.55;
					diffuseColor.a = bien;
				}
				#include <opaque_fragment>`);
	};
	m.customProgramCacheKey = () => 'dat-trang';
	return m;
}

export function taoDatTrang(chatLuong) {
	const N = chatLuong === 'cao' ? 600 : chatLuong === 'thap' ? 240 : 480;
	const cx = 2, cz = 8;
	const cong = u => Math.sign(u) * (92 * Math.abs(u) + 1500 * Math.pow(Math.abs(u), 5.5));
	const vi = new Float32Array((N + 1) * (N + 1) * 3), bo = new Float32Array((N + 1) * (N + 1)), ao = new Float32Array((N + 1) * (N + 1));
	const truc = Array.from({ length: N + 1 }, (_, i) => cong(i / N * 2 - 1));
	for (let j = 0, k = 0; j <= N; j++) for (let i = 0; i <= N; i++, k++) {
		const x = cx + truc[i], z = cz + truc[j];
		vi[k * 3] = x; vi[k * 3 + 1] = doCao(x, z); vi[k * 3 + 2] = z;
		bo[k] = Math.abs(x) < 90 && Math.abs(z) < 100 ? kcHo(x, z) : 60;
	}
	// Bờ hồ cắt theo khoảng cách tới bờ (aBo) trong lúc tô màu, nên bờ cong mượt chứ không gãy theo ô lưới.
	// Muốn vậy, đỉnh nằm dưới hồ mà kề ô có bờ thì nâng lên ngang mặt hồ; phần nâng đó không bao giờ được vẽ ra.
	for (const b of [1, 3]) for (let j = 0; j <= N; j += b) for (let i = 0; i <= N; i += b) {
		const k = j * (N + 1) + i; if (bo[k] >= 0) continue;
		let ke = false; for (let q = -b; q <= b && !ke; q += b) for (let p = -b; p <= b; p += b) if (j + q >= 0 && j + q <= N && i + p >= 0 && i + p <= N && bo[k + q * (N + 1) + p] >= 0) { ke = true; break; }
		if (ke) vi[k * 3 + 1] = 0.02;
	}
	for (let j = 0, k = 0; j <= N; j++) for (let i = 0; i <= N; i++, k++) {
		let s = 0;
		for (const b of [1, 3]) {
			const i0 = Math.max(0, i - b), i1 = Math.min(N, i + b), j0 = Math.max(0, j - b), j1 = Math.min(N, j + b);
			const tb = (vi[(j * (N + 1) + i0) * 3 + 1] + vi[(j * (N + 1) + i1) * 3 + 1] + vi[(j0 * (N + 1) + i) * 3 + 1] + vi[(j1 * (N + 1) + i) * 3 + 1]) / 4;
			s += (tb - vi[k * 3 + 1]) / Math.max(0.3, (truc[i1] - truc[i0]) / 2);
		}
		ao[k] = bo[k] < 0.4 ? 1 : 1 - Math.min(0.5, Math.max(0, s * 0.9));
	}
	const noiO = (b, i0 = 0, i1 = N, j0 = 0, j1 = N, boDay = false) => { // nối đỉnh thành lưới, bỏ cách b đỉnh lấy một; boDay: bỏ phần đáy nằm khuất dưới mặt hồ
		const cm = [];
		for (let j = j0; j < j1; j += b) for (let i = i0; i < i1; i += b) { const a = j * (N + 1) + i, c = a + b * (N + 1); if (boDay && Math.max(bo[a], bo[a + b], bo[c], bo[c + b]) < 0) continue; cm.push(a, c, a + b, a + b, c, c + b); }
		return new THREE.BufferAttribute(new Uint32Array(cm), 1);
	};
	const g = new THREE.BufferGeometry();
	g.setAttribute('position', new THREE.BufferAttribute(vi, 3));
	g.setAttribute('aBo', new THREE.BufferAttribute(bo, 1));
	g.setAttribute('aAO', new THREE.BufferAttribute(ao, 1));
	g.setIndex(noiO(1)); g.computeVertexNormals(); g.setIndex(null);
	// Chia đất thành 5 × 5 mảnh dùng chung đỉnh: mảnh ngoài khung hình thì card khỏi phải tính.
	const nhom = new THREE.Group(), mat = taoChatLieuDat(), CHIA = 5, B = N / CHIA, manh = []; nhom.name = 'đất';
	const khoi = (b, i, j) => {
		const h = new THREE.BufferGeometry(); for (const k of ['position', 'normal', 'aBo', 'aAO']) h.setAttribute(k, g.attributes[k]);
		h.setIndex(noiO(b, i * B, (i + 1) * B, j * B, (j + 1) * B, true));
		const hop = new THREE.Box3(), v = new THREE.Vector3(); for (let q = j * B; q <= (j + 1) * B; q++) for (let p = i * B; p <= (i + 1) * B; p++) hop.expandByPoint(v.fromArray(vi, (q * (N + 1) + p) * 3));
		h.boundingBox = hop; h.boundingSphere = hop.getBoundingSphere(new THREE.Sphere()); return h;
	};
	for (let j = 0; j < CHIA; j++) for (let i = 0; i < CHIA; i++) {
		const day = khoi(1, i, j), thua = khoi(3, i, j), m = new THREE.Mesh(day, mat);
		m.receiveShadow = m.castShadow = true; m.renderOrder = 5; // vẽ sau các vật khác: chỗ đã bị che thì khỏi tính vân đất
		manh.push([m, day, thua]); nhom.add(m);
	}
	// Độ cao của chính tấm lưới đất. Lưới ở xa thưa hơn công thức doCao tới cả chục xentimét, nên vật mỏng nằm sát đất (dấu chân) phải hỏi hàm này, nếu không sẽ bị vùi.
	nhom.userData.cao = (x, z) => {
		const tim = v => { let a = 0, b = N; while (b - a > 1) { const g = (a + b) >> 1; if (truc[g] <= v) a = g; else b = g; } return a; };
		const i = tim(x - cx), j = tim(z - cz), p = (x - cx - truc[i]) / (truc[i + 1] - truc[i]), q = (z - cz - truc[j]) / (truc[j + 1] - truc[j]), y = (a, b) => vi[((j + b) * (N + 1) + i + a) * 3 + 1];
		return p + q <= 1 ? y(0, 0) + (y(1, 0) - y(0, 0)) * p + (y(0, 1) - y(0, 0)) * q : y(1, 1) + (y(0, 1) - y(1, 1)) * (1 - p) + (y(1, 0) - y(1, 1)) * (1 - q);
	};
	nhom.userData.soi = b => manh.forEach(([m, day, thua]) => { m.geometry = b ? thua : day; }); // ảnh soi dưới hồ dùng lưới thưa gấp ba
	return nhom;
}

// ---------- Đá tảng ----------
// Khối cầu méo bằng nhiễu rồi gọt bằng vài mặt phẳng cho có cạnh gãy; mặt trên phủ bụi.
export function hinhDa(hat, chiTiet = 4) {
	const nn = taoNgauNhien(hat);
	const g = ghepDinh(new THREE.IcosahedronGeometry(1, chiTiet));
	const cat = Array.from({ length: 9 }, () => ({ n: new THREE.Vector3(nn() * 2 - 1, nn() * 1.6 - 0.6, nn() * 2 - 1).normalize(), d: nn.khoang(0.62, 0.92) }));
	const p = g.attributes.position, v = new THREE.Vector3();
	for (let i = 0; i < p.count; i++) {
		v.fromBufferAttribute(p, i).normalize();
		const k = 1 + 0.3 * fbm3(v.x * 1.4 + hat, v.y * 1.4, v.z * 1.4 - hat, 3);
		v.multiplyScalar(k);
		for (const c of cat) { const t = v.dot(c.n) - c.d; if (t > 0) v.addScaledVector(c.n, -t * 0.92); }
		v.addScaledVector(v.clone().normalize(), 0.035 * fbm3(v.x * 6 + hat, v.y * 6, v.z * 6, 2));
		v.y *= 0.78;
		p.setXYZ(i, v.x, v.y, v.z);
	}
	g.computeVertexNormals();
	return g;
}
// Đá tảng vẫn tính vân tại chỗ: đứng sát thì sắc tới từng vết nứt, mà đá chỉ chiếm ít điểm ảnh nên không nặng.
// Nhiễu ba chiều có sẵn đạo hàm (giá trị, độ dốc x, y, z): dùng cho đá tảng, vách đá.
const GLSL_VN3 = /* glsl */`
float tr_h13(vec3 p){ p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
vec4 tr_vn3(vec3 x){
	vec3 i = floor(x), w = fract(x);
	vec3 u = w * w * w * (w * (w * 6.0 - 15.0) + 10.0), du = 30.0 * w * w * (w * (w - 2.0) + 1.0);
	float a = tr_h13(i), b = tr_h13(i + vec3(1.0, 0.0, 0.0)), c = tr_h13(i + vec3(0.0, 1.0, 0.0)), d = tr_h13(i + vec3(1.0, 1.0, 0.0));
	float e = tr_h13(i + vec3(0.0, 0.0, 1.0)), f = tr_h13(i + vec3(1.0, 0.0, 1.0)), g = tr_h13(i + vec3(0.0, 1.0, 1.0)), h = tr_h13(i + vec3(1.0));
	float k1 = b - a, k2 = c - a, k3 = e - a, k4 = a - b - c + d, k5 = a - c - e + g, k6 = a - b - e + f, k7 = -a + b + c - d + e - f - g + h;
	return vec4(a - 0.5 + k1 * u.x + k2 * u.y + k3 * u.z + k4 * u.x * u.y + k5 * u.y * u.z + k6 * u.z * u.x + k7 * u.x * u.y * u.z,
		du * vec3(k1 + k4 * u.y + k6 * u.z + k7 * u.y * u.z, k2 + k5 * u.z + k4 * u.x + k7 * u.z * u.x, k3 + k6 * u.x + k5 * u.y + k7 * u.x * u.y));
}
`;
export function taoChatLieuDaTang() {
	const m = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.96, metalness: 0 });
	m.onBeforeCompile = s => {
		Object.assign(s.uniforms, CHUNG, TRANG);
		s.vertexShader = s.vertexShader
			.replace('#include <common>', '#include <common>\nvarying vec3 vW; varying vec3 vWN;')
			.replace('#include <project_vertex>', `#include <project_vertex>
				{ mat4 dm = modelMatrix;
				#ifdef USE_INSTANCING
				dm = modelMatrix * instanceMatrix;
				#endif
				vW = (dm * vec4(transformed, 1.0)).xyz; vWN = normalize(mat3(dm) * objectNormal); }`);
		s.fragmentShader = s.fragmentShader
			.replace('#include <common>', `#include <common>\nvarying vec3 vW; varying vec3 vWN; uniform vec3 uDatToi, uDatSang; uniform float uPhanChieu, uGocPx;\n${GLSL_VN3}`)
			.replace('#include <map_fragment>', `
				vec3 dN = normalize(vWN), dG = vec3(0.0); float dH = 0.0, nut = 0.0;
				float dP = length(cameraPosition - vW) * uGocPx; // cỡ một điểm ảnh trên mặt đá (mét)
				if (uPhanChieu < 0.5) {
					vec4 k; float w;
					k = tr_vn3(vW * 0.62); dH += k.x * 0.9; dG += k.yzw * 0.62 * 0.42;
					w = smoothstep(0.5, 0.1, dP); if (w > 0.0) { k = tr_vn3(vW.zxy * 1.55 + 3.1); dH += k.x * 0.7 * w; dG += k.zwy * 1.55 * 0.13 * w; }
					w = smoothstep(0.2, 0.04, dP); if (w > 0.0) { k = tr_vn3(vW.yzx * 4.1 + 7.7); dH += k.x * 0.5 * w; dG += k.wyz * 4.1 * 0.045 * w; }
					w = smoothstep(0.08, 0.016, dP); if (w > 0.0) { k = tr_vn3(vW * 11.3 + 1.9); dH += k.x * 0.35 * w; dG += k.yzw * 11.3 * 0.014 * w; }
					w = smoothstep(0.03, 0.006, dP); if (w > 0.0) { k = tr_vn3(vW.zxy * 31.0); dG += k.zwy * 31.0 * 0.0036 * w; }
					// vết nứt: hai bộ mặt nứt gần song song, đứt quãng, hơi gợn
					w = smoothstep(0.10, 0.02, dP); if (w > 0.0) {
						vec4 kn = tr_vn3(vW * 0.9 + 5.0); float n2 = tr_vn3(vW * 3.7).x;
						float a1 = abs(fract(dot(vW, vec3(0.31, 0.72, 0.18)) + kn.x * 0.5 + n2 * 0.06) - 0.5), a2 = abs(fract(dot(vW, vec3(-0.45, 0.12, 0.38)) + kn.y * 0.12 + n2 * 0.05) - 0.5);
						nut = max((1.0 - smoothstep(0.004, 0.016, a1)) * smoothstep(0.02, 0.18, kn.x), (1.0 - smoothstep(0.003, 0.013, a2)) * smoothstep(0.02, 0.2, -kn.x)) * w;
					}
				}
				float bui = smoothstep(0.30, 0.85, dN.y + dH * 0.45);
				diffuseColor.rgb *= mix(mix(uDatToi, uDatSang, clamp(0.40 + dH * 0.75, 0.0, 1.0)) * 0.95, uDatSang, bui * 0.75) * (1.0 - 0.55 * nut * (1.0 - bui));
				dG *= mix(1.0, 0.45, bui);
				vec3 dN2 = normalize(dN - (dG - dot(dG, dN) * dN));`)
			.replace('#include <normal_fragment_maps>', 'normal = normalize((viewMatrix * vec4(dN2, 0.0)).xyz) * faceDirection;');
	};
	m.customProgramCacheKey = () => 'da-tang-trang';
	return m;
}
// chỗ đã có công trình thì không trồng cây, không rải đá
export const vuong = (x, z, them = 0) => Math.hypot(x - BO_CUC.be.x, z - BO_CUC.be.z) < 15.5 + them || Math.hypot(x - BO_CUC.cua.x, z - BO_CUC.cua.z) < 11 + them || BO_CUC.duong.some(([a, b]) => Math.hypot(x - a, z - b) < 3.6 + them);
const satDauChan = (x, z) => BO_CUC.dauChan.some(([a, b]) => Math.hypot(x - a, z - b) < 2.4);
export function raiDa(so) {
	const nn = taoNgauNhien(77);
	const nhom = new THREE.Group();
	const mat = taoChatLieuDaTang();
	const ds = [[], [], [], []];
	const them = (x, z, r, chim = 0.35) => ds[Math.floor(nn() * 4)].push({ x, y: doCao(x, z) + r * (0.5 - chim) * 0.7, z, r, q: nn() * 6.28, nx: nn.khoang(-0.3, 0.3), nz: nn.khoang(-0.3, 0.3) });
	for (const [x, z, r] of [[-6.6, 33.6, 0.62], [-7.6, 32.9, 0.34], [6.1, 34.6, 0.5], [7.4, 33.9, 0.8], [-12.5, 34, 1.1], [13, 38, 1.5], [54.5, -22, 2.3], [51, -17, 1.5], [27, -40, 1.8], [29.5, -43, 1.1], [-32, -14.5, 1.2], [-14.5, -27, 0.9]]) them(x, z, r);
	for (let thu = 0, n = 0; n < so && thu < so * 30; thu++) {
		const gan = nn() < 0.45;
		const a = nn() * Math.PI * 2, r0 = gan ? nn.khoang(0, 16) : Math.sqrt(nn()) * 170;
		const x = (gan ? BO_CUC.may.x : 0) + Math.cos(a) * r0, z = (gan ? BO_CUC.may.z + 2 : -20) + Math.sin(a) * r0;
		if (kcHo(x, z) < 0.25 || Math.hypot(x - BO_CUC.may.x, z - BO_CUC.may.z) < 1.4 || Math.hypot(x - BO_CUC.dai.x, z - BO_CUC.dai.z) < 14.5 || vuong(x, z, -1) || satDauChan(x, z)) continue;
		const u = nn();
		them(x, z, gan ? 0.035 + 0.34 * Math.pow(u, 6) : 0.18 + 2.0 * Math.pow(u, 7));
		n++;
	}
	const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
	// hòn nhỏ dùng khối ít mặt hơn và không cần soi trong hồ
	ds.flatMap((vt, k) => [[vt.filter(v => v.r >= 0.4), k, 4], [vt.filter(v => v.r < 0.4), k, 2]]).forEach(([vt, k, chiTiet]) => {
		if (!vt.length) return;
		const im = new THREE.InstancedMesh(hinhDa(11 + k * 7, chiTiet), mat, vt.length); if (chiTiet < 4) im.layers.set(1);
		vt.forEach((v, i) => {
			q.setFromEuler(e.set(v.nx, v.q, v.nz));
			m4.compose(new THREE.Vector3(v.x, v.y, v.z), q, new THREE.Vector3(v.r, v.r * (0.75 + 0.35 * ((i * 7) % 5) / 5), v.r * 1.05));
			im.setMatrixAt(i, m4);
		});
		im.castShadow = im.receiveShadow = true;
		im.computeBoundingSphere();
		nhom.add(im);
	});
	return nhom;
}
