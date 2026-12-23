// Đài ngắm sao, trạm dẫn đường và phế tích. Các kích thước cục bộ tính theo bán kính nền.
window.thapThienVan = function (T, put, beam, id, x, y, z, r, n) {
  if (id === 1) return;
  const { PI, sin, cos } = Math,
    turn = PI * 2,
    V = T.Vector3;
  const hash = Math.abs(sin(x * 7.231 + z * 13.137) * 1609.47);
  const grand = r > 4,
    city = id === 2,
    drowned = id === 3;
  const type = Math.floor(hash) % 3,
    bridge = Math.abs(z + 63) < 1.5;
  const copper = 0xb46533,
    gold = 0xf2bc60,
    dark = 0x47302d,
    trim = 0xffe4af;
  const wall = drowned ? 0x427682 : city ? 0xe4bd88 : 0xc9aa82;
  const roof = drowned
    ? 0x174b57
    : city
      ? [0x124860, 0x225470, 0x8e3930][type]
      : [0x164449, 0x245f56, 0x753431][type];
  const lamp = drowned ? 0x7affee : city ? 0xffb947 : 0xffdb80;
  const point = (a, d, h) =>
    new V(x + r * sin(a) * d, y + h * r, z + r * cos(a) * d);
  function piece(k, a, d, h, w, H, D, col, rot, em = false) {
    const p = point(a, d, h);
    put(k, p.x, p.y, p.z, w * r, H * r, D * r, col, rot || [0, a, 0], em);
  }
  const tier = (k, h, w, H, c) => piece(k, 0, 0, h, w, H, w, c);
  const link = (p, q, w, c) => beam(p, q, r * w, c, "block");
  function rail(h, d, count) {
    for (let i = 0; i < count; i++) {
      let a = (turn * i) / count;
      link(point(a, d, h), point(a, d, h + 0.19), 0.034, dark);
      link(
        point(a, d, h + 0.19),
        point(a + turn / count, d, h + 0.19),
        0.035,
        gold,
      );
    }
  }
  function lantern(h, w) {
    tier("base", h, w, 0.1, gold);
    piece("post", 0, 0, h + 0.19, w * 0.82, 0.31, w * 0.82, lamp, null, true);
    tier("post", h + 0.36, w * 1.12, 0.05, copper);
    tier("cone", h + 0.56, w * 1.31, 0.39, roof);
    tier("cone", h + 0.89, w * 0.16, 0.42, gold);
  }
  function orbit(h, d, angle, tilt, scale) {
    const q = new T.Quaternion().setFromEuler(new T.Euler(tilt, angle, 0.18));
    const pt = (i) =>
      new V(sin((i * PI) / 9) * r * d, cos((i * PI) / 9) * r * d, 0)
        .applyQuaternion(q)
        .add(point(0, 0, h));
    for (let i = 0; i < 18; i++) link(pt(i), pt(i + 1), scale, gold);
    const p = pt(4);
    put("ball", p.x, p.y, p.z, r * 0.092, r * 0.092, r * 0.092, copper);
  }
  tier("post", -0.18, 1.01, 0.6, drowned ? wall : dark);
  tier("post", 0.14, 0.97, 0.13, roof);
  tier("post", 0.24, 0.91, 0.086, drowned ? wall : gold);
  if (drowned) {
    for (let i = 0; i < 8; i++) {
      const a = (i * PI) / 4,
        H = 0.57 + 0.95 * Math.abs(sin(hash + i));
      piece("post", a, 0.75, 0.23 + H / 2, 0.09, H, 0.09, wall);
      piece("base", a, 0.75, H + 0.25, 0.15, 0.16, 0.15, roof);
      if (i % 2 === 0)
        piece("ball", a, 0.75, H + 0.37, 0.085, 0.14, 0.085, lamp, null, true);
    }
    orbit(1.2, 0.64, 0.2, 0.6, 0.048);
    return;
  }
  const main = grand || bridge;
  const variant = bridge ? (x < 0 ? 0 : 1) : type;
  // Cửa sổ âm tường, trụ đỡ và gờ tường.
  const H = (main ? 1.48 : 1.05) + 0.35 * (hash % 1) + (city ? 0.67 : 0);
  tier("post", 0.25 + 0.5 * H, 0.794, H, wall);
  for (let i = 0; i < 10; i++) {
    let a = ((i + 0.5) * PI) / 5,
      d = 0.77;
    piece("block", a, d, 0.26 + H * 0.51, 0.314, H * 0.69, 0.061, dark);
    piece(
      "block",
      a,
      d + 0.039,
      0.26 + H * 0.51,
      0.208,
      H * 0.58,
      0.027,
      lamp,
      null,
      true,
    );
    piece("block", a, d + 0.062, 0.26 + H * 0.63, 0.23, 0.044, 0.032, copper);
    if (main) {
      piece(
        "block",
        a,
        d + 0.056,
        0.26 + H * 0.51,
        0.023,
        H * 0.61,
        0.026,
        copper,
      );
      piece("block", a, d + 0.03, 0.26 + H * 0.16, 0.356, 0.06, 0.15, trim);
    }
    a -= PI / 10;
    piece("block", a, 0.816, 0.24 + H * 0.5, 0.117, H, 0.156, trim);
    if (main)
      piece("block", a, 0.846, 0.26 + H * 0.9, 0.168, 0.21, 0.227, copper);
  }
  let top = H + 0.26;
  tier("post", top - 0.13, 0.91, 0.065, gold);
  tier("base", top, 0.997, 0.19, roof);
  tier("post", top + 0.12, 1.04, 0.068, copper);
  tier("post", top + 0.17, 1.03, 0.034, gold);
  top += 0.18;
  if (main) rail(top, 1, 16);
  if (!main && variant === 2) {
    tier("cone", top + 0.35, 1.04, 0.72, roof);
    tier("post", top + 0.55, 0.45, 0.09, copper);
    lantern(top + 0.68, 0.173);
    return;
  }
  // Trụ đỡ đài quan sát, phối màu đồng và men xanh.
  const height = main ? (n > 2 ? 0.96 : 0.65) : 0.67;
  tier("post", top + height * 0.48, 0.582, height, roof);
  for (let i = 0; i < 10; i++) {
    const a = ((i + 0.5) * PI) / 5;
    piece(
      "block",
      a,
      0.558,
      top + height * 0.51,
      0.197,
      height * 0.65,
      0.05,
      lamp,
      null,
      true,
    );
    piece(
      "block",
      a - PI / 10,
      0.594,
      top + height * 0.48,
      0.099,
      height,
      0.119,
      gold,
    );
  }
  top += height;
  tier("base", top, 0.794, 0.124, copper);
  tier("post", top + 0.093, 0.81, 0.064, gold);
  top += 0.11;
  if (variant === 1) {
    // Tinh bàn hai vòng trục nghiêng.
    tier("cone", top + 0.13, 0.8, 0.27, roof);
    tier("post", top + 0.37, 0.138, 0.35, copper);
    tier("base", top + 0.5, 0.28, 0.1, gold);
    const h = top + 1.09;
    orbit(h, 0.69, 0.3, 0.11, 0.071);
    orbit(h, 0.59, -0.5, 1.08, 0.049);
    piece("round", 0, 0, h, 0.214, 0.214, 0.214, lamp, null, true);
    link(point(0, 0, h - 0.82), point(0, 0, h + 0.88), 0.046, copper);
    tier("cone", h + 0.86, 0.076, 0.33, gold);
    for (let i = 0; i < 5; i++) {
      let a = i * PI * 0.4;
      piece("cone", a, 0.675, top + 0.21, 0.084, 0.44, 0.084, copper);
      piece(
        "ball",
        a,
        0.675,
        top + 0.46,
        0.054,
        0.079,
        0.054,
        lamp,
        null,
        true,
      );
    }
  } else {
    const radius = variant === 2 ? 0.87 : 0.797;
    tier("dome", top, radius, 0.87, variant === 0 ? roof : copper);
    for (let i = 0; i < (main ? 10 : 5); i++) {
      const a = (i * turn) / (main ? 10 : 5);
      for (let j = 0; j < 3; j++) {
        const rib = (k) =>
          point(
            a,
            (radius + 0.01) * cos((k * PI) / 6),
            top + 0.89 * sin((k * PI) / 6),
          );
        link(rib(j), rib(j + 1), 0.051, gold);
      }
    }
    if (variant === 0) {
      // Kính thiên văn hướng ra lối vào đảo.
      const a = Math.atan2(-x, 35 - z),
        dir = new V(sin(a), 0.53, cos(a)).normalize();
      const shaft = (u) => point(0, 0, top + 0.22).addScaledVector(dir, r * u);
      for (const [s, e, w, col] of [
        [0.23, 1, 0.218, dark],
        [0.74, 1.33, 0.165, copper],
        [1.24, 1.52, 0.135, roof],
        [1.46, 1.59, 0.184, gold],
      ])
        beam(shaft(s), shaft(e), w * r, col);
      beam(shaft(1.59), shaft(1.6), r * 0.14, 0x77eced, "post", true);
      lantern(top + 0.842, 0.129);
    } else {
      tier("post", top + 0.92, 0.32, 0.22, roof);
      tier("cone", top + 1.42, 0.459, 0.91, roof);
      tier("post", top + 1.33, 0.271, 0.045, gold);
      tier("cone", top + 2.02, 0.061, 0.65, gold);
    }
  }
  if (grand && variant !== 1) {
    // Hai tháp gió nhỏ đỡ lan can.
    for (const sign of [-1, 1]) {
      let a = sign * 1.24;
      piece("post", a, 0.978, H * 0.5 + 0.31, 0.203, H + 0.75, 0.203, wall);
      piece("post", a, 0.978, H + 0.74, 0.242, 0.16, 0.242, copper);
      piece("cone", a, 0.978, H + 1.12, 0.291, 0.63, 0.291, roof);
      piece("ball", a, 0.978, H + 1.47, 0.048, 0.092, 0.048, lamp, null, true);
    }
  }
};
