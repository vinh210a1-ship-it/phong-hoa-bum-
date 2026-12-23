import * as T from 'three';
import { taoNgauNhien } from '../../vinh-cao/js/chung.js';

const TAU = Math.PI * 2;
// Các lớp mây riêng biệt. Mỗi cụm có phần đỉnh sáng, đáy lạnh và các thùy ở rìa.
function cumMay(seed) {
  const nn = taoNgauNhien(seed),
    W = 448,
    H = 240;
  const depth = new Float32Array(W * H),
    shade = new Float32Array(W * H);
  // Dựng từng thùy mây thành một mặt độ sâu liên tục, rồi lấy pháp tuyến để chiếu nắng.
  function puff(x, y, z, r, count) {
    const x1 = Math.max(0, Math.floor(x - r)),
      x2 = Math.min(W, Math.ceil(x + r));
    const y1 = Math.max(0, Math.floor(y - r)),
      y2 = Math.min(H, Math.ceil(y + r));
    for (let j = y1; j < y2; j++)
      for (let i = x1; i < x2; i++) {
        const d = r * r - (i - x) ** 2 - (j - y) ** 2;
        if (d <= 0) continue;
        const h = z + Math.sqrt(d),
          n = j * W + i;
        if (h > depth[n]) {
          depth[n] = h;
          shade[n] = Math.min(1, Math.sqrt(d) / Math.max(1, 0.5 * r));
        }
      }
    if (count <= 0) return;
    for (let k = 0; k < 10; k++) {
      const a = TAU * nn(),
        q = nn(),
        f = r * Math.sqrt(1 - q * q);
      puff(
        x + Math.cos(a) * f * 0.87,
        y + Math.sin(a) * f * 0.86,
        z + r * q * 0.73,
        r * (0.19 + 0.23 * nn()),
        count - 1,
      );
    }
  }
  for (let i = 0; i < 11; i++) {
    const w = 1 - Math.abs(i - 5) / 5;
    puff(41 + i * 36, 163 - w * (48 + 33 * nn()), 4 + nn() * 8, 20 + w * (29 + 14 * nn()), 3);
    puff(49 + i * 35, 173 + nn() * 6, 6 + 13 * nn(), 22 + 21 * w, 2);
  }
  const data = new Uint8Array(W * H * 4);
  for (let j = 2; j < H - 2; j++)
    for (let i = 2; i < W - 2; i++) {
      const k = j * W + i;
      if (!depth[k]) continue;
      const x = (depth[k + 2] - depth[k - 2]) * 0.25,
        y = (depth[k + W * 2] - depth[k - W * 2]) * 0.25;
      const d = (0.29 - 0.56 * x + 0.78 * y) / Math.hypot(1, x, y);
      const e = Math.min(1, Math.max(0, 0.82 - (j / H) * 0.92 + 0.36 * d + 0.16 * nn()));
      const s = e * e * (3 - 2 * e);
      data.set(
        [
          118 + 137 * s,
          146 + 100 * s,
          191 + 38 * s,
          255 * Math.min(1, shade[k] * 2.8, (H - j) / 26, i / 13, (W - i) / 13, j / 13),
        ],
        4 * ((H - j - 1) * W + i),
      );
    }
  const tex = new T.DataTexture(data, W, H);
  tex.colorSpace = T.SRGBColorSpace;
  tex.magFilter = T.LinearFilter;
  tex.minFilter = T.LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  tex.needsUpdate = true;
  return tex;
}
export function taoKhongTrung(scene, low) {
  const nn = taoNgauNhien(803),
    rand = nn.khoang;
  const u = { t: { value: 0 }, dem: { value: 0 }, ngay: { value: 0 } };
  const dome = new T.Mesh(
    new T.SphereGeometry(700, 48, 28),
    new T.ShaderMaterial({
      side: T.BackSide,
      depthWrite: false,
      uniforms: u,
      vertexShader: `varying vec3 v;
 void main(){v=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `varying vec3 v;uniform float t,dem,ngay;
 float hash(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
 float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
 void main(){
 vec3 d=normalize(v);float h=smoothstep(-.31,.55,d.y);
 vec3 top=mix(vec3(.009,.142,.55),vec3(.018,.32,.82),ngay);
 vec3 c=mix(mix(vec3(.52,.68,.95),vec3(.71,1.05,1.27),ngay),top,pow(h,.54));
 c=mix(c,mix(vec3(.11,.057,.18),vec3(.002,.006,.057),h),dem);
 vec2 p=d.xz/(max(.01,d.y)+.07)*vec2(1.2,3.6)+t*.017;
 float n=noise(p)*.55+noise(p*2.5)*.27+noise(p*6.)*.15+noise(p*16.)*.08;
 c+=smoothstep(.53,.88,n)*smoothstep(.02,.36,d.y)*vec3(.17,.14,.14)*(1.-dem*.88);
 float sun=max(0.,dot(d,normalize(vec3(.65,.45,-1.))));
 c+=mix(vec3(1.,.72,.33),vec3(.5,.65,1.),dem)*((1.-dem*.78)*(pow(sun,64.)*.30+pow(sun,630.)*1.12)+smoothstep(.99878,.99898,sun)*5.);
 if(dem>.5){vec2 q=d.xz/max(.01,d.y+.19)*106.;
 float s=hash(floor(q));c+=max(0.,1.-length(fract(q)-.5)*6.)*step(.976,s)*(2.+sin(200.*s+t))*smoothstep(0.,.23,d.y);}
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`,
    }),
  );
  dome.renderOrder = 1000; // Vẽ trời sau vật thể đục để bỏ qua phần bị che.
  scene.add(dome);
  const maps = Array.from({ length: low ? 2 : 4 }, (_, i) => cumMay(102 + i * 17));
  const clouds = [];
  function cloud(x, y, z, r, h, a, drift) {
    const map = maps[clouds.length % maps.length];
    const mat = new T.SpriteMaterial({ map, transparent: true, opacity: a, depthWrite: false, fog: false });
    const obj = new T.Sprite(mat);
    obj.position.set(x, y, z);
    obj.scale.set(r, r * h, 1);
    scene.add(obj);
    clouds.push({ obj, x, y, z, drift, p: rand(0, TAU), a });
  }
  for (let i = 0; i < 56; i++) {
    const a = i * 2.4,
      r = rand(146, 326);
    cloud(
      Math.cos(a) * r,
      rand(-54, 4) + (i % 7 === 0 ? 64 : 0),
      Math.sin(a) * r,
      rand(99, 174),
      rand(0.27, 0.55),
      rand(0.65, 0.98),
      rand(8, 22),
    );
  }
  for (let i = 0; i < (low ? 46 : 84); i++) {
    const x = rand(-130, 130),
      z = rand(-135, 108);
    if (Math.abs(x) < 11 && z < 15) continue;
    cloud(x, rand(-26, 2), z, rand(25, 69), rand(0.36, 0.55), 0.91, rand(3, 16));
  }
  for (const [x, y, z, w] of [
    [-28, 7, -6, 42],
    [25, 13, -23, 34],
    [64, 26, -57, 46],
    [62, 42, -56, 28],
    [-54, 30, -61, 42],
    [6, 10, -30, 27],
    [6, 2, 18, 29],
    [-15, 3, 31, 22],
    [24, 6, 21, 26],
    [-44, 6, -72, 42],
    [-73, 54, -92, 41],
  ])
    cloud(x, y, z, w, 0.47, 0.94, 4);
  // Các đỉnh núi nhô lên giữa những tầng mây.
  const g = new T.PlaneGeometry(680, 680, 145, 145).rotateX(-Math.PI / 2),
    p = g.attributes.position;
  const colors = [];
  const color = new T.Color();
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      z = p.getZ(i),
      r = Math.hypot(x, z),
      s = Math.sin(x * 0.045) + Math.cos(0.06 * z) + 0.3 * Math.sin(x * 0.16 + z * 0.21) + 0.17 * nn();
    const h = -42 + s * Math.min(25, r * 0.13);
    p.setY(i, h);
    color.set(h > 3 ? 0xb5c5ca : h > -34 ? 0x326f68 : 0x2189a3);
    colors.push(color.r, color.g, color.b);
  }
  g.setAttribute('color', new T.Float32BufferAttribute(colors, 3));
  g.computeVertexNormals();
  scene.add(new T.Mesh(g, new T.MeshLambertMaterial({ vertexColors: true, flatShading: true })));
  const colorSky = new T.Color();
  return (t, mode, camera) => {
    const night = mode === 'dem';
    u.t.value = t;
    u.dem.value = +night;
    u.ngay.value = +(mode === 'chieu');
    dome.position.copy(camera.position);
    colorSky
      .set(night ? 0x6a6ba6 : mode === 'chieu' ? 0xe8f6ff : 0xffead0)
      .multiplyScalar(night ? 0.49 : 1.29);
    for (const { obj, x, y, p, drift, a } of clouds) {
      obj.position.x = x + drift * Math.sin(t * 0.043 + p);
      obj.position.y = y + Math.sin(t * 0.13 + p) * 0.8;
      const d = camera.position.distanceTo(obj.position);
      obj.material.opacity = a * T.MathUtils.smoothstep(d, 3, 15);
      obj.material.color.copy(colorSky).multiplyScalar(1 - 0.42 * T.MathUtils.smoothstep(d, 150, 420));
    }
  };
}
