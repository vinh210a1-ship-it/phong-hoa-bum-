// Vòm rễ phía trên đường bay. Tọa độ Y hướng lên, mặt nước ở -0,55 m.
import * as THREE from 'three';
import { gopHinh, taoNgauNhien } from '../../vinh-cao/js/chung.js';

import { doCao, MUC_NUOC } from './rung.js';

const V = THREE.Vector3,
  C = THREE.Color,
  TAU = Math.PI * 2;
const { sin, cos } = Math;
const cong = (ds) =>
  new THREE.CatmullRomCurve3(
    ds.map((p) => (p.isVector3 ? p : new V(...p))),
    false,
    'centripetal',
  );
const mau = (hex, k = 1) => new C(hex).multiplyScalar(k);

// Các múi chạy dọc thân có vân riêng. Dùng cùng tọa độ vỏ với cây Mẹ.
function than(ds, rong, vong, doan, hat) {
  const duong = cong(ds),
    dai = duong.getLength();
  const { normals, binormals } = duong.computeFrenetFrames(doan, false);
  const vitri = [],
    sac = [],
    vo = [],
    chiMuc = [];
  for (let j = 0; j <= doan; j++) {
    const t = j / doan,
      tam = duong.getPointAt(t),
      r = rong(t);
    for (let i = 0; i < vong; i++) {
      const a = (i * TAU) / vong,
        ca = cos(a),
        sa = sin(a);
      const xoan = t * 4.8 + hat + 0.24 * sin(t * 17 + hat);
      const gan = 0.09 * cos(a * 3 + xoan) + 0.056 * sin(a * 5 - xoan * 1.2) + 0.03 * sin(a * 8 + t * 11);
      const rr = r * (1 + gan);
      const p = tam
        .clone()
        .addScaledVector(normals[j], rr * ca)
        .addScaledVector(binormals[j], rr * sa);
      vitri.push(p.x, p.y, p.z);
      const co = (1.07 + gan * 1.55) * (0.77 + 0.23 * THREE.MathUtils.smoothstep(p.y, -0.2, 3));
      sac.push(co * 1.28, co * 0.97, co * 0.87);
      vo.push(ca * r + hat, sa * r, t * dai + 15);
      if (j) {
        const u = (j - 1) * vong + i,
          v = (j - 1) * vong + ((i + 1) % vong);
        chiMuc.push(u, v, u + vong, v, v + vong, u + vong);
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(vitri, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(sac, 3));
  g.setAttribute('aVo', new THREE.Float32BufferAttribute(vo, 3));
  g.setIndex(chiMuc);
  g.computeVertexNormals();
  return g;
}

export function taoVomRe(canh, thap, matVo) {
  const nn = taoNgauNhien(19222),
    rong = nn.khoang;
  const nhom = new THREE.Group();
  nhom.name = 'Vòm rễ ngọc';
  canh.add(nhom);
  const re = [],
    tua = [],
    den = [],
    dong = [],
    lua = [],
    day = [],
    bui = [];
  const them = (ds, m, lop = 1) => {
    const o = new THREE.Mesh(gopHinh(ds), m);
    o.layers.set(lop);
    nhom.add(o);
    return o;
  };
  const ong = (ds, d, co, n, k = 5) => ds.push(new THREE.TubeGeometry(cong(d), n, co, k, false));
  const cau = (ds, p, x, y, z, n = 8, m = 5) => {
    ds.push(new THREE.SphereGeometry(1, n, m).scale(x, y, z).translate(p.x, p.y, p.z));
  };
  const truc = [
    [-14, 1, -28],
    [-12, 7, -26.4],
    [-10.7, 12, -25.6],
    [-8.8, 17, -24],
    [-5.7, 21.2, -25.8],
    [-1.5, 23.6, -25],
    [3.4, 26, -26.2],
    [7.2, 26.6, -25.2],
    [12, 25.3, -25.6],
    [15, 22.8, -24.1],
    [18.4, 18.7, -24.6],
    [19.2, 13.7, -24.3],
    [22, 9, -25.1],
    [24, 1, -26],
  ];
  const song = cong(truc);
  const banKinh = (t) => 2.06 + 2.01 * Math.pow(Math.abs(2 * t - 1), 1.7) + 0.29 * sin(11 * t);
  // Xuyên suốt hình vòm, n chỉ ra khỏi cửa, b hướng về người xem.
  function diem(t, goc, r) {
    const p = song.getPointAt(t),
      d = song.getTangentAt(t);
    const n = new V(-d.y, d.x, 0).normalize(),
      b = new V().crossVectors(d, n);
    return p.addScaledVector(n, r * cos(goc)).addScaledVector(b, r * sin(goc));
  }
  const mat = thap ? 0.62 : 1;
  re.push(than(truc, banKinh, thap ? 14 : 23, thap ? 54 : 92, 5));
  for (let k = 0; k < 7; k++) {
    const a = (k * TAU) / 7;
    const laReLon = k % 3 === 0,
      r = laReLon ? 0.97 : 0.48;
    const d = Array.from({ length: 32 }, (_, i) => {
      const t = i / 31,
        goc = a + sin(12 * t + a * 2.5) * 0.46 + t * (laReLon ? 5.8 : -4.5);
      return diem(t, goc, banKinh(t) * (0.92 + 0.1 * sin(a + t * 18)));
    });
    re.push(
      than(
        d,
        (t) => r * (1 + 0.25 * sin(a + t * 21) + 0.25 * cos(t * TAU)),
        thap ? 7 : 10,
        thap ? 47 : 77,
        12 + k,
      ),
    );
  }
  // Gốc tỏa về phía bờ. Các rễ cách mép nước thành nhiều lớp.
  for (const ben of [-1, 1]) {
    const x = (t) => 5 + t * ben;
    const t = ben > 0 ? 1.3 : 0;
    const reGoc = [
      [
        [19, 18, -26],
        [15, 14, -23],
        [13, 9.3, -24],
        [14, 5.6, -21],
        [10, 1.5, -19],
        [6, -1.3, -16],
      ],
      [
        [19, 10, -26],
        [17, 9, -22],
        [15, 6, -18],
        [11.3, 4.2, -15.6],
        [10.4, 2.7, -12],
        [6.7, -1.2, -9],
      ],
      [
        [19, 9, -26],
        [21, 4, -21],
        [19, 3.1, -17],
        [16, 3.4, -13],
        [15, 2, -9],
        [12, -1, -6],
      ],
      [
        [18, 5, -26],
        [14, 5, -24],
        [12, 2.6, -23],
        [9, 1, -25],
        [6, -1.3, -25],
      ],
      [
        [20, 13, -25],
        [23, 8, -22],
        [24.5, 5, -18],
        [28, 3.6, -16],
        [29, 2.6, -12],
        [36, -1, -9],
      ],
      [
        [19, 8, -26],
        [22, 4, -29],
        [27, 3, -33],
        [31, 1.4, -31],
        [35, -1, -33],
      ],
    ];
    reGoc.forEach((pts, k) => {
      const ds = pts.map(([a, h, z]) => [x(a + t), h + t * sin(a), z + t * cos(h)]);
      ds[ds.length - 1][1] = -2.4;
      re.push(
        than(ds, (f) => 0.13 + (k === 0 ? 2.62 : 1.99) * (1 - f), thap ? 7 : 12, thap ? 19 : 32, k * 3 + t),
      );
      for (let j = 0; j < (thap ? 1 : 3); j++) {
        const dongRe = ds.map(([u, v, w], i) => [
          u + 1.28 * cos(i * 1.7 + j * 2),
          v + 1.16 * sin(i * 2.1 + j * 2),
          w + 1.05 * cos(i * 2.3 + j * 3),
        ]);
        dongRe[dongRe.length - 1][1] = -2.4;
        re.push(than(dongRe, (f) => 0.047 + 0.64 * (1 - f), 6, thap ? 13 : 25, k * 4 + j));
      }
    });
  }
  const cot = them(re, matVo, 0);
  cot.receiveShadow = cot.castShadow = true;
  // Chồi lá gân nổi và những cánh hoa xếp quanh nhị vàng.
  const vt = [],
    ms = [],
    id = [];
  function dinh(p, col, co) {
    vt.push(p.x, p.y, p.z);
    ms.push(col.r * co, col.g * co, col.b * co);
    return vt.length / 3 - 1;
  }
  function la(p, huong, ngang, col) {
    const o = dinh(p, col, 0.51);
    const m = p.clone().addScaledVector(huong, 0.51);
    dinh(m.clone().sub(ngang), col, 0.8);
    dinh(m.clone().add(ngang), col, 0.95);
    dinh(m.clone().add(new V(0, 0.033, 0.05)), col, 1.5);
    dinh(p.clone().add(huong), col, 1.27);
    id.push(o, o + 1, o + 3, o, o + 3, o + 2, o + 3, o + 1, o + 4, o + 3, o + 4, o + 2);
  }
  function hoa(p, r, col) {
    const a = nn() * TAU;
    const g = dinh(p, mau(0xff8c47), 1.8);
    for (let i = 0; i < 5; i++) {
      const b = a + (TAU * i) / 5;
      const q = (f) => p.clone().add(new V(r * cos(f), r * sin(f) * 0.87, r * (0.4 - 0.45 * sin(f))));
      const o = dinh(q(b - 0.48), col, 1.03);
      dinh(q(b).lerp(p, -0.18), col, 1.28);
      dinh(q(b + 0.48), col, 1.04);
      id.push(g, o, o + 1, g, o + 1, o + 2);
    }
    const m = p.clone().add(new V(0, 0.015, r * 0.36)),
      vang = mau(0xffd248, 2);
    const ct = dinh(m, vang, 1.5);
    for (let j = 0; j < 5; j++) {
      const b = a + (TAU * j) / 5;
      dinh(m.clone().add(new V(r * 0.26 * cos(b), r * 0.26 * sin(b), 0)), vang, 1);
      id.push(ct, ct + 1 + j, ct + 1 + ((j + 1) % 5));
    }
  }
  function ngon(p, n, heSo) {
    const g = nn() * TAU;
    for (let j = 0; j < n; j++) {
      const a = g + (TAU * j) / n,
        co = heSo * rong(0.59, 1.5);
      const u = new V(cos(a), rong(0.25, 1.43), sin(a)).normalize().multiplyScalar(co);
      const w = new V(-sin(a), 0.22, cos(a)).multiplyScalar(co * 0.16);
      la(p, u, w, mau(nn() > 0.54 ? 0x7eaa31 : 0x507828, rong(0.8, 1.36)));
    }
  }
  const sacHoa = [0xff94a0, 0xffb098, 0xff6a8b, 0xffd6b4, 0xe95479];
  const chum = (p, co) => {
    const k = Math.floor(nn() * sacHoa.length);
    for (let j = 0; j < (thap ? 3 : 6); j++) {
      const a = j * 2.35;
      const q = p.clone().add(new V(cos(a) * 1.55, sin(a) + 0.49, nn() - 0.08).multiplyScalar(co));
      hoa(q, co * rong(0.61, 1.04), mau(sacHoa[(k + (j % 2)) % 5], 1.5));
    }
  };
  for (let i = 0; i < 320 * mat; i++) {
    const t = rong(0.105, 0.91),
      a = rong(-0.1, 1.75);
    const p = diem(t, a, banKinh(t) * rong(0.96, 1.05));
    const r = rong(0.31, 1.11);
    const m = new THREE.DodecahedronGeometry(1, 0).scale(r * 1.22, r * 0.62, r * 0.81);
    m.rotateY(nn() * TAU).translate(p.x, p.y, p.z);
    const c = mau(nn() < 0.25 ? 0xa7ba36 : 0x6b902e, rong(0.5, 1.16));
    const cv = new Float32Array(m.attributes.position.count * 3);
    for (let j = 0; j < cv.length; j += 3) c.toArray(cv, j);
    m.setAttribute('color', new THREE.BufferAttribute(cv, 3));
    bui.push(m);
    const q = p.clone().add(new V(0, r * 0.31, r * 0.44));
    ngon(q, thap ? 4 : 7, r * 0.93);
    if (i % 3 === 0) chum(q, r * 0.4);
  }
  // Lớp dương xỉ gần nước. Mỗi chồi chọn kích thước theo tầm nhìn.
  for (const ben of [-1, 1]) {
    for (let j = 0; j < 144 * mat; j++) {
      const u = rong(13.5, 25),
        z = rong(-25, -10);
      const y = doCao(5 + ben * u, z);
      if (y < MUC_NUOC + 0.07) continue;
      const p = new V(5 + ben * u, y - 0.09, z);
      ngon(p, thap ? 4 : 7, rong(0.4, 1.28));
      if (j % 3 === 0) {
        const q = p.clone().add(new V(0, 0.64, 0));
        ong(tua, [p, q], 0.025, 1, 3);
        chum(q, rong(0.2, 0.44));
      }
    }
  }
  for (let i = 0; i < 35 * mat; i++) {
    const t = 0.16 + 0.66 * nn();
    const p = diem(t, 1.97 + nn() * 0.46, banKinh(t) * 0.9);
    const l = rong(1.9, 6.6) * (Math.abs(t - 0.5) < 0.15 ? 0.47 : 1);
    const ds = [];
    for (let j = 0; j <= 8; j++) {
      const f = j / 8;
      ds.push(p.clone().add(new V(0.25 * sin(6.9 * f + i), -l * f, 0.26 * sin(f * 7.4 - i) + f * 0.44)));
    }
    ong(tua, ds, rong(0.027, 0.061), 13, 4);
    const duong = cong(ds);
    for (let k = 0; k < 15; k++) {
      const q = duong.getPointAt(k / 15);
      const r = rong(0.27, 0.52) * (1 - k / 22);
      la(
        q,
        new V(k % 2 ? r : -r, -r * 0.8, r * 0.3),
        new V(0, r * 0.41, 0.02),
        mau(0x90ac33, rong(0.68, 1.34)),
      );
      if (i % 4 === 0 && k % 4 === 3) hoa(q.clone().add(new V(0, 0, 0.14)), 0.16, mau(0xffb2aa, 1.72));
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(vt, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(ms, 3));
  g.setIndex(id);
  g.computeVertexNormals();
  const laHoa = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide });
  // Phần tán mỏng hắt sáng nhẹ cả khi nằm ngược mặt trời.
  laHoa.onBeforeCompile = (s) => {
    s.fragmentShader = s.fragmentShader.replace(
      '#include <opaque_fragment>',
      'outgoingLight += diffuseColor.rgb * 0.116;\n#include <opaque_fragment>',
    );
  };
  laHoa.customProgramCacheKey = () => 'vomRe_la';
  const hoaRe = new THREE.Mesh(g, laHoa);
  hoaRe.layers.set(1);
  nhom.add(hoaRe);
  them(bui, new THREE.MeshLambertMaterial({ vertexColors: true }));
  them(tua, new THREE.MeshLambertMaterial({ color: 0x4d6231 }));
  // Lồng đèn bằng giấy gân, chụp đồng hai đầu và tua lụa đỏ.
  function longDen(t, dai, r) {
    const goc = diem(t, 2.01, banKinh(t) * 0.86);
    const p = goc.clone().add(new V(0, -dai, 1.4));
    ong(
      day,
      [
        goc,
        goc
          .clone()
          .lerp(p, 0.24)
          .add(new V(0, 0.53, 0.72)),
        p,
      ],
      0.034,
      10,
    );
    cau(den, p, r, 1.14 * r, r, 16, 10);
    for (let k = 0; k < 8; k++) {
      const a = (k * TAU) / 8;
      const arc = Array.from({ length: 7 }, (_, j) => {
        const b = (j / 6 - 0.5) * 2.56;
        return p.clone().add(new V(cos(b) * cos(a), 1.14 * sin(b), cos(b) * sin(a)).multiplyScalar(r));
      });
      ong(dong, arc, 0.021 * r, 11, 4);
    }
    for (const s of [-1, 1]) {
      dong.push(
        new THREE.CylinderGeometry(0.33 * r, 0.33 * r, 0.17 * r, 10).translate(p.x, p.y + 1.11 * r * s, p.z),
      );
      cau(dong, p.clone().add(new V(0, 1.25 * r * s, 0)), 0.15 * r, 0.19 * r, 0.15 * r);
    }
    lua.push(
      new THREE.CylinderGeometry(0.053 * r, 0.125 * r, r * 0.54, 7).translate(p.x, p.y - r * 1.62, p.z),
    );
  }
  for (const [t, dai, r] of [
    [0.188, 4.82, 0.69],
    [0.276, 4.42, 0.86],
    [0.31, 2.74, 0.46],
    [0.405, 3.18, 0.53],
    [0.665, 3.52, 0.71],
    [0.696, 5.8, 0.49],
    [0.823, 3.82, 0.68],
  ]) {
    longDen(t, dai, r);
  }
  const giay = new THREE.MeshBasicMaterial({ color: new C(2.2, 0.97, 0.25) });
  them(den, giay, 0);
  them(dong, new THREE.MeshStandardMaterial({ color: 0xb97426, metalness: 0.57, roughness: 0.32 }));
  them(day, new THREE.MeshLambertMaterial({ color: 0x5e3320 }));
  them(lua, new THREE.MeshLambertMaterial({ color: 0xb71e21, emissive: 0x40040a }));
  // Ba mạch sáng len qua rễ, theo thứ tự người chơi đánh thức đom đóm.
  const mach = [];
  for (const [a, b, pha] of [
    [0.09, 0.34, 0.7],
    [0.28, 0.71, 3.8],
    [0.91, 0.64, -2.3],
  ]) {
    const duong = [];
    for (let j = 0; j <= 30; j++) {
      const f = j / 30,
        t = a + f * (b - a);
      const goc = 1.94 + sin(f * 8.2 + pha) * 0.41;
      const k = Math.min(1, Math.min(f, 1 - f) * 8);
      duong.push(diem(t, goc, banKinh(t) * (0.76 + 0.47 * k) + 0.23 * sin(17 * f)));
    }
    const gan = [];
    ong(gan, duong, 0.157, 55);
    const chinh = cong(duong);
    for (let j = 0; j < 16; j++) {
      const f = 0.1 + j * 0.053;
      const p = chinh.getPointAt(f),
        s = j % 2 ? 1 : -1;
      const k = rong(0.55, 1.4);
      const q = p.clone().add(new V(0.58 * k * s, k, 0.39 * k));
      ong(
        gan,
        [
          p,
          p
            .clone()
            .lerp(q, 0.63)
            .add(new V(-s * 0.15, 0.15, 0)),
          q,
        ],
        0.043,
        5,
        4,
      );
      cau(gan, q, 0.135, 0.19, 0.135, 6, 4);
    }
    const m = new THREE.MeshBasicMaterial({ color: 0x6e7b36 });
    them(gan, m, 0);
    mach.push(m);
  }
  return (t, dem, soDom = 0) => {
    const feu = (dem ? 4.2 : 2.34) + 0.11 * sin(t * 2.15);
    giay.color.setRGB(feu, feu * 0.435, feu * 0.126);
    mach.forEach((m, i) => {
      if (i < soDom) {
        const k = 1.85 + 0.41 * sin(2.38 * t + i);
        m.color.setRGB(0.077 * k, k, 0.66 * k);
      } else {
        m.color.setHex(dem ? 0x23382b : 0x73603d);
      }
    });
  };
}
