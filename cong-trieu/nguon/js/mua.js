// Mưa ngược quanh cổng: giọt dài phát sáng bốc lên từ mặt nước, dày nhất ở vành quanh cổng, càng cao càng thu về mắt bão.
// Mưa chạy theo "quãng đường đã đi" uDi (mét). Vận tốc về 0 thì từng giọt treo lơ lửng giữa trời; vận tốc âm thì chính những giọt đó rơi xuống.
import * as THREE from 'three';
import { taoNgauNhien, CHUNG } from './chung.js';

const H = 34, HF = H.toFixed(1); // chiều cao cột mưa (mét)
export const TOC = { len: 3.4, dung: 0, xuong: -9.0 }; // mét mỗi giây: bốc lên thong thả, rơi xuống như mưa thật

export function taoMua(so) {
	const U = { uTime: CHUNG.uTime, uNuoc: CHUNG.uNuoc, uDi: { value: 40 }, uKeo: { value: 1 }, uChieu: { value: 1 }, };
	const nn = taoNgauNhien(55), a = new Float32Array(so * 4);
	for (let i = 0; i < so; i++) { const r = i < so * 0.68 ? 9.9 + 4.6 * Math.pow(nn(), 1.8) + nn.khoang(-0.7, 0.7) : i < so * 0.75 ? 2.3 + 5.2 * Math.sqrt(nn()) : 4 + 34 * Math.sqrt(nn()); // vành quanh cổng, một ít ngay cạnh Ferro, còn lại rải ra biển
		 a.set([r, nn() * 6.2832, nn(), nn.khoang(0.55, 1.25)], i * 4); }
	const q = new THREE.PlaneGeometry(1, 1), ge = new THREE.InstancedBufferGeometry(); ge.index = q.index; ge.setAttribute('position', q.attributes.position); ge.setAttribute('uv', q.attributes.uv); ge.setAttribute('aG', new THREE.InstancedBufferAttribute(a, 4)); ge.instanceCount = so;
	// uKeo: 1 = vệt dài lúc đang bay, 0 = hạt nước tròn lúc đứng yên (thấy cảnh lộn ngược bên trong như giọt nước thật)
	const mua = new THREE.Mesh(ge, new THREE.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
		vertexShader: /* glsl */`
			attribute vec4 aG; uniform float uDi, uKeo; varying vec2 vUv; varying float vA, vS, vXa;
			void main(){
				float y = mod(aG.z * ${HF} + uDi * aG.w, ${HF}), t = y / ${HF};
				float r = aG.x * mix(1.0, 0.62, t * t), g = aG.y + 0.75 * t * t; vec3 p = vec3(cos(g) * r, y, sin(g) * r);
				vec3 E = cameraPosition - p; float D = length(E); vec3 ph = normalize(vec3(E.z, 0.0, -E.x)), tr = normalize(cross(E / D, ph));
				float dai = 0.80 * aG.w * (1.0 + 0.5 * t), w = max(0.012, D * 0.00085), hat; vXa = smoothstep(9.0, 19.0, D); hat = mix(max(0.030 + 0.022 * aG.w, D * 0.0016), D * (0.0034 + 0.0016 * aG.w), vXa);
				vec3 vet = ph * position.x * w * 1.7 + vec3(0.0, position.y * dai, 0.0), tron = (ph * position.x + tr * position.y) * hat * 2.0;
				p += mix(tron, vet, uKeo);
				vUv = uv; vS = fract(aG.z * 7.3); vA = mix(1.0, clamp(0.012 / w, 0.25, 1.0), uKeo) * smoothstep(0.0, 0.02, t) * (1.0 - smoothstep(0.55, 1.0, t)) * smoothstep(1.2, 4.0, D);
				gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
			}`,
		fragmentShader: /* glsl */`
			varying vec2 vUv; varying float vA, vS, vXa; uniform float uKeo, uChieu, uTime;
			void main(){
				vec3 c = mix(vec3(0.30, 1.35, 1.60), vec3(1.55, 1.05, 0.55), step(0.80, vS));
				float x = abs(vUv.x * 2.0 - 1.0), y = uChieu > 0.0 ? vUv.y : 1.0 - vUv.y, a = pow(max(1.0 - x, 0.0), 1.4) * pow(y, 1.7) * smoothstep(1.0, 0.93, y);
				vec4 vet = vec4(c * a * vA * 1.7, 0.0);
				vec2 m = vUv * 2.0 - 1.0; float r = length(m), ph = 1.0 - smoothstep(0.86, 1.0, r);
				vec3 trong = mix(vec3(0.75, 0.45, 0.42), vec3(0.05, 0.12, 0.38), smoothstep(0.55, -0.45, m.y)) * (0.35 + 0.65 * r * r); // trời ở dưới, chân trời ở trên: ảnh trong giọt nước lộn ngược
				trong += c * 0.55 * smoothstep(0.55, 0.98, r) + vec3(2.6, 2.0, 1.3) * smoothstep(0.34, 0.0, length(m - vec2(0.05, 0.42))) + vec3(3.4) * smoothstep(0.17, 0.05, length(m - vec2(-0.36, 0.46)));
				vec4 hat = vec4(trong, 0.85) * ph * vA;
				float ho = exp(-r * r * 5.5) * 0.85 + smoothstep(0.42, 0.10, r) * 2.1; hat = mix(hat, vec4(mix(c, vec3(1.7), smoothstep(0.34, 0.0, r)) * ho * ph * vA * (0.78 + 0.22 * sin(uTime * 1.7 + vS * 40.0)), 0.0), vXa); // nhìn xa: hạt nước nhỏ quá, vẽ thành đốm sáng treo lơ lửng
				gl_FragColor = mix(hat, vet, smoothstep(0.10, 0.75, uKeo));
			}` }));
	mua.frustumCulled = false; mua.renderOrder = 8;
	// vòng gợn: lúc mưa bốc lên thì co lại rồi giọt bật ra, lúc mưa rơi thì nở ra từ chỗ giọt chạm nước (cùng một phim, tua hai chiều)
	const q2 = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), g2 = new THREE.InstancedBufferGeometry(); g2.index = q2.index; g2.setAttribute('position', q2.attributes.position); g2.setAttribute('uv', q2.attributes.uv); g2.setAttribute('aG', ge.attributes.aG); g2.instanceCount = so;
	const gon = new THREE.Mesh(g2, new THREE.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
		vertexShader: /* glsl */`attribute vec4 aG; uniform float uDi, uNuoc; varying vec2 vUv; varying float vT; void main(){
			vT = (${HF} - mod(aG.z * ${HF} + uDi * aG.w, ${HF})) / 3.2; vUv = uv; // 0 = đúng lúc giọt rời (hoặc chạm) mặt nước
			vec3 p = vec3(cos(aG.y) * aG.x, uNuoc + 0.02, sin(aG.y) * aG.x) + position * 1.3; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); if (vT > 1.0 || aG.x < 10.9) gl_Position = vec4(2.0); }`,
		fragmentShader: `varying vec2 vUv; varying float vT; void main(){ float r = length(vUv * 2.0 - 1.0), b = 0.04 + vT * 0.88, w = max(fwidth(r), 0.02); float a = (smoothstep(w * 1.8, 0.0, abs(r - b)) + 0.5 * smoothstep(w * 1.8, 0.0, abs(r - b * 0.6))) * (1.0 - vT) * step(r, 1.0); gl_FragColor = vec4(vec3(0.35, 1.05, 1.20) * a * 0.42, 1.0); }` }));
	gon.frustumCulled = false; gon.renderOrder = 7;

	const S = { ten: 'len', v: TOC.len, dich: TOC.len };
	return { mua, gon, U, S,
		dat(ten, ngay = false) { S.ten = ten; S.dich = TOC[ten]; if (ngay) S.v = S.dich; },
		khung(dt) { // đổi tốc độ mềm: khựng lại nhanh, rồi lấy đà rơi xuống
			const k = S.ten === 'dung' ? 4.2 : S.ten === 'xuong' ? 1.1 : 1.6; S.v += (S.dich - S.v) * (1 - Math.exp(-k * dt)); if (Math.abs(S.v - S.dich) < 0.003) S.v = S.dich;
			U.uDi.value += S.v * dt; const nhanh = Math.min(1, Math.abs(S.v) / 1.6); U.uKeo.value = nhanh * nhanh * (3 - 2 * nhanh); U.uChieu.value = S.v >= 0 ? 1 : -1;
		} };
}
