// Vịnh Mưa Ngược ở phía xa: cột đá vôi có cây, hai đảo bay, cột nước chảy ngược, ngọn hải đăng quét đèn. Hình khối nặn sẵn trong js/da-nan.js.
import * as THREE from 'three';
import { CHUNG } from './chung.js';
import { VAN, GLSL_DOC_KHOI } from './van-san.js';

const RAD = Math.PI / 180;
export const choXa = (goc, xa, y = 0) => new THREE.Vector3(Math.sin(goc * RAD) * xa, y, -Math.cos(goc * RAD) * xa); // góc tính từ hướng nhìn thẳng qua cổng

function vatLieuXa() {
	const m = new THREE.MeshStandardMaterial({ roughness: 0.95, metalness: 0 }); m.envMapIntensity = 1.1;
	m.onBeforeCompile = s => {
		Object.assign(s.uniforms, CHUNG, VAN);
		s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aDa; varying vec4 vDa; varying vec3 vL, vDN;').replace('#include <project_vertex>', '#include <project_vertex>\nvL = transformed; vDN = normalize(mat3(modelMatrix) * objectNormal); vDa = aDa;');
		s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec4 vDa; varying vec3 vL, vDN; uniform vec3 uSunDir; ${GLSL_DOC_KHOI}`)
			.replace('#include <map_fragment>', `
				float ao = vDa.x * vDa.x, cay = smoothstep(0.35, 0.65, vDa.y), loi = (vDa.w - 0.502) * 2.0, a = vs_may(vL * 0.035), doc = vs_may(vec3(vL.x * 0.16, vL.y * 0.012, vL.z * 0.16)), b = vs_don(vL * 0.42);
				vec3 da = mix(vec3(0.17, 0.18, 0.25), vec3(0.50, 0.46, 0.50), clamp(0.5 + a + 0.9 * doc + 0.45 * loi, 0.0, 1.0)); da *= 1.0 - 0.45 * smoothstep(0.02, 0.3, doc) * (1.0 - abs(vDN.y)); da = mix(da, vec3(0.06, 0.08, 0.09), smoothstep(6.0, 1.0, vL.y) * 0.75);
				vec3 la = mix(vec3(0.020, 0.075, 0.070), vec3(0.120, 0.270, 0.150), clamp(0.45 + 0.55 * loi + 0.7 * b + 0.6 * a, 0.0, 1.0));
				diffuseColor.rgb *= mix(da, la, cay);`)
			.replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n{ vec3 g = vs_donMuc(vL * mix(vec3(0.55, 0.12, 0.55), vec3(0.75), cay), 1.0).yzw * mix(0.16, 0.34, cay); normal = normalize(normal - mat3(viewMatrix) * g); }')
			.replace('#include <aomap_fragment>', `reflectedLight.indirectDiffuse *= ao; reflectedLight.indirectSpecular *= ao; reflectedLight.directDiffuse *= mix(1.0, ao, 0.5);
				{ vec3 v = normalize(vL - (inverse(viewMatrix) * vec4(0.0, 0.0, 0.0, 1.0)).xyz); float vien = pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), 2.6); reflectedLight.directDiffuse += vec3(0.62, 0.36, 0.26) * vien * mix(0.35, 0.8, cay) * smoothstep(-0.4, 0.6, dot(vDN, uSunDir)); }`);
	};
	m.customProgramCacheKey = () => 'vinh-xa'; return m;
}

// Cột nước chảy ngược: dải sáng mềm, vân trôi theo quãng đường mưa đã đi nên mưa đứng thì cột nước cũng đứng.
function cotNuoc(U, r0, r1, cao, dam) {
	const g = new THREE.PlaneGeometry(1, 1, 1, 24), m = new THREE.ShaderMaterial({ uniforms: { uDi: U.uDi, ...VAN }, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
		vertexShader: `varying vec2 vUv; void main(){ vUv = uv; vec3 t = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz, n = normalize(vec3(cameraPosition.x - t.x, 0.0, cameraPosition.z - t.z)), p = vec3(n.z, 0.0, -n.x); float w = mix(${r0.toFixed(2)}, ${r1.toFixed(2)}, pow(uv.y, 1.6)) + ${(r0 * 1.3).toFixed(2)} * exp(-uv.y * 26.0); gl_Position = projectionMatrix * viewMatrix * vec4(t + p * position.x * 2.0 * w + vec3(0.0, uv.y * ${cao.toFixed(1)}, 0.0), 1.0); }`,
		fragmentShader: `precision highp float; varying vec2 vUv; uniform float uDi; ${GLSL_DOC_KHOI} void main(){ float x = vUv.x * 2.0 - 1.0, y = vUv.y * ${cao.toFixed(1)}; float s = 0.5 + 0.9 * vs_may(vec3(x * 1.9, (y - uDi * 1.6) * 0.035, 1.0)) + 0.7 * vs_may(vec3(x * 5.0, (y - uDi * 2.6) * 0.06, 4.0)); float a = smoothstep(1.0, 0.35, abs(x)) * clamp(s, 0.0, 1.3) * smoothstep(1.0, 0.55, vUv.y) * ${dam.toFixed(2)}; gl_FragColor = vec4(vec3(0.42, 0.88, 1.05) * a, 1.0); }` });
	const o = new THREE.Mesh(g, m); o.frustumCulled = false; o.renderOrder = 3; return o;
}

function haiDang(vl) {
	const n = new THREE.Group(), th = (d, m, k = 28) => { const o = new THREE.Mesh(new THREE.LatheGeometry(d.map(p => new THREE.Vector2(...p)), k), m); n.add(o); return o; };
	const trang = new THREE.MeshStandardMaterial({ color: 0xcfc6c4, roughness: 0.8 }), doTuoi = new THREE.MeshStandardMaterial({ color: 0x9a2f2c, roughness: 0.75 }), dong = new THREE.MeshStandardMaterial({ color: 0xb98238, metalness: 1, roughness: 0.4 });
	th([[4.9, 0], [4.4, 5], [4.05, 9]], trang); th([[4.05, 9], [3.7, 15]], doTuoi); th([[3.7, 15], [3.35, 21]], trang); th([[3.35, 21], [3.1, 26]], doTuoi); th([[3.1, 26], [4.6, 26.6], [4.6, 27.3], [2.3, 27.3]], dong); th([[2.7, 31.3], [3.0, 31.6], [2.0, 33.4], [0.35, 35.2], [0.3, 37], [0, 37.2]], dong);
	for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; const o = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 4, 6), dong); o.position.set(Math.cos(a) * 2.35, 29.3, Math.sin(a) * 2.35); n.add(o); }
	const den = new THREE.Mesh(new THREE.SphereGeometry(1.5, 16, 12), new THREE.MeshBasicMaterial({ color: new THREE.Color(9, 5.6, 2.6), fog: false })); den.position.y = 29.3; n.add(den);
	// hai luồng đèn quét
	const L = 420, g = new THREE.CylinderGeometry(34, 1.4, L, 32, 1, true).translate(0, L / 2, 0).rotateZ(-Math.PI / 2), m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: {},
		vertexShader: 'varying float vX; varying vec3 vN2, vV; void main(){ vX = position.x; vec4 w = modelMatrix * vec4(position, 1.0); vN2 = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }',
		fragmentShader: `varying float vX; varying vec3 vN2, vV; void main(){ float a = pow(abs(dot(normalize(vN2), normalize(vV))), 2.2) * exp(-vX * 0.011) * smoothstep(${L.toFixed(1)}, ${(L * 0.6).toFixed(1)}, vX) * 0.42; gl_FragColor = vec4(vec3(1.0, 0.68, 0.36) * a, 1.0); }` });
	const quet = new THREE.Group(); quet.position.y = 29.3; for (const b of [0, 1]) { const o = new THREE.Mesh(g, m); o.rotation.y = b * Math.PI; o.renderOrder = 3; quet.add(o); } n.add(quet); n.userData.quet = quet; return n;
}

export function taoVinhXa(hinh, U) {
	const n = new THREE.Group(), vl = vatLieuXa(); n.name = 'vịnh xa';
	const dat = (ten, goc, xa, s = 1, q = 0, y = 0) => { const o = new THREE.Mesh(hinh[ten], vl); o.position.copy(choXa(goc, xa, y)); o.scale.setScalar(s); o.rotation.y = q; n.add(o); return o; };
	dat('cot1', -24, 600, 1.0, 0.4); dat('cot4', -31.5, 520, 0.9, 1.9); dat('cot3', -38, 820, 1.05, 2.6); dat('cot2', -17.2, 1050, 1.05, 4.0);
	dat('cot2', 20.5, 640, 1.0, 1.2); dat('cot3', 27, 760, 0.95, 5.0); dat('cot4', 24, 520, 0.62, 3.6); dat('cot1', 39, 900, 1.1, 2.2); dat('cot4', 14.5, 1300, 1.2, 0.8);
	const d1 = dat('dao1', -30, 360, 1.0, 0.7, 104), d2 = dat('dao2', -21.5, 430, 1.0, 2.4, 152), d3 = dat('dao2', 31.5, 480, 1.3, 0.3, 158);
	const c1 = cotNuoc(U, 3.2, 5.5, 74, 0.55); c1.position.copy(choXa(-30, 360, 0)); const c2 = cotNuoc(U, 3.0, 11, 260, 0.36); c2.position.copy(choXa(-29.6, 362, 112)); const c3 = cotNuoc(U, 2.4, 9, 260, 0.30); c3.position.copy(choXa(31.5, 480, 164)); n.add(c1, c2, c3);
	const hd = haiDang(); hd.position.copy(choXa(34.5, 410, 9)); n.add(hd); { const o = dat('dao2', 34.5, 410, 1.15, 0.9, 7.5); o.scale.y = 0.8; }
	const goc = [d1, d2, d3].map(o => o.position.y);
	n.userData.khung = (t, S) => { [d1, d2, d3].forEach((o, i) => { o.position.y = goc[i] + 2.2 * Math.sin(t * (0.16 + 0.04 * i) + i * 2); }); hd.userData.quet.rotation.y = -t * 0.35; };
	return n;
}
