import * as T from 'three';
import { taoNgauNhien } from '../../vinh-cao/js/chung.js';
const { sin, cos, PI } = Math,
  tau = 2 * PI;
const V = (x, y, z) => new T.Vector3(x, y, z);
const C = (hex) => new T.Color(hex);

export function taoRan(scene, low) {
  const nn = taoNgauNhien(7721),
    rr = nn.khoang;
  const time = { value: 0 },
    night = { value: 0 };
  const pos = [],
    col = [],
    extra = [],
    idx = [];
  const dinh = (p, c, h = 0, w = 0) => {
    pos.push(Math.sign(p.x) * Math.max(4.2, Math.abs(p.x)), p.y, p.z);
    col.push(c.r, c.g, c.b);
    extra.push(h, w);
  };
  const hat = new T.IcosahedronGeometry(1, 0).attributes.position;
  const phien = new T.IcosahedronGeometry(1, low ? 0 : 1).attributes.position;
  function hon(p, bx, by, bz, m, h = -1, w = 0) {
    const a = h < 0 ? phien : hat,
      t = rr(-PI, PI);
    for (let i = 0; i < a.count; i++) {
      const x = a.getX(i),
        z = a.getZ(i),
        y = a.getY(i);
      const e = h < 0 ? 1 + 0.136 * sin(5 * x + y) * cos(4 * z + x) * sin(y * 6 + 3) : 1;
      const q = V((x * cos(t) + z * sin(t)) * bx, y * by, (z * cos(t) - x * sin(t)) * bz);
      idx.push(pos.length / 3);
      dinh(q.multiplyScalar(e).add(p), m.clone().multiplyScalar(0.78 + y * 0.16 + z * 0.17), h, w);
    }
  }
  function thanh(day, n = 4) {
    let k = pos.length / 3;
    for (let j = 0; j < day.length; j++) {
      const [p, r, m, h, w] = day[j];
      const d = day[Math.min(j + 1, day.length - 1)][0]
        .clone()
        .sub(day[Math.max(j - 1, 0)][0])
        .normalize();
      const a = V(-d.y, d.x, 0).normalize(),
        b = a.clone().cross(d);
      for (let i = 0; i < n; i++) {
        const q = p
          .clone()
          .addScaledVector(a, r * cos((tau * i) / n))
          .addScaledVector(b, r * sin((tau * i) / n));
        dinh(q, m, h, w);
        if (j) {
          const l = k + i,
            o = k + ((i + 1) % n);
          idx.push(l - n, l, o, l - n, o, o - n);
        }
      }
      k += n;
    }
  }
  const tim = [0x4a257b, 0xbb63fc, 0xffc8fa],
    dao = [0x8e2b64, 0xff5c9d, 0xffc3a4],
    cam = [0x8e3426, 0xff7340, 0xffdf8e],
    lam = [0x07527b, 0x13c7c6, 0x96ffff];
  function quat(x, y, z, s, m, phat) {
    const [goc, ngon, sang] = m.map(C);
    const song = rr(-0.34, 0.34),
      u = V(cos(song), 0, sin(song));
    function canh(p, a, h, r, n) {
      const q = p.clone().addScaledVector(u, h * sin(a));
      q.y += h * cos(a);
      q.z += rr(-0.13, 0.13) * h;
      const v = 1 - n / 4;
      thanh([
        [p, r, goc.clone().lerp(ngon, v), 0.44 + v * 0.73],
        [q, r * 0.69, goc.clone().lerp(ngon, v + 0.23), 0.62 + v * 0.95],
      ]);
      if (n === 0) {
        const co = r * 1.17;
        hon(q, co, co * 1.34, co, sang, 2.1);
        return;
      }
      for (const k of [-1, 1]) canh(q, a * 0.86 + rr(0.23, 0.66) * k, h * rr(0.61, 0.86), r * 0.67, n - 1);
    }
    for (let i = -2; i <= 2; i++) {
      canh(
        V(x, y, z),
        i * 0.53 + rr(-0.08, 0.08),
        s * rr(0.87, 1.21),
        s * 0.12,
        phat && !low ? 4 : low ? 2 : 3,
      );
    }
  }
  function haiQuy(x, y, z, s, m) {
    const [goc, giua, sang] = m.map(C);
    const n = low ? 12 : 18;
    for (let i = 0; i < n; i++) {
      const a = i * 2.4,
        b = rr(0.28, 0.84),
        h = rr(0.95, 1.4) - 0.5 * b;
      const duong = [];
      for (let k = 0; k <= 5; k++) {
        const u = k / 5,
          r = b * (0.42 + 0.64 * u ** 1.4) + sin(u * 5) * 0.06;
        duong.push([
          V(x + s * r * cos(a), y + s * u * h, z + s * r * sin(a)),
          s * (0.111 - 0.067 * u),
          goc.clone().lerp(giua, u),
          0.52 + u,
          s * u * u,
        ]);
      }
      thanh(duong, 4);
      hon(duong[5][0], 0.083 * s, 0.119 * s, 0.083 * s, sang, 3, s);
    }
  }
  const da = [0x244972, 0x3d5881, 0x143e69, 0x275a7c, 0x264479, 0x353065];
  function nen(x, y, z, w, h, r) {
    hon(V(x, y - h, z), w, h + 0.45, r, C(da[0]));
    for (let i = 0; i < 13; i++) {
      const a = i * 2.4,
        t = rr(0.42, 0.82);
      const dx = w * t * cos(a),
        dz = r * t * sin(a);
      const bx = w * rr(0.22, 0.51),
        bz = r * rr(0.23, 0.53);
      hon(V(x + dx, y - h * 0.92 - rr(0.22, 1.21), z + dz), bx, h * 0.9, bz, C(da[i % 6]));
    }
  }
  for (const k of [-1, 1]) nen(12 * k, -4.65, 3, 4.12, 11.78, 3.94);
  nen(-14.6, 1.9, 21.4, 5.2, 5.4, 4.21);
  nen(-10.32, 0.46, 20.2, 3.13, 5.11, 3.35);
  nen(-7.4, -3.68, 21.6, 2.42, 6.86, 3.6);
  nen(7.46, -4.84, 20.4, 2.31, 7.41, 3.82);
  nen(11.46, 0.83, 19.8, 3.65, 6.13, 3.24);
  for (const [x, y, z, s, m, f] of [
    [-15.55, 1.84, 21.28, 1.47, tim, true],
    [-13.27, 1.64, 20.9, 1.03, dao, true],
    [-11.32, 0.67, 19.5, 1.08, cam, true],
    [-9.4, 0.35, 20.8, 0.72, tim],
    [-7.3, -3.68, 21.8, 1.07, tim, true],
    [-6.06, -4.07, 22.45, 0.59, cam],
    [7.44, -4.84, 20.8, 1.19, dao, true],
    [6.52, -5.04, 21.66, 0.71, tim],
    [10.56, 0.2, 20.45, 0.77, cam],
    [12.29, 0.64, 20.16, 0.86, tim],
    [-12.58, -3.91, 6.8, 1.11, lam],
    [12.44, -3.84, 6.56, 1.23, tim],
  ])
    quat(x, y, z, s, m, f);
  for (const [x, y, z, s, m] of [
    [-14.6, 1.81, 23.12, 1.09, cam],
    [-13.41, 1.51, 22.83, 0.8, lam],
    [-12.24, 1.38, 22.6, 1.13, tim],
    [-11.07, 0.84, 21.74, 1.23, dao],
    [-9.9, 0.54, 21.78, 0.74, lam],
    [-8.74, 0.24, 21.33, 0.69, cam],
    [-6.61, -3.67, 22.13, 0.78, lam],
    [6.72, -4.86, 21.19, 0.96, cam],
    [9.96, 0.72, 21.1, 0.81, lam],
    [10.75, 0.94, 21.54, 0.76, dao],
  ]) {
    hon(V(x, y - 0.5, z), s * 0.78, 0.68, s * 0.79, C(da[2]));
    haiQuy(x, y, z, s, m);
  }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new T.Float32BufferAttribute(col, 3));
  g.setAttribute('nhip', new T.Float32BufferAttribute(extra, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  const m = new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide });
  m.onBeforeCompile = (sh) => {
    sh.uniforms.ranT = time;
    sh.uniforms.ranDem = night;
    const khai = 'uniform float ranT, ranDem; varying float sang; varying vec3 diem, huong;\n';
    sh.vertexShader =
      khai +
      'attribute vec2 nhip;\n' +
      sh.vertexShader.replace(
        '#include <begin_vertex>',
        `
    #include <begin_vertex>
    sang=nhip.x;diem=position;huong=normal;
    transformed.x+=nhip.y*.19*sin(1.8*ranT+position.x*1.2+.56*position.z+.72*position.y);
    transformed.z+=nhip.y*.12*cos(1.37*ranT+position.y+position.z);
   `,
      );
    sh.fragmentShader =
      khai +
      sh.fragmentShader.replace(
        '#include <color_fragment>',
        `
    #include <color_fragment>
    vec3 n=normalize(huong);
    float k=abs(dot(normalize(vec3(.34,.78,.43)),n));
    float a=sin(diem.x*3.+ranT+sin(diem.y*2.3+diem.z*1.18));
    float c=cos(diem.z*1.53+ranT*.31+sin(3.5*diem.x+diem.y*1.49));
    float h=pow(max(0.,1.-abs(.68*a+.32*c)),8.);
    if(sang<0.){
       float b=sin(diem.x*33.+diem.z*17.+sin(3.*diem.y+diem.z)*5.+diem.y*42.);
       diffuseColor.rgb*=vec3(.71,.8,.9)*(.48+.95*k+.097*b+.26*a+.58*h)*(1.-ranDem*.45);
    }else{
       diffuseColor.rgb*=(.48+.72*k+.07*a)*sang*(1.+ranDem*.24);
    }
   `,
      );
  };
  scene.add(new T.Mesh(g, m));

  // Vây lưng và vây hậu môn kéo dài theo thân của cá thần tiên.
  const ca = [];
  function caNho(x, y, z, s) {
    const nhom = new T.Group();
    const g = new T.SphereGeometry(0.5, 16, 10).scale(1, 0.98, 0.34);
    const chan = g.attributes.position;
    const mau = [];
    for (let i = 0; i < chan.count; i++) {
      const a = chan.getX(i),
        b = chan.getY(i);
      const cam = C(0xffa52f),
        trang = C(0xfff7c0),
        den = C(0x101632);
      const w = a - b * 0.18;
      const co = w > 0.24 || w < -0.22 ? cam : trang;
      const v = Math.abs(w - 0.22) < 0.108 || Math.abs(w + 0.11) < 0.11 ? den : co;
      mau.push(v.r, v.g, v.b);
    }
    const v = [];
    const m = [];
    for (let i = 0; i < g.index.count; i++) {
      const j = g.index.getX(i);
      v.push(chan.getX(j), chan.getY(j), chan.getZ(j));
      m.push(...mau.slice(j * 3, j * 3 + 3));
    }
    g.dispose();
    for (const [x1, y1, x2, y2, x3, y3, hex] of [
      [-0.38, 0, -0.91, 0.39, -0.91, -0.39, 0xffad31],
      [-0.39, 0.12, 0.17, 0.38, -0.88, 0.85, 0xffeb96],
      [-0.39, -0.11, 0.13, -0.39, -0.68, -0.69, 0xffbd39],
      [0, 0.45, -0.53, 0.56, -0.88, 0.85, 0x191630],
    ]) {
      v.push(x1, y1, 0.01, x2, y2, 0.01, x3, y3, 0.01);
      const c = C(hex);
      for (let k = 0; k < 3; k++) m.push(c.r, c.g, c.b);
    }
    const bo = new T.BufferGeometry();
    bo.setAttribute('position', new T.Float32BufferAttribute(v, 3));
    bo.setAttribute('color', new T.Float32BufferAttribute(m, 3));
    nhom.add(new T.Mesh(bo, new T.MeshBasicMaterial({ side: T.DoubleSide, vertexColors: true })));
    for (const k of [-1, 1]) {
      const mat = new T.Mesh(new T.SphereGeometry(0.054, 6, 5), new T.MeshBasicMaterial({ color: 0x101937 }));
      mat.position.set(0.36, 0.054, 0.11 * k);
      nhom.add(mat);
    }
    nhom.scale.setScalar(s);
    scene.add(nhom);
    ca.push([nhom, x, y, z]);
  }
  caNho(-10.83, 4.1, 21.7, 0.8);
  caNho(-9.16, 3.5, 20.75, 0.6);
  caNho(-8.62, 4.67, 17.54, 0.51);
  caNho(-6.72, -0.5, 19.3, 0.61);
  if (!low) caNho(6.58, -1, 19.4, 0.67);
  const so = low ? 38 : 79,
    bot = [];
  for (let i = 0; i < so; i++) {
    const [x, y, z] = [
      [-12.6, 2.2, 22.3],
      [-9.4, 1.5, 21.4],
      [-6.33, -3.42, 21.6],
      [8.92, -1.82, 18.8],
    ][i % 4];
    bot.push(x + rr(-0.68, 0.68), y, z + rr(-0.66, 0.66));
  }
  const p = new T.BufferGeometry();
  p.setAttribute('position', new T.Float32BufferAttribute(bot, 3));
  scene.add(
    new T.Points(
      p,
      new T.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: { t: time },
        vertexShader: `uniform float t; varying float a;
   void main(){
     vec3 v=position;
     float seed=fract(sin(position.x*17.3)*3411.);
     float u=fract(seed*83.+t*(.12+.05*seed));
     v.y+=6.6*u;v.x+=.21*cos(t+11.*seed+6.*u);
     a=.8*(1.-smoothstep(.36,1.,u))*smoothstep(.0,.12,u);
     vec4 p=modelViewMatrix*vec4(v,1.);
     gl_Position=projectionMatrix*p;
     gl_PointSize=clamp((35.+seed*164.)/max(-p.z,.01),1.,30.);
   }`,
        fragmentShader: `varying float a;
   void main(){
    vec2 q=gl_PointCoord-.5;float r=length(q);
    float h=1.-smoothstep(.03,.14,length(q+vec2(.18,.21)));
    float f=(1.-smoothstep(.38,.5,r))*(.09+.68*smoothstep(.25,.45,r)+h);
    gl_FragColor=vec4(.57+h,.92,1.,f*a);
   }`,
      }),
    ),
  );
  return (t, dem) => {
    time.value = t;
    night.value = +dem;
    ca.forEach(([o, x, y, z], i) => {
      const a = 0.67 * t + i * 0.64;
      o.position.set(x + 0.86 * sin(a), y + 0.36 * cos(a * 1.3), z + 0.66 * cos(a));
      o.rotation.set(
        0.12 * sin(a * 3),
        Math.atan2(0.66 * sin(a), 0.86 * cos(a)) + 0.11 * sin(8 * t + i),
        0.18 * sin(a),
        'YZX',
      );
    });
  };
}
