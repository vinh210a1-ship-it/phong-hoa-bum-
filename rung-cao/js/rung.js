// Rừng Đại Thụ: mọi thứ dựng bằng code (không tải mô hình). Đơn vị: mét, trục Y hướng lên.
// Địa hình có suối, cây đại thụ (thân bạnh rễ, vân vỏ, rêu), tán anh đào nhiều lớp, cánh hoa rơi,
// đom đóm, nấm phát sáng, chòi và cầu treo đồng thau, đèn lồng kính, tinh thể hồng ở độ cao 16 m.
import * as THREE from 'three';
import { taoNgauNhien, CHUNG, GLSL_NHIEU, fbm3, gopHinh } from '../../vinh-cao/js/chung.js';

const V = THREE.Vector3;
const smooth = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

// Uniform riêng của rừng (main.js đặt theo kiểu ánh sáng).
export const RUNG = {
  uNangManh: { value: 3 },
  uDomDom: { value: 0 },
  uNen: { value: new THREE.Color(0.2, 0.2, 0.22) },
};

// ---------- Suối và địa hình ----------
// Đường giữa dòng suối (x, z): chảy từ sâu trong rừng ra phía người xem.
const SUOI = [
  [34, -460],
  [20, -330],
  [-2, -230],
  [-20, -150],
  [-17, -100],
  [0, -46],
  [5, -24],
  [5, -4],
  [5, 36],
  [-7, 86],
  [-22, 150],
  [-14, 260],
  [4, 380],
];
export const MUC_NUOC = -0.55;
export function kcSuoi(x, z) {
  let tot = 1e9;
  for (let i = 0; i < SUOI.length - 1; i++) {
    const [ax, az] = SUOI[i],
      [bx, bz] = SUOI[i + 1];
    const dx = bx - ax,
      dz = bz - az;
    const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz)));
    const d = Math.hypot(x - ax - dx * t, z - az - dz * t);
    if (d < tot) tot = d;
  }
  return tot;
}
export function doCao(x, z) {
  const xa = Math.hypot(x - 5, z + 50);
  const go = fbm3(x * 0.011, 0.3, z * 0.011, 4) * 7.5;
  const nho = fbm3(x * 0.06, 4.1, z * 0.06, 2) * 0.6;
  const phang = 0.3 + 0.7 * smooth(35, 150, xa); // khoảng rừng giữa bằng hơn
  let h = go * phang + nho + Math.max(0, xa - 240) * 0.18 + 0.9;
  // lòng suối: rộng 5–7 m, bờ thoải 7 m
  // Hồ giữa vòm rễ, thu dần về con suối phía xa.
  const rong = 5.5 + 1.5 * Math.sin(z * 0.03) + 8.8 * smooth(66, 8, Math.abs(z + 1));
  const d = kcSuoi(x, z);
  const k = smooth(rong + 8, rong, d);
  h = h * (1 - k) + (-1.9 + 0.5 * Math.min(1, d / rong)) * k;
  return h;
}

const GLSL_FBM_LOD = /* glsl */ `
	// fbm 4 tầng, hai tầng nhỏ mờ dần theo khoảng cách (ở xa nhỏ hơn một điểm ảnh nên bỏ được)
	float r_fbm4(vec3 p, float w3, float w4){
		float s = 0.5 * nh_noise(p);
		p = p * 2.03 + vec3(1.7, 9.2, 3.1);
		s += 0.25 * nh_noise(p);
		p = p * 2.03 + vec3(1.7, 9.2, 3.1);
		if (w3 > 0.0) s += 0.125 * w3 * nh_noise(p);
		p = p * 2.03 + vec3(1.7, 9.2, 3.1);
		if (w4 > 0.0) s += 0.0625 * w4 * nh_noise(p);
		return s;
	}`;

// Độ gồ (bump) tính từ "độ cao vân" hb. Đạo hàm dFdx/dFdy luôn gọi ngoài nhánh if.
const GLSL_GO = (hb, bs) => /* glsl */ `
	{
		vec2 dHdxy = vec2(dFdx(${hb}), dFdy(${hb})) * (${bs});
		vec3 sX = dFdx(-vViewPosition); vec3 sY = dFdy(-vViewPosition);
		vec3 R1 = cross(sY, normal); vec3 R2 = cross(normal, sX);
		float fDet = dot(sX, R1) * faceDirection;
		vec3 vGrad = sign(fDet) * (dHdxy.x * R1 + dHdxy.y * R2);
		vec3 nMoi = abs(fDet) * normal - vGrad;
		if (dot(nMoi, nMoi) > 1e-20) normal = normalize(nMoi);
	}`;

// Đất rừng: đất nâu, thảm rêu, lá khô, cánh hoa rụng, bờ suối ẩm.
function taoChatLieuDat() {
  const m = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.95, metalness: 0 });
  m.envMapIntensity = 0.16;
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, CHUNG);
    s.vertexShader = s.vertexShader
      .replace(
        '#include <common>',
        '#include <common>\nattribute float aAO; varying float vAO; varying vec3 vWPos;',
      )
      .replace(
        '#include <project_vertex>',
        '#include <project_vertex>\nvWPos = (modelMatrix * vec4(transformed, 1.0)).xyz; vAO = aAO;',
      );
    s.fragmentShader = s.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
				varying float vAO; varying vec3 vWPos;
				uniform float uPhanChieu;
				${GLSL_NHIEU}
				${GLSL_FBM_LOD}`,
      )
      .replace(
        '#include <map_fragment>',
        `
				vec3 wp = vWPos;
				float dd = length(wp - cameraPosition);
				float re = uPhanChieu;
				float n1 = r_fbm4(wp * 0.07, re > 0.5 ? 0.0 : smoothstep(260.0, 140.0, dd), re > 0.5 ? 0.0 : smoothstep(150.0, 70.0, dd));
				float n2 = nh_noise(wp * 0.021 + 3.0);
				vec3 cDat = mix(vec3(0.055, 0.04, 0.03), vec3(0.15, 0.1, 0.065), clamp(n1 * 0.9 + 0.5, 0.0, 1.0));
				vec3 cReu = mix(vec3(0.03, 0.065, 0.018), vec3(0.12, 0.18, 0.045), clamp(nh_noise(wp * 0.3) * 0.6 + 0.5, 0.0, 1.0));
				float mReu = smoothstep(-0.35, 0.15, n2 + n1 * 0.6);
				vec3 cD = mix(cDat, cReu, mReu);
				float ganD = smoothstep(130.0, 30.0, dd) * (1.0 - re);
				float laD = 0.0;
				if (ganD > 0.0) laD = smoothstep(0.32, 0.6, nh_noise(wp * vec3(1.7, 0.5, 1.7) + 7.0)) * (1.0 - mReu * 0.6) * ganD;
				cD = mix(cD, vec3(0.2, 0.1, 0.045), laD * 0.5);
				// cánh hoa rụng: mảng lớn + đốm nhỏ ở gần (ở xa thành màu hồng trung bình, không nhấp nháy)
				float vungHoa = smoothstep(0.1, 0.55, nh_noise(wp * 0.045 + 11.0) + n1 * 0.4) * 0.8;
				float hD = nh_noise(vec3(wp.xz * 2.4, 3.0));
				float fwD = fwidth(hD) + 0.02;
				float domD = smoothstep(0.26 - fwD, 0.26 + fwD, hD);
				float hoaD = vungHoa * mix(0.3, domD, smoothstep(70.0, 10.0, dd));
				vec3 hongD = mix(vec3(0.62, 0.26, 0.36), vec3(0.8, 0.5, 0.6), nh_noise(wp * 3.1) * 0.5 + 0.5);
				// bờ suối: đất ướt tối, không có hoa
				float uotD = 1.0 - smoothstep(-0.7, 0.4, wp.y);
				cD = mix(cD, hongD, hoaD * 0.8 * (1.0 - uotD));
				cD = mix(cD, cD * vec3(0.35, 0.38, 0.34), uotD);
				cD *= vAO;
				diffuseColor.rgb *= cD;
				float datRough = mix(mix(0.96, 0.82, hoaD), 0.35, uotD);
			`,
      )
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = datRough;')
      .replace(
        '#include <normal_fragment_maps>',
        `#include <normal_fragment_maps>
				float hbDat = 0.0;
				if (dd < 90.0 && re < 0.5) hbDat = nh_noise(wp * 1.3) * 0.3 + nh_noise(wp * 4.1) * 0.1 + laD * 0.15 + domD * 0.04;
				${GLSL_GO('hbDat', 'smoothstep(90.0, 5.0, dd)')}`,
      );
  };
  m.customProgramCacheKey = () => 'datRung';
  return m;
}

export function taoDat(chatLuong, thanCay) {
  const N = chatLuong === 'cao' ? 300 : chatLuong === 'thap' ? 140 : 230;
  const g = new THREE.PlaneGeometry(1100, 1100, N, N).rotateX(-Math.PI / 2);
  g.translate(5, 0, -80);
  const p = g.attributes.position;
  const ao = new Float32Array(p.count);
  for (let i = 0; i < p.count; i++) {
    const u = p.getX(i) - 5,
      b = p.getZ(i) + 80;
    const x = 5 + u * (0.22 + (0.78 * Math.abs(u)) / 550),
      z = -35 + b * (0.22 + (0.78 * Math.abs(b)) / 550);
    p.setX(i, x);
    p.setZ(i, z);
    p.setY(i, doCao(x, z));
    let a = 1;
    for (const t of thanCay) {
      const d = Math.hypot(x - t.x, z - t.z) - t.r0;
      if (d < t.r0 * 6) a *= 1 - 0.5 * Math.exp(-Math.max(d, 0) / (t.r0 * 1.3));
    }
    ao[i] = a;
  }
  g.setAttribute('aAO', new THREE.BufferAttribute(ao, 1));
  g.computeVertexNormals();
  const mesh = new THREE.Mesh(g, taoChatLieuDat());
  mesh.receiveShadow = true;
  return mesh;
}

// ---------- Vỏ cây ----------
// Vân vỏ tính theo toạ độ riêng của thân/cành (aVo: vòng quanh thân và chiều dọc), nên khe nứt luôn chạy dọc thân.
export function taoChatLieuVoCay(o = {}) {
  const m = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.9,
    metalness: 0,
    vertexColors: true,
  });
  m.envMapIntensity = 0.5;
  const reu = (o.reu ?? 1).toFixed(2);
  const ngang = o.ngang ? '1' : '0'; // anh đào: vỏ có các vệt ngang (bì khổng)
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, CHUNG);
    s.vertexShader = s.vertexShader
      .replace(
        '#include <common>',
        '#include <common>\nattribute vec3 aVo; varying vec3 vVo; varying vec3 vWPos; varying vec3 vWNor;',
      )
      .replace(
        '#include <project_vertex>',
        `#include <project_vertex>
				{
					mat4 vm = modelMatrix;
					#ifdef USE_INSTANCING
					vm = modelMatrix * instanceMatrix;
					#endif
					vWPos = (vm * vec4(transformed, 1.0)).xyz;
					vWNor = normalize(mat3(vm) * objectNormal);
					vVo = aVo;
				}`,
      );
    s.fragmentShader = s.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
				varying vec3 vVo; varying vec3 vWPos; varying vec3 vWNor;
				uniform float uPhanChieu;
				${GLSL_NHIEU}
				${GLSL_FBM_LOD}`,
      )
      .replace(
        '#include <map_fragment>',
        `
				vec3 wp = vWPos; vec3 wn = normalize(vWNor);
				float dd = length(wp - cameraPosition);
				float re = uPhanChieu;
				vec3 qV = vVo;
				float kheV = nh_noise(qV * vec3(1.05, 1.05, 0.12));
				float goV = clamp(1.0 - abs(kheV) * 2.4, 0.0, 1.0);
				goV = goV * goV;
				float n1 = r_fbm4(qV * 0.33, re > 0.5 ? 0.0 : smoothstep(240.0, 120.0, dd), re > 0.5 ? 0.0 : smoothstep(120.0, 45.0, dd));
				vec3 cVoG = mix(vec3(0.076, 0.035, 0.019), vec3(0.41, 0.225, 0.095), clamp(0.12 + goV * 0.75 + n1 * 0.35, 0.0, 1.0));
				#if ${ngang} == 1
				float bkV = smoothstep(0.55, 0.8, abs(sin(qV.z * 5.5 + n1 * 3.0))) * smoothstep(0.1, 0.5, nh_noise(qV * vec3(0.8, 0.8, 0.2) + 2.0) + 0.3);
				cVoG = mix(cVoG, cVoG * 0.45, bkV * 0.7);
				#endif
				float gocV = 1.0 - smoothstep(0.5, 9.0, qV.z);
				float mReu = smoothstep(0.38, 0.78, wn.y * 0.75 + gocV * 0.7 + n1 * 0.6 + kheV * 0.15);
				mReu = max(mReu, smoothstep(0.62, 0.95, -wn.z * 0.55 + n1 * 0.8 + 0.3) * 0.55);
				mReu *= ${reu};
				vec3 cReu = mix(vec3(0.035, 0.07, 0.016), vec3(0.15, 0.21, 0.05), clamp(nh_noise(wp * 0.6) * 0.6 + 0.5, 0.0, 1.0));
				float dyV = re > 0.5 ? 0.0 : smoothstep(0.4, 0.52, nh_noise(qV * 0.9 + 4.0)) * smoothstep(80.0, 15.0, dd);
				cVoG = mix(cVoG, vec3(0.4, 0.43, 0.37), dyV * 0.45);
				vec3 cVo = mix(cVoG, cReu, clamp(mReu, 0.0, 1.0));
				float fibres=nh_noise(qV*vec3(5.,5.,.68));
        diffuseColor.rgb *= cVo*(1.+.65*fibres);
        totalEmissiveRadiance += cVo*vec3(.22,.19,.17)*(1.+.45*fibres);
				float voRough = mix(0.86, 0.98, clamp(mReu,0.0,1.0));
			`,
      )
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = voRough;')
      .replace(
        '#include <normal_fragment_maps>',
        `#include <normal_fragment_maps>
				float hbVo = goV * 0.22 + n1 * 0.08;
				${GLSL_GO('hbVo', 'smoothstep(150.0, 4.0, dd) * (1.0 - clamp(mReu, 0.0, 1.0) * 0.5) * (1.0 - re)')}`,
      );
  };
  m.customProgramCacheKey = () => 'vo' + reu + ngang;
  return m;
}

// Ống thuôn dọc một đường cong (cành, rễ, khúc gỗ): có màu đỉnh (độ tối khe) và toạ độ vỏ aVo.
function ong(diem, r0, r1, vong, o = {}) {
  const cong = Array.isArray(diem) ? new THREE.CatmullRomCurve3(diem, false, 'centripetal') : diem;
  const dai = cong.getLength();
  const doan = Math.max(3, Math.round(dai / (o.buoc || 0.9)));
  const khung = cong.computeFrenetFrames(doan, false);
  const vi = [],
    ch = [],
    vo = [],
    cm = [];
  const mau = o.mau || [1, 1, 1];
  const a0 = o.ao0 ?? 0.8,
    a1 = o.ao1 ?? 1;
  for (let j = 0; j <= doan; j++) {
    const t = j / doan;
    const p = cong.getPointAt(t);
    const n = khung.normals[j],
      b = khung.binormals[j];
    const r = (r0 + (r1 - r0) * Math.pow(t, o.mu || 1)) * (1 + (o.phinh || 0) * Math.exp(-t * 10));
    const sang = a0 + (a1 - a0) * t;
    for (let i = 0; i < vong; i++) {
      const a = (i / vong) * Math.PI * 2;
      const ca = Math.cos(a),
        sa = Math.sin(a);
      const rr = r * (1 + (o.gon || 0.08) * fbm3(ca * 0.9 + (o.hat || 0), sa * 0.9, t * dai * 0.3, 2));
      vi.push(
        p.x + rr * (ca * n.x + sa * b.x),
        p.y + rr * (ca * n.y + sa * b.y),
        p.z + rr * (ca * n.z + sa * b.z),
      );
      ch.push(mau[0] * sang, mau[1] * sang, mau[2] * sang);
      const rv = Math.max(r, 0.12);
      vo.push(ca * rv, sa * rv, (o.doc0 ?? 50) + t * dai);
    }
  }
  for (let j = 0; j < doan; j++)
    for (let i = 0; i < vong; i++) {
      const a = j * vong + i,
        b = j * vong + ((i + 1) % vong),
        c = (j + 1) * vong + i,
        d = (j + 1) * vong + ((i + 1) % vong);
      cm.push(a, b, c, b, d, c);
    }
  // bịt đầu ngọn
  const cuoi = cong.getPointAt(1),
    tam = vi.length / 3;
  vi.push(cuoi.x, cuoi.y, cuoi.z);
  ch.push(mau[0] * a1, mau[1] * a1, mau[2] * a1);
  vo.push(0, 0, (o.doc0 ?? 50) + dai);
  for (let i = 0; i < vong; i++) cm.push(doan * vong + i, doan * vong + ((i + 1) % vong), tam);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(vi, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(ch, 3));
  g.setAttribute('aVo', new THREE.Float32BufferAttribute(vo, 3));
  g.setIndex(cm);
  g.computeVertexNormals();
  return g;
}

// ---------- Hoa anh đào ----------
// Ảnh chùm hoa: ~130 bông 5 cánh có khía, nhụy vàng, vài lá non màu đồng/xanh, vẽ bằng canvas.
function veAnhHoa() {
  const N = 512;
  const cv = document.createElement('canvas');
  cv.width = cv.height = N;
  const g = cv.getContext('2d');
  const nn = taoNgauNhien(41);
  for (let k = 0; k < 18; k++) {
    const r = Math.sqrt(nn()) * N * 0.38,
      a = nn() * Math.PI * 2;
    g.save();
    g.translate(N / 2 + Math.cos(a) * r, N / 2 + Math.sin(a) * r);
    g.rotate(a + nn.khoang(-0.8, 0.8));
    const dai = nn.khoang(34, 58),
      rong = dai * 0.38;
    const dong = nn() < 0.5;
    g.fillStyle = dong
      ? `hsl(${nn.khoang(18, 30)},${nn.khoang(35, 50)}%,${nn.khoang(28, 38)}%)`
      : `hsl(${nn.khoang(80, 100)},${nn.khoang(30, 45)}%,${nn.khoang(28, 36)}%)`;
    g.beginPath();
    g.moveTo(0, -dai / 2);
    g.bezierCurveTo(rong, -dai / 4, rong * 0.8, dai / 4, 0, dai / 2);
    g.bezierCurveTo(-rong * 0.8, dai / 4, -rong, -dai / 4, 0, -dai / 2);
    g.fill();
    g.restore();
  }
  // lớp nền: vài mảng hồng mờ để chùm hoa đọc thành khối liền (ngưỡng phủ 0,42 nên mảng alpha 0,5 thành đặc)
  for (let k = 0; k < 9; k++) {
    const r = Math.sqrt(nn()) * N * 0.22,
      a = nn() * Math.PI * 2;
    const x = N / 2 + Math.cos(a) * r,
      y = N / 2 + Math.sin(a) * r,
      R = nn.khoang(60, 105);
    const grad = g.createRadialGradient(x, y, 0, x, y, R);
    grad.addColorStop(0, `hsla(${nn.khoang(335, 348)},55%,${nn.khoang(58, 70)}%,0.52)`);
    grad.addColorStop(0.55, `hsla(340,50%,66%,0.43)`);
    grad.addColorStop(1, 'hsla(340,50%,70%,0)');
    g.fillStyle = grad;
    g.beginPath();
    g.arc(x, y, R, 0, 6.29);
    g.fill();
  }
  for (let k = 0; k < 190; k++) {
    const r = Math.sqrt(nn()) * N * 0.42,
      a = nn() * Math.PI * 2;
    const x = N / 2 + Math.cos(a) * r,
      y = N / 2 + Math.sin(a) * r;
    const R = nn.khoang(13, 23);
    const hue = nn.khoang(332, 350),
      sat = nn.khoang(55, 90),
      li = nn.khoang(70, 86);
    g.save();
    g.translate(x, y);
    g.rotate(nn() * 6.28);
    g.scale(1, nn.khoang(0.55, 1));
    for (let p = 0; p < 5; p++) {
      g.rotate((Math.PI * 2) / 5);
      const grad = g.createLinearGradient(0, 0, 0, -R);
      grad.addColorStop(0, `hsl(${hue},${sat}%,${li - 16}%)`);
      grad.addColorStop(1, `hsl(${hue},${sat * 0.5}%,${Math.min(97, li + 6)}%)`);
      g.fillStyle = grad;
      g.beginPath();
      g.moveTo(0, 0);
      g.bezierCurveTo(R * 0.6, -R * 0.25, R * 0.52, -R * 0.95, R * 0.14, -R);
      g.lineTo(0, -R * 0.8);
      g.lineTo(-R * 0.14, -R);
      g.bezierCurveTo(-R * 0.52, -R * 0.95, -R * 0.6, -R * 0.25, 0, 0);
      g.fill();
    }
    g.fillStyle = `hsl(${hue - 6},65%,42%)`;
    g.beginPath();
    g.arc(0, 0, R * 0.17, 0, 6.29);
    g.fill();
    g.fillStyle = 'hsl(46,85%,62%)';
    for (let s = 0; s < 7; s++) {
      const aa = (s / 7) * 6.28;
      g.beginPath();
      g.arc(Math.cos(aa) * R * 0.32, Math.sin(aa) * R * 0.32, 1.5, 0, 6.29);
      g.fill();
    }
    g.restore();
  }
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
let ANH_HOA = null;
export function anhHoa() {
  return ANH_HOA || (ANH_HOA = veAnhHoa());
}

// Vật liệu tán hoa: cạnh sắc nhờ alpha-to-coverage, gió lay, nắng xuyên cánh hoa khi nhìn ngược sáng (ánh hồng).
export function taoChatLieuHoa(o = {}) {
  const coBan = { map: anhHoa(), vertexColors: true, side: THREE.DoubleSide, alphaToCoverage: true };
  const m = o.nhe
    ? new THREE.MeshLambertMaterial(coBan)
    : new THREE.MeshStandardMaterial({ ...coBan, roughness: 0.72, metalness: 0 });
  m.envMapIntensity = 0.7;
  const gio = (o.gio ?? 0.05).toFixed(3);
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, CHUNG);
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\nuniform float uTime;')
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
				{
					vec3 goc = vec3(0.0);
					#ifdef USE_INSTANCING
					goc = instanceMatrix[3].xyz;
					#endif
					float ph = goc.x * 0.13 + goc.z * 0.11 + position.x * 0.05 + position.z * 0.04;
					float gio = sin(uTime * 1.1 + ph + position.y * 0.2) * 0.6 + sin(uTime * 2.6 + position.x * 1.3 + position.z * 1.1) * 0.3;
					transformed.xz += gio * ${gio} * vec2(1.0, 0.6) * (1.0 + min(abs(position.y), 12.0) * 0.08);
					transformed.y += sin(uTime * 3.4 + position.x * 2.0 + goc.z) * 0.02;
				}`,
      );
    s.fragmentShader = s.fragmentShader
      .replace(
        '#include <common>',
        '#include <common>\nuniform vec3 uSunDir; uniform vec3 uSunCol; uniform float uDem;',
      )
      .replace(
        '#include <alphatest_fragment>',
        `
				diffuseColor.a = clamp((diffuseColor.a - 0.42) / max(fwidth(diffuseColor.a), 0.0001) + 0.5, 0.0, 1.0);
				if (diffuseColor.a < 0.03) discard;`,
      )
      .replace(
        '#include <opaque_fragment>',
        `
				{
					outgoingLight *= vec3(1.0,0.54,0.66);
          outgoingLight += diffuseColor.rgb * vec3(.22,.10,.17) * (1.0 - .87*uDem);
          vec3 sunV = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz);
					float xuyen = pow(max(dot(-normalize(vViewPosition), sunV), 0.0), 3.0);
					outgoingLight += diffuseColor.rgb * uSunCol * vec3(1., .38, .5) * xuyen * 0.65 * (1.0 - uDem * 0.85);
				}
				#include <opaque_fragment>`,
      );
  };
  m.customProgramCacheKey = () => 'hoa' + gio;
  return m;
}

// Một chùm hoa: nhiều tấm đặt trong khối cầu dẹt, pháp tuyến hướng ra từ tâm (tán sáng mềm như tranh).
function chumHoa(nn, tam, R, soTam, coTam, sangGoc = 1, sac = [1, 1, 1]) {
  const vi = [],
    pt = [],
    uv = [],
    ch = [],
    cm = [];
  const q = new THREE.Quaternion(),
    e = new THREE.Euler();
  const goc = [
    [-0.5, -0.5],
    [0.5, -0.5],
    [0.5, 0.5],
    [-0.5, 0.5],
  ];
  for (let k = 0; k < soTam; k++) {
    const d = new V(nn() * 2 - 1, nn() * 2 - 1, nn() * 2 - 1);
    if (d.lengthSq() > 1 || d.lengthSq() < 0.01) {
      k--;
      continue;
    }
    d.normalize();
    const rr = R * (0.5 + 0.5 * Math.sqrt(nn()));
    const p = tam.clone().add(new V(d.x * rr, d.y * rr * 0.62, d.z * rr));
    e.set(nn() * Math.PI * 2, nn() * Math.PI * 2, nn() * Math.PI * 2);
    q.setFromEuler(e);
    const s = coTam * (0.75 + 0.5 * nn());
    const n = d
      .clone()
      .multiplyScalar(0.85)
      .add(new V(0, 0.4, 0))
      .normalize();
    const sang =
      sangGoc * (0.36 + 0.64 * Math.min(1, Math.max(0, 0.5 + 0.5 * d.y)) * (0.55 + (0.45 * rr) / R));
    const lech = nn() * 0.1;
    const base = vi.length / 3;
    for (const [gx, gy] of goc) {
      const v = new V(gx * s, gy * s, 0).applyQuaternion(q).add(p);
      vi.push(v.x, v.y, v.z);
      pt.push(n.x, n.y, n.z);
      uv.push(gx + 0.5, gy + 0.5);
      ch.push(sang * sac[0], sang * sac[1] * (1 - lech), sang * sac[2] * (1 - lech * 0.5));
    }
    cm.push(base, base + 1, base + 2, base, base + 2, base + 3);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(vi, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(pt, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('color', new THREE.Float32BufferAttribute(ch, 3));
  g.setIndex(cm);
  return g;
}
const SAC_HOA = [
  [1, 0.8, 0.9],
  [1, 0.7, 0.84],
  [1, 0.88, 0.94],
  [0.96, 0.62, 0.78],
];

// ---------- Cây đại thụ ----------
// Thân: mặt cắt có các múi rễ bạnh (buttress) loe ra ở gốc, thuôn dần lên trên, gồ ghề bằng nhiễu.
// Cành lớn toả ra từ nửa trên, mỗi cành chẻ nhánh con; tán hoa ở đầu cành. Rễ nổi bò trên mặt đất,
// rễ phụ thả từ cành xuống (chỉ cây lớn).
export function taoDaiThu(o) {
  const nn = taoNgauNhien(o.hat);
  const { x, z, r0, cao } = o;
  const y0 = doCao(x, z);
  const chiTiet = o.chiTiet !== false;
  const mat = o.mat ?? 1;
  const VONG = chiTiet ? o.vong || 60 : 20,
    TANG = chiTiet ? 76 : 22;
  const nRe = o.soRe || 5 + Math.floor(nn() * 3);
  const re = [];
  for (let i = 0; i < nRe; i++)
    re.push({
      a: ((i + nn.khoang(-0.3, 0.3)) / nRe) * Math.PI * 2,
      s: nn.khoang(0.55, 1.0),
      w: nn.khoang(0.11, 0.18),
    });
  const ngaX = nn.khoang(-1, 1),
    ngaZ = nn.khoang(-1, 1);
  const tamO = (t) => [x + ngaX * t * t * r0 * 1.4, z + ngaZ * t * t * r0 * 1.4];
  const banKinh = (a, yb) => {
    const t = Math.min(1, yb / cao);
    let r = r0 * (0.5 + 0.5 * Math.pow(1 - t, 1.3));
    r += r0 * 0.75 * Math.exp(-yb / (cao * 0.06));
    let bn = 0;
    for (const e of re) {
      const d = Math.abs(((((a - e.a) % (Math.PI * 2)) + Math.PI * 3) % (Math.PI * 2)) - Math.PI);
      bn += Math.exp(-Math.pow(d / e.w, 2)) * e.s * Math.exp(-yb / (cao * 0.075 * e.s + 1.2));
    }
    r += r0 * 1.55 * bn;
    r += r0 * 0.06 * Math.sin(a * 9 + yb * 0.15 + o.hat) * (1 - t * 0.7);
    r += r0 * 0.1 * fbm3(Math.cos(a) * 1.3 + o.hat, yb * 0.08, Math.sin(a) * 1.3, 3);
    return { r, bn };
  };
  const vi = [],
    ch = [],
    vo = [],
    cm = [];
  const yDuoi = -3;
  for (let j = 0; j <= TANG; j++) {
    const f = Math.pow(j / TANG, 1.55);
    const yy = yDuoi + (cao - yDuoi) * f;
    const yb = Math.max(yy, 0);
    const [cx, cz] = tamO(yb / cao);
    for (let i = 0; i < VONG; i++) {
      const a = (i / VONG) * Math.PI * 2;
      const { r, bn } = banKinh(a, yb);
      vi.push(cx + Math.cos(a) * r, y0 + yy, cz + Math.sin(a) * r);
      // khe giữa các múi rễ sát đất tối hơn
      const ao = (0.42 + 0.58 * Math.min(1, bn * 1.6 + yb / 7)) * (0.75 + 0.25 * smooth(-1, 1.5, yy));
      ch.push(ao, ao * 0.96, ao * 0.92);
      vo.push(Math.cos(a) * r, Math.sin(a) * r, yb);
    }
  }
  for (let j = 0; j < TANG; j++)
    for (let i = 0; i < VONG; i++) {
      const a = j * VONG + i,
        b = j * VONG + ((i + 1) % VONG),
        c = (j + 1) * VONG + i,
        d = (j + 1) * VONG + ((i + 1) % VONG);
      cm.push(a, c, b, b, c, d);
    }
  const gThan = new THREE.BufferGeometry();
  gThan.setAttribute('position', new THREE.Float32BufferAttribute(vi, 3));
  gThan.setAttribute('color', new THREE.Float32BufferAttribute(ch, 3));
  gThan.setAttribute('aVo', new THREE.Float32BufferAttribute(vo, 3));
  gThan.setIndex(cm);
  gThan.computeVertexNormals();
  const than = [gThan];
  const tan = [];
  const VC = chiTiet ? 12 : 6;
  // cành lớn
  const nCanh = o.soCanh || (chiTiet ? 8 : 6);
  for (let k = 0; k < nCanh; k++) {
    const a = k * 2.39996 + nn() * 0.4;
    const h = cao * (0.6 + (0.4 * k) / (nCanh - 1));
    const t = h / cao;
    const [cx, cz] = tamO(t);
    const rTh = r0 * (0.5 + 0.5 * Math.pow(1 - t, 1.3));
    const goc = new V(cx + Math.cos(a) * rTh * 0.3, y0 + h - rTh * 0.4, cz + Math.sin(a) * rTh * 0.3);
    const dai = cao * nn.khoang(0.5, 0.7) * (1.1 - (0.45 * k) / nCanh);
    const doc = nn.khoang(0.28, 0.55);
    const dau = goc.clone().add(new V(Math.cos(a) * dai, dai * doc, Math.sin(a) * dai));
    const giua = goc
      .clone()
      .lerp(dau, 0.45)
      .add(new V(nn.khoang(-1, 1) * dai * 0.13, -dai * 0.065, nn.khoang(-1, 1) * dai * 0.15));
    const cong = new THREE.CatmullRomCurve3(
      [
        goc,
        goc
          .clone()
          .lerp(giua, 0.34)
          .add(new V(-Math.sin(a) * rTh * 0.44, 1.2, Math.cos(a) * rTh * 0.44)),
        giua,
        dau,
      ],
      false,
      'centripetal',
    );
    const rC = rTh * nn.khoang(0.34, 0.44);
    than.push(
      ong(cong, rC, rC * 0.2, VC, { buoc: 1.1, mu: 0.8, phinh: 0.35, hat: k * 3.3, doc0: 40 + k * 20 }),
    );
    const soCon = chiTiet ? 3 : 2;
    for (let c = 0; c < soCon; c++) {
      const b0 = cong.getPointAt(nn.khoang(0.45, 0.85));
      const ac = a + nn.khoang(-1.2, 1.2);
      const dc = dai * nn.khoang(0.3, 0.45);
      const b1 = b0.clone().add(new V(Math.cos(ac) * dc, dc * nn.khoang(0.25, 0.65), Math.sin(ac) * dc));
      than.push(
        ong(
          [
            b0,
            b0
              .clone()
              .lerp(b1, 0.5)
              .add(new V(0, 0.5, 0)),
            b1,
          ],
          rC * 0.32,
          rC * 0.07,
          Math.max(6, VC - 4),
          { buoc: 1.0, hat: k + c * 7, doc0: 300 + k * 30 + c * 9 },
        ),
      );
      tan.push({ p: b1.clone().add(new V(0, 1.2, 0)), R: nn.khoang(4.5, 6.5) });
    }
    tan.push({ p: dau.clone().add(new V(0, 1.5, 0)), R: nn.khoang(5.5, 7.5) });
    tan.push({ p: cong.getPointAt(0.62).add(new V(0, 2.8, 0)), R: nn.khoang(4, 5.5) });
  }
  // ngọn
  {
    const [cx, cz] = tamO(1);
    const dinh = new V(cx, y0 + cao, cz);
    for (let k = 0; k < 3; k++) {
      const a = k * 2.1 + nn();
      const d1 = dinh.clone().add(new V(Math.cos(a) * r0 * 1.6, cao * 0.3, Math.sin(a) * r0 * 1.6));
      than.push(
        ong(
          [
            dinh.clone().add(new V(0, -r0 * 0.6, 0)),
            dinh
              .clone()
              .lerp(d1, 0.5)
              .add(new V(0, 1, 0)),
            d1,
          ],
          r0 * 0.3,
          r0 * 0.07,
          VC,
          { buoc: 1.1, hat: 50 + k, doc0: 900 + k * 40 },
        ),
      );
      tan.push({ p: d1.clone().add(new V(0, 1.4, 0)), R: nn.khoang(6, 8) });
    }
  }
  // rễ nổi: nối tiếp các múi bạnh, bò trên mặt đất, chìm dần
  if (chiTiet) {
    for (const e of re) {
      const dai = r0 * nn.khoang(2.2, 3.6) * e.s;
      const diem = [];
      const r1 = banKinh(e.a, 0.3).r * 0.8;
      let a = e.a;
      for (let k = 0; k <= 6; k++) {
        const rr = r1 + (dai * k) / 6;
        a += nn.khoang(-0.08, 0.08);
        const px = x + Math.cos(a) * rr,
          pz = z + Math.sin(a) * rr;
        diem.push(new V(px, doCao(px, pz) + 0.25 * e.s * (1 - k / 7) - (k === 6 ? 0.6 : 0), pz));
      }
      than.push(
        ong(diem, r0 * 0.3 * e.s, 0.06, 9, {
          buoc: 0.8,
          gon: 0.15,
          hat: e.a * 10,
          doc0: 1,
          ao0: 0.6,
          ao1: 0.85,
        }),
      );
    }
  }
  // rễ phụ thả từ cành xuống đất: từng chùm 1–3 sợi mảnh, sẫm màu, hơi lượn
  const soRePhu = o.rePhu || 0;
  for (let k = 0; k < soRePhu; k++) {
    const a = nn() * Math.PI * 2,
      rr = r0 * nn.khoang(1.6, 3.2);
    const yTren = y0 + cao * nn.khoang(0.62, 0.85);
    const soSoi = 1 + Math.floor(nn() * 3);
    for (let s = 0; s < soSoi; s++) {
      const px = x + Math.cos(a) * rr + nn.khoang(-0.45, 0.45) * (s > 0),
        pz = z + Math.sin(a) * rr + nn.khoang(-0.45, 0.45) * (s > 0);
      const yDat = doCao(px, pz);
      const chamDat = s === 0 && nn() < 0.6;
      const yCuoi = chamDat ? yDat - 0.3 : yTren - (yTren - yDat) * nn.khoang(0.3, 0.8);
      const lx = nn.khoang(-1.1, 1.1),
        lz = nn.khoang(-1.1, 1.1),
        song = nn.khoang(2.2, 4.2),
        pha = nn() * 6.28;
      const diem = [];
      for (let i = 0; i <= 7; i++) {
        const f = i / 7,
          lech = Math.sin(f * song + pha) * (1 - f * 0.5);
        diem.push(new V(px + lx * lech, yTren + (yCuoi - yTren) * f, pz + lz * lech));
      }
      const r = (s ? 0.6 : 1) * nn.khoang(0.06, 0.12);
      than.push(
        ong(diem, r, chamDat ? r * 1.3 : 0.015, 5, {
          buoc: 1.2,
          gon: 0.2,
          hat: k * 3 + s,
          doc0: 20,
          ao0: 0.55,
          ao1: chamDat ? 0.45 : 0.6,
        }),
      );
    }
  }
  // tán hoa
  const la = [];
  for (const t of tan) {
    const sac = SAC_HOA[Math.floor(nn() * SAC_HOA.length)];
    la.push(
      chumHoa(
        nn,
        t.p,
        t.R,
        Math.round(((chiTiet ? 120 : 45) * mat * t.R) / 6),
        chiTiet ? nn.khoang(2.6, 3.2) : 4.2,
        0.9 + 0.1 * nn(),
        sac,
      ),
    );
  }
  return { than: gopHinh(than), la: gopHinh(la), y0, banKinh, tamO };
}

// ---------- Anh đào nhỡ (dùng InstancedMesh) ----------
export function taoMauAnhDao(hat, mat = 1) {
  const nn = taoNgauNhien(hat);
  const than = [],
    la = [];
  const mauVo = [0.72, 0.5, 0.45];
  const chia = new V(nn.khoang(-0.4, 0.4), nn.khoang(2.6, 3.3), nn.khoang(-0.4, 0.4));
  than.push(
    ong(
      [new V(0, -0.6, 0), new V(chia.x * 0.4 + nn.khoang(-0.2, 0.2), 1.4, chia.z * 0.4), chia],
      0.4,
      0.28,
      10,
      { mau: mauVo, ao0: 0.7, buoc: 0.45, doc0: 0, phinh: 0.4 },
    ),
  );
  const soCanh = 3 + Math.floor(nn() * 2);
  for (let k = 0; k < soCanh; k++) {
    const a = (k / soCanh) * Math.PI * 2 + nn() * 0.7;
    const dai = nn.khoang(3.0, 4.4);
    const goc = chia.clone().add(new V(0, -0.3, 0));
    const dau = chia.clone().add(new V(Math.cos(a) * dai, nn.khoang(2.0, 3.4), Math.sin(a) * dai));
    const giua = goc
      .clone()
      .lerp(dau, 0.5)
      .add(new V(nn.khoang(-0.5, 0.5), 0.7, nn.khoang(-0.5, 0.5)));
    const cong = new THREE.CatmullRomCurve3([goc, giua, dau], false, 'centripetal');
    than.push(ong(cong, 0.22, 0.05, 7, { mau: mauVo, buoc: 0.45, doc0: 3, hat: k }));
    la.push(
      chumHoa(
        nn,
        dau.clone().add(new V(0, 0.3, 0)),
        nn.khoang(2.0, 2.6),
        Math.round(46 * mat),
        1.4,
        1,
        SAC_HOA[k % 4],
      ),
    );
    la.push(
      chumHoa(
        nn,
        cong.getPointAt(0.55).add(new V(0, 1.2, 0)),
        nn.khoang(1.5, 2.0),
        Math.round(28 * mat),
        1.3,
        0.9,
        SAC_HOA[(k + 1) % 4],
      ),
    );
  }
  la.push(chumHoa(nn, chia.clone().add(new V(0, 4.0, 0)), 2.5, Math.round(48 * mat), 1.45, 1, SAC_HOA[1]));
  return { than: gopHinh(than), la: gopHinh(la) };
}

export function trongAnhDao(mau, viTri, matHoa, matVo) {
  const n = viTri.length;
  const imLa = new THREE.InstancedMesh(mau.la, matHoa, n);
  const imThan = new THREE.InstancedMesh(mau.than, matVo, n);
  const m4 = new THREE.Matrix4(),
    q = new THREE.Quaternion(),
    s = new V(),
    p = new V();
  const mau3 = new THREE.Color();
  viTri.forEach((v, i) => {
    p.set(v.x, v.y, v.z);
    q.setFromAxisAngle(new V(0, 1, 0), v.xoay || 0);
    if (v.nghieng)
      q.multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(v.nghieng[0], 0, v.nghieng[1])));
    s.setScalar(v.co || 1);
    m4.compose(p, q, s);
    imLa.setMatrixAt(i, m4);
    imThan.setMatrixAt(i, m4);
    mau3.setRGB(1, v.g ?? 1, v.b ?? 1);
    imLa.setColorAt(i, mau3);
  });
  imLa.castShadow = imThan.castShadow = true;
  imLa.receiveShadow = imThan.receiveShadow = true;
  imLa.customDepthMaterial = new THREE.MeshDepthMaterial({
    depthPacking: THREE.RGBADepthPacking,
    map: anhHoa(),
    alphaTest: 0.5,
    side: THREE.DoubleSide,
  });
  imLa.computeBoundingSphere();
  imThan.computeBoundingSphere();
  const nhom = new THREE.Group();
  nhom.add(imThan, imLa);
  return nhom;
}

// Khúc gỗ đổ phủ rêu.
export function taoKhucGo(a, b, r, hat) {
  const nn = taoNgauNhien(hat);
  const diem = [];
  for (let k = 0; k <= 5; k++) {
    const p = a.clone().lerp(b, k / 5);
    p.y = doCao(p.x, p.z) + r * 0.55 + nn.khoang(-0.1, 0.1);
    diem.push(p);
  }
  return ong(diem, r, r * 0.85, 16, { buoc: 0.5, gon: 0.12, hat, doc0: 0.5, ao0: 0.85, ao1: 0.95 });
}

// ---------- Cánh hoa rơi ----------
// Mỗi cánh là một tấm nhỏ hình cánh hoa có khía, xoay lật khi rơi, gió đẩy trôi; vẽ bằng shader (không ảnh).
export function taoCanhHoaRoi(so, tam, R, H, chatLuong) {
  const nn = taoNgauNhien(63);
  const goc = new Float32Array(so * 3),
    pha = new Float32Array(so),
    toc = new Float32Array(so),
    truc = new Float32Array(so * 3),
    co = new Float32Array(so);
  for (let i = 0; i < so; i++) {
    const r = R * Math.pow(nn(), 0.7),
      a = nn() * Math.PI * 2;
    goc[i * 3] = tam.x + Math.cos(a) * r;
    goc[i * 3 + 1] = nn() * H;
    goc[i * 3 + 2] = tam.z + Math.sin(a) * r;
    pha[i] = nn();
    toc[i] = nn.khoang(0.55, 1.25);
    co[i] = nn.khoang(0.03, 0.048);
    const t = new V(nn() * 2 - 1, nn() * 2 - 1, nn() * 2 - 1).normalize();
    truc[i * 3] = t.x;
    truc[i * 3 + 1] = t.y;
    truc[i * 3 + 2] = t.z;
  }
  const geo = new THREE.InstancedBufferGeometry();
  const q = new THREE.PlaneGeometry(1, 1);
  geo.index = q.index;
  geo.attributes.position = q.attributes.position;
  geo.attributes.uv = q.attributes.uv;
  geo.setAttribute('aGoc', new THREE.InstancedBufferAttribute(goc, 3));
  geo.setAttribute('aPha', new THREE.InstancedBufferAttribute(pha, 1));
  geo.setAttribute('aToc', new THREE.InstancedBufferAttribute(toc, 1));
  geo.setAttribute('aTruc', new THREE.InstancedBufferAttribute(truc, 3));
  geo.setAttribute('aCo', new THREE.InstancedBufferAttribute(co, 1));
  geo.instanceCount = so;
  const thap = chatLuong === 'thap';
  const mat = new THREE.ShaderMaterial({
    uniforms: Object.assign(THREE.UniformsUtils.clone(THREE.UniformsLib.fog), CHUNG, RUNG),
    vertexShader: /* glsl */ `
			uniform float uTime;
			attribute vec3 aGoc; attribute float aPha; attribute float aToc; attribute vec3 aTruc; attribute float aCo;
			varying vec2 vUv; varying vec3 vN; varying float vMo; varying float vSac;
			#include <fog_pars_vertex>
			vec3 quay(vec3 v, vec3 k, float a){ float c = cos(a), s = sin(a); return v * c + cross(k, v) * s + k * dot(k, v) * (1.0 - c); }
			void main(){
				float H = ${H.toFixed(1)};
				float f = fract((aGoc.y + aPha * H - uTime * aToc * 0.5) / H);
				float troi = (1.0 - f) * 8.0;
				float lac = uTime * (0.9 + aPha * 0.8) + aPha * 40.0;
				vec3 p = vec3(aGoc.x + sin(lac) * 0.9 + troi * 0.8, f * H - 2.0, aGoc.z + cos(lac * 0.83) * 0.8 + troi * 0.3);
				float g = uTime * (1.6 + aPha * 2.6) + aPha * 50.0;
				vec3 v = vec3(position.x * 0.78, position.y, -position.y * position.y * 0.3) * aCo * 2.0;
				v = quay(v, aTruc, g);
				vec3 toi = cameraPosition - p;
				float kc = length(toi);
				float to = max(1.0, kc * 0.0016 / (aCo * 2.0));
				v *= to;
				vMo = 1.0 / to;
				vN = quay(vec3(0.0, 0.0, 1.0), aTruc, g);
				vUv = uv; vSac = aPha;
				vec4 mvPosition = viewMatrix * vec4(p + v, 1.0);
				gl_Position = projectionMatrix * mvPosition;
				#include <fog_vertex>
			}`,
    fragmentShader: /* glsl */ `
			uniform vec3 uSunDir; uniform vec3 uSunCol; uniform float uDem; uniform float uNangManh; uniform vec3 uNen;
			varying vec2 vUv; varying vec3 vN; varying float vMo; varying float vSac;
			#include <fog_pars_fragment>
			void main(){
				vec2 q = vUv * 2.0 - 1.0;
				float e = q.x * q.x / 0.5 + (q.y + 0.05) * (q.y + 0.05) / 0.9;
				float a = smoothstep(1.0, 0.82, e);
				a *= smoothstep(0.0, 0.12, abs(q.x) * 1.4 - (q.y - 0.68));
				a *= vMo;
				${thap ? 'if (a < 0.5) discard; a = 1.0;' : 'if (a < 0.02) discard;'}
				vec3 col = mix(vec3(0.82, 0.36, 0.5), vec3(0.96, 0.8, 0.86), smoothstep(-0.9, 0.5, q.y));
				col *= mix(vec3(1.0), vec3(1.0, 0.85, 0.92), vSac);
				vec3 n = normalize(vN);
				float ndl = dot(n, uSunDir);
				float hs = abs(ndl) * (ndl > 0.0 ? 1.0 : 0.7);
				vec3 c = col * (uSunCol * uNangManh * hs * 0.2 + uNen);
				gl_FragColor = vec4(c, a);
				#include <fog_fragment>
			}`,
    side: THREE.DoubleSide,
    fog: true,
    alphaToCoverage: !thap,
  });
  const m = new THREE.Mesh(geo, mat);
  m.frustumCulled = false;
  return m;
}

// Cánh hoa nổi trên mặt suối (từng bè nhỏ, trôi nhẹ).
export function taoHoaTrenNuoc(so) {
  const nn = taoNgauNhien(71);
  const goc = new Float32Array(so * 3),
    pha = new Float32Array(so);
  let i = 0;
  while (i < so) {
    const x = nn.khoang(-60, 60),
      z = nn.khoang(-260, 120);
    const d = kcSuoi(x, z);
    if (d > 6 || doCao(x, z) > MUC_NUOC - 0.05) continue;
    // gom thành bè: lặp lại gần điểm vừa chọn
    const n = Math.min(so - i, 6 + Math.floor(nn() * 18));
    for (let k = 0; k < n; k++) {
      goc[i * 3] = x + nn.khoang(-1.3, 1.3);
      goc[i * 3 + 1] = MUC_NUOC + 0.03;
      goc[i * 3 + 2] = z + nn.khoang(-1.3, 1.3);
      pha[i] = nn();
      i++;
    }
  }
  const geo = new THREE.InstancedBufferGeometry();
  const q = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
  geo.index = q.index;
  geo.attributes.position = q.attributes.position;
  geo.attributes.uv = q.attributes.uv;
  geo.setAttribute('aGoc', new THREE.InstancedBufferAttribute(goc, 3));
  geo.setAttribute('aPha', new THREE.InstancedBufferAttribute(pha, 1));
  geo.instanceCount = so;
  const mat = new THREE.ShaderMaterial({
    uniforms: Object.assign(THREE.UniformsUtils.clone(THREE.UniformsLib.fog), CHUNG, RUNG),
    vertexShader: /* glsl */ `
			uniform float uTime;
			attribute vec3 aGoc; attribute float aPha;
			varying vec2 vUv; varying float vSac;
			#include <fog_pars_vertex>
			void main(){
				float g = aPha * 6.28 + uTime * 0.05 * (aPha - 0.5);
				vec2 lech = vec2(sin(uTime * 0.13 + aPha * 20.0), cos(uTime * 0.11 + aPha * 13.0)) * 0.6;
				vec3 v = vec3(position.x * 0.8 * cos(g) - position.z * sin(g), 0.0, position.x * 0.8 * sin(g) + position.z * cos(g)) * 0.09;
				vec3 p = aGoc + vec3(lech.x, sin(uTime * 1.3 + aPha * 9.0) * 0.012, lech.y) + v;
				vUv = uv; vSac = aPha;
				vec4 mvPosition = viewMatrix * vec4(p, 1.0);
				gl_Position = projectionMatrix * mvPosition;
				#include <fog_vertex>
			}`,
    fragmentShader: /* glsl */ `
			uniform vec3 uSunCol; uniform vec3 uSunDir; uniform float uNangManh; uniform vec3 uNen;
			varying vec2 vUv; varying float vSac;
			#include <fog_pars_fragment>
			void main(){
				vec2 q = vUv * 2.0 - 1.0;
				float e = q.x * q.x / 0.5 + q.y * q.y / 0.9;
				if (e > 1.0 || (q.y > 0.6 && abs(q.x) < (q.y - 0.6) * 0.7)) discard;
				vec3 col = mix(vec3(0.85, 0.42, 0.55), vec3(0.97, 0.84, 0.88), vSac);
				vec3 c = col * (uSunCol * uNangManh * max(uSunDir.y, 0.05) * 0.25 + uNen);
				gl_FragColor = vec4(c, 1.0);
				#include <fog_fragment>
			}`,
    fog: true,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
  });
  const m = new THREE.Mesh(geo, mat);
  m.frustumCulled = false;
  return m;
}

// ---------- Đom đóm ----------
// Chấm sáng cộng màu, nhấp nháy theo nhịp riêng; bề rộng tối thiểu theo khoảng cách để ở xa không nhấp nháy răng cưa.
export function taoDomDom(so, diemDat) {
  const nn = taoNgauNhien(88);
  const goc = new Float32Array(so * 3),
    pha = new Float32Array(so),
    tan = new Float32Array(so);
  for (let i = 0; i < so; i++) {
    const p = diemDat(nn, i);
    goc[i * 3] = p.x;
    goc[i * 3 + 1] = p.y;
    goc[i * 3 + 2] = p.z;
    pha[i] = nn();
    tan[i] = nn.khoang(0.6, 1.5);
  }
  const geo = new THREE.InstancedBufferGeometry();
  const q = new THREE.PlaneGeometry(1, 1);
  geo.index = q.index;
  geo.attributes.position = q.attributes.position;
  geo.attributes.uv = q.attributes.uv;
  geo.setAttribute('aGoc', new THREE.InstancedBufferAttribute(goc, 3));
  geo.setAttribute('aPha', new THREE.InstancedBufferAttribute(pha, 1));
  geo.setAttribute('aTan', new THREE.InstancedBufferAttribute(tan, 1));
  geo.instanceCount = so;
  const mat = new THREE.ShaderMaterial({
    uniforms: Object.assign({}, CHUNG, RUNG),
    vertexShader: /* glsl */ `
			uniform float uTime;
			attribute vec3 aGoc; attribute float aPha; attribute float aTan;
			varying vec2 vUv; varying float vSang;
			void main(){
				vec3 p = aGoc + vec3(sin(uTime * 0.31 * aTan + aPha * 17.0) * 1.6 + sin(uTime * 0.73 + aPha * 5.0) * 0.4,
				                     sin(uTime * 0.47 * aTan + aPha * 11.0) * 0.7,
				                     cos(uTime * 0.29 * aTan + aPha * 23.0) * 1.6);
				vec3 phai = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
				vec3 len = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
				float kc = length(cameraPosition - p);
				float day = max(0.13, kc * 0.0045);
				float s = fract(uTime / (2.2 + aPha * 2.8) + aPha * 7.0);
				float nhay = smoothstep(0.0, 0.07, s) * (1.0 - smoothstep(0.22, 0.5, s));
				vSang = nhay * pow(0.13 / day, 1.3) * exp(-kc * 0.008);
				vUv = uv;
				gl_Position = projectionMatrix * viewMatrix * vec4(p + (phai * position.x + len * position.y) * day * 2.2, 1.0);
			}`,
    fragmentShader: /* glsl */ `
			uniform float uDomDom;
			varying vec2 vUv; varying float vSang;
			void main(){
				float r = length(vUv * 2.0 - 1.0);
				float a = (exp(-r * r * 7.0) * 0.6 + exp(-r * r * 50.0) * 0.4) * vSang * uDomDom;
				if (a < 0.002) discard;
				gl_FragColor = vec4(vec3(0.9, 1.0, 0.38) * 7.0, min(a, 1.0));
			}`,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const m = new THREE.Mesh(geo, mat);
  m.frustumCulled = false;
  m.renderOrder = 8;
  return m;
}

// ---------- Nấm phát sáng (ban đêm) ----------
export function taoNam(viTri) {
  const mu = new THREE.SphereGeometry(1, 14, 6, 0, Math.PI * 2, 0, Math.PI * 0.5)
    .scale(0.13, 0.08, 0.13)
    .translate(0, 0.15, 0);
  const chan = new THREE.CylinderGeometry(0.022, 0.034, 0.16, 6).translate(0, 0.08, 0);
  const g = gopHinh([mu.toNonIndexed(), chan.toNonIndexed()]);
  const mat = new THREE.MeshStandardMaterial({
    color: 0xcfd6c8,
    roughness: 0.6,
    emissive: new THREE.Color(0.25, 1.0, 0.85),
    emissiveIntensity: 0,
  });
  const im = new THREE.InstancedMesh(g, mat, viTri.length);
  const m4 = new THREE.Matrix4(),
    q = new THREE.Quaternion();
  viTri.forEach((v, i) => {
    q.setFromEuler(new THREE.Euler(v.nx || 0, v.xoay || 0, v.nz || 0));
    m4.compose(new V(v.x, v.y, v.z), q, new V(v.co, v.co, v.co));
    im.setMatrixAt(i, m4);
  });
  im.userData.matNam = mat;
  return im;
}

// ---------- Đồng thau, gỗ, dây ----------
export function taoChatLieuGo() {
  const m = new THREE.MeshStandardMaterial({ color: 0x6b4a32, roughness: 0.82, metalness: 0 });
  m.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vGo;')
      .replace(
        '#include <project_vertex>',
        `#include <project_vertex>
				{ mat4 gm = modelMatrix;
				#ifdef USE_INSTANCING
				gm = modelMatrix * instanceMatrix;
				#endif
				vGo = (gm * vec4(transformed, 1.0)).xyz; }`,
      );
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>\nvarying vec3 vGo;\n${GLSL_NHIEU}`)
      .replace(
        '#include <map_fragment>',
        `#include <map_fragment>
				float tho = nh_noise(vGo * vec3(9.0, 1.2, 9.0)) * 0.5 + nh_noise(vGo * vec3(2.0, 0.4, 2.0)) * 0.5;
				diffuseColor.rgb *= 0.72 + 0.4 * tho;`,
      );
  };
  m.customProgramCacheKey = () => 'goRung';
  return m;
}

// Đèn lồng kính khung đồng: hai InstancedMesh (khung, kính) + dây treo.
export function taoDenLong(ds, matDong) {
  const khung = [
    new THREE.ConeGeometry(0.2, 0.16, 8, 1, true).translate(0, 0.27, 0),
    new THREE.CylinderGeometry(0.17, 0.17, 0.035, 12).translate(0, 0.18, 0),
    new THREE.CylinderGeometry(0.15, 0.18, 0.05, 12).translate(0, -0.18, 0),
    new THREE.TorusGeometry(0.05, 0.012, 6, 12).translate(0, 0.38, 0),
  ];
  for (let k = 0; k < 4; k++) {
    const a = (k / 4) * Math.PI * 2 + 0.785;
    khung.push(
      new THREE.CylinderGeometry(0.013, 0.013, 0.36, 4).translate(
        Math.cos(a) * 0.155,
        0,
        Math.sin(a) * 0.155,
      ),
    );
  }
  const gKhung = gopHinh(khung.map((g) => g.toNonIndexed()));
  const gKinh = new THREE.CylinderGeometry(0.13, 0.13, 0.32, 14);
  const matKinh = new THREE.MeshBasicMaterial({ color: new THREE.Color(1, 0.62, 0.3) });
  const imK = new THREE.InstancedMesh(gKhung, matDong, ds.length);
  const imG = new THREE.InstancedMesh(gKinh, matKinh, ds.length);
  const daySo = ds.filter((d) => d.treo > 0);
  const imD = new THREE.InstancedMesh(
    new THREE.CylinderGeometry(0.008, 0.008, 1, 4).translate(0, 0.5, 0),
    matDong,
    Math.max(1, daySo.length),
  );
  const m4 = new THREE.Matrix4(),
    q = new THREE.Quaternion();
  let j = 0;
  ds.forEach((d, i) => {
    const s = d.co || 1;
    m4.compose(d.p, q, new V(s, s, s));
    imK.setMatrixAt(i, m4);
    imG.setMatrixAt(i, m4);
    if (d.treo > 0) {
      m4.compose(d.p.clone().add(new V(0, 0.4 * s, 0)), q, new V(1, d.treo, 1));
      imD.setMatrixAt(j++, m4);
    }
  });
  imD.count = j;
  imK.castShadow = true;
  imG.userData.denLong = true;
  const nhom = new THREE.Group();
  nhom.add(imK, imG, imD);
  return nhom;
}

// Chòi quan sát: sàn gỗ vòng quanh thân, vành và lan can đồng, thanh chống chéo.
export function taoChoi(tam, y, rTrong, rong, matDong, matGo, hoCau = []) {
  const nhom = new THREE.Group();
  const rG = rTrong + rong / 2;
  const soVan = Math.round((2 * Math.PI * rG) / 0.42);
  const imV = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), matGo, soVan);
  const d = new THREE.Object3D();
  for (let i = 0; i < soVan; i++) {
    const a = (i / soVan) * Math.PI * 2;
    d.position.set(tam.x + Math.cos(a) * rG, y, tam.z + Math.sin(a) * rG);
    d.rotation.set(0, -a, 0);
    d.scale.set(rong, 0.11, 0.38);
    d.updateMatrix();
    imV.setMatrixAt(i, d.matrix);
  }
  imV.castShadow = imV.receiveShadow = true;
  nhom.add(imV);
  const vanh = (r, yy, ong, k = 120) => {
    const m = new THREE.Mesh(new THREE.TorusGeometry(r, ong, 8, k).rotateX(Math.PI / 2), matDong);
    m.position.set(tam.x, yy, tam.z);
    m.castShadow = true;
    nhom.add(m);
    return m;
  };
  const rN = rTrong + rong;
  vanh(rN, y - 0.06, 0.09);
  vanh(rTrong + 0.25, y - 0.1, 0.07);
  // lan can: chừa lối ra cầu (hoCau: các góc có cầu)
  const ho = (a) =>
    hoCau.some((h) => Math.abs(((((a - h) % (Math.PI * 2)) + Math.PI * 3) % (Math.PI * 2)) - Math.PI) < 0.16);
  const soCot = Math.round((2 * Math.PI * rN) / 1.5);
  const cot = [];
  for (let i = 0; i < soCot; i++) {
    const a = (i / soCot) * Math.PI * 2;
    if (!ho(a)) cot.push(a);
  }
  const imC = new THREE.InstancedMesh(
    new THREE.CylinderGeometry(0.04, 0.05, 1.12, 6).translate(0, 0.56, 0),
    matDong,
    cot.length,
  );
  cot.forEach((a, i) => {
    d.position.set(tam.x + Math.cos(a) * (rN - 0.08), y, tam.z + Math.sin(a) * (rN - 0.08));
    d.rotation.set(0, 0, 0);
    d.scale.set(1, 1, 1);
    d.updateMatrix();
    imC.setMatrixAt(i, d.matrix);
  });
  imC.castShadow = true;
  nhom.add(imC);
  // tay vịn: các đoạn cung giữa những lối ra
  const cung = [];
  const buoc = (Math.PI * 2) / 180;
  let dang = [];
  for (let k = 0; k <= 180; k++) {
    const a = k * buoc;
    if (ho(a) || k === 180) {
      if (dang.length > 1) cung.push(dang);
      dang = [];
    } else dang.push(a);
  }
  for (const c of cung)
    for (const [yy, rr] of [
      [y + 1.1, 0.05],
      [y + 0.58, 0.028],
    ]) {
      const pts = c.map(
        (a) => new V(tam.x + Math.cos(a) * (rN - 0.08), yy, tam.z + Math.sin(a) * (rN - 0.08)),
      );
      const m = new THREE.Mesh(
        new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), Math.max(4, pts.length), rr, 6, false),
        matDong,
      );
      nhom.add(m);
    }
  // thanh chống chéo từ thân ra mép sàn
  const chong = [];
  const soChong = Math.round(rN * 2.2);
  for (let i = 0; i < soChong; i++) {
    const a = ((i + 0.5) / soChong) * Math.PI * 2;
    const p0 = new V(tam.x + Math.cos(a) * (rTrong - 0.2), y - 3.4, tam.z + Math.sin(a) * (rTrong - 0.2));
    const p1 = new V(tam.x + Math.cos(a) * (rN - 0.3), y - 0.14, tam.z + Math.sin(a) * (rN - 0.3));
    const dai = p0.distanceTo(p1);
    const g = new THREE.CylinderGeometry(0.06, 0.06, dai, 6).translate(0, dai / 2, 0);
    g.applyQuaternion(
      new THREE.Quaternion().setFromUnitVectors(new V(0, 1, 0), p1.clone().sub(p0).normalize()),
    );
    g.translate(p0.x, p0.y, p0.z);
    chong.push(g.toNonIndexed());
  }
  const mc = new THREE.Mesh(gopHinh(chong), matDong);
  mc.castShadow = true;
  nhom.add(mc);
  return nhom;
}

// Cầu treo giữa hai chòi: ván gỗ theo đường võng, hai dây đỡ, tay vịn dây, dây treo dọc; trả về chỗ treo đèn.
export function taoCauTreo(A, B, matGo, matDay, matDong) {
  const nhom = new THREE.Group();
  const L = A.distanceTo(B);
  const vong = 0.9 + L * 0.03;
  const huong = B.clone().sub(A).setY(0).normalize();
  const ngang = new V(-huong.z, 0, huong.x);
  const diem = (t, lech = 0, cao = 0, vv = vong) =>
    A.clone()
      .lerp(B, t)
      .add(new V(0, -4 * vv * t * (1 - t) + cao, 0))
      .addScaledVector(ngang, lech);
  const soVan = Math.round(L / 0.4);
  const imV = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), matGo, soVan);
  const d = new THREE.Object3D();
  for (let i = 0; i < soVan; i++) {
    const t = (i + 0.5) / soVan;
    d.position.copy(diem(t));
    d.lookAt(diem(Math.min(1, t + 0.01)));
    d.rotateZ(Math.sin(i * 7.1) * 0.03);
    d.scale.set(1.45, 0.06, 0.3);
    d.updateMatrix();
    imV.setMatrixAt(i, d.matrix);
  }
  imV.castShadow = imV.receiveShadow = true;
  nhom.add(imV);
  const day = (fn, r) => {
    const pts = [];
    for (let k = 0; k <= 40; k++) pts.push(fn(k / 40));
    const m = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 80, r, 6, false),
      matDay,
    );
    m.castShadow = true;
    nhom.add(m);
  };
  for (const s of [-1, 1]) {
    day((t) => diem(t, s * 0.74, -0.05), 0.035);
    day((t) => diem(t, s * 0.8, 1.05, vong * 0.78), 0.03);
  }
  // dây treo dọc (thanh đồng mảnh)
  const doc = [];
  for (let i = 2; i < soVan - 1; i += 3)
    for (const s of [-1, 1]) {
      const t = i / soVan;
      const p0 = diem(t, s * 0.76, -0.03),
        p1 = diem(t, s * 0.8, 1.05, vong * 0.78);
      const dai = p0.distanceTo(p1);
      const g = new THREE.CylinderGeometry(0.012, 0.012, dai, 4).translate(0, dai / 2, 0);
      g.applyQuaternion(
        new THREE.Quaternion().setFromUnitVectors(new V(0, 1, 0), p1.clone().sub(p0).normalize()),
      );
      g.translate(p0.x, p0.y, p0.z);
      doc.push(g.toNonIndexed());
    }
  nhom.add(new THREE.Mesh(gopHinh(doc), matDong));
  const choDen = [0.22, 0.5, 0.78].map((t, k) => diem(t, (k % 2 ? 1 : -1) * 0.95, 0.55, vong * 0.78));
  return { nhom, choDen, diem };
}

// Tinh thể hồng (đích nhiệm vụ): lăng trụ sáu cạnh hai đầu chóp, vỏ trong + lõi phát sáng, hai vòng đồng khắc phù văn.
export function taoTinhTheHong(x, y, z, taoChatLieuDong) {
  const nhom = new THREE.Group();
  nhom.position.set(x, y, z);
  const tinh = (r, h, chop) =>
    new THREE.LatheGeometry(
      [
        new THREE.Vector2(0, -h / 2 - chop),
        new THREE.Vector2(r * 0.96, -h / 2),
        new THREE.Vector2(r * 1.04, -h * 0.1),
        new THREE.Vector2(r, h / 2),
        new THREE.Vector2(0, h / 2 + chop),
      ],
      6,
    );
  const mat = new THREE.MeshPhysicalMaterial({
    color: 0xff86bd,
    emissive: 0x7a1442,
    emissiveIntensity: 0.6,
    roughness: 0.04,
    metalness: 0,
    clearcoat: 1,
    clearcoatRoughness: 0.02,
    iridescence: 0.6,
    iridescenceIOR: 1.45,
    flatShading: true,
    transparent: true,
    opacity: 0.55,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  mat.envMapIntensity = 3.0;
  const matLoi = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.0, 0.45, 1.2) });
  const tt = new THREE.Group();
  const vo = new THREE.Mesh(tinh(1.05, 2.6, 1.3), mat);
  vo.renderOrder = 7;
  const loi = new THREE.Mesh(tinh(0.42, 2.0, 0.7), matLoi);
  loi.userData.loiDen = [2.0, 0.45, 1.2];
  tt.add(loi, vo);
  for (let k = 0; k < 5; k++) {
    const nho = new THREE.Mesh(tinh(0.36, 0.85, 0.45), mat);
    const a = (k / 5) * Math.PI * 2 + 0.4;
    nho.position.set(Math.cos(a) * 0.72, -1.35 + k * 0.1, Math.sin(a) * 0.72);
    nho.rotation.set(Math.sin(a) * 0.7, 0, -Math.cos(a) * 0.7);
    nho.renderOrder = 7;
    tt.add(nho);
  }
  nhom.add(tt);
  const manh = [];
  const matManh = mat.clone();
  matManh.opacity = 0.8;
  for (let i = 0; i < 7; i++) {
    const m = new THREE.Mesh(tinh(0.13, 0.38, 0.2), matManh);
    m.renderOrder = 7;
    nhom.add(m);
    manh.push(m);
  }
  const dong = taoChatLieuDong({ gi: 0.25, nham: 0.25, mau: 0xd6a04a });
  const v1 = new THREE.Mesh(new THREE.TorusGeometry(3.0, 0.1, 10, 120), dong);
  const v2 = new THREE.Mesh(new THREE.TorusGeometry(3.4, 0.065, 8, 120), dong);
  const imRune = new THREE.InstancedMesh(new THREE.BoxGeometry(0.4, 0.2, 0.08), dong, 24);
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    imRune.setMatrixAt(
      i,
      new THREE.Matrix4().compose(
        new V(Math.cos(a) * 3.0, Math.sin(a) * 3.0, 0),
        new THREE.Quaternion().setFromAxisAngle(new V(0, 0, 1), a + Math.PI / 2),
        new V(1, 1, 1),
      ),
    );
  }
  const vongNgoai = new THREE.Group();
  vongNgoai.add(v1, imRune);
  const vongTrong = new THREE.Group();
  vongTrong.add(v2);
  nhom.add(vongNgoai, vongTrong);
  const den = new THREE.PointLight(0xff5fae, 50, 38, 1.6);
  nhom.add(den);
  nhom.userData.den = den;
  nhom.userData.capNhat = (t) => {
    tt.rotation.y = t * 0.4;
    tt.position.y = 0;
    vongNgoai.rotation.set(Math.sin(t * 0.3) * 0.26, Math.cos(t * 0.25) * 0.25, t * 0.18);
    vongTrong.rotation.set(t * 0.4, Math.PI / 3, t * 0.2);
    manh.forEach((m, i) => {
      const a = t * 0.7 + (i / 7) * Math.PI * 2;
      m.position.set(Math.cos(a) * 2.0, Math.sin(a * 2 + i) * 0.6, Math.sin(a) * 2.0);
      m.rotation.set(t + i, t * 1.3 + i, 0);
    });
  };
  return nhom;
}
