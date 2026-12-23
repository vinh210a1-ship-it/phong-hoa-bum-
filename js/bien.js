// Phản chiếu mặt phẳng bằng camera ảo, sóng theo tọa độ thế giới.
window.taoBien = function (
  T,
  renderer,
  scene,
  cam,
  id,
  noise,
  sun,
  colors,
  land,
  falls,
  low,
) {
  const deep = id === 3;
  const mirror = new T.PerspectiveCamera(),
    mat = new T.Matrix4(),
    v = new T.Vector3();
  const rt = new T.WebGLRenderTarget(low ? 384 : 704, low ? 240 : 416);
  // Khoảng cách bờ và vị trí nước đổ xuống, lấy mẫu một lần.
  const N = 512,
    data = new Uint8Array(4 * N * N);
  for (let [x, z, r, , , floating] of land) {
    if (floating) continue;
    const d = r + 18;
    for (
      let j = Math.max(0, Math.floor(z + 256 - d));
      j <= Math.min(511, z + 256 + d);
      j++
    )
      for (
        let i = Math.max(0, Math.floor(x + 256 - d));
        i <= Math.min(511, x + 256 + d);
        i++
      ) {
        let o = 4 * (j * N + i),
          gap = Math.max(0, Math.hypot(i - x - 256, j - z - 256) - r);
        data[o] = Math.max(data[o], 255 * Math.max(0, 1 - gap / 18));
      }
  }
  for (let [x, y, z, w, dx] of falls) {
    z += Math.max(0, dx) + w * 0.66;
    for (let i = -17; i <= 17; i++)
      for (let j = -17; j <= 17; j++) {
        let d = Math.hypot(i, j),
          o = 4 * ((256 + Math.round(z) + j) * N + 256 + Math.round(x) + i);
        data[o + 1] = Math.max(0, 255 - d * 15);
      }
  }
  const bank = new T.DataTexture(data, N, N);
  bank.magFilter = bank.minFilter = T.LinearFilter;
  bank.needsUpdate = true;
  const time = { value: 0 },
    u = {
      waves: { value: noise },
      bank: { value: bank },
      mirror: { value: rt.texture },
      matrixR: { value: mat },
      time,
      horizon: { value: colors.horizon },
      sun: { value: sun },
      skyLight: { value: colors.light },
      sea: { value: new T.Color([0x047b88, 0x186e68, 0x336583, 0x063553][id]) },
      depth: { value: deep ? 1 : 0 },
      ripple: { value: new T.Vector3(0, 0, -100) },
    };
  const water = new T.Mesh(
    new T.PlaneGeometry(860, 860, low ? 140 : 275, low ? 140 : 275).rotateX(
      -Math.PI / 2,
    ),
    new T.ShaderMaterial({
      uniforms: u,
      vertexShader: `
    uniform float time,depth;
    varying vec3 wp;
    void main(){
      wp=position;
      wp.y=(1.-depth)*(.12*sin(.46*wp.x+time*1.1+.32*wp.z)+.095*sin(wp.z*.81-time*1.46)+.038*sin(.98*wp.x+wp.z*.62+time*1.86));
      gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
    }`,
      fragmentShader: `
    varying vec3 wp;
    uniform sampler2D mirror,waves,bank;
    uniform mat4 matrixR;
    uniform float time,depth;
    uniform vec3 horizon,sun,skyLight,sea,ripple;
    void main(){
      vec2 p=wp.xz;
      vec3 V=normalize(cameraPosition-wp);
      float d=length(wp-cameraPosition),t=time;
      vec2 n=(texture2D(waves,p*.071+vec2(t*.014,-t*.012)).rg-.5)
          + (texture2D(waves,p.yx*.174-vec2(t*.017,t*.022)).gr-.5)*.44;
      vec2 coast=texture2D(bank,p/512.+.5+n*.003).rg;
      float hit=length(p-ripple.xy)-(t-ripple.z)*3.7;
      float wake=exp(-abs(hit)*1.6)*max(0.,1.-(t-ripple.z)*.31);
      n+=vec2(sin(p.x*.61+t),cos(p.y*1.4+sin(p.x*.75)+t))*.075;
      n+=wake*normalize(p-ripple.xy+0.0001)*sin(hit*9.)*.8;
      vec3 N=normalize(vec3(n.x*.38,1.,n.y*.48));
      float f=pow(1.-max(0.,dot(V,N)),3.);
      vec4 q=matrixR*vec4(wp.x,0.,wp.z,1.);
      vec2 uv=q.xy/q.w*.5+.5;
      vec3 refl=texture2D(mirror,clamp(uv+n*.065,.001,.999)).rgb;
      vec3 base=mix(sea*.37,sea*1.23,clamp(.34+coast.x*.68+n.x*.26,0.,1.));
      vec3 col=mix(base,refl,.2+f*.75);
      float spec=max(0.,dot(reflect(-sun,N),V));
      col+=skyLight*(pow(spec,270.)*2.35+.33*pow(spec,34.));
      float g=texture2D(waves,p*.14+vec2(n.x,n.y)*.14).b;
      float foam=smoothstep(.89,1.1,coast.x+.09*sin(t*2.+coast.x*43.)+g*.14)+smoothstep(.66,.99,coast.y+g*.18+.13*sin(69.*coast.y+t*5.));
      col=mix(col,vec3(.75,1.,.95),min(.89,foam*(.46+g*.45)+wake*.45));
      if(depth>.5){
        float caustic=pow(clamp(1.-abs(g-.52),0.,1.),31.);
        col=sea*(.46+g*1.1+caustic*.86);
      }
      gl_FragColor=vec4(mix(col,horizon,1.-exp(-pow(d*(depth>.5?.019:.0053),2.))),1.);
      #include <colorspace_fragment>
    }`,
    }),
  );
  scene.add(water);
  const mist = [];
  for (let [x, y, z, w, dx] of falls) {
    const g = new T.PlaneGeometry(w, y, 12, 42),
      p = g.attributes.position;
    const extra = Math.max(0, dx) + w * 0.66;
    for (let i = 0; i < p.count; i++) {
      let a = Math.max(0, 0.5 - p.getY(i) / y);
      p.setZ(i, Math.pow(a, 0.41) * extra + Math.sin(p.getX(i) * 5) * 0.14);
      p.setX(i, p.getX(i) * (1 + a * a * 0.4));
    }
    const sheet = new T.Mesh(
      g,
      new T.ShaderMaterial({
        uniforms: u,
        side: T.DoubleSide,
        transparent: true,
        depthWrite: false,
        vertexShader: `varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
        fragmentShader: `varying vec2 st;uniform float time;uniform sampler2D waves;void main(){
       vec2 p=vec2(st.x,sqrt(max(0.,1.-st.y))-time*.39);
       float b=texture2D(waves,p*vec2(2.44,.6)).b;
       float a=smoothstep(0.,.24,min(st.x,1.-st.x)+b*.18-.08);
       vec3 c=mix(vec3(.28,.64,.74),vec3(.95,1.,1.),b);
       gl_FragColor=vec4(c,a*(.53+.5*b));
       #include <colorspace_fragment>
     }`,
      }),
    );
    sheet.position.set(x, y * 0.5, z);
    scene.add(sheet);
    for (let i = 0; i < 9; i++)
      mist.push([x, z + extra, w, Math.random() * 6.28]);
  }
  if (mist.length) {
    const p = new T.BufferGeometry();
    p.setAttribute(
      "position",
      new T.Float32BufferAttribute(
        mist.flatMap(([x, z, w, s]) => [
          x + w * Math.sin(s),
          0.5,
          z + w * 0.38 * Math.cos(s),
        ]),
        3,
      ),
    );
    const m = new T.Points(
      p,
      new T.ShaderMaterial({
        uniforms: u,
        transparent: true,
        depthWrite: false,
        vertexShader: `uniform float time;varying float age;void main(){age=fract(time*.36+position.x*11.1);vec4 v=modelViewMatrix*vec4(position+vec3(age*1.4,age*3.,0.),1.);gl_Position=projectionMatrix*v;gl_PointSize=clamp(3800./-v.z,3.,220.);}`,
        fragmentShader: `varying float age;void main(){gl_FragColor=vec4(.89,.98,1.,.42*(1.-age)*(1.-smoothstep(0.,.5,length(gl_PointCoord-.5))));}`,
      }),
    );
    scene.add(m);
  }
  let prev = -1;
  return {
    tap(nx, ny) {
      let ray = new T.Raycaster();
      ray.setFromCamera({ x: nx, y: ny }, cam);
      const hit = ray.ray.intersectPlane(
        new T.Plane(new T.Vector3(0, 1, 0), 0),
        v,
      );
      if (hit) u.ripple.value.set(v.x, v.z, time.value);
    },
    update(t) {
      time.value = t;
      if (deep || t - prev < (low ? 0.082 : 0.038)) return;
      prev = t;
      mirror.copy(cam);
      mirror.position.y *= -1;
      cam.getWorldDirection(v);
      v.y *= -1;
      mirror.up.set(0, -1, 0);
      mirror.lookAt(v.add(mirror.position));
      mirror.updateMatrixWorld();
      mat.multiplyMatrices(mirror.projectionMatrix, mirror.matrixWorldInverse);
      water.visible = false;
      renderer.setRenderTarget(rt);
      renderer.render(scene, mirror);
      renderer.setRenderTarget(null);
      water.visible = true;
    },
    dispose() {
      rt.dispose();
      bank.dispose();
    },
  };
};
