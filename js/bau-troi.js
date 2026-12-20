// Vòm trời của buồng du hành. THREE r187, trục Y hướng lên.
(() => {
  // Nhiễu tuần hoàn 3D. Chuẩn bị một lần để không tính fBm ở từng điểm của tia nhìn.
  const N = 64;
  let field;
  function buildVolume() {
    const f = new Float32Array(N ** 3);
    let seed = 13091;
    for (let s = 4, amp = .48; s <= N; s *= 2, amp *= .54) {
      const a = new Float32Array(s ** 3);
      for (let i = 0; i < a.length; ++i) {
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
        a[i] = seed / 4294967296 - .5;
      }
      const scale = s / N;
      const lerp = (a, b, t) => a + t * (b - a);
      const interp = i => {
        const x = i * scale, t = x - Math.floor(x);
        return [Math.floor(x), (Math.floor(x) + 1) % s, t*t*(3-2*t)];
      };
      const grid = Array.from({ length:N }, (_,i) => interp(i));
      let k = 0;
      for (let z=0; z<N; z++) {
        const [z0,z1,w] = grid[z];
        for (let y=0; y<N; y++) {
          const [y0,y1,v] = grid[y];
          const A = s*(y0+s*z0), B = s*(y1+s*z0), C = s*(y0+s*z1), D = s*(y1+s*z1);
          for (let x=0; x<N; x++) {
            const [x0,x1,u] = grid[x];
            f[k++] += amp * lerp(
              lerp(lerp(a[A+x0],a[A+x1],u),lerp(a[B+x0],a[B+x1],u),v),
              lerp(lerp(a[C+x0],a[C+x1],u),lerp(a[D+x0],a[D+x1],u),v),w);
          }
        }
      }
    }
    const bytes = new Uint8ClampedArray(f.length * 4);
    // Đạo hàm trên hai thang độ dài để tạo bóng và viền sáng cho từng búp mây.
    const at = (x,y,z) => f[(x&63) + ((y&63)<<6) + ((z&63)<<12)];
    let i = 0;
    for(let z=0; z<N; z++) for(let y=0; y<N; y++) for(let x=0; x<N; x++) {
      bytes[i++] = 128 + 255 * at(x,y,z);
      bytes[i++] = 128 + 480 * (at(x-1,y,z)-at(x+1,y,z)) + 145 * (at(x-4,y,z)-at(x+4,y,z));
      bytes[i++] = 128 + 480 * (at(x,y-1,z)-at(x,y+1,z)) + 145 * (at(x,y-4,z)-at(x,y+4,z));
      bytes[i++] = 128 + 480 * (at(x,y,z-1)-at(x,y,z+1)) + 145 * (at(x,y,z-4)-at(x,y,z+4));
    }
    return new Uint8Array(bytes.buffer);
  }

  window.taoBauTroi = function(THREE, scene, quality) {
    const low = quality === 'low';
    const volume = new THREE.Data3DTexture(field || (field=buildVolume()), N,N,N);
    volume.magFilter = volume.minFilter = THREE.LinearFilter;
    volume.wrapS = volume.wrapT = volume.wrapR = THREE.RepeatWrapping;
    volume.needsUpdate = true;
    const u = {
      air: {value:volume},
      time: {value:0}, drift: {value:0},
      starDir: {value:new THREE.Vector3(.5,.3,-1).normalize()},
      horizon: {value:new THREE.Color(0xffcca1)}, zenith: {value:new THREE.Color(0x1e65a0)},
      lightTint: {value:new THREE.Color(0xffca8e)}, cloud: {value:new THREE.Color(0xfff2de)},
      shade: {value:new THREE.Color(0x656482)}
    };
    const mat = new THREE.ShaderMaterial({
      uniforms:u,
      defines: { STEPS: low ? 7 : 16, DETAIL: low ? 0 : 1 },
      side: THREE.BackSide, depthWrite:false, fog:false,
      vertexShader:`
        varying vec3 gaze;
        void main() {
          gaze = position;
          vec4 p = projectionMatrix * vec4(mat3(viewMatrix)*position, 1.);
          gl_Position = p.xyww;
        }`,
      fragmentShader:`
        varying vec3 gaze;
        uniform sampler3D air;
        uniform float time, drift;
        uniform vec3 starDir,horizon,zenith,lightTint,cloud,shade;
        float hash(vec2 p) {
          vec3 v=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
          v += dot(v,v.yzx+33.33);
          return fract((v.x+v.y)*v.z);
        }
        vec3 stars(vec3 d) {
          vec2 p=d.xz/(1.+d.y)*270.;
          vec2 id=floor(p);
          float k=hash(id);
          vec2 off=vec2(hash(id+111.),hash(id-97.))*.64+.18;
          float r=length(fract(p)-off);
          float power=pow(k,25.)*(.82+.18*sin(time*2.8+k*1297.));
          return mix(vec3(.48,.74,1.),vec3(1.,.86,.64),off.y)*power*(1.-smoothstep(.0,.19,r));
        }
        void main(){
          vec3 d=normalize(gaze);
          float h=max(0.,d.y);
          float daylight=smoothstep(-.17,.075,starDir.y);
          vec3 sky=mix(horizon,zenith,1.-exp(-4.3*h));
          float sunDist=length(d-starDir);
          sky += lightTint * daylight * (1.85*exp(-sunDist*19.)+.27*exp(-sunDist*3.));
          sky += daylight * vec3(1.,.91,.72)*(1.-smoothstep(.035,.039,sunDist));
          if(daylight<1. && h>.0) {
            float night=(1.-daylight)*smoothstep(.02,.27,h);
            vec3 moonDir=normalize(vec3(-starDir.x,.33-starDir.y,-starDir.z));
            vec3 moonSide=normalize(cross(moonDir,abs(moonDir.y)>.95?vec3(.0,.0,1.):vec3(.0,1.,.0)));
            float moonDist=length(d-moonDir);
            float crescent=(1.-smoothstep(.042,.044,moonDist)) *
              smoothstep(.041,.044,length(d-normalize(moonDir+moonSide*.022+vec3(.0,.012,.0))));
            sky+=night*(stars(d)*smoothstep(.045,.05,moonDist)+
              vec3(.56,.75,1.)*(crescent+.17*exp(-moonDist*18.)));
          }
          if(d.y>.005){
            // Tích lũy mây theo tia nhìn, uốn lớp mây ở chân trời.
            float invAngle=inversesqrt(h*h+.036);
            float thickness=.36+.35*smoothstep(.0,.57,h);
            float stride=thickness*invAngle/float(STEPS);
            float jitter=(hash(floor(gl_FragCoord.xy))-.5)*.24+.5;
            vec3 ray=vec3(d.x*invAngle,1.,d.z*invAngle);
            vec3 shift=cameraPosition/205.+vec3(drift,.0,drift*.29);
            vec3 illum=mix(vec3(.30,.84,-.18),starDir,daylight);
            float glow=daylight*exp(-sunDist*4.);
            vec4 sum=vec4(0.);
            for(int i=0;i<STEPS;i++){
              float z=(float(i)+jitter)/float(STEPS);
              vec3 p=(shift+ray*(1.+z*thickness-cameraPosition.y/205.))*.147;
              p.y+=.34+drift*.037;
              vec4 n=texture(air,p);
              float f=n.r;
              #if DETAIL == 1
                vec4 fine=texture(air,p.zxy*4.14+vec3(.03,drift*.31,.0));
                f+=(fine.r-.5)*.29;
              #endif
              float envelope=.26*pow(abs(2.*z-1.),2.);
              float mass=smoothstep(.47,.634,f-envelope);
              vec3 grad=(n.gba-.5)*2.;
              #if DETAIL == 1
                grad+=(fine.bag-.5)*.73;
              #endif
              grad.y+=.65*(z-.5);
              float lighting=dot(illum,grad);
              float lit=smoothstep(-.45,.67,lighting+z*.8-.25);
              vec3 tint=mix(shade,cloud,.045+.92*lit);
              tint+=lightTint*(.06+.32*glow)*daylight*max(0.,lighting);
              float alpha=min(1.,mass*stride*5.8);
              sum+=(1.-sum.a)*vec4(tint*alpha,alpha);
              if(sum.a>.988)break;
            }
            float visibility=smoothstep(.005,.18,h);
            sky=mix(sky,sky*(1.-sum.a)+sum.rgb,visibility);
          }
          gl_FragColor=vec4(sky,1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`
    });
    const dome=new THREE.Mesh(new THREE.BoxGeometry(2,2,2), mat);
    dome.name='Mây tầng cao';
    dome.frustumCulled=false;
    dome.renderOrder=9000;
    dome.raycast=()=>{};
    scene.add(dome);
    return {
      update(t, sun, colors, wind=1) {
        u.drift.value += (t-u.time.value)*.024*wind;
        u.time.value=t;
        u.starDir.value.copy(sun).normalize();
        for(const k of ['horizon','zenith','light','cloud','shade']) {
          if(colors?.[k]) u[k==='light'?'lightTint':k].value.copy(colors[k]);
        }
      },
      dispose(){
        scene.remove(dome); dome.geometry.dispose(); mat.dispose(); volume.dispose();
      }
    };
  };
})();

