import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

// Phi thuyền khảo sát chạy vòng trên tầng mây cao. Mũi tàu hướng theo trục -X.
export function taoTauBay(scene, low) {
  const { sin, cos, PI } = Math,
    tau = 2 * PI,
    V = (...p) => new T.Vector3(...p);
  const tauBay = new T.Group(),
    bo = new Map(),
    canhQuat = [],
    duoi = [];
  tauBay.name = 'Thuyền khảo sát mây';
  scene.add(tauBay);
  const vo = new T.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.77,
    emissive: 0xffc292,
    emissiveIntensity: 0.1,
  });
  const thep = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.27, metalness: 0.42 });
  const go = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.68 });
  const vai = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.65, side: T.DoubleSide });
  const den = new T.MeshStandardMaterial({ vertexColors: true, emissive: 0xffb13b, emissiveIntensity: 0.47 });
  const kem = 0xffedc3,
    doSon = 0xc22912,
    nau = 0x56211a,
    vang = 0xffbd47,
    dong = 0x995020;
  function them(h, c, m = thep) {
    if (c !== null) {
      const col = new T.Color(c),
        rgb = new Float32Array(h.attributes.position.count * 3);
      for (let i = 0; i < rgb.length; i += 3) col.toArray(rgb, i);
      h.setAttribute('color', new T.BufferAttribute(rgb, 3));
    }
    h.deleteAttribute('uv');
    if (!h.index) h.setIndex(Array.from({ length: h.attributes.position.count }, (_, i) => i));
    if (!bo.has(m)) bo.set(m, []);
    bo.get(m).push(h);
  }
  function cau(p, r, c = vang, m = thep) {
    them(new T.SphereGeometry(r, low ? 6 : 9, low ? 4 : 6).translate(...p), c, m);
  }
  function hop(x, y, z, w, h, d, c, m = go) {
    them(new T.BoxGeometry(w, h, d).translate(x, y, z), c, m);
  }
  function noi(a, b, r, c = dong, m = thep, n = low ? 4 : 6) {
    const A = V(...a),
      B = V(...b),
      D = B.clone().sub(A);
    const q = new T.Quaternion().setFromUnitVectors(V(0, 1, 0), D.clone().normalize());
    them(
      new T.CylinderGeometry(r, r, D.length(), n).applyQuaternion(q).translate(...A.lerp(B, 0.5).toArray()),
      c,
      m,
    );
  }
  function day(p, r, c = dong, n = 12, m = thep) {
    const line = new T.CatmullRomCurve3(p.map((a) => V(...a)));
    them(new T.TubeGeometry(line, n, r, low ? 4 : 5, false), c, m);
  }
  // Vỏ lụa mười hai múi thuôn ở đuôi. Mỗi vành đồng có hai gân nổi chạy dọc mép.
  function mat(u, a, d = 0) {
    const b = PI * u,
      R = 2.44 * sin(b) * (1 + 0.166 * cos(b)) * (1 - 0.031 * cos(12 * a)) + d;
    return [-6.58 * cos(b), R * cos(a), R * sin(a)];
  }
  function mui(u0, u1, n, k, d, c, m) {
    const g = new T.PlaneGeometry(1, 1, n, k),
      P = g.attributes.position,
      rgb = new Float32Array(P.count * 3),
      col = new T.Color(c);
    for (let i = 0; i <= n; i++)
      for (let j = 0; j <= k; j++) {
        const u = u0 + ((u1 - u0) * i) / n,
          a = (tau * j) / k,
          id = j * (n + 1) + i;
        P.setXYZ(id, ...mat(u, a, d));
        col
          .setHex(c)
          .multiplyScalar(0.95 - 0.092 * cos(12 * a) + 0.115 * cos(a))
          .toArray(rgb, id * 3);
      }
    g.setAttribute('color', new T.BufferAttribute(rgb, 3));
    g.computeVertexNormals();
    them(g, null, m);
  }
  const K = low ? 36 : 60;
  mui(0, 1, low ? 18 : 30, K, 0, kem, vo);
  for (const [u, w] of [
    [0.172, 0.026],
    [0.645, 0.035],
    [0.761, 0.022],
  ]) {
    mui(u - w, u + w, 4, K, 0.037, doSon, go);
    for (const s of [-1, 1]) mui(u + w * s - 0.0035, u + w * s + 0.0035, 1, K, 0.049, vang, thep);
  }
  for (let j = 0; j < 12; j++) {
    const a = (tau * j) / 12,
      n = low ? 15 : 24;
    day(
      Array.from({ length: n + 1 }, (_, i) => mat(0.035 + (i * 0.93) / n, a, 0.049)),
      0.026,
      nau,
      n,
    );
    for (const u of [0.173, 0.645, 0.761]) cau(mat(u, a, 0.065), 0.084);
  }
  for (const u of [0.31, 0.49]) {
    mui(u - 0.004, u + 0.004, 1, K, 0.03, dong, thep);
    for (let i = 0; i < 12; i++) cau(mat(u, (i * tau) / 12, 0.054), 0.072);
  }
  // Huy hiệu mây cuộn giống trên khinh khí cầu của đài đo gió.
  for (const s of [-1, 1]) {
    const diem = (x, y) => mat(0.403 + x * 0.052, s * (PI * 0.5 - 0.43 * y), 0.046);
    for (const [x, y, r] of [
      [0, 0.2, 0.49],
      [0.67, -0.06, 0.31],
      [-0.65, -0.1, 0.29],
    ]) {
      day(
        Array.from({ length: 22 }, (_, i) => {
          const a = i * 0.42,
            q = r * (0.19 + (0.81 * i) / 21);
          return diem(x + q * cos(a), y + q * sin(a));
        }),
        0.071,
        doSon,
        22,
        go,
      );
    }
    day(
      [diem(-0.76, -0.55), diem(-0.15, -0.47), diem(0.67, -0.56), diem(1.03, -0.36), diem(1.28, -0.39)],
      0.057,
      doSon,
      16,
      go,
    );
  }
  for (const s of [-1, 1]) {
    noi([s * 6.13, 0, 0], [s * 6.46, 0, 0], 0.54, dong, thep, 12);
    noi([s * 6.44, 0, 0], [s * 6.67, 0, 0], 0.39, vang, thep, 12);
    cau([s * 6.83, 0, 0], 0.24, nau);
    noi([s * 6.97, 0, 0], [s * 7.48, 0, 0], 0.052);
    cau([s * 7.42, 0, 0], 0.114, 0xff9d45, den);
  }
  // Bốn vây lái, hai dải lụa đuôi tàu.
  for (let j = 0; j < 4; j++) {
    const a = (j * PI) / 2;
    const pt = (x, r) => [x, r * cos(a), r * sin(a)];
    const ds = [pt(4.35, 1.38), pt(6.18, 2.65), pt(7.69, 2.81), pt(6.34, 0.54)];
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(ds.flat(), 3));
    g.setIndex([0, 1, 2, 0, 2, 3]);
    g.computeVertexNormals();
    them(g, doSon, vai);
    ds.forEach((p, i) => noi(p, ds[(i + 1) % 4], 0.048, vang));
    noi(ds[0], ds[2], 0.046, kem);
    if (j % 2 === 0) {
      const n = low ? 9 : 18,
        h = new T.PlaneGeometry(1, 1, n, 2);
      const p = new T.Mesh(h, new T.MeshStandardMaterial({ color: 0xe33316, side: T.DoubleSide }));
      p.position.set(...ds[2]);
      p.frustumCulled = false;
      tauBay.add(p);
      duoi.push([h, n, cos(a)]);
    }
  }
  // Thân tàu gỗ với nẹp đồng và dãy cửa kính.
  const matCat = [
    [0, -5.28],
    [0.62, -5.16],
    [0.91, -4.95],
    [1, -4.76],
    [1.05, -4.43],
    [1.09, -4.32],
    [0, -4.32],
  ];
  const goDay = new T.LatheGeometry(
    matCat.map((p) => new T.Vector2(...p)),
    24,
  ).scale(3.19, 1, 0.87);
  them(goDay, 0x793214, go);
  for (const [r, h] of [
    [0.91, -4.95],
    [1.015, -4.61],
    [1.09, -4.34],
  ]) {
    them(
      new T.TorusGeometry(r, 0.042, 5, 32)
        .rotateX(PI / 2)
        .scale(3.19, 1, 0.87)
        .translate(0, h, 0),
      vang,
    );
  }
  hop(0.13, -3.92, 0, 3.65, 0.77, 1.04, 0x8c391e);
  hop(0.13, -3.56, 0, 4.01, 0.12, 1.43, dong, thep);
  hop(0.13, -3.432, 0, 3.9, 0.17, 1.28, doSon);
  for (const s of [-1, 1]) {
    for (let j = -2; j <= 2; j++) {
      const x = 0.13 + j * 0.686;
      hop(x, -3.94, 0.53 * s, 0.56, 0.54, 0.075, 0xffce73, den);
      hop(x, -3.94, 0.58 * s, 0.042, 0.59, 0.038, nau);
      cau([x, -4.61, s * 0.89 * Math.sqrt(1 - (x / 3.27) ** 2)], 0.093, nau);
    }
    for (const j of [-1, 1]) {
      const A = [j * 2.7, -4.37, s * 0.54],
        B = [j * 3.51, -4.04, 0];
      noi(A, B, 0.092, vang);
      noi(B, [j * 3.65, -3.65, 0], 0.068, dong);
      cau([j * 3.65, -3.57, 0], 0.152, 0xffca71, den);
    }
    for (const [u, dx] of [
      [0.173, -3],
      [0.31, -2],
      [0.49, 0.08],
      [0.645, 1.72],
      [0.761, 2.82],
    ]) {
      const an = mat(u, (s * PI * 2) / 3, 0.112),
        truc = [dx, -4.29, s * (0.89 - 0.04 * dx * dx)];
      const pu = [0.85 * an[0] + dx * 0.15, an[1] - 0.34, an[2] * 0.93];
      noi(an, pu, 0.066);
      noi(pu, truc, 0.032, nau);
      noi(pu, [dx * 0.49, -3.5, s * 0.6], 0.022, nau);
      them(new T.TorusGeometry(0.113, 0.039, 5, 10).translate(...pu), vang);
      cau(an, 0.096);
    }
  }
  // Chân vịt đồng trục, hai cụm quay ngược chiều để cân mô men.
  for (const s of [-1, 1]) {
    const z = 1.53 * s,
      y = -4.32;
    noi([0.32, y, 0], [0.69, y, z], 0.107);
    noi([1.64, y, 0], [1.29, y, z], 0.087);
    noi([0.44, y, z], [1.43, y, z], 0.24, nau, thep, 10);
    for (const x of [0.49, 0.63, 0.77, 1.38]) noi([x, y, z], [x + 0.063, y, z], 0.262, vang, thep, 12);
    noi([1.46, y, z], [1.72, y, z], 0.116);
    cau([1.76, y, z], 0.146, 0xffb459, den);
    const la = [];
    for (let j = 0; j < 3; j++) {
      la.push(
        new T.SphereGeometry(1, 8, 5)
          .scale(0.057, 0.57, 0.161)
          .rotateY(0.55 * s)
          .translate(0, 0.57, 0)
          .rotateX((j * tau) / 3),
      );
    }
    const quat = new T.Mesh(
      mergeGeometries(la),
      new T.MeshStandardMaterial({ color: 0xffb553, roughness: 0.31, metalness: 0.44 }),
    );
    quat.position.set(1.68, y, z);
    tauBay.add(quat);
    canhQuat.push([quat, s]);
  }
  for (const [m, ds] of bo) {
    const mesh = new T.Mesh(mergeGeometries(ds), m);
    mesh.receiveShadow = mesh.castShadow = true;
    tauBay.add(mesh);
  }
  bo.clear();
  function capNhat(t, dem) {
    den.emissiveIntensity = dem ? 3.21 : 0.48;
    vo.emissiveIntensity = dem ? 0.29 : 0.1;
    // Mũi thuyền luôn tiếp tuyến quỹ đạo, thân nghiêng vào trong khi đổi hướng.
    const g = t * 0.076;
    tauBay.position.set(15 - 6.2 * sin(g), 45.7 + 0.63 * sin(t * 0.63) - 0.55 * cos(g), -26.2 + 4.2 * cos(g));
    tauBay.rotation.set(
      0.052 + 0.045 * sin(0.58 * t),
      Math.atan2(-4.2 * sin(g), 6.2 * cos(g)),
      0.036 * cos(0.57 * t),
      'YXZ',
    );
    for (const [q, s] of canhQuat) q.rotation.x = s * t * 9;
    for (const [h, n, s] of duoi) {
      const P = h.attributes.position;
      for (let i = 0; i <= n; i++)
        for (let j = 0; j < 3; j++) {
          const u = i / n,
            le = 0.31 * (1 - j) * (1 - u * 0.72);
          const f = u * 9.1 - 4.2 * t + s * 2;
          P.setXYZ(
            j * (n + 1) + i,
            3.17 * u,
            le + u * (0.331 * sin(f) - 0.49),
            u * 0.27 * cos(f * 0.9) + le * 0.41 * sin(f),
          );
        }
      P.needsUpdate = true;
      h.computeVertexNormals();
    }
  }
  capNhat(0, false);
  return capNhat;
}
