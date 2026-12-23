// Hồ dưới Cây Mẹ. Mỗi mẫu lá, bông, nụ chỉ dựng một lần, không cần ảnh bên ngoài.
import * as THREE from 'three';
import { taoNgauNhien } from '../../vinh-cao/js/chung.js';

const TAU = 2 * Math.PI,
  MUC = -0.55;
const mau = (h) => new THREE.Color(h);

// Mảnh lưới có chỉ mục. Màu thay đổi theo mặt chứ không dùng ảnh cắt phẳng.
function luoi() {
  const dinh = [],
    sac = [],
    chi = [];
  function mat(cot, hang, ham) {
    const dau = dinh.length / 3;
    for (let i = 0; i <= hang; i++)
      for (let j = 0; j <= cot; j++) {
        const [x, y, z, c] = ham(i / hang, j / cot, i, j);
        dinh.push(x, y, z);
        sac.push(c.r, c.g, c.b);
        if (j && i) {
          const d = dau + i * (cot + 1) + j,
            a = d - cot - 2;
          chi.push(a, a + 1, d, a, d, d - 1);
        }
      }
  }
  function bau(x, y, z, r, h, dai, c, so = 7) {
    mat(so, so === 4 ? 3 : 5, (u, v) => {
      const a = u * Math.PI,
        f = Math.sin(a),
        b = v * TAU;
      return [
        x + r * f * Math.cos(b),
        y - h * Math.cos(a),
        z + dai * f * Math.sin(b),
        mau(c).multiplyScalar(0.35 + u),
      ];
    });
  }
  function xuat() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(dinh, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(sac, 3));
    g.setIndex(chi);
    g.computeVertexNormals();
    return g;
  }
  return { mat, bau, xuat };
}

function laNoi(thap) {
  const l = luoi(),
    n = thap ? 3 : 4,
    tia = 10;
  // Từng gân gấp nếp từ cuống lá đến diềm ngoài. Bỏ hở một góc hình nêm.
  l.mat(tia * n, 4, (u, v, i, j) => {
    const a = 0.19 + v * (TAU - 0.38);
    const r = [0.012, 0.15, 0.66, 0.96, 1][i] * (1 + 0.024 * Math.sin(8 * a));
    const gan = !((j + 1) % n) || !(j % n);
    const h =
      0.011 + r * r * (0.034 + 0.021 * Math.cos(4 * a) + 0.018 * Math.sin(7 * a)) + (gan ? 0 : 0.022) * u;
    const c = mau([0xb5b74e, 0x7f983e, 0x82aa4c, 0x477d49, 0xbec760][i]);
    c.multiplyScalar((1 + 0.15 * Math.cos(a * 5)) * (gan && i !== 4 ? 0.63 : 1));
    return [r * Math.cos(a), h, 0.91 * r * Math.sin(a), c];
  });
  return l.xuat();
}

function hoaSen(nu, thap) {
  const l = luoi(),
    cao = nu ? 0.87 : 0.28;
  // Phần gốc kéo xuống dưới mặt nước để không lộ khoảng hở khi nghiêng theo gió.
  l.mat(6, 2, (u, v) => [
    0.039 * Math.cos(v * TAU),
    (cao + 0.3) * u - 0.3,
    0.039 * Math.sin(v * TAU),
    mau(0x456833),
  ]);
  const hang = nu ? [5, 5] : [9, 8, 6];
  for (let k = 0; k < hang.length; k++) {
    const n = hang[k],
      laDai = nu && !k;
    for (let j = 0; j < n; j++) {
      const a = (TAU * (j + 0.43 * k)) / n,
        ca = Math.cos(a),
        sa = Math.sin(a);
      const lech = 0.048 * Math.cos(j * 17 + k * 5);
      l.mat(thap ? 3 : 4, thap ? 4 : 6, (u, v) => {
        const t = v * 2 - 1,
          song = Math.sin(Math.PI * u);
        const ngang = (nu ? 0.22 : 0.326 - k * 0.064) * (0.034 + Math.pow(song, 0.67) + 0.14 * (1 - u)) * t;
        const goc = nu ? 0.05 + song * 0.22 + (laDai ? 0.04 : 0) : 0.105 + (0.96 - k * 0.288 + lech) * u;
        const r = goc - 0.068 * t * t * song;
        const caoCanh = nu
          ? (laDai ? 0.55 : 0.85) * u
          : (0.21 + k * 0.173 + lech) * u + (k ? 0.04 : -0.11) * song;
        const h = cao + caoCanh + t * t * song * 0.105 + 0.038 * t * song;
        const c = mau(laDai ? 0x335731 : 0xbd1e52);
        c.lerp(mau(laDai ? 0xb0be58 : k === 0 ? 0xf84c80 : 0xff89a0), Math.min(1, u * 1.8));
        if (!laDai) c.lerp(mau(0xffebe5), u * u * (0.16 + k * 0.18));
        c.multiplyScalar((1 - Math.pow(t, 6) * 0.46) * (0.91 + lech + 0.12 * u));
        return [r * ca + ngang * sa, h, r * sa - ngang * ca, c];
      });
    }
  }
  if (!nu) {
    l.bau(0, cao + 0.27, 0, 0.21, 0.32, 0.21, 0xff8122, 10);
    const n = thap ? 7 : 12;
    for (let j = 0; j < n; j++) {
      const a = (TAU * j) / n;
      l.bau(
        0.15 * Math.cos(a),
        cao + 0.515 + Math.sin(j * 8) * 0.04,
        0.15 * Math.sin(a),
        0.035,
        0.12,
        0.033,
        j % 2 ? 0xffad0f : 0xffc421,
        4,
      );
    }
  }
  return l.xuat();
}

function coVenBo(thap) {
  const l = luoi();
  for (let j = 0; j < (thap ? 10 : 14); j++) {
    const a = 2.4 * j,
      co = 0.7 + 0.42 * Math.cos(61 * j),
      ca = Math.cos(a),
      sa = Math.sin(a);
    l.mat(2, thap ? 3 : 4, (u, v) => {
      const r = 0.08 + (0.25 + u * u) * (1.1 - 0.37 * co);
      const ngang = (v - 0.5) * 0.21 * (1.03 - u * u);
      return [
        r * ca + ngang * sa,
        (u * 1.84 - u * u * 0.45) * co - Math.abs(ngang) * 0.4 - 0.2,
        r * sa - ngang * ca,
        mau(0x183e32).lerp(mau(0x91bd4b), u * u),
      ];
    });
  }
  return l.xuat();
}

function chuonChuon() {
  const than = luoi(),
    canh = luoi();
  than.bau(0, 0, -0.12, 0.072, 0.059, 0.128, 0x1bbab4);
  than.bau(0, 0, 0.17, 0.028, 0.026, 0.29, 0x13a9b7);
  for (const s of [-1, 1]) {
    than.bau(s * 0.047, 0.02, -0.239, 0.04, 0.041, 0.048, 0xffdd73);
  }
  for (let i = 0; i < 2; i++) {
    canh.mat(2, 7, (u, v) => [
      0.04 + 0.52 * u,
      0.025 + 0.04 * Math.sin(Math.PI * u),
      -0.15 + i * 0.09 + (i ? 0.17 : -0.105) * u + (v - 0.5) * (0.03 + 0.12 * Math.sin(Math.PI * u)),
      mau(v === 0.5 ? 0xa4e4ec : 0xffefbd),
    ]);
  }
  return [than.xuat(), canh.xuat()];
}

export function taoSen(canh, thap, kcSuoi, doCao) {
  const nn = taoNgauNhien(771),
    ds = [],
    daDat = [];
  const bien = new THREE.Object3D();
  function them(ten, g, viTri, sang, dem, phanChieu = false) {
    if (!viTri.length) {
      g.dispose();
      return null;
    }
    const vat = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide });
    // Mỏng như giấy, cánh hoa vẫn có màu khi quay lưng về phía nắng.
    vat.onBeforeCompile = (shader) => {
      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <emissivemap_fragment>',
        'totalEmissiveRadiance *= diffuseColor.rgb;',
      );
    };
    const nhom = new THREE.InstancedMesh(g, vat, viTri.length);
    nhom.name = ten;
    nhom.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    if (!phanChieu) nhom.layers.set(1);
    canh.add(nhom);
    ds.push({ nhom, viTri, sang, dem });
    return nhom;
  }
  const la = [],
    hoa = [],
    nu = [],
    co = [];
  function trong(x, z, r, loai = 0) {
    if (
      Math.abs(x - 5) < 2.4 ||
      doCao(x, z) > -0.9 ||
      daDat.some((p) => Math.hypot(p.x - x, p.z - z) < 0.92 * (p.r + r))
    )
      return false;
    const p = { x, z, r, y: MUC + 0.032, a: nn() * TAU, pha: nn() * TAU };
    daDat.push(p);
    la.push(p);
    if (loai === 1) hoa.push({ ...p, r: r * nn.khoang(0.81, 0.99) });
    if (loai === 2) nu.push({ ...p, r: r * 0.93 });
    return true;
  }
  // Giữ khoảng trống ở giữa cho ảnh phản chiếu của tinh thể khi nhìn dọc hồ.
  const cum = [
    [-4.6, 4.6, 1.39],
    [13.6, 3.1, 1.37],
    [1.5, -1.4, 0.95],
    [8.6, -4.8, 0.86],
    [-6.4, -11, 1.08],
    [15.4, -9, 1.11],
    [0.6, -16, 0.9],
    [10, -19, 1.2],
    [1, -26, 1.1],
    [-3, -38, 0.94],
    [10, 13, 1.2],
    [0.5, 18, 1.26],
    [12, 24, 0.92],
    [0, 30, 1.16],
  ];
  for (const [x, z, r] of cum) trong(x, z, r, 1);
  for (const [x, z, r] of cum) {
    let n = 0;
    for (let i = 0; n < (thap ? 3 : 6) && i < 24; i++) {
      const a = nn() * TAU,
        d = nn.khoang(r + 0.92, r + 3.9);
      if (
        trong(
          x + d * Math.cos(a),
          z + d * Math.sin(a),
          nn.khoang(0.53, 1.03),
          n === 0 && nn() > 0.3 ? 2 : n === 3 && nn() > 0.62 ? 1 : 0,
        )
      )
        n++;
    }
  }
  for (let z = -45; z < 40; z += thap ? 5.4 : 3.65) {
    for (const s of [-1, 1]) {
      const zz = z + nn(),
        x0 = 5 + 0.15 * Math.min(0, zz);
      let x = x0;
      while (Math.abs(x - x0) < 35 && doCao(x, zz) < MUC - 0.12) x += s * 0.42;
      const y = doCao(x, zz);
      if (y > MUC + 0.34 || y < MUC - 0.16 || kcSuoi(x, zz) < 3) continue;
      co.push({ x, y, z: zz, r: nn.khoang(0.58, 1.38), a: nn() * TAU, pha: nn() * TAU });
    }
  }
  const tam = them('Lá súng', laNoi(thap), la, 0.67, 0.048, false);
  if (tam) la.forEach((_, i) => tam.setColorAt(i, mau([0xe3f5d1, 0xffe484, 0xd4f5ec, 0xc5ebc2][i % 4])));
  them('Hoa trên hồ', hoaSen(false, thap), hoa, 1.62, 0.54, true);
  them('Nụ sen', hoaSen(true, thap), nu, 1.37, 0.43, !thap);
  them('Cỏ ven bờ', coVenBo(thap), co, 0.39, 0.043);
  const [than, canhBay] = chuonChuon(),
    bay = thap ? [0] : [0, 1, 2];
  const thanBay = them('Chuồn chuồn', than, bay, 1.38, 0.37);
  const doiCanh = them('Cánh chuồn chuồn', canhBay, bay.concat(bay), 1.52, 0.54);
  doiCanh.material.transparent = true;
  doiCanh.material.opacity = 0.69;
  doiCanh.material.depthWrite = false;
  doiCanh.material.forceSinglePass = true;
  const me = new THREE.Matrix4();

  function capNhat(t, dem) {
    for (const lop of ds) {
      const { nhom, viTri } = lop;
      nhom.material.emissive.setScalar(dem ? lop.dem : lop.sang);
      nhom.instanceMatrix.needsUpdate = true;
      if (nhom === thanBay || nhom === doiCanh) continue;
      const dung = viTri === co;
      for (let i = 0; i < viTri.length; i++) {
        const p = viTri[i],
          nhac = Math.sin(t * 1.72 + p.pha),
          lac = Math.cos(t + p.a);
        bien.position.set(
          p.x + (dung ? 0 : lac * 0.069),
          p.y + (dung ? 0 : nhac * 0.011),
          p.z + (dung ? 0 : Math.cos(t * 0.74 + p.pha) * 0.078),
        );
        const bienDo = dung ? 0.067 : viTri === la ? 0.012 : 0.055;
        bien.rotation.set(nhac * bienDo, p.a + lac * 0.066, lac * bienDo);
        bien.scale.setScalar(p.r);
        bien.updateMatrix();
        nhom.setMatrixAt(i, bien.matrix);
      }
    }
    for (const j of bay) {
      const a = t * (0.53 + j * 0.046) + j * 2;
      const dx = 2.6 * Math.cos(a),
        dz = 2.6 * Math.cos(2 * a);
      bien.position.set(
        [0, 10, 1][j] + 2.6 * Math.sin(a),
        0.34 + 0.22 * Math.sin(2.3 * t + j),
        [2, -8, -22][j] + 1.3 * Math.sin(2 * a),
      );
      bien.scale.setScalar(0.73);
      bien.rotation.set(0, Math.atan2(-dx, -dz), Math.sin(a) * 0.36, 'YXZ');
      bien.updateMatrix();
      thanBay.setMatrixAt(j, bien.matrix);
      const bat = 0.14 + Math.sin(t * 34 + j) * 0.59;
      for (let i = 0; i < 2; i++) {
        me.makeRotationZ(i ? Math.PI - bat : bat).premultiply(bien.matrix);
        doiCanh.setMatrixAt(j * 2 + i, me);
      }
    }
  }
  capNhat(0, false);
  for (const { nhom } of ds) {
    nhom.computeBoundingSphere();
    nhom.boundingSphere.radius += nhom === thanBay || nhom === doiCanh ? 6 : 0.5;
  }
  return capNhat;
}
