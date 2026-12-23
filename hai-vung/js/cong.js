import { taoQuang } from './khong-khi.js';
import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { taoNgauNhien } from '../../vinh-cao/js/chung.js';
const tau = Math.PI * 2,
  V = T.Vector3;
function taoCong(thap) {
  const ring = new T.Group();
  const materials = [
    new T.MeshStandardMaterial({ color: 0xd78b3f, roughness: 0.35, metalness: 0.37 }),
    new T.MeshStandardMaterial({ color: 0x663223, roughness: 0.5, metalness: 0.24 }),
    new T.MeshStandardMaterial({ color: 0xffd179, roughness: 0.27, metalness: 0.3 }),
    new T.MeshBasicMaterial({ color: 0xffed84 }),
    new T.MeshStandardMaterial({ color: 0xb62917, roughness: 0.65 }),
  ];
  const list = materials.map(() => []);
  function add(i, g) {
    const a = g.index ? g.toNonIndexed() : g;
    a.deleteAttribute('uv');
    list[i].push(a);
  }
  const seg = thap ? 72 : 120;
  for (const [r, s, m, z] of [
    [5.25, 0.296, 0, 0],
    [5.55, 0.07, 2, 0],
    [5.4, 0.067, 1, 0.24],
    [5.1, 0.058, 2, 0.26],
    [4.94, 0.055, 3, 0],
    [5.24, 0.024, 2, 0.305],
  ]) {
    add(m, new T.TorusGeometry(r, s, 8, seg).translate(0, 0, z));
  }
  function point(a, r, z = 0) {
    return new V(r * Math.cos(a), r * Math.sin(a), z);
  }
  function pole(a, b, w, m) {
    const d = b.clone().sub(a),
      h = d.length(),
      p = a.clone().lerp(b, 0.5);
    add(
      m,
      new T.CylinderGeometry(w, w, h, 7)
        .applyQuaternion(new T.Quaternion().setFromUnitVectors(new V(0, 1, 0), d.normalize()))
        .translate(...p.toArray()),
    );
  }
  for (let k = 0; k < 48; k++) {
    const a = (k * tau) / 48;
    if (k % 6 === 0) {
      add(1, new T.BoxGeometry(0.76, 0.54, 0.78).translate(5.24, 0, 0).rotateZ(a));
      for (const y of [-0.21, 0.21])
        add(2, new T.BoxGeometry(0.82, 0.065, 0.83).translate(5.24, y, 0).rotateZ(a));
      add(
        2,
        new T.CylinderGeometry(0.18, 0.18, 0.1, 8)
          .rotateX(Math.PI / 2)
          .translate(5.24, 0, 0.42)
          .rotateZ(a),
      );
      add(3, new T.OctahedronGeometry(0.12).translate(5.24, 0, 0.49).rotateZ(a));
      if (k % 12 === 0)
        add(2, new T.OctahedronGeometry(0.3).scale(1.7, 1, 0.8).translate(5.94, 0, 0).rotateZ(a));
    } else {
      add(1, new T.BoxGeometry(0.45, 0.036, 0.09).translate(5.25, 0, 0.22).rotateZ(a));
      add(2, new T.IcosahedronGeometry(0.068, 0).translate(5.23, 0, 0.31).rotateZ(a));
    }
  }
  for (const side of [1, -1]) {
    const end = new V(side * 7.24, 0.04, 0);
    pole(new V(side * 5.5, 0, 0), end, 0.086, 2);
    for (const a of [0.22, 0.54, 0.79]) {
      const p = point(side === 1 ? a : Math.PI - a, 5.48);
      const r = new V(side * (7.2 - 0.92 * a), a * 2.5, 0);
      pole(p, r, 0.035, 0);
      pole(end, r, 0.033, 1);
    }
    add(2, new T.SphereGeometry(0.16, 8, 6).translate(...end.toArray()));
    pole(end, end.clone().add(new V(0, -0.98, 0)), 0.03, 1);
    add(4, new T.ConeGeometry(0.18, 0.82, 8).translate(side * 7.24, -1.2, 0));
  }
  pole(new V(0, 5.3, 0), new V(0, 7.48, 0), 0.085, 0);
  add(2, new T.SphereGeometry(0.22, 12, 8).translate(0, 7.5, 0));
  add(2, new T.TorusGeometry(0.59, 0.117, 8, 32).translate(0, 5.51, 0.46));
  add(1, new T.CylinderGeometry(0.52, 0.52, 0.08, 24).rotateX(Math.PI / 2).translate(0, 5.51, 0.44));
  add(3, new T.OctahedronGeometry(0.38).scale(0.66, 1, 0.4).translate(0, 5.5, 0.56));
  list.forEach((g, i) => {
    const o = new T.Mesh(mergeGeometries(g), materials[i]);
    ring.add(o);
  });
  const cloth = new T.PlaneGeometry(4.8, 1.04, 28, 4).translate(2.46, 6.8, 0);
  const p = cloth.attributes.position,
    orig = p.array.slice();
  const flag = new T.Mesh(
    cloth,
    new T.MeshStandardMaterial({ color: 0xd92615, side: T.DoubleSide, emissive: 0x400301 }),
  );
  flag.frustumCulled = false;
  ring.add(flag);
  return {
    ring,
    update(t, lit, night) {
      materials[3].color.setRGB(...(lit ? [4.6, 2.5, 0.33] : [0.29, 0.32, 0.25]));
      materials[0].emissive.set(night ? 0x5c2e0f : 0x210e02);
      for (let i = 0; i < p.count; i++) {
        const x = orig[i * 3],
          y = orig[i * 3 + 1],
          q = x / 4.86;
        p.setXYZ(
          i,
          x - 0.48 * q * q * (1 - Math.abs(y - 6.8) * 1.9),
          y + q * (0.42 * Math.sin(x * 1.9 - t * 4) + 0.29),
          Math.sin(x * 2 - t * 5 + y * 0.42) * q * 0.52,
        );
      }
      p.needsUpdate = true;
      cloth.computeVertexNormals();
    },
  };
}
export function taoMoc(scene, deep, low) {
  const key = new T.Group();
  scene.add(key);
  const body = new T.Mesh(
    new T.OctahedronGeometry(1),
    new T.MeshStandardMaterial({
      color: deep ? 0x52eeff : 0xffcc45,
      emissive: deep ? 0x08cddd : 0xff700e,
      roughness: 0.21,
      flatShading: true,
    }),
  );
  body.scale.set(0.72, 1.3, 0.72);
  key.add(body);
  const halos = [];
  const halo = taoQuang();
  const light = halo(key, new V(), deep ? 0x23fdff : 0xffac25, deep ? 9 : 11, 0.54);
  if (deep) halo(scene, new V(0, 11.57, 3), 0x06ffed, 14, 0.3);
  for (let i = 0; i < 2; i++) {
    const ring = new T.Mesh(
      new T.TorusGeometry(1.65 + i * 0.29, 0.042, 7, 68),
      new T.MeshBasicMaterial({ color: deep ? new T.Color(0.16, 3, 3.3) : new T.Color(3.6, 1.67, 0.28) }),
    );
    key.add(ring);
    halos.push(ring);
  }
  const nn = taoNgauNhien(56433);
  const sparks = new T.InstancedMesh(
    new T.IcosahedronGeometry(1),
    new T.MeshBasicMaterial({ color: deep ? 0x94ffff : 0xfff7be }),
    low ? 65 : 124,
  );
  const seeds = Array.from({ length: sparks.count }, () => [nn() * tau, nn(), nn()]);
  sparks.frustumCulled = false;
  scene.add(sparks);
  const gates = deep ? [] : Array.from({ length: 4 }, () => taoCong(low));
  gates.forEach((o) => scene.add(o.ring));
  let last = 0,
    start = -10;
  const point = new V(),
    M = new T.Matrix4();
  return (t, night, marker, found, challenge) => {
    key.visible = !found;
    key.position.copy(marker.position);
    light.material.opacity = 0.55 + 0.11 * Math.sin(t * 2.6);
    key.rotation.y = t * 1.1;
    halos[0].rotation.x = 1.32 + 0.22 * Math.cos(t);
    halos[1].rotation.y = t * 0.85;
    let aura = deep ? 2 : 4.92;
    if (!deep) {
      const { active, lit, hoops } = challenge;
      gates[0].ring.position.set(0, 30, -12);
      gates[0].ring.visible = !active;
      gates[1].ring.position.set(14.6, 20.8, 9);
      gates[1].ring.rotation.y = active ? 0 : -0.35;
      gates[1].ring.scale.setScalar(active ? 1 : 0.86);
      gates[1].ring.visible = true;
      gates[2].ring.visible = gates[3].ring.visible = false;
      if (active)
        hoops.forEach((o, i) => {
          const g = gates[i + 1].ring;
          g.position.copy(o.position);
          g.visible = o.visible;
        });
      gates.forEach(({ ring, update }, i) => {
        if (ring.visible) update(t, !active ? i === 0 : i === lit + 1, night);
      });
      if (lit > last) {
        start = t;
        point.set(
          ...[
            [0, 22, 18],
            [0, 31, -7],
            [0, 19, -33],
          ][lit - 1],
        );
      }
      last = lit;
    }
    const burst = !deep && t - start < 1.65;
    sparks.visible = burst || !found;
    if (!sparks.visible) return;
    sparks.position.copy(burst ? point : key.position);
    seeds.forEach(([a, b, c], i) => {
      const k = burst ? (t - start) / 1.65 : 0;
      const rad = aura * (0.94 + 0.16 * b) + k * (0.3 + c) * 3;
      const angle = a + t * 0.52 + k * 1.7;
      const s = (0.02 + c * 0.068) * (1 - k) * (0.77 + 0.21 * Math.sin(a * 7 + t * 4));
      M.makeScale(s, s, s).setPosition(
        Math.sin(angle) * rad,
        Math.cos(angle) * rad,
        (b - 0.5) * (1.15 + k * 4),
      );
      sparks.setMatrixAt(i, M);
    });
    sparks.instanceMatrix.needsUpdate = true;
  };
}
