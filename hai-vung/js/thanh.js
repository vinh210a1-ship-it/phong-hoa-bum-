import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { taoNgauNhien } from '../../vinh-cao/js/chung.js';

// Đài đo gió. Các kích thước tính theo mét, trục đứng là Y.
export function taoThanh(scene, low) {
  const { sin, cos, PI } = Math,
    tau = PI * 2,
    nn = taoNgauNhien(137),
    rand = nn.khoang,
    V = (...a) => new T.Vector3(...a);
  const quay = [],
    khiCauDong = [],
    goc = V(0, 1, 0);
  const dat = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.86 });
  const kim = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.31, metalness: 0.44 });
  const den = new T.MeshStandardMaterial({
    vertexColors: true,
    emissive: 0xff9641,
    emissiveIntensity: 0.35,
    roughness: 0.36,
  });
  const lua = new T.MeshStandardMaterial({ vertexColors: true, side: T.DoubleSide });
  const su = new T.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.52,
    emissive: 0xffbe7c,
    emissiveIntensity: 0.17,
  });
  const reu = [0x5c7925, 0x9cac31, 0x3c5730, 0x839d34, 0x4b8139],
    da = [0x88716b, 0x685656, 0xa18875, 0x564648, 0x977f70];
  const dong = 0xcd8136,
    vang = 0xffc054,
    canh = 0x75402a,
    soi = 0x3c2122,
    gach = 0xbd3821,
    kem = 0xffeac0;
  const luaGio = { value: 0 };
  lua.onBeforeCompile = (s) => {
    s.uniforms.luaGio = luaGio;
    s.vertexShader =
      'uniform float luaGio;\n' +
      s.vertexShader.replace(
        '#include <begin_vertex>',
        `
   #include <begin_vertex>
   float a=position.x*2.1+position.y*.6-luaGio*4.4;
   transformed.z+=uv.x*(sin(a)*.29+cos(a*1.7)*.075);
   transformed.y+=uv.x*.17*cos(a*.8);
  `,
      );
  };
  // Mỗi cụm có chung vật liệu được ghép một lần, còn trục quay và khí cầu có gốc riêng.
  let nhom;
  function taoCum(x, y, z) {
    const root = new T.Group();
    root.position.set(x, y, z);
    scene.add(root);
    return { root, bo: new Map() };
  }
  function xong() {
    for (const [m, ds] of nhom.bo) {
      const mesh = new T.Mesh(mergeGeometries(ds), m);
      mesh.castShadow = mesh.receiveShadow = true;
      nhom.root.add(mesh);
    }
    nhom.bo.clear();
    return nhom.root;
  }
  const cache = new Map(),
    mau = (c) => {
      if (!cache.has(c)) cache.set(c, new T.Color(c));
      return cache.get(c);
    };
  function them(h, c, m = dat) {
    if (!h.index) h.setIndex(Array.from({ length: h.attributes.position.count }, (_, i) => i));
    if (m !== lua) h.deleteAttribute('uv');
    if (c !== null) {
      const rgb = mau(c),
        arr = new Float32Array(h.attributes.position.count * 3);
      for (let i = 0; i < arr.length; i += 3) rgb.toArray(arr, i);
      h.setAttribute('color', new T.BufferAttribute(arr, 3));
    }
    if (!nhom.bo.has(m)) nhom.bo.set(m, []);
    nhom.bo.get(m).push(h);
  }
  function hop(x, y, z, w, h, d, c, m = dat, ry = 0) {
    them(new T.BoxGeometry(w, h, d).rotateY(ry).translate(x, y, z), c, m);
  }
  function tru(x, y, z, r, h, c, m = dat, n = low ? 10 : 16, b = r) {
    them(new T.CylinderGeometry(r, b, h, n).translate(x, y, z), c, m);
  }
  function noi(a, b, r, c = dong, m = kim, n = low ? 4 : 6) {
    const A = V(...a),
      B = V(...b),
      D = B.clone().sub(A),
      q = new T.Quaternion().setFromUnitVectors(goc, D.clone().normalize());
    them(
      new T.CylinderGeometry(r, r, D.length(), n, 1, true)
        .applyQuaternion(q)
        .translate(...A.lerp(B, 0.5).toArray()),
      c,
      m,
    );
  }
  function cau(x, y, z, r, c, m = kim, n = 8) {
    them(new T.SphereGeometry(r, n, Math.ceil(n * 0.66)).translate(x, y, z), c, m);
  }
  function vanh(x, y, z, r, be, c, rx = 0, ry = 0, rz = 0, n = 32) {
    them(
      new T.TorusGeometry(r, be, low ? 4 : 6, n).rotateX(rx).rotateY(ry).rotateZ(rz).translate(x, y, z),
      c,
      kim,
    );
  }
  function duong(diem, r, c, m = kim, n = 14) {
    const curve = new T.CatmullRomCurve3(diem.map((a) => V(...a)));
    them(new T.TubeGeometry(curve, n, r, low ? 4 : 5, false), c, m);
  }
  function chan(x, y, z, s) {
    tru(x, y + s * 0.55, z, 0.06 * s, s * 1.1, canh, kim, 6);
    tru(x, y + 0.09 * s, z, 0.13 * s, 0.18 * s, dong, kim, 6);
    cau(x, y + 1.13 * s, z, s * 0.112, vang, kim, 6);
  }
  function thanhLan(ds, s) {
    ds.forEach(([x, y, z], i) => {
      chan(x, y, z, s);
      if (!i) return;
      const [a, b, c] = ds[i - 1];
      for (const dy of low ? [0.95] : [0.43, 0.95])
        noi([a, b + s * dy, c], [x, y + s * dy, z], s * 0.045, dong);
    });
  }
  function co(x, y, z, s) {
    noi([x, y, z], [x, y + 2.1 * s, z], 0.048 * s, soi);
    cau(x, y + 2.14 * s, z, s * 0.13, vang);
    const g = new T.PlaneGeometry(s * 3.2, s * 0.79, 16, 4),
      P = g.attributes.position,
      uv = g.attributes.uv;
    for (let i = 0; i < P.count; i++) {
      const u = uv.getX(i),
        v = uv.getY(i);
      P.setXYZ(
        i,
        x + u * s * 3.2 - (u === 1 ? s * Math.min(v, 1 - v) : 0),
        y + P.getY(i) + s * (1.54 + u * 0.28 + sin(u * 6) * 0.11),
        z + s * 0.22 * sin(u * 6.5),
      );
    }
    g.computeVertexNormals();
    them(g, 0xe83019, lua);
  }
  function lucGiac(x, y, z, s, c, m = dat) {
    them(
      new T.IcosahedronGeometry(1)
        .scale(...s)
        .rotateY(nn() * 6)
        .translate(x, y, z),
      c,
      m,
    );
  }
  function dayLeo(x, y, z, w, h) {
    for (let i = 0; i < h; i++) {
      const f = 1 - (0.74 * i) / h;
      lucGiac(
        x + rand(-0.25, 0.25) * w,
        y - i * w * 0.52,
        z + rand(-0.25, 0.25) * w,
        [w * f, w * f * 0.73, w * f * 0.92],
        reu[i === 0 ? 1 : Math.floor(rand(0, 5))],
      );
    }
  }
  function nenDao(r, lon) {
    tru(0, -1.7, 0, r * 0.965, 2.5, 0xb08e65, dat, 24, r * 0.78);
    tru(0, -5.6, 0, r * 0.83, 7.1, 0x544347, dat, 15, r * 0.25);
    const n = lon ? 30 : r > 10 ? 16 : 12;
    for (let i = 0; i < n; i++) {
      const a = (i * tau) / n,
        x = cos(a) * r,
        z = sin(a) * r,
        h = rand(1.6, 5.8);
      lucGiac(x * 0.83, -1.4 - h * 0.46, z * 0.83, [r * 0.2, h, r * 0.2], da[i % 5]);
      if (!low || i % 2 === 0)
        lucGiac(x * 0.75, -3 - h, z * 0.75, [r * 0.113, rand(2, 5.8), r * 0.108], da[(i + 2) % 5]);
      dayLeo(x * 0.951, -0.4, z * 0.951, r * 0.118, nn() < 0.35 ? 6 : 2);
      if ((lon || (r > 10 && i % 2 === 0)) && !low)
        dayLeo(x * 1.018, -1.25, z * 1.018, r * 0.05, Math.floor(rand(4, 15)));
    }
    tru(0, -0.48, 0, r, 0.5, 0xbba37c, dat, 40);
    tru(0, -0.2, 0, r * 1.018, 0.25, 0xf3d2a1, dat, 40);
    tru(0, -0.06, 0, r, 0.12, 0xe1b077, dat, 40);
    if (lon) {
      // Chừa nhịp trống phía bậc thang.
      thanhLan(
        Array.from({ length: 36 }, (_, i) => [
          cos(((i + 8) * tau) / 38) * r,
          0,
          sin(((i + 8) * tau) / 38) * r,
        ]),
        0.9,
      );
    }
  }
  // Toà lầu vuông. Bốn sườn mái võng nhẹ, đầu đao bọc đồng.
  function lau(x, z, w, h, chiTiet = true) {
    const s = w / 4;
    hop(x, h * 0.5, z, w, h, w, 0xf4d4a0);
    for (const [a, b, c] of [
      [0.19, 0.38, 0xa07a56],
      [h - 0.38, 0.35, canh],
      [h - 0.085, 0.22, soi],
    ]) {
      hop(x, a, z, w * 1.13, b, w * 1.13, c);
    }
    for (let i = 0; i < 4; i++) {
      const a = (i * PI) / 2;
      const pt = (u, v, t) => [x + s * (u * cos(a) + t * sin(a)), v, z + s * (t * cos(a) - u * sin(a))];
      hop(...pt(2, h / 2, 2), s * 0.26, h, s * 0.26, 0x8e3b24);
      if (chiTiet) {
        for (const dy of [0.49, h - 0.72]) {
          hop(...pt(2, dy, 2), s * 0.371, 0.16, s * 0.371, dong, kim);
          hop(...pt(0, dy, 2.021), s * 4, 0.077, 0.085, 0xc3753b, dat, a);
        }
        for (const k of [-1, 1]) {
          noi(pt(k * 1.83, h - 0.35, 2.01), pt(k * 1.83, h - 1.18 * s, 2.01), 0.071 * s, canh, dat);
          noi(pt(k * 1.83, h - 1.18 * s, 2.01), pt(k * 1.83, h + 0.095 * s, 2.82), 0.095 * s, canh, dat);
        }
        const stem = h - 0.78;
        noi(pt(0, stem, 2), pt(0, stem + 0.05, 2.55), 0.064 * s, dong);
        noi(pt(0, stem, 2.51), pt(0, stem - 0.52 * s, 2.51), 0.041 * s, dong);
        cau(...pt(0, stem - 0.71 * s, 2.51), 0.221 * s, 0xffb744, den, 8);
        tru(...pt(0, stem - 0.5 * s, 2.51), 0.071 * s, 0.151 * s, dong, kim, 8, 0.28 * s);
      }
      if (i === 0) {
        const w = 0.59 * s,
          h1 = 1.52 * s;
        hop(...pt(0, h1 * 0.5, 2.06), 2 * w, h1, 0.19 * s, soi);
        them(new T.CircleGeometry(w, 12, 0, PI).translate(...pt(0, h1, 2.18)), soi);
        duong(
          Array.from({ length: 9 }, (_, k) =>
            pt(0.68 * cos((k * PI) / 8), h1 + s * 0.68 * sin((k * PI) / 8), 2.21),
          ),
          0.091 * s,
          dong,
          kim,
          8,
        );
        for (const k of [-1, 1]) {
          hop(...pt(0.68 * k, h1 * 0.5, 2.2), 0.15 * s, h1, 0.19 * s, dong, kim);
          hop(...pt(0.26 * k, h1 * 0.5 + 0.08 * s, 2.23), 0.42 * s, h1 - 0.21 * s, 0.046 * s, canh);
          cau(...pt(0.12 * k, h1 * 0.47, 2.27), 0.052 * s, vang, kim, 6);
        }
        hop(...pt(0, 0.12 * s, 2.36), 1.59 * s, 0.19 * s, 0.55 * s, 0xfcd7ad);
      }
      for (const j of chiTiet ? [-1.24, 1.24] : i !== 0 ? [0] : []) {
        const yy = h * 0.591;
        hop(...pt(j, yy, 2.04), 1 * s, 1.76 * s, 0.14 * s, soi, dat, a);
        hop(...pt(j, yy, 2.12), 0.73 * s, 1.38 * s, 0.09 * s, 0xffba51, den, a);
        hop(...pt(j, yy, 2.2), s * 0.07, s * 1.38, s * 0.08, canh, dat, a);
        hop(...pt(j, yy + 0.21 * s, 2.21), s * 0.86, s * 0.1, s * 0.09, canh, dat, a);
        hop(...pt(j, yy - 0.89 * s, 2.17), s * 1.34, s * 0.15, s * 0.52, canh, dat, a);
      }
      const p = (u, v) =>
        pt(
          (0.28 + 2.71 * v) * u,
          h + s * (0.09 + 2.2 * (1 - v) ** 1.85 + 0.66 * u ** 4 * v ** 3),
          0.28 + 2.71 * v,
        );
      const n = chiTiet ? 10 : 4,
        k = chiTiet ? 6 : 2;
      const g = new T.PlaneGeometry(1, 1, n, k),
        P = g.attributes.position;
      for (let j = 0; j <= k; j++)
        for (let l = 0; l <= n; l++) P.setXYZ(j * (n + 1) + l, ...p((2 * l) / n - 1, j / k));
      g.computeVertexNormals();
      them(g, chiTiet ? gach : 0x9c2a1a);
      noi(p(-1, 0), p(1, 0), 0.11 * s, dong);
      const net = Array.from({ length: 9 }, (_, j) => p(j / 4 - 1, 1));
      duong(net, 0.127 * s, canh, kim, chiTiet ? 10 : 5);
      if (chiTiet)
        duong(
          net.map(([x, y, z]) => [x, y + 0.1 * s, z]),
          0.065 * s,
          vang,
          kim,
          8,
        );
      duong(
        Array.from({ length: 7 }, (_, j) => p(-1, j / 6)),
        0.11 * s,
        dong,
        kim,
        chiTiet ? 10 : 5,
      );
      if (chiTiet && !low) {
        for (let j = 1; j < n; j++)
          duong(
            Array.from({ length: 5 }, (_, l) => p((j * 2) / n - 1, l / 4)),
            0.041 * s,
            0xe26531,
            dat,
            5,
          );
        const [a, b, c] = p(-1, 1);
        noi([a, b, c], [a, b - 0.5 * s, c], s * 0.04);
        cau(a, b - 0.67 * s, c, 0.165 * s, 0xffaa46, den);
      }
    }
    tru(x, h + s * 2.3, z, 0.45 * s, 0.2 * s, dong, kim);
    tru(x, h + s * 3.01, z, 0.012, 1.5 * s, vang, kim, 8, 0.185 * s);
    cau(x, h + s * 3.42, z, s * 0.168, dong);
  }
  // Khâu 12 múi lụa từ cổ đốt lên đỉnh khí cầu, lưới dây bám đúng đường khâu.
  function khiCau(x, y, z, r, chin, chiTiet = true) {
    const phan = 12,
      n = phan * (chiTiet && !low ? 6 : 4),
      k = chiTiet && !low ? 21 : 13;
    const vo = new T.PlaneGeometry(1, 1, n, k),
      P = vo.attributes.position;
    const vitri = (a, v, dr = 0) => {
      const d = PI * v,
        H = cos(d),
        D = sin(d) * (1 + 0.205 * H) * (1 - 0.045 * cos(phan * a)) + dr;
      return [x + r * D * sin(a), y + r * H * 1.13, z + r * D * cos(a)];
    };
    const arr = new Float32Array(P.count * 3),
      col = new T.Color();
    for (let j = 0; j <= k; j++)
      for (let i = 0; i <= n; i++) {
        const a = (tau * i) / n,
          f = j / k,
          idx = j * (n + 1) + i;
        P.setXYZ(idx, ...vitri(a, f));
        const doVang = 0.91 + 0.035 * sin(19 * a) - 0.072 * cos(phan * a) - 0.19 * f ** 3;
        col
          .setHex(f > 0.87 ? 0xc33a1e : 0xffe8bf)
          .multiplyScalar(doVang)
          .toArray(arr, idx * 3);
      }
    vo.setAttribute('color', new T.BufferAttribute(arr, 3));
    vo.computeVertexNormals();
    them(vo, null, su);
    const vong = (f) =>
      duong(
        Array.from({ length: phan * 4 + 1 }, (_, i) => vitri((i * tau) / (phan * 4), f, 0.009)),
        0.014 * r,
        dong,
        kim,
        phan * 4,
      );
    vong(0.5);
    vong(0.815);
    if (chiTiet) vong(0.19);
    for (let i = 0; i < phan; i++) {
      const a = (tau * i) / phan;
      duong(
        Array.from({ length: k }, (_, j) => vitri(a, (0.94 * j) / (k - 1), 0.006)),
        r * 0.009,
        canh,
        kim,
        k,
      );
      if (i % 2 === 0) {
        cau(...vitri(a, 0.5, 0.017), 0.052 * r, vang, kim, 6);
        noi(
          vitri(a, 0.815, 0.005),
          [x + r * 0.17 * sin(a), y - r * 1.12, z + r * 0.17 * cos(a)],
          0.018 * r,
          dong,
        );
        noi(
          [x + r * 0.17 * sin(a), y - r * 1.12, z + r * 0.17 * cos(a)],
          [x + r * 0.35 * sin(a), chin, z + r * 0.35 * cos(a)],
          0.009 * r,
          canh,
        );
      }
      if (chiTiet && !low) {
        const mot = Array.from({ length: 6 }, (_, j) =>
          vitri(a + (j * tau) / 60, 0.5 + 0.085 * sin((j * PI) / 5), 0.012),
        );
        duong(mot, 0.0065 * r, dong, kim, 8);
      }
    }
    // Đường vân mây son uốn theo bề mặt mỗi múi.
    if (chiTiet) {
      for (const lan of [0.496, 2.59, 4.68]) {
        const la = (u, v) => vitri(lan + u, 0.672 - v * 0.31, 0.017);
        for (const [u, v, s] of [
          [0, 0.05, 0.153],
          [0.228, -0.025, 0.109],
          [-0.18, -0.054, 0.09],
        ]) {
          const ds = Array.from({ length: 24 }, (_, j) => {
            const a = j * 0.362,
              d = s * (0.15 + (0.85 * j) / 23);
            return la(u + d * cos(a), v + d * sin(a));
          });
          duong(ds, 0.018 * r, 0xbd3116, dat, 26);
        }
        duong(
          [la(0.245, -0.155), la(0, -0.135), la(-0.29, -0.17), la(-0.54, -0.09), la(-0.71, -0.13)],
          0.014 * r,
          0xcf4122,
        );
      }
    }
    tru(x, y - r * 1.097, z, r * 0.19, r * 0.18, dong, kim, 12, r * 0.139);
    tru(x, y - r * 1.205, z, r * 0.142, r * 0.075, 0xffb039, den);
    tru(x, y + r * 1.116, z, 0.16 * r, 0.09 * r, dong, kim);
    cau(x, y + r * 1.176, z, 0.073 * r, vang);
    tru(x, chin, z, 0.4 * r, 0.25, dong, kim, 12, 0.34 * r);
    tru(x, chin - 0.3, z, 0.34 * r, 0.57, canh, dat, 12, 0.23 * r);
  }
  function thienCau() {
    const xx = -18.5,
      yy = 25.04,
      zz = 0.37;
    nhom = taoCum(xx, yy, zz);
    tru(0, -7.72, 0, 3.75, 0.64, 0xdab789, dat, 32, 4.04);
    tru(0, -7.25, 0, 3.38, 0.39, canh, kim, 32);
    tru(0, -6.81, 0, 1.77, 0.69, dong, kim, 32, 3.37);
    for (const [h, r] of [
      [-7.32, 3.4],
      [-6.6, 2.27],
      [-6.32, 2.04],
    ]) {
      tru(0, h, 0, r, 0.133, vang, kim, 32);
    }
    tru(0, -6.27, 0, 1.36, 0.47, canh, kim, 24, 2);
    // Vành đo góc có hai gờ vàng và các vạch chia nổi.
    const xoay = 0.411;
    them(new T.CylinderGeometry(6.17, 6.17, 0.48, 84, 1, true).rotateX(PI / 2).rotateY(xoay), dong, kim);
    for (const s of [-1, 1]) {
      const C = V(0, 0, s * 0.23).applyAxisAngle(goc, xoay);
      vanh(C.x, 0, C.z, 6.17, 0.1, vang, 0, xoay, 0, 80);
      vanh(C.x, 0, C.z, 5.94, 0.072, dong, 0, xoay, 0, 80);
      them(
        new T.RingGeometry(5.94, 6.15, 76).rotateY(xoay + (s < 0 ? PI : 0)).translate(C.x, 0, C.z),
        dong,
        kim,
      );
    }
    for (let i = 0; i < 64; i++) {
      const a = (PI * i) / 32;
      const p = (r, d) => [
        r * cos(a) * cos(xoay) + d * sin(xoay),
        r * sin(a),
        -r * cos(a) * sin(xoay) + d * cos(xoay),
      ];
      if (i % 16 === 0) {
        noi(p(6.02, -0.61), p(6.02, 0.61), 0.57, canh, kim, 16);
        noi(p(6.02, 0.6), p(6.02, 0.69), 0.49, vang, kim, 16);
        cau(...p(6.02, 0.71), 0.25, 0xa6311a);
      } else if (!low || i % 4 === 0) {
        noi(p(6.14, 0.267), p(i % 4 === 0 ? 5.72 : 5.99, 0.267), 0.036, i % 4 === 0 ? vang : soi, kim, 4);
      }
    }
    noi([0, -6.04, 0], [0, 6.04, 0], 0.068, vang);
    cau(0, 0, 0, 2.21, 0xffe6bb, su, 32);
    for (const h of [-1.53, 0, 1.53]) {
      const r = Math.sqrt(2.21 ** 2 - h * h);
      tru(0, h, 0, r + 0.02, 0.19, dong, kim, 36);
      vanh(0, h + 0.093, 0, r + 0.04, 0.039, vang, PI / 2, 0, 0, 42);
    }
    for (let i = 0; i < 6; i++) {
      const a = (i * PI) / 3;
      vanh(0, 0, 0, 2.22, 0.033, dong, 0, a, 0, 36);
    }
    for (let i = 0; i < 3; i++) {
      const a = 0.23 + (i * 2 * PI) / 3;
      for (const [u, v, r] of [
        [0.01, 0.81, 0.345],
        [0.6, 0.56, 0.24],
        [-0.49, 0.53, 0.185],
      ]) {
        const ds = Array.from({ length: 20 }, (_, j) => {
          const aa = 0.43 * j,
            d = r * (0.16 + (0.84 * j) / 19),
            th = a + (u + d * cos(aa)) * 0.51,
            Y = v + d * sin(aa),
            R = Math.sqrt(2.24 ** 2 - Y ** 2);
          return [R * sin(th), Y, R * cos(th)];
        });
        duong(ds, 0.055, 0xc2391f, dat, 22);
      }
    }
    for (const s of [-1, 1]) {
      tru(0, s * 2.19, 0, 1.0, 0.29, canh, kim, 24);
      tru(0, s * 2.39, 0, 0.62, 0.19, vang, kim, 24);
      cau(0, s * 2.66, 0, 0.34, dong);
    }
    cau(0, -3.82, 0, 0.68, 0xffbc60, den, 18);
    vanh(0, -3.82, 0, 0.8, 0.064, vang, PI / 2);
    for (const a of [0, PI * 0.5]) vanh(0, -3.82, 0, 0.7, 0.04, dong, 0, a);
    xong();
    for (const [s, r, v] of [
      [1, 5.5, 0.195],
      [-1, 4.51, -0.25],
    ]) {
      nhom = taoCum(xx, yy, zz);
      const incl = PI * 0.5 + s * 0.56;
      vanh(0, 0, 0, r, 0.117, dong, incl, 0, 0, 68);
      vanh(0, 0, 0, r - 0.167, 0.042, vang, incl, 0, 0, 68);
      for (const i of [0, 1, 2, 3]) {
        const p = V(r * cos((i * PI) / 2), r * sin((i * PI) / 2), 0).applyAxisAngle(V(1, 0, 0), incl);
        cau(...p.toArray(), 0.235, vang);
      }
      quay.push([xong(), v]);
    }
    // Bốn chén hứng gió trên đầu trục.
    nhom = taoCum(xx, yy + 6.81, zz);
    tru(0, 0, 0, 0.08, 1.64, canh, kim);
    for (let i = 0; i < 4; i++) {
      const a = (i * PI) / 2;
      noi([0, 0.53, 0], [0.99 * cos(a), 0.53, 0.99 * sin(a)], 0.045, dong);
      const g = new T.SphereGeometry(0.23, 10, 6, 0, PI)
        .rotateY(-a)
        .translate(0.99 * cos(a), 0.53, 0.99 * sin(a));
      them(g, dong, kim);
    }
    quay.push([xong(), -1.8]);
  }
  // Băng lụa từ đĩa neo rủ xuống thành đá, mép đồng giữ nếp khi có gió.
  function phuon(x, y, z, s, a) {
    const pt = (u, v, w) => [
      x + s * (u * cos(a) + w * sin(a)),
      y + v * s,
      z + s * (-u * sin(a) + w * cos(a)),
    ];
    noi(pt(-0.94, 0.3, 0), pt(0.94, 0.3, 0), 0.083 * s, vang);
    for (const k of [-1, 1]) {
      noi(pt(0.72 * k, 0.3, 0), pt(0.72 * k, 0.3, -0.9), s * 0.055, dong);
      cau(...pt(0.94 * k, 0.3, 0), 0.12 * s, vang);
    }
    const n = 8;
    const flag = new T.PlaneGeometry(1, 1, n, n);
    const g = (u, v) =>
      pt(
        0.73 * u,
        -(v * (3.37 - 0.56 * Math.abs(u))) + 0.24,
        0.21 * sin(v * PI) + 0.107 * sin(v * 4 + u * PI),
      );
    for (let j = 0; j <= n; j++)
      for (let i = 0; i <= n; i++)
        flag.attributes.position.setXYZ(j * (n + 1) + i, ...g((i * 2) / n - 1, j / n));
    flag.computeVertexNormals();
    them(flag, 0xcb2713, dat);
    for (const u of [-0.87, 0.87])
      duong(
        Array.from({ length: 9 }, (_, j) => g(u, j / 8)),
        0.032 * s,
        vang,
        kim,
        8,
      );
    for (const [j, d] of [
      [1, 0.041],
      [0.9, 0.021],
    ])
      duong(
        Array.from({ length: 9 }, (_, i) => g(i / 4 - 1, j)),
        d * s,
        vang,
        kim,
        8,
      );
    // Huy hiệu mây cuộn trên lụa.
    duong(
      Array.from({ length: 23 }, (_, j) => {
        const b = 0.422 * j,
          d = 0.047 + 0.016 * j;
        return pt(d * cos(b), -1 + d * sin(b), 0.39);
      }),
      0.065 * s,
      kem,
      dat,
      23,
    );
    duong(
      [pt(-0.46, -1.45, 0.37), pt(-0.14, -1.52, 0.36), pt(0.13, -1.45, 0.39), pt(0.45, -1.5, 0.39)],
      s * 0.055,
      kem,
      dat,
      6,
    );
    cau(...pt(0, -2.18, 0.39), 0.106 * s, vang, kim);
  }
  // Cầu thang vòng qua tháp, tựa trên những cuốn vòm đá xếp múi.
  function cauThang() {
    const n = 36,
      h = 6.95;
    const p = (u, le = 0, dh = 0) => [
      -16.85 + 4.27 * sin(u * PI * 0.92) + le,
      17.025 - u * h + dh,
      5.78 + 14.8 * u,
    ];
    for (let i = 0; i < n; i++) {
      const u = (i + 0.5) / n,
        [x, y, z] = p(u);
      hop(x, y - 0.23, z, 2.58, 0.46, 0.445, i % 2 ? 0xe7c69c : 0xf2dbb0);
      hop(x, y - 0.078, z + 0.196, 2.61, 0.101, 0.12, 0xb88753);
      for (const s of [-1, 1]) hop(x + s * 1.26, y - 0.55, z, 0.23, 0.78, 0.45, 0xc3946b);
    }
    for (const s of [-1, 1]) {
      thanhLan(
        Array.from({ length: 13 }, (_, i) => p(i / 12, s * 1.15, 0.025)),
        0.86,
      );
      for (let i = 0; i < 3; i++) {
        const u = i / 3;
        const ds = Array.from({ length: 13 }, (_, j) =>
          p(u + j / 36, s * 1.17, -4.3 + 3.29 * Math.sqrt(1 - (j / 6 - 1) ** 2)),
        );
        duong(ds, 0.17, 0xcd9e6f, dat, 18);
        duong(
          ds.map(([x, y, z]) => [x, y - 0.13, z]),
          0.073,
          0xffe1ae,
          dat,
          18,
        );
        for (let j = 1; j < 12; j++) {
          const [x, y, z] = ds[j],
            y2 = p(u + j / 36)[1] - 0.44;
          hop(x, (y + y2) / 2, z, 0.28, y2 - y, 0.44, 0xdbb281);
        }
      }
    }
    for (let i = 0; i <= 3; i++) {
      const [x, y, z] = p(i / 3);
      tru(x, y - 5.7, z, 0.84, 10.87, 0xcfb381, dat, 10, 0.42);
      for (const k of [4.77, 5.31, 8.8]) tru(x, y - k, z, 0.99 - k * 0.035, 0.27, dong, kim);
      tru(x, y - 11.64, z, 0.5, 1.28, dong, kim, 10, 0.036);
      for (const s of [-1, 1]) {
        hop(x + s * 1.08, y - 2.68, z, 0.56, 4.48, 0.52, 0xecd4a8);
        hop(x + s * 1.09, y - 4.61, z, 0.66, 0.37, 0.78, canh);
        noi([x + s * 1.15, y - 4.4, z], [x, y - 6.8, z], 0.138, 0xc38042);
      }
      if (i !== 0) {
        const a = x + 1.15;
        tru(a, y + 1.13, z, 0.067, 2.25, soi, kim);
        tru(a, y + 2.23, z, 0.24, 0.16, vang, kim);
        cau(a, y + 2.56, z, 0.305, 0xffdb80, den);
        tru(a, y + 2.98, z, 0.02, 0.37, dong, kim, 8, 0.39);
      }
      if (i !== 3) dayLeo(x + 1.16, y - 0.63, z, 0.52, 11);
    }
    const [x, y, z] = p(1);
    tru(x, y - 0.35, z + 1.81, 2.18, 0.69, 0xfde6bc);
    tru(x, y - 0.86, z + 1.81, 2.3, 0.4, canh, kim);
    tru(x, y - 2.36, z + 1.81, 2.23, 2.67, 0xb78a57, dat, 12, 0.5);
    for (const s of [-1, 1])
      for (const t of [1, -1]) {
        const px = x + 1.15 * s,
          pz = z + 1.86 + 1.16 * t;
        tru(px, y + 1.7, pz, 0.09, 3.4, canh, kim);
        tru(px, y + 2.92, pz, 0.19, 0.18, dong, kim);
      }
    tru(x, y + 3.16, z + 1.81, 2.36, 0.33, soi, dat, 8);
    tru(x, y + 3.65, z + 1.81, 1.18, 0.75, gach, dat, 8, 2.58);
    tru(x, y + 4.55, z + 1.81, 0.11, 1.11, gach, dat, 8, 1.19);
    tru(x, y + 5.54, z + 1.81, 0.03, 1.02, dong, kim, 8, 0.2);
    cau(x, y + 5.18, z + 1.81, 0.24, vang);
    for (let i = 0; i < 8; i++) {
      const a = (i * PI) / 4;
      duong(
        [
          [x, y + 5.13, z + 1.81],
          [x + 1.22 * sin(a), y + 4.02, z + 1.81 + 1.22 * cos(a)],
          [x + 2.64 * sin(a), y + 3.34, z + 1.81 + 2.64 * cos(a)],
        ],
        0.061,
        vang,
        kim,
        8,
      );
    }
    noi([x, y + 3.05, z + 1.81], [x, y + 2.33, z + 1.81], 0.038);
    cau(x, y + 1.92, z + 1.81, 0.48, 0xffcd63, den, 12);
    vanh(x, y + 1.92, z + 1.81, 0.52, 0.05, dong, PI / 2);
  }
  // Vòm kính xanh của đài thiên văn.
  function vom(x, y, z, r) {
    tru(x, y + r * 0.6, z, r, 1.2 * r, 0xe7c392, dat, 24);
    for (let i = 0; i < 16; i++) {
      const a = (tau * i) / 16;
      hop(x + sin(a) * r, y + r * 0.62, z + cos(a) * r, 0.25 * r, 0.74 * r, 0.065 * r, 0x295469, kim, a);
      hop(x + sin(a) * r, y + r * 0.62, z + cos(a) * r, 0.034 * r, 0.74 * r, 0.082 * r, dong, kim, a);
      const ds = Array.from({ length: 10 }, (_, j) => {
        const b = (PI * j) / 18;
        return [x + sin(a) * cos(b) * r * 1.014, y + r * (1.2 + sin(b)), z + cos(a) * cos(b) * r * 1.014];
      });
      duong(ds, r * 0.018, vang, kim, 10);
    }
    for (const h of [0.12, 1.14, 1.22]) tru(x, y + r * h, z, r * 1.065, r * 0.071, dong, kim, 32);
    them(new T.SphereGeometry(r, 32, 10, 0, tau, 0, PI / 2).translate(x, y + 1.2 * r, z), 0x469e9a, kim);
    vanh(x, y + 1.72 * r, z, 0.86 * r, 0.02 * r, dong, PI / 2);
    tru(x, y + 2.26 * r, z, 0.16 * r, 0.26 * r, canh, kim);
    co(x, y + 2.32 * r, z, 0.46 * r);
  }
  // Khí cầu đung đưa quanh điểm neo dây.
  function treo(x, sol, z, s, rayon, detail = true) {
    nhom = taoCum(x, sol, z);
    khiCau(0, s, 0, rayon, 0, detail);
    khiCauDong.push([xong(), rand(0, 6.28)]);
  }
  nhom = taoCum(-21, 17, -4);
  nenDao(11.68, true);
  lau(-6.62, 2.37, 4.5, 5.99);
  lau(-2.67, -5.5, 4.18, 7.73);
  lau(6.8, -2.8, 3.65, 5.12);
  lau(-4.7, -3.24, 2.54, 4, false);
  co(-6.62, 9.93, 2.37, 1.13);
  co(6.8, 8.35, -2.8, 0.92);
  co(9.09, 0, 3.82, 1.14);
  for (const a of [1.18, -0.17]) {
    phuon(12.63 * sin(a), 0.01, 12.63 * cos(a), 1.39, a);
  }
  for (const s of [-1, 1]) {
    const x = 4.82 + 1.57 * s,
      z = 9.78;
    hop(x, 0.45, z, 0.43, 0.9, 0.43, canh);
    tru(x, 1.4, z, 0.143, 1.36, soi, kim);
    tru(x, 1.99, z, 0.39, 0.18, dong, kim, 8);
    cau(x, 2.38, z, 0.348, 0xffc55b, den);
    tru(x, 2.89, z, 0.03, 0.33, dong, kim, 8, 0.45);
  }
  for (let i = 0; i < 17; i++) {
    const a = (i * tau) / 17;
    if (a > 0.88 && a < 1.43) continue;
    const x = cos(a) * 9.9,
      z = sin(a) * 9.9;
    lucGiac(x, 0.49, z, [1.1, 0.89, 1.09], reu[i % 5]);
    lucGiac(x - 0.56, 0.64, z + 0.35, [0.9, 0.69, 1.09], reu[(i + 4) % 5]);
    if (!low)
      for (let j = 0; j < 8; j++) {
        lucGiac(
          x + rand(-0.85, 0.85),
          rand(0.8, 1.28),
          z + rand(-0.79, 0.79),
          [0.152, 0.146, 0.15],
          j % 3 ? 0xffb540 : 0xd8451d,
        );
      }
  }
  // Cột chịu lực và dây chằng.
  for (const [x, z, h] of [
    [-7, -4, 9],
    [0.28, -7.23, 10.5],
    [5, -7, 9.3],
  ]) {
    tru(x, h * 0.5, z, 0.26, h, dong, kim);
    for (const dx of [-1, 1]) noi([x + dx * 1.58, 0, z + 1.5], [x, h, z], 0.079, canh);
  }
  xong();
  thienCau();
  nhom = taoCum(0, 0, 0);
  cauThang();
  xong();
  treo(-28, 26, -8, 11.3, 5.17);
  treo(-20.72, 27.5, -11.23, 14.5, 5.62);
  treo(-16, 26.3, -11, 9.33, 3.86);
  // Cung điện nổi ở tầng mây thứ hai.
  nhom = taoCum(-23, 24, -65);
  nenDao(13.77, false);
  vom(0, 0.01, -1.7, 5.03);
  tru(-1.31, 5.65, -9.16, 0.32, 11.63, dong, kim);
  for (const sign of [-1, 1]) noi([-1.31, 11.6, -9.16], [-1.31 + 3 * sign, 0, -10.2], 0.112, dong);
  phuon(1.1, 0.1, 14.6, 1.73, 0.06);
  phuon(9.2, 0.1, 11.2, 1.73, 0.73);
  for (const s of [-1, 1]) {
    lau(s * 8, 3.24, 3.71, 5.4, false);
    co(s * 8, 8.5, 3.24, 1.2);
    tru(s * 7, 4.52, -3.3, 0.34, 9.04, canh, kim);
  }
  xong();
  treo(-30, 33, -68.3, 18.17, 8.2, false);
  treo(-16, 33, -68.3, 17.5, 6.82, false);
  treo(-24.31, 35.7, -74.16, 25.5, 9.76, false);
  nhom = taoCum(32, 17, -47);
  nenDao(11.2, false);
  vom(-2.8, 0, 1, 3.78);
  phuon(-2, 0.2, 12.32, 1.83, -0.07);
  phuon(-8.3, 0.2, 9.4, 1.42, -0.62);
  lau(3.57, -1, 4.65, 8.64, false);
  lau(7.16, 3.8, 2.65, 4.7, false);
  lau(-6.9, -3.7, 3.4, 6.3, false);

  xong();
  treo(36, 29, -48, 11.07, 5.07, false);
  // Các trạm đo gió ở xa.
  const daoXa = [
    [67, 27, 4, 9],
    [-76, 27, 6, 7],
    [62, 14, -111, 13],
    [-52, 15, -99, 8],
    [23, 9, -133, 6],
    [-129, 32, -80, 11],
    [90, 22, 81, 11],
    [-24, 14, 115, 12],
    [42, 21, 85, 8],
  ];
  for (let i = 0; i < (low ? 5 : daoXa.length); i++) {
    const [x, y, z, r] = daoXa[i];
    nhom = taoCum(x, y, z);
    nenDao(r, false);
    lau(0, -2, r * 0.62, r * 0.71, false);
    if (r > 8) lau(-r * 0.56, 2, r * 0.34, r * 0.44, false);
    co(0, r * 1.39, -2, r * 0.174);
    xong();
  }
  return (t, dem) => {
    for (const [o, v] of quay) o.rotation.y = t * v + 0.35;
    for (const [o, d] of khiCauDong) {
      o.rotation.z = 0.036 * sin(0.53 * t + d);
      o.scale.y = 1 + 0.016 * cos(0.82 * t + d);
    }
    luaGio.value = t;
    den.emissiveIntensity = dem ? 3 : 0.36;
    su.emissiveIntensity = dem ? 0.32 : 0.14;
  };
}
