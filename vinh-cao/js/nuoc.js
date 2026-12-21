// Nước: mặt vịnh phản chiếu, bọt quanh chân đá, thác đổ, cột nước chảy NGƯỢC lên đảo nổi,
// mưa ngược (giọt sáng bay lên từ mặt nước) kèm gợn tròn, và hơi sương.
import * as THREE from 'three';
import { Water } from 'three/addons/objects/Water.js';
import { taoNgauNhien, CHUNG, GLSL_NHIEU } from './chung.js';
import { banKinhCot } from './da.js';

// Ảnh pháp tuyến sóng lăn tăn, lặp liền mép (cộng nhiều sóng sin tần số nguyên).
function anhSong(N = 256) {
	const nn = taoNgauNhien(99);
	const song = [];
	for (let k = 0; k < 48; k++) {
		let fx, fy;
		do { fx = Math.round(nn.khoang(-14, 14)); fy = Math.round(nn.khoang(-14, 14)); } while (fx * fx + fy * fy < 2);
		const f = Math.hypot(fx, fy);
		song.push([fx, fy, 1 / Math.pow(f, 1.25), nn() * Math.PI * 2]);
	}
	const h = new Float32Array(N * N);
	for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
		let s = 0;
		for (const [fx, fy, a, ph] of song) s += a * Math.sin(2 * Math.PI * (fx * x + fy * y) / N + ph);
		h[y * N + x] = s;
	}
	const d = new Uint8Array(N * N * 4);
	const k = 0.9;
	for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
		const dx = h[y * N + (x + 1) % N] - h[y * N + (x - 1 + N) % N];
		const dy = h[((y + 1) % N) * N + x] - h[((y - 1 + N) % N) * N + x];
		const n = new THREE.Vector3(-dx * k, -dy * k, 1).normalize();
		const i = (y * N + x) * 4;
		d[i] = (n.x * 0.5 + 0.5) * 255; d[i + 1] = (n.y * 0.5 + 0.5) * 255; d[i + 2] = (n.z * 0.5 + 0.5) * 255; d[i + 3] = 255;
	}
	const t = new THREE.DataTexture(d, N, N);
	t.wrapS = t.wrapT = THREE.RepeatWrapping;
	t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter;
	t.generateMipmaps = true;
	t.needsUpdate = true;
	return t;
}

const KICH_PHAN_CHIEU = { cao: 1024, vua: 512, thap: 256 };

export function taoMatNuoc(chatLuong) {
	const g = new THREE.PlaneGeometry(9000, 9000);
	const kich = KICH_PHAN_CHIEU[chatLuong] ?? KICH_PHAN_CHIEU.vua;
	const nuoc = new Water(g, {
		textureWidth: kich,
		textureHeight: kich,
		waterNormals: anhSong(),
		sunDirection: new THREE.Vector3(0, 1, 0),
		sunColor: 0xffd2a0,
		waterColor: 0x062a30,
		distortionScale: 1.6,
		fog: true
	});
	nuoc.rotation.x = -Math.PI / 2;
	nuoc.material.uniforms.size.value = 3.2;
	nuoc.receiveShadow = true;
	// Lúc vẽ ảnh phản chiếu: bật cờ uPhanChieu để vân đá dùng bản rẻ (ảnh này bị sóng làm nhoè).
	const veGoc = nuoc.onBeforeRender;
	nuoc.onBeforeRender = function (renderer, scene, camera) {
		CHUNG.uPhanChieu.value = 1;
		try { veGoc.call(this, renderer, scene, camera); } finally { CHUNG.uPhanChieu.value = 0; }
	};
	return nuoc;
}

// Vòng bọt quanh chân cột đá, bám đúng đường viền chân cột.
const VAT_BOT = () => {
	const m = new THREE.ShaderMaterial({
		uniforms: Object.assign({}, CHUNG, THREE.UniformsLib.fog),
		vertexShader: /* glsl */`
			varying vec2 vUv; varying vec3 vW;
			#include <fog_pars_vertex>
			void main(){
				vUv = uv; vW = (modelMatrix * vec4(position, 1.0)).xyz;
				vec4 mvPosition = viewMatrix * vec4(vW, 1.0);
				gl_Position = projectionMatrix * mvPosition;
				#include <fog_vertex>
			}`,
		fragmentShader: /* glsl */`
			uniform float uTime; uniform vec3 uSunCol; uniform vec3 uSunDir; uniform float uDem;
			varying vec2 vUv; varying vec3 vW;
			${GLSL_NHIEU}
			#include <fog_pars_fragment>
			void main(){
				float d = vUv.y;
				float n = nh_noise(vec3(vW.xz * 0.55, uTime * 0.35)) * 0.5 + 0.5;
				float n2 = nh_noise(vec3(vW.xz * 1.7 + 4.0, uTime * 0.6)) * 0.5 + 0.5;
				float vien = exp(-d * 7.0);
				float soi = smoothstep(0.52, 0.72, n + 0.3 * (1.0 - d) + 0.18 * sin(d * 22.0 - uTime * 1.4)) * (1.0 - d);
				float a = clamp(vien * 0.85 + soi * 0.55 * n2, 0.0, 1.0) * smoothstep(1.0, 0.75, d);
				vec3 sang = uSunCol * (0.25 + 0.7 * max(uSunDir.y + 0.15, 0.0)) + vec3(0.22, 0.28, 0.34);
				vec3 c = vec3(0.92, 0.95, 0.97) * sang * mix(1.0, 0.25, uDem);
				gl_FragColor = vec4(c, a * 0.9);
				#include <fog_fragment>
			}`,
		transparent: true, depthWrite: false, fog: true,
		polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2
	});
	return m;
};
let matBot = null;
export function taoVongBot(c, rong = 5) {
	matBot = matBot || VAT_BOT();
	const R = 120, vi = [], uv = [], cm = [];
	for (let i = 0; i <= R; i++) {
		const th = i / R * Math.PI * 2;
		const { r } = banKinhCot(c, th, 0.1);
		for (let k = 0; k <= 3; k++) {
			const rr = r - 0.6 + k / 3 * (rong + 0.6);
			vi.push(c.x + Math.cos(th) * rr, 0.06, c.z + Math.sin(th) * rr);
			uv.push(i / R * r * 0.2, k / 3);
		}
	}
	for (let i = 0; i < R; i++) for (let k = 0; k < 3; k++) {
		const a = i * 4 + k, b = (i + 1) * 4 + k;
		cm.push(a, a + 1, b, b, a + 1, b + 1);
	}
	const g = new THREE.BufferGeometry();
	g.setAttribute('position', new THREE.Float32BufferAttribute(vi, 3));
	g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
	g.setIndex(cm);
	const m = new THREE.Mesh(g, matBot);
	m.renderOrder = 2;
	return m;
}

// Vòng bọt tròn đơn giản (chân thác, chân cột nước).
export function taoBotTron(x, z, r0, r1) {
	matBot = matBot || VAT_BOT();
	const g = new THREE.RingGeometry(r0, r1, 96, 3);
	const uv = g.attributes.uv, p = g.attributes.position;
	for (let i = 0; i < p.count; i++) {
		const rr = Math.hypot(p.getX(i), p.getY(i));
		uv.setXY(i, 0, (rr - r0) / (r1 - r0));
	}
	g.rotateX(-Math.PI / 2);
	g.translate(x, 0.07, z);
	const m = new THREE.Mesh(g, matBot);
	m.renderOrder = 2;
	return m;
}

// Dòng nước (thác đổ xuống hoặc cột nước bay lên): dải vệt sáng trượt theo dòng.
function chatLieuDong(nguoc) {
	return new THREE.ShaderMaterial({
		uniforms: Object.assign({}, CHUNG, THREE.UniformsLib.fog),
		vertexShader: /* glsl */`
			uniform float uTime;
			varying vec2 vUv; varying vec3 vW; varying vec3 vN;
			#include <fog_pars_vertex>
			void main(){
				vUv = uv;
				vec3 p = position;
				${nguoc ? 'float xoay = p.y * 0.045 + uTime * 0.6; float cx = cos(xoay), sx = sin(xoay); p.xz = mat2(cx, -sx, sx, cx) * p.xz;' : ''}
				vW = (modelMatrix * vec4(p, 1.0)).xyz;
				vN = normalize(mat3(modelMatrix) * normal);
				vec4 mvPosition = viewMatrix * vec4(vW, 1.0);
				gl_Position = projectionMatrix * mvPosition;
				#include <fog_vertex>
			}`,
		fragmentShader: /* glsl */`
			uniform float uTime; uniform vec3 uSunCol; uniform vec3 uSunDir; uniform float uDem;
			varying vec2 vUv; varying vec3 vW; varying vec3 vN;
			${GLSL_NHIEU}
			#include <fog_pars_fragment>
			void main(){
				float u = vUv.x, v = vUv.y;
				float chieu = ${nguoc ? '-1.0' : '1.0'};
				float tocDo = ${nguoc ? '1.1' : '1.6'} + v * 1.4;
				float s1 = nh_noise(vec3(u * ${nguoc ? '26.0' : '16.0'}, v * 2.6 - chieu * uTime * tocDo, 0.0)) * 0.5 + 0.5;
				float s2 = nh_noise(vec3(u * ${nguoc ? '60.0' : '42.0'}, v * 7.0 - chieu * uTime * tocDo * 1.6, 3.0)) * 0.5 + 0.5;
				float s3 = nh_noise(vec3(u * 9.0, v * 1.2 - chieu * uTime * 0.7, 9.0)) * 0.5 + 0.5;
				${nguoc ? 'float bien = 1.0;' : 'float bien = smoothstep(0.0, 0.14 + v * 0.1, u) * smoothstep(1.0, 0.86 - v * 0.1, u);'}
				float vo = smoothstep(0.25 + v * 0.35, 0.75, s1 * 0.75 + s3 * 0.45);
				float a = bien * mix(0.35, 0.95, vo) * (0.7 + 0.3 * s2);
				${nguoc ? 'a *= smoothstep(0.0, 0.05, v) * (0.55 + 0.45 * smoothstep(1.0, 0.85, v));' : 'a *= 1.0 - smoothstep(0.82, 1.0, v) * 0.7;'}
				vec3 V = normalize(cameraPosition - vW);
				float fres = pow(max(1.0 - abs(dot(V, normalize(vN))), 0.0), 2.0);
				vec3 trang = vec3(0.86, 0.92, 0.96);
				vec3 than = ${nguoc ? 'vec3(0.015, 0.1, 0.12)' : 'vec3(0.32, 0.5, 0.56)'};
				vec3 c = mix(than, trang, clamp(pow(max(s2 * vo, 0.0), ${nguoc ? '1.8' : '1.0'}) * 1.3 + fres * ${nguoc ? '0.25' : '0.5'}, 0.0, 1.0));
				vec3 sang = uSunCol * (0.35 + 0.65 * max(dot(normalize(vN), uSunDir), 0.0)) + vec3(0.25, 0.32, 0.4);
				float xuyen = pow(max(dot(-V, uSunDir), 0.0), 5.0);
				c = c * sang * mix(1.0, 0.18, uDem) + uSunCol * xuyen * 0.9 * (1.0 - uDem);
				${nguoc ? 'c += vec3(0.1, 0.9, 0.85) * (0.12 + uDem * 0.9) * (0.4 + 0.6 * s2) * vo; a = mix(max(a, 0.6), 0.95, fres * 0.6);' : ''}
				gl_FragColor = vec4(c, clamp(a, 0.0, 1.0));
				#include <fog_fragment>
			}`,
		transparent: true, depthWrite: false, side: THREE.DoubleSide, fog: true
	});
}

// Thác đổ: dải cong theo quỹ đạo nước rơi (văng ra xa dần như parabol).
export function taoThac(o) {
	const { x, z, dinh, huong, rong0 = 6, rong1 = 11 } = o;
	const hang = 64, cot = 14;
	const ux = Math.cos(huong), uz = Math.sin(huong);
	const vx = -uz, vz = ux;
	const vi = [], uv = [], cm = [];
	for (let j = 0; j <= hang; j++) {
		const s = j / hang;
		const roi = s * dinh;
		const ra = 2.6 * Math.sqrt(2 * roi / 9.8) + 0.8;
		const w = rong0 + (rong1 - rong0) * Math.pow(s, 0.7);
		for (let i = 0; i <= cot; i++) {
			const t = i / cot - 0.5;
			const phong = (1 - 4 * t * t) * 0.9;
			vi.push(x + ux * (ra + phong) + vx * t * w, dinh - roi, z + uz * (ra + phong) + vz * t * w);
			uv.push(i / cot, s);
		}
	}
	for (let j = 0; j < hang; j++) for (let i = 0; i < cot; i++) {
		const a = j * (cot + 1) + i, b = a + 1, c = a + cot + 1, d = c + 1;
		cm.push(a, c, b, b, c, d);
	}
	const g = new THREE.BufferGeometry();
	g.setAttribute('position', new THREE.Float32BufferAttribute(vi, 3));
	g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
	g.setIndex(cm);
	g.computeVertexNormals();
	const m = new THREE.Mesh(g, chatLieuDong(false));
	m.renderOrder = 3;
	const chan = new THREE.Vector3(x + ux * (2.6 * Math.sqrt(2 * dinh / 9.8) + 0.8), 0, z + uz * (2.6 * Math.sqrt(2 * dinh / 9.8) + 0.8));
	return { mesh: m, chan };
}

// Cột nước chảy ngược từ mặt vịnh lên đáy đảo nổi.
export function taoCotNuocNguoc(x, z, cao) {
	const g = new THREE.CylinderGeometry(2.3, 4.6, cao, 48, 90, true);
	const p = g.attributes.position;
	for (let i = 0; i < p.count; i++) {
		const y = p.getY(i);
		const t = (y + cao / 2) / cao;
		const phinh = 1 + 0.5 * Math.exp(-t * 12) + 0.25 * Math.sin(t * 9.0) * (1 - t);
		p.setX(i, p.getX(i) * phinh); p.setZ(i, p.getZ(i) * phinh);
	}
	g.translate(0, cao / 2, 0);
	g.computeVertexNormals();
	const m = new THREE.Mesh(g, chatLieuDong(true));
	m.position.set(x, 0, z);
	m.renderOrder = 3;
	return m;
}

// Mưa ngược: giọt sáng bay lên, kèm gợn tròn trên mặt nước nơi giọt bứt ra.
export function taoMuaNguoc(soGan, soXa) {
	const tong = soGan + soXa;
	const nn = taoNgauNhien(55);
	const goc = new Float32Array(tong * 2), pha = new Float32Array(tong), toc = new Float32Array(tong), co = new Float32Array(tong);
	for (let i = 0; i < tong; i++) {
		if (i < soGan) { goc[i * 2] = nn.khoang(-90, 90); goc[i * 2 + 1] = nn.khoang(-150, 45); }
		else { goc[i * 2] = nn.khoang(-320, 320); goc[i * 2 + 1] = nn.khoang(-520, -60); }
		pha[i] = nn(); toc[i] = nn.khoang(2.2, 6.5); co[i] = nn.khoang(0.35, 0.9);
	}
	const H = 85;
	const geo = new THREE.InstancedBufferGeometry();
	const q = new THREE.PlaneGeometry(1, 1);
	geo.index = q.index; geo.attributes.position = q.attributes.position; geo.attributes.uv = q.attributes.uv;
	geo.setAttribute('aGoc', new THREE.InstancedBufferAttribute(goc, 2));
	geo.setAttribute('aPha', new THREE.InstancedBufferAttribute(pha, 1));
	geo.setAttribute('aToc', new THREE.InstancedBufferAttribute(toc, 1));
	geo.setAttribute('aCo', new THREE.InstancedBufferAttribute(co, 1));
	geo.instanceCount = tong;
	const mat = new THREE.ShaderMaterial({
		uniforms: Object.assign({}, CHUNG),
		vertexShader: /* glsl */`
			uniform float uTime;
			attribute vec2 aGoc; attribute float aPha; attribute float aToc; attribute float aCo;
			varying vec2 vUv; varying float vY; varying float vXa; varying float vHat; varying float vMong;
			void main(){
				float H = ${H.toFixed(1)};
				float y = mod(aPha * H + uTime * aToc, H);
				vec3 p = vec3(aGoc.x + sin(uTime * 0.3 + aPha * 30.0) * y * 0.03, y, aGoc.y);
				vec3 toi = cameraPosition - p;
				vec3 phai = normalize(vec3(toi.z, 0.0, -toi.x));
				float dai = aCo * (2.0 + aToc * 0.55);
				float kc = length(toi);
				float day = max(aCo * 0.07, kc * 0.0021);
				vMong = clamp(aCo * 0.07 / day, 0.15, 1.0);
				vec3 w = p + phai * position.x * day + vec3(0.0, 1.0, 0.0) * position.y * dai;
				vUv = uv; vY = y / H; vXa = kc; vHat = aPha;
				gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
			}`,
		fragmentShader: /* glsl */`
			uniform vec3 uSunCol; uniform float uDem; uniform float uTime;
			varying vec2 vUv; varying float vY; varying float vXa; varying float vHat; varying float vMong;
			void main(){
				float ngang = 1.0 - abs(vUv.x * 2.0 - 1.0);
				float doc = pow(vUv.y, 1.6);
				float a = ngang * ngang * doc;
				a *= smoothstep(0.0, 0.04, vY) * (1.0 - smoothstep(0.55, 1.0, vY));
				a *= exp(-vXa * 0.0035);
				float nhap = 0.75 + 0.25 * sin(uTime * 9.0 + vHat * 60.0);
				a *= vMong;
				vec3 vang = uSunCol * vec3(1.25, 1.0, 0.8) * 3.0;
				vec3 lam = vec3(0.3, 2.4, 2.2);
				vec3 c = mix(mix(vang, lam, 0.45), lam * 1.6, uDem) * nhap;
				gl_FragColor = vec4(c, a);
			}`,
		transparent: true, depthWrite: false, blending: THREE.AdditiveBlending
	});
	const mua = new THREE.Mesh(geo, mat);
	mua.frustumCulled = false;
	mua.renderOrder = 5;

	// Gợn tròn: chỉ cho giọt ở gần (đỡ tốn).
	const geoG = new THREE.InstancedBufferGeometry();
	const q2 = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
	geoG.index = q2.index; geoG.attributes.position = q2.attributes.position; geoG.attributes.uv = q2.attributes.uv;
	geoG.setAttribute('aGoc', geo.attributes.aGoc);
	geoG.setAttribute('aPha', geo.attributes.aPha);
	geoG.setAttribute('aToc', geo.attributes.aToc);
	geoG.instanceCount = soGan;
	const matG = new THREE.ShaderMaterial({
		uniforms: Object.assign({}, CHUNG),
		vertexShader: /* glsl */`
			uniform float uTime;
			attribute vec2 aGoc; attribute float aPha; attribute float aToc;
			varying vec2 vUv; varying float vTuoi;
			void main(){
				float H = ${H.toFixed(1)};
				float chuKy = H / aToc;
				float tuoi = fract((aPha * H + uTime * aToc) / H) * chuKy;
				vTuoi = tuoi;
				vec3 w = vec3(aGoc.x, 0.08, aGoc.y) + position * 4.0;
				vUv = uv;
				gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
			}`,
		fragmentShader: /* glsl */`
			uniform vec3 uSunCol; uniform float uDem;
			varying vec2 vUv; varying float vTuoi;
			void main(){
				if (vTuoi > 2.2) discard;
				float r = length(vUv * 2.0 - 1.0);
				float bk = vTuoi * 0.55 + 0.05;
				float vong = smoothstep(0.06, 0.0, abs(r - bk)) + 0.5 * smoothstep(0.05, 0.0, abs(r - bk * 0.6));
				float a = vong * (1.0 - vTuoi / 2.2) * step(r, 1.0);
				vec3 c = mix(uSunCol * 0.9, vec3(0.3, 1.3, 1.25), 0.3 + 0.7 * uDem);
				gl_FragColor = vec4(c * 0.7, a);
			}`,
		transparent: true, depthWrite: false, blending: THREE.AdditiveBlending
	});
	const gon = new THREE.Mesh(geoG, matG);
	gon.frustumCulled = false;
	gon.renderOrder = 4;
	return { mua, gon };
}

// Hơi sương: các mảng mây mờ (ảnh mây CC0) trôi chậm ở chân thác, chân cột nước và mặt vịnh.
export function taoHoiSuong(anhMay, diem) {
	const nhom = new THREE.Group();
	const nn = taoNgauNhien(77);
	for (const d of diem) {
		const m = new THREE.SpriteMaterial({ map: anhMay, color: d.mau || 0xffffff, transparent: true, opacity: d.do || 0.35, depthWrite: false, fog: true });
		const s = new THREE.Sprite(m);
		s.position.set(d.x, d.y, d.z);
		s.scale.set(d.co, d.co * (d.det || 0.55), 1);
		s.material.rotation = nn() * Math.PI * 2;
		s.userData = { goc: s.position.clone(), toc: nn.khoang(0.05, 0.2), pha: nn() * 10, quay: nn.khoang(-0.03, 0.03), doGoc: m.opacity };
		s.renderOrder = 6;
		nhom.add(s);
	}
	nhom.userData.capNhat = (t) => {
		for (const s of nhom.children) {
			const u = s.userData;
			s.position.x = u.goc.x + Math.sin(t * u.toc + u.pha) * 3;
			s.position.y = u.goc.y + Math.sin(t * u.toc * 0.7 + u.pha) * 0.8;
			s.material.rotation += u.quay * 0.016;
		}
	};
	return nhom;
}
