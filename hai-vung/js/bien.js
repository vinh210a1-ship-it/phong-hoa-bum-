import * as T from 'three';
import { taoNgauNhien, fbm3 } from '../../vinh-cao/js/chung.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
const TAU = Math.PI * 2;
export function taoBien(scene, low) {
  const nn = taoNgauNhien(888),
    rr = nn.khoang;
  const u = { t: { value: 0 }, night: { value: 0 }, day: { value: 0 } };
  const sky = new T.Mesh(
    new T.SphereGeometry(490, 42, 32),
    new T.ShaderMaterial({
      side: T.BackSide,
      depthWrite: false,
      uniforms: u,
      vertexShader: `varying vec3 D;
 void main(){D=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `varying vec3 D;uniform float t,night,day;
 float h(vec2 v){vec3 a=fract(v.xyx*vec3(.104,.118,.097));a+=dot(a,a.yxz+33.33);return fract((a.x+a.z)*a.y);}
 float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
 void main(){
 vec3 d=normalize(D);float v=max(0.,d.y);
 float key=pow(max(dot(normalize(vec3(-.30,.73,-1.)),d),0.),6.);
 vec3 deep=mix(vec3(.001,.003,.023),vec3(.003,.089,.27),smoothstep(-.16,.72,d.y));
 vec2 q=d.xz/(.04+v)*vec2(16.,24.);
 vec2 a=q+vec2(t*.31,-t*.4);
 vec2 b=q*1.8-vec2(t*.42,t*.28);
 float hi=n(a+n(b)*.93)*.76+n(b)*.36+n(3.*a)*.19;
 float spec=smoothstep(.68,1.02,hi)+.8*smoothstep(.91,1.,hi);
 float top=smoothstep(.24,.83,d.y);float bright=key*1.19+.06;
 vec3 col=deep+bright*vec3(.003,.175,.195)+top*vec3(.01,.22,.28);
 col+=vec3(.6,1.7,1.46)*spec*bright*top;
 col*=mix(vec3(1.),vec3(.34,.20,.45),night)*(1.+.52*day);
 gl_FragColor=vec4(col,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`,
    }),
  );
  sky.renderOrder = 1000; // Vẽ trời sau vật thể đục để bỏ qua phần bị che.
  scene.add(sky);
  // Từng dải nắng nghiêng qua các tầng nước.
  const rays = new T.Group();
  for (let i = 0; i < (low ? 7 : 14); i++) {
    const m = new T.ShaderMaterial({
      transparent: true,
      blending: T.AdditiveBlending,
      depthWrite: false,
      side: T.DoubleSide,
      uniforms: { ...u, seed: { value: i * 29.3 } },
      vertexShader: `varying vec2 v;varying float d;
    void main(){v=uv;vec4 p=modelViewMatrix*vec4(position,1.);d=-p.z;gl_Position=projectionMatrix*p;}`,
      fragmentShader: `varying vec2 v;varying float d;uniform float t,night,day,seed;
    void main(){float x=v.x+.014*sin(v.y*3.+seed+t*.25);
    float a=pow(max(sin(clamp(x,0.,1.)*3.14159),.0),3.);
    float ca=.58+.18*sin(x*43.+seed+.54*t)+.075*sin(x*81.+seed+t*.87)+.09*sin(x*149.+t*.3);
    float f=a*ca*pow(v.y,1.32)*smoothstep(1.,12.,d)*(1.-smoothstep(78.,138.,d))*(1.-smoothstep(.9,1.,v.y));
    gl_FragColor=vec4(.32,.87,1.,f*(.32-.22*night+.075*day));}`,
    });
    const z = i < 5 ? [-18, 1, 16, -38, -51][i] : rr(-87, 66),
      x = i < 5 ? [-12, -8, -3, 12, -34][i] : rr(-60, 60);
    const ray = new T.Mesh(new T.PlaneGeometry(rr(7, 26), 87), m);
    ray.position.set(x, 18, z);
    ray.rotation.z = rr(0.19, 0.46);
    ray.rotation.y = rr(-0.56, 0.56);
    ray.renderOrder = 4;
    rays.add(ray);
  }
  scene.add(rays);
  // Rãnh sâu đi dưới chuông.
  const g = new T.PlaneGeometry(450, 450, 180, 180).rotateX(-Math.PI / 2),
    p = g.attributes.position,
    cs = [],
    c = new T.Color();
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      z = p.getZ(i);
    const h =
      -13 +
      fbm3(x * 0.032, z * 0.032, 4, 4) * 11 +
      Math.min(9, Math.abs(x) * 0.25) -
      Math.max(0, 9 - Math.abs(x + Math.sin(z * 0.15) * 3)) * 1.8;
    p.setY(i, h);
    c.set(h < -14 ? 0x12334a : 0x387789);
    cs.push(c.r, c.g, c.b);
  }
  g.setAttribute('color', new T.Float32BufferAttribute(cs, 3));
  g.computeVertexNormals();
  const lit = new T.MeshLambertMaterial({ vertexColors: true, flatShading: true });
  scene.add(new T.Mesh(g, lit));
  const rocks = [];
  for (let i = 0; i < 225; i++) {
    const x = rr(-107, 107),
      z = rr(-96, 100);
    if (Math.abs(x) < 19 && z > -36 && z < 54) continue;
    const y = rr(-10, 1),
      h = rr(6, 28) * Math.min(1, Math.hypot(x, z - 25) / 52);
    const side = Math.abs(x) / Math.max(10, 40 - z);
    const peak = side > 0.41 ? Math.sin(x * 0.12) * 9 + 12 : -8;
    rocks.push([x, y - h * 0.96 + peak * nn(), z, rr(2, 6.7), h, rr(3, 8)]);
  }
  const stone = new T.DodecahedronGeometry(1, low ? 1 : 2),
    a = stone.attributes.position;
  for (let k = 0; k < a.count; k++) {
    const x = a.getX(k),
      y = a.getY(k),
      z = a.getZ(k);
    const f = (1 - 0.31 * y) * (1 + 0.28 * fbm3(x * 3, y * 3, z * 3, 3));
    a.setXYZ(k, x * f, y + 0.065 * fbm3(x * 3, y * 3, z * 3), z * f);
  }
  stone.computeVertexNormals();
  const mesh = new T.InstancedMesh(
    stone,
    new T.MeshStandardMaterial({ flatShading: true, roughness: 0.87 }),
    rocks.length,
  );
  const obj = new T.Object3D();
  rocks.forEach(([x, y, z, w, h, r], i) => {
    obj.position.set(x, y, z);
    obj.rotation.set(0.05, rr(0, TAU), rr(-0.2, 0.2));
    obj.scale.set(w, h, r);
    obj.updateMatrix();
    mesh.setMatrixAt(i, obj.matrix);
    mesh.setColorAt(i, c.setHSL(rr(0.52, 0.63), 0.42, rr(0.037, 0.13)));
  });
  scene.add(mesh);
  // Bụi rong đung đưa theo dòng chảy.
  const fronds = [];
  for (const [x, y, z] of [
    [-13, -2, 24],
    [-14, -4, 16],
    [10, -2, 22],
    [15, -3, -9],
    [-10, -4, -4],
    [-8, -3, 26],
    [8, -4, 25],
  ]) {
    for (let i = 0; i < 26; i++) {
      const stem = new T.PlaneGeometry(rr(0.21, 0.68), 1, 1, 11);
      const P = stem.attributes.position,
        b = rr(-2.3, 2.3),
        a = rr(0, TAU),
        alt = rr(2, 6.7);
      for (let k = 0; k < P.count; k++) {
        const q = P.getY(k) + 0.5;
        P.setXYZ(
          k,
          P.getX(k) * Math.sin(q * Math.PI) ** 0.6 + 0.24 * Math.sin(q * 7 + a) + q * b,
          q * alt,
          0.19 * Math.sin(q * 9 + a),
        );
      }
      stem.rotateY(a);
      stem.translate(x + rr(-2, 2), y, z + rr(-2.5, 2.5));
      fronds.push(stem);
    }
  }
  const kelp = new T.MeshBasicMaterial({ color: 0x096474, side: T.DoubleSide });
  kelp.onBeforeCompile = (s) => {
    s.uniforms.kt = u.t;
    s.vertexShader =
      'uniform float kt;\n' +
      s.vertexShader.replace(
        '#include <begin_vertex>',
        '#include <begin_vertex>\n transformed.x+=.32*sin(kt+position.z+position.y*.5);',
      );
  };
  scene.add(new T.Mesh(mergeGeometries(fronds), kelp));
  const qty = low ? 1250 : 3300,
    pts = new Float32Array(qty * 3);
  for (let i = 0; i < qty; i++) pts.set([rr(-52, 52), rr(-10, 45), rr(-58, 64)], 3 * i);
  const dust = new T.BufferGeometry();
  dust.setAttribute('position', new T.BufferAttribute(pts, 3));
  scene.add(
    new T.Points(
      dust,
      new T.ShaderMaterial({
        uniforms: u,
        transparent: true,
        blending: T.AdditiveBlending,
        depthWrite: false,
        vertexShader: `varying float a;uniform float t;
 void main(){vec3 p=position;p.y=mod(p.y+10.+t*.35,55.)-10.;p.x+=.5*sin(p.z+t*.66+p.y*.36);
 vec4 m=modelViewMatrix*vec4(p,1.);gl_PointSize=clamp(61./max(.2,-m.z),1.,7.);gl_Position=projectionMatrix*m;
 a=(.33+.23*sin(position.y*84.+t*1.4))*smoothstep(1.,7.,-m.z)*(1.-smoothstep(24.,69.,-m.z));}`,
        fragmentShader: `varying float a;void main(){gl_FragColor=vec4(.4,.89,1.,a*(1.-smoothstep(.1,.5,length(gl_PointCoord-.5))));}`,
      }),
    ),
  );
  return (t, mode, camera) => {
    sky.position.copy(camera.position);
    u.t.value = t;
    u.night.value = +(mode === 'dem');
    u.day.value = +(mode === 'chieu');
  };
}
