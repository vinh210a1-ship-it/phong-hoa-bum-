// Mở gói hình khối đã nặn sẵn (js/da-nan.js, js/ferro-nan.js) cho three.js, và chất liệu đá của cổng.
import * as THREE from 'three';
import { taoNgauNhien, CHUNG } from './chung.js';
import { VAN, GLSL_DOC_KHOI } from './van-san.js';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';

// goi: globalThis.CT_DA hoặc CT_FERRO, do hai thẻ script thường js/da-nan.js, js/ferro-nan.js đặt sẵn
export async function moGoi({ META, B64 }) {
	const chu = atob(B64), nen = new Uint8Array(chu.length); for (let i = 0; i < chu.length; i++) nen[i] = chu.charCodeAt(i);
	const tho = new Uint8Array(await new Response(new Blob([nen]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()), ra = {}; let moc = performance.now();
	for (const [ten, m] of Object.entries(META)) {
		if (performance.now() - moc > 14) { await new Promise(r => setTimeout(r)); moc = performance.now(); } // nhả máy ra giữa chừng để trang đang mở không bị khựng
		const n = m.dinh; let o = m.o; const vt = new Uint16Array(n * 4), h = new Int8Array(n * 4), mau = new Uint8Array(n * 4);
		for (let k = 0; k < 3; k++) { let v = 0; for (let i = 0; i < n; i++) { const z = tho[o + i] | (tho[o + n + 2 * i] << 8) | (tho[o + n + 2 * i + 1] << 16); v += z & 1 ? -((z + 1) >> 1) : z >> 1; vt[i * 4 + k] = v; } o += n * 3; }
		for (let k = 0; k < 4; k++) { let v = 0; for (let i = 0; i < n; i++) { v = (v + tho[o + i]) << 24 >> 24; if (k < 3) h[i * 4 + k] = v; else mau[i * 4 + 3] = v + 128; } o += n; }
		for (let k = 0; k < 3; k++) { let v = 0; for (let i = 0; i < n; i++) { v = (v + tho[o + i]) & 255; mau[i * 4 + k] = v; } o += n; }
		const cm = new Uint32Array(m.tam * 3); let v = 0; for (let i = 0; i < cm.length; i++) { let z = 0, d = 0, b; do { b = tho[o++]; z |= (b & 127) << d; d += 7; } while (b & 128); v += z & 1 ? -((z + 1) >> 1) : z >> 1; cm[i] = v; }
		// vị trí nằm trong 0..1, phép phóng và dời đưa về mét: gộp thẳng vào số thực để bóng đổ và vật liệu dùng tọa độ thật
		const p = new Float32Array(n * 3), s = [0, 1, 2].map(k => (m.b1[k] - m.b0[k]) / 65535); for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) p[i * 3 + k] = m.b0[k] + vt[i * 4 + k] * s[k];
		const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.BufferAttribute(h, 4, true)); g.setAttribute('aDa', new THREE.BufferAttribute(mau, 4, true)); g.setIndex(new THREE.BufferAttribute(cm, 1));
		g.computeBoundingSphere(); g.computeBoundingBox(); ra[ten] = g;
	}
	return ra;
}

// Tấm bề mặt đá đẽo, lặp liền mép, card vẽ một lần lúc mở cảnh: lõm đục có gờ, lỗ rỗ, rạn chân chim, hạt cát.
// Đỏ, lục = độ dốc theo hai chiều; lam = độ cao (chỗ trũng thì tối); alpha = đốm đậm nhạt của hạt khoáng.
export const TAM_DA = 1.55; // mét mỗi cạnh tấm
export function veTamDa(renderer, N) {
	const fs = /* glsl */`precision highp float; precision highp int; varying vec2 vUv;
	uvec2 tr(uvec2 v){ v = v * 1664525u + 1013904223u; v.x += v.y * 1664525u; v.y += v.x * 1664525u; v ^= v >> 16u; v.x += v.y * 1664525u; v.y += v.x * 1664525u; return v ^ (v >> 16u); }
	vec2 h2(ivec2 c, int n, int hat){ c = ((c % n) + n) % n; return vec2(tr(uvec2(c) + uvec2(hat * 97, hat * 31)) >> 8u) / 16777216.0; }
	float gn(vec2 p, int n, int hat){ p *= float(n); vec2 i = floor(p), f = p - i, u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0); ivec2 o = ivec2(i);
		#define G(a, b) dot(h2(o + ivec2(a, b), n, hat) * 2.0 - 1.0, f - vec2(a, b))
		return mix(mix(G(0, 0), G(1, 0), u.x), mix(G(0, 1), G(1, 1), u.x), u.y); }
	float fb(vec2 p, int n, int hat){ return gn(p, n, hat) + 0.5 * gn(p, n * 2, hat + 1) + 0.25 * gn(p, n * 4, hat + 2) + 0.125 * gn(p, n * 8, hat + 3); }
	vec3 oo(vec2 p, int n, int hat){ p *= float(n); vec2 i = floor(p), f = p - i; vec3 m = vec3(9.0, 9.0, 0.0); for (int b = -1; b <= 1; b++) for (int a = -1; a <= 1; a++) { vec2 g = vec2(a, b), q = h2(ivec2(i + g), n, hat), k = g + q - f; float d = dot(k, k); if (d < m.x) m = vec3(d, m.x, fract(q.x * 13.7 + q.y * 5.3)); else m.y = min(m.y, d); } return vec3(sqrt(m.xy), m.z); }
	float cao(vec2 p, out float khe){
		vec2 w = p + 0.020 * vec2(fb(p, 6, 3), fb(p + 0.37, 6, 5)); float h = 0.0;
		vec3 a = oo(w, 7, 11); h += 0.0125 * (a.x * a.x * 0.9 + 0.5 * a.z - 0.35) ;                 // mảng đục to, mỗi mảng nông sâu một khác
		vec3 b = oo(w + 0.21, 19, 12); h += 0.0042 * (b.x * b.x + 0.6 * b.z);                         // lõm đục nhỏ
		h += 0.0090 * fb(p, 5, 21) + 0.0034 * fb(p, 34, 25);
		vec3 c = oo(p + 0.013 * fb(p, 12, 31), 46, 33); float lo = step(0.62, c.z) * smoothstep(0.16 + 0.26 * c.z, 0.05, c.x); h -= 0.0062 * lo; // lỗ rỗ
		float r = abs(gn(w, 4, 41) + 0.45 * gn(w, 9, 42) + 0.20 * gn(w, 23, 43)), nut = smoothstep(0.022, 0.0, r) * smoothstep(-0.05, 0.25, gn(p, 3, 44)); h -= 0.0085 * nut; // rạn chân chim
		h += 0.0011 * gn(p, 150, 51) + 0.0007 * gn(p, 310, 52); khe = max(lo, nut); return h; }
	void main(){ float e = 0.75 / ${N.toFixed(1)}, k, z; float c = cao(vUv, k); vec2 g = vec2(cao(vUv + vec2(e, 0.0), z) - cao(vUv - vec2(e, 0.0), z), cao(vUv + vec2(0.0, e), z) - cao(vUv - vec2(0.0, e), z)) / (2.0 * e * ${TAM_DA.toFixed(2)});
		float dom = 0.5 + 0.34 * gn(vUv, 210, 61) + 0.30 * gn(vUv, 96, 62) + 0.30 * fb(vUv, 14, 63);
		gl_FragColor = vec4(clamp(g / 2.4 + 0.5, 0.0, 1.0), clamp(0.55 + c * 26.0 - 0.35 * k, 0.0, 1.0), clamp(dom, 0.0, 1.0)); }`;
	const quad = new FullScreenQuad(new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, toneMapped: false, vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }', fragmentShader: fs }));
	const rt = new THREE.WebGLRenderTarget(N, N, { depthBuffer: false, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, magFilter: THREE.LinearFilter, minFilter: THREE.LinearMipmapLinearFilter, generateMipmaps: true, anisotropy: Math.min(8, renderer.capabilities.getMaxAnisotropy()) }), cu = renderer.getRenderTarget();
	renderer.setRenderTarget(rt); quad.render(renderer); renderer.setRenderTarget(cu); quad.material.dispose(); quad.dispose(); return rt.texture;
}

// Vạch Ferro khắc đếm ngày chờ Liko, cào bằng đinh trên khối đá trụ phải.
function vachDemNgay() {
	const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const x = c.getContext('2d'), nn = taoNgauNhien(1912); x.fillStyle = '#000'; x.fillRect(0, 0, 1024, 512); x.lineCap = 'round';
	const vach = (x0, y0, x1, y1, w) => { x.strokeStyle = `rgba(255,255,255,${nn.khoang(0.75, 1)})`; x.lineWidth = w; x.beginPath(); x.moveTo(x0, y0); x.quadraticCurveTo((x0 + x1) / 2 + nn.khoang(-7, 7), (y0 + y1) / 2 + nn.khoang(-5, 5), x1, y1); x.stroke(); };
	for (let h = 0; h < 3; h++) { let q = 60 + nn.khoang(0, 20); const so = h < 2 ? 5 : 3; for (let k = 0; k < so; k++) { const y = 62 + h * 146, n = h === 2 && k === so - 1 ? 3 : 4; for (let i = 0; i < n; i++) vach(q + i * 31 + nn.khoang(-4, 4), y + nn.khoang(-8, 8), q + i * 31 + nn.khoang(-9, 9), y + 98 + nn.khoang(-10, 10), nn.khoang(8, 12)); if (n === 4) vach(q - 20, y + 84 + nn.khoang(-10, 10), q + 118, y + 16 + nn.khoang(-10, 10), nn.khoang(8, 11)); q += 180 + nn.khoang(-8, 12); } }
	const t = new THREE.CanvasTexture(c); t.anisotropy = 8; return t;
}

// Chất liệu đá cổng: hình khối đã có vết đục và nứt thật, nên shader chỉ thêm màu, hạt mịn, rêu, vệt nước chảy, vũng nước và ánh giọt.
export function taoVatLieuDaNan(renderer, { thap = false } = {}) {
	const m = new THREE.MeshStandardMaterial({ roughness: 0.88, metalness: 0 }); m.envMapIntensity = 1.0;
	m.userData.U = { tKhac: { value: vachDemNgay() }, tDa: { value: veTamDa(renderer, thap ? 512 : 1024) }, uGiot: { value: 1 } };
	m.onBeforeCompile = s => {
		Object.assign(s.uniforms, CHUNG, VAN, m.userData.U);
		s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aDa; varying vec4 vDa; varying vec3 vDW, vDN;')
			.replace('#include <project_vertex>', '#include <project_vertex>\nvDW = (modelMatrix * vec4(transformed, 1.0)).xyz; vDN = normalize(mat3(modelMatrix) * objectNormal); vDa = aDa;');
		s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\n${thap ? '#define DA_THAP' : ''}\nvarying vec4 vDa; varying vec3 vDW, vDN; uniform sampler2D tKhac, tDa; uniform float uTime, uNuoc, uPhanChieu, uGiot; float dUot, dVung, dAo, dKhac; vec2 dDoc; vec3 dG; ${GLSL_DOC_KHOI}
				// đọc tấm đá theo hai mặt chiếu lớn nhất rồi trộn: g = độ dốc trong không gian, trả về (độ cao, đốm khoáng)
				vec2 docDa(vec3 p, vec3 px, vec3 py, vec3 n, out vec3 g){ n = abs(n); ivec3 ma = (n.x > n.y && n.x > n.z) ? ivec3(0, 1, 2) : (n.y > n.z) ? ivec3(1, 2, 0) : ivec3(2, 0, 1), mi = (n.x < n.y && n.x < n.z) ? ivec3(0, 1, 2) : (n.y < n.z) ? ivec3(1, 2, 0) : ivec3(2, 0, 1), me = ivec3(3) - mi - ma;
					vec4 x = textureGrad(tDa, vec2(p[ma.y], p[ma.z]), vec2(px[ma.y], px[ma.z]), vec2(py[ma.y], py[ma.z])), y = textureGrad(tDa, vec2(p[me.y], p[me.z]) + 0.37, vec2(px[me.y], px[me.z]), vec2(py[me.y], py[me.z]));
					vec2 w = clamp((vec2(n[ma.x], n[me.x]) - 0.56) / 0.44, 0.0, 1.0); w /= w.x + w.y + 1e-4; g = vec3(0.0); g[ma.y] += (x.r - 0.5) * 2.4 * w.x; g[ma.z] += (x.g - 0.5) * 2.4 * w.x; g[me.y] += (y.r - 0.5) * 2.4 * w.y; g[me.z] += (y.g - 0.5) * 2.4 * w.y; return x.ba * w.x + y.ba * w.y; }`)
			.replace('#include <map_fragment>', `
				dAo = vDa.x * vDa.x; float loi = (vDa.w - 0.502) * 2.0, lanh = vDa.z * 2.0 - 1.0, dung = 1.0 - abs(vDN.y);
				float a = vs_may(vDW * 0.42), b = vs_may(vDW * 1.7 + 3.7);
				vec3 dn = normalize(vDN), pD = vDW / ${TAM_DA.toFixed(2)} + floor(vDa.z * 255.0 + 0.5) * vec3(0.137, 0.291, 0.413), pX = dFdx(vDW) / ${TAM_DA.toFixed(2)}, pY = dFdy(vDW) / ${TAM_DA.toFixed(2)}; vec2 hd = docDa(pD, pX, pY, dn, dG);
				#ifndef DA_THAP
				float ganD = smoothstep(9.0, 3.0, length(vDW - cameraPosition)); if (ganD > 0.0) { vec3 g2; vec2 h2 = docDa(pD * 3.7 + 0.5, pX * 3.7, pY * 3.7, dn, g2); dG += g2 * 0.55 * ganD; hd += (h2 - vec2(0.55, 0.5)) * 0.45 * ganD; }
				#endif
				float d = (hd.x - 0.55) * 1.6, c = (hd.y - 0.5) * 2.0;
				vec3 mau = mix(vec3(0.088, 0.116, 0.172), vec3(0.292, 0.345, 0.420), clamp(0.46 + 0.95 * a + 0.55 * b + 0.55 * d, 0.0, 1.0));
				mau *= 1.0 + 0.55 * c; mau *= 1.0 - 0.62 * smoothstep(-0.10, -0.75, d);
				mau *= mix(vec3(0.90, 1.0, 1.10), vec3(1.26, 1.02, 0.80), 0.5 + 0.5 * lanh) * vDa.y * 1.6;
				float mon = smoothstep(0.05, 0.62, loi + 0.45 * b + 0.55 * d); mau = mix(mau, vec3(0.56, 0.58, 0.57), mon * 0.40);
				mau *= 1.0 - 0.50 * smoothstep(-0.12, -0.75, loi + 0.35 * b);
				// vệt nước chảy dọc mặt đứng, đốm địa y nhạt
				float vet = smoothstep(0.02, 0.30, vs_may(vec3(vDW.x * 2.7, vDW.y * 0.20 + 5.0, vDW.z * 2.7))) * dung; mau *= 1.0 - 0.34 * vet;
				float diaY = smoothstep(0.17, 0.25, vs_may(vDW * 1.25 + 21.0) + 0.10 * c + 0.05 * d) * smoothstep(2.6, 4.2, vDW.y + 2.0 * a); mau = mix(mau, mix(vec3(0.36, 0.45, 0.36), vec3(0.60, 0.62, 0.46), clamp(0.5 + d, 0.0, 1.0)), diaY * 0.45);
				float y = vDW.y + 0.9 * a + 0.35 * b;
				dUot = 1.0 - smoothstep(1.35, 2.7, y);
				float reu = smoothstep(3.3, 1.2, y) * smoothstep(-0.18, 0.26, b + 0.20 * vDN.y - 0.30 * loi - 0.10); reu *= 1.0 - 0.75 * smoothstep(5.8, 3.0, length(vDW.xz)) * step(0.6, vDN.y);
				mau = mix(mau, mix(vec3(0.026, 0.088, 0.046), vec3(0.120, 0.250, 0.085), clamp(0.45 + b + 0.9 * c + 0.4 * loi, 0.0, 1.0)), reu * 0.86);
				mau = mix(mau, vec3(0.64, 0.70, 0.71), 0.38 * smoothstep(0.30, 0.0, abs(y - 3.25)) * smoothstep(-0.1, 0.35, c + b) * dung);
				mau *= mix(1.0, 0.55, dUot);
				// vũng nước đọng ở chỗ trũng và trong mạch của mặt nền
				dVung = 0.0; dKhac = 0.0; dDoc = vec2(0.0);
				if (vDW.y < 1.06 && vDW.y > 0.80 && vDN.y > 0.2) { float mucV = 0.962 + 0.085 * vs_may(vec3(vDW.x * 0.33, 7.3, vDW.z * 0.33)); dVung = smoothstep(-0.0015, 0.0055, mucV - vDW.y) * smoothstep(7.5, 7.2, length(vDW.xz)); mau *= mix(1.0, 0.62, smoothstep(-0.016, 0.004, mucV - vDW.y)); mau = mix(mau, mau * vec3(0.55, 0.80, 0.86), dVung); dUot = max(dUot, smoothstep(-0.012, 0.002, mucV - vDW.y)); }
				#ifndef DA_THAP
				vec2 uvK = (vDW.xy - vec2(4.10, 2.44)) / vec2(1.80, 0.90), kx = dFdx(uvK), ky = dFdy(uvK);
				if (vDW.z > 1.0 && vDN.z > 0.3 && uvK.x > 0.0 && uvK.x < 1.0 && uvK.y > 0.0 && uvK.y < 1.0) { dKhac = textureGrad(tKhac, uvK, kx, ky).r; dDoc = vec2(textureGrad(tKhac, uvK + vec2(0.0036, 0.0), kx, ky).r - dKhac, textureGrad(tKhac, uvK + vec2(0.0, 0.0072), kx, ky).r - dKhac); mau *= 1.0 - 0.62 * dKhac; }
				#endif
				diffuseColor.rgb *= mau;`)
			.replace('#include <roughnessmap_fragment>', 'float roughnessFactor = mix(mix(roughness - 0.14 * mon, 0.42 + 0.22 * b, dUot), 0.035, dVung);')
			.replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
				if (uPhanChieu < 0.5) { // hạt mịn của đá: nghiêng pháp tuyến theo độ dốc của nhiễu, cỡ ảnh chọn theo khoảng cách
					vec3 gN = normalize(vDN), g = dG * 0.95;
					g -= dot(g, gN) * gN; g *= 1.0 - 0.35 * dUot; g.xy += dDoc * 1.5;
					vec3 w = normalize(gN - g); w = normalize(mix(w, vec3(0.010 * sin(vDW.x * 9.0 + uTime * 1.1), 1.0, 0.010 * sin(vDW.z * 8.0 - uTime * 0.9)), dVung));
					normal = normalize(mat3(viewMatrix) * w);
				}`)
			.replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
				{ vec2 q = vDW.xy - vec2(0.0, 7.74); float r = length(q); // ánh của 12 giọt nước trong hốc đá
				if (r > 3.6 && r < 6.6 && vDW.z > 0.9 && q.y > -0.5) { float k = floor(atan(q.x, q.y) / 0.24166 + 0.5); if (abs(k) > 0.5 && abs(k) < 6.5) { float l = length(q - vec2(sin(k * 0.24166), cos(k * 0.24166)) * 5.025); totalEmissiveRadiance += diffuseColor.rgb * vec3(0.10, 1.25, 1.50) * uGiot * (exp(-l * l * 26.0) * 5.0 + exp(-l * l * 5.0) * 0.75 + exp(-l * l * 1.3) * 0.14); } } }`)
			.replace('#include <aomap_fragment>', `
				{ float ao = dAo * (1.0 - 0.5 * dKhac); vec3 k = diffuseColor.rgb, a2 = 2.0404 * k - 0.3324, b2 = -4.7951 * k + 0.6417, c2 = 2.7552 * k + 0.6903; vec3 toi = max(vec3(ao), ((ao * a2 + b2) * ao + c2) * ao);
				reflectedLight.indirectDiffuse *= toi; reflectedLight.indirectSpecular *= clamp(ao * 1.35 - 0.06, 0.0, 1.0); reflectedLight.directDiffuse *= mix(1.0, smoothstep(0.0, 0.55, ao), 0.62); reflectedLight.directSpecular *= smoothstep(0.02, 0.45, ao); reflectedLight.directSpecular = 1.5 * (1.0 - exp(-reflectedLight.directSpecular / 1.5)); }`)
			.replace('#include <fog_fragment>', `
				{ float yn = vDW.y - uNuoc; if (yn < 0.0) gl_FragColor.rgb = gl_FragColor.rgb * exp(yn * vec3(4.2, 1.35, 1.10)) * 1.15 + vec3(0.010, 0.088, 0.112) * (1.0 - exp(yn * 1.5));
				float mepN = yn - 0.012 - 0.010 * sin(uTime * 1.3 + vDW.x * 2.1 + vDW.z * 1.7); gl_FragColor.rgb += vec3(0.30, 0.62, 0.70) * smoothstep(0.022, 0.0, abs(mepN)) * 0.55; }
				#include <fog_fragment>`);
	};
	m.customProgramCacheKey = () => 'da-nan' + (thap ? 1 : 0);
	return m;
}

export function taoDaNan(hinh, vl) { // {cong, nen, da}
	const ra = {}; for (const k of ['cong', 'nen', 'da']) { const g = hinh[k]; const m = new THREE.Mesh(g, vl); m.castShadow = m.receiveShadow = true; m.name = k; ra[k] = m; } return ra;
}
