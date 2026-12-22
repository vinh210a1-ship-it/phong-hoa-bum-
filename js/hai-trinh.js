// Điều hướng buồng kính. Tọa độ thế giới tính bằng mét, Y là phương thẳng đứng.
window.taoHaiTrinh = function (surface, input, id, options) {
  const T = window.THREE,
    V = T.Vector3,
    C = T.Color;
  const low = innerWidth < 780 || options.low;
  const renderer = new T.WebGLRenderer({
    canvas: surface,
    antialias: !low,
    alpha: false,
    powerPreference: "high-performance",
  });
  const cam = new T.PerspectiveCamera(67, 1, 0.15, 1400),
    scene = new T.Scene();
  const skyColors = [
    [0xffd6aa, 0x3475b5, 0xffdf9e, 0xffefe1, 0x8a91bb],
    [0xffd6c9, 0x538ccd, 0xffe2bc, 0xffefd9, 0xb38087],
    [0xf7b791, 0x30316e, 0xffbb70, 0xffd0ae, 0x64598d],
    [0x023057, 0x09607a, 0x3bcbd9, 0x018da7, 0x012146],
  ][id];
  const colors = Object.fromEntries(
    ["horizon", "zenith", "light", "cloud", "shade"].map((k, i) => [
      k,
      new C(skyColors[i]),
    ]),
  );
  const sun = new V(
    ...[
      [0.235, 0.265, -1],
      [-0.39, 0.35, -1],
      [0.165, 0.155, -1],
      [0, 0.8, -1],
    ][id],
  ).normalize();
  const deep = id === 3;
  scene.background = colors.horizon;
  scene.fog = new T.FogExp2(
    colors.horizon,
    deep ? 0.02 : id === 2 ? 0.006 : 0.0054,
  );
  const hemi = new T.HemisphereLight(
    deep ? 0x7ee6ff : 0xfff7ed,
    deep ? 0x094569 : 0x7193a7,
    deep ? 2.1 : 1.68,
  );
  scene.add(hemi);
  const direct = new T.DirectionalLight(colors.light, deep ? 1.4 : 2.18);
  direct.position.copy(sun).multiplyScalar(160);
  direct.position.y += 65;
  scene.add(direct);
  if (!low) {
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = T.PCFShadowMap;
    renderer.shadowMap.autoUpdate = false;
    renderer.shadowMap.needsUpdate = true;
    direct.castShadow = true;
    direct.shadow.mapSize.set(1536, 1536);
    direct.shadow.normalBias = 0.15;
    direct.shadow.bias = -0.0003;
    Object.assign(direct.shadow.camera, {
      left: -90,
      right: 90,
      top: 90,
      bottom: -90,
      far: 330,
    });
    direct.shadow.camera.updateProjectionMatrix();
  }
  const sky = deep ? null : taoBauTroi(T, scene, low ? "low" : "high");
  const original = Object.fromEntries(
    Object.entries(colors).map(([k, v]) => [k, v.clone()]),
  );
  const moonColors = {
    horizon: new C(0x284370),
    zenith: new C(0x020d29),
    light: new C(0x8fc4ff),
    cloud: new C(0x6679a2),
    shade: new C(0x18243e),
  };
  const daySun = sun.clone(),
    nightSun = new V(-0.32, -0.08, 1).normalize();
  let twilight = 0,
    dark = false;
  function changeLight(dt) {
    const a = dark ? 1 : 0;
    if (Math.abs(a - twilight) < 0.0001) return;
    twilight +=
      Math.sign(a - twilight) *
      Math.min(Math.abs(a - twilight), options.slow ? 1 : dt * 0.65);
    if (deep) {
      scene.fog.color.copy(original.horizon).lerp(new C(0x010c21), twilight);
      scene.background = scene.fog.color;
      colors.horizon.copy(scene.fog.color);
    } else {
      for (const k of Object.keys(colors))
        colors[k].copy(original[k]).lerp(moonColors[k], twilight);
      scene.fog.color.copy(colors.horizon);
      sun.copy(daySun).lerp(nightSun, twilight).normalize();
      direct.color.copy(colors.light);
    }
    direct.intensity = (deep ? 1.4 : 2.18) * (1 - twilight * 0.84);
    hemi.intensity = (deep ? 2.1 : 1.68) * (1 - twilight * 0.76);
    hemi.color.set(deep ? 0x7ee6ff : 0xfff7ed).lerp(moonColors.light, twilight);
  }
  function noiseMap() {
    let seed = 216,
      rnd = () => {
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
        return seed / 4294967296;
      };
    const n = 256,
      data = new Uint8Array(n * n * 4),
      height = new Float32Array(n * n);
    for (let k = 4; k <= 128; k *= 2) {
      let a = Float32Array.from({ length: k * k }, rnd);
      const at = (i, j) => a[(j % k) * k + (i % k)];
      for (let y = 0; y < n; y++)
        for (let x = 0; x < n; x++) {
          const u = (x * k) / n,
            v = (y * k) / n,
            i = u | 0,
            j = v | 0;
          let h = u - i,
            l = v - j;
          h = h * h * (3 - 2 * h);
          l = l * l * (3 - 2 * l);
          height[y * n + x] +=
            ((at(i, j) * (1 - h) + at(i + 1, j) * h) * (1 - l) +
              (at(i, j + 1) * (1 - h) + at(i + 1, j + 1) * h) * l -
              0.5) *
            Math.pow(4 / k, 0.72);
        }
    }
    const clamp = (x) => Math.min(255, Math.max(0, 128 + x));
    for (let i = 0; i < n * n; i++) {
      data[i * 4] = clamp(
        (height[(i + 1) % 65536] - height[(i + 65535) % 65536]) * 950,
      );
      data[i * 4 + 1] = clamp(
        (height[(i + 256) % 65536] - height[(i + 65280) % 65536]) * 950,
      );
      data[i * 4 + 2] = clamp(height[i] * 210);
      data[i * 4 + 3] = 255;
    }
    const tex = new T.DataTexture(data, n, n);
    tex.wrapS = tex.wrapT = T.RepeatWrapping;
    tex.minFilter = T.LinearMipmapLinearFilter;
    tex.magFilter = T.LinearFilter;
    tex.generateMipmaps = true;
    tex.needsUpdate = true;
    return tex;
  }
  const noise = noiseMap();
  const { falls, land } = dungDiaHinh(T, scene, id, noise, low);
  const water = taoBien(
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
  );
  const actors = new T.Group();
  scene.add(actors);
  const animals = window.taoSinhVat?.(T, actors, id);
  const pts = new Float32Array(3 * (deep ? 1400 : 380));
  for (let i = 0; i < pts.length; i++) pts[i] = Math.random() * 80 - 40;
  const sparks = new T.BufferGeometry();
  sparks.setAttribute("position", new T.BufferAttribute(pts, 3));
  const drift = new T.Points(
    sparks,
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: { time: { value: 0 }, id: { value: id } },
      vertexShader: `uniform float time,id;varying float a;
 void main(){
 vec3 p=position;p.y=mod(p.y+time*(id==0.?3.:.77),80.)-40.;p.x+=sin(time+position.z);
 p=mod(p-cameraPosition+40.,80.)-40.+cameraPosition;
 vec4 q=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;
 gl_PointSize=clamp(62./-q.z,1.,9.);a=smoothstep(0.,4.,-q.z)*(1.-smoothstep(12.,40.,-q.z));
 }`,
      fragmentShader: `varying float a;void main(){gl_FragColor=vec4(.76,.97,1.,a*(1.-smoothstep(.1,.5,length(gl_PointCoord-.5))));}`,
    }),
  );
  drift.frustumCulled = false;
  scene.add(drift);
  if (deep) {
    // Mặt biển nhìn từ dưới lên và tia sáng khuếch tán qua phù du.
    const ceiling = new T.Mesh(
      new T.PlaneGeometry(520, 520).rotateX(Math.PI / 2),
      new T.ShaderMaterial({
        uniforms: { tex: { value: noise }, time: drift.material.uniforms.time },
        vertexShader: `varying vec3 p;void main(){p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
        fragmentShader: `varying vec3 p; uniform sampler2D tex;uniform float time;void main(){
       vec3 ray=normalize(p-cameraPosition);float n=texture2D(tex,p.xz*.015+time*.008).b;
       float light=pow(max(dot(ray,normalize(vec3(.3,.6,-1.))),0.),5.);
       gl_FragColor=vec4(mix(vec3(.008,.18,.32),vec3(.17,.93,1.),light*ray.y*(.65+n)),1.);
     }`,
      }),
    );
    ceiling.position.y = 54;
    scene.add(ceiling);
    for (let i = 0; i < 12; i++) {
      let shaft = new T.Mesh(
        new T.PlaneGeometry(4 + Math.random() * 10, 78),
        new T.ShaderMaterial({
          transparent: true,
          depthWrite: false,
          side: T.DoubleSide,
          blending: T.AdditiveBlending,
          uniforms: { time: drift.material.uniforms.time, off: { value: i } },
          vertexShader: `varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
          fragmentShader: `varying vec2 st;uniform float time,off;void main(){float a=sin(st.x*3.14159)*st.y*(.7+.26*sin(time+off+st.x*14.));gl_FragColor=vec4(.11,.75,1.,.14*a);}`,
        }),
      );
      shaft.position.set(-46 + Math.random() * 92, 24, 24 - Math.random() * 72);
      shaft.rotation.z = -0.38;
      scene.add(shaft);
    }
  }
  let yaw = 0,
    pitch = 0.05,
    yawAim = 0,
    pitchAim = 0.05,
    vel = new V(),
    target = new V(),
    last = 0,
    sec = 0,
    drag = null,
    wasDrag = false;
  const keys = new Set(),
    abort = new AbortController(),
    on = (el, k, f, opt = {}) =>
      el.addEventListener(k, f, { ...opt, signal: abort.signal });
  const hdName = ["taoVinhCao", "taoRungCao", "taoHaiVung", "taoHaiVung"][id];
  const classic = new URLSearchParams(location.search).get(["vinh", "rung", "may", "sau"][id]) === "classic";
  const startY = [5.2, 7, 22, 8][id],
    home = new V(0, startY, 40),
    pos = home.clone();
  function reset() {
    pos.copy(home);
    vel.set(0, 0, 0);
    pitch = pitchAim = (classic ? [0.055, 0.07, 0.02, 0.065] : [0.055, 0.103, 0.09, 0.12])[id];
    yaw = yawAim = 0;
    keys.clear();
  }
  reset();
  const viewport = { w: 0, h: 0 };
  function resize() {
    const w = surface.clientWidth,
      h = surface.clientHeight;
    if (!w || !h) return;
    viewport.w = w;
    viewport.h = h;
    const ratio = Math.min(
      devicePixelRatio,
      low ? 1 : 1.25,
      Math.sqrt((low ? 620000 : 1580000) / w / h),
    );
    renderer.setPixelRatio(ratio);
    renderer.setSize(w, h, false);
    cam.aspect = w / h;
    cam.fov = w < h ? 83 : 66;
    cam.updateProjectionMatrix();
  }
  const ro = new ResizeObserver(resize);
  ro.observe(surface);
  resize();
  on(input, "pointerdown", (e) => {
    wasDrag = false;
    drag = { x: e.clientX, y: e.clientY, a: yawAim, b: pitchAim };
    input.setPointerCapture(e.pointerId);
  });
  on(input, "pointermove", (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x,
      dy = e.clientY - drag.y;
    if (Math.abs(dx) + Math.abs(dy) > 4) wasDrag = true;
    yawAim = drag.a - dx * 0.004;
    pitchAim = Math.max(-1.32, Math.min(1.32, drag.b - dy * 0.004));
  });
  on(input, "lostpointercapture", () => (drag = null));
  on(
    input,
    "click",
    (e) => {
      if (wasDrag) {
        wasDrag = false;
        e.stopImmediatePropagation();
        return;
      }
      const r = input.getBoundingClientRect();
      water.tap(
        (2 * (e.clientX - r.x)) / r.width - 1,
        1 - (2 * (e.clientY - r.y)) / r.height,
      );
    },
    { capture: true },
  );
  on(
    input,
    "wheel",
    (e) => {
      e.preventDefault();
      vel.y -= Math.sign(e.deltaY) * 14;
    },
    { passive: false },
  );
  const mapping = {
    ArrowUp: "KeyW",
    ArrowDown: "KeyS",
    ArrowLeft: "KeyA",
    ArrowRight: "KeyD",
  };
  on(window, "keydown", (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.code === "KeyR") reset();
    const k = mapping[e.code] || e.code;
    if (/^(Key[WASDQE]|ShiftLeft)$/.test(k)) {
      keys.add(k);
      e.preventDefault();
    }
  });
  on(window, "keyup", (e) => keys.delete(mapping[e.code] || e.code));
  on(window, "blur", () => keys.clear());
  for (let b of document.querySelectorAll("#vMove button")) {
    on(b, "pointerdown", (e) => {
      b.setPointerCapture(e.pointerId);
      keys.add(b.dataset.key);
      e.preventDefault();
    });
    on(b, "lostpointercapture", () => keys.delete(b.dataset.key));
  }
  let high, daylight = "hoangHon";
  if (!classic) {
    const init = () => {
      if (!abort.signal.aborted) {
        try { high = window[hdName](input,low,abort.signal,actors,marker,id); }
        catch(e){ console.warn(e); }
      }
    };
    if(window[hdName]) queueMicrotask(init);
    else {
      const script=document.createElement("script");
      script.src = (["vinh-cao", "rung-cao", "hai-vung", "hai-vung"][id]) + "/canh.js";
      script.onload=init;
      document.head.append(script);
    }
  }
  const challenge = taoThuThach(T, actors,
    cam,
    id,
    reset,
    (b) => {
      dark = b;
      document.getElementById("vTime").textContent = dark ? "☀ Ngày" : "☾ Đêm";
    },
    options,
  );
  const itemPos = [
    [0, 6, -8],
    [0, 16, -9],
    [0, 30, -12],
    [0, 11, 3],
  ][id];
  const marker = new T.Group();
  if (!options.collected) {
    const ring = new T.Mesh(
      new T.TorusGeometry(1.68, 0.051, 8, 72),
      new T.MeshBasicMaterial({ color: 0xffdf8a }),
    );
    marker.add(ring);
    const inner = ring.clone();
    inner.scale.setScalar(0.85);
    inner.rotation.y = 0.65;
    marker.add(inner);
    marker.add(
      new T.Mesh(
        new T.OctahedronGeometry(0.72),
        new T.MeshStandardMaterial({
          color: [0x3feadf, 0xff93ae, 0xffdf88, 0x8adfff][id],
          emissive: [0x168c94, 0xca356c, 0xbe7825, 0x327de9][id],
          metalness: 0.55,
          roughness: 0.12,
        }),
      ),
    );
    marker.position.set(...itemPos);
    actors.add(marker);
  }
  let collected = options.collected;
  const forward = new V(),
    side = new V();
  const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
  function draw(now, flight, school) {
    const dt = Math.min((now - last) * 0.001, 0.09);
    last = now;
    sec += dt * (options.slow ? 0.24 : 1);
    yaw += (yawAim - yaw) * (1 - Math.exp(-dt * 14));
    pitch += (pitchAim - pitch) * (1 - Math.exp(-dt * 14));
    forward.set(-Math.sin(yaw), 0, -Math.cos(yaw));
    side.set(Math.cos(yaw), 0, -Math.sin(yaw));
    target
      .copy(forward)
      .multiplyScalar(Number(keys.has("KeyW")) - Number(keys.has("KeyS")))
      .addScaledVector(side, keys.has("KeyD") - keys.has("KeyA"));
    target.y = keys.has("KeyE") - keys.has("KeyQ");
    target.normalize().multiplyScalar(keys.has("ShiftLeft") ? 32 : 16);
    vel.lerp(target, 1 - Math.exp(-5 * dt));
    pos.addScaledVector(vel, dt);
    pos.y = clamp(pos.y, 1.7, deep ? 41 : 95);
    for (let [x, z, r, h, bottom, float, taper] of high?.land ?? land) {
      const dx = pos.x - x,
        dz = pos.z - z,
        d = Math.hypot(dx, dz);
      let safe =
        r *
          (float
            ? Math.pow(Math.max(0, (pos.y - bottom) / (h - bottom)), 0.78)
            : 1 - (taper * pos.y) / h) *
          1.16 +
        1;
      if (pos.y < h + 2 && pos.y > bottom - 1.5 && d < safe) {
        if (pos.y > h - 0.3) {
          pos.y = h + 2;
          vel.y = 0;
        } else if (float && pos.y < bottom + 0.2) {
          pos.y = bottom - 1.51;
          vel.y = 0;
        } else {
          pos.x = x + (dx * safe) / Math.max(0.001, d);
          pos.z = z + (dz * safe) / Math.max(0.001, d);
        }
      }
    }
    high?.nangKhoiDat?.(pos);
    const limit = Math.hypot(pos.x, pos.z) / 168;
    if (limit > 1) {
      pos.x /= limit;
      pos.z /= limit;
    }
    cam.position.copy(pos);
    if (!options.slow && !high?.land) cam.position.y += 0.083 * Math.sin(sec * 0.95);
    cam.rotation.set(pitch, yaw, 0, "YXZ");
    cam.updateMatrixWorld();
    let range = pos.distanceTo(marker.position);
    if (!collected) {
      marker.rotation.y = sec * 0.77;
      marker.position.y = itemPos[1] + Math.sin(sec * 1.9) * 0.48;
      if (range < [6, 5.5, 5.5, 6][id]) {
        collected = true;
        actors.remove(marker);
        options.reward();
      }
    }
    const near = falls.reduce(
      (a, [x, y, z]) => Math.min(a, Math.hypot(pos.x - x, pos.z - z)),
      100,
    );
    const rise = marker.position.y - pos.y;
    options.status(
      Math.round(pos.y),
      Math.round(range),
      collected,
      Math.min(1, vel.length() / 16),
      Math.max(0, 1 - near / 85),
      Math.round(rise),
    );
    // Riêng Vịnh HD dùng lại đàn cá và cá đuối của cảnh cũ. Các vùng khác tự vẽ sinh vật.
    if (id === 0) animals?.update(sec, cam, flight, school);
    challenge.update(dt);
    if (high?.draw(cam, options.slow ? dt * .24 : dt, dark ? "dem" : daylight, challenge.lit, viewport, challenge)) return;
    changeLight(dt);
    sky?.update(sec, sun, colors, id === 2 ? 1.8 : 1);
    if (id !== 0) animals?.update(sec, cam, flight, school);
    drift.material.uniforms.time.value = sec;
    marker.visible=true;
    if(actors.parent!==scene) scene.add(actors);
    water.update(sec);
    renderer.render(scene, cam);
  }
  return {
    draw,
    reset,
    challenge,
    night() {
      const threeModes = id !== 0 ? high?.land : high;
      if(threeModes && !dark && daylight==="chieu"){
        daylight="hoangHon";
        return false;
      }
      dark = !dark;
      if(threeModes && !dark){
        daylight="chieu";
        queueMicrotask(()=>document.getElementById("vTime").textContent=["☀ Hoàng hôn", "☀ Bình minh", "☀ Nắng chiều", "☀ Chạng vạng"][id]);
      }
      return dark;
    },
    dispose() {
      scene.add(actors);
      challenge.end();
      abort.abort();
      ro.disconnect();
      sky?.dispose();
      water.dispose();
      noise.dispose();
      const clean = new Set();
      scene.add(marker);
      scene.traverse((o) => {
        if (o.isInstancedMesh) o.dispose();
        if (o.geometry) clean.add(o.geometry);
        if (o.material) clean.add(o.material);
      });
      clean.forEach((o) => o.dispose());
      direct.shadow.dispose();
      renderer.dispose();
    },
  };
};

// Các thử thách phụ thuộc vào góc nhìn, độ cao và vị trí thực của buồng kính.
function taoThuThach(T, scene, cam, id, reset, setDark, options) {
  const root = new T.Group(),
    v = new T.Vector3();
  scene.add(root);
  const holder = document.getElementById("vTargets"),
    message = document.getElementById("vLine");
  const keyName = ["Tiếng vọng", "Đèn trong lá", "Đường bay", "Định vị"][id];
  let active = false,
    progress = 0,
    elapsed = 0,
    pattern = [],
    timeouts = [],
    phase = 0,
    notes = [],
    listening = false;
  const items = [];
  function end() {
    active = false;
    for (const clock of timeouts) clearTimeout(clock);
    timeouts = [];
    holder.replaceChildren();
    for (const x of items) {
      x.traverse((o) => {
        o.geometry?.dispose();
        o.material?.dispose();
      });
      root.remove(x);
    }
    items.length = 0;
    notes = [];
    listening = false;
  }
  function later(f, t) {
    timeouts.push(setTimeout(f, t));
  }
  function success() {
    end();
    AmThanh.dinh();
    options.complete(keyName);
  }
  function button(name, fn) {
    const b = document.createElement("button");
    b.textContent = name;
    b.onclick = fn;
    holder.append(b);
    return b;
  }
  function glow(i) {
    const node = notes[i];
    AmThanh.tiengVinh([392, 494, 587][i]);
    node.classList.add("shine");
    later(() => node.classList.remove("shine"), 350);
  }
  function play() {
    if (listening) return;
    progress = 0;
    listening = true;
    message.textContent = "Lắng nghe và nhớ thứ tự ba tiếng chuông.";
    pattern.forEach((n, i) => later(() => glow(n), 250 + i * 680));
    later(() => {
      listening = false;
      message.textContent = "Chạm lại ba chuông theo thứ tự vừa sáng.";
    }, 2300);
  }
  function start() {
    end();
    reset();
    active = true;
    elapsed = 0;
    phase = 0;
    progress = 0;
    if (id === 0) {
      let a = Math.floor(Math.random() * 3),
        b = (a + 1 + Math.floor(Math.random() * 2)) % 3;
      pattern = [a, b, (b + 1 + Math.floor(Math.random() * 2)) % 3];
      notes = ["I", "II", "III"].map((name, i) =>
        button(name, () => {
          if (listening) return;
          glow(i);
          if (i !== pattern[progress]) {
            message.textContent = "Sai nhịp rồi! Nghe lại từ đầu nhé.";
            progress = 0;
            listening = true;
            later(() => {
              listening = false;
              play();
            }, 690);
            return;
          }
          if (++progress === 3) success();
          else message.textContent = "Đúng rồi! " + progress + "/3 tiếng vọng.";
        }),
      );
      button("Nghe lại", play);
      play();
    } else if (id === 1) {
      setDark(true);
      message.textContent =
        "Chạm ba đốm sáng màu ngọc giữa tán cây. Kéo để tìm, R để về góc đầu.";
      for (let i = 0; i < 3; i++) {
        const b = button("✧", () => {
          if (b.disabled) return;
          b.disabled = true;
          b.style.visibility = "hidden";
          AmThanh.tiengVinh(397 + i * 95);
          if (++progress === 3) success();
          else
            message.textContent =
              "Đã gọi " + progress + "/3 đom đóm. Tìm thêm ánh sáng màu ngọc.";
        });
        b.className = "firebug";
        b.ariaLabel = "Đom đóm " + (i + 1);
        notes.push(b);
      }
    } else if (id === 2) {
      for (let [x, y, z] of [
        [0, 22, 18],
        [0, 31, -7],
        [0, 19, -33],
      ]) {
        const ring = new T.Mesh(
          new T.TorusGeometry(5, 0.18, 8, 64),
          new T.MeshBasicMaterial({ color: 0x91eced }),
        );
        ring.position.set(x, y, z);
        items.push(ring);
        root.add(ring);
      }
      items[0].material.color.setHex(0xffdb59);
      message.textContent =
        "Bay qua ba vòng vàng. Vòng đầu ở độ cao 22 m, thẳng phía trước.";
    } else {
      message.textContent =
        "Bấm Phát xung, rồi bấm lại khi vòng xanh chạm vành đồng. Cần hai lần khớp.";
      const panel = document.createElement("div");
      panel.className = "sonar";
      panel.innerHTML = "<i></i>";
      holder.append(panel);
      notes.push(panel.firstChild);
      const b = button("Phát xung", () => {
        if (!phase) {
          phase = elapsed + 0.001;
          b.textContent = "Bắt tín hiệu";
          AmThanh.tiengVinh(244);
          return;
        }
        const d = (elapsed - phase) % 3.6;
        if (Math.abs(d - 2.4) < 0.52 || options.slow) {
          AmThanh.tiengVinh(550 + progress * 110);
          if (++progress === 2) {
            success();
            return;
          }
          message.textContent =
            "Đã nhận tiếng vọng đầu tiên! Thêm một lần nữa.";
          phase = elapsed;
        } else
          message.textContent =
            d < 2.4
              ? "Sớm một chút. Đợi hai vòng chạm nhau."
              : "Chậm một nhịp. Sóng đang quay lại!";
      });
    }
  }
  function update(dt) {
    if (!active) return;
    elapsed += dt;
    if (id === 1)
      notes.forEach((b, i) => {
        if (b.disabled) return;
        const q = options.slow ? 0 : elapsed;
        v.set(
          (i - 1) * 4.8 + Math.sin(i + q * 0.63) * 0.54,
          [6.8, 11, 8][i] + Math.cos(i * 2 + q * 0.82) * 0.56,
          23 - Math.abs(i - 1) * 4,
        );
        const screen = v.project(cam);
        b.hidden = screen.z > 1 || screen.z < 0;
        b.style.left = 50 + 50 * screen.x + "%";
        b.style.top = 50 - 50 * screen.y + "%";
      });
    if (id === 2) {
      const ring = items[progress],
        r = ring.position;
      if (
        Math.hypot(r.x - cam.position.x, r.y - cam.position.y) < 5 &&
        Math.abs(cam.position.z - r.z) < 1.9
      ) {
        ring.visible = false;
        AmThanh.tiengVinh(440 + progress * 110);
        if (++progress === 3) {
          success();
          return;
        }
        items[progress].material.color.setHex(0xffdb59);
      }
      const p = items[progress].position;
      const dh = Math.round(p.y - cam.position.y),
        dz = Math.round(cam.position.z - p.z);
      const s =
        progress +
        "/3 vòng · " +
        (Math.abs(dh) < 4
          ? "Giữ độ cao"
          : dh > 0
            ? "Bay lên " + dh + " m"
            : "Hạ xuống " + -dh + " m") +
        " · " +
        (dz >= 0 ? "Tiến " : "Lùi ") +
        Math.abs(dz) +
        " m.";
      if (message.textContent !== s) message.textContent = s;
    }
    if (id === 3) {
      let u = phase ? (elapsed - phase) % 3.6 : 0;
      if (options.slow && phase) u = 2.4;
      notes[0].style.transform = "scale(" + Math.max(0.04, u / 2.4) + ")";
      notes[0].parentElement.classList.toggle(
        "matched",
        Math.abs(u - 2.4) < 0.52,
      );
    }
  }
  return {
    start,
    update,
    end,
    get lit() { return active || progress === (id === 3 ? 2 : 3) ? progress : 0; },
    get hoops() { return items; },
    get echo() {
      if (id !== 3 || !active || !phase) return -1;
      return options.slow ? 1 : Math.max(0, ((elapsed - phase) % 3.6) / 2.4);
    },
    get active() {
      return active;
    },
  };
}
