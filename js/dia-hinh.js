// Vẽ cả quần đảo bằng lưới đá biến thiên và các cụm bản sao hình học.
window.dungDiaHinh = function (T, scene, id, noise, low) {
  const V = T.Vector3,
    C = T.Color,
    { sin, cos, PI } = Math,
    tau = PI * 2;
  let seed = 19949 + id * 79;
  function rand() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  const pick = (a) => a[Math.floor(rand() * a.length)];
  const wood = 0x754734,
    brass = 0xe0a454,
    cream = 0xffebbc,
    stone = 0xd3ac84,
    jade = 0x176565;
  const abyss = id === 3,
    forest = id === 1,
    city = id === 2;
  const leaves = [
    [0x428444, 0x295f42, 0x628d38, 0x266953, 0x9db739],
    [0xe57f83, 0xcd505c, 0xffbe85, 0x972f47, 0xd35d7e],
    [0x4ea89f, 0x2c6775, 0xe46445],
    [0x137694, 0x723c94, 0x13516e],
  ][id];
  const geo = {
    ball: new T.IcosahedronGeometry(1, 0),
    round: new T.IcosahedronGeometry(1, 1),
    block: new T.BoxGeometry(1, 1, 1),
    post: new T.CylinderGeometry(1, 1, 1, 10),
    cone: new T.CylinderGeometry(0.12, 1, 1, 9),
    base: new T.CylinderGeometry(1, 0.71, 1, 12),
    band: new T.TorusGeometry(1, 0.036, 6, 48),
    dome: new T.SphereGeometry(1, 16, 10, 0, tau, 0, PI / 2),
  };
  const batches = {},
    dummy = new T.Object3D(),
    up = new V(0, 1, 0);
  function put(kind, x, y, z, w, h, d, color, rot, lit = false) {
    const k = kind + (lit ? "L" : "");
    const a = (batches[k] ??= { kind, lit, items: [] });
    dummy.position.set(x, y, z);
    dummy.scale.set(w, h, d);
    dummy.rotation.set(0, 0, 0);
    if (rot?.isQuaternion) dummy.quaternion.copy(rot);
    else if (rot) dummy.rotation.set(...rot);
    dummy.updateMatrix();
    a.items.push([dummy.matrix.clone(), new C(color)]);
  }
  function beam(a, b, r, color, kind = "post", lit = false) {
    const v = b.clone().sub(a),
      m = b.clone().lerp(a, 0.5);
    put(
      kind,
      m.x,
      m.y,
      m.z,
      r,
      v.length(),
      r,
      color,
      new T.Quaternion().setFromUnitVectors(up, v.normalize()),
      lit,
    );
  }
  const surf = new T.MeshStandardMaterial({
    roughness: 0.88,
    flatShading: true,
  });
  const lightMat = new T.MeshBasicMaterial();
  const terrain = new T.MeshLambertMaterial({
    vertexColors: true,
    side: T.DoubleSide,
  });
  terrain.onBeforeCompile = (s) => {
    s.uniforms.rockNoise = { value: noise };
    s.vertexShader =
      "varying vec3 wp;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\n wp=position;",
      );
    s.fragmentShader =
      "uniform sampler2D rockNoise; varying vec3 wp;\n" +
      s.fragmentShader.replace(
        "#include <color_fragment>",
        `#include <color_fragment>
 vec2 tc=vec2(wp.x+wp.z*.72,wp.y*.44+wp.z*.17);
 vec3 grain=texture2D(rockNoise,tc*.085).rgb;
 float veins=texture2D(rockNoise,tc*.017+grain.xy*.008).b;
 float moss=smoothstep(.63,.87,veins+.15*grain.b);
 diffuseColor.rgb*=.61+.55*grain.b+.28*veins;
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.09,.19,.06),moss*.45);
 `,
      );
  };
  const pos = [],
    col = [],
    idx = [],
    land = [],
    falls = [];
  function chunk(x, y, z, r, h, floating = false, far = false, flat = false) {
    let off = pos.length / 3,
      n = far ? 13 : 30,
      rows = far ? 7 : 17,
      phase = rand() * tau;
    const taper = flat ? 0.15 : 0.3 + rand() * 0.35;
    const base = new C(
      abyss ? 0x264368 : city ? 0x72535b : forest ? 0x58474a : 0x52616c,
    );
    const top = new C(pick(leaves));
    for (let j = 0; j <= rows; j++) {
      let f = j / rows;
      for (let i = 0; i < n; i++) {
        let a = (i / n) * tau;
        let rough =
          1 +
          0.105 * sin(a * 4 + phase) +
          0.06 * sin(a * 7 - phase) +
          0.08 * sin(2 * a + phase + f * 3) +
          0.045 * sin(a * 11 + f * 4) +
          rand() * 0.055;
        let size = far
          ? Math.pow(1 - f, 0.53) * (0.86 + 0.17 * sin(phase + f * 8))
          : floating
            ? Math.pow(f, 0.78)
            : 1 - taper * f + 0.07 * sin(f * 10 + phase);
        let rad = r * rough * size;
        if (j === rows) rad = 0;
        const v = j === rows ? 1 : j === rows - 1 ? 0.978 : f;
        let elevation =
          h *
          (v +
            (j === rows ? 0 : (rand() - 0.5) * 0.045) +
            (!flat && j === rows - 1 ? 0.05 * sin(a * 3 + phase) : 0));
        pos.push(x + rad * cos(a), y + elevation, z + rad * sin(a));
        let color = base
          .clone()
          .multiplyScalar(
            (0.45 + 0.75 * v) * (0.68 + 0.49 * rand() + 0.09 * sin(j * 2)),
          );
        if (j >= rows - 1 && !abyss) color.lerp(top, 0.88);
        if (j === 0 && !floating) color.multiplyScalar(0.35);
        col.push(color.r, color.g, color.b);
        if (j < rows) {
          let m = off + j * n + i,
            l = off + j * n + ((i + 1) % n);
          idx.push(m, m + n, l, l, m + n, l + n);
        }
      }
    }
    if (!far) land.push([x, z, r, h + y, y, floating, taper]);
    return r * (floating ? 0.84 : 1 - taper);
  }
  function tree(x, y, z, h, giant = false) {
    const hue = pick(leaves),
      ph = rand() * tau;
    if (!giant) {
      put("cone", x, y + h * 0.32, z, h * 0.078, h * 0.85, h * 0.078, wood);
      if (rand() < 0.51 && !forest) {
        for (let j = 0; j < 3; j++) {
          let w = h * (0.245 - 0.047 * j);
          put("cone", x, y + h * (0.48 + j * 0.18), z, w, h * 0.54, w, hue);
        }
      } else
        for (let j = 0; j < 4; j++) {
          const a = j * 2.39 + ph,
            s = h * (0.21 + rand() * 0.1);
          put(
            "ball",
            x + h * 0.19 * cos(a),
            y + h * (0.68 + j * 0.07),
            z + h * 0.19 * sin(a),
            s,
            s * 0.87,
            s,
            hue,
            [0, a, 0.25],
          );
        }
      return;
    }
    let root = new V(x, y, z),
      trunk = root.clone().add(new V(2, h * 0.64, -1));
    beam(root, trunk, h * 0.072, wood, "base");
    for (let k = 0; k < 11; k++) {
      let a = k * 2.4 + ph;
      const rootEnd = root
        .clone()
        .add(new V(cos(a) * h * 0.27, -4, sin(a) * h * 0.27));
      const bend = root
        .clone()
        .add(new V(cos(a) * h * 0.13, h * 0.055, sin(a) * h * 0.13));
      beam(
        root.clone().add(new V(0, h * 0.22, 0)),
        bend,
        h * 0.056,
        wood,
        "base",
      );
      beam(bend, rootEnd, h * 0.049, wood, "cone");
      const tip = trunk
        .clone()
        .add(
          new V(cos(a) * h * 0.35, (k * 0.026 + 0.05) * h, sin(a) * h * 0.35),
        );
      const elbow = trunk.clone().lerp(tip, 0.6);
      elbow.y -= h * 0.08;
      beam(trunk, elbow, h * 0.041, wood, "cone");
      beam(elbow, tip, h * 0.024, wood);
      for (let j = 0; j < 9; j++) {
        let w = (rand() * 0.095 + 0.08) * h;
        put(
          "round",
          tip.x + cos(j * 2.4) * h * 0.11,
          tip.y + rand() * h * 0.12,
          tip.z + sin(j * 2.4) * h * 0.11,
          w,
          w * 0.71,
          w,
          pick(leaves),
        );
      }
      const end = tip.clone();
      end.y -= h * (0.17 + rand() * 0.26);
      beam(tip, end, 0.042, brass);
      put("ball", end.x, end.y, end.z, 0.34, 0.58, 0.34, 0xffc95d, null, true);
    }
  }
  function tower(x, y, z, r, n) {
    thapThienVan(T, put, beam, id, x, y, z, r, n);
  }
  function bridge(x1, x2, y, z, count) {
    let span = (x2 - x1) / count;
    for (let i = 0; i < count; i++) {
      let start = x1 + span * i;
      put("block", start + span / 2, y, z, span, 0.9, 3.3, stone);
      put("block", start + span / 2, y + 0.5, z, span, 0.14, 3.7, brass);
      put("post", start, y * 0.5, z, 1.3, y + 1, 1.3, stone);
      put("base", start, y - 1, z, 2.25, 2, 2.25, cream);
      let prev;
      for (let k = 0; k <= 14; k++) {
        let a = (k * PI) / 14;
        const end = new V(
          start + span * 0.5 * (1 - cos(a)),
          y - 1 - span * 0.44 * (1 - sin(a)),
          z,
        );
        if (prev) beam(prev, end, 0.88, stone);
        prev = end;
      }
      for (let k = 0; k < 6; k++)
        put(
          "post",
          start + (span * k) / 6,
          y + 1.02,
          z + 1.6,
          0.095,
          1,
          0.095,
          brass,
        );
      put(
        "block",
        start + span * 0.5,
        y + 1.52,
        z + 1.6,
        span,
        0.14,
        0.14,
        cream,
      );
      put(
        "ball",
        start,
        y + 1.97,
        z + 1.6,
        0.27,
        0.39,
        0.27,
        0xffc05b,
        null,
        true,
      );
    }
  }
  function isle(x, z, r, h, building = false, fall = false, float = 0) {
    const y = float ? float : -0.36,
      cap = chunk(x, y, z, r, h, !!float, false, building || fall);
    const top = y + h;
    if (building && !forest)
      tower(x, top - 0.45, z, Math.min(cap * 0.45, 6), city ? 4 : 2);
    if (!abyss) {
      const count = low ? 10 : 18;
      for (let i = 0; i < count; i++) {
        let a = rand() * tau,
          rr = cap * (building ? 0.55 + rand() * 0.36 : rand() * 0.91);
        if (fall && sin(a) > 0.6) continue;
        tree(
          x + cos(a) * rr,
          top - h * 0.04,
          z + sin(a) * rr,
          2 + rand() * Math.min(r * 0.54, 7),
        );
      }
      if (forest && !float) tree(x, top - 0.54, z, 23 + rand() * 23, true);
    }
    if (fall)
      falls.push([x, top, z + cap * 0.84, Math.min(7, cap * 0.76), r - cap]);
    if (!float) {
      for (let j = 0; j < 14; j++) {
        let a = j * 2.4,
          rr = r * (0.8 + rand() * 0.3),
          s = r * (0.09 + 0.13 * rand());
        let bx = x + cos(a) * rr,
          bz = z + sin(a) * rr;
        put(
          "round",
          bx,
          s * 0.24,
          bz,
          s * 1.5,
          s,
          s,
          abyss ? 0x15415e : 0x4e5f62,
          [0, a, 0.3],
        );
        if (rand() < 0.64 && !abyss) tree(bx, s * 0.97, bz, 1 + rand() * 3);
      }
    }
  }
  // Lối mở chính nhìn về -Z, một vòng đảo gần và hai dãy núi xa.
  for (let i = 0; i < 65; i++) {
    let a = i * 2.399,
      d = 210 + rand() * 170;
    chunk(
      cos(a) * d,
      -0.3,
      sin(a) * d,
      15 + rand() * 43,
      (city ? 14 : 22) + rand() * (city ? 49 : 94),
      false,
      true,
    );
  }
  for (let i = 0; i < 24; i++) {
    let a = (i * tau) / 24,
      d = 128 + rand() * 34;
    if (!city || i % 3 === 0)
      isle(
        cos(a) * d,
        sin(a) * d,
        8 + rand() * 15,
        14 + rand() * 54,
        i % 4 === 0,
        i % 7 === 0,
      );
  }
  if (city) {
    for (let i = 0; i < 19; i++) {
      let a = i * 2.4,
        d = 54 + rand() * 57;
      isle(
        cos(a) * d,
        sin(a) * d,
        6 + rand() * 9,
        8 + rand() * 22,
        true,
        i % 4 === 1,
        9 + rand() * 28,
      );
    }
    bridge(-52, 52, 13, -63, 6);
    isle(-48, -63, 19, 14, true);
    isle(48, -63, 17, 14, true);
    for (let i = 0; i < 3; i++)
      put("band", 0, 25, -64, 22, 22, 22, brass, [0, i * 0.48, 0]);
  } else if (abyss) {
    for (let i = 0; i < 75; i++) {
      let a = i * 2.4,
        d = 31 + rand() * 78;
      let x = cos(a) * d,
        z = sin(a) * d;
      chunk(x, -1, z, 3 + rand() * 9, 7 + rand() * 21);
      for (let k = 0; k < 12; k++) {
        const q = rand() * tau;
        const pos = new V(x + cos(q) * 7, 0, z + sin(q) * 7),
          tip = pos.clone().add(new V(cos(q) * 4, rand() * 8 + 2, sin(q) * 4));
        beam(pos, tip, 0.42, 0x12505c);
        for (let j = 0; j < 5; j++) {
          let branch = tip
            .clone()
            .add(new V(sin(j * 9) * 2, j * 0.7, cos(j * 8) * 2));
          beam(tip, branch, 0.16, pick([0x27819a, 0xe07168, 0x814b90]), "cone");
          put(
            "ball",
            branch.x,
            branch.y,
            branch.z,
            0.13,
            0.17,
            0.13,
            0x49efce,
            null,
            true,
          );
        }
      }
    }
    for (let i = 0; i < 4; i++)
      put("band", 0, 9, -14 - i * 21, 12, 12, 12, 0x207e83);
  } else {
    isle(-31, -23, 15, 32, false, true);
    isle(-64, -37, 21, 59, true);
    isle(-31, -62, 13, 14, true);
    isle(43, -62, 17, 14, true);
    isle(49, -17, 19, 34, false, true);
    isle(66, -10, 16, 62);
    isle(28, 9, 10, 8, true);
    isle(-36, 12, 9, 5);
    isle(-57, 36, 25, 31, true, true);
    isle(43, 52, 17, 28);
    if (!forest) bridge(-31, 43, 14, -62, 5);
    if (!forest) {
      for (let i = 0; i < 8; i++) {
        let a = i * 2.4;
        if (Math.abs(cos(a)) < 0.27) continue;
        isle(
          cos(a) * 98,
          sin(a) * 98,
          6 + rand() * 9,
          8 + rand() * 19,
          i % 3 === 2,
          i === 1,
          33 + rand() * 36,
        );
      }
    } else {
      for (let j = 0; j < 24; j++) {
        const a = j * 2.4,
          d = 48 + (j % 4) * 13;
        isle(cos(a) * d, sin(a) * d, 6 + rand() * 6, 1.6 + rand() * 3);
      }
      for (let side of [-1, 1])
        for (let j = 0; j < 3; j++)
          isle(side * (15 + j * 2), 15 - j * 21, 6, 1.45);
    }
  }
  for (let i = 0; i < 140; i++) {
    let a = i * 2.4,
      d = 45 + rand() * 138,
      s = rand() * 3 + 0.4;
    put(
      "round",
      cos(a) * d,
      0,
      sin(a) * d,
      s,
      s * 0.61,
      s,
      abyss ? 0x155070 : 0x43505a,
      [0, a, 0.28],
    );
  }

  // Gờ đá, cột bazan và dây leo rủ bên mép đảo.
  if (!abyss)
    for (const [x, z, r, top, y, float, taper] of land) {
      if (Math.hypot(x, z) > 117) continue;
      for (let j = 0; j < 32; j++) {
        const a = (tau * j) / 32 + rand() * 0.12,
          b = cos(a),
          c = sin(a),
          f = rand() * 0.9;
        const v = top - y,
          cap = r * (float ? 0.91 : 1 - taper),
          px = x + b * cap,
          pz = z + c * cap;
        const leafy = pick(
          forest
            ? [0xb83c63, 0xf4977b, 0xf7b5a6]
            : [0x54802c, 0x709b42, 0x416329, 0x155640],
        );
        let len = 0.6 + rand() * Math.min(10, v * 0.48);
        put(
          "round",
          px,
          top - 0.043 * v,
          pz,
          r * 0.114,
          0.45 + rand(),
          r * 0.136,
          leafy,
          [0, a, 0],
        );
        for (let l = 0; l < 3; l++) {
          put(
            "base",
            px + rand() * 0.82,
            top - 0.028 * v - len * 0.46,
            pz + rand() * 0.76,
            0.09 + rand() * 0.13,
            len,
            0.14,
            leafy,
            [0, a, 0.065],
          );
          len *= 0.74;
        }
        if (float || v < 8 || c > 0.88) continue;
        const h = v * (0.23 + f * 0.76),
          d = r * (1 - taper * 0.66 * f);
        const w = r * (0.04 + rand() * 0.135);
        put(
          "base",
          x + d * b,
          h * 0.48,
          z + d * c,
          w,
          h,
          w * 0.7,
          pick([0x526065, 0x46535b, 0x454d56, 0x596469]),
          [0, a, 0.09 * b],
        );
        if (j % 2 === 0)
          put(
            "ball",
            x + d * b,
            h * 0.97,
            z + d * c,
            w * 1.13,
            w * 0.5,
            w,
            leafy,
            [0, a, 0.09 * b],
          );
      }
    }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  g.setAttribute("color", new T.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  let m = new T.Mesh(g, terrain);
  m.castShadow = m.receiveShadow = true;
  scene.add(m);
  for (let { kind, lit, items } of Object.values(batches)) {
    let mesh = new T.InstancedMesh(
      geo[kind],
      lit ? lightMat : surf,
      items.length,
    );
    items.forEach(([matrix, color], i) => {
      mesh.setMatrixAt(i, matrix);
      mesh.setColorAt(i, color);
    });
    mesh.castShadow = mesh.receiveShadow = !lit;
    scene.add(mesh);
  }
  return { land, falls };
};
