// Cột đá vôi (kiểu vịnh đá vôi): hình dựng từ nhiễu, chất liệu đá vẽ bằng shader
// (tầng đá, vệt nước chảy, rêu trên mặt hướng lên, vùng ướt sát mặt nước, gồ ghề nhỏ).
import * as THREE from 'three';
import { NHIEU, fbm3, taoNgauNhien, GLSL_NHIEU, CHUNG, ghepDinh } from './chung.js';

const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

// Bán kính cột tại góc theta, độ cao y. Dùng chung cho hình cột và vòng bọt quanh chân cột.
export function banKinhCot(c, theta, y) {
	const t = Math.min(1, Math.max(0, (y - c.day) / (c.cao - c.day)));
	const nx = Math.cos(theta), nz = Math.sin(theta);
	const px = nx * c.r0 + c.ox, pz = nz * c.r0 + c.oz;
	const lon = fbm3(px * 0.03, y * 0.018 + c.oy, pz * 0.03, 3);
	const ranh = Math.pow(1 - Math.abs(NHIEU.noise3d(px * 0.2, y * 0.01, pz * 0.2)), 7);
	const ranh2 = Math.pow(1 - Math.abs(NHIEU.noise3d(px * 0.45 + 3, y * 0.02, pz * 0.45)), 9);
	const go = NHIEU.noise3d(px * 0.06, y * 0.12, pz * 0.06);
	const ke = Math.max(0, go) * 0.07;
	const nho = fbm3(px * 0.22, y * 0.22, pz * 0.22, 2);
	const dang = 1 - 0.22 * t * t + c.phinh * Math.sin(Math.PI * Math.min(1, t * 1.05));
	const khiaNuoc = 1 - 0.13 * Math.exp(-Math.pow((y - 0.9) / 1.7, 2));
	let r = c.r0 * dang * (1 + 0.3 * lon + ke) * khiaNuoc;
	r -= c.r0 * (0.075 * ranh + 0.04 * ranh2);
	r += c.r0 * 0.025 * nho;
	const ao = Math.max(0.28, Math.min(1, 1 - 0.75 * ranh - 0.45 * ranh2 - 0.3 * Math.max(0, -nho) - 0.35 * (1 - khiaNuoc) * 4 + 0.2 * ke * 10));
	return { r, ao };
}

export function taoThongSoCot(o) {
	const nn = taoNgauNhien(o.hat || 1);
	return Object.assign({
		day: -7, phinh: nn.khoang(-0.06, 0.16),
		ox: nn.khoang(-500, 500), oy: nn.khoang(-50, 50), oz: nn.khoang(-500, 500),
		ngaX: nn.khoang(-0.08, 0.08), ngaZ: nn.khoang(-0.08, 0.08),
		chop: nn.khoang(0.25, 0.45)
	}, o);
}

// Dựng hình cột. Trả về geometry (toạ độ thế giới) + điểm trên đỉnh (để trồng cây) + điểm mép (dây leo).
export function taoCotDa(c) {
	const gan = c.chiTiet !== false;
	const R = gan ? 132 : 56;
	const buoc = gan ? 0.75 : 2.2;
	const H = Math.max(10, Math.round((c.cao - c.day) / buoc));
	const C = gan ? 16 : 7;
	const vi = [], ao = [];
	const tamX = y => c.x + c.ngaX * Math.pow(Math.max(0, y) / c.cao, 2) * c.r0 * 2.2;
	const tamZ = y => c.z + c.ngaZ * Math.pow(Math.max(0, y) / c.cao, 2) * c.r0 * 2.2;
	const vienTren = [];
	for (let j = 0; j <= H; j++) {
		const y = c.day + (c.cao - c.day) * j / H;
		for (let i = 0; i < R; i++) {
			const th = i / R * Math.PI * 2;
			const { r, ao: a } = banKinhCot(c, th, y);
			vi.push(tamX(y) + Math.cos(th) * r, y, tamZ(y) + Math.sin(th) * r);
			ao.push(a);
			if (j === H) vienTren.push(r);
		}
	}
	// Chóp: các vòng thu nhỏ dần, nâng lên, gồ ghề.
	const capH = c.r0 * c.chop;
	for (let k = 1; k <= C; k++) {
		const phi = k / (C + 1) * Math.PI / 2;
		for (let i = 0; i < R; i++) {
			const th = i / R * Math.PI * 2;
			const rr = vienTren[i] * Math.cos(phi);
			const px = Math.cos(th) * rr, pz = Math.sin(th) * rr;
			const gg = fbm3((px + c.ox) * 0.08, c.oy, (pz + c.oz) * 0.08, 3);
			const y = c.cao + capH * Math.sin(phi) * (0.75 + 0.5 * gg) + c.r0 * 0.05 * NHIEU.noise3d(px * 0.3, 7, pz * 0.3);
			vi.push(tamX(c.cao) + px, y, tamZ(c.cao) + pz);
			ao.push(0.85 + 0.15 * gg);
		}
	}
	vi.push(tamX(c.cao), c.cao + capH * (0.85 + 0.3 * fbm3(c.ox * 0.08, c.oy, c.oz * 0.08, 2)), tamZ(c.cao));
	ao.push(1);
	const tam = vi.length / 3 - 1;
	const chiMuc = [];
	const hang = H + C;
	for (let j = 0; j < hang; j++) {
		for (let i = 0; i < R; i++) {
			const a = j * R + i, b = j * R + (i + 1) % R, cc = (j + 1) * R + i, d = (j + 1) * R + (i + 1) % R;
			chiMuc.push(a, cc, b, b, cc, d);
		}
	}
	for (let i = 0; i < R; i++) chiMuc.push(hang * R + i, tam, hang * R + (i + 1) % R);
	const g = new THREE.BufferGeometry();
	g.setAttribute('position', new THREE.Float32BufferAttribute(vi, 3));
	g.setAttribute('aAO', new THREE.Float32BufferAttribute(ao, 1));
	g.setIndex(chiMuc);
	g.computeVertexNormals();
	g.computeBoundingSphere();
	// Điểm trồng cây (mặt hướng lên) và điểm treo dây leo (mép gần đỉnh).
	const p = g.attributes.position, n = g.attributes.normal;
	const dinh = [], mep = [];
	for (let v = 0; v < p.count; v++) {
		const ny = n.getY(v), y = p.getY(v);
		if (ny > 0.62 && y > 3) dinh.push([p.getX(v), y, p.getZ(v), ny]);
		else if (y > c.cao - c.r0 * 0.5 && y < c.cao + 1 && Math.abs(ny) < 0.35) mep.push([p.getX(v), y, p.getZ(v), n.getX(v), n.getZ(v)]);
	}
	return { hinh: g, dinh, mep };
}

// Chất liệu đá dùng chung (cột đá, đảo nổi, đá ven bờ, khối đá của cầu và tháp).
export function taoChatLieuDa(o = {}) {
	const m = new THREE.MeshStandardMaterial({ color: o.mau || 0xffffff, roughness: 0.9, metalness: 0 });
	m.defines = m.defines || {};
	if (o.coAO !== false) m.defines.DA_AO = '';
	if (o.gach) m.defines.DA_GACH = '';
	m.defines.DA_REU = o.reu === undefined ? '1.0' : String(o.reu.toFixed ? o.reu.toFixed(2) : o.reu);
	m.envMapIntensity = 0.55;
	m.onBeforeCompile = (s) => {
		Object.assign(s.uniforms, CHUNG);
		s.vertexShader = s.vertexShader
			.replace('#include <common>', `#include <common>
				#ifdef DA_AO
				attribute float aAO;
				#endif
				varying float vAO; varying vec3 vWPos; varying vec3 vWNor;`)
			.replace('#include <project_vertex>', `#include <project_vertex>
				{
					mat4 daM = modelMatrix;
					#ifdef USE_INSTANCING
					daM = modelMatrix * instanceMatrix;
					#endif
					vWPos = (daM * vec4(transformed, 1.0)).xyz;
					vWNor = normalize(mat3(daM) * objectNormal);
					#ifdef DA_AO
					vAO = aAO;
					#else
					vAO = 1.0;
					#endif
				}`);
		s.fragmentShader = s.fragmentShader
			.replace('#include <common>', `#include <common>
				varying float vAO; varying vec3 vWPos; varying vec3 vWNor;
				uniform float uTime; uniform float uDem; uniform float uPhanChieu;
				${GLSL_NHIEU}
				// fbm 4 tầng có tầng cao mờ dần theo khoảng cách: ở xa, tầng nhỏ chỉ còn nhỏ hơn một điểm ảnh
				// nên bỏ được mà không đổi hình. Trọng số mờ dần liên tục nên không có đường ranh.
				float da_fbm4(vec3 p, float w3, float w4){
					float s = 0.5 * nh_noise(p);
					p = p * 2.03 + vec3(1.7, 9.2, 3.1);
					s += 0.25 * nh_noise(p);
					p = p * 2.03 + vec3(1.7, 9.2, 3.1);
					if (w3 > 0.0) s += 0.125 * w3 * nh_noise(p);
					p = p * 2.03 + vec3(1.7, 9.2, 3.1);
					if (w4 > 0.0) s += 0.0625 * w4 * nh_noise(p);
					return s;
				}`)
			.replace('#include <map_fragment>', `
				vec3 wp = vWPos;
				vec3 wn = normalize(vWNor);
				float daDist = length(wp - cameraPosition);
				float daLod = clamp(1.0 - daDist / 300.0, 0.0, 1.0);
				// re = 1 khi đang vẽ ảnh phản chiếu nước: dùng ít tầng nhiễu (ảnh đó bị sóng làm nhoè)
				float re = uPhanChieu;
				float n1 = da_fbm4(wp * 0.045, re > 0.5 ? 0.0 : (1.0-smoothstep(450.0,700.0,daDist)), re > 0.5 ? 0.0 : (1.0-smoothstep(200.0,320.0,daDist)));
				float n2 = nh_noise(wp * vec3(0.42, 0.045, 0.42));
				float strata = smoothstep(0.25, 0.95, sin(wp.y * 1.15 + n1 * 7.0) * 0.5 + 0.5);
				vec3 cDa = mix(vec3(0.13, 0.125, 0.115), vec3(0.31, 0.285, 0.24), clamp(n1 * 0.9 + 0.5, 0.0, 1.0));
				cDa *= 0.82 + 0.22 * strata;
				float vet = smoothstep(0.0, 0.42, n2);
				cDa = mix(cDa, cDa * vec3(0.42, 0.44, 0.48), vet * 0.75);
				float sat = smoothstep(0.32, 0.62, nh_noise(wp * vec3(0.22, 0.04, 0.22) + 11.0));
				cDa = mix(cDa, vec3(0.36, 0.17, 0.06), sat * 0.32);
				float dom = (daDist < 320.0 && re < 0.5) ? smoothstep(0.55, 0.72, nh_noise(wp * 0.9 + 5.0) * 0.5 + 0.5) * smoothstep(320.0, 220.0, daDist) : 0.0;
				cDa = mix(cDa, vec3(0.55, 0.52, 0.42), dom * 0.25 * (1.0 - vet));
				#ifdef DA_GACH
				{
					// mạch vữa giữa các khối đá xây
					float hangGach = wp.y / 0.62;
					float lech = mod(floor(hangGach), 2.0) * 0.5;
					float goc = uTamGach.z > 0.0 ? atan(wp.z - uTamGach.y, wp.x - uTamGach.x) * uTamGach.z / 1.25 : wp.x / 1.25;
					vec2 o = vec2(fract(goc + lech), fract(hangGach));
					float mach = min(min(o.x, 1.0 - o.x) * 1.25 / 0.07, min(o.y, 1.0 - o.y) * 0.62 / 0.05);
					float mo = clamp(length(fwidth(vec2(goc, hangGach))) * 3.0, 0.0, 1.0);
					float vua = mix(1.0 - smoothstep(0.6, 1.0, mach), 0.12, mo);
					float khoi = nh_hash12(floor(vec2(goc + lech, hangGach)));
					cDa *= mix(0.8 + 0.4 * khoi, 1.0, mo);
					cDa = mix(cDa, vec3(0.12, 0.11, 0.1), vua * 0.8);
				}
				#endif
				float reu = DA_REU * smoothstep(0.3, 0.72, wn.y + 0.45 * n1 + (daDist < 400.0 && re < 0.5 ? 0.12 * smoothstep(400.0, 300.0, daDist) * nh_noise(wp * 0.8) : 0.0));
				vec3 cReu = mix(vec3(0.045, 0.085, 0.02), vec3(0.15, 0.21, 0.045), clamp(nh_noise(wp * 0.35) * 0.6 + 0.5, 0.0, 1.0));
				float uot = 1.0 - smoothstep(0.3, 2.8, wp.y + 0.6 * n1);
				vec3 cMau = mix(cDa, cReu, reu);
				cMau = mix(cMau, cMau * vec3(0.3, 0.34, 0.29), uot);
				cMau = mix(cMau, vec3(0.03, 0.06, 0.035), uot * (1.0 - smoothstep(-0.4, 0.9, wp.y)) * 0.6);
				cMau *= vAO;
				diffuseColor.rgb *= cMau;
				float daRough = mix(0.86, 0.97, reu);
				daRough = mix(daRough, 0.22, uot);
			`)
			.replace('#include <roughnessmap_fragment>', 'float roughnessFactor = daRough;')
			.replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
				{
					// Độ gồ nhỏ chỉ thấy ở gần: xa hơn 262 đơn vị (hệ số bs gần 0) hoặc trong ảnh phản chiếu thì bỏ.
					// Đạo hàm dFdx/dFdy tính NGOÀI nhánh if để luôn hợp lệ.
					float hb = 0.0;
					if (daDist < 262.0 && re < 0.5) {
						hb = da_fbm4(wp * 0.55, (1.0-smoothstep(120.0,200.0,daDist)), 0.0) * 0.55 + abs(nh_noise(wp * vec3(1.4, 0.22, 1.4))) * 0.35;
						if (daLod > 0.0) hb += nh_noise(wp * 3.7) * 0.05 * daLod;
					}
					float bs = (1.0-smoothstep(8.0,260.0,daDist)) * (1.0 - uot * 0.6);
					vec2 dHdxy = vec2(dFdx(hb), dFdy(hb)) * bs;
					vec3 sX = dFdx(-vViewPosition); vec3 sY = dFdy(-vViewPosition);
					vec3 R1 = cross(sY, normal); vec3 R2 = cross(normal, sX);
					float fDet = dot(sX, R1) * faceDirection;
					vec3 vGrad = sign(fDet) * (dHdxy.x * R1 + dHdxy.y * R2);
					vec3 nMoi = abs(fDet) * normal - vGrad;
					if (dot(nMoi, nMoi) > 1e-20) normal = normalize(nMoi);
				}`);
		if (o.gach) {
			s.uniforms.uTamGach = { value: o.tamGach };
			s.fragmentShader = s.fragmentShader.replace('uniform float uTime;', 'uniform float uTime; uniform vec3 uTamGach;');
		}
	};
	m.customProgramCacheKey = () => 'da' + (o.gach ? 'g' : '') + (o.coAO === false ? 'n' : '') + m.defines.DA_REU;
	return m;
}

// Đá lổn nhổn ven bờ / dưới chân tháp: khối cầu méo bằng nhiễu.
export function taoTangDa(x, y, z, r, hat, dep = 0.6) {
	const g = ghepDinh(new THREE.IcosahedronGeometry(r, 5));
	const p = g.attributes.position;
	const ao = new Float32Array(p.count);
	const v = new THREE.Vector3();
	for (let i = 0; i < p.count; i++) {
		v.fromBufferAttribute(p, i).normalize();
		const n = fbm3(v.x * 1.3 + hat, v.y * 1.3, v.z * 1.3 - hat, 4);
		const ridge = Math.pow(1 - Math.abs(NHIEU.noise3d(v.x * 3 + hat, v.y * 3, v.z * 3)), 5);
		const k = r * (1 + 0.38 * n - 0.06 * ridge);
		v.multiplyScalar(k);
		v.y *= v.y > 0 ? dep : 0.9;
		p.setXYZ(i, v.x + x, v.y + y, v.z + z);
		ao[i] = Math.max(0.35, Math.min(1, 0.8 + n * 0.6 - ridge * 0.4));
	}
	g.setAttribute('aAO', new THREE.BufferAttribute(ao, 1));
	g.computeVertexNormals();
	return g;
}
