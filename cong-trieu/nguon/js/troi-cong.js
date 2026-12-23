// Bầu trời Cổng Triều: nền trời đêm ửng cam sát biển, trăng vàng nhiều hố, sao nhấp nháy, và cơn bão xoáy chậm quanh mắt bão nơi mưa bay về.
// Nền, trăng, mây đều vẽ một lần vào ảnh lúc mở cảnh; mỗi khung chỉ đọc lại. Mây nằm trên tấm "góc quay × bán kính" nên quay bao lâu cũng không bị kéo giãn.
import * as THREE from 'three';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import { GLSL_NHIEU, CHUNG, taoNgauNhien } from './chung.js';

const RAD = Math.PI / 180, DINH = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';
export const huongTu = (pv, cao) => new THREE.Vector3(Math.sin(pv * RAD) * Math.cos(cao * RAD), Math.sin(cao * RAD), -Math.cos(pv * RAD) * Math.cos(cao * RAD));
const R0 = 0.16, LR0 = Math.log(R0), LR1 = Math.log(11.4 + R0); // bán kính (trên mặt phẳng mây) phủ bởi tấm mây

const GLSL_NEN = /* glsl */`
	vec3 nenTroi(vec3 d, vec3 trang){
		float h = max(d.y, 0.0), ve = max(dot(normalize(vec3(d.x, 0.001, d.z)), normalize(vec3(trang.x, 0.0, trang.z))), 0.0);
		vec3 c = mix(vec3(0.046, 0.150, 0.235), vec3(0.020, 0.044, 0.165), smoothstep(0.0, 0.32, h));
		c = mix(c, vec3(0.012, 0.013, 0.070), smoothstep(0.28, 0.95, h));
		c += vec3(1.05, 0.43, 0.20) * exp(-h * 15.0) * (0.12 + 0.52 * pow(ve, 2.0));
		c += vec3(0.55, 0.12, 0.34) * exp(-pow((h - 0.13) / 0.10, 2.0)) * 0.22 * (0.3 + 0.7 * ve);
		return c;
	}`;
// mây xoáy: x = góc quanh mắt bão (0..1), y = log bán kính (0..1). Ra (độ dày, độ sáng, độ mỏng ở mép)
const FS_MAY = /* glsl */`precision highp float; varying vec2 vUv; ${GLSL_NHIEU}
	const float TAU = 6.2831853;
	// nhiễu khép kín theo góc: đi trên một hình trụ, nên mép trái khớp mép phải
	float tru(float a, float v, float f, float kv, float z, int b){ return nh_fbm(vec3(cos(a) * f, sin(a) * f, v * kv) + z, b); }
	vec2 may(vec2 q){
		float lr = mix(${LR0.toFixed(4)}, ${LR1.toFixed(4)}, q.y), R = exp(lr) - ${R0.toFixed(3)}, a = q.x * TAU, x = a + 2.6 * lr; // x: góc đã xoắn theo nhánh
		float n = tru(x, lr, 0.95, 0.95, 1.7, 6), n2 = tru(x + 0.5 * n, lr, 2.6, 3.4, 5.0, 6), soi = tru(x + 0.35 * n2, lr, 5.5, 13.0, 21.0, 5);
		float nhanh = 0.5 + 0.5 * cos(2.0 * x + 2.2 * n), nhanh3 = 0.5 + 0.5 * cos(3.0 * x + 1.3 + 2.6 * n2);
		float day = smoothstep(-0.10, 0.52, 1.05 * n + 0.62 * n2 + 0.15 * soi + 0.42 * nhanh * exp(-R * 0.42) + 0.16 * nhanh3 * exp(-R * 0.25) - 0.13 - 0.42 * smoothstep(0.42, 0.04, R));
		return vec2(day, clamp(0.42 + 1.15 * n2 + 0.70 * n + 0.42 * soi, 0.0, 1.0));
	}
	void main(){
		vec2 m = may(vUv), e = vec2(0.0035, 0.0055); float dx = may(vUv + vec2(e.x, 0.0)).x - may(vUv - vec2(e.x, 0.0)).x, dy = may(vUv + vec2(0.0, e.y)).x - may(vUv - vec2(0.0, e.y)).x;
		gl_FragColor = vec4(m, clamp(0.5 + dy * 1.6, 0.0, 1.0), clamp(0.5 + dx * 1.6, 0.0, 1.0)); // hai kênh sau: mây dày lên về phía nào, để biết mép nào đón sáng
	}`;
// mặt trăng: biển tối, hố có gờ, tia sáng tỏa ra từ hai hố lớn
function fsTrang() {
	const nn = taoNgauNhien(1905), ho = []; for (let i = 0; i < 46; i++) { const a = nn() * 6.283, r = Math.sqrt(nn()) * 0.93, s = i < 2 ? [0.075, 0.06][i] : 0.012 + 0.055 * Math.pow(nn(), 2.4), x = i === 0 ? -0.18 : i === 1 ? 0.42 : Math.cos(a) * r, y = i === 0 ? -0.66 : i === 1 ? 0.22 : Math.sin(a) * r; ho.push(`vec4(${x.toFixed(4)}, ${y.toFixed(4)}, ${Math.sqrt(Math.max(0, 1 - x * x - y * y)).toFixed(4)}, ${s.toFixed(4)})`); }
	return /* glsl */`precision highp float; varying vec2 vUv; ${GLSL_NHIEU}
	vec4 lay(int i){ ${ho.map((h, i) => `if (i == ${i}) return ${h};`).join(' ')} return vec4(0.0); }
	void main(){
		vec2 m = (vUv * 2.0 - 1.0) * 1.02; float r2 = dot(m, m); vec3 p = vec3(m, sqrt(max(1.0 - r2, 0.0)));
		float bien = nh_fbm(p * 1.55 + vec3(4.2, 1.0, 0.0), 6) + 0.30 * nh_fbm(p * 5.0 + 9.0, 5), nho = nh_fbm(p * 13.0 + 3.0, 5), hat = nh_fbm(p * 42.0, 4), toi = smoothstep(0.10, -0.16, bien + 0.05 * nho);
		float sang = mix(1.0, 0.56, toi) * (1.0 + 0.30 * nho + 0.22 * hat);
		for (int i = 0; i < ${ho.length}; i++) {
			vec4 h = lay(i); float d = acos(clamp(dot(p, normalize(h.xyz)), -1.0, 1.0)) / h.w; if (d > 14.0) continue;
			vec3 e = normalize(p - h.xyz * dot(p, h.xyz) + 1e-5); float gc = atan(dot(e, normalize(cross(h.xyz, vec3(0.0, 1.0, 0.1)))), e.y);
			float gb = 1.0 + 0.10 * nh_noise(vec3(gc * 2.0, h.w * 90.0, 1.0));
			sang *= 1.0 - 0.24 * smoothstep(0.92 * gb, 0.70 * gb, d) + 0.12 * smoothstep(0.25, 0.0, d); // lòng hố tối, chính giữa có mô sáng
			sang += (0.24 + 0.12 * dot(e.xy, vec2(-0.7, 0.7))) * smoothstep(0.16, 0.0, abs(d - 1.0 * gb)); // gờ hố
			if (i < 2) sang += (0.34 - 0.10 * float(i)) * exp(-d * 0.24) * smoothstep(1.0, 1.6, d) * smoothstep(0.05, 0.55, nh_noise(vec3(gc * 5.5, 2.0 + float(i) * 7.0, 0.0)) + 0.35 * nh_noise(vec3(gc * 14.0, d * 0.35, 4.0)));
		}
		vec3 c = mix(vec3(0.80, 0.50, 0.25), vec3(1.62, 1.30, 0.86), clamp(sang * 0.98 - 0.28, 0.0, 1.25)) * (0.74 + 0.26 * p.z);
		gl_FragColor = vec4(c / 2.4, 1.0);
	}`;
}

export function taoTroi(renderer, cl) {
	const CAO = cl === 'cao', THAP = cl === 'thap', U = { uTrang: { value: huongTu(7.4, 11.2) }, uBk: { value: 6.0 * RAD }, uMat: { value: huongTu(6, 31) }, uQuay: { value: 0 }, uDongBao: { value: 1 }, tNen: { value: null }, tMay: { value: null }, tTrang: { value: null } };
	const cu = renderer.getRenderTarget(), quad = new FullScreenQuad(), ve = (w, h, fs, o, us = {}) => { const rt = new THREE.WebGLRenderTarget(w, h, { depthBuffer: false, magFilter: THREE.LinearFilter, ...o }); quad.material = new THREE.ShaderMaterial({ uniforms: us, vertexShader: DINH, fragmentShader: fs, depthTest: false, depthWrite: false, toneMapped: false }); renderer.setRenderTarget(rt); quad.render(renderer); quad.material.dispose(); return rt.texture; };
	const MIP = { generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, anisotropy: 8 };
	U.tNen.value = ve(1024, 512, `precision highp float; varying vec2 vUv; uniform vec3 uTrang; ${GLSL_NEN} void main(){ float la = (vUv.y - 0.5) * 3.14159265, lo = (vUv.x - 0.5) * 6.2831853; gl_FragColor = vec4(nenTroi(vec3(sin(lo) * cos(la), sin(la), -cos(lo) * cos(la)), uTrang), 1.0); }`, { type: THREE.HalfFloatType, wrapS: THREE.RepeatWrapping }, { uTrang: U.uTrang });
	U.tMay.value = ve(CAO ? 4096 : THAP ? 1536 : 3072, CAO ? 1536 : THAP ? 640 : 1152, FS_MAY, { ...MIP, wrapS: THREE.RepeatWrapping });
	U.tTrang.value = ve(CAO ? 1536 : THAP ? 512 : 1024, CAO ? 1536 : THAP ? 512 : 1024, fsTrang(), MIP);
	renderer.setRenderTarget(cu); quad.dispose();
	const GLSL_TROI = /* glsl */`
		uniform sampler2D tNen, tMay, tTrang; uniform vec3 uTrang, uMat; uniform float uBk, uQuay, uDongBao;
		// (độ dày, độ sáng, dốc theo bán kính, dốc theo góc) của mây ở hướng nhìn d; R = cách mắt bão bao xa
		vec4 docMay(vec3 d, out float R, out vec2 k){ k = d.xz / (max(d.y, 0.0) + 0.09) - uMat.xz / (uMat.y + 0.09); R = length(k);
			float a = atan(k.y, k.x) / 6.2831853 + uQuay, v = (log(R + ${R0.toFixed(3)}) - ${LR0.toFixed(4)}) / ${(LR1 - LR0).toFixed(4)};
			vec2 gx = dFdx(k), gy = dFdy(k); float R2 = max(R * R, 1e-3); vec2 dax = vec2((k.x * gx.y - k.y * gx.x) / R2 / 6.2831853, dot(k, gx) / max(R, 1e-3) / (R + ${R0.toFixed(3)}) / ${(LR1 - LR0).toFixed(4)}), day = vec2((k.x * gy.y - k.y * gy.x) / R2 / 6.2831853, dot(k, gy) / max(R, 1e-3) / (R + ${R0.toFixed(3)}) / ${(LR1 - LR0).toFixed(4)});
			return textureGrad(tMay, vec2(a, clamp(v, 0.002, 0.998)), dax, day); }
		vec3 mauTroi(vec3 d){
			vec3 c = textureLod(tNen, vec2(atan(d.x, -d.z) / 6.2831853 + 0.5, asin(clamp(d.y, -1.0, 1.0)) / 3.14159265 + 0.5), 0.0).rgb; float h = max(d.y, 0.0);
			float g = acos(clamp(dot(d, uTrang), -1.0, 1.0)) / uBk;
			c += vec3(1.0, 0.72, 0.42) * (exp(-max(g - 1.0, 0.0) * 3.4) * 0.30 + exp(-max(g - 1.0, 0.0) * 0.75) * 0.13);
			float R; vec2 k; vec4 m = docMay(d, R, k); float day = m.r * smoothstep(0.015, 0.10, h) * uDongBao;
			float ve = max(dot(normalize(vec3(d.x, 0.001, d.z)), normalize(vec3(uTrang.x, 0.0, uTrang.z))), 0.0), gt = max(dot(d, uTrang), 0.0);
			// mép mây quay về phía trăng thì viền sáng
			vec2 kt = uTrang.xz / (uTrang.y + 0.09) - uMat.xz / (uMat.y + 0.09) - k; kt /= length(kt) + 1e-3; vec2 kr = k / max(R, 1e-3); float vien = clamp(-((m.b - 0.5) * dot(kt, kr) + (m.a - 0.5) * dot(kt, vec2(-kr.y, kr.x))) * 2.4, -0.6, 1.0);
			vec3 mm = mix(vec3(0.026, 0.050, 0.125), vec3(0.34, 0.33, 0.56), m.g * m.g) * (1.0 + 0.9 * vien);
			mm = mix(mm, vec3(1.25, 0.70, 0.46) * (0.55 + 0.75 * m.g), clamp(pow(gt, 26.0) * 0.8 + 0.42 * exp(-h * 7.0) * ve, 0.0, 1.0));
			mm += vec3(0.08, 0.60, 0.70) * exp(-R * 1.35) * (0.18 + 1.25 * m.g * m.g); // quanh mắt bão mây ửng xanh ngọc
			float cheTrang = smoothstep(1.006, 0.992, g);
			c = mix(c, mm, day * 0.86 * (1.0 - cheTrang));
			if (g < 1.03) { vec3 px = normalize(cross(vec3(0.0, 1.0, 0.0), uTrang)), py = cross(uTrang, px); vec2 q = vec2(dot(d, px), dot(d, py)) / sin(uBk); vec3 t = texture2D(tTrang, q / 1.02 * 0.5 + 0.5).rgb * 2.4; c = mix(c, t, cheTrang); c = mix(c, mm * 1.3, day * 0.22 * cheTrang); }
			if (R < 0.62) { // lòng mắt bão: thành giếng là chính mây đó cuốn vào trong, càng sâu càng tối; đáy giếng có đốm sáng nơi mưa bay về
				float sau = 0.055 / (R + 0.045), gi = smoothstep(0.50, 0.16, R), ao = atan(k.y, k.x) / 6.2831853;
				vec3 t1 = textureLod(tMay, vec2(ao + uQuay * 2.0 + 0.55 * sau, 0.30 + 0.34 * fract(sau * 0.5) ), 1.2).rgb, t2 = textureLod(tMay, vec2(ao * 2.0 + uQuay * 3.0 + 1.10 * sau, 0.46 + 0.10 * sau), 1.6).rgb; float v = smoothstep(0.22, 0.95, 0.55 * t1.g + 0.65 * t2.g);
				vec3 thanh = mix(vec3(0.006, 0.030, 0.085), vec3(0.16, 0.86, 0.98), v * v) * (0.25 + 1.15 * smoothstep(0.03, 0.30, R)) + vec3(0.02, 0.16, 0.22) * exp(-R * 9.0);
				c = mix(c, thanh, gi * 0.88); c += vec3(0.85, 1.60, 1.70) * (exp(-R * R * 1500.0) * 1.6 + exp(-R * 26.0) * 0.40); }
			if (d.y < 0.0) c = mix(c, vec3(0.012, 0.05, 0.075), smoothstep(0.0, -0.06, d.y));
			return max(c, 0.0);
		}`;
	const vom = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), new THREE.ShaderMaterial({ uniforms: U, side: THREE.BackSide, depthWrite: false,
		vertexShader: 'varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position * 100.0, 1.0); gl_Position = vec4(p.xy, p.w * 0.9999999, p.w); }',
		fragmentShader: `varying vec3 vD; ${GLSL_TROI} void main(){ gl_FragColor = vec4(mauTroi(normalize(vD)), 1.0); }` }));
	vom.frustumCulled = false; vom.renderOrder = -10; vom.name = 'trời';
	// sao: từng điểm riêng nên lúc nào cũng nét; mây dày thì che bớt
	const so = THAP ? 1500 : 3200, nn = taoNgauNhien(77), vi = new Float32Array(so * 3), th = new Float32Array(so * 4);
	for (let i = 0; i < so; i++) { const y = nn.khoang(0.02, 1), a = nn() * 6.2832, r = Math.sqrt(1 - y * y), s = 0.55 + 2.6 * Math.pow(nn(), 9), m = nn(); vi.set([Math.cos(a) * r, y, Math.sin(a) * r], i * 3); th.set([s, m, nn() * 6.28, nn.khoang(0.6, 2.4)], i * 4); }
	const gs = new THREE.BufferGeometry(); gs.setAttribute('position', new THREE.BufferAttribute(vi, 3)); gs.setAttribute('aS', new THREE.BufferAttribute(th, 4));
	const uPx = { value: 1 }, sao = new THREE.Points(gs, new THREE.ShaderMaterial({ uniforms: { ...U, uTime: CHUNG.uTime, uPx }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
		vertexShader: /* glsl */`attribute vec4 aS; uniform float uTime, uPx, uQuay, uBk; uniform vec3 uTrang, uMat; uniform sampler2D tMay; varying vec3 vC; varying float vL;
			void main(){ vec3 d = position; vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * d * 100.0, 1.0); gl_Position = vec4(p.xy, p.w * 0.9999998, p.w);
				vec2 k = d.xz / (d.y + 0.09) - uMat.xz / (uMat.y + 0.09); float R = length(k), day = textureLod(tMay, vec2(atan(k.y, k.x) / 6.2831853 + uQuay, clamp((log(R + ${R0.toFixed(3)}) - ${LR0.toFixed(4)}) / ${(LR1 - LR0).toFixed(4)}, 0.0, 1.0)), 2.0).r;
				float nhay = 0.80 + 0.20 * sin(uTime * aS.w + aS.z), l = aS.x * nhay * (1.0 - 0.92 * day) * smoothstep(0.03, 0.22, d.y) * smoothstep(1.02, 1.5, acos(clamp(dot(d, uTrang), -1.0, 1.0)) / uBk);
				vC = mix(vec3(0.72, 0.85, 1.0), vec3(1.0, 0.80, 0.58), step(0.78, aS.y)) * l; vL = aS.x; gl_PointSize = uPx * (1.5 + 1.5 * aS.x); if (l < 0.02) gl_Position = vec4(2.0); }`,
		fragmentShader: `varying vec3 vC; varying float vL; void main(){ vec2 m = gl_PointCoord * 2.0 - 1.0; float r = length(m), a = exp(-r * r * 7.0) + (vL > 1.9 ? 0.30 * (exp(-abs(m.x) * 16.0 - abs(m.y) * 2.6) + exp(-abs(m.y) * 16.0 - abs(m.x) * 2.6)) : 0.0); gl_FragColor = vec4(vC * a * smoothstep(1.0, 0.8, r), 1.0); }` }));
	sao.frustumCulled = false; sao.renderOrder = -9; sao.name = 'sao';
	return { vom, sao, U, uPx, GLSL_TROI };
}
export function moiTruong(renderer, troi) {
	const pm = new THREE.PMREMGenerator(renderer), c = new THREE.Scene();
	// thêm hai quầng sáng phía sau lưng người xem (ấm bên trái, ngọc bên phải) để đồng và sắt có cái mà soi
	const q = new THREE.Mesh(new THREE.SphereGeometry(50, 48, 32), new THREE.ShaderMaterial({ uniforms: troi.U, side: THREE.BackSide, depthWrite: false, vertexShader: 'varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
		fragmentShader: `varying vec3 vD; ${troi.GLSL_TROI} void main(){ vec3 d = normalize(vD); gl_FragColor = vec4(mauTroi(d) + vec3(1.0, 0.62, 0.30) * 2.6 * pow(max(dot(d, normalize(vec3(-0.55, 0.42, 0.75))), 0.0), 14.0) + vec3(0.20, 0.62, 0.85) * 1.5 * pow(max(dot(d, normalize(vec3(0.75, 0.25, 0.60))), 0.0), 10.0), 1.0); }` })); c.add(q);
	const t = pm.fromScene(c, 0, 0.1, 100, { size: 256 }).texture; pm.dispose(); return t;
}
