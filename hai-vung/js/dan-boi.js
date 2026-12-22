import * as T from 'three';

const { sin, cos, PI, pow } = Math;
const tau = 2 * PI;

// Các bề mặt rời dùng chung một bộ đỉnh. st chứa tọa độ trên bề mặt và mã bộ phận.
function luoi() {
  const p = [],
    st = [],
    ix = [];
  function mat(n, m, k, f) {
    const start = p.length / 3;
    for (let i = 0; i <= n; i++)
      for (let j = 0; j <= m; j++) {
        const u = i / n,
          v = j / m;
        p.push(...f(u, v));
        st.push(u, v, k);
        if (!i || !j) continue;
        const a = start + i * (m + 1) + j;
        ix.push(a - m - 2, a, a - 1, a - m - 2, a - m - 1, a);
      }
  }
  function xong() {
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(p, 3));
    g.setAttribute('boPhan', new T.Float32BufferAttribute(st, 3));
    g.setIndex(ix);
    g.computeVertexNormals();
    g.computeBoundingSphere();
    return g;
  }
  return { mat, xong };
}

const dau = `
 uniform float uT, uDem, uHoiAm, uMo;
 uniform vec3 uSuong;
 varying vec3 vP, vN, vMat;
 varying vec3 vW;
`;
const cuoi = `
 vec3 ngamNuoc(vec3 mau,float d){
   return mix(mau,uSuong,1.-exp(-d*d));
 }
`;
const ra = `
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
`;

// Các tiết diện dọc từ cuống đuôi đến mõm. Trục X là hướng tiến.
const dang = [
  [-13.2, 0.24, 0.29, 0.11],
  [-12.2, 0.16, 0.53, 0.37],
  [-10.4, 0.18, 0.82, 0.52],
  [-8.2, 0.26, 1.21, 0.82],
  [-6.4, 0.41, 1.64, 1.15],
  [-4.4, 0.27, 2.07, 1.61],
  [-1, 0.07, 2.53, 2.07],
  [2, 0, 2.74, 2.35],
  [4.5, 0.11, 2.67, 2.46],
  [6.8, 0.14, 2.36, 2.44],
  [8, 0.16, 2.07, 2.24],
  [10, 0.2, 1.64, 1.93],
  [12, 0.36, 1.14, 1.53],
  [13.3, 0.52, 0.77, 0.99],
  [14, 0.62, 0.48, 0.55],
  [14.35, 0.67, 0.03, 0.03],
];
function tietDien(u) {
  const i = Math.min(Math.floor(u), dang.length - 2);
  const a = dang[Math.max(i - 1, 0)],
    b = dang[i],
    c = dang[i + 1],
    d = dang[Math.min(i + 2, dang.length - 1)];
  const t = u - i;
  return b.map(
    (v, k) =>
      v +
      0.5 * t * (c[k] - a[k] + t * (2 * a[k] - 5 * v + 4 * c[k] - d[k] + t * (3 * (v - c[k]) + d[k] - a[k]))),
  );
}

function caVoi(canh, thap, dong) {
  const { mat, xong } = luoi();
  function lung(u, a) {
    const [x, y, h, w] = tietDien(u);
    return [x, y + h * cos(a), w * sin(a)];
  }
  mat(thap ? 58 : 110, thap ? 44 : 88, 0, (u, v) => lung(15 * u, tau * v));
  for (const ben of [-1, 1]) {
    // Hai mái chèo có đốt sần ở mép trước.
    mat(thap ? 24 : 47, 14, 1, (u, v) => {
      const a = v * tau;
      const c = pow(sin(PI * u), 0.61) * (1.46 - 0.69 * u) + 0.52 * (1 - u) ** 5;
      const buou = 0.14 * sin(u * 61) * pow(Math.max(0, cos(a)), 4);
      return [
        4.45 - 6.9 * u + c * (cos(a) + buou),
        -0.34 - 4.75 * u + 0.44 * sin(a) * c + 0.29 * sin(u * 6),
        ben * (1.81 + 5.7 * u - 0.46 * sin(a) * c + 0.84 * sin(u * PI)),
      ];
    });
    // Hai thùy đuôi cong lên, mép sau có rãnh giữa.
    mat(thap ? 23 : 40, 12, 2, (u, v) => {
      const a = v * tau,
        f = pow(1 - u, 0.56);
      const rong = (1.12 + 0.9 * sin(u * PI)) * f;
      return [
        -12.45 - 3.4 * u + rong * (cos(a) - 0.41 * sin(PI * u * 2.1) + 0.56 * pow(1 - u, 15)),
        0.2 + 1.1 * u * u - 1.06 * u * ben + 0.36 * sin(a) * f + 0.31 * cos(a) * rong,
        ben * 5.31 * u,
      ];
    });
    // Đường viền hàm, mắt và mí.
    mat(40, 7, 4, (u, v) => {
      const [x, y, z] = lung(9.5 + u * 5.48, ben * (1.5 + 0.19 * sin(PI * u) - 0.2 * u));
      const r = 0.052 + 0.026 * sin(u * PI);
      return [x, y + r * cos(v * tau), z + r * sin(v * tau)];
    });
    function cham(x, y, z, w, h, b, k) {
      mat(8, 12, k, (u, v) => [
        x + w * cos(v * tau) * sin(PI * u),
        y + h * cos(PI * u),
        z + b * sin(v * tau) * sin(PI * u),
      ]);
    }
    cham(6.92, 0.09, ben * 2.37, 0.5, 0.31, 0.17, 3);
    cham(7, 0.1, ben * 2.5, 0.225, 0.19, 0.11, 4);
    cham(7.079, 0.168, ben * 2.6, 0.046, 0.039, 0.032, 5);
    // Nốt cảm giác trên đầu cá voi lưng gù.
    for (let i = 0; i < 13; i++) {
      const row = i < 8,
        [x, y, z] = lung(row ? 10.3 + i * 0.58 : 10.2 + (i - 8) * 0.85, ben * (row ? 1.21 : 0.41));
      cham(x, y, z, 0.12, 0.103, 0.1, 3);
    }
  }
  mat(18, 10, 3, (u, v) => [
    -6.55 - 1.18 * (1 - (1 - u) ** 3) + 1.25 * cos(v * tau) * (1 - u),
    1.48 + 1.55 * u,
    0.44 * sin(v * tau) * (1 - u),
  ]);
  const material = new T.ShaderMaterial({
    side: T.DoubleSide,
    uniforms: dong,
    vertexShader:
      dau +
      `
     attribute vec3 boPhan;
     void main(){
       vP=position;vMat=boPhan;
       vec3 p=position;
       float f=clamp((2.-p.x)/15.,0.,1.25);
       float a=uT*.96-.6-2.68*f;
       float bend=2.68*f*f;
       p.y+=sin(a)*bend;
       p.z+=.34*sin(a*.52)*f;
       p.x+=.38*f*f*pow(abs(sin(a)),2.);
       // Vây ngực chuyển động độc lập
       if(boPhan.z==1.){
         p.y+=boPhan.x*(sin(1.12*uT+sign(p.z)*.86)*1.08+uHoiAm);
         p.z+=boPhan.x*cos(uT*.78)*.52*sign(p.z);
       }
       vW=(modelMatrix*vec4(p,1.)).xyz;
       vec3 n=normal;
       n.x+=n.y*(5.36*f*sin(a)-2.68*bend*cos(a))/15.;
       vN=mat3(modelMatrix)*n;
       gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);
     }`,
    fragmentShader:
      dau +
      cuoi +
      `
     float hash(vec3 p){
       p=fract(.1031*p);p+=dot(p,p.yzx+33.33);
       return fract((p.x+p.y)*p.z);
     }
     float grain(vec3 p){
       vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
       vec3 a=vec3(1,0,0),b=a.zxy,c=a.yzx;
       vec2 l=mix(vec2(hash(i),hash(i+c)),vec2(hash(i+a),hash(i+a+c)),f.x);
       vec2 h=mix(vec2(hash(i+b),hash(i+b+c)),vec2(hash(i+a+b),hash(i+a+b+c)),f.x);
       return mix(mix(l,h,f.y).x,mix(l,h,f.y).y,f.z);
     }
     void main(){
       vec3 eye=normalize(cameraPosition-vW);
       vec3 n=normalize(vN);
       if(dot(n,eye)<0.)n=-n;
       float type=vMat.z;
       float grainy=grain(vP*6.);
       float ep=grain(vP*1.5)*.62+grainy*.38;
       float mouche=smoothstep(.637,.79,ep);
       float pale=0.,rides=0.;
       if(type<.5){
          float theta=abs(vMat.y-.5)*6.2832;
          float m=.83+.54*smoothstep(4.,14.,vP.x);
          pale=(1.-smoothstep(m-.1,m+.075,theta+.116*(grainy-.4)))*smoothstep(-7.,5.,vP.x);
          rides=pow(.5+.5*cos(theta*54./m+.14*vP.x),4.)*smoothstep(-2.,4.,vP.x);
       } else if(type<2.5){
          pale=.21+.48*smoothstep(.6,1.,vMat.x);
       }
       vec3 teinte=mix(vec3(.009,.042,.102),vec3(.028,.143,.213),ep);
       teinte=mix(teinte,vec3(.32,.61,.71)*(.88-.48*rides),pale);
       teinte+=mouche*vec3(.24,.41,.41);
       if(type>3.5)teinte=type>4.5?vec3(.71,1.81,1.91):vec3(.001,.006,.013);
       float key=max(dot(n,normalize(vec3(-.4,1.,.31))),0.);
       float flare=pow(1.-max(dot(eye,n),0.),3.);
       float shimmer=pow(1.-abs(sin(vW.x*1.68+vW.z*1.9+uT+.66*sin(vW.x*4.))
                         *.59+cos(vW.z*2.3+.67*uT+sin(vW.x*1.5))*.41),8.);
       vec3 col=teinte*(vec3(.23,.43,.55)+key*vec3(.38,1.,1.32));
       col+=vec3(.094,.56,.75)*(flare*.59+shimmer*key*.48+uHoiAm*(.08+mouche));
       col*=1.-.43*uDem;
       col=ngamNuoc(col,length(cameraPosition-vW)*uMo*.74);
       gl_FragColor=vec4(col,1.);
       ` +
      ra +
      `
     }`,
  });
  const ca = new T.Mesh(xong(), material);
  ca.name = 'Cá voi lưng gù';
  canh.add(ca);
  return (t) => {
    const a = t * 0.059 - 0.05;
    ca.position.set(
      -12 + 33 * sin(a),
      35.35 + 0.52 * sin(t * 0.33) + 7 * (1 - cos(a)) + dong.uHoiAm.value,
      -14 - 30 * (1 - cos(a)),
    );
    ca.rotation.set(
      0.248 + 0.145 * sin(t * 0.42),
      Math.atan2(30 * sin(a), 32 * cos(a)),
      0.142 + 0.067 * sin(t * 0.51) + 0.12 * dong.uHoiAm.value,
      'YZX',
    );
  };
}

// Chuông sứa gồm một vòm trong vắt, gờ lượn sóng, tám tuyến tỏa tròn,
// bốn tay miệng nhiều nếp và các xúc tu mảnh hơn ở quanh vành.
function hinhSua(thap) {
  const { mat, xong } = luoi();
  const n = thap ? 48 : 96;
  function canh(u, v, g) {
    const a = v * tau;
    const eo = (0.972 + 0.028 * cos(16 * a)) * sin(1.763 * u);
    const y = 0.74 * cos(1.763 * u) + 0.032 * cos(16 * a) * u ** 7;
    return [cos(a) * eo * g, y, sin(a) * eo * g];
  }
  mat(thap ? 10 : 20, n, 0, (u, v) => canh(u, v, 1));
  mat(thap ? 3 : 5, n, 1, (u, v) => {
    const [x, y, z] = canh(1, v, 1 + 0.016 * cos(u * tau));
    return [x, y + 0.018 * sin(u * tau), z];
  });
  for (let i = 0; i < 8; i++) {
    const a = (i * tau) / 8;
    // Tám cánh hoa bên trong thân sứa.
    mat(thap ? 4 : 9, thap ? 6 : 9, 2, (u, v) => {
      const g = 0.034 + 0.42 * u;
      const w = 0.147 * pow(sin(PI * u), 0.66);
      const l = w * cos(tau * v);
      return [
        cos(a) * g - sin(a) * l,
        0.22 + 0.063 * sin(PI * u) + 0.6 * w * sin(tau * v) - 0.2 * u ** 3,
        sin(a) * g + cos(a) * l,
      ];
    });
  }
  for (let i = 0; i < 4; i++) {
    const a = (i * PI) / 2;
    const h = 1.59 + 0.31 * cos(i * 11.9);
    const rayon = thap ? 2 : 6;
    mat(thap ? 16 : 54, rayon, 3, (u, v) => {
      const r = 0.136 + 0.197 * u;
      const an = a + u * 1.13 + 0.22 * sin(a + u * 11);
      const pli = (2 * v - 1) * (0.08 + 0.056 * sin(u * 51 + a)) * pow(1 - u, 0.3);
      const y = 0.22 - h * u + 0.065 * cos(51 * u) * (v * 2 - 1);
      return [cos(an) * r - pli * sin(an), y, sin(an) * r + pli * cos(an)];
    });
    mat(thap ? 14 : 44, rayon, 3, (u, v) => {
      const r = 0.151 + 0.199 * u;
      const an = a + u * 1.13 + 0.22 * sin(a + u * 11);
      const pli = (2 * v - 1) * (0.095 + 0.042 * sin(u * 53 + a)) * pow(1 - u, 0.4);
      const y = 0.22 - h * u + 0.037 * cos(56 * u + a) * (v * 2 - 1);
      return [cos(an) * (r + pli), y, sin(an) * (r + pli)];
    });
  }
  // Mỗi xúc tu là một ống nhỏ, mảnh dần về đầu mút.
  for (let i = 0; i < 16; i++) {
    const a = ((i + 0.5) * tau) / 16;
    const h = 1.36 + 1.97 * (0.5 + 0.5 * sin(i * 11.94));
    const [x, y, z] = canh(1, (i + 0.5) / 16, 1);
    mat(thap ? 11 : 32, 3, 4, (u, v) => {
      const r = 1 - 0.49 * sin(Math.sqrt(u) * 1.8) + 0.1 * sin(a * 2 + u * 17) * u;
      const w = (0.0093 + 0.0062 * pow(cos(7 * u + i), 14)) * (1 - u * u * 0.84);
      return [x * r + w * cos(v * tau), y - u * h, z * r + w * sin(v * tau)];
    });
  }
  return xong();
}

function sua(canh, thap, dong) {
  // x, y, z, bán kính, khoảng nghiêng sang phải, tông hồng
  const danhSach = [
    [-10.7, 12.6, 18.6, 2.18, 0.45, 0.12],
    [-7.6, 10.6, 11.2, 1.51, 0.74, 0.72],
    [-6.35, 8.6, 5.6, 1.04, 0.5, 0.23],
    [-10.7, 9.6, -2.6, 0.93, 0.91, 0.4],
    [-7.48, 8.84, -6.6, 0.92, 0.52, 0.8],
    [-8, 10.26, -17.2, 1.42, 0.83, 0.42],
    [-9.66, 11.38, -26, 1.55, 0.65, 0.15],
    [-12.5, 9.32, -31, 1.5, 0.69, 0.49],
    [15.5, 12, -9, 1.15, -0.47, 0.49],
    [20, 13.6, -13, 1.4, -0.79, 0.22],
    [28, 16, -12, 1.8, -0.65, 0.96],
    [23, 10.1, -26, 0.9, -0.5, 0.71],
    [-29, 18, -11, 1.7, 0.65, 0.16],
    [-33, 16, -5, 1.5, 0.7, 0.68],
    [-41, 21, -14, 2.1, 0.3, 0.33],
    [-47, 26, -9, 2.2, 0.61, 0.54],
    [-13.1, 15, 58, 1.85, 0.39, 0.82],
    [-19.7, 19, 65, 2.15, 0.49, 0.27],
    [-17, 11, 66, 1.4, 0.86, 0.58],
  ];

  const shader = new T.ShaderMaterial({
    uniforms: dong,
    side: T.DoubleSide,
    transparent: true,
    depthWrite: false,
    forceSinglePass: true,
    vertexShader:
      dau +
      `
     attribute vec3 boPhan;
     varying vec2 humeur;
     void main(){
       vP=position;vMat=boPhan;
       vec3 p=position;
       float a=instanceColor.r+uT*1.76;
       float type=boPhan.z,u=boPhan.x;
       float souffle=.92+.096*cos(a);
       humeur=vec2(instanceColor.g,.5+.5*sin(a));
       float dl=1.-smoothstep(0.,.62,abs(p.y+.12));
       if(type==0.||type==1.||type==4.){
         p.xz*=mix(1.,souffle,dl);
         p.y=(p.y+.15)*(1.+.12*sin(a-1.3))-.15;
       }
       if(type>=3.){
         float phase=a+position.x*2.37+position.z*2.36;
         float q=type==3.?4.7:7.45;
         float amp=type==3.?.14:.31;
         p.x+=sin(phase-q*u)*amp*u;
         p.z+=cos(phase*.97-q*u)*amp*u;
         p.y+=.15*u*cos(phase*.74-q*u);
         p.x-=.39*u*u;
       }
       mat4 world=modelMatrix*instanceMatrix;
       vN=mat3(world)*normal;
       vW=(world*vec4(p,1.)).xyz;
       gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);
     }`,
    fragmentShader:
      dau +
      cuoi +
      `
     varying vec2 humeur;
     void main(){
       vec3 eye=normalize(cameraPosition-vW);
       vec3 n=normalize(vN);
       float rim=pow(1.-abs(dot(n,eye)),2.);
       float g=fract(vMat.y*16.);
       float tube=abs(g-.5);
       float u=vMat.x;
       float type=vMat.z;
       vec3 vert=vec3(.025,.91,3.16),lilas=vec3(.49,.12,1.8);
       vec3 rose=mix(vec3(.77,.23,1.92),vec3(2.08,.16,1.72),humeur.x);
       vec3 col;float alpha;
       if(type<.5){
         float nerf=smoothstep(.424,.497,tube)*u;
         float bord=smoothstep(.82,.993,u);
         float lueur=pow(max(0.,dot(n,normalize(vec3(-.72,.92,.4)))),13.);
         float lueur2=pow(max(0.,dot(n,normalize(vec3(.3,.77,.92)))),27.);
         vec2 uv=vec2(vMat.y*78.,u*22.);
         float dote=fract(sin(dot(floor(uv),vec2(74.28,49.177)))*4182.);
         float tache=(1.-smoothstep(.12,.27,length(fract(uv)-.5)))*step(.68,dote)*u;
         float eclair=pow(1.-abs(u-.49-humeur.y*.28),18.);
         col=mix(vec3(.009,.17,1.62),rose,.31*humeur.x+.18*(1.-u));
         col+=vert*(rim*.74+lueur*.92+lueur2*.88+bord*.52+nerf*.66+.6*tache)+rose*eclair*.12;
         alpha=clamp(.34+.51*rim+.19*nerf+.32*bord+.17*tache+.34*lueur,.12,.91);
         if (!gl_FrontFacing) alpha*=.63;
       }else if(type<1.5){
         col=vert+vec3(.13,.05,.38);alpha=.69;
       }else if(type<2.5){
         col=rose*(.86+humeur.y*.34)+rim*lilas;
         alpha=.58+.32*rim;
       }else if(type<3.5){
         float tissu=pow(abs(vMat.y*2.-1.),3.);
         col=mix(rose,lilas,.6*u)+tissu*vec3(.14,.48,1.);
         alpha=(.46+.37*tissu+.15*rim)*(1.-.71*pow(u,5.));
       }else{
         col=mix(vert,rose,u)+vec3(.63);
         alpha=.79*(1.-pow(u,2.4));
       }
       float dist=length(cameraPosition-vW)*uMo;
       col=ngamNuoc(col*(.93+.2*uDem+.16*uHoiAm),dist*.84);
       alpha*=1.-smoothstep(1.,2.54,dist);
       gl_FragColor=vec4(col,alpha);
       ` +
      ra +
      `
     }`,
  });
  const n = thap ? 10 : danhSach.length;
  const gan = thap ? 0 : 3;
  const nhom = new T.InstancedMesh(hinhSua(true), shader, n - gan);
  const dauDan = gan ? new T.InstancedMesh(hinhSua(false), shader, gan) : null;
  if (dauDan) {
    dauDan.instanceMatrix.setUsage(T.DynamicDrawUsage);
    dauDan.boundingSphere = new T.Sphere(new T.Vector3(-9, 11, 12), 22);
    dauDan.name = 'Sứa đèn lồng đầu đàn';
    canh.add(dauDan);
  }
  const dan = (i) => (i < gan ? dauDan : nhom);
  const viTri = (i) => (i < gan ? i : i - gan);
  nhom.name = 'Sứa đèn lồng';
  nhom.instanceMatrix.setUsage(T.DynamicDrawUsage);
  const moc = new T.Object3D();
  for (let i = 0; i < n; i++) dan(i).setColorAt(viTri(i), new T.Color(i * 2.73, danhSach[i][5], 0));
  nhom.boundingSphere = new T.Sphere(new T.Vector3(0, 14, 15), 78);
  canh.add(nhom);
  return (t) => {
    for (let i = 0; i < n; i++) {
      const [x, y, z, r, nghieng] = danhSach[i];
      const a = t * 1.76 + i * 2.73;
      moc.position.set(
        x + 0.64 * sin(t * 0.42 + i) + 0.08 * sin(a),
        y + 0.62 * sin(0.54 * t + i * 1.79) + 0.141 * sin(a - 0.36),
        z + 0.72 * cos(t * 0.46 + i),
      );
      moc.rotation.set(
        -0.37 + 0.18 * sin(t * 0.53 + i),
        0.15 * cos(t * 0.57 + i),
        -nghieng + 0.11 * sin(0.6 * t + i),
        'ZXY',
      );
      moc.scale.setScalar(r);
      moc.updateMatrix();
      dan(i).setMatrixAt(viTri(i), moc.matrix);
    }
    nhom.instanceMatrix.needsUpdate = true;
    if (dauDan) dauDan.instanceMatrix.needsUpdate = true;
  };
}

function danCa(canh, thap, dong) {
  const { mat, xong } = luoi();
  mat(7, 6, 0, (u, v) => {
    const r = pow(sin(u * PI), 0.87) * (0.48 + 0.76 * u);
    return [u * 1.1 - 0.36, 0.214 * cos(v * tau) * r, 0.113 * sin(v * tau) * r];
  });
  for (const ben of [-1, 1]) {
    mat(2, 1, 1, (u, v) => [-0.26 - 0.35 * u, ben * (0.03 + 0.235 * u) * v, 0]);
    mat(2, 1, 2, (u, v) => [-0.43 - 0.18 * u, ben * (0.05 + 0.23 * u + (1 - u) * 0.105 * v), 0]);
    mat(3, 1, 3, (u, v) => [u * 0.48 - 0.22, ben * (0.087 + 0.157 * sin(PI * u) * v), 0]);
  }
  const matCa = new T.ShaderMaterial({
    side: T.DoubleSide,
    uniforms: dong,
    vertexShader:
      dau +
      `
     attribute vec3 boPhan;
     void main(){
       vec3 p=position;
       p.z+=sin(8.4*uT+5.*p.x+instanceMatrix[3].x)*.64*pow(max(0.,.22-p.x),2.);
       mat4 world=modelMatrix*instanceMatrix;
       vP=p; vMat=instanceColor;
       vN=mat3(world)*normal;
       vW=(world*vec4(p,1.)).xyz;
       gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);
     }`,
    fragmentShader:
      dau +
      cuoi +
      `
     void main(){
       float l=pow(abs(dot(normalize(cameraPosition-vW),normalize(vN))),4.);
       vec3 col=vMat*(.52+1.66*l);
       col*=.47+.53*smoothstep(-.12,.16,vP.y);
       col*=1.-.48*uDem;
       if(distance(vP.xy,vec2(.54,.042))<.036)col*=.05;
       gl_FragColor=vec4(ngamNuoc(col,length(cameraPosition-vW)*uMo),1.);
       ` +
      ra +
      `
     }`,
  });
  const n = thap ? 45 : 108;
  const ca = new T.InstancedMesh(xong(), matCa, n);
  ca.name = 'Đàn cá lấp lánh';
  ca.instanceMatrix.setUsage(T.DynamicDrawUsage);
  ca.boundingSphere = new T.Sphere(new T.Vector3(0, 12, -6), 54);
  canh.add(ca);
  const tam = new T.Object3D();
  const loc = [
    [-24, 9, -9, 10, 6],
    [16, 9, -8, 11, 6],
    [-6, 4, 14, 8, 4],
  ];
  for (let i = 0; i < n; i++)
    ca.setColorAt(i, new T.Color(i % 9 === 0 ? 0xffbe64 : i % 4 === 0 ? 0x6bdfdf : 0x27658c));
  return (t) => {
    for (let i = 0; i < n; i++) {
      const [x, y, z, a, b] = loc[i % 3];
      const ph = t * 0.29 + (i % 3) * 3.13 + 0.6 * cos(i * 6.76) + 0.19 * sin(i * 5.16);
      const h = 1.3 * sin(i * 3.08) + 0.16 * cos(t * 2.9 + i) + 0.66 * sin(ph * 2.3);
      const r = 2.26 * sin(i * 11);
      tam.position.set(
        x + (a + r) * sin(ph),
        y + h + (i % 3 === 2 ? 0 : 1.06 * sin(i * 0.435)),
        z + (b + r) * cos(ph),
      );
      tam.rotation.set(
        cos(ph) * 0.31,
        Math.atan2((b + r) * sin(ph), (a + r) * cos(ph)),
        0.14 * sin(t * 1.28 + i * 12),
        'YZX',
      );
      tam.scale.setScalar((i % 3 === 2 ? 0.48 : 0.59) + 0.17 * sin(i * 5.4));
      tam.updateMatrix();
      ca.setMatrixAt(i, tam.matrix);
    }
    ca.instanceMatrix.needsUpdate = true;
  };
}

export function taoDanBoi(canh, thap) {
  const dong = {
    uT: { value: 0 },
    uDem: { value: 0 },
    uHoiAm: { value: 0 },
    uMo: { value: 0.017 },
    uSuong: { value: new T.Color(0x07536c) },
  };
  const capNhat = [caVoi(canh, thap, dong), sua(canh, thap, dong), danCa(canh, thap, dong)];
  let batDau = -1,
    daDap = false;
  return (t, dem, daBat) => {
    if (daBat && !daDap) batDau = t;
    daDap = !!daBat;
    const sau = t - batDau;
    dong.uT.value = t;
    dong.uDem.value = dem ? 1 : 0;
    dong.uHoiAm.value = batDau >= 0 && sau < 3.8 ? sin((sau * PI) / 3.8) ** 2 : 0;
    if (canh.fog?.isFogExp2) {
      dong.uMo.value = canh.fog.density;
      dong.uSuong.value.copy(canh.fog.color);
    }
    capNhat.forEach((f) => f(t));
  };
}
