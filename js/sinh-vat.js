// Quần thể du hành. Hình học cục bộ dùng trục X làm hướng chuyển động.
window.taoSinhVat = function (T, scene, id) {
  const { sin, cos, PI } = Math,
    tau = 2 * PI;
  const V = T.Vector3,
    tmp = new T.Object3D(),
    tint = new T.Color(),
    tick = [];
  const lit = new T.MeshLambertMaterial({
    vertexColors: true,
    side: T.DoubleSide,
  });
  const glow = new T.MeshBasicMaterial({
    vertexColors: true,
    side: T.DoubleSide,
  });
  // Gộp các chi tiết chung vật liệu để cả phi thuyền chỉ cần vài lượt vẽ.
  let pos = [],
    rgb = [],
    ix = [];
  function vertex(x, y, z, color) {
    pos.push(x, y, z);
    tint.set(color);
    rgb.push(tint.r, tint.g, tint.b);
    return pos.length / 3 - 1;
  }
  function grid(nx, ny, point) {
    for (let i = 0; i <= nx; i++)
      for (let j = 0; j <= ny; j++) {
        const k = vertex(...point(i / nx, j / ny)),
          row = ny + 1;
        if (i && j) ix.push(k - row - 1, k - 1, k, k - row - 1, k, k - row);
      }
  }
  function oval(x, y, z, a, b, c, color, n = 10) {
    grid(n, Math.ceil(n * 0.58), (u, v) => {
      const q = PI * v,
        r = sin(q),
        p = u * tau;
      return [
        x + a * r * cos(p),
        y + b * cos(q),
        z + c * r * sin(p),
        typeof color === "function" ? color(u, v) : color,
      ];
    });
  }
  function rod(a, b, w, color, n = 5) {
    let dir = new V().subVectors(b, a).normalize();
    let e = new V(
      Math.abs(dir.x) < 0.8 ? 1 : 0,
      0,
      Math.abs(dir.x) < 0.8 ? 0 : 1,
    )
      .cross(dir)
      .setLength(w);
    let g = new V().crossVectors(dir, e);
    grid(n, 1, (u, v) => {
      let p = (v ? b : a)
        .clone()
        .addScaledVector(e, cos(u * tau))
        .addScaledVector(g, sin(u * tau));
      return [p.x, p.y, p.z, color];
    });
  }
  function build(mat, count = 1, parent = scene) {
    const geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    geo.setAttribute("color", new T.Float32BufferAttribute(rgb, 3));
    geo.setIndex(ix);
    geo.computeVertexNormals();
    pos = [];
    ix = [];
    rgb = [];
    const m =
      count === 1 ? new T.Mesh(geo, mat) : new T.InstancedMesh(geo, mat, count);
    if (count !== 1) m.frustumCulled = false;
    parent.add(m);
    return m;
  }
  function place(m, i, x, y, z, size, roll, yaw, pitch) {
    tmp.position.set(x, y, z);
    tmp.scale.setScalar(size);
    tmp.rotation.set(roll, yaw, pitch, "YZX");
    tmp.updateMatrix();
    m.setMatrixAt(i, tmp.matrix);
  }
  // Chim luân phiên đập cánh và lượn.
  if (id < 2) {
    for (let phase = 0; phase < 3; phase++) {
      for (let sign of [-1, 1])
        grid(9, 2, (u, v) => [
          0.22 - 0.52 * u * u - (1 - v) * (0.42 * (1 - u) + 0.12 * sin(u * PI)),
          0.34 * sin(PI * u) - 0.13 * u + 0.06 * sin(PI * v),
          sign * u * 1.24,
          u > 0.78 ? 0x213352 : 0xfff6dc,
        ]);
      const wing = pos.length;
      oval(0, 0, 0, 0.45, 0.105, 0.1, 0xfff6dc, 7);
      oval(0.42, 0.045, 0, 0.13, 0.118, 0.115, 0xfffffa, 6);
      oval(0.55, 0.026, 0, 0.1, 0.035, 0.032, 0xffb435, 5);
      const bird = build(lit, 6),
        attr = bird.geometry.attributes.position,
        base = attr.array.slice();
      tick.push((t) => {
        const p = t * 4.65 + phase * 2.09,
          g = 0.24 + 0.76 * Math.max(0, sin(t * 1.4 + phase));
        for (let i = 0; i < wing; i += 3) {
          const r = Math.abs(base[i + 2]);
          attr.array[i + 1] = base[i + 1] + r * g * 0.49 * sin(p - r * 1.03);
        }
        attr.needsUpdate = true;
        for (let i = 0; i < 6; i++) {
          const q = i * 3 + phase,
            a = t * (0.12 + 0.002 * q) + q * 0.046 + (i > 3 ? PI : 0);
          const R = 23 + q * 0.55;
          place(
            bird,
            i,
            R * sin(a) - 12,
            15 + q * 0.53 + 2 * sin(a * 3 + phase),
            R * cos(a) - 24,
            0.65 + 0.18 * cos(q),
            0.26,
            a,
            0.08 * sin(a * 3),
          );
        }
        bird.instanceMatrix.needsUpdate = true;
      });
    }
  }
  if (id === 1) {
    grid(5, 5, (u, v) => [
      u - 0.5,
      0.19 * sin(PI * v) - 0.14 * sin(PI * u),
      0.63 * (v - 0.5) * sin(PI * u),
      u > 0.6 ? 0xffafbb : 0xffefde,
    ]);
    const petals = build(glow, 320);
    oval(0, 0, 0, 1, 1, 1, 0xfff69a, 5);
    const flies = build(glow, 145);
    tick.push((t, cam) => {
      for (const m of [petals, flies]) {
        const fly = m === flies;
        for (let i = 0; i < m.count; i++) {
          const a = i * 7.9413;
          // Bọc quanh vùng nhìn, tránh gắn cánh hoa vào camera.
          const wrap = (v, c) => v - 48 * Math.round((v - c) / 48);
          let x = wrap(
            i * 24.813 + 1.9 * sin(a + t) + t * (fly ? 0 : 1.15),
            cam.position.x,
          );
          let y = wrap(
            i * 8.4 + (fly ? 0.8 * sin(t + a) : -t * 1.39),
            cam.position.y,
          );
          let z = wrap(i * 14.182 + sin(t * 0.6 + a), cam.position.z);
          const distance = Math.hypot(
            x - cam.position.x,
            y - cam.position.y,
            z - cam.position.z,
          );
          const fade = Math.max(
            0,
            Math.min(1, (24 - distance) / 6, (distance - 1) / 2),
          );
          place(
            m,
            i,
            x,
            y,
            z,
            (fly ? 0.047 + 0.032 * sin(t * 2.7 + a) : 0.17 + 0.06 * cos(a)) *
              fade,
            a + t * 1.7,
            a + t,
            sin(a + t),
          );
        }
        m.instanceMatrix.needsUpdate = true;
      }
    });
  }
  if (id === 0 || id === 3) {
    const deep = id === 3;
    // Cá vảy bạc, đuôi chẻ.
    grid(10, 9, (u, v) => [
      u - 0.5,
      0.16 * sin(PI * u) * sin(v * tau),
      0.076 * sin(PI * u) * cos(v * tau),
      v < 0.5 ? 0x3ee5ed : 0xe2fff9,
    ]);
    grid(3, 2, (u, v) => [
      -0.42 - u * (0.2 + 0.09 * cos(v * tau)),
      (v - 0.5) * u * 0.38,
      0,
      0x77ffe9,
    ]);
    oval(0.29, 0.02, 0, 0.033, 0.037, 0.064, 0x143045, 5);
    const school = build(glow, deep ? 126 : 38);
    for (let i = 0; i < school.count; i++)
      school.setColorAt(
        i,
        tint.set(i % 9 === 0 ? 0xffb661 : i % 4 === 0 ? 0x6ed0ff : 0xe4fff2),
      );
    tick.push((t, cam, show, active) => {
      school.visible = deep || active;
      if (!school.visible) return;
      for (let i = 0; i < school.count; i++) {
        const group = Math.floor(i / 21),
          r = i % 21,
          a = t * 0.31 + group * 1.77 + r * 0.035;
        let x = (10 + group) * sin(a) + sin(r * 12) + group * 3 - 5;
        let z = 17 + (7 + cos(r * 9) * 2) * cos(a) - group * 10;
        let y = deep
          ? 3 + group * 3 + sin(r * 11) * 1.3 + sin(a + r) * 0.5
          : 0.43 +
            0.19 * sin(r * 8) +
            Math.pow(Math.max(0, sin(t * 2 + r * 0.3)), 4) * 1.12;
        place(
          school,
          i,
          x,
          y,
          z,
          0.41 + 0.15 * cos(i),
          0.05,
          a + 0.14 * sin(t * 15 + r),
          0.18 * cos(t * 2 + r * 0.3),
        );
      }
      school.instanceMatrix.needsUpdate = true;
    });
  }
  if (id === 0) {
    // Viền ngọc, vây đầu và đuôi thuôn dài.
    for (const sign of [-1, 1]) {
      grid(34, 12, (u, v) => {
        const span = 1 - u,
          edge = Math.sqrt(span),
          front = 1.64 - 1.5 * u - 1.42 * u * u;
        return [
          front - v * edge * (2.96 - 1.6 * u),
          (0.29 * sin(v * PI) + 0.075) * span,
          sign * u * 4.1,
          v < 0.06 || v > 0.95
            ? 0x97ffe6
            : v < 0.28
              ? 0x157184
              : v > 0.75
                ? 0x275ea1
                : 0x142e57,
        ];
      });
      for (let i = 0; i < 22; i++) {
        let u = (i + 1) * 0.042,
          v = 0.15 + 0.08 * sin(i * 0.44);
        oval(
          1.64 -
            1.5 * u -
            1.42 * u * u -
            v * Math.sqrt(1 - u) * (2.96 - 1.6 * u),
          0.08 + 0.36 * (1 - u),
          sign * u * 4.1,
          0.053,
          0.041,
          0.052,
          i % 4 ? 0x9cfff7 : 0xffebb0,
          5,
        );
      }
      oval(1.61, 0.09, sign * 0.47, 0.65, 0.104, 0.136, 0x56d3c2);
      oval(1.2, 0.245, sign * 0.49, 0.095, 0.067, 0.08, 0xffffc6);
    }
    oval(
      0.11,
      0.02,
      0,
      1.61,
      0.44,
      0.71,
      (u, v) => (v > 0.5 ? 0x77dbeb : 0x144068),
      18,
    );
    for (let i = 0; i < 26; i++)
      rod(
        new V(-1.22 - i * 0.18, 0, 0),
        new V(-1.4 - i * 0.18, 0, 0),
        0.082 - i * 0.0028,
        i < 13 ? 0x23a6c5 : 0xb5fdee,
      );
    const manta = build(glow),
      attr = manta.geometry.attributes.position,
      b = attr.array.slice(),
      right = new V(),
      dir = new V(),
      up = new V(0, 1, 0);
    manta.frustumCulled = false;
    tick.push((t, cam, age) => {
      manta.visible = age >= 0 && age <= 10;
      if (!manta.visible) return;
      const f = age / 10;
      for (let i = 0; i < b.length; i += 3) {
        let span = Math.abs(b[i + 2]) / 4.1;
        attr.array[i + 1] =
          b[i + 1] +
          span * 1.32 * sin(age * 2.8 - span * 1.5) +
          Math.max(0, -b[i] - 1.2) * 0.18 * sin(age * 3 + b[i]);
      }
      attr.needsUpdate = true;
      cam.getWorldDirection(dir);
      right.crossVectors(dir, up).normalize();
      manta.position
        .copy(cam.position)
        .addScaledVector(dir, 21 - 9 * sin(f * PI))
        .addScaledVector(right, (f - 0.5) * 48);
      manta.position.y = Math.max(2, manta.position.y + 1 + 2 * sin(f * PI));
      manta.rotation.set(
        0.92 + 0.26 * sin(f * tau),
        Math.atan2(-right.z, right.x) + 0.55 * cos(PI * f),
        0.18 * cos(f * PI),
        "YZX",
      );
    });
  }

  if (id === 2) {
    const ship = new T.Group();
    scene.add(ship);
    const brass = 0xd9a64e,
      wood = 0x634036,
      green = 0x164a58,
      iron = 0x283446;
    const hull = (u, v) => {
      let a = u * tau,
        h = v * PI,
        s = sin(h);
      return [12.6 * cos(h), 4.25 * s * cos(a), 4.25 * s * sin(a)];
    };
    grid(80, 44, (u, v) => [
      ...hull(u, v),
      v < 0.11 || v > 0.89
        ? green
        : Math.floor(u * 16) % 4 === 1
          ? 0xaa3d22
          : 0xffdeb0,
    ]);
    const band = (u, v) => new V(...hull(u, v)).multiplyScalar(1.009);
    for (let i = 0; i < 16; i++) {
      for (let j = 0; j < 22; j++)
        rod(band(i / 16, j / 22), band(i / 16, (j + 1) / 22), 0.064, brass);
    }
    for (let j of [0.13, 0.25, 0.5, 0.75, 0.87])
      for (let i = 0; i < 40; i++) {
        rod(band(i / 40, j), band((i + 1) / 40, j), 0.093, green);
      }
    for (let sign of [-1, 1]) {
      for (let i = -4; i <= 4; i++) {
        const base = new V(i * 1.14, -6.28, sign * 1.21);
        rod(
          base,
          new V(i * 2, -1.35, sign * 3.72 * Math.sqrt(1 - i * i * 0.033)),
          0.048,
          iron,
        );
        rod(base, new V(i * 1.14, -7.73, sign * 1.21), 0.072, brass);
        oval(i * 1.14, -7.37, sign * 1.22, 0.32, 0.32, 0.1, brass);
      }
      rod(
        new V(-5, -6.28, sign * 1.24),
        new V(5, -6.28, sign * 1.24),
        0.096,
        brass,
      );
      oval(-10.9, 0, 2.39 * sign, 2.8, 0.19, 1.84, green);
      oval(-10.9, 2.4 * sign, 0, 2.55, 2.24, 0.2, 0xa34929);
      const shaft = new V(-3.7, -6.45, 2.1 * sign);
      rod(shaft, new V(-1, -6.61, sign * 1), 0.21, brass);
      oval(...shaft.toArray(), 1.24, 0.45, 0.46, green);
    }
    oval(-0.3, -7.34, 0, 6.26, 1.26, 1.59, wood, 22);
    oval(0.1, -7.87, 0, 5.53, 0.88, 1.21, green, 20);
    oval(0.4, -8.24, 0, 4.9, 0.59, 0.9, brass, 18);
    oval(2.6, -6.11, 0, 1.83, 1.39, 1.31, green, 14);
    oval(2.6, -5.62, 0, 2.07, 0.35, 1.51, brass);
    oval(12.21, 0, 0, 0.9, 1.45, 1.45, brass);
    build(lit, 1, ship);
    for (let sign of [-1, 1]) {
      for (let i = -4; i <= 4; i++)
        oval(
          i * 1.14,
          -7.37,
          sign * (1.57 - 0.013 * i * i),
          0.24,
          0.22,
          0.087,
          0xffe7a3,
        );
      for (let i = 0; i < 4; i++)
        oval(1.54 + i * 0.69, -6.01, sign * 1.24, 0.241, 0.27, 0.17, 0xffdf83);
    }
    oval(12.92, 0, 0, 0.33, 0.79, 0.79, 0x99fff4);
    build(glow, 1, ship);
    const rotors = [];
    for (let sign of [-1, 1]) {
      for (let i = 0; i < 4; i++) {
        let a = (i * PI) / 2;
        rod(
          new V(0, 0, 0),
          new V(0, cos(a) * 1.47, sin(a) * 1.47),
          0.104,
          brass,
          7,
        );
      }
      oval(0, 0, 0, 0.32, 0.21, 0.21, iron);
      const blade = build(lit, 1, ship);
      blade.position.set(-5, -6.45, sign * 2.1);
      rotors.push(blade);
    }
    tick.push((t) => {
      const a = t * 0.052 - 0.43;
      ship.position.set(
        42 * sin(a),
        34 + 1.25 * sin(t * 0.64),
        24 - 39 * cos(a),
      );
      ship.rotation.set(0.033 * sin(t), -a, 0.018 * cos(t * 0.64), "YZX");
      rotors[0].rotation.x = t * 8;
      rotors[1].rotation.x = -t * 8;
    });
  }
  if (id === 3) {
    const n = 14;
    grid(32, 12, (u, v) => {
      const a = u * tau,
        rad = sin(v * 1.84) * (1 + 0.044 * sin(a * 12));
      return [
        rad * cos(a),
        0.84 * cos(v * 1.84) + 0.07 * sin(12 * a) * v,
        rad * sin(a),
        v > 0.88 ? 0xc3fffe : v < 0.36 ? 0xe1afeb : 0x338ee4,
      ];
    });
    const bell = build(
      new T.MeshBasicMaterial({
        vertexColors: true,
        side: T.DoubleSide,
        transparent: true,
        opacity: 0.63,
        depthWrite: false,
      }),
      n,
    );
    for (let i = 0; i < 11; i++) {
      const a = (i * tau) / 11;
      grid(1, 14, (u, v) => [
        (0.47 + u * 0.064) * cos(a) + 0.14 * sin(a + v * 9) * v,
        0.11 - v * (2.45 + 0.72 * sin(a * 4)),
        (0.47 + u * 0.064) * sin(a) + 0.13 * sin(v * 11 + a),
        v > 0.8 ? 0x4da9ee : 0xf6ceff,
      ]);
      oval(0.54 * cos(a), -0.1, 0.54 * sin(a), 0.046, 0.18, 0.046, 0xeefeff, 5);
    }
    oval(0, 0.27, 0, 0.38, 0.28, 0.38, 0xb6faff);
    const tent = build(glow, n),
      attr = tent.geometry.attributes.position,
      base = attr.array.slice();
    tick.push((t) => {
      for (let i = 0; i < base.length; i += 3)
        attr.array[i] =
          base[i] +
          Math.max(0, -base[i + 1]) * 0.15 * sin(2 * t + base[i + 1] * 1.3);
      attr.needsUpdate = true;
      for (let i = 0; i < n; i++) {
        let x = 11 * sin(4.3 * i + 0.82) + sin(0.48 * t + i) * 1.9,
          y = 6 + (14 * (i % 5)) / 5 + 1.4 * sin(0.61 * t + i),
          z = 24 - i * 5.31;
        let size = 0.81 + 0.47 * cos(i * 9.723);
        place(
          bell,
          i,
          x,
          y,
          z,
          size * (1 + 0.09 * sin(t * 2.3 + i)),
          0,
          i,
          0.17 * sin(i + 0.5 * t),
        );
        place(tent, i, x, y, z, size, 0, i, 0.17 * sin(i + 0.5 * t));
      }
      bell.instanceMatrix.needsUpdate = true;
      tent.instanceMatrix.needsUpdate = true;
    });
  }
  if (id === 1) {
    // Hoa súng: từng đài hoa, lá tim khuyết và nhụy vàng cùng nghiêng theo sóng.
    for (let pad = 0; pad < 3; pad++)
      grid(14, 2, (u, v) => {
        const a = u * (tau - 0.4) + pad * 2.21 + 0.2;
        const angle = pad * 2.21,
          rr = pad ? 0.55 : 0.83;
        return [
          v * rr * cos(a) + (pad ? 1.1 * cos(angle) : 0),
          0.065 * v * v + 0.015 * sin(6 * a),
          v * rr * sin(a) + (pad ? 1.1 * sin(angle) : 0),
          v === 1 ? 0x298e74 : 0x0b5a46,
        ];
      });
    for (let i = 0; i < 12; i++) {
      const a = i * 2.4,
        inner = i > 6;
      grid(4, 2, (u, v) => {
        const r = 0.05 + u * (inner ? 0.26 : 0.51),
          side = (v - 0.5) * 0.39 * sin(u * PI);
        return [
          r * cos(a) + side * sin(a),
          0.08 + u * (inner ? 0.68 : 0.39) + 0.09 * u * u + 0.05 * cos(tau * v),
          r * sin(a) - side * cos(a),
          u < 0.3 ? 0xff5076 : u < 0.8 ? 0xff9db5 : 0xfff0db,
        ];
      });
    }
    oval(0, 0.39, 0, 0.146, 0.138, 0.146, 0xffcc63, 5);
    const lilies = build(lit, 22);
    tick.push((t) => {
      for (let i = 0; i < lilies.count; i++) {
        const x = (i % 2 ? 1 : -1) * (6.6 + 1.46 * sin(i * 2.151)),
          z = 23 - i * 2.83 + sin(i * 9);
        const a = 0.46 * x + t * 1.1 + 0.32 * z,
          b = z * 0.81 - t * 1.46,
          c = 0.98 * x + z * 0.62 + t * 1.86;
        const y = 0.13 + 0.102 * sin(a) + 0.068 * sin(b) + 0.016 * sin(c);
        place(
          lilies,
          i,
          x,
          y,
          z,
          0.86 + 0.23 * sin(i * 91),
          -0.04 * cos(a) - 0.054 * cos(b),
          i * 2.61 + 0.09 * sin(t + i),
          0.04 * cos(a) + 0.023 * cos(c),
        );
      }
      lilies.instanceMatrix.needsUpdate = true;
    });
    // Bướm nép cánh và đổi độ cao ở mỗi nhịp.
    for (let phase = 0; phase < 3; phase++) {
      for (let sign of [-1, 1])
        for (let fore of [false, true]) {
          grid(5, 3, (u, v) => {
            let reach = (fore ? 0.58 : 0.41) * u,
              skew = fore ? 0.29 * u : -0.15 - 0.23 * u,
              w = 0.17 * sin(PI * u) * (0.8 + 0.35 * u);
            return [
              skew + (v - 0.5) * 2 * w,
              0.0,
              sign * reach,
              v === 0 || v === 1
                ? 0x311844
                : u > 0.67
                  ? 0xffdda0
                  : phase === 2
                    ? 0x64ffe5
                    : 0xff833a,
            ];
          });
        }
      const limit = pos.length;
      oval(0, 0, 0, 0.21, 0.034, 0.032, 0x432439, 4);
      const butterflies = build(glow, 8),
        attr = butterflies.geometry.attributes.position,
        src = attr.array.slice();
      tick.push((t) => {
        const p = t * (16 + phase * 1.7) + phase * 1.4;
        for (let i = 0; i < limit; i += 3) {
          let a = 0.24 + 0.92 * sin(p + src[i] * 0.48);
          attr.array[i + 1] = Math.abs(src[i + 2]) * sin(a);
          attr.array[i + 2] = src[i + 2] * cos(a);
        }
        attr.needsUpdate = true;
        for (let j = 0; j < 8; j++) {
          const i = phase + 3 * j,
            side = j % 2 ? 1 : -1,
            q = i * 14 + t * 0.64;
          let x = side * (5.3 + 1.75 * sin(q) + sin(t * 0.74 + j)),
            z = 26 - j * 4.51 + 1.54 * cos(q);
          let y =
            2.9 +
            2.2 * sin(i * 2 + t * 0.46) +
            0.44 * sin(q * 2.4) +
            0.04 * sin(p);
          place(
            butterflies,
            j,
            x,
            y,
            z,
            0.44 + 0.18 * cos(i),
            sin(q) * 0.48,
            side * q,
            0.2 * cos(t + i),
          );
        }
        butterflies.instanceMatrix.needsUpdate = true;
      });
    }
  }
  if (id === 3) {
    // Kình tinh tú. Xương sống uốn theo sóng dọc từ vai tới cuống đuôi.
    const R = (u) =>
      (0.43 + 1.32 * u) * Math.pow(Math.max(0, sin(PI * u)), 0.5) * 2.66 +
      0.19 * (1 - u);
    const X = (u) => 20 * u - 10,
      Y = (u) => 0.31 * cos(u * PI);
    grid(42, 26, (u, v) => {
      const h = sin(v * tau),
        r = R(u);
      return [
        X(u),
        Y(u) + r * h * 0.91,
        r * cos(v * tau),
        h < -0.58
          ? 0x57989e
          : h < -0.27
            ? 0x256c85
            : h < 0.18
              ? 0x123e64
              : 0x092842,
      ];
    });
    for (let side of [-1, 1]) {
      // Hai thùy vây đuôi và cặp vây ngực.
      grid(14, 5, (u, v) => [
        -9.31 - 3.8 * u - (1.88 + 0.61 * sin(u * PI)) * (1 - u) * (1 - v),
        0.36 + 0.6 * u + 0.26 * sin(v * PI),
        side * u * 5.51,
        v < 0.18 ? 0x4dafa5 : 0x105576,
      ]);
      grid(16, 4, (u, v) => [
        3 - u * 6 - (1 - u) * (1 - v) * 2.23,
        -0.72 - 5.18 * u - 0.54 * sin(u * PI),
        side * (1.76 + u * 5.29 + 0.28 * sin(v * PI)),
        v < 0.2 ? 0x6ad7ca : 0x175169,
      ]);
      oval(6.1, -0.49, side * R(0.805), 0.282, 0.24, 0.21, 0x03233e);
      oval(
        6.21,
        -0.51,
        side * (R(0.805) + 0.21),
        0.17,
        0.17,
        0.09,
        0xffe9b5,
        6,
      );
      for (let j = 0; j < 32; j++) {
        const u = 0.16 + (0.73 * j) / 32,
          h = 0.12 + 0.13 * sin(j * 0.39);
        const d = 0.052 + 0.054 * sin(4.72 * j) ** 2;
        oval(
          X(u),
          Y(u) + R(u) * h * 0.91,
          side * R(u) * Math.sqrt(1 - h * h),
          d,
          d,
          d,
          j % 4 ? 0x52dce6 : 0xffde9e,
          4,
        );
      }
      for (let j = 0; j < 8; j++) {
        const a = 0.764 + (0.22 * j) / 8,
          b = a + 0.22 / 8;
        const lip = (u) => new V(X(u), Y(u) - R(u) * 0.34, side * R(u) * 0.934);
        rod(lip(a), lip(b), 0.061, 0x051829, 4);
      }
    }
    grid(7, 3, (u, v) => [
      -2 - 2.75 * u - (1 - v) * (1 - u) * 2.54,
      1.6 + 2.04 * u,
      0.21 * sin(PI * v),
      0x0d3454,
    ]);
    const whale = build(glow),
      attr = whale.geometry.attributes.position,
      base = attr.array.slice();
    whale.frustumCulled = false;
    tick.push((t) => {
      const a = ((t - 8) * tau) / 92;
      whale.position.set(
        53 * sin(a),
        18.9 + 9.2 * sin(a) ** 2 + 0.82 * sin(1.17 * t),
        -42 + 44 * cos(a),
      );
      whale.rotation.set(
        0.2 * sin(0.72 * t),
        Math.atan2(44 * sin(a), 53 * cos(a)),
        0.067 * sin(1.17 * t),
        "YZX",
      );
      for (let i = 0; i < base.length; i += 3) {
        const x = base[i],
          f = Math.max(0, (1 - x) / 14);
        attr.array[i + 1] =
          base[i + 1] + f * f * 2.85 * sin(1.74 * t + x * 0.27);
        if (x > -6)
          attr.array[i + 1] +=
            0.23 * Math.max(0, Math.abs(base[i + 2]) - 3.02) * sin(1.1 * t);
      }
      attr.needsUpdate = true;
    });
  }
  return {
    update(t, cam, showManta = -1, school = false) {
      for (let fn of tick) fn(t, cam, showManta, school);
    },
  };
};
