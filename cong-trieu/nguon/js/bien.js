// Biển trước cổng: phẳng như gương, soi thật cả cổng lẫn mưa. Mỗi giọt mưa rời mặt nước để lại vòng gợn CO LẠI (mưa ngược là mưa tua ngược).
// Mọi vòng gợn chạy theo uDi của mưa: mưa đứng thì gợn đứng, mưa rơi xuống thì gợn nở ra.
import * as THREE from 'three';
import { Water } from 'three/addons/objects/Water.js';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import { CHUNG, taoNgauNhien } from './chung.js';

const KICH = { cao: 2048, vua: 1408, thap: 640 };

// Tấm sóng lăn tăn lặp liền mép: độ dốc x, z (kênh đỏ, lục) và độ cao (kênh lam).
function veSong(renderer, N) {
	const nn = taoNgauNhien(404), ds = []; let t2 = 0;
	for (let k = 0; k < 34; k++) { let a, b; do { a = Math.round(nn.khoang(-17, 17)); b = Math.round(nn.khoang(-17, 17)); } while (a * a + b * b < 4); const c = Math.pow(Math.hypot(a, b), -1.15); t2 += c * c * (a * a + b * b) / 2; ds.push(`s += vec3(${a.toFixed(1)}, ${b.toFixed(1)}, 0.0) * ${c.toFixed(5)} * cos(q = 6.2831853 * dot(vUv, vec2(${a.toFixed(1)}, ${b.toFixed(1)})) + ${(nn() * 6.283).toFixed(4)}); s.z += ${c.toFixed(5)} * sin(q);`); }
	const chuan = Math.sqrt(t2 / 2); // độ lệch chuẩn của độ dốc, để biên độ chỉnh ở nơi dùng là số thật
	const quad = new FullScreenQuad(new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, toneMapped: false, vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
		fragmentShader: `precision highp float; varying vec2 vUv; void main(){ vec3 s = vec3(0.0); float q; ${ds.join('\n')} gl_FragColor = vec4(s.xy / ${(chuan * 8).toFixed(5)} + 0.5, s.z * 0.35 + 0.5, 1.0); }` }));
	const rt = new THREE.WebGLRenderTarget(N, N, { depthBuffer: false, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, magFilter: THREE.LinearFilter, minFilter: THREE.LinearMipmapLinearFilter, generateMipmaps: true, anisotropy: 8 });
	const cu = renderer.getRenderTarget(); renderer.setRenderTarget(rt); quad.render(renderer); renderer.setRenderTarget(cu); quad.material.dispose(); quad.dispose();
	return rt.texture;
}
// Tấm vòng gợn: các đĩa tròn không chạm nhau. Đỏ = gần tâm bao nhiêu, lục + lam = hướng ra mép, alpha = lệch pha của từng giọt.
function veVong(N = 512) {
	const nn = taoNgauNhien(31), d = new Uint8Array(N * N * 4), ds = []; for (let i = 0; i < N * N; i++) { d[i * 4 + 1] = d[i * 4 + 2] = 128; }
	for (let thu = 0; ds.length < 46 && thu < 9000; thu++) { const r = ds.length < 9 ? nn.khoang(0.085, 0.125) : ds.length < 24 ? nn.khoang(0.05, 0.08) : nn.khoang(0.028, 0.05), x = nn(), y = nn(); if (ds.some(o => { const dx = Math.abs(o[0] - x), dy = Math.abs(o[1] - y); return Math.hypot(Math.min(dx, 1 - dx), Math.min(dy, 1 - dy)) < o[2] + r + 0.004; })) continue; ds.push([x, y, r, nn()]); }
	for (const [x, y, r, p] of ds) { const R = Math.ceil(r * N) + 1, cx = Math.round(x * N), cy = Math.round(y * N); for (let j = -R; j <= R; j++) for (let i = -R; i <= R; i++) { const l = Math.hypot(i, j) / (r * N); if (l >= 1) continue; const k = (((cy + j) % N + N) % N * N + ((cx + i) % N + N) % N) * 4, L = Math.max(1e-3, Math.hypot(i, j)); d[k] = (1 - l) * 255; d[k + 1] = (i / L * 0.5 + 0.5) * 255; d[k + 2] = (j / L * 0.5 + 0.5) * 255; d[k + 3] = p * 255; } }
	const t = new THREE.DataTexture(d, N, N); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearFilter; t.needsUpdate = true; return t;
}

export function taoBien(renderer, { cl, mt, muaU, tiLe }) {
	const rong = KICH[cl] || 1408, THAP = cl === 'thap';
	const bien = new Water(new THREE.PlaneGeometry(9000, 9000), { textureWidth: rong, textureHeight: Math.round(rong / Math.max(0.7, tiLe)), fog: false });
	const u = bien.material.uniforms, rt = u.mirrorSampler.value.renderTarget; if (!THAP) rt.samples = 4;
	Object.assign(u, CHUNG, { uDi: muaU.uDi, tSong: { value: veSong(renderer, THAP ? 256 : 512) }, tVong: { value: veVong(THAP ? 256 : 512) }, uPhan: { value: new THREE.Vector2(1, 1) }, uFov: { value: new THREE.Vector2(1.2, 0.8) }, uChan: { value: 1 }, uLang: { value: 1 }, uSau: { value: new THREE.Color(0.006, 0.040, 0.066) }, uNong: { value: new THREE.Color(0.016, 0.120, 0.150) } });
	bien.material.transparent = true;
	bien.material.fragmentShader = /* glsl */`
		uniform sampler2D mirrorSampler, tSong, tVong; uniform vec3 eye, uSau, uNong, uSunDir; uniform vec2 uFov, uPhan; uniform float uTime, uDi, uChan, uLang;
		varying vec4 mirrorCoord; varying vec4 worldPosition;
		// một lớp vòng gợn: (độ dốc x, độ dốc z, độ sáng gờ sóng)
		vec3 vong(vec2 uv, float toc, float dam){
			vec4 t = textureLod(tVong, uv, 0.0); float ph = fract(t.a - uDi * toc), r = 1.0 - t.r;
			float k = clamp(dam + 0.15 - ph, 0.0, 1.0) * t.r * sin(clamp((ph - r) * 11.0, 0.0, 4.0) * 3.14159265);
			return vec3((t.gb * 2.0 - 1.0) * k, max(k, 0.0));
		}
		vec3 soiAnh(vec2 uv){ uv.y = uChan - abs(uChan - uv.y); return min(texture2D(mirrorSampler, clamp(uv, vec2(0.0015), uPhan - 0.0015)).rgb, vec3(20.0)); }
		void main(){
			vec3 P = worldPosition.xyz, E = eye - P; float D = length(E); vec3 Vv = E / D; float R = length(P.xz);
			const mat2 q1 = mat2(0.799, 0.602, -0.602, 0.799);
			vec2 g = (texture2D(tSong, P.xz / 31.0 + uTime * vec2(0.0050, 0.0032)).rg - 0.5) * 8.0 * 0.0024;
			g += q1 * (texture2D(tSong, P.xz * q1 / 11.3 + uTime * vec2(-0.0090, 0.0110)).rg - 0.5) * 8.0 * 0.0027;
			g += (texture2D(tSong, P.zx / 3.7 + uTime * vec2(0.0240, -0.0170)).gr - 0.5) * 8.0 * 0.0024 * smoothstep(46.0, 5.0, D);
			g *= uLang;
			// vòng gợn của mưa: dày ở vành mưa quanh cổng, thưa dần ra ngoài
			float vanh = 0.16 + 0.84 * exp(-pow((R - 12.0) / 3.6, 2.0)), gan = smoothstep(46.0, 9.0, D); vec3 v = vec3(0.0);
			if (gan > 0.0 && R < 60.0) { v = vong(P.xz / 5.3, 0.115, vanh) + vong(P.xz * q1 / 3.4 + 0.37, 0.150, vanh * 0.8); v *= gan * smoothstep(60.0, 40.0, R); g += v.xy * 0.060; }
			// đổi độ nghiêng mặt nước thành độ lệch ảnh soi
			vec2 toi = -normalize(Vv.xz + 1e-6), ben = vec2(-toi.y, toi.x);
			vec2 uv = mirrorCoord.xy / mirrorCoord.w * uPhan + vec2(2.0 * dot(g, ben) * max(Vv.y, 0.05) / uFov.x, 2.0 * dot(g, toi) / uFov.y);
			float keo = 0.0010 + 0.0075 * smoothstep(10.0, 140.0, D); // ở xa, sóng nhỏ hơn một điểm ảnh: bóng bị kéo dài theo chiều dọc
			vec3 soi = soiAnh(uv) * 0.34 + (soiAnh(uv + vec2(0.0, keo)) + soiAnh(uv - vec2(0.0, keo))) * 0.22 + (soiAnh(uv + vec2(0.0, 2.2 * keo)) + soiAnh(uv - vec2(0.0, 2.2 * keo))) * 0.11;
			float cosV = clamp(Vv.y + dot(g, -toi), 0.0, 1.0), F = 0.025 + 0.975 * pow(1.0 - cosV, 4.6);
			// ruột nước: xanh thẳm, ửng ngọc ở chỗ nông quanh bậc đá và dưới gờ sóng
			float nong = smoothstep(17.0, 9.6, R + 0.6 * dot(g, vec2(40.0))), thay = smoothstep(13.4, 10.6, R);
			vec3 ruot = mix(uSau, uNong, nong * 0.75) * (0.75 + 9.0 * max(dot(g, uSunDir.xz), 0.0));
			vec3 c = soi * F + ruot * (1.0 - F) * (1.0 - thay);
			c += vec3(0.10, 0.62, 0.74) * v.z * v.z * 1.5 + soi * v.z * 0.35; // gờ vòng gợn bắt ánh xanh của mưa
			gl_FragColor = vec4(c, 1.0 - (1.0 - F) * thay);
			#include <tonemapping_fragment>
			#include <colorspace_fragment>
		}`;
	bien.material.blending = THREE.CustomBlending; bien.material.blendSrc = THREE.OneFactor; bien.material.blendDst = THREE.OneMinusSrcAlphaFactor; // màu đã nhân sẵn độ đục
	bien.rotation.x = -Math.PI / 2; bien.renderOrder = 5;
	const veGoc = bien.onBeforeRender, mayCat = new THREE.PerspectiveCamera(), cat = new THREE.Matrix4(), f = new THREE.Vector3(), p = new THREE.Vector3(); mayCat.matrixAutoUpdate = false; rt.scissorTest = true;
	// biển chỉ nằm dưới đường chân trời: đường đó ở đâu trên màn hình thì ảnh soi chỉ vẽ tới đó
	const chanTroi = camera => { camera.getWorldDirection(f); if (Math.abs(f.y) > 0.97) return f.y > 0 ? null : 1; f.y = 0; f.normalize(); p.copy(camera.position).addScaledVector(f, 5000); p.y = bien.position.y; p.project(camera); return p.y; };
	bien.onBeforeRender = function (r, scene, camera) {
		const cy = chanTroi(camera); if (cy === null || cy < -1.05) return;
		u.uFov.value.set(2 * Math.atan(Math.tan(camera.fov * Math.PI / 360) * camera.aspect), camera.fov * Math.PI / 180); u.uChan.value = cy * 0.5 + 0.5;
		const R = rt.width, C = rt.height, y1 = Math.ceil((1 + Math.min(1, cy + 0.10)) / 2 * C); rt.viewport.set(0, 0, R, y1); rt.scissor.set(0, 0, R, y1); u.uPhan.value.set(1, y1 / C);
		mayCat.matrixWorld.copy(camera.matrixWorld); mayCat.far = camera.far; mayCat.projectionMatrix.multiplyMatrices(cat.set(1, 0, 0, 0, 0, C / y1, 0, (C - y1) / y1, 0, 0, 1, 0, 0, 0, 0, 1), camera.projectionMatrix);
		CHUNG.uPhanChieu.value = 1; try { veGoc.call(this, r, scene, mayCat); } finally { CHUNG.uPhanChieu.value = 0; }
	};
	bien.userData.datCo = (w, h) => { rt.setSize(rong, Math.round(rong / Math.max(0.7, w / h))); };
	return bien;
}
