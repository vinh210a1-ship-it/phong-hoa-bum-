import { taoQuang } from './khong-khi.js';
// Trạm nghe đáy biển. Đường bay đi qua khe giữa hai cột, dưới quả lắc.
import * as T from 'three';
import { gopHinh, taoNgauNhien } from '../../vinh-cao/js/chung.js';

const V = T.Vector3,
  { sin, cos, PI } = Math,
  tau = 2 * PI;
const vi = (x, y, z) => new V(x, y, z);
const diem = (a, r, y, z = 3) => vi(r * sin(a), y, z + r * cos(a));
const tien = (ds, n) =>
  new T.LatheGeometry(
    ds.map((q) => new T.Vector2(...q)),
    n,
  );

function hopKim() {
  const m = new T.MeshStandardMaterial({ color: 0xffffff, metalness: 0.39, roughness: 0.39 });
  // Lớp đồng gió, dải hoa văn chấm lõm và ánh nước hắt từ miệng chuông.
  m.onBeforeCompile = (sh) => {
    sh.vertexShader =
      'varying vec3 chPos;\n' +
      sh.vertexShader.replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
    chPos=position-vec3(0.,0.,3.);`,
      );
    sh.fragmentShader =
      `
    varying vec3 chPos;
    float chHam(vec3 p) {
      p=fract(p*vec3(.1357,.1193,.1327));
      p+=dot(p,p.yzx+13.32);
      return fract((p.y+p.z)*p.x);
    }
    float chHat(vec3 p) {
      vec3 f=fract(p),a=f*f*(3.-2.*f),o=floor(p);
      vec3 x=vec3(1.,0.,0.),y=x.yxz,z=x.yzx;
      return mix(mix(mix(chHam(o),chHam(o+x),a.x),mix(chHam(o+y),chHam(o+x+y),a.x),a.y),
        mix(mix(chHam(o+z),chHam(o+x+z),a.x),mix(chHam(o+y+z),chHam(o+x+y+z),a.x),a.y),a.z);
    }
  ` +
      sh.fragmentShader.replace(
        '#include <color_fragment>',
        `
      #include <color_fragment>
      vec3 p=chPos;
      float chiTiet=chHat(28.*p);
      float oxit=chHat(2.3*p)*.54+chHat(9.2*p)*.27+.19*chiTiet;
      float ri=smoothstep(.58,.71,oxit);
      float a=atan(p.x,p.z+1.e-5);
      float mat=cos(6.*a);
      float d1=p.y-14.78-.68*mat;
      float d2=p.y-14.78+.68*mat;
      float d3=p.y-17.48+.62*cos(12.*a);
      float cham=length(vec2(fract(a*22.91831+.5)-.5, min(min(abs(d1),abs(d2)),abs(d3))*2.65));
      float dotMark=1.-smoothstep(.16,.23,cham);
      float duong=1.-smoothstep(.008,.034,abs(p.y-14.8-.61*sin(12.*a)));
      vec3 dong=mix(vec3(.73,.33,.078),vec3(.039,.19,.18),ri)*(.65+.55*chiTiet);
      float tia=pow(max(0.,cos(a+.43)),17.)*.72+pow(max(0.,cos(a-1.07)),22.)*.5;
      dong=mix(dong,vec3(.84,.54,.12),duong*.78);
      diffuseColor.rgb=mix(dong,vec3(.027,.014,.008),dotMark);
      totalEmissiveRadiance+=diffuseColor.rgb*(.15+tia);
      totalEmissiveRadiance+=vec3(.005,.16,.17)*(1.-smoothstep(13.1,14.,p.y));
  `,
      );
  };
  return m;
}

export function taoChuong(scene, low) {
  const rng = taoNgauNhien(29081),
    rd = rng.khoang;
  const nhom = new T.Group();
  nhom.name = 'Trạm nghe cá voi';
  scene.add(nhom);
  const mat = (color, metalness, roughness, emissive) =>
    new T.MeshStandardMaterial({ color, metalness, roughness, emissive });
  const dong = mat(0xe99945, 0.48, 0.36, 0x582d09),
    vang = mat(0xffd681, 0.48, 0.26, 0x966025),
    chan = mat(0x623c26, 0.44, 0.51, 0x210f09),
    lam = mat(0x123b42, 0.28, 0.38, 0x052431),
    mai = mat(0x168386, 0.34, 0.34, 0x0b6169),
    bac = mat(0xd4f5ed, 0.4, 0.3, 0x236778);
  const da = new T.MeshStandardMaterial({
    vertexColors: true,
    flatShading: true,
    roughness: 0.91,
    emissive: 0x060817,
  });
  const buoc = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.94, emissive: 0x0e1726 });
  const thoiGian = { value: 0 };
  const chanDen = [];
  // Ánh đèn phản trên đá bậc thang, không thêm nguồn sáng động vào cả cảnh.
  function daDuoiNuoc(m, duongCau) {
    m.onBeforeCompile = (sh) => {
      sh.uniforms.chTime = thoiGian;
      const dam = duongCau
        ? chanDen.map((p) => 'chLamp+=exp(-.93*dot(chPos-vec3(' + p + '),chPos-vec3(' + p + ')));').join('')
        : '';
      sh.vertexShader =
        'varying vec3 chPos;\n' +
        sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n chPos=position;');
      sh.fragmentShader =
        'varying vec3 chPos; uniform float chTime;\n' +
        sh.fragmentShader.replace(
          '#include <color_fragment>',
          `
       #include <color_fragment>
       vec2 chUV=chPos.xz+chPos.y*vec2(.56,.22);
       float chHit=abs(sin(2.74*chUV.x+sin(chUV.y*2.4+chTime*.9))+cos(3.07*chUV.y+sin(chUV.x*2.2-chTime*.43)));
       float chLamp=0.;
       ${dam}
       float vanCh=sin(chPos.y*32.+sin(chPos.z*21.+chPos.x*8.3)+2.1*sin(chPos.x*4.));
       diffuseColor.rgb*=.87+.16*vanCh;
       totalEmissiveRadiance+=vec3(.03,.41,.52)*(.085+.52*diffuseColor.b)*exp(-chHit*12.);
       totalEmissiveRadiance+=vec3(.46,.193,.043)*chLamp;
     `,
        );
    };
    m.customProgramCacheKey = () => (duongCau ? 'cauChuong' : 'daChuong');
  }
  daDuoiNuoc(da, false);
  daDuoiNuoc(buoc, true);
  const bang = new T.MeshBasicMaterial({ color: new T.Color(0.08, 2, 1.6) });
  const lua = new T.MeshBasicMaterial({ color: new T.Color(5, 2.3, 0.57) });
  const voKinh = new T.MeshPhongMaterial({
    color: 0x8ce8f7,
    emissive: 0x276577,
    transparent: true,
    opacity: 0.28,
    shininess: 64,
    depthWrite: false,
    specular: 0xe0fcff,
  });
  voKinh.onBeforeCompile = (sh) => {
    sh.fragmentShader = sh.fragmentShader.replace(
      '#include <opaque_fragment>',
      `
      float tia=pow(max(0.,1.-abs(normal.x+.5)*2.4),4.)*smoothstep(-.18,.34,normal.y)
         +pow(max(0.,1.-abs(normal.x-.77)*4.),3.)*.56;
      float vien=pow(max(0.,1.-abs(dot(normal,normalize(vViewPosition)))),2.);
      diffuseColor.a=clamp(.15+vien*.85+tia*.74,.0,.94);
      outgoingLight+=vec3(.68,1.27,1.68)*(.18+tia+vien*.88);
      #include <opaque_fragment>`,
    );
  };
  const trucY = vi(0, 1, 0);
  // Mỗi chất liệu tĩnh chỉ tốn một lệnh vẽ. Các bộ phận chuyển động gộp theo trục quay.
  const ds = new Map();
  function them(m, g, p, hex) {
    if (p) g.translate(p.x, p.y, p.z);
    if (m.vertexColors) {
      const c = new T.Color(hex),
        size = g.attributes.position.count,
        d = new Float32Array(size * 3);
      for (let i = 0; i < size; i++) c.toArray(d, i * 3);
      g.setAttribute('color', new T.BufferAttribute(d, 3));
    }
    if (!ds.has(m)) ds.set(m, []);
    ds.get(m).push(g);
  }
  function gop(cha) {
    for (const [m, geos] of ds) {
      const mesh = new T.Mesh(geos.length === 1 ? geos[0] : gopHinh(geos), m);
      mesh.castShadow = mesh.receiveShadow = !m.transparent && !m.isMeshBasicMaterial;
      cha.add(mesh);
    }
    ds.clear();
  }
  function cot(m, a, b, r, r2 = r, n = low ? 6 : 9) {
    const d = b.clone().sub(a);
    const g = new T.CylinderGeometry(r2, r, d.length(), n);
    g.applyQuaternion(new T.Quaternion().setFromUnitVectors(trucY, d.normalize()));
    them(m, g, a.clone().lerp(b, 0.5));
  }
  const tru = (m, p, r, h, n = low ? 12 : 22) => them(m, new T.CylinderGeometry(r, r, h, n), p);
  const qua = (m, p, r, sy = 1, n = low ? 7 : 12) =>
    them(m, new T.SphereGeometry(r, n, Math.max(4, Math.round(n * 0.6))).scale(1, sy, 1), p);
  const vanh = (m, p, r, w, ngang = true, n = low ? 20 : 36, k = low ? 5 : 7) => {
    const g = new T.TorusGeometry(r, w, k, n);
    if (ngang) g.rotateX(-PI / 2);
    them(m, g, p);
  };
  function ong(m, ds, r, k = low ? 10 : 18, b = low ? 5 : 8) {
    them(m, new T.TubeGeometry(new T.CatmullRomCurve3(ds), k, r, b, false));
  }

  // Vỏ chuông tiện liên tục trên một tiết diện uốn cong, lót bằng đồng xanh.
  const vo = [
    [4.83, 13.1],
    [4.81, 13.21],
    [4.59, 13.52],
    [4.26, 14.1],
    [3.98, 14.75],
    [3.58, 15.86],
    [3.28, 16.92],
    [3.04, 17.97],
    [2.98, 18.25],
    [2.82, 18.46],
    [2.48, 18.67],
    [1.96, 18.92],
    [1.23, 19.08],
    [0.88, 19.12],
    [0, 19.12],
  ];
  const quanh = low ? 56 : 96;
  them(hopKim(), tien(vo, quanh), vi(0, 0, 3));
  them(
    mai,
    tien(
      [
        [0, 18.8],
        [2.04, 18.35],
        [2.72, 17.89],
        [3.3, 15.86],
        [3.96, 14.1],
        [4.54, 13.1],
        [4.83, 13.1],
      ],
      quanh,
    ),
    vi(0, 0, 3),
  );
  const tam = (y) => vi(0, y, 3);
  for (const [y, r, w, m] of [
    [13.11, 4.79, 0.094, vang],
    [13.32, 4.74, 0.04, dong],
    [13.52, 4.61, 0.046, vang],
    [17.86, 3.07, 0.042, vang],
    [18.21, 3, 0.107, chan],
    [18.27, 3.05, 0.074, vang],
    [18.41, 2.91, 0.042, dong],
    [18.93, 1.96, 0.1, dong],
    [19.19, 1.15, 0.13, vang],
    [13.17, 4.51, 0.052, bang],
    [14.16, 3.91, 0.046, dong],
    [15.9, 3.28, 0.049, lam],
  ]) {
    vanh(m, tam(y), r, w, true, quanh);
  }
  tru(lam, tam(19.19), 1.13, 0.46);
  vanh(dong, tam(19.4), 1.15, 0.074);
  for (let i = 0; i < 24; i++) {
    const a = (i * tau) / 24;
    qua(i % 3 ? chan : vang, diem(a, 3.025, 18.075), 0.077, 1, 6);
    qua(vang, diem(a, 4.695, 13.416), 0.045, 1, 6);
    if (i % 3 === 0) {
      ong(
        dong,
        [diem(a, 2.12, 18.85), diem(a, 1.76, 19.15), diem(a, 1.27, 19.37), diem(a, 0.75, 19.44)],
        0.104,
        6,
      );
      qua(vang, diem(a, 1.82, 19.14), 0.131, 1, 6);
    }
  }
  // Mép trang trí hình la bàn khảm ngọc ở từng hướng.
  for (let i = 0; i < 6; i++) {
    const a = (i * tau) / 6,
      q = new T.Quaternion().setFromEuler(new T.Euler(-0.28, a, 0, 'YXZ'));
    const o = diem(a, 3.46, 16.48);
    const tai = (x, y, z) => vi(x, y, z).applyQuaternion(q).add(o);
    them(lam, new T.CylinderGeometry(0.81, 0.89, 0.14, 32).rotateX(PI * 0.5).applyQuaternion(q), o);
    them(vang, new T.TorusGeometry(0.81, 0.069, 6, 32).applyQuaternion(q), tai(0, 0, 0.074));
    them(dong, new T.TorusGeometry(0.65, 0.03, 5, 24).applyQuaternion(q), tai(0, 0, 0.096));
    const sao = new T.Shape();
    for (let j = 0; j < 16; j++) {
      const u = (tau * j) / 16,
        rr = j % 2 ? 0.142 : j % 4 ? 0.48 : 0.71;
      if (j === 0) sao.moveTo(rr, 0);
      else sao.lineTo(rr * cos(u), rr * sin(u));
      if (j % 4 === 0) qua(dong, tai(0.83 * cos(u), 0.83 * sin(u), 0.135), 0.114, 1, 8);
    }
    sao.closePath();
    them(vang, new T.ShapeGeometry(sao).applyQuaternion(q), tai(0, 0, 0.129));
    qua(bang, tai(0, 0, 0.168), 0.138, 1, 9);
  }
  // Càng treo, con lăn và vòng khoá.
  for (const s of [-1, 1]) {
    ong(
      dong,
      [vi(s * 0.84, 19.35, 3), vi(s * 0.69, 19.98, 3), vi(s * 0.29, 20.36, 3), vi(0, 20.41, 3)],
      0.142,
      10,
    );
  }
  vanh(vang, tam(20.47), 0.513, 0.141, false, 28);
  cot(dong, vi(0, 20.94, 3), vi(0, 22.9, 3), 0.19);
  vanh(dong, vi(0, 22.6, 4.83), 1.23, 0.17, false, 40);
  for (let j = 0; j < 4; j++) {
    const p = vi(1.22 * cos(j * PI * 0.5), 22.6 + 1.22 * sin(j * PI * 0.5), 4.86);
    qua(vang, p, 0.256);
    qua(lam, p.clone().add(vi(0, 0, 0.206)), 0.125);
  }
  gop(nhom);
  const lac = new T.Group();
  lac.position.copy(tam(18.66));
  nhom.add(lac);
  cot(dong, vi(0, 0, 0), vi(0, -5.12, 0), 0.121);
  for (const y of [-3.22, -4.15, -4.4, -4.53]) tru(vang, vi(0, y, 0), 0.193, 0.08);
  const quaLac = vi(0, -5.11, 0);
  qua(lam, quaLac, 0.732, 1, 22);
  vanh(vang, quaLac, 0.727, 0.069);
  vanh(dong, quaLac, 0.732, 0.068, false);
  them(dong, new T.TorusGeometry(0.73, 0.073, 7, 28).rotateY(PI / 2), quaLac);
  for (let j = 0; j < 8; j++) qua(j % 2 ? vang : bang, diem((j * PI) / 4, 0.735, -5.11, 0), 0.12);
  qua(vang, vi(0, -5.93, 0), 0.114);
  gop(lac);

  // Lớp đá bazan ăn mòn. Từng thớ bám theo tiếp tuyến của vòm.
  const sacDa = [0x27344e, 0x264565, 0x223651, 0x354870, 0x34496a, 0x365972, 0x24385c, 0x385666];
  const sacNen = [0x566378, 0x6a7586, 0x465674, 0x617691, 0x7d8388];
  const chon = (bangMau) => bangMau[Math.floor(rng() * bangMau.length)];
  function phien(p, x, y, z, goc = 0, hex = chon(sacDa)) {
    const g = new T.DodecahedronGeometry(1, 0);
    const pts = g.attributes.position;
    for (let i = 0; i < pts.count; i++) {
      const a = pts.getX(i),
        b = pts.getY(i),
        c = pts.getZ(i);
      const r = 1 + 0.13 * sin(6 * a + 12 * b + 5 * c + p.x);
      pts.setXYZ(i, x * r * a + 0.17 * x * b, y * r * b, z * r * c);
    }
    g.computeVertexNormals();
    g.rotateY(rd(-0.33, 0.33)).rotateZ(goc);
    them(da, g, p, hex);
  }
  function vom(path, w, so, thit) {
    const duong = new T.CatmullRomCurve3(path);
    const p = vi(),
      d = vi();
    for (let i = 0; i < so; i++) {
      const u = i / (so - 1);
      duong.getPointAt(u, p);
      duong.getTangentAt(u, d);
      const a = Math.atan2(-d.x, d.y),
        r = w * (0.92 + 0.16 * cos(tau * u));
      phien(p, r * rd(0.89, 1.1), thit, r * 0.91, a);
      for (let j = 0; j < (low ? 3 : 7); j++) {
        const v = rd(-1.6, 1.6),
          dx = cos(a) * r * sin(v),
          dy = sin(a) * r * sin(v);
        phien(
          p.clone().add(vi(dx, dy, r * cos(v) * 0.79)),
          r * rd(0.1, 0.36),
          thit * rd(0.39, 1.02),
          r * rd(0.17, 0.42),
          a + rd(-0.16, 0.16),
        );
      }
    }
  }
  vom(
    [
      vi(-13, -5, 3),
      vi(-12, 5, 3),
      vi(-11.6, 12, 3),
      vi(-8.6, 18.1, 3),
      vi(-4.65, 21.49, 3),
      vi(0, 22.87, 3),
      vi(4.7, 21.5, 3),
      vi(8.32, 18.5, 3),
      vi(11.58, 12, 3),
      vi(12, 5, 3),
      vi(13, -5, 3),
    ],
    1.58,
    31,
    2.6,
  );
  for (const s of [-1, 1]) {
    phien(vi(s * 12, -3.6, 3.5), 3.4, 10, 3.8, 0);
    for (let j = 0; j < 9; j++)
      phien(vi(s * rd(10, 15), rd(-6, 1.1), rd(1.5, 7)), rd(1, 2), rd(3.8, 6), rd(0.6, 1.8), rd(-0.2, 0.2));
    // Ép ống dẫn theo thân cột. Khớp nối có đinh tán và đai ôm đá.
    ong(
      dong,
      [
        vi(s * 10, 6.1, 6),
        vi(s * 10, 9.3, 5.9),
        vi(s * 10.4, 10.3, 5.3),
        vi(s * 10.8, 11.1, 4.92),
        vi(s * 10.35, 14.4, 4.72),
        vi(s * 8.83, 17.82, 4.45),
        vi(s * 7, 19.7, 4.14),
      ],
      0.215,
      30,
    );
    for (const y of [7.3, 8.8, 9]) {
      tru(chan, vi(s * 10, y, 5.93), 0.32, 0.165);
      tru(vang, vi(s * 10, y + 0.03, 5.93), 0.34, 0.067);
    }
    for (const [x, y, a] of [
      [11.8, 10.92, 0.19],
      [7.56, 19.29, 0.93],
    ]) {
      const p = vi(x * s, y, 3);
      const q = new T.Quaternion().setFromAxisAngle(vi(0, 0, 1), a * s);
      them(dong, new T.CylinderGeometry(2.064, 2.064, 0.66, 32, 1, true).applyQuaternion(q), p);
      for (const h of [-0.316, 0.316]) {
        const l = vi(0, h, 0).applyQuaternion(q).add(p);
        them(vang, new T.TorusGeometry(2.067, 0.06, 6, 32).rotateX(PI / 2).applyQuaternion(q), l);
      }
      for (let j = 0; j < 16; j++) {
        const v = diem((tau * j) / 16, 2.085, 0, 0)
          .applyQuaternion(q)
          .add(p);
        qua(chan, v, 0.091, 1, 6);
      }
    }
  }

  const halo = taoQuang();
  function den(p, r) {
    const [x, y, z] = p.toArray();
    chanDen.push([x, y - 1, z].map((v) => v.toFixed(2)).join(','));
    const o = (dy) => vi(x, y + dy * r, z);
    tru(chan, o(0.22), 0.64 * r, 0.38 * r);
    tru(vang, o(0.45), 0.56 * r, 0.11 * r);
    qua(lua, o(1.24), 0.49 * r, 1.53, 10);
    halo(nhom, o(1.24), 0xffae53, r * 8, 0.95);
    vanh(dong, o(1.23), 0.522 * r, 0.051 * r, true, 12, 5);
    for (let k = 0; k < 4; k++) {
      const a = (tau * (k + 0.5)) / 4,
        s = r * sin(a),
        c = r * cos(a);
      ong(
        chan,
        [
          o(0.47).add(vi(0.39 * s, 0, 0.39 * c)),
          o(1.24).add(vi(0.54 * s, 0, 0.54 * c)),
          o(1.98).add(vi(0.37 * s, 0, 0.37 * c)),
        ],
        0.041 * r,
        5,
        4,
      );
    }
    them(dong, new T.CylinderGeometry(0.13 * r, 0.57 * r, 0.31 * r, 10), o(2.09));
    qua(vang, o(2.33), 0.154 * r);
  }
  function rao(a, b, i, coDen = false) {
    const u = vi(0, 1, 0),
      day = a.clone().addScaledVector(u, 1.03),
      cuoi = b.clone().addScaledVector(u, 1.03);
    cot(dong, a, day, 0.092, 0.067, 7);
    tru(chan, a.clone().addScaledVector(u, 0.17), 0.147, 0.32, 7);
    tru(vang, day, 0.12, 0.11, 7);
    cot(dong, day, cuoi, 0.064, 0.064, 7);
    cot(chan, day.clone().addScaledVector(u, -0.76), cuoi.clone().addScaledVector(u, -0.76), 0.034, 0.034, 6);
    if (coDen) den(day, 0.46);
    else qua(vang, day.clone().addScaledVector(u, 0.12), 0.105, 1, 6);
    if (i % 2 === 0) {
      const mid = day.clone().lerp(cuoi, 0.5).addScaledVector(u, -0.37);
      const dir = cuoi.clone().sub(day).normalize();
      const q = new T.Quaternion().setFromUnitVectors(vi(0, 0, 1), dir.clone().cross(u).normalize());
      them(dong, new T.TorusGeometry(0.365, 0.04, 5, 14).applyQuaternion(q), mid);
      qua(bac, mid, 0.082, 1, 6);
      cot(
        dong,
        mid.clone().addScaledVector(dir, -0.37),
        mid.clone().addScaledVector(dir, 0.37),
        0.031,
        0.031,
        5,
      );
    }
  }
  for (const s of [-1, 1]) {
    const x = s * 11;
    for (const [r, y, h, m] of [
      [3.15, 6.1, 0.42, lam],
      [3.21, 6.3, 0.13, dong],
      [3.18, 6.5, 0.38, buoc],
      [2.3, 5.7, 0.4, chan],
    ]) {
      them(m, new T.CylinderGeometry(r, r * 0.98, h, 32), vi(x, y, 5), 0x617189);
    }
    const ds = [];
    for (let j = 0; j <= 16; j++) {
      const a = PI * (-0.69 + j * 0.086);
      ds.push(vi(x + sin(a) * 3.07, 6.68, 5 + cos(a) * 3.07));
    }
    for (let i = 0; i < ds.length - 1; i++)
      if (!(s === 1 && i >= 5 && i <= 9)) rao(ds[i], ds[i + 1], i, i % 5 === 0);
    for (let i = 0; i < 6; i++) {
      const a = (tau * i) / 6;
      cot(chan, vi(x, 2, 5), vi(x + 2.66 * sin(a), 6.03, 5 + 2.66 * cos(a)), 0.178, 0.123);
    }
    tru(lam, vi(x, 3.92, 5), 0.49, 3.75);
    for (const [y, r, m] of [
      [2.02, 0.76, dong],
      [2.31, 0.61, vang],
      [4.72, 0.54, dong],
    ])
      tru(m, vi(x, y, 5), r, 0.16);
    phien(vi(x + s * 0.08, -0.54, 5.7), 1.56, 3.94, 1.36);
    phien(vi(9.74 * s, 3.42, 4.45), 1.52, 2.91, 1.88, -s * 0.37);
    phien(vi(10.84 * s, 1.26, 3.72), 2.24, 3.73, 1.91);
    phien(vi(9.06 * s, 1.26, 3.78), 1.42, 2.93, 1.36, -s * 0.33);
    phien(vi(9.4 * s, 4.6, 5.26), 1.65, 1.15, 1.22, -s * 0.39);
    phien(vi(12.6 * s, 2.1, 6.42), 1.26, 4.43, 1.18, s * 0.36);
    den(vi(s * 11.9, 6.65, 6.31), 0.81);
  }
  const cau = new T.CatmullRomCurve3([
    vi(10, 1.84, 25.4),
    vi(9.3, 3.02, 22.1),
    vi(10.3, 4.26, 18.7),
    vi(12.35, 5.33, 14.76),
    vi(12.4, 6.3, 10.71),
    vi(11, 6.69, 6.36),
  ]);
  function mo(i, lech = 0) {
    const p = cau.getPointAt(i / 32),
      d = cau.getTangentAt(i / 32);
    const a = Math.atan2(d.x, d.z);
    return { p: p.add(vi(-lech * cos(a), 0, lech * sin(a))), a };
  }
  for (let j = 0; j < 32; j++) {
    const { p, a } = mo(j + 0.5);
    them(buoc, new T.BoxGeometry(3.34, 0.74, 0.76).rotateY(a), p.clone().add(vi(0, -0.37, 0)), chon(sacNen));
    for (let k = -1; k <= 1; k++) {
      const v = mo(j + 0.5, k * 1.078).p;
      them(
        buoc,
        new T.BoxGeometry(1.066, 0.12, 0.643).rotateY(a),
        v.clone().add(vi(0, 0.046, 0)),
        chon([0x9d97a1, 0x837f92, 0xaab0b4, 0x878a91]),
      );
    }
    if (j % 2 === 0) {
      for (const s of [-1, 1]) {
        const a = mo(j, s * 1.48).p,
          b = mo(j + 2, s * 1.48).p;
        rao(a, b, j / 2, (j + (s < 0 ? 0 : 4)) % 8 === 0);
      }
    }
    if (j % 12 === 0) phien(p.clone().add(vi(0, -6.6, 0)), 1.66, 6.17, 1.31);
  }
  for (const [i, k] of [
    [1, 12],
    [12, 24],
    [24, 31],
  ]) {
    const q = (i + k) / 2;
    const a = mo(i).p,
      b = mo(k).p,
      m = mo(q).p;
    vom([a.clone().add(vi(0, -4, 0)), m.add(vi(0, -1.31, 0)), b.add(vi(0, -4, 0))], 0.58, 7, 1.3);
  }

  // Chụp thu âm bằng thuỷ tinh và đường ống từ thềm đá về đài.
  phien(vi(13.73, -2.3, 21.9), 3.21, 7.5, 3.41, 0.12);
  phien(vi(13.7, -3.5, 24.6), 2.6, 7.89, 1.82, 0.18);
  phien(vi(15.6, 0.2, 20.9), 2.55, 6.21, 2.7, 0.22);
  const bao = (y) => vi(12.62, y, 21.72);
  tru(lam, bao(4.17), 1.46, 0.72);
  tru(dong, bao(4.49), 1.48, 0.18);
  tru(vang, bao(4.63), 1.29, 0.1);
  them(
    voKinh,
    tien(
      [
        [1.24, 4.65],
        [1.24, 6.51],
        [1.21, 6.8],
        [1.13, 7.07],
        [0.95, 7.31],
        [0.74, 7.49],
        [0.42, 7.61],
        [0.32, 7.74],
        [0.32, 8.08],
      ],
      36,
    ),
    bao(0),
  );
  for (const [h, r] of [
    [4.83, 1.24],
    [7.79, 0.42],
    [8.12, 0.45],
    [8.24, 0.37],
  ])
    vanh(dong, bao(h), r, 0.065);
  tru(chan, bao(8.11), 0.337, 0.69);
  const loXo = [];
  for (let i = 0; i < 76; i++) {
    const a = (i * tau) / 21;
    loXo.push(bao(4.84 + 0.029 * i).add(vi(0.59 * cos(a), 0, 0.59 * sin(a))));
  }
  ong(dong, loXo, 0.06, low ? 45 : 83);
  cot(bang, bao(4.67), bao(7.71), 0.11);
  for (const a of [-2.2, 0.86]) {
    const ds = [...Array(5)].map((_, i) =>
      bao([4.7, 6.61, 7.25, 7.53, 7.85][i]).add(diem(a, [1.27, 1.27, 1.04, 0.8, 0.34][i], 0, 0)),
    );
    ong(dong, ds, 0.037);
  }
  const truc = vi(-0.55, 0, 0.835).normalize();
  const tamKim = bao(6.08).addScaledVector(truc, 1.254);
  const q = new T.Quaternion().setFromUnitVectors(vi(0, 0, 1), truc);
  const dauKim = (x, y, z) => vi(x, y, z).applyQuaternion(q).add(tamKim);
  them(mai, new T.CylinderGeometry(0.423, 0.42, 0.082, 32).rotateX(PI / 2).applyQuaternion(q), tamKim);
  them(vang, new T.TorusGeometry(0.468, 0.076, 7, 32).applyQuaternion(q), tamKim);
  for (let j = 0; j < 16; j++) {
    const a = (tau * j) / 16;
    cot(
      j % 4 ? bac : vang,
      dauKim(0.294 * sin(a), 0.294 * cos(a), 0.05),
      dauKim(0.387 * sin(a), 0.387 * cos(a), 0.05),
      0.018,
      0.014,
      5,
    );
    if (j % 4 === 0) qua(dong, dauKim(0.46 * sin(a), 0.46 * cos(a), 0.046), 0.112, 1, 8);
  }
  cot(vang, dauKim(-0.18, -0.094, 0.07), dauKim(0.31, 0.146, 0.07), 0.045, 0.018);
  qua(mai, dauKim(0, 0, 0.08), 0.087);
  ong(
    dong,
    [
      bao(8.41),
      vi(12.76, 8.98, 21.72),
      vi(14.8, 9.05, 20.89),
      vi(15.6, 8.88, 20.31),
      vi(15.68, 8.68, 18),
      vi(15.28, 8.86, 9),
      vi(13.91, 8.2, 5.89),
      vi(13.71, 7.4, 4.45),
    ],
    0.197,
    42,
    11,
  );
  for (let i = 0; i < 5; i++) {
    const a = bao(5.05).add(diem((i * tau) / 5, 1.218, 0, 0));
    qua(bac, a, 0.062, 1, 6);
  }
  for (const [x, y, z] of [
    [15.68, 8.68, 18],
    [15.56, 8.76, 15],
    [15.31, 8.86, 10],
  ]) {
    cot(chan, vi(x, y, z - 0.18), vi(x, y, z + 0.18), 0.31, 0.31, 12);
    cot(vang, vi(x, y, z - 0.04), vi(x, y, z + 0.05), 0.33, 0.33, 12);
  }
  // Quạt biển có gân và san hô phân nhánh.
  const tim = mat(0xa65fd5, 0.08, 0.58, 0x4f1f72),
    hong = mat(0xe486b2, 0.1, 0.4, 0x642848),
    ngoc = mat(0xffebe0, 0.17, 0.36, 0x5f3934);
  tim.side = hong.side = T.DoubleSide;
  function quat(p, s, a) {
    const root = new T.Shape();
    root.moveTo(0, 0);
    const q = new T.Quaternion().setFromEuler(new T.Euler(-0.13, rd(-0.82, 0.42), a));
    const m = rng() < 0.52 ? tim : hong;
    for (let i = 0; i <= 24; i++) {
      const b = -1.07 + (i * 2.14) / 24,
        r = s * (1.19 - (i % 3 === 1 ? 0.036 : 0) - 0.1 * b * b);
      const x = sin(b) * r * 0.83,
        y = cos(b) * r;
      root.lineTo(x, y);
      if (!(i % 3)) cot(ngoc, p, vi(x, y, 0.01).applyQuaternion(q).add(p), 0.028 * s, 0.009 * s, 4);
    }
    root.closePath();
    them(m, new T.ShapeGeometry(root).applyQuaternion(q), p);
  }
  function sanHo(p, s) {
    const a = rng() * 1.74 - 0.87;
    const m = rng() < 0.6 ? tim : hong;
    function canh(p, le, d, n) {
      const h = rd(0.8, 1.22) * d;
      const b = vi(h * sin(le) * cos(a), h * cos(le), h * sin(le) * sin(a)).add(p);
      const r = 0.116 * d;
      cot(m, p, b, r, r * 0.78, 5);
      if (n) {
        canh(b, le + rd(0.21, 0.74), d * 0.78, n - 1);
        canh(b, le - rd(0.24, 0.7), d * 0.78, n - 1);
      }
    }
    for (let j = 0; j < 3; j++) canh(p, rd(-0.91, 0.96), 0.45 * s, low ? 1 : 2);
  }
  for (const [x, y, z, s] of [
    [11.1, 2.09, 24, 0.96],
    [12.2, 3.83, 22.71, 0.97],
    [13.63, 4.26, 22.51, 0.7],
    [12.84, 5.98, 8.31, 1.32],
    [8.7, 5.31, 5.68, 0.83],
    [-12.95, 6.64, 6.82, 1.41],
    [-10.5, 6.59, 7.61, 0.67],
    [12.42, 13.38, 3.84, 1.02],
    [-10.7, 14.94, 4.17, 0.61],
    [9.4, 17.1, 4.05, 0.56],
    [-7, 20.1, 4.16, 0.74],
    [-8.83, 4.56, 5.12, 0.96],
    [8.52, 2.53, 4.3, 1.09],
  ]) {
    const p = vi(x, y, z);
    phien(p.clone().add(vi(0, -s * 0.22, 0)), s * 0.88, s * 0.79, s * 0.73, 0.08);
    sanHo(p.clone().add(vi(0, 0.3 * s, 0.09)), 1.6 * s);
    quat(p.clone().add(vi(-0.24 * s, 0.15 * s, 0.63 * s)), s * 0.67, 0.47);
    quat(p.clone().add(vi(0.29 * s, 0.22 * s, 0.57 * s)), s * 0.43, -0.48);
  }
  gop(nhom);
  // Truyền sóng từ vành chuông tới biển. Nhịp bám đồng hồ của thử thách.
  const song = [];
  const hinh = new T.TorusGeometry(1, 0.0068, 5, low ? 56 : 92).rotateX(PI / 2);
  for (let i = 0; i < 4; i++) {
    const m = new T.MeshBasicMaterial({
      color: new T.Color(0.09, 2.52, 2.42),
      transparent: true,
      opacity: 0.5,
      blending: T.AdditiveBlending,
      depthWrite: false,
    });
    const o = new T.Mesh(hinh, m);
    nhom.add(o);
    song.push(o);
  }
  const chiThi = [];
  for (const s of [-1, 1]) {
    const o = new T.Mesh(new T.SphereGeometry(0.25, 12, 8), new T.MeshBasicMaterial());
    o.position.set(s * 0.59, 22.62, 4.87);
    nhom.add(o);
    chiThi.push(o);
  }
  return (t, night, progress = 0, phase = -1) => {
    thoiGian.value = t;
    const bat = phase >= 0;
    const xung = bat ? Math.min(1, phase) : 0;
    lac.rotation.z = 0.017 * sin(t * 1.4) + (bat ? 0.16 * sin(PI * xung * 4) * (1 - xung) : 0);
    lua.color.setRGB(5.78, 1.87, 0.31).multiplyScalar((night ? 1.32 : 1) + 0.083 * sin(4.2 * t));
    bang.color.setRGB(0.08, 2, 1.7).multiplyScalar(1 + 0.12 * sin(2 * t) + (bat ? 0.45 : 0));
    song.forEach((o, i) => {
      const u = bat ? xung - i * 0.087 : (t * 0.29 + i / 4) % 1;
      o.visible = u > 0;
      if (!o.visible) return;
      const r = 1 + u * 6.4;
      o.position.set(0, 11.55 - u * 0.62, 3);
      o.scale.set(r, 3.25, r);
      o.material.opacity = (bat ? 0.88 : 0.56) * sin(u * PI);
    });
    chiThi.forEach((o, i) => {
      if (i < progress) o.material.color.setRGB(0.28, 3.2, 2.34);
      else o.material.color.setRGB(0.23, 0.115, 0.036);
    });
  };
}
