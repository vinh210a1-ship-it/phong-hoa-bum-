// Bá tước Ferro bản khối 3D, nặn theo hình 2D đã duyệt (js/ferro-nan.js). File này gắn khớp, làm chất liệu, nét mặt, cử động uống thuốc và lớp rỉ bong ra.
// Mọi mảnh giữ tọa độ ở tư thế đứng nghỉ; mỗi khớp chỉ xoay quanh tâm của nó. Trục: x sang phải người xem (bên rỉ), y lên, z về phía người xem.
import * as THREE from 'three';
import { VAN, GLSL_DOC_KHOI } from './van-san.js';
import { CHUNG, taoNgauNhien } from './chung.js';

const V = THREE.Vector3, Q = THREE.Quaternion, Y0 = 2.02, VAI = new V(0.640, 1.455, 0), KHUYU = new V(0.835, 1.085, 0), CO_TAY = new V(0.820, 0.735, 0.150);
const MAT = [0.0885, 0.430], YAW = 0.30, A0 = 0.452, kep = (x, a, b) => Math.min(b, Math.max(a, x)), em = t => t * t * (3 - 2 * t);

const AO = /* glsl */`
	{ float ao = vDa.x * vDa.x; reflectedLight.indirectDiffuse *= ao; reflectedLight.indirectSpecular *= clamp(pow(ao + dot(normal, normalize(vViewPosition)) * 0.0, 0.8) * 1.15 - 0.04, 0.0, 1.0); reflectedLight.directDiffuse *= mix(1.0, smoothstep(0.0, 0.5, ao), 0.6); reflectedLight.directSpecular *= smoothstep(0.03, 0.40, ao); }`;
const MO_DAU_V = '#include <common>\nattribute vec4 aDa; varying vec4 vDa; varying vec3 vP;', THAN_V = '#include <begin_vertex>\nvP = position; vDa = aDa;';

// Lớp rỉ: ba lớp vảy méo mó chồng lên nhau (mảng to nâu sẫm, mảng vừa cam, đốm li ti), dày ở nửa bên phải người xem, lác đác vài mảng ở bên kia.
// uRi 1 → 0: mỗi vảy có ngưỡng riêng, bong lúc nào tùy vảy. Khỏi rồi vẫn còn chút rỉ ở hai góc hàm như hình 2D.
export const GLSL_RI = /* glsl */`
	uniform float uRi, uTime; ${GLSL_DOC_KHOI}
	vec3 h33(vec3 p){ uvec3 v = uvec3(ivec3(p) + 512) * uvec3(1664525u, 1013904223u, 2654435761u); v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y; v ^= v >> 16u; v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y; return vec3(v >> 8u) / 16777216.0; }
	float moi(vec3 p, vec3 c, float r){ return smoothstep(r, r * 0.45, distance(p, c)); }
	float mayTho(vec3 p){ return (textureLod(tMay, p * 0.25, 1.0).r - 0.5) * 1.6; }
	float doRi(vec3 p){ // chỗ này rỉ nhiều hay ít, 0..1
		float n = mayTho(p * 1.25 + 4.0) * 1.3 + mayTho(p * 3.4 + 9.0) * 0.7, d = smoothstep(0.05, 0.30, p.x + 0.30 * n) * (1.0 - 0.72 * smoothstep(0.12, 0.42, mayTho(p * 1.7 + 17.0) * 1.6));
		d = max(d, 0.95 * moi(p, vec3(-0.38, 2.11, 0.25), 0.23)); d = max(d, 0.90 * moi(p, vec3(-0.33, 1.03, 0.28), 0.25)); d = max(d, 0.85 * moi(p, vec3(-0.66, 1.29, 0.22), 0.17));
		d = max(d, 0.80 * moi(p, vec3(-0.30, 0.10, 0.20), 0.22)); return max(d, 0.85 * moi(p, vec3(-0.17, 1.93, 0.30), 0.12)); }
	// một lớp vảy: (có vảy, sắc độ, còn cách mép bao xa, đang sắp bong); gr = hướng mép vảy vênh lên
	vec4 lopVay(vec3 p, float f, float hat, float r0, float r1, float them, out vec3 gr){
		vec3 q = p * f + hat, o = floor(q - 0.5); float dinh = -1.0; vec4 kq = vec4(0.0); gr = vec3(0.0); float conLai = max(uRi * 1.05 - 0.02, 0.0);
		for (int i = 0; i < 8; i++) { vec3 c = o + vec3(i & 1, (i >> 1) & 1, (i >> 2) & 1), h = h33(c), t = c + 0.2 + 0.6 * h; float d = distance(q, t); if (d > r1) continue;
			vec3 k = h33(c + 57.0); float R = mix(r0, r1, k.x), ut = fract(k.x * 9.7 + k.z * 5.3); if (d > R || ut < dinh) continue;
			vec3 w = (t - hat) / f; if (k.y > doRi(w) * them) continue; float ham = step(abs(abs(w.x) - 0.42), 0.07) * step(abs(w.y - 2.10), 0.05) * step(0.0, w.z) * 0.60, sap = smoothstep(0.09, 0.0, abs(k.z - conLai)) * step(0.004, uRi) * step(uRi, 0.996);
			if (k.z > max(conLai, ham)) { kq.w = max(kq.w, sap * 0.6); continue; } dinh = ut; kq = vec4(1.0, fract(k.x * 5.1 + k.y * 11.3), (R - d) / r1, max(kq.w, sap)); gr = normalize(q - t + 1e-4) * smoothstep(0.34, 0.0, (R - d) / r1); }
		return kq; }`;

function thep(U, THAP) {
	const m = new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 0.86, roughness: 0.30, envMapIntensity: 1.65 });
	m.onBeforeCompile = s => {
		Object.assign(s.uniforms, VAN, U, { uTime: CHUNG.uTime }); s.vertexShader = s.vertexShader.replace('#include <common>', MO_DAU_V).replace('#include <begin_vertex>', THAN_V);
		s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec4 vDa; varying vec3 vP; float dRi, dNham; vec3 dGr, dChay; ${GLSL_RI}`)
			.replace('#include <map_fragment>', `
				float loi = (vDa.w - 0.502) * 2.0, ao1 = vDa.x * vDa.x, a = vs_may(vP * 2.1), b = vs_may(vP * 7.0 + 2.0), c = vs_don(vP * 26.0);
				vec3 sat = mix(vec3(0.255, 0.295, 0.345), vec3(0.530, 0.585, 0.640), clamp(0.55 + 0.9 * a + 0.4 * b, 0.0, 1.0)); float mon = smoothstep(0.18, 0.75, loi + 0.35 * b); sat = mix(sat, vec3(0.80, 0.85, 0.90), mon * 0.6);
				float ghet = max(smoothstep(-0.10, -0.60, loi + 0.25 * b), smoothstep(0.35, 0.10, ao1) * 0.8); sat = mix(sat, vec3(0.040, 0.045, 0.055), ghet * 0.80); dNham = 0.26 * ghet - 0.08 * mon + 0.12 * b;
				vec3 m1 = vs_donMuc(vP * 19.0, 1.0).yzw, m2 = vs_donMuc(vP * 52.0, 1.0).yzw, g1, g2, g3 = vec3(0.0), pw = vP + m1 * 0.0125 + m2 * 0.0046; vec4 r1 = lopVay(pw, 8.6, 0.0, 0.36, 0.69, 1.25, g1), r2 = lopVay(pw, 19.0, 7.0, 0.24, 0.68, 1.15, g2), r3 = vec4(0.0);
				#ifndef DA_THAP
				r3 = lopVay(vP + m2 * 0.0014, 47.0, 23.0, 0.13, 0.36, 0.70, g3);
				#endif
				vec3 nau = mix(vec3(0.088, 0.017, 0.006), vec3(0.230, 0.044, 0.010), r1.y), cam = r2.y < 0.42 ? mix(vec3(0.115, 0.022, 0.007), vec3(0.200, 0.036, 0.009), r2.y * 2.4) : mix(vec3(0.330, 0.068, 0.013), vec3(0.610, 0.185, 0.032), smoothstep(0.42, 1.0, r2.y));
				vec3 ri = nau * mix(0.45, 1.0, smoothstep(0.0, 0.16, r1.z)); vec3 gv = g1; if (r2.x > 0.5) { ri = cam * mix(0.42, 1.0, smoothstep(0.0, 0.20, r2.z)); gv = g2 * 0.8; } if (r3.x > 0.5) { ri = r3.y < 0.55 ? vec3(0.022, 0.006, 0.003) : vec3(0.700, 0.255, 0.055); gv = r3.y < 0.55 ? -g3 * 0.6 : g3 * 0.6; }
				dRi = max(max(r1.x, r2.x), r3.x); ri *= 1.0 + 0.50 * c + 0.35 * b; ri *= 1.0 - 0.65 * smoothstep(0.42, 0.62, vs_don(vP * 41.0 + 3.0));
				float quanh = smoothstep(0.10, 0.65, doRi(vP)) * uRi; sat = mix(sat, sat * vec3(0.60, 0.40, 0.28), quanh * (0.55 + 0.35 * b)); dNham += 0.24 * quanh; // sắt quanh vảy cũng ố nâu
				diffuseColor.rgb = mix(sat, ri, dRi); dGr = gv * 0.40; dChay = vec3(1.0, 0.40, 0.09) * max(max(r1.w * mix(1.0, 0.30, r1.x), r2.w * mix(1.0, 0.30, r2.x)), 0.0) * 0.55;`)
			.replace('#include <roughnessmap_fragment>', 'float roughnessFactor = mix(clamp(roughness + dNham, 0.12, 0.9), 0.96, dRi);').replace('#include <metalnessmap_fragment>', 'float metalnessFactor = mix(metalness, 0.0, dRi);')
			.replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
				{ vec3 g = vs_donMuc(vP * 9.0, 0.0).yzw * 0.030 + vs_donMuc(vP * vec3(60.0, 22.0, 60.0), 1.0).yzw * 0.018; g += dRi * (vs_donMuc(vP * 34.0, 0.0).yzw * 0.30 - dGr); normal = normalize(normal - (normalize(vXoay[0]) * g.x + normalize(vXoay[1]) * g.y + normalize(vXoay[2]) * g.z)); }`)
			.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += dChay;').replace('#include <aomap_fragment>', AO);
		s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying mat3 vXoay;').replace('#include <project_vertex>', '#include <project_vertex>\nvXoay = mat3(modelViewMatrix);'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying mat3 vXoay;'); if (THAP) s.fragmentShader = '#define DA_THAP\n' + s.fragmentShader;
	};
	m.customProgramCacheKey = () => 'thep' + THAP; return m;
}
function dongGia() { // đồng thau già: mép bóng, khe thâm, chỗ kín ửng xanh rỉ đồng
	const m = new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 0.94, roughness: 0.30, envMapIntensity: 1.75 });
	m.onBeforeCompile = s => { Object.assign(s.uniforms, VAN); s.vertexShader = s.vertexShader.replace('#include <common>', MO_DAU_V).replace('#include <begin_vertex>', THAN_V);
		s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec4 vDa; varying vec3 vP; float dN; vec3 dVang; ${GLSL_DOC_KHOI}`)
			.replace('#include <map_fragment>', `float loi = (vDa.w - 0.502) * 2.0, ao1 = vDa.x * vDa.x, a = vs_may(vP * 3.1 + 6.0), b = vs_may(vP * 11.0); vec3 k = mix(vec3(0.62, 0.36, 0.115), vec3(0.88, 0.60, 0.245), clamp(0.55 + a + 0.5 * b, 0.0, 1.0)); float mon = smoothstep(0.10, 0.70, loi + 0.3 * b); k = mix(k, vec3(1.0, 0.80, 0.46), mon * 0.65);
				float khe = max(smoothstep(-0.12, -0.70, loi + 0.2 * b), smoothstep(0.13, 0.02, ao1) * 0.7); k = mix(k, vec3(0.150, 0.075, 0.025), khe * 0.80); float xanh = smoothstep(-0.22, -0.75, loi + 0.2 * b) * smoothstep(0.05, 0.30, a + 0.4 * b); k = mix(k, vec3(0.075, 0.230, 0.180), xanh * 0.55); dN = 0.30 * khe - 0.10 * mon + 0.12 * b; dVang = k / max(dot(k, vec3(0.30, 0.59, 0.11)), 0.02); diffuseColor.rgb = k;`)
			.replace('#include <roughnessmap_fragment>', 'float roughnessFactor = clamp(roughness + dN, 0.12, 0.9);').replace('#include <metalnessmap_fragment>', 'float metalnessFactor = metalness * (1.0 - 0.5 * khe);').replace('#include <aomap_fragment>', '{ vec3 w = vec3(0.30, 0.59, 0.11); reflectedLight.indirectSpecular = mix(reflectedLight.indirectSpecular, dVang * dot(reflectedLight.indirectSpecular, w) * 1.12, 0.72); }' + AO); };
	m.customProgramCacheKey = () => 'dong-gia'; return m;
}
function don(mau, o = {}) { // vật liệu trơn có bóng kẽ (men, da, vải)
	const m = new THREE.MeshStandardMaterial({ color: mau, roughness: 0.6, metalness: 0, ...o }); m.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <common>', MO_DAU_V).replace('#include <begin_vertex>', THAN_V); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec4 vDa; varying vec3 vP;').replace('#include <aomap_fragment>', AO); }; m.customProgramCacheKey = () => 'don-ao'; return m;
}

// Mắt kính: đục và có đốm sáng làm con ngươi; khỏi rồi thì kính trong, mắt cười hình ^
function kinhMat(U, ben) {
	const m = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.08, metalness: 0, envMapIntensity: 0.85 });
	m.onBeforeCompile = s => { Object.assign(s.uniforms, VAN, U, { uTime: CHUNG.uTime, uBen: { value: ben } });
		s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vM;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvM = position.xy / 0.1395;');
		s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec2 vM; uniform vec2 uNhin; uniform float uTrong, uMi, uNghieng, uNuocMat, uCuoi, uChop, uKo, uTime, uBen; vec3 dSang; ${GLSL_DOC_KHOI}`)
			.replace('#include <map_fragment>', `
				vec2 q = vM; float r = length(q), suong = 0.5 + 0.9 * vs_may(vec3(q * 0.75, uTime * 0.045)) + 0.35 * vs_may(vec3(q * 2.2 + 4.0, uTime * 0.07));
				vec3 nen = mix(mix(vec3(0.020, 0.016, 0.013), vec3(0.115, 0.090, 0.062), clamp(suong, 0.0, 1.0)), vec3(0.003, 0.026, 0.036), uTrong);
				float d = length(q - uNhin * 0.44), R = 0.215 * uKo; vec3 ngoi = vec3(1.0, 0.60, 0.22) * (smoothstep(R, R * 0.45, d) * 3.0 + exp(-d * d * 5.5) * mix(0.36, 0.16, uTrong)) + vec3(1.0, 0.86, 0.6) * smoothstep(R * 0.6, 0.0, d) * 2.0;
				vec2 k = q - vec2(0.0, -0.46); float gc = atan(abs(k.x), k.y), cung = gc < 0.86 ? abs(length(k) - 0.60) : length(vec2(abs(k.x), k.y) - 0.60 * vec2(sin(0.86), cos(0.86))); vec3 cuoi = vec3(1.0, 0.72, 0.30) * (smoothstep(0.105, 0.070, cung) * 1.9 + exp(-cung * 8.0) * 0.20);
				dSang = mix(ngoi, cuoi, uCuoi);
				float mucN = -1.0 + 1.75 * uNuocMat + 0.055 * sin(q.x * 6.0 + uTime * 2.2) + 0.03 * sin(q.x * 11.0 - uTime * 3.1), trongN = step(0.001, uNuocMat) * smoothstep(0.012, -0.012, q.y - mucN); nen = mix(nen, vec3(0.16, 0.30, 0.29), trongN * 0.75); dSang = mix(dSang, dSang * vec3(0.45, 0.75, 0.72) + vec3(0.02, 0.06, 0.06), trongN) + vec3(0.65, 0.95, 0.92) * smoothstep(0.035, 0.0, abs(q.y - mucN)) * step(0.001, uNuocMat) * 0.7;
				float mi = max(smoothstep(0.012, -0.012, (1.0 - 2.0 * uMi) - q.y + uNghieng * uBen * q.x), smoothstep(0.012, -0.012, 1.02 - uChop * 1.04 - abs(q.y))); nen = mix(nen, vec3(0.075, 0.050, 0.042) * (0.7 + 0.5 * suong), mi); dSang *= 1.0 - 0.96 * mi;
				float gb = atan(q.y, q.x); dSang += vec3(0.85, 0.92, 1.0) * smoothstep(0.045, 0.0, abs(r - 0.74)) * smoothstep(0.62, 0.40, abs(gb - 2.28)) * 0.55 + vec3(0.8, 0.9, 1.0) * smoothstep(0.075, 0.045, length(q - vec2(0.46, -0.44))) * 0.35; // vệt sáng trên kính
				diffuseColor.rgb = nen; dSang *= smoothstep(1.0, 0.93, r);`)
			.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += dSang;'); };
	m.customProgramCacheKey = () => 'kinh-mat'; return m;
}
// Miệng: một nét mực đen bẻ cong được
function taoMieng(U) {
	const g = new THREE.PlaneGeometry(2, 2, 32, 4), m = new THREE.MeshBasicMaterial({ color: 0x090607 });
	m.onBeforeCompile = s => { Object.assign(s.uniforms, U); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uCong, uRong, uMo, uSong, uLech;').replace('#include <begin_vertex>', `float t = position.x, bx = sqrt(max(0.0, 1.0 - pow(abs(t), 8.0))); float xx = t * 0.150 * uRong, yy = ${(Y0 + 0.073).toFixed(4)} + uCong * (t * t - 0.33) + uLech * t + uSong * 0.014 * sin(t * 8.6) + position.y * bx * (0.0125 + uMo * 0.030 * sqrt(max(0.0, 1.0 - t * t)));
		vec3 transformed = vec3(xx, yy, 0.96 * sqrt(0.4625 * 0.4625 - xx * xx) + 0.006);`); }; m.customProgramCacheKey = () => 'mieng'; return new THREE.Mesh(g, m);
}

// Áo choàng: mặt ngoài xanh cổ vịt viền sóng vàng, mặt trong đỏ, gấu tả tơi; bay lên rất nhẹ theo cơn mưa ngược
function vai2Mat(ngoai, trong, uGio, coVien) {
	const m = new THREE.MeshStandardMaterial({ roughness: 0.82, side: THREE.DoubleSide, envMapIntensity: 0.8 });
	m.onBeforeCompile = s => { Object.assign(s.uniforms, VAN, { uTime: CHUNG.uTime, uGio });
		s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 aV; varying vec2 vV2; varying vec3 vP; uniform float uTime, uGio;').replace('#include <begin_vertex>', `#include <begin_vertex>\nvV2 = aV; vP = position; { ${coVien ? 'float k = aV.y * aV.y, pha = aV.x' : 'float k = aV.y * aV.y * 0.22, pha = sign(position.x) * 0.2'}, t = uTime; float s1 = sin(t * 1.15 - aV.y * 4.2 + pha * 5.0), s2 = sin(t * 1.9 - aV.y * 7.0 + pha * 13.0); transformed += normalize(vec3(position.x, 0.0, position.z - 0.15)) * k * (0.050 * s1 + 0.026 * s2) * uGio; transformed.y += k * 0.030 * s2 * uGio; transformed.x += k * 0.035 * sin(t * 0.8 + pha * 3.0) * uGio; }`);
		s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec2 vV2; varying vec3 vP; ${GLSL_DOC_KHOI}`)
			.replace('#include <map_fragment>', `float soi = vs_don(vec3(vV2.x * 150.0, vV2.y * 60.0, 1.0)), det = vs_may(vP * 3.0); vec3 k = gl_FrontFacing ? ${ngoai} : ${trong}; k *= 0.82 + 0.5 * det + 0.16 * soi;
				${coVien ? `if (gl_FrontFacing) { float y1 = (0.905 - vV2.y) * 46.0 + 0.55 * sin(vV2.x * 118.0), y2 = (0.872 - vV2.y) * 46.0 + 0.55 * sin(vV2.x * 118.0 + 2.0); float v = smoothstep(0.42, 0.24, abs(y1)) + smoothstep(0.34, 0.18, abs(y2)); k = mix(k, vec3(0.62, 0.40, 0.13) * (0.8 + 0.35 * soi), clamp(v, 0.0, 1.0) * 0.85); }` : ''}
				k *= mix(1.0, 0.60, smoothstep(0.80, 1.0, vV2.y)); diffuseColor.rgb = k;`)
			.replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nnormal = normalize(normal + (vs_donMuc(vP * vec3(34.0, 30.0, 34.0), 0.0).yzw) * 0.09);')
			.replace('#include <aomap_fragment>', '{ float vien = pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), 3.0); reflectedLight.indirectDiffuse += diffuseColor.rgb * vien * 0.9; }'); };
	m.customProgramCacheKey = () => 'vai' + coVien + ngoai + trong; return m;
}
function luoi(R, H, f) { const vi = [], uv = [], cm = [], p = new V(); for (let j = 0; j <= H; j++) for (let i = 0; i <= R; i++) { f(i / R, j / H, p); vi.push(p.x, p.y, p.z); uv.push(i / R, j / H); if (i && j) { const k = j * (R + 1) + i; cm.push(k - R - 2, k - 1, k - R - 1, k - R - 1, k - 1, k); } } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(vi, 3)); g.setAttribute('aV', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(cm); g.computeVertexNormals(); return g; }
const ngoaiAo = 'vec3(0.022, 0.088, 0.108)', trongAo = 'vec3(0.270, 0.026, 0.024)';
function aoChoang(uGio) {
	const nn = taoNgauNhien(8), rach = Array.from({ length: 27 }, () => nn()), tua = u => { const x = u * 26, i = Math.min(25, Math.floor(x)), f = x - i; const nhon = Math.abs(f - 0.5) * 2; return 0.045 * rach[i] + 0.050 * nhon * rach[(i * 7 + 3) % 27] + (rach[i] > 0.86 ? 0.13 * (1 - nhon) : 0); };
	return new THREE.Mesh(luoi(96, 44, (u, t, p) => { const c = u * 2 - 1, a = c * (1.62 + 0.10 * t), vaiX = 0.40 + 0.22 * Math.pow(Math.abs(Math.sin(a)), 3) * Math.exp(-Math.pow((t - 0.10) / 0.16, 2)); const nep = Math.sin(c * 17 + 0.8) * 0.055 + Math.sin(c * 31 + 2.1) * 0.020 + Math.sin(c * 7.3) * 0.030, r = vaiX + 0.17 * em(Math.min(1, t * 3.2)) + 0.23 * t * t + nep * em(kep((t - 0.06) * 1.5, 0, 1));
		const y = 1.735 - 0.12 * Math.pow(Math.abs(c), 2.2) - t * (1.60 - 0.10 * Math.pow(Math.abs(c), 2) - tua(u)); p.set(Math.sin(a) * r * 1.13, y, -Math.cos(a) * r * 0.92 - 0.02 - 0.20 * t * t); }), vai2Mat(ngoaiAo, trongAo, uGio, true));
}
function coAo(ben, uGio) { // cổ áo dựng nhọn kiểu bá tước: hai cánh bẻ ra ngoài nên thấy lớp lót đỏ, lưng cánh xanh vắt xuống vai
	const D = new V(0.690, 2.330, 0.010), G = new V(0.372, 1.715, 0.335), n = new THREE.Group(), cong = (a, b, c, t) => new V().copy(a).multiplyScalar((1 - t) * (1 - t)).addScaledVector(b, 2 * t * (1 - t)).addScaledVector(c, t * t), mepTruoc = t => cong(G, new V(0.505, 1.960, 0.235), D, t);
	const trong = luoi(30, 18, (u, v, p) => { const e = mepTruoc(v), a = 1.05 + u * (Math.PI - 1.05), day = new V(Math.sin(a) * 0.405, 1.755 + 0.06 * u, Math.cos(a) * 0.395 - 0.01), dinh = cong(D, new V(0.470, 2.020, -0.30), new V(0, 2.030, -0.500), u), trongCo = day.lerp(dinh, v), k = em(Math.min(1, u * 1.9)); p.copy(e).lerp(trongCo, k); if (u > 0.53) p.copy(trongCo); p.z -= 0.05 * Math.sin(u * Math.PI) * (1 - v) * 0.6; p.x *= ben; });
	const ngoai = luoi(14, 18, (u, v, p) => { const e = mepTruoc(v), h = cong(new V(0.600, 1.650, 0.170), new V(0.700, 1.880, -0.060), D, v); p.copy(e).lerp(h, u); const c = 1 - v; p.z -= (0.030 * Math.sin(u * Math.PI) + 0.012 * u) * c; p.x += 0.014 * Math.sin(u * Math.PI) * c; p.x *= ben; });
	n.add(new THREE.Mesh(trong, vai2Mat(ben > 0 ? trongAo : ngoaiAo, ben > 0 ? ngoaiAo : trongAo, uGio, false)), new THREE.Mesh(ngoai, vai2Mat(ngoaiAo, ngoaiAo, uGio, false))); return n;
}

const NET = { // cong, rộng, mở, sóng, lệch của miệng; mày: cao trái, cao phải, xếch; mắt: ngó x, ngó y, mí, nghiêng mí, cỡ ngươi, nước mắt, cười
	trangTrong: { mieng: [0, 1, 0, 0, 0], may: [0, 0, 0], mat: [0, 0, 0, 0, 1, 0, 0] }, tuHao: { mieng: [0.030, 0.9, 0, 0, 0], may: [0.016, 0.016, 0], mat: [0, -0.18, 0.22, 0, 1, 0, 0] },
	nghiNgo: { mieng: [0.004, 0.8, 0, 0, 0.014], may: [-0.016, 0.028, 0], mat: [0.35, -0.05, 0.20, 0, 0.95, 0, 0] }, gian: { mieng: [-0.026, 0.8, 0, 0, 0], may: [-0.030, -0.030, -0.44], mat: [0, -0.2, 0.25, -0.34, 0.75, 0, 0] },
	buon: { mieng: [-0.026, 0.8, 0, 0, 0], may: [0.004, 0.004, 0.24], mat: [0, -0.34, 0.20, 0.30, 0.95, 0, 0] }, choDoi: { mieng: [-0.003, 1, 0, 0, 0], may: [0.002, 0.002, 0.13], mat: [-0.42, 0.42, 0.02, 0.10, 1, 0, 0] },
	ngoNgang: { mieng: [0, 0.23, 1, 0, 0], may: [0.034, 0.034, 0.06], mat: [0, 0, 0, 0, 1.55, 0, 0] }, khoc: { mieng: [-0.010, 0.85, 0, 1, 0], may: [0.010, 0.010, 0.28], mat: [0, -0.15, 0.18, 0.28, 1, 0.36, 0] }, vui: { mieng: [0.044, 1.0, 0, 0, 0], may: [0.022, 0.022, 0.05], mat: [0, 0, 0, 0, 1, 0, 1] }
};
export const NET_MAT = Object.keys(NET);

export function taoFerro(hinh, { thap = false } = {}) {
	const n = new THREE.Group(), nn = taoNgauNhien(3), U = { uRi: { value: 1 }, uNhin: { value: new THREE.Vector2() }, uTrong: { value: 0 }, uMi: { value: 0 }, uNghieng: { value: 0 }, uNuocMat: { value: 0 }, uCuoi: { value: 0 }, uChop: { value: 0 }, uKo: { value: 1 }, uCong: { value: 0 }, uRong: { value: 1 }, uMo: { value: 0 }, uSong: { value: 0 }, uLech: { value: 0 }, uGio: { value: 1 } };
	const M = { thep: thep(U, thap), dong: dongGia(), toi: don(0x14181e, { metalness: 0.55, roughness: 0.55 }), men: don(0x0b3340, { roughness: 0.16, envMapIntensity: 1.6 }), sao: don(0x8e1a18, { roughness: 0.25 }), ha: don(0xd9cdb2, { roughness: 0.85 }) };
	const khop = (cha, x, y, z) => { const g = new THREE.Group(), c = cha.userData.tam || new V(); g.position.set(x - c.x, y - c.y, z - c.z); g.userData.tam = new V(x, y, z); cha.add(g); return g; }; // khớp xoay quanh một điểm của tư thế nghỉ
	const gan = (cha, o, bong = true) => { const c = cha.userData.tam; if (c) o.position.sub(c); o.castShadow = bong; o.receiveShadow = true; cha.add(o); return o; };
	const manh = (cha, ten) => gan(cha, new THREE.Mesh(hinh['f_' + ten], M[ten.split('_')[1]]));
	const mk = (g, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); return o; };

	const J = { than: khop(n, 0, 0.95, 0) }; J.dau = khop(J.than, 0, 1.99, -0.02); J.mayT = khop(J.dau, -0.205, Y0 + 0.62, 0.42); J.mayP = khop(J.dau, 0.205, Y0 + 0.62, 0.42);
	for (const [k, b] of [['T', -1], ['P', 1]]) { J['vai' + k] = khop(J.than, b * 0.52, 1.50, 0); J['tay' + k] = khop(J.than, b * VAI.x, VAI.y, 0); J['khuyu' + k] = khop(J['tay' + k], b * KHUYU.x, KHUYU.y, 0); manh(J['vai' + k], `vai${k}_thep`); manh(J['tay' + k], `tren${k}_toi`); manh(J['khuyu' + k], `tren${k}_thep`); manh(J['khuyu' + k], `duoi${k}_thep`); manh(J['khuyu' + k], `duoi${k}_dong`); manh(J['may' + k], `may${k}_thep`); }
	manh(n, 'chan_thep'); manh(n, 'chan_toi'); for (const t of ['thep', 'dong', 'men', 'sao', 'toi']) manh(J.than, 'than_' + t); manh(J.dau, 'dau_thep'); manh(J.dau, 'dau_dong');
	// vương miện đội lệch, ngọc trên ba mũi, vỏ ốc bám bên trái
	J.mien = khop(J.dau, 0.060, Y0 + 0.905, -0.01); { const o = new THREE.Mesh(hinh.f_mien_dong, M.dong); o.position.y = -5; o.castShadow = o.receiveShadow = true; J.mien.add(o); J.mien.rotation.set(0.02, 0, -0.145);
		for (const [k, h, mau] of [[-1, 0.245, 0xb3241f], [0, 0.300, 0xf1ece2], [1, 0.255, 0x1f8f97]]) { const g = k * 2 * Math.PI / 7, r = 0.258 + 0.030 * Math.pow(h / 0.1, 1.25); const v = mk(new THREE.SphereGeometry(0.0285, 24, 16), new THREE.MeshStandardMaterial({ color: mau, roughness: 0.14, envMapIntensity: 1.6, emissive: mau, emissiveIntensity: 0.10 }), Math.sin(g) * r, h + 0.012, Math.cos(g) * r); v.castShadow = true; J.mien.add(v); }
		const N = 90, c = []; for (let i = 0; i <= N; i++) { const t = i / N * 2.6 * 2 * Math.PI, k = Math.exp(0.155 * (t - 16.3)); c.push(new V(Math.cos(t) * 0.030 * k, Math.sin(t) * 0.030 * k, 0.016 * (1 - k))); }
		const oc = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(c), 120, 1, 9), p = oc.attributes.position, cu = new THREE.CatmullRomCurve3(c), q = new V(); for (let i = 0; i <= 120; i++) { cu.getPointAt(i / 120, q); const k = 0.0125 * Math.pow(Math.hypot(q.x, q.y) / 0.030, 0.95) + 0.0012; for (let j = 0; j <= 9; j++) { const id = i * 10 + j; p.setXYZ(id, q.x + (p.getX(id) - q.x) * k, q.y + (p.getY(id) - q.y) * k, q.z + (p.getZ(id) - q.z) * k); } } oc.computeVertexNormals();
		const o2 = mk(oc, new THREE.MeshStandardMaterial({ color: 0xe9d6bd, roughness: 0.5 })), g = -0.62; o2.position.set(Math.sin(g) * 0.292, 0.040, Math.cos(g) * 0.292); o2.rotation.y = g; o2.scale.setScalar(1.25); J.mien.add(o2); }
	// kính, miệng
	const domG = new THREE.SphereGeometry(0.1395, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2).rotateX(Math.PI / 2).scale(1, 1, 0.30); for (const b of [-1, 1]) { const o = mk(domG, kinhMat(U, b)); o.position.set(b * MAT[0] + Math.sin(b * YAW) * (A0 - 0.002), Y0 + MAT[1], Math.cos(YAW) * (A0 - 0.002)); o.rotation.y = b * YAW; gan(J.dau, o, false); } gan(J.dau, taoMieng(U), false);
	// giọt nước trên khiên, dải huân chương
	{ const g = new THREE.SphereGeometry(1, 10, 8).scale(0.0062, 0.017, 0.006), m = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.25, 1.5, 1.75) }); for (const [x, y] of [[-0.024, 0.040], [0.024, 0.046], [0.0, 0.002], [-0.002, 0.075]]) gan(J.than, mk(g, m, x, 1.300 + y, 0.4925), false);
		const r = mk(new THREE.BoxGeometry(0.068, 0.125, 0.010, 1, 4, 1), new THREE.MeshStandardMaterial({ color: 0x7e1517, roughness: 0.75 }), -0.268, 1.500, 0.405); r.rotation.set(-0.16, -0.55, 0.05); gan(J.than, r); }
	// hà bám trên vai rỉ, rong trên vai kia
	{ const goc = new V(0, 1, 0), tam = new V(VAI.x, VAI.y, 0); for (const [a, e, s] of [[0.35, 1.02, 1.25], [0.95, 0.86, 1.05], [0.62, 0.66, 0.85], [1.35, 1.12, 0.75], [0.05, 0.75, 0.6], [-0.5, 1.15, 0.7], [1.55, 0.72, 0.6], [-0.9, 0.9, 0.5]]) { const h = new V(Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e)), o = new THREE.Mesh(hinh.f_ha_ha, M.ha), g = new THREE.Group(); o.position.y = 5; g.add(o); o.castShadow = true; g.position.copy(tam).add(new V(h.x * 0.270, h.y * 0.247, h.z * 0.266)); g.quaternion.setFromUnitVectors(goc, h); g.scale.setScalar(s); gan(J.vaiP, g); }
		const vi = [], cm = [], ma = [], tv = new V(-VAI.x, VAI.y, 0); [[-0.42, 0.40, 0.44, 0.024], [-0.16, 0.22, 0.27, 0.019], [0.14, 0.52, 0.52, 0.026], [0.30, 0.12, 0.20, 0.016], [-0.62, 0.10, 0.30, 0.017]].forEach(([az, el, L, w], k) => { const b0 = vi.length / 3, N = 22, s = k * 2.3; for (let i = 0; i <= N; i++) { const t = i / N, tr = 0.42, a = az + 0.16 * Math.sin(s + t * 5); let x, y, z; const e = el + (-0.62 - el) * Math.min(1, t / tr), r = 1.045; x = tv.x + Math.sin(a) * Math.cos(e) * 0.272 * r; y = tv.y + Math.sin(e) * 0.250 * r; z = Math.cos(a) * Math.cos(e) * 0.268 * r; if (t > tr) { const u = (t - tr) / (1 - tr); y -= u * L; x += 0.030 * Math.sin(s + u * 5) * u; z += 0.020 * Math.sin(u * 3); }
			const ww = w * Math.min(1, t * 9 + 0.35) * (1 - Math.pow(t, 5)) * (1 + 0.22 * Math.sin(t * 40 + s)); for (const q of [-1, 0, 1]) { vi.push(x + q * ww * Math.cos(a), y, z - q * ww * Math.sin(a) + (q ? 0.006 * Math.sin(t * 33 + q + s) : 0.004)); const c = (q ? 0.85 : 1.25) * (0.65 + 0.5 * t) * (0.9 + 0.2 * (k % 2)); ma.push(0.040 * c, 0.170 * c, 0.050 * c); } if (i) { const j = b0 + i * 3; for (const h of [0, 1]) cm.push(j - 3 + h, j - 2 + h, j + h, j + h, j - 2 + h, j + 1 + h); } } });
		const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(vi, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(ma, 3)); g.setIndex(cm); g.computeVertexNormals(); gan(J.vaiT, new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.3, side: THREE.DoubleSide }))); }
	gan(J.than, aoChoang(U.uGio)); for (const b of [-1, 1]) { const o = coAo(b, U.uGio); o.traverse(m => { m.castShadow = m.receiveShadow = true; }); gan(J.than, o); }

	// ---------- nét mặt, cử động ----------
	const S = { net: NET.choDoi, ten: 'choDoi', nay: JSON.parse(JSON.stringify(NET.choDoi)), nhin: null, chop: 3, gio: 0, ngua: 0, ngoanh: 0, cui: 0, cuiV: 0, noi: false, noiV: 0, nhac: null, uong: null }, tro = (a, b, k) => a + (b - a) * k;
	const datNet = (ten, ngay = false) => { S.ten = ten; S.net = NET[ten] || NET.trangTrong; if (ngay) S.nay = JSON.parse(JSON.stringify(S.net)); };
	// tay hai khớp: đưa điểm nắm tới "dich" (tọa độ của người), khuỷu chìa về phía "ra"; w = 0 buông thõng, 1 = đúng đích
	const NAM = CO_TAY.clone().add(new V().subVectors(CO_TAY, KHUYU).normalize().multiplyScalar(0.145)), l1 = VAI.distanceTo(KHUYU), l2 = KHUYU.distanceTo(NAM), I = new Q();
	const datTay = (k, dich, ra, w, nhich) => { const b = k === 'P' ? 1 : -1, s = new V(b * VAI.x, VAI.y, 0).add(nhich); J['tay' + k].position.copy(s).sub(J.than.userData.tam); const d = new V().subVectors(dich, s), L = kep(d.length(), 0.2, (l1 + l2) * 0.999); d.normalize(); const c = kep((l1 * l1 + L * L - l2 * l2) / (2 * l1 * L), -1, 1), o = ra.clone().addScaledVector(d, -ra.dot(d)).normalize(), E = s.clone().addScaledVector(d, l1 * c).addScaledVector(o, l1 * Math.sqrt(1 - c * c)), W = s.clone().addScaledVector(d, L);
		const u0 = new V(b * (KHUYU.x - VAI.x), KHUYU.y - VAI.y, 0).normalize(), f0 = new V(b * (NAM.x - KHUYU.x), NAM.y - KHUYU.y, NAM.z).normalize(), q1 = new Q().setFromUnitVectors(u0, new V().subVectors(E, s).normalize()), q2 = new Q().setFromUnitVectors(f0, new V().subVectors(W, E).normalize()); J['tay' + k].quaternion.slerpQuaternions(I, q1, w); J['khuyu' + k].quaternion.slerpQuaternions(I, q1.clone().invert().multiply(q2), w); };
	const lo = taoLo(); lo.visible = false; J.than.add(lo); const not = taoNot(); n.add(not); const dai = taoDaiMagie(); dai.visible = false; gan(J.khuyuP, dai);
	const kB = new V(), kM = new V(), kC = new V();
	function khung(dt, camera) {
		S.gio += dt; const t = S.gio, k = 1 - Math.exp(-7 * dt), a = S.nay, b = S.net; for (const m of ['mieng', 'may', 'mat']) for (let i = 0; i < a[m].length; i++) a[m][i] = tro(a[m][i], b[m][i], k);
		U.uCong.value = a.mieng[0]; U.uRong.value = a.mieng[1]; S.noiV = tro(S.noiV, S.noi && !S.uong ? 1 : 0, 1 - Math.exp(-14 * dt)); U.uMo.value = a.mieng[2] + S.noiV * (0.10 + 0.42 * Math.abs(Math.sin(t * 11.3)) * (0.6 + 0.4 * Math.sin(t * 4.1))); U.uSong.value = a.mieng[3]; U.uLech.value = a.mieng[4]; J.mayT.position.y = 0.65 + a.may[0]; J.mayP.position.y = 0.65 + a.may[1]; J.mayT.rotation.z = a.may[2]; J.mayP.rotation.z = -a.may[2];
		U.uMi.value = a.mat[2]; U.uNghieng.value = a.mat[3]; U.uKo.value = a.mat[4]; U.uNuocMat.value = a.mat[5]; U.uCuoi.value = a.mat[6]; S.chop -= dt; if (S.chop < -0.16) S.chop = 2.2 + 3.6 * nn(); U.uChop.value = S.chop < 0 ? Math.sin(kep(-S.chop / 0.16, 0, 1) * Math.PI) : 0;
		// thở, nhìn theo
		const tho = Math.sin(t * 1.3); S.cuiV = tro(S.cuiV, S.cui, 1 - Math.exp(-2.2 * dt)); J.than.rotation.set(0.010 * tho + 0.17 * S.cuiV, 0.012 * Math.sin(t * 0.43), 0.008 * Math.sin(t * 0.61)); J.than.position.y = 0.95 + 0.005 * tho; for (const [q, g] of [['T', -1], ['P', 1]]) { J['vai' + q].position.set(g * 0.52, 0.55 + 0.007 * tho, 0); J['vai' + q].rotation.z = -g * 0.02 * tho; }
		let yaw = 0.05 * Math.sin(t * 0.37), chuc = 0.025 * Math.sin(t * 0.53); let nx = a.mat[0], ny = a.mat[1];
		const muc = S.nhin === 'mat' ? camera && camera.getWorldPosition(kC) : S.nhin; if (muc) { J.than.updateWorldMatrix(true, false); kB.copy(muc); J.than.worldToLocal(kB).sub(J.dau.position).sub(kM.set(0, 0.45, 0)); yaw = kep(Math.atan2(kB.x, kB.z), -0.62, 0.62); chuc = kep(-Math.atan2(kB.y, Math.hypot(kB.x, kB.z)), -0.30, 0.22); nx = nx * 0.4 + kep((Math.atan2(kB.x, kB.z) - S.yaw) * 1.6, -0.6, 0.6); ny = ny * 0.5; }
		const kd = 1 - Math.exp(-3.2 * dt); S.yaw = tro(S.yaw || 0, yaw, kd); S.chuc = tro(S.chuc || 0, chuc, kd); J.dau.rotation.set(S.chuc - S.ngua + 0.05 * S.cuiV + 0.018 * S.noiV * Math.sin(t * 5.7), S.yaw * (1 - Math.min(1, Math.abs(S.ngoanh) * 2)) + S.ngoanh, -0.10 * S.yaw + 0.012 * Math.sin(t * 0.9)); U.uNhin.value.set(nx, ny); J.mien.rotation.z = -0.145 - 0.05 * S.ngua + 0.006 * Math.sin(t * 1.3 + 1);
		if (S.nhac) { S.nhac.t += dt; not.userData.khung(S.nhac.t, S.nhac.goc); if (S.nhac.t > 6) S.nhac = null; }
		if (S.uong) khungUong(dt); else { J.tayT.rotation.set(0.015 * tho, 0, -0.012 * tho); J.tayP.rotation.set(0.012 * Math.sin(t * 1.1), 0, 0.012 * tho); }
	}
	// Uống Thuốc Hồi Âm: lọ bay tới, ông đón bằng tay còn lành, nghiêng đầu kề miệng lọ, dốc lên uống, rồi buông tay.
	const P0 = new V(-0.10, 0.55, 3.1), P1 = new V(-0.45, 0.47, 0.72), MIENG = new V(0, Y0 + 0.073, 0.468).sub(J.dau.userData.tam), mg = new V(), hg = new V(), tamLo = new V(), nhich = new V(), dich = new V(), qLo = new Q(), DUNG = new V(0, 1, 0);
	function khungUong(dt) { const u = S.uong; u.t += dt; const t = u.t, w1 = em(kep((t - 0.15) / 0.85, 0, 1)), w2 = em(kep((t - 1.35) / 0.95, 0, 1)), w3 = em(kep((t - 3.75) / 1.0, 0, 1)), bay = em(kep(t / 1.15, 0, 1)), doc = em(kep((t - 2.15) / 0.55, 0, 1)) * (1 - em(kep((t - 3.45) / 0.5, 0, 1))), ke = w2 * (1 - w3);
		S.ngua = 0.20 * doc; S.ngoanh = -0.36 * ke; nhich.set(0.075, 0.090, 0.110).multiplyScalar(ke); J.vaiT.position.x += nhich.x * 0.7; J.vaiT.position.y += nhich.y * 0.8; J.vaiT.position.z = nhich.z * 0.7; J.vaiT.rotation.z += 0.34 * ke;
		mg.copy(MIENG).applyEuler(J.dau.rotation).add(J.dau.position); hg.set(-0.12, -0.10 + 0.52 * doc, 1).normalize().applyEuler(J.dau.rotation); tamLo.copy(mg).addScaledVector(hg, 0.140); // tâm lọ khi miệng lọ kề môi
		lo.position.lerpVectors(P1, tamLo, w2); lo.position.y += Math.sin(w2 * Math.PI) * 0.05; dich.copy(lo.position).add(kC.set(-0.030, -0.080, -0.020).lerp(kM.set(-0.045, -0.075, 0.045), w2)).add(J.than.userData.tam); datTay('T', dich, kB.set(-0.85, -0.55, -0.15), w1 * (1 - w3), nhich);
		qLo.setFromUnitVectors(DUNG, hg.negate()); lo.quaternion.identity().slerp(qLo, w2); if (bay < 1) { lo.position.lerpVectors(P0, P1, bay); lo.position.y += Math.sin(bay * Math.PI) * 0.25; lo.rotation.z = 0.25 * Math.sin(bay * 6.283); }
		if (w3 > 0) { lo.position.lerp(kB.set(-0.92, -0.42, 0.42), w3); lo.quaternion.slerp(qLo.identity(), w3); }
		lo.visible = t < 4.6; lo.scale.setScalar(0.001 + em(kep(t / 0.3, 0, 1)) * (1 - em(kep((t - 4.15) / 0.4, 0, 1)))); lo.userData.day.value = 0.92 - 0.92 * em(kep((t - 2.4) / 1.1, 0, 1)); lo.userData.nut.visible = t < 1.5; if (!u.mo && t >= 1.5) { u.mo = true; S.nhac = { t: 0, goc: lo.position.clone().add(J.than.userData.tam) }; }
		if (t > 2.2 && t < 3.6) U.uMo.value = Math.max(U.uMo.value, 0.5); if (!u.nuot && t >= 3.45) { u.nuot = true; u.xong(); } if (t > 4.9) thoiUong(); }
	function thoiUong() { S.uong = null; S.ngua = S.ngoanh = 0; lo.visible = false; J.vaiT.position.set(-0.52, 0.55, 0); J.tayT.position.set(-VAI.x, VAI.y - 0.95, 0); J.tayT.quaternion.identity(); J.khuyuT.quaternion.identity(); }

	const vay = taoVay(hinh, thap ? 110 : 260); n.add(vay);
	n.userData = { U, khop: J, khung, net: datNet, get ten() { return S.ten; }, nhin: m => { S.nhin = m; }, uong: () => new Promise(xong => { S.uong = { t: 0, xong }; }), dungUong() { thoiUong(); S.nhac = null; not.userData.an(); }, noi: b => { S.noi = !!b; }, cui: b => { S.cui = b ? 1 : 0; }, daiMagie: b => { dai.visible = !!b; }, vay, noiBo: S };
	return n;
}

// Dải magie Liko buộc lên cổ tay ông: hai vòng băng bạc sáng, một nút thắt, hai đuôi
function taoDaiMagie() {
	const n = new THREE.Group(), m = new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 0.75, roughness: 0.30, envMapIntensity: 2.4, emissive: 0x9fb4c8, emissiveIntensity: 0.22, side: THREE.DoubleSide }), d = new V().subVectors(CO_TAY, KHUYU).normalize(), g = new THREE.Group(); g.quaternion.setFromUnitVectors(new V(0, 1, 0), d.clone().negate()); g.position.copy(KHUYU).addScaledVector(d, 0.322);
	const vong = (y, r, x, z) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(r + 0.013, r - 0.007, 0.040, 48, 1, true), m); o.position.y = y; o.rotation.set(x, 0, z); o.castShadow = true; g.add(o); }; vong(0.006, 0.1300, 0.09, 0.05); vong(-0.014, 0.1270, -0.11, -0.05);
	const nut = new THREE.Mesh(new THREE.SphereGeometry(0.026, 14, 10).scale(1.2, 0.95, 0.8), m); nut.position.set(0.030, -0.004, 0.136); g.add(nut);
	for (const q of [-1, 1]) { const t = new THREE.Mesh(new THREE.TorusGeometry(0.040, 0.0045, 6, 26).scale(1.35, 0.72, 5.2), m); t.position.set(0.030 + q * 0.062, 0.012, 0.140); t.rotation.set(0.25, q * 0.45, q * 0.42); t.castShadow = true; g.add(t); } // hai tai nơ
	for (const [q, L] of [[-1, 0.115], [1, 0.140]]) { const o = new THREE.Mesh(luoi(2, 14, (u, v, p) => p.set((u - 0.5) * 0.034 + q * (0.012 + 0.060 * v), -v * L, 0.012 * Math.sin(v * 7 + q) + 0.026 * v)), m); o.position.set(0.030, -0.008, 0.144); o.castShadow = true; g.add(o); } // hai đuôi
	n.add(g); return n;
}
// Nốt nhạc vàng bay ra khi mở nút lọ: "Bài hát bay ra trước, thuốc theo sau."
function taoNot() {
	const ve = doi => { const c = document.createElement('canvas'); c.width = c.height = 96; const x = c.getContext('2d'); x.fillStyle = x.strokeStyle = '#fff'; x.lineWidth = 7; x.lineCap = 'round'; const dau = (a, b) => { x.save(); x.translate(a, b); x.rotate(-0.4); x.beginPath(); x.ellipse(0, 0, 13, 9.5, 0, 0, 7); x.fill(); x.restore(); };
		if (doi) { dau(24, 74); dau(66, 66); x.beginPath(); x.moveTo(35, 71); x.lineTo(35, 24); x.moveTo(77, 63); x.lineTo(77, 16); x.stroke(); x.lineWidth = 11; x.beginPath(); x.moveTo(36, 26); x.lineTo(76, 18); x.stroke(); } else { dau(36, 74); x.beginPath(); x.moveTo(47, 71); x.lineTo(47, 18); x.stroke(); x.beginPath(); x.moveTo(47, 20); x.quadraticCurveTo(52, 36, 68, 42); x.quadraticCurveTo(74, 50, 66, 60); x.stroke(); } return new THREE.CanvasTexture(c); };
	const n = new THREE.Group(), anh = [ve(false), ve(true)], ds = Array.from({ length: 9 }, (_, i) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: anh[i % 3 === 1 ? 1 : 0], color: new THREE.Color(2.6, 1.32, 0.20), transparent: true, depthWrite: false })); s.visible = false; n.add(s); return s; });
	n.userData = { an() { ds.forEach(s => { s.visible = false; }); }, khung: (t, goc) => ds.forEach((s, i) => { const u = (t - i * 0.33) / 2.9; s.visible = u > 0 && u < 1; if (!s.visible) return; const a = i * 2.1 + u * 3.2, r = 0.05 + 0.52 * u; s.position.set(goc.x - 0.12 + Math.cos(a) * r, goc.y + 0.12 + 1.75 * u - 0.35 * u * u, goc.z + 0.15 + Math.sin(a) * r * 0.55); s.scale.setScalar(0.20 + 0.08 * Math.sin(u * 3.14)); s.material.opacity = Math.min(1, u * 9) * (1 - em(kep((u - 0.55) / 0.45, 0, 1))); s.material.rotation = 0.28 * Math.sin(t * 2.6 + i * 1.7); }) };
	return n;
}

function taoLo() { // lọ Thuốc Hồi Âm: bình cầu cổ hẹp, nước vàng mật có bụi sáng
	const n = new THREE.Group(), day = { value: 1 }, kinh = new THREE.MeshStandardMaterial({ color: 0xbfe6ee, roughness: 0.06, metalness: 0, transparent: true, opacity: 0.26, envMapIntensity: 2.4, depthWrite: false }), v2 = (x, y) => new THREE.Vector2(x, y);
	const than = new THREE.Mesh(new THREE.LatheGeometry([v2(0, -0.108), v2(0.045, -0.104), v2(0.082, -0.072), v2(0.094, -0.030), v2(0.084, 0.012), v2(0.050, 0.044), v2(0.030, 0.060), v2(0.027, 0.112), v2(0.036, 0.120), v2(0.036, 0.130), v2(0.026, 0.132)], 40), kinh); than.renderOrder = 4;
	const nuoc = new THREE.Mesh(new THREE.SphereGeometry(0.083, 32, 24), new THREE.ShaderMaterial({ uniforms: { uDay: day, uTime: CHUNG.uTime }, vertexShader: 'varying vec3 vN2, vV, vW; varying float vY; void main(){ vN2 = normalize(mat3(modelMatrix) * normal); vec4 w = modelMatrix * vec4(position, 1.0); vV = normalize(cameraPosition - w.xyz); vW = position; vY = (w.y - (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).y) / (0.083 * length(modelMatrix[1].xyz)); gl_Position = projectionMatrix * viewMatrix * w; }',
		fragmentShader: 'varying vec3 vN2, vV, vW; varying float vY; uniform float uDay, uTime; void main(){ if (vY > uDay * 2.0 - 1.04) discard; float f = pow(1.0 - max(dot(normalize(vN2), vV), 0.0), 1.6), s = step(0.965, fract(sin(dot(floor(vW * 90.0 + vec3(0.0, -uTime * 9.0, 0.0)), vec3(12.99, 78.23, 37.7))) * 43758.5)); float mep = smoothstep(uDay * 2.0 - 1.16, uDay * 2.0 - 1.05, vY); gl_FragColor = vec4(mix(vec3(0.60, 0.185, 0.016), vec3(0.20, 0.040, 0.004), f) * (0.80 + 0.35 * vY) + vec3(0.55, 0.34, 0.10) * mep + vec3(1.7, 1.3, 0.7) * s, 1.0); }' })); nuoc.position.y = -0.024;
	const nut = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.022, 0.050, 16), new THREE.MeshStandardMaterial({ color: 0x9a6a3c, roughness: 0.85 })); nut.position.y = 0.142; const vong = new THREE.Mesh(new THREE.TorusGeometry(0.032, 0.0065, 8, 28).rotateX(Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xd09a48, metalness: 1, roughness: 0.3 })); vong.position.y = 0.062;
	n.add(nuoc, than, nut, vong); n.userData = { day, nut }; return n;
}

// Vảy rỉ bong ra: mưa đang đứng thì vảy treo lơ lửng, mưa đổi chiều thì rơi theo.
function taoVay(hinh, so) {
	const nn = taoNgauNhien(66), hd = []; for (let i = 0; i < 7; i++) { const a = i / 7 * 6.283, r = nn.khoang(0.65, 1.1); hd.push([Math.cos(a) * r, Math.sin(a) * r]); } const vi = [0, 0.10, 0], cm = []; hd.forEach(([x, z]) => vi.push(x, -0.02, z)); vi.push(0, -0.14, 0); for (let i = 0; i < 7; i++) { const a = 1 + i, b = 1 + (i + 1) % 7; cm.push(0, b, a, 8, a, b); }
	const g0 = new THREE.BufferGeometry(); g0.setAttribute('position', new THREE.Float32BufferAttribute(vi, 3)); g0.setIndex(cm); const g = g0.toNonIndexed(); g.computeVertexNormals();
	const m = new THREE.InstancedMesh(g, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.92, side: THREE.DoubleSide }), so), ds = [], nguon = ['f_dau_thep', 'f_dau_thep', 'f_than_thep', 'f_than_thep', 'f_vaiP_thep', 'f_vaiP_thep', 'f_duoiP_thep', 'f_chan_thep'], mau = [[0.10, 0.024, 0.010], [0.26, 0.062, 0.015], [0.48, 0.13, 0.026], [0.68, 0.27, 0.062]], c = new THREE.Color();
	for (let i = 0; i < so; i++) { const h = hinh[nguon[i % nguon.length]], p = h.attributes.position, q = h.attributes.normal; let k = 0; for (let t = 0; t < 60; t++) { k = Math.floor(nn() * p.count); if (p.getX(k) > 0.10 && p.getZ(k) > -0.15) break; } const nx = new V(q.getX(k), q.getY(k), q.getZ(k)).normalize(); ds.push({ g: new V(p.getX(k), p.getY(k), p.getZ(k)), n: nx, luc: nn(), co: nn.khoang(0.014, 0.040), truc: new V(nn() - 0.5, nn() - 0.5, nn() - 0.5).normalize(), quay: nn.khoang(-2.2, 2.2), p: new V(), v: new V(), a: 0, song: false, nat: false }); c.setRGB(...mau[Math.floor(nn() * 3.99)]); m.setColorAt(i, c); }
	m.frustumCulled = false; m.castShadow = false; m.visible = false; const M4 = new THREE.Matrix4(), q = new Q(), s = new V();
	m.userData = { xoa() { ds.forEach(d => { d.song = false; d.nat = false; }); m.visible = false; },
		khung(dt, ri, mua) { // ri 1 → 0; mua: vận tốc mưa (m/s)
			if (ri > 0.998 && !m.visible) return; let con = 0; const roi = kep(-mua / 6, 0, 1);
			for (let i = 0; i < so; i++) { const d = ds[i]; if (!d.song && !d.nat && ri < d.luc && ri < 0.995) { d.song = true; d.p.copy(d.g); d.v.copy(d.n).multiplyScalar(0.45 + 0.5 * d.co * 20).add(new V(0, 0.18, 0.10)); d.a = 0; } if (d.song) { d.v.multiplyScalar(Math.exp(-1.7 * dt * (1 - roi))); d.v.y += (-5.2 * roi + 0.030 * (1 - roi)) * dt; d.p.addScaledVector(d.v, dt); d.a += d.quay * dt * (0.35 + roi); if (d.p.y < 0.02) { d.p.y = 0.02; d.v.set(d.v.x * 0.3, 0, d.v.z * 0.3); d.co *= Math.exp(-0.9 * dt); if (d.co < 0.003) { d.song = false; d.nat = true; } } con++; }
				q.setFromAxisAngle(d.truc, d.a + i); s.setScalar(d.song ? d.co : 0); m.setMatrixAt(i, M4.compose(d.p, q, s)); }
			m.visible = con > 0; m.instanceMatrix.needsUpdate = true; } };
	return m;
}
