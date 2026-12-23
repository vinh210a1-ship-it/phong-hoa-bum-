import * as T from 'three';
import { taoNgauNhien } from '../../vinh-cao/js/chung.js';

// Đàn nhạn nghiêng mình khi lượn, vỗ hai cánh theo từng nhịp riêng.
export function taoNhan(scene, low) {
  const nn = taoNgauNhien(7323),
    N = low ? 14 : 27,
    geo = new T.BufferGeometry(),
    v = new T.Float32BufferAttribute(new Float32Array(N * 3 * 18), 3);
  geo.setAttribute('position', v);
  const bird = new T.Mesh(geo, new T.MeshBasicMaterial({ color: 0x4e3943, side: T.DoubleSide }));
  bird.frustumCulled = false;
  scene.add(bird);
  const birds = Array.from({ length: N }, (_, i) => [
    i % 3,
    nn() * 7,
    nn() * 4 - 2,
    nn() * 4,
    nn() * 0.48 + 0.49,
  ]);
  const q = new T.Vector3(),
    m = new T.Matrix4(),
    bank = new T.Matrix4();
  return (t, night) => {
    let idx = 0;
    const vert = (x, y, z) => {
      q.set(x, y, z).applyMatrix4(m);
      v.setXYZ(idx++, q.x, q.y, q.z);
    };
    birds.forEach(([j, o, y, d, s], i) => {
      const a = 0.13 * t + o * 0.056 + 2.1 * j - 0.18;
      const h = 2.1 * t + i;
      const x = Math.sin(a) * (34 + o),
        z = -27 + Math.cos(a) * 24 - d;
      m.makeRotationY(a).multiply(bank.makeRotationZ(0.19 * Math.sin(a)));
      m.scale(q.setScalar(s));
      m.setPosition(x, 19 + 7 * j + y + Math.cos(h * 0.41) * 1.5, z);
      const flap = 0.48 * Math.sin(h * 2.8) * Math.max(0.17, 0.54 + 0.64 * Math.sin(h * 0.31));
      for (const k of [-1, 1]) {
        vert(-0.45, 0, 0);
        vert(0.34, 0, 0);
        vert(0.19, 0.14 + flap * 0.6, k * 0.59);
        vert(-0.16, 0, 0);
        vert(0.19, 0.14 + flap * 0.6, k * 0.59);
        vert(-0.31, 0.05 + flap, k * 1.2);
        vert(-0.29, 0, 0);
        vert(-0.7, 0.05, k * 0.21);
        vert(-0.04, 0, 0);
      }
    });
    v.needsUpdate = true;
    bird.visible = !night;
  };
}
export function taoQuang() {
  const w = 96,
    data = new Uint8Array(w * w * 4);
  for (let i = 0; i < w * w; i++) {
    const d = (Math.hypot((i % w) - w / 2, Math.floor(i / w) - w / 2) * 2) / w;
    const a = Math.max(0, 1 - d);
    data.set([255, 255, 255, 255 * a * a * (0.5 + 0.5 * a)], 4 * i);
  }
  const tex = new T.DataTexture(data, w, w);
  tex.magFilter = T.LinearFilter;
  tex.needsUpdate = true;
  return (group, pos, col, size, opacity) => {
    const mat = new T.SpriteMaterial({
      map: tex,
      color: col,
      transparent: true,
      opacity,
      blending: T.AdditiveBlending,
      depthWrite: false,
      fog: false,
    });
    const o = new T.Sprite(mat);
    o.renderOrder = 6;
    o.position.copy(pos);
    o.scale.setScalar(size);
    group.add(o);
    return o;
  };
}
