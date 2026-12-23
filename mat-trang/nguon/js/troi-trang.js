// Bầu trời nhìn từ Mặt Trăng: sao thật (danh mục Hipparcos), dải Ngân Hà đúng vị trí so với sao,
// Trái Đất có mây, biển phản nắng, quầng khí quyển, đèn thành phố ở nửa đêm (vẽ từ dân số thật); ảnh môi trường cho kim loại. Nguồn: GHI-CONG.md.
import * as THREE from 'three';
import { GLSL_NHIEU, taoNgauNhien } from './chung.js';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import { SAO } from '../tai-nguyen/sao.js';
import { ANH_NGAY, ANH_GOP } from '../tai-nguyen/trai-dat.js';

const V = THREE.Vector3, RAD = Math.PI / 180;
// phương vị (0 = trước mặt, dương = sang phải), độ cao trên chân trời -> hướng
export const huongTu = (pv, cao) => new V(Math.sin(pv * RAD) * Math.cos(cao * RAD), Math.sin(cao * RAD), -Math.cos(pv * RAD) * Math.cos(cao * RAD));
// xích kinh, xích vĩ (độ) -> hướng trong hệ xích đạo (y = cực bắc trời)
const xichDao = (ra, dec) => new V(Math.cos(dec * RAD) * Math.cos(ra * RAD), Math.sin(dec * RAD), -Math.cos(dec * RAD) * Math.sin(ra * RAD));

// Xoay bầu trời sao để dải Ngân Hà vắt chéo khung hình đầu tiên.
const CUC_NH = xichDao(192.859, 27.128), TAM_NH = xichDao(266.405, -28.936);
function phepXoayTroi() {
	const a = huongTu(64, 3), b = huongTu(-28, 50);
	const cuc = new V().crossVectors(a, b).normalize();
	const tam = a.clone().lerp(b, 0.3); tam.addScaledVector(cuc, -tam.dot(cuc)).normalize();
	const goc = new THREE.Matrix4().makeBasis(TAM_NH.clone().addScaledVector(CUC_NH, -TAM_NH.dot(CUC_NH)).normalize(), CUC_NH, new V().crossVectors(TAM_NH.clone().addScaledVector(CUC_NH, -TAM_NH.dot(CUC_NH)).normalize(), CUC_NH));
	const dich = new THREE.Matrix4().makeBasis(tam, cuc, new V().crossVectors(tam, cuc));
	return { m: dich.multiply(goc.transpose()), cuc, tam };
}

// Vật ở "vô cực": chỉ xoay theo máy quay, không dời theo; luôn nằm sau mọi vật dưới đất.
const VE_VO_CUC = (viTri, sau) => `vec4 pc = projectionMatrix * vec4(mat3(viewMatrix) * (${viTri}), 1.0); gl_Position = vec4(pc.xy, pc.w * ${sau}, pc.w);`;

const mauSao = bv => { // chỉ số màu B-V -> màu (xanh lam nóng … cam nguội), xấp xỉ
	const t = Math.max(-0.35, Math.min(1.9, bv));
	const c = new THREE.Color();
	if (t < 0.4) c.setRGB(0.66 + 0.34 * (t + 0.35) / 0.75, 0.78 + 0.2 * (t + 0.35) / 0.75, 1.0);
	else c.setRGB(1.0, 0.98 - 0.32 * (t - 0.4) / 1.5, 1.0 - 0.66 * (t - 0.4) / 1.5);
	return c;
};

export function taoTroiTrang(renderer, chatLuong) {
	const xoay = phepXoayTroi();
	const nhom = new THREE.Group();
	const U = {
		uDinh: { value: new THREE.Color() }, uChan: { value: new THREE.Color() }, uNganHa: { value: 1 }, uTinhVan: { value: 0 },
		uTV1: { value: new THREE.Color() }, uTV2: { value: new THREE.Color() }, uQuang: { value: new THREE.Color() }, uQuangRong: { value: 6 },
		uSun: { value: new V(0, 1, 0) }, uCuc: { value: xoay.cuc }, uTam: { value: xoay.tam }
	};
	// ---- nền trời: tính một lần vào ảnh toàn cảnh, sau đó chỉ đọc lại ----
	const W = chatLuong === 'thap' ? 2048 : 4096;
	const rt = new THREE.WebGLRenderTarget(W, W / 2, { type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter });
	rt.texture.wrapS = THREE.RepeatWrapping;
	const quadNen = new FullScreenQuad(new THREE.ShaderMaterial({
		uniforms: U,
		vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
		fragmentShader: /* glsl */`
			varying vec2 vUv;
			uniform vec3 uDinh, uChan, uTV1, uTV2, uQuang, uSun, uCuc, uTam; uniform float uNganHa, uTinhVan, uQuangRong;
			${GLSL_NHIEU}
			void main(){
				float la = (vUv.y - 0.5) * 3.14159265, lo = (vUv.x - 0.5) * 6.2831853;
				vec3 d = vec3(sin(lo) * cos(la), sin(la), -cos(lo) * cos(la));
				vec3 c = mix(uChan, uDinh, pow(clamp(d.y, 0.0, 1.0), 0.45));
				// dải Ngân Hà: sáng và rộng về phía tâm thiên hà, có dải bụi tối cắt giữa
				float sb = clamp(dot(d, uCuc), -1.0, 1.0), b = asin(sb);
				vec3 dp = normalize(d - uCuc * sb);
				float tam = 0.5 + 0.5 * dot(dp, uTam);
				float n1 = nh_fbm(d * 4.2 + 3.0, 6), n2 = nh_fbm(d * 10.0 + 1.3 * n1, 6), n3 = nh_fbm(d * 27.0, 6);
				float n4 = nh_fbm(d * 61.0, 5);
				float rong = mix(0.075, 0.135, tam * tam * tam);
				float bb = b + 0.03 * n1;
				float t0 = abs(bb) / rong;
				float bang = exp(-pow(t0, 1.6) * 1.1);
				float hat = max(0.0, 1.0 + 0.55 * n1 + 0.75 * n2 + 0.65 * n3 + 0.55 * n4);
				// bụi tối: sợi mảnh nằm gần mặt phẳng dải
				float bui = smoothstep(0.9, 0.0, t0 + 0.6 * n1) * smoothstep(0.35, 1.0, 1.0 - abs(n2 * 1.5 + n3 * 0.7)) * (0.4 + 0.6 * tam);
				vec3 mNH = mix(vec3(0.34, 0.42, 1.0), vec3(1.0, 0.70, 0.62), clamp(exp(-t0 * 1.8) * (0.15 + 0.85 * pow(tam, 4.0)), 0.0, 1.0));
				c += mNH * bang * (0.26 + 0.95 * pow(tam, 4.0)) * hat * hat * (1.0 - 0.72 * bui) * uNganHa;
				c += vec3(1.0, 0.22, 0.46) * smoothstep(0.20, 0.42, n3 + 0.35 * n2) * bang * 0.35 * uNganHa * uTinhVan;
				// mây tinh vân nhiều màu (kiểu kỳ ảo)
				float t1 = smoothstep(-0.05, 0.42, nh_fbm(d * 2.1 + vec3(5.0, 1.0, 9.0) + 0.6 * n1, 6));
				float t2 = smoothstep(-0.05, 0.45, nh_fbm(d * 2.7 + vec3(-3.0, 7.0, 2.0) - 0.5 * n1, 6));
				float gan = 0.22 + 0.9 * exp(-pow(abs(b) / 0.42, 2.0));
				c += (uTV1 * t1 + uTV2 * t2) * gan * (0.7 + 0.8 * n2 + 0.6 * n3) * uTinhVan * (1.0 - 0.5 * bui * bang);
				// quầng sáng sát chân trời về phía mặt trời
				float q = max(dot(normalize(vec3(d.x, 0.0, d.z)), normalize(vec3(uSun.x, 0.0, uSun.z))), 0.0);
				c += uQuang * exp(-max(d.y, 0.0) * uQuangRong) * (0.18 + 0.82 * pow(q, 2.5));
				gl_FragColor = vec4(max(c, vec3(0.0)), 1.0);
			}`,
		depthTest: false, depthWrite: false
	}));
	const vomNen = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), new THREE.ShaderMaterial({
		uniforms: { tNen: { value: rt.texture } },
		vertexShader: `varying vec3 vD; void main(){ vD = position; ${VE_VO_CUC('position * 100.0', '0.9999999')} }`,
		fragmentShader: /* glsl */`
			uniform sampler2D tNen; varying vec3 vD;
			void main(){
				vec3 d = normalize(vD);
				vec2 uv = vec2(atan(d.x, -d.z) / 6.2831853 + 0.5, asin(clamp(d.y, -1.0, 1.0)) / 3.14159265 + 0.5);
				gl_FragColor = vec4(textureLod(tNen, uv, 0.0).rgb, 1.0);
			}`,
		side: THREE.BackSide, depthWrite: false
	}));
	vomNen.frustumCulled = false; vomNen.renderOrder = -10;
	nhom.add(vomNen);

	// ---- sao ----
	const tho = Uint8Array.from(atob(SAO), c => c.charCodeAt(0)), dv = new DataView(tho.buffer);
	const vt = [], ma = [], co = [];
	const so = tho.length / 6;
	for (let i = 0; i < so; i++) {
		const d = xichDao(dv.getInt16(i * 6, true) / 32767 * 180, dv.getInt16(i * 6 + 2, true) / 32767 * 90).applyMatrix4(xoay.m);
		const m = dv.getInt8(i * 6 + 4) / 18, c = mauSao(dv.getInt8(i * 6 + 5) / 50);
		vt.push(d.x, d.y, d.z); ma.push(c.r, c.g, c.b); co.push(Math.pow(10, -0.4 * (m - 6) * 0.5)); // nén dải sáng cho hợp màn hình
	}
	// sao mờ hơn cấp 6: rải thêm bằng số ngẫu nhiên, dày hơn dọc dải Ngân Hà
	const nn = taoNgauNhien(606), them = chatLuong === 'thap' ? 3000 : 17000;
	for (let i = 0; i < them; i++) {
		const d = new V(nn() * 2 - 1, nn() * 2 - 1, nn() * 2 - 1);
		if (d.lengthSq() > 1 || d.lengthSq() < 0.05) { i--; continue; }
		d.normalize();
		if (nn() < 0.62) { d.addScaledVector(xoay.cuc, -d.dot(xoay.cuc) * 1 - 0.42 * Math.pow(nn(), 2)).normalize(); }
		const c = mauSao(nn.khoang(-0.2, 1.4));
		vt.push(d.x, d.y, d.z); ma.push(c.r, c.g, c.b); co.push(0.16 + 0.75 * Math.pow(nn(), 2.2));
	}
	const gSao = new THREE.BufferGeometry();
	gSao.setAttribute('position', new THREE.Float32BufferAttribute(vt, 3));
	gSao.setAttribute('aMau', new THREE.Float32BufferAttribute(ma, 3));
	gSao.setAttribute('aCo', new THREE.Float32BufferAttribute(co, 1));
	const uSao = { uManh: { value: 1 }, uPx: { value: 1 }, uMauDam: { value: 0.4 } };
	const sao = new THREE.Points(gSao, new THREE.ShaderMaterial({
		uniforms: uSao,
		vertexShader: /* glsl */`
			attribute vec3 aMau; attribute float aCo; uniform float uPx, uManh, uMauDam; varying vec3 vC; varying float vB;
			void main(){
				${VE_VO_CUC('position * 100.0', '0.9999999')}
				float s = 1.25 + 0.55 * sqrt(aCo);
				gl_PointSize = s * uPx * 1.6;
				vB = aCo;
				vC = mix(vec3(1.0), aMau, uMauDam) * aCo * uManh * 0.34;
			}`,
		fragmentShader: /* glsl */`
			varying vec3 vC; varying float vB;
			void main(){
				vec2 q = gl_PointCoord * 2.0 - 1.0; float r2 = dot(q, q);
				float a = exp(-r2 * 5.0) + exp(-r2 * 1.6) * 0.10 * min(vB, 6.0) * 0.4;
				gl_FragColor = vec4(vC * a * step(r2, 1.0), 1.0);
			}`,
		blending: THREE.AdditiveBlending, transparent: true, depthWrite: false
	}));
	sao.frustumCulled = false; sao.renderOrder = -9;
	nhom.add(sao);

	// ---- Trái Đất ----
	const nap = (url, sRGB) => new Promise((ok, hong) => new THREE.TextureLoader().load(url, t => {
		if (sRGB) t.colorSpace = THREE.SRGBColorSpace;
		t.wrapS = THREE.RepeatWrapping; t.anisotropy = 8; ok(t);
	}, undefined, hong));
	const uDat = {
		tNgay: { value: null }, tGop: { value: null }, uSun: U.uSun, uTamTD: { value: new V() }, uBk: { value: 1 },
		uSang: { value: 1 }, uKhi: { value: new THREE.Color(0.3, 0.55, 1.0) }, uDam: { value: 1 }, uQuangTD: { value: 1 }, uMay: { value: 0 }, uNenDem: { value: new THREE.Color(0.006, 0.010, 0.022) }, uRang: { value: 1 }
	};
	const traiDat = new THREE.Mesh(new THREE.SphereGeometry(1, 128, 96), new THREE.ShaderMaterial({
		uniforms: uDat,
		vertexShader: /* glsl */`
			uniform vec3 uTamTD; uniform float uBk; varying vec3 vN, vR; varying vec2 vUv;
			void main(){
				vUv = uv; vN = normalize(mat3(modelMatrix) * normal); vR = uTamTD + mat3(modelMatrix) * position * uBk;
				${VE_VO_CUC('vR', '0.99999')}
			}`,
		fragmentShader: /* glsl */`
			uniform sampler2D tNgay, tGop; uniform vec3 uSun, uKhi, uNenDem; uniform float uSang, uDam, uMay, uRang;
			varying vec3 vN, vR; varying vec2 vUv;
			void main(){
				vec3 N = normalize(vN), E = normalize(-vR);
				float nl = dot(N, uSun), nv = max(dot(N, E), 0.0);
				vec3 ngay = texture2D(tNgay, vUv).rgb;
				vec3 gop = texture2D(tGop, vUv).rgb;
				float may = texture2D(tGop, vUv + vec2(uMay, 0.0)).r;
				float bongMay = texture2D(tGop, vUv + vec2(uMay - 0.0035, 0.0)).r;
				may = pow(may, 0.8);
				float d = pow(max(nl, 0.0), 0.8);
				vec3 dat = ngay * 1.5;
				// biển: ảnh gốc tô thềm nông rất sáng, để nguyên thì ra mảng xanh gắt quanh bờ; ở đây chỉ cho sáng dần nhẹ từ khơi vào bờ
				float nong = smoothstep(0.012, 0.17, dot(ngay, vec3(0.2126, 0.7152, 0.0722)));
				dat = mix(dat, mix(vec3(0.011, 0.052, 0.155), vec3(0.030, 0.165, 0.290), nong * 0.6), gop.g * 0.9);
				float l = dot(dat, vec3(0.2126, 0.7152, 0.0722));
				dat = mix(vec3(l), dat, uDam);
				vec3 c = dat * (1.0 - 0.45 * bongMay) * d;
				vec3 H = normalize(uSun + E);
				c += vec3(1.0, 0.93, 0.8) * pow(max(dot(N, H), 0.0), 110.0) * gop.g * (1.0 - may) * 0.20 * smoothstep(0.0, 0.2, nl);
				c = mix(c, vec3(0.97, 0.98, 1.0) * pow(d, 0.85), may * 0.94);
				// viền khí quyển và ráng chỗ giáp ranh ngày đêm
				float vien = pow(1.0 - nv, 2.4);
				float trongNang = smoothstep(-0.22, 0.35, nl);
				c = mix(c, uKhi * (0.12 + 1.25 * d) , vien * 0.82 * trongNang);
				c += uKhi * 0.10 * trongNang * (0.35 + 0.65 * vien);
				c += vec3(0.9, 0.36, 0.15) * exp(-pow((nl - 0.03) / 0.055, 2.0)) * 0.065 * uRang * (0.4 + 0.6 * may);
				float dem = smoothstep(0.04, -0.14, nl);
				float den = max(gop.b - 0.05, 0.0) * 1.05; // đèn thành phố; bỏ phần nền do nén ảnh
				c += mix(vec3(1.0, 0.50, 0.16), vec3(1.0, 0.76, 0.42), den) * pow(den, 1.9) * dem * (1.0 - 0.75 * may) * 0.62;
				c += uNenDem * dem;
				gl_FragColor = vec4(c * uSang, 1.0);
			}`
	}));
	traiDat.frustumCulled = false; traiDat.renderOrder = -7;
	const quang = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
		uniforms: uDat,
		vertexShader: /* glsl */`
			uniform vec3 uTamTD; uniform float uBk; varying vec2 vQ; varying vec3 vPh, vTr;
			void main(){
				vec3 t = normalize(-uTamTD); vPh = normalize(cross(vec3(0.0, 1.0, 0.0), t)); vTr = cross(t, vPh);
				vQ = position.xy * 2.4;
				vec3 r = uTamTD + (vPh * vQ.x + vTr * vQ.y) * uBk;
				${VE_VO_CUC('r', '0.999992')}
			}`,
		fragmentShader: /* glsl */`
			uniform vec3 uSun, uKhi, uTamTD; uniform float uSang, uQuangTD; varying vec2 vQ; varying vec3 vPh, vTr;
			void main(){
				float r = length(vQ); if (r < 0.985 || r > 2.4) discard;
				vec3 t = normalize(-uTamTD);
				vec3 n = normalize(vPh * vQ.x + vTr * vQ.y + t * 0.15);
				float nang = smoothstep(-0.35, 0.55, dot(n, uSun));
				float h = max(r - 1.0, 0.0);
				float a = exp(-h * 42.0) * 0.95 + exp(-h * 11.0) * 0.20 * uQuangTD + exp(-h * 3.4) * 0.055 * uQuangTD;
				a *= smoothstep(2.4, 1.6, r);
				gl_FragColor = vec4(uKhi * a * nang * uSang, 1.0);
			}`,
		blending: THREE.AdditiveBlending, transparent: true, depthWrite: false
	}));
	quang.frustumCulled = false; quang.renderOrder = -8;
	nhom.add(traiDat, quang);

	return {
		nhom, sao, traiDat, U, uSao, uDat, rtNen: rt,
		async tai() { uDat.tNgay.value = await nap(ANH_NGAY, true); uDat.tGop.value = await nap(ANH_GOP, false); },
		// huong: hướng tâm Trái Đất; goc: đường kính nhìn thấy (độ); kinh, vi: kinh độ, vĩ độ ở giữa đĩa; nghieng: nghiêng trục (độ)
		datTraiDat({ huong, goc, kinh = 108, vi = 8, nghieng = 14 }) {
			uDat.uTamTD.value.copy(huong).multiplyScalar(100);
			uDat.uBk.value = 100 * Math.sin(goc / 2 * RAD);
			// hình cầu của three.js: kinh độ 0 nằm ở +x, kinh độ 90 đông ở -z
			const truoc = new V(Math.cos(vi * RAD) * Math.cos(kinh * RAD), Math.sin(vi * RAD), -Math.cos(vi * RAD) * Math.sin(kinh * RAD));
			const bac = new V(0, 1, 0).addScaledVector(truoc, -truoc.y).normalize();
			const A = new THREE.Matrix4().makeBasis(new V().crossVectors(bac, truoc), bac, truoc);
			const toi = huong.clone().negate();
			const tren = new V(0, 1, 0).applyAxisAngle(toi, nghieng * RAD); tren.addScaledVector(toi, -tren.dot(toi)).normalize();
			const B = new THREE.Matrix4().makeBasis(new V().crossVectors(tren, toi), tren, toi);
			traiDat.quaternion.setFromRotationMatrix(B.multiply(A.transpose()));
			traiDat.updateMatrixWorld();
		},
		veNen() {
			const cu = renderer.getRenderTarget();
			renderer.setRenderTarget(rt); quadNen.render(renderer); renderer.setRenderTarget(cu);
		}
	};
}

// Ảnh môi trường để kim loại có cái mà soi: trời, đất sáng nắng, Trái Đất, quầng ấm phía mặt trời.
export function chupMoiTruong(renderer, pmrem, troi, o) {
	const canh = new THREE.Scene();
	const cau = new THREE.Mesh(new THREE.SphereGeometry(50, 64, 48), new THREE.ShaderMaterial({
		uniforms: {
			tNen: { value: troi.rtNen.texture }, uSun: { value: o.mt }, uTD: { value: o.huongTD }, uMauTD: { value: new THREE.Color(...o.mauTD) },
			uMauNang: { value: new THREE.Color(...o.mauNang) }, uDatEnv: { value: new THREE.Color(...o.dat) }, uNenThem: { value: new THREE.Color(...o.nenThem) }, uNhanNen: { value: o.nhanNen }, uNangEnv: { value: o.nangEnv }
		},
		vertexShader: 'varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
		fragmentShader: /* glsl */`
			uniform sampler2D tNen; uniform vec3 uSun, uTD, uMauTD, uMauNang, uDatEnv, uNenThem; uniform float uNhanNen, uNangEnv; varying vec3 vD;
			void main(){
				vec3 d = normalize(vD);
				vec2 uv = vec2(atan(d.x, -d.z) / 6.2831853 + 0.5, asin(clamp(d.y, -1.0, 1.0)) / 3.14159265 + 0.5);
				vec3 c = textureLod(tNen, uv, 0.0).rgb * uNhanNen + uNenThem * (0.35 + 0.65 * pow(1.0 - abs(d.y), 3.0));
				c += uMauTD * smoothstep(0.955, 0.972, dot(d, uTD)) + uMauTD * 0.10 * pow(max(dot(d, uTD), 0.0), 12.0);
				c += uMauNang * uNangEnv * (pow(max(dot(d, uSun), 0.0), 60.0) + 0.10 * pow(max(dot(d, uSun), 0.0), 8.0));
				// đất: sáng hơn ở phía đối diện mặt trời (mặt dốc hứng nắng quay về mình)
				vec3 ds = normalize(vec3(uSun.x, 0.0, uSun.z)); float doi = 0.5 - 0.5 * dot(normalize(vec3(d.x, 1e-4, d.z)), ds);
				vec3 dat = uDatEnv * (0.45 + 0.9 * doi) * mix(1.0, 0.55, smoothstep(-0.2, -1.0, d.y));
				float nui = 0.045 + 0.05 * sin(atan(d.x, -d.z) * 5.0) * sin(atan(d.x, -d.z) * 3.0 + 1.0);
				c = mix(dat, c, smoothstep(nui - 0.015, nui + 0.015, d.y));
				gl_FragColor = vec4(c, 1.0);
			}`,
		side: THREE.BackSide, depthWrite: false
	}));
	canh.add(cau);
	const rt = pmrem.fromScene(canh, 0, 0.1, 100, { size: 512 });
	cau.geometry.dispose(); cau.material.dispose();
	return rt;
}

// Bụi sáng lơ lửng trên hồ và quanh gốc cây (chỉ ở kiểu kỳ ảo).
export function taoBuiSang(so, diem) {
	const nn = taoNgauNhien(4242), vt = [], ng = [];
	for (let i = 0; i < so; i++) { const p = diem(nn, i); vt.push(p.x, p.y, p.z); ng.push(nn(), nn()); }
	const g = new THREE.BufferGeometry();
	g.setAttribute('position', new THREE.Float32BufferAttribute(vt, 3));
	g.setAttribute('aNg', new THREE.Float32BufferAttribute(ng, 2));
	const u = { uTime: { value: 0 }, uManh: { value: 1 }, uCaoPx: { value: 1080 } };
	const m = new THREE.Points(g, new THREE.ShaderMaterial({
		uniforms: u,
		vertexShader: /* glsl */`
			attribute vec2 aNg; uniform float uTime, uCaoPx; varying vec3 vC;
			void main(){
				vec3 p = position + vec3(sin(uTime * 0.13 + aNg.x * 40.0), 0.6 * sin(uTime * 0.21 + aNg.y * 50.0), cos(uTime * 0.11 + aNg.y * 30.0)) * 0.7;
				vec4 mv = viewMatrix * vec4(p, 1.0);
				gl_Position = projectionMatrix * mv;
				gl_PointSize = clamp(uCaoPx * (0.045 + 0.05 * aNg.x) / max(-mv.z, 0.5), 1.5, uCaoPx * 0.012);
				vC = mix(vec3(0.45, 0.8, 1.0), vec3(1.0, 0.82, 0.55), step(0.72, aNg.y)) * (0.35 + 0.65 * pow(0.5 + 0.5 * sin(uTime * (0.6 + aNg.y) + aNg.x * 60.0), 2.0));
			}`,
		fragmentShader: `uniform float uManh; varying vec3 vC; void main(){ vec2 q = gl_PointCoord * 2.0 - 1.0; float r = dot(q, q); if (r > 1.0) discard; gl_FragColor = vec4(vC * (exp(-r * 9.0) * 1.6 + exp(-r * 2.5) * 0.18) * uManh, 1.0); }`,
		blending: THREE.AdditiveBlending, transparent: true, depthWrite: false
	}));
	m.frustumCulled = false; m.userData.u = u;
	return m;
}
