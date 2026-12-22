// Bình chưng nhựa cây. Trục đứng Y, đơn vị mét, mặt đồng quay về lối bay dọc suối.
import * as T from 'three';
import { gopHinh, taoNgauNhien } from '../../vinh-cao/js/chung.js';

export function taoXuongNhua(canh, thap = false) {
  const xuong = new T.Group();
  xuong.name = 'Xưởng chưng nhựa';
  xuong.position.set(21, 13, -16);
  xuong.rotation.y = -0.2915;
  canh.add(xuong);
  const nn = taoNgauNhien(852),
    tau = 2 * Math.PI,
    { sin, cos } = Math;
  const V = (x, y, z) => new T.Vector3(x, y, z),
    Y = V(0, 1, 0);
  const bac = thap ? 5 : 8,
    tron = thap ? 32 : 56;
  // Đúc tĩnh theo từng vật liệu. Chỉ nước nhựa, bọt khí, giọt và gợn chuyển động.
  const lo = new Map();
  function them(hinh, vatLieu, p, q) {
    if (q) hinh.applyQuaternion(q);
    if (p) hinh.translate(p.x, p.y, p.z);
    if (!lo.has(vatLieu)) lo.set(vatLieu, []);
    lo.get(vatLieu).push(hinh);
  }
  const son = (color, metalness, roughness, emissive = 0) =>
    new T.MeshStandardMaterial({ color, metalness, roughness, emissive });
  const dong = son(0xdb822f, 0.64, 0.28, 0x431b08);
  const vang = son(0xffcb69, 0.58, 0.23, 0x784016);
  const dongGia = son(0x7e391b, 0.51, 0.38, 0x2b1006);
  const sat = son(0x2f2022, 0.62, 0.42, 0x1a0808);
  const go = [0x88412b, 0xa0582e, 0xb86d3a, 0x71422d].map((m) => son(m, 0.05, 0.79, 0x2c1309));
  const men = son(0xffebca, 0.13, 0.29, 0x614735);
  const menLam = son(0x27546d, 0.15, 0.31, 0x0d2132);
  const la = son(0x6b953e, 0, 0.79, 0x212709);
  const hong = son(0xf47594, 0.07, 0.52, 0x8c2f50);
  const doSon = son(0xbb3828, 0.18, 0.57, 0x5d1211);
  const lua = new T.MeshBasicMaterial({ color: new T.Color(4.5, 1.95, 0.34) });
  const sang = new T.MeshBasicMaterial({ color: new T.Color(2.8, 1.6, 0.68) });
  const hot = new T.MeshBasicMaterial({ color: new T.Color(8, 2.9, 0.31) });
  const tronNgang = new T.Quaternion().setFromAxisAngle(V(1, 0, 0), Math.PI / 2);
  const ngang = (p, r, w, m, n = tron) => them(new T.TorusGeometry(r, w, thap ? 4 : 6, n), m, p, tronNgang);
  const dung = (p, r, w, m, n = tron) => them(new T.TorusGeometry(r, w, thap ? 4 : 6, n), m, p);
  const tru = (p, r, h, m, n = bac, rDuoi = r) => them(new T.CylinderGeometry(r, rDuoi, h, n), m, p);
  const vien = (p, rx, ry, rz, m, n = bac) =>
    them(new T.SphereGeometry(1, n, Math.max(4, Math.ceil(0.6 * n))).scale(rx, ry, rz), m, p);
  const cot = (a, b, r, m, n = bac) => {
    const d = b.clone().sub(a);
    them(
      new T.CylinderGeometry(r, r, d.length(), n),
      m,
      a.clone().lerp(b, 0.5),
      new T.Quaternion().setFromUnitVectors(Y, d.normalize()),
    );
  };
  const uon = (ds, r, m, n = 16, k = bac) =>
    them(new T.TubeGeometry(new T.CatmullRomCurve3(ds), n, r, k, false), m);
  const tien = (ds, n = tron) =>
    new T.LatheGeometry(
      ds.map((p) => new T.Vector2(...p)),
      n,
    );
  const xoay = (g, m, p, a) => them(g, m, p, new T.Quaternion().setFromAxisAngle(Y, a));
  const diem = (i, n, f) => Array.from({ length: n + 1 }, (_, j) => f(i + j / n));
  const tam = (y = 0) => V(0, y, 0);

  // Vỏ thủy tinh có hai vùng sáng dọc, phản quang mạnh ở mép và trong cổ bình.
  const kinh = new T.MeshBasicMaterial({ transparent: true, depthWrite: false, color: 0xfff6da });
  // ganChung thay hàm onBeforeCompile. Khóa tách riêng ngăn dùng nhầm chương trình của thủy tinh cho nhựa.
  kinh.customProgramCacheKey = () => 'binh-thuy-tinh';
  kinh.onBeforeCompile = (sh) => {
    sh.vertexShader =
      'varying vec3 xN, xV;\n' +
      sh.vertexShader.replace(
        '#include <project_vertex>',
        `
      #include <project_vertex>
      xN = normalMatrix * normal;
      xV = -mvPosition.xyz;`,
      );
    sh.fragmentShader =
      'varying vec3 xN, xV;\n' +
      sh.fragmentShader.replace(
        '#include <color_fragment>',
        `
      #include <color_fragment>
      vec3 N = normalize(xN);
      float f = abs(dot(N,normalize(xV)));
      float rim = pow(max(0.,1.-f), 2.);
      float a = pow(max(0.,1.-abs(N.x+.67)*2.6),4.) * smoothstep(-.50,.15,N.y);
      float b = pow(max(0.,1.-abs(N.x-.80)*3.8),3.) * (1.-smoothstep(.1,.60,N.y));
      diffuseColor.a = clamp(.039 + rim*.75 + .61*a + .51*b, .0, .91);
      diffuseColor.rgb *= vec3(1.19,.95,.79) + vec3(2.25,1.77,1.27)*(rim+a+b);`,
      );
  };
  const dang = [
    [0, -3.89],
    [0.88, -3.89],
    [1.67, -3.66],
    [2.4, -3.24],
    [3.05, -2.68],
    [3.51, -1.92],
    [3.78, -1.1],
    [3.87, -0.35],
    [3.79, 0.4],
    [3.53, 1.12],
    [3.14, 1.8],
    [2.64, 2.44],
    [2.06, 3.14],
    [1.56, 3.73],
    [1.09, 4.38],
    [0.82, 4.94],
    [0.72, 5.4],
    [0.72, 5.96],
    [0.83, 6.03],
    [0.83, 6.23],
    [0.67, 6.27],
    [0.6, 6.18],
    [0.6, 5.43],
  ];
  them(tien(dang), kinh);
  const nhip = { value: 0 },
    vach = 0.13;
  const nhua = new T.MeshBasicMaterial({ transparent: true, opacity: 0.85, depthWrite: false });
  nhua.customProgramCacheKey = () => 'nhua-ho-phach';
  nhua.onBeforeCompile = (sh) => {
    sh.uniforms.nhipNhua = nhip;
    sh.vertexShader =
      'varying vec3 binhP, binhN; uniform float nhipNhua;\n' +
      sh.vertexShader.replace(
        '#include <begin_vertex>',
        `
      #include <begin_vertex>
      float r = length(position.xz);
      float d = r - 4.4*nhipNhua;
      float wave = .093 * cos(d*5.2) * exp(-d*d*.58) * (1.-smoothstep(2.9,3.65,r));
      transformed.y += smoothstep(-.19,.1,position.y) * (wave + .063*sin(position.x*2.8+nhipNhua*6.283)*cos(position.z*2.));
      binhP=transformed;
      binhN=normalMatrix*normal;`,
      );
    sh.fragmentShader =
      'varying vec3 binhP, binhN;\n' +
      sh.fragmentShader.replace(
        '#include <color_fragment>',
        `
      #include <color_fragment>
      vec3 n=normalize(binhN);
      float h = smoothstep(.0,3.9,-binhP.y);
      float gold = pow(abs(n.x), 4.);
      vec3 syrup = mix(vec3(.92,.135,.003),vec3(2.72,.654,.007),h);
      syrup += vec3(3.85,1.38,.018)*(pow(h,6.) + .32*gold);
      syrup += vec3(.81,.32,.009)*smoothstep(-.04,.11,binhP.y);
      diffuseColor.rgb *= syrup;`,
      );
  };
  const niveau = dang.slice(0, 8).map(([r, h]) => [Math.max(0, r - 0.08), h + 0.075]);
  for (let i = 0; i <= 24; i++) niveau.push([3.75 * (1 - i / 24), vach]);
  them(tien(niveau), nhua);
  ngang(tam(vach), 3.77, 0.036, hot);
  // Đế lò, họng chưng và chốt cân bằng mặt trước.
  const de = [
    [0, -5.46],
    [2.48, -5.46],
    [2.48, -5.2],
    [2.15, -5.08],
    [1.77, -4.9],
    [1.57, -4.38],
    [1.5, -3.96],
    [1.73, -3.72],
    [1.73, -3.55],
    [0, -3.55],
  ];
  them(tien(de), dongGia);
  for (const [h, r, w, m] of [
    [-5.33, 2.47, 0.12, vang],
    [-5.04, 2.08, 0.09, dong],
    [-4.44, 1.68, 0.12, vang],
    [-4.19, 1.63, 0.06, lua],
    [-3.96, 1.69, 0.09, vang],
    [-3.68, 1.76, 0.135, dong],
    [5.98, 0.8, 0.09, dong],
    [6.19, 0.86, 0.089, vang],
  ])
    ngang(tam(h), r, w, m);
  for (let i = 0; i < 20; i++) {
    const a = (tau * i) / 20;
    vien(V(1.83 * sin(a), -4.79, 1.83 * cos(a)), 0.085, 0.2, 0.085, i % 2 ? lua : vang);
  }
  // Vòng đỡ khớp với hai chốt bên thân bầu và một vòng dọc qua đáy.
  const anneau = V(0, 0.21, 0);
  dung(anneau, 4.63, 0.178, dong);
  dung(V(0, 0.21, 0.15), 4.62, 0.046, vang);
  dung(anneau, 4.42, 0.055, dongGia);
  for (let i = 0; i < 48; i++) {
    const a = (i * tau) / 48;
    cot(
      V(4.65 * cos(a), 0.21 + 4.65 * sin(a), 0.185),
      V(4.5 * cos(a), 0.21 + 4.5 * sin(a), 0.16),
      i % 4 ? 0.021 : 0.05,
      vang,
      4,
    );
  }
  const meridien = [
    [0, -4.4],
    [1.82, -3.75],
    [3.25, -2.6],
    [3.88, -1.05],
    [3.91, 0.44],
    [3.41, 1.62],
    [2.35, 2.9],
    [0.92, 4.53],
    [0, 4.84],
  ];
  for (const s of [-1, 1]) {
    const fil = meridien.map(([r, h]) => V(0, h, r * s));
    uon(fil, 0.105, dong, 34);
    uon(
      fil.map((p) => p.clone().add(V(-0.045, 0, 0.087 * s))),
      0.035,
      vang,
      31,
      5,
    );
    cot(V(3.16 * s, -1.64, 0), V(4.35 * s, -1.64, 0), 0.17, sat);
    cot(V(1.27 * s, -4.6, 0), V(1.82 * s, -3.98, 0), 0.2, dong);
  }
  for (const [a, h] of [
    [0, 4.84],
    [0, -4.42],
    [-4.23, -1.64],
    [4.23, -1.64],
  ]) {
    const p = V(a, h, 0);
    cot(p.clone().setZ(-0.31), p.clone().setZ(0.29), 0.59, dongGia, 18);
    dung(p.clone().setZ(0.29), 0.51, 0.088, vang, 21);
    vien(p.clone().setZ(0.32), 0.39, 0.39, 0.13, dong, 15);
    vien(p.clone().setZ(0.43), 0.21, 0.21, 0.16, vang, 12);
  }

  // Tuyến đồng từ thân cây xuống miệng phễu. Khớp nối và đường hồi về bộ ngưng.
  uon(
    [
      V(-2.96, 11.36, -8.9),
      V(3.36, 11.36, -7.3),
      V(6.36, 11.36, -6),
      V(6.36, 11.36, -2.25),
      V(5.99, 11.36, -0.56),
      V(5.3, 11.36, 0),
      V(4.33, 11.36, 0),
      V(3.7, 11, 0),
      V(3.3, 10.22, 0),
      V(2.73, 9.96, 0),
      V(0.94, 9.96, 0),
      V(0.27, 9.73, 0),
      V(0, 9.19, 0),
      V(0, 8.65, 0),
    ],
    0.24,
    dong,
    44,
    10,
  );
  for (const [a, h] of [
    [4.74, 11.36],
    [2.04, 9.96],
  ]) {
    cot(V(a - 0.18, h, 0), V(a + 0.18, h, 0), 0.36, dongGia, 12);
    for (const j of [-0.145, 0.145]) cot(V(a + j - 0.035, h, 0), V(a + j + 0.035, h, 0), 0.39, vang, 12);
  }
  tru(tam(8.64), 0.38, 0.35, dongGia, 12, 0.27);
  ngang(tam(8.52), 0.31, 0.047, vang, 15);
  tru(tam(8.37), 0.19, 0.19, sat);
  const tuyau = [
    V(-1.89, -4.74, 0),
    V(-2.92, -4.74, 0),
    V(-3.21, -4.53, 0),
    V(-3.2, -3.91, 0),
    V(-3.56, -3.57, 0),
    V(-4.64, -3.57, 0),
    V(-4.91, -3.99, 0),
    V(-4.91, -4.47, 0),
  ];
  uon(tuyau, 0.117, dong, 25);
  for (const a of [-2.12, -2.42, -2.72]) cot(V(a - 0.04, -4.74, 0), V(a + 0.04, -4.74, 0), 0.17, vang);
  const bouilloire = [
    [0, -5.47],
    [0.59, -5.47],
    [0.64, -5.35],
    [0.57, -4.84],
    [0.34, -4.66],
    [0.27, -4.4],
    [0, -4.4],
  ];
  them(tien(bouilloire, 18), dong, V(-4.91, 0, 0));
  for (const h of [-5.35, -4.98, -4.86]) ngang(V(-4.91, h, 0), 0.6, 0.04, vang, 16);

  // Giọt rơi vào cổ bình, lan thành một vòng gợn rồi tan dần.
  const giot = new T.Mesh(
    tien(
      [
        [0, -0.27],
        [0.14, -0.23],
        [0.21, -0.11],
        [0.22, 0.015],
        [0.15, 0.18],
        [0.072, 0.31],
        [0, 0.53],
      ],
      14,
    ),
    hot,
  );
  xuong.add(giot);
  const soBot = thap ? 34 : 78;
  const bot = new T.InstancedMesh(new T.SphereGeometry(1, 5, 4), hot, soBot);
  bot.instanceMatrix.setUsage(T.DynamicDrawUsage);
  bot.boundingSphere = new T.Sphere(tam(-1.1), 4.75);
  bot.layers.set(1);
  xuong.add(bot);
  const mam = Array.from({ length: soBot }, () => ({
    a: nn() * tau,
    r: Math.sqrt(nn()),
    s: 0.026 + 0.068 * nn(),
    h: nn(),
  }));
  const bien = new T.Matrix4();

  // Ván lát cắt theo hình elip của hiên. Dầm gánh đỡ sâu vào rễ chính.
  const san = -5.5;
  const bo = (a, h = san) => V(7.69 * sin(a), h, 5.93 * cos(a) - 1.41);
  for (let i = -13; i <= 13; i++) {
    const a = i * 0.56;
    const l = 11.84 * Math.sqrt(1 - (a / 7.69) ** 2);
    them(new T.BoxGeometry(0.535, 0.26, l), go[Math.floor(4 * nn())], V(a, san - 0.13, -1.41));
  }
  for (const [h, r, m] of [
    [-0.09, 0.142, dong],
    [-0.325, 0.218, go[0]],
    [-0.526, 0.065, vang],
  ]) {
    const courbe = new T.CatmullRomCurve3(
      Array.from({ length: 68 }, (_, i) => bo((i * tau) / 68, san + h)),
      true,
    );
    them(new T.TubeGeometry(courbe, 84, r, bac, true), m);
  }
  for (const a of [-6, -3, 0, 3, 6]) {
    const d = 5.65 * Math.sqrt(1 - (a / 7.69) ** 2);
    const bout = V(a, san - 0.68, d - 1.4);
    const base = V(a * 0.6, san - 4.92, -6.35);
    cot(V(a, san - 0.68, -9), bout, 0.3, go[3], 6);
    cot(base, bout, 0.263, go[2], 6);
    cot(base.clone().lerp(bout, 0.79), V(a, san - 0.65, -4.3), 0.11, dongGia);
    cot(base.clone().lerp(bout, 0.865), base.clone().lerp(bout, 0.91), 0.29, dong);
  }
  function lanCan(ds) {
    for (const p of ds) {
      cot(p, p.clone().add(V(0, 1.53, 0)), 0.054, dong, 5);
      tru(p.clone().add(V(0, 0.145, 0)), 0.108, 0.24, dongGia, 6);
      vien(p.clone().add(V(0, 1.55, 0)), 0.084, 0.113, 0.084, vang, 6);
    }
    for (const [h, r, m] of [
      [0.51, 0.036, dongGia],
      [1.47, 0.066, vang],
    ])
      uon(
        ds.map((p) => p.clone().add(V(0, h, 0))),
        r,
        m,
        2 * ds.length,
        5,
      );
  }
  for (const [a, b] of [
    [-2.72, -0.53],
    [0.56, 1.79],
  ]) {
    lanCan(diem(0, Math.ceil((b - a) * 6), (q) => bo(a + (b - a) * q)));
  }
  // Đường xoắn quanh cây, bậc cắt riêng, tay vịn và đèn chạy cùng đường cong.
  const bacThang = (i, r = 0, h = 0) => {
    const a = 0.89 + i * 0.056;
    const radius = 9.71 + r + Math.max(0, Math.min(1, -i / 10)) * 3.95;
    return V(radius * sin(a), san + 0.313 * i + h, radius * cos(a) - 10.44);
  };
  const soBac = thap ? 37 : 43;
  for (let j = -24; j <= soBac; j++) {
    const a = 0.89 + j * 0.056,
      p = bacThang(j);
    const d = 0.056 * (9.5 + Math.max(0, Math.min(1, -j / 10)) * 3.95) + 0.08;
    xoay(new T.BoxGeometry(d, 0.195, 2.56), go[(j + 24) % 4], p.clone().add(V(0, -0.114, 0)), a);
    if (!thap)
      xoay(
        new T.BoxGeometry(0.055, 0.071, 2.63),
        dong,
        p.clone().add(V(-d * 0.46 * cos(a), -0.03, d * 0.46 * sin(a))),
        a,
      );
  }
  for (const s of [-1, 1]) {
    const chemin = diem(0, 32, (k) => bacThang(-24 + k * (24 + soBac), s * 1.19, -0.25));
    uon(chemin, 0.17, go[0], 72, 5);
    uon(
      chemin.map((p) => p.clone().add(V(0, 0.13, 0))),
      0.058,
      dong,
      72,
      5,
    );
    const barriere = diem(0, 26, (k) => bacThang(-24 + k * (24 + soBac), s * 1.19));
    if (s > 0) lanCan(barriere);
    else {
      lanCan(barriere.slice(0, 8));
      lanCan(barriere.slice(12));
    }
  }
  for (let j = -18; j < soBac; j += 8) {
    const base = bacThang(j, -1.12, -0.41);
    cot(base, V(base.x * 0.48, base.y - 1.9, (base.z + 10.44) * 0.48 - 10.44), 0.15, dongGia);
  }
  // Đèn lồng nan dọc, tua đỏ, móc treo cong. Tán xạ bằng vật liệu tự sáng.
  function den(p, r) {
    vien(p, r, r * 1.05, r, lua, thap ? 10 : 16);
    for (const s of [-1, 1]) {
      tru(p.clone().add(V(0, s * r * 1.034, 0)), 0.36 * r, 0.15 * r, dongGia, 10);
      tru(p.clone().add(V(0, s * r * 1.106, 0)), 0.37 * r, 0.052 * r, vang, 10);
    }
    for (let i = 0; i < 8; i++) {
      const a = (i * tau) / 8;
      uon(
        diem(0, 8, (q) => {
          const h = (q - 0.5) * 2.49;
          return p.clone().add(V(r * cos(h) * sin(a), 1.05 * r * sin(h), r * cos(h) * cos(a)));
        }),
        0.028 * r,
        dongGia,
        thap ? 8 : 11,
        4,
      );
    }
    cot(p.clone().add(V(0, -r, 0)), p.clone().add(V(0, -1.64 * r, 0)), 0.043 * r, dongGia);
    vien(p.clone().add(V(0, -1.36 * r, 0)), 0.122 * r, 0.16 * r, 0.122 * r, vang);
    tru(p.clone().add(V(0, -1.96 * r, 0)), 0.078 * r, 0.71 * r, doSon, 7, 0.185 * r);
  }
  const crochet = V(5.95, 4.39, 0.05);
  den(crochet, 0.92);
  uon(
    [V(-2.12, 7.5, -9.4), V(4.13, 7.5, -5.2), V(5.95, 7.5, -2.2), V(5.95, 7.12, 0.05), V(5.95, 5.4, 0.05)],
    0.076,
    dong,
    20,
  );
  for (const a of [-0.885, 0.42]) {
    const p = bo(a, san - 2.06);
    den(p, 0.66);
    cot(p.clone().add(V(0, 0.69, 0)), p.clone().add(V(0, 1.76, 0)), 0.046, dongGia);
  }
  for (let j = -21; j < soBac; j += 6) {
    const p = bacThang(j, 1.17);
    cot(p, p.clone().add(V(0, 2.28, 0)), 0.074, dongGia);
    tru(p.clone().add(V(0, 1.98, 0)), 0.227, 0.72, sang, 7);
    for (const k of [1.6, 2.34]) tru(p.clone().add(V(0, k, 0)), 0.3, 0.115, dong, 7);
    tru(p.clone().add(V(0, 2.49, 0)), 0.05, 0.25, dongGia, 7, 0.32);
  }

  // Sứ lam, hoa nhỏ và các chùm dây leo rủ xuống mép gỗ.
  const chau = V(-5.44, san, 1.68);
  them(
    tien(
      [
        [0, 0],
        [0.75, 0],
        [0.87, 0.16],
        [1.12, 1.36],
        [1.05, 1.95],
        [0.6, 2.2],
        [0.64, 2.42],
        [0.79, 2.56],
        [0.62, 2.58],
        [0.56, 2.32],
        [0, 2.31],
      ],
      24,
    ),
    men,
    chau,
  );
  for (const [h, r] of [
    [0.17, 0.89],
    [0.34, 0.93],
    [1.85, 1.09],
    [2.42, 0.68],
  ])
    ngang(chau.clone().add(V(0, h, 0)), r, 0.049, menLam, 21);
  for (let i = 0; i < 12; i++) {
    const a = (tau * i) / 12;
    const p = chau.clone().add(V(1.05 * sin(a), 1.12, 1.05 * cos(a)));
    vien(p, 0.144, 0.317, 0.144, menLam, 6);
  }
  for (let i = 0; i < 9; i++) {
    const a = i * 2.4,
      r = nn() * 1.74 + 0.32;
    const p = chau.clone().add(V(r * sin(a), 5.34 - 0.74 * r + nn() * 0.4, r * cos(a)));
    const milieu = chau.clone().add(V(0.35 * r * sin(a), 3.04, 0.35 * r * cos(a)));
    uon([chau.clone().add(V(0, 2.23, 0)), milieu, p], 0.043, la, 6, 4);
    const t = milieu.clone().lerp(p, 0.48);
    vien(t, 0.17, 0.34, 0.18, la, 6);
    for (let j = 0; j < 5; j++)
      vien(
        p.clone().add(V(0.18 * cos((tau * j) / 5), 0.18 * sin((tau * j) / 5), 0)),
        0.164,
        0.164,
        0.115,
        i % 3 ? hong : men,
        6,
      );
    vien(p.clone().add(V(0, 0, 0.09)), 0.112, 0.112, 0.112, vang, 6);
  }
  for (let j = 0; j < (thap ? 8 : 16); j++) {
    const a = (j % 3 ? -1.01 : 0.83) + (nn() - 0.5) * 0.83;
    const p = bo(a, san + 0.11);
    const fin = p.clone().add(V(nn() - 0.5, -1.7 - nn() * 3, 0.94));
    const milieu = p.clone().lerp(fin, 0.41);
    milieu.z += 0.49;
    const courbe = new T.CatmullRomCurve3([p, milieu, fin]);
    them(new T.TubeGeometry(courbe, 9, 0.054, 4), la);
    for (let i = 0; i < 7; i++) {
      const q = courbe.getPoint(i / 7);
      q.x += (i % 2 === 0 ? 1 : -1) * 0.13;
      vien(q, 0.148, 0.229, 0.124, nn() < 0.18 ? hong : la, 5);
    }
  }
  // Vẽ kính sau các chi tiết đặc, không ghi đè độ sâu.
  for (const [m, geos] of lo) {
    const obj = new T.Mesh(geos.length === 1 ? geos[0] : gopHinh(geos), m);
    obj.renderOrder = m === kinh ? 2 : m === nhua ? 1 : 0;
    if (thap && (m === la || m === hong || m === menLam || m === sang)) obj.layers.set(1);
    xuong.add(obj);
  }

  return (t, dem) => {
    const q = (t / 2.34) % 1;
    // Giọt phình ở đầu vòi, rời vòi và rơi nhanh dần. Bọt nảy lên khi chạm mặt nhựa.
    const f = Math.max(0, (q - 0.4) / 0.6),
      k = Math.min(1, q * 3.4);
    giot.scale.set(k, k * (1 + 0.28 * sin(f * 3.14)), k);
    giot.position.set(0, 8.29 - 0.42 * k - 7.81 * f * f, 0);
    nhip.value = q;
    // Bù phơi sáng ban đêm để còn nhìn rõ mặt nhựa qua lớp kính.
    kinh.color.setScalar(dem ? 0.32 : 1);
    nhua.color.setScalar(dem ? 0.38 : 1);
    for (let i = 0; i < soBot; i++) {
      const h = mam[i],
        z = (h.h + t * 0.195) % 1;
      const r = h.r * (1.1 + 2.36 * Math.sqrt(z)),
        a = h.a + z * 0.55;
      const y = -3.57 + 3.7 * z;
      const s = h.s * (0.69 + 0.3 * sin(5 * t + 3 * i));
      bien.makeScale(s, s * 1.12, s).setPosition(r * cos(a), y, r * sin(a));
      bot.setMatrixAt(i, bien);
    }
    bot.instanceMatrix.needsUpdate = true;
    lua.color.setRGB(1, 0.47, 0.105).multiplyScalar((dem ? 3.2 : 5.6) + 0.16 * sin(3 * t));
    sang.color.setRGB(1, 0.57, 0.21).multiplyScalar(dem ? 2.8 : 4.9);
  };
}
