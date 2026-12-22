import { taoTauBay } from './khinh-khi.js';
import { taoRan } from './ran-san-ho.js';
import { taoNhan } from './khong-khi.js';
import * as T from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { tenCard, doSangKhung } from '../../vinh-cao/js/chan-doan.js';
import { taoThanh } from './thanh.js';
import { taoKhongTrung } from './troi-may.js';
import { taoChuong } from './chuong.js';
import { taoDanBoi } from './dan-boi.js';
import { taoBien } from './bien.js';
import { taoMoc } from './cong.js';
import { taoHanhTrinh } from './bay.js';

window.taoHaiVung = function (input, low, signal, actors, marker, id) {
  const deep = id === 3;
  const params = new URLSearchParams(location.search),
    measure = params.has('do');
  const mobile = matchMedia('(pointer:coarse)').matches;
  const renderer = new T.WebGLRenderer({
    powerPreference: 'high-performance',
    antialias: !mobile && params.get('cl') !== 'thap',
  });
  const card = tenCard(renderer);
  const requested = params.get('cl');
  const level = ['cao', 'vua', 'thap'].includes(requested)
    ? requested
    : mobile
      ? 'thap'
      : low || /Intel.*(HD|UHD) Graphics/i.test(card.gon)
        ? 'vua'
        : 'cao';
  const lite = level === 'thap',
    high = level === 'cao';
  const bay = input.closest('#vBay'),
    canvas = renderer.domElement;
  canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
  const controls = document.createElement('div');
  controls.style.cssText =
    'position:absolute;bottom:7px;left:50%;transform:translateX(-50%);z-index:8;color:#fffbec;background:#071829d9;border-radius:14px;font:11px monospace;pointer-events:none;white-space:nowrap;display:flex;align-items:center;gap:7px;max-width:86%;padding:2px 10px 2px 2px';
  const quality = document.createElement('button');
  quality.id = 'vQuality';
  quality.type = 'button';
  quality.style.cssText =
    'padding:3px 10px;color:#ffe2a1;border-radius:14px;background:#122937;border:1px solid #c8a66a;cursor:pointer;pointer-events:auto;font:bold 11px/16px system-ui;min-width:74px';
  const hud = document.createElement('output');
  hud.id = 'vGpu';
  hud.style.cssText = 'overflow:hidden;text-overflow:ellipsis;padding:2px 0 2px 6px';
  if (measure) hud.style.whiteSpace = 'pre-line';
  controls.append(quality, hud);
  quality.hidden = true;
  input.before(controls);
  hud.textContent = deep ? 'Đang thắp đèn trạm nghe…' : 'Đang bơm căng khí cầu…';
  const scene = new T.Scene(),
    cam = new T.PerspectiveCamera(55, 1, 0.17, 1100);
  scene.fog = new T.FogExp2(deep ? 0x086081 : 0xffefd9, deep ? 0.0175 : 0.0049);
  const key = new T.DirectionalLight(0xffffff, 2.4);
  key.position.set(...(deep ? [-18, 60, 18] : [55, 75, -36]));
  const hemi = new T.HemisphereLight(0xfff6eb, 0x89839c, 1.8),
    fill = new T.DirectionalLight(deep ? 0x4bedff : 0xffdfa4, 0.97);
  fill.position.set(-25, 28, 60);
  scene.add(hemi, key, key.target, fill);
  renderer.toneMapping = T.ACESFilmicToneMapping;
  const wave = new T.PointLight(0x42ffec, 30, 9, 1.6);
  if (deep) {
    wave.position.set(0, 11, 3.8);
    scene.add(wave);
  }
  renderer.shadowMap.enabled = high;
  renderer.shadowMap.type = T.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  key.castShadow = high;
  Object.assign(key.shadow.camera, { left: -47, right: 47, bottom: -38, top: 56, near: 1, far: 215 });
  key.shadow.camera.updateProjectionMatrix();
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.normalBias = 0.077;
  key.shadow.bias = -0.00021;
  // Hai vệt phản sáng trên đồng thau, tạo ngay trên máy.
  const env = new Uint8Array(128 * 64 * 4);
  for (let y = 0; y < 64; y++)
    for (let x = 0; x < 128; x++) {
      const k = (y / 64) ** 1.5;
      const rim = y > 23 && y < 37 && x % 34 < 9;
      env.set(
        rim ? [255, 246, 213, 255] : [32 + 172 * k, 43 + 186 * k, 62 + 187 * k, 255],
        4 * (y * 128 + x),
      );
    }
  const map = new T.DataTexture(env, 128, 64);
  map.mapping = T.EquirectangularReflectionMapping;
  map.needsUpdate = true;
  scene.environment = map;
  let composer, bloom, world, decor, guide, life, detail, tour;
  let ready = false,
    disposed = false,
    shown = false,
    mode = '',
    time = 0,
    w = 0,
    h = 0,
    dpr = 0,
    last = 0,
    frames = 0;
  const levels = ['Nét', 'Siêu nét', 'Mượt'];
  let preset = 0;
  try {
    if (!measure) preset = Math.max(0, levels.indexOf(localStorage.getItem('vinh:do-net')));
  } catch {}
  function resize(width = input.clientWidth, height = input.clientHeight) {
    w = width;
    h = height;
    dpr = devicePixelRatio;
    if (!w || !h) return;
    const scale = preset === 1 ? 2 : preset === 2 ? 0.8 : lite ? 1 : Math.min(1.5, Math.max(dpr, 1));
    const budget = lite ? (preset === 1 ? 1450000 : 860000) : preset === 1 ? 3550000 : 2400000;
    renderer.setPixelRatio(
      Math.min(scale, Math.sqrt(budget / (w * h)), renderer.capabilities.maxTextureSize / Math.max(w, h)),
    );
    renderer.setSize(w, h, false);
    composer?.setSize(canvas.width, canvas.height);
    cam.aspect = w / h;
    cam.fov = 55 + T.MathUtils.clamp((1.25 - cam.aspect) * 1.4, 0, 1) * 32;
    // Khung dọc chừa chỗ cho đài đo gió và đàn sứa bên trái.
    if (cam.aspect < 0.84) cam.setViewOffset(w, h, -w * (deep ? 0.055 : 0.127), 0, w, h);
    else cam.clearViewOffset();
    cam.updateProjectionMatrix();
    quality.textContent = levels[preset] + ' ↻';
    quality.title = canvas.width + ' × ' + canvas.height + ' · Chuyển sang ' + levels[(preset + 1) % 3];
    quality.hidden = false;
  }
  quality.onclick = () => {
    preset = (preset + 1) % 3;
    try {
      if (!measure) localStorage.setItem('vinh:do-net', levels[preset]);
    } catch {}
    resize();
    input.focus({ preventScroll: true });
  };
  function lighting(m) {
    mode = m;
    const night = m === 'dem',
      day = m === 'chieu';
    renderer.shadowMap.needsUpdate = true;
    scene.environmentIntensity = night ? 0.11 : deep ? 0.36 : 0.5;
    renderer.toneMappingExposure = night ? 1.11 : day ? 1.06 : deep ? 1.1 : 0.93;
    scene.fog.color.set(
      deep ? (night ? 0x102048 : day ? 0x147b8a : 0x053958) : night ? 0x463667 : day ? 0xb0daff : 0x93b9db,
    );
    key.color.set(deep ? 0x9cfff7 : night ? 0x95afff : day ? 0xfff3e0 : 0xffddaa);
    key.intensity = night ? 0.76 : deep ? 2.2 : day ? 2.75 : 2.46;
    hemi.color.set(deep ? 0x79f5ff : night ? 0x8b9dff : 0xfff5e6);
    hemi.groundColor.set(deep ? 0x14204f : night ? 0x483267 : 0xad97a2);
    hemi.intensity = night ? 0.67 : deep ? 1.57 : 1.81;
    fill.intensity = night ? 0.32 : deep ? 0.52 : 0.79;
    if (bloom) {
      bloom.threshold = night ? 0.79 : deep ? 0.86 : 1.42;
      bloom.strength = night ? 0.42 : deep ? 0.49 : 0.18;
    }
  }
  const wait = async () => {
    await new Promise(requestAnimationFrame);
    signal.throwIfAborted();
  };
  async function setup() {
    await wait();
    world = deep ? taoBien(scene, lite) : taoKhongTrung(scene, lite);
    await wait();
    decor = deep ? taoChuong(scene, lite) : taoThanh(scene, lite);
    hud.textContent = deep ? 'Đang gọi đàn sứa…' : 'Đang mở cổng gió…';
    await wait();
    life = deep ? taoDanBoi(scene, lite) : taoNhan(scene, lite);
    detail = deep ? taoRan(scene, lite) : taoTauBay(scene, lite);
    guide = taoMoc(scene, deep, lite);
    if (high && renderer.extensions.has('EXT_color_buffer_float')) {
      const target = new T.WebGLRenderTarget(1, 1, { type: T.HalfFloatType, samples: 4, resolveDepthBuffer: false });
      composer = new EffectComposer(renderer, target);
      composer.addPass(new RenderPass(scene, cam));
      bloom = new UnrealBloomPass(new T.Vector2(1, 1), 0.29, 0.4, 1.05);
      composer.addPass(bloom);
      composer.addPass(new OutputPass());
    }
    await wait();
    if (renderer.extensions.has('KHR_parallel_shader_compile')) {
      const previous = renderer.getRenderTarget();
      let compiling;
      try {
        if (composer) renderer.setRenderTarget(composer.readBuffer);
        compiling = renderer.compileAsync(scene, cam);
      } finally {
        renderer.setRenderTarget(previous);
      }
      await compiling;
      signal.throwIfAborted();
    }
    resize();
    ready = true;
    if (params.has('thamquan')) {
      if (params.has('dem') || params.has('ngay')) bay.querySelector('#vTime').click();
      if (params.has('ngay')) bay.querySelector('#vTime').click();
      tour = taoHanhTrinh(bay, signal, deep);
    }
  }
  function dispose() {
    if (disposed) return;
    disposed = true;
    ready = false;
    controls.remove();
    canvas.remove();
    composer?.passes.forEach((p) => p.dispose?.());
    composer?.dispose();
    const free = new Set([map]);
    scene.traverse((o) => {
      if (o.geometry) free.add(o.geometry);
      if (o.isInstancedMesh) free.add(o);
      if (o.material)
        for (const m of [o.material].flat()) {
          free.add(m);
          if (m.map) free.add(m.map);
        }
    });
    free.forEach((o) => o.dispose());
    key.shadow.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
  }
  signal.addEventListener('abort', dispose, { once: true });
  function fail(e) {
    if (!signal.aborted) {
      console.warn('Hải trình HD', e);
      dispose();
    }
  }
  setup().catch(fail);
  const blocks = deep
    ? [
        [-12, 3, 2.4, 20, 0, false, 0.18],
        [12, 3, 2.4, 20, 0, false, 0.18],
        [0, 3, 4.2, 20.5, 13.8, false, 0],
      ]
    : [
        [-21, -4, 10.5, 18, 3, true],
        [-23, -65, 12, 25, 10, true],
        [32, -47, 10.6, 18, 3, true],
      ];
  return {
    get land() {
      return ready ? blocks : null;
    },
    draw(camera, dt, m, progress, viewport, challenge) {
      if (!ready) return false;
      try {
        if (w !== viewport.w || h !== viewport.h || dpr !== devicePixelRatio) resize(viewport.w, viewport.h);
        if (m !== mode) lighting(m);
        time += dt;
        cam.position.copy(camera.position);
        cam.quaternion.copy(camera.quaternion);
        if (tour && !tour(cam, dt)) tour = null;
        cam.updateMatrixWorld();
        const night = mode === 'dem';
        world(time, mode, cam);
        if (deep)
          wave.intensity =
            27 +
            8 * Math.sin(time * 1.7) +
            (challenge.echo >= 0 ? 64 * Math.sin(Math.PI * Math.min(1, challenge.echo)) : 0);
        decor(time, night, progress, challenge.echo);
        life(time, night, progress === 2);
        detail(time, night);
        guide(time, night, marker, marker.parent !== actors, challenge);
        const display = !measure && bay.classList.contains('clear') ? 'none' : 'flex';
        if (controls.style.display !== display) controls.style.display = display;
        if (composer) composer.render(dt);
        else renderer.render(scene, cam);
        const now = performance.now();
        if (!shown) {
          if (doSangKhung(canvas) < 1) {
            composer?.passes.forEach((p) => p.dispose?.());
            composer?.dispose();
            composer = null;
            bloom = null;
            renderer.render(scene, cam);
            if (doSangKhung(canvas) < 1) throw Error('Khung hình đen');
          }
          shown = true;
          input.before(canvas);
          last = now;
          hud.textContent = (deep ? 'Vực sâu' : 'Thành mây') + ' HD · ' + card.gon;
        }
        frames++;
        if (now - last >= 1000) {
          hud.textContent =
            Math.round((frames * 1000) / (now - last)) +
            ' FPS · ' +
            card.gon +
            (measure ? '\n' + level + ' · ' + canvas.width + '×' + canvas.height : '');
          last = now;
          frames = 0;
        }
        return true;
      } catch (e) {
        fail(e);
        return false;
      }
    },
  };
};
