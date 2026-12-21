// Mẫu đồ họa cao: Vịnh Mưa Ngược. Ghép mọi phần thành một cảnh, điều khiển, ba kiểu ánh sáng.
import * as THREE from 'three';
import { CHUNG, caiSuongMu, ganChungChoCanh, taoNgauNhien, gopHinh } from './chung.js';
import { taoThongSoCot, taoCotDa, taoChatLieuDa, taoTangDa, banKinhCot } from './da.js';
import { taoMauCay, trongCay, taoChatLieuLa, taoChatLieuVo, taoDayLeo } from './cay.js';
import {
  taoMatNuoc,
  taoVongBot,
  taoBotTron,
  taoThac,
  taoCotNuocNguoc,
  taoMuaNguoc,
  taoHoiSuong,
} from './nuoc.js';
import { taoThap, taoCau, taoDaoNoi, taoTinhThe } from './kien-truc.js';
import { taoTroi, chupMoiTruong } from './troi.js';
import { taoDanChim } from './chim.js';
import { taoNenTinh } from './nen-tinh.js';
import { taoHauKy } from './hau-ky.js';
import anhMayUrl from '../tai-nguyen/may.js';
import { tenCard, doSangKhung } from './chan-doan.js';

caiSuongMu();

window.taoVinhCao = function (input, low, signal, actors, marker) {
  const params = new URLSearchParams(location.search);
  const measure = params.has('do');
  // Thu nhỏ cửa sổ trên laptop chỉ chuyển sang Vừa, không dùng cấu hình điện thoại.
  const requested = params.get('cl');
  const defaults = matchMedia('(pointer:coarse)').matches ? 'thap' : low ? 'vua' : 'cao';
  const chatLuong = ['thap', 'vua', 'cao'].includes(requested) ? requested : defaults;
  const mobile = chatLuong === 'thap',
    CAO = chatLuong === 'cao';
  const adaptive = !params.has('codinh') && ((mobile && !measure) || params.has('tuchinh'));
  const renderer = new THREE.WebGLRenderer({ powerPreference: 'high-performance' });
  let ready = false,
    width = 0,
    height = 0,
    rocks = [],
    checked = false;
  renderer.shadowMap.autoUpdate = false;
  const canvas = renderer.domElement,
    hud = document.createElement('output');
  canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
  const controls = document.createElement('div');
  controls.style.cssText =
    'position:absolute;bottom:9px;left:50%;transform:translateX(-50%);z-index:8;color:#fffbec;background:#071829c9;border-radius:14px;font:11px monospace;pointer-events:none;white-space:nowrap;display:flex;align-items:center;gap:7px;max-width:85%;padding-right:11px';
  const quality = document.createElement('button');
  quality.id = 'vQuality';
  quality.type = 'button';
  quality.style.cssText =
    'padding:3px 10px;color:#ffe2a1;border-radius:14px;background:#122937;border:1px solid #c8a66a;cursor:pointer;font:bold 11px/16px system-ui;min-width:74px';
  quality.hidden = true;
  hud.id = 'vGpu';
  hud.style.cssText = 'padding:2px 0 2px 8px;overflow:hidden;text-overflow:ellipsis';
  if (measure) {
    controls.style.width = 'max-content';
    hud.style.whiteSpace = 'pre-line';
    hud.style.lineHeight = '1.35';
    hud.style.overflowWrap = 'anywhere';
  }
  controls.append(quality, hud);
  input.before(controls);
  const tienDo = (t) => (hud.textContent = 'Vịnh HD · ' + t);
  const nghi = async () => {
    await new Promise(requestAnimationFrame);
    signal.throwIfAborted();
  };

  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  const card = tenCard(renderer);
  const canh = new THREE.Scene();
  canh.fog = new THREE.FogExp2(0x8899aa, 0.002);
  const camera = new THREE.PerspectiveCamera(48, innerWidth / innerHeight, 0.5, 9000);
  camera.position.set(6, 8, 78);
  camera.layers.enable(1);
  const nen = taoNenTinh(renderer, canh, camera);
  function rieng(o) {
    o.traverse((m) => m.layers.set(1));
    return o;
  }
  // ---------- Ánh sáng ----------
  const nang = new THREE.DirectionalLight(0xffffff, 3);
  nang.castShadow = true;
  nang.shadow.mapSize.setScalar(mobile ? 1024 : 2048);
  nang.shadow.bias = -0.00025;
  nang.shadow.normalBias = 0.35;
  nang.shadow.radius = 2.5;
  canh.add(nang, nang.target);
  const troiSang = new THREE.HemisphereLight(0x9ab4d0, 0x1c2622, 0.25);
  canh.add(troiSang);

  // Khung bóng đổ ôm vừa vùng quan trọng (nhìn từ hướng nắng).
  function datKhungBong(dir) {
    const tam = new THREE.Vector3(-5, 30, -100);
    nang.position.copy(tam).addScaledVector(dir, 700);
    nang.target.position.copy(tam);
    nang.target.updateMatrixWorld();
    nang.updateMatrixWorld();
    const cam = nang.shadow.camera;
    const nhin = new THREE.Matrix4().lookAt(nang.position, tam, new THREE.Vector3(0, 1, 0));
    const nguoc = nhin.clone().invert();
    let x0 = 1e9,
      x1 = -1e9,
      y0 = 1e9,
      y1 = -1e9;
    for (const x of [-175, 175])
      for (const y of [-5, 140])
        for (const z of [-300, 95]) {
          const p = new THREE.Vector3(x, y, z).sub(nang.position).applyMatrix4(nguoc);
          x0 = Math.min(x0, p.x);
          x1 = Math.max(x1, p.x);
          y0 = Math.min(y0, p.y);
          y1 = Math.max(y1, p.y);
        }
    cam.left = x0;
    cam.right = x1;
    cam.bottom = y0;
    cam.top = y1;
    cam.near = 100;
    cam.far = 1500;
    cam.updateProjectionMatrix();
  }

  // ---------- Ba kiểu ánh sáng ----------
  const huongTu = (phuongVi, doCao) => {
    const a = THREE.MathUtils.degToRad(phuongVi),
      e = THREE.MathUtils.degToRad(doCao);
    return new THREE.Vector3(
      Math.sin(a) * Math.cos(e),
      Math.sin(e),
      -Math.cos(a) * Math.cos(e),
    ).normalize();
  };
  const CHE_DO = {
    hoangHon: {
      ten: 'Hoàng hôn',
      mt: huongTu(-24, 7.5),
      mauNang: [1.0, 0.56, 0.3],
      nang: 4.2,
      troiSang: 0.18,
      troi: {
        turbidity: 10,
        rayleigh: 3.6,
        mieCoefficient: 0.008,
        mieDirectionalG: 0.9,
        cloudCoverage: 0.55,
        cloudDensity: 0.6,
        cloudElevation: 0.6,
      },
      phoiSang: 0.6,
      suong: 0.00104,
      suongGiam: 0.008,
      tia: 0.45,
      nguongTia: 2.2,
      moiTruong: 1.15,
      mauDuoi: 0x1c1512,
      dem: 0,
      mauSuongMo: 0xffd9c2,
      bloom: 0.36,
    },
    chieu: {
      ten: 'Chiều',
      mt: huongTu(112, 27),
      mauNang: [1.0, 0.9, 0.78],
      nang: 3.6,
      troiSang: 0.2,
      troi: {
        turbidity: 3.2,
        rayleigh: 1.4,
        mieCoefficient: 0.004,
        mieDirectionalG: 0.8,
        cloudCoverage: 0.5,
        cloudDensity: 0.5,
        cloudElevation: 0.45,
      },
      phoiSang: 0.36,
      suong: 0.00062,
      suongGiam: 0.008,
      tia: 0.0,
      nguongTia: 3.0,
      moiTruong: 0.8,
      mauDuoi: 0x18252a,
      dem: 0,
      mauSuongMo: 0xf2f6fa,
      bloom: 0.32,
    },
    dem: {
      ten: 'Đêm trăng',
      mt: huongTu(-28, 26),
      mauNang: [0.5, 0.62, 1.0],
      nang: 0.55,
      troiSang: 0.08,
      troi: null,
      phoiSang: 0.95,
      suong: 0.0014,
      suongGiam: 0.009,
      tia: 0.35,
      nguongTia: 1.2,
      moiTruong: 1.6,
      mauDuoi: 0x020406,
      dem: 1,
      mauSuongMo: 0x3a4a63,
      bloom: 0.9,
    },
  };

  // ---------- Dựng cảnh ----------
  const dsCapNhat = [];
  let nuoc,
    troi,
    hauKy,
    pmrem,
    envHienTai = null,
    suongMo,
    muaN,
    thap,
    cau,
    tinhThe,
    chim,
    denDem = [];
  const anhMay = new THREE.TextureLoader().load(anhMayUrl);
  anhMay.colorSpace = THREE.SRGBColorSpace;

  async function dung() {
    const nn = taoNgauNhien(2026);
    tienDo('Đang dựng bầu trời…', 0.04);
    await nghi();
    troi = taoTroi();
    troi.troiNgay.renderOrder = troi.troiDem.renderOrder = -1000;
    canh.add(troi.troiNgay, troi.troiDem);
    pmrem = new THREE.PMREMGenerator(renderer);

    tienDo('Đang tạc các cột đá vôi…', 0.1);
    await nghi();
    const daMat = taoChatLieuDa();
    const COT = [
      // gần (chi tiết cao)
      { x: -80, z: -28, r0: 24, cao: 70, hat: 11 },
      { x: -124, z: -118, r0: 21, cao: 98, hat: 12 },
      { x: 98, z: -58, r0: 25, cao: 86, hat: 13 },
      { x: 80, z: 26, r0: 12, cao: 34, hat: 14 },
      { x: -62, z: -184, r0: 17, cao: 66, hat: 15 },
      { x: 60, z: -188, r0: 16, cao: 58, hat: 16 },
      { x: -158, z: 8, r0: 16, cao: 50, hat: 17 },
      { x: 140, z: -150, r0: 22, cao: 112, hat: 18 },
      { x: 42, z: -36, r0: 12.5, cao: 6, hat: 19, chop: 0.14, phinh: 0.02, laDaoThap: true },
      { x: -28, z: 30, r0: 5.5, cao: 5, hat: 20, chop: 0.3 },
      // xa
      { x: 92, z: -440, r0: 30, cao: 125, hat: 31, chiTiet: false },
      { x: 232, z: -400, r0: 32, cao: 140, hat: 32, chiTiet: false },
      { x: -212, z: -470, r0: 30, cao: 135, hat: 33, chiTiet: false },
      { x: -330, z: -350, r0: 36, cao: 160, hat: 34, chiTiet: false },
      { x: 330, z: -330, r0: 30, cao: 120, hat: 35, chiTiet: false },
      { x: -120, z: -760, r0: 40, cao: 170, hat: 36, chiTiet: false },
      { x: 150, z: -820, r0: 45, cao: 190, hat: 37, chiTiet: false },
      { x: -420, z: -700, r0: 40, cao: 150, hat: 38, chiTiet: false },
      { x: 420, z: -760, r0: 38, cao: 160, hat: 39, chiTiet: false },
      { x: 20, z: -1080, r0: 50, cao: 210, hat: 40, chiTiet: false },
      { x: -600, z: -1500, r0: 60, cao: 230, hat: 41, chiTiet: false },
      { x: 320, z: -1600, r0: 70, cao: 260, hat: 42, chiTiet: false },
      { x: -260, z: -1950, r0: 70, cao: 250, hat: 43, chiTiet: false },
      { x: 720, z: -1400, r0: 60, cao: 200, hat: 44, chiTiet: false },
    ].map(taoThongSoCot);
    const viTriCay = { tan: [], tung: [], bui: [] };
    const diemDayLeo = [];
    let i = 0;
    rocks = COT.map((c) => [c.x - 6, c.z - 38, c.r0, c.cao - 2.8, -5, false, 0.18]);
    for (const c of COT) {
      const { hinh, dinh, mep } = taoCotDa(c);
      const m = new THREE.Mesh(hinh, daMat);
      m.castShadow = c.chiTiet !== false;
      m.receiveShadow = true;
      nen.add(m);
      if (c.cao > 10) canh.add(rieng(taoVongBot(c, c.r0 * 0.28 + 2)));
      else canh.add(rieng(taoVongBot(c, 3)));
      // trồng cây trên đỉnh và gờ
      const xa = c.chiTiet === false;
      const kc = xa ? 15 : 5.2;
      const chon = [];
      const ds = dinh.slice().sort(() => nn() - 0.5);
      for (const d of ds) {
        if (c.laDaoThap && Math.hypot(d[0] - c.x, d[2] - c.z) < 9.5) continue;
        if (chon.every((o) => Math.hypot(o[0] - d[0], o[2] - d[2]) > kc * (o[1] > c.cao - 2 ? 1 : 1.4)))
          chon.push(d);
        if (chon.length > (xa ? 26 : 90)) break;
      }
      const sacCot = nn.khoang(0.2, 0.3);
      for (const d of chon) {
        const r = nn();
        const kieu = c.cao < 10 ? 'bui' : r < 0.55 ? 'tan' : r < 0.8 ? 'tung' : 'bui';
        const thu = d[1] < c.cao - 3 ? 'bui' : kieu;
        viTriCay[thu].push({
          x: d[0],
          y: d[1] - 0.3,
          z: d[2],
          xoay: nn() * 6.28,
          co: (xa ? nn.khoang(2.1, 2.9) : nn.khoang(0.75, 1.35)) * (thu === 'bui' ? 1.1 : 1),
          nghieng: [nn.khoang(-0.12, 0.12), nn.khoang(-0.12, 0.12)],
          sac: nn() < 0.06 ? nn.khoang(0.05, 0.1) : sacCot + nn.khoang(-0.03, 0.03),
          dam: nn.khoang(0.25, 0.5),
          sang: nn.khoang(0.62, 0.8),
        });
      }
      if (!xa) {
        for (const d of mep) if (nn() < (c.cao > 30 ? 0.06 : 0.03)) diemDayLeo.push(d);
      }
      i++;
      if (i % 3 === 0) {
        tienDo('Đang tạc các cột đá vôi… ' + i + '/' + COT.length, 0.1 + (0.35 * i) / COT.length);
        await nghi();
      }
    }
    const thongSo = Object.fromEntries(COT.map((c) => [c.hat, c]));

    tienDo('Đang dựng đảo nổi và cột nước chảy ngược…', 0.48);
    await nghi();
    const dao = taoDaoNoi(-22, 94, -238, 30, 46);
    const meshDao = new THREE.Mesh(dao.hinh, daMat);
    meshDao.castShadow = meshDao.receiveShadow = true;
    nen.add(meshDao);
    {
      const chon = [];
      for (const d of dao.dinh.slice().sort(() => nn() - 0.5)) {
        if (chon.every((o) => Math.hypot(o[0] - d[0], o[2] - d[2]) > 5.5)) chon.push(d);
        if (chon.length > 34) break;
      }
      for (const d of chon) {
        const r = nn();
        viTriCay[r < 0.6 ? 'tan' : r < 0.8 ? 'tung' : 'bui'].push({
          x: d[0],
          y: d[1] - 0.3,
          z: d[2],
          xoay: nn() * 6.28,
          co: nn.khoang(0.8, 1.3),
          sac: nn.khoang(0.24, 0.32),
          dam: nn.khoang(0.3, 0.5),
          sang: nn.khoang(0.65, 0.8),
        });
      }
      for (const d of dao.mep) if (nn() < 0.25) diemDayLeo.push(d);
    }
    const cotNuoc = taoCotNuocNguoc(-22, -238, 50);
    canh.add(cotNuoc);
    canh.add(rieng(taoBotTron(-22, -238, 3, 16)));

    tienDo('Đang trồng cây và dây leo…', 0.56);
    await nghi();
    const matLa = taoChatLieuLa(),
      matVo = taoChatLieuVo();
    const matDo = mobile ? 0.6 : CAO ? 1 : 0.8;
    for (const kieu of ['tan', 'tung', 'bui']) {
      const ds = viTriCay[kieu];
      const nua = Math.ceil(ds.length / 2);
      [ds.slice(0, nua), ds.slice(nua)].forEach((phan, k) => {
        if (!phan.length) return;
        // Tách theo cụm để bỏ cả cụm ngoài khung và giữ gió cho cây gần.
        const cum = new Map();
        for (const tree of phan) {
          const cell = Math.floor(tree.x / 86) + ',' + Math.floor(tree.z / 86);
          if (!cum.has(cell)) cum.set(cell, []);
          cum.get(cell).push(tree);
        }
        const seed = 100 + k * 7 + kieu.length;
        const mau = taoMauCay(kieu, seed, matDo);
        const xa = taoMauCay(kieu, seed, matDo * 0.63, true);
        for (const trees of cum.values()) {
          const distant = trees.every((t) => t.z < -360);
          nen.add(trongCay(distant ? xa : mau, trees, matLa, matVo));
        }
      });
    }
    const dayLeo = new THREE.Mesh(taoDayLeo(diemDayLeo), matLa);
    dayLeo.castShadow = true;
    dayLeo.receiveShadow = true;
    dayLeo.customDepthMaterial = new THREE.MeshDepthMaterial({
      depthPacking: THREE.RGBADepthPacking,
      map: matLa.map,
      alphaTest: 0.5,
      side: THREE.DoubleSide,
    });
    canh.add(dayLeo);

    tienDo('Đang xây tháp giả kim…', 0.64);
    await nghi();
    const cotThap = thongSo[19];
    const huongNhin = Math.atan2(camera.position.z - cotThap.z, camera.position.x - cotThap.x);
    thap = taoThap(cotThap.x, cotThap.cao + 0.6, cotThap.z, huongNhin);
    nen.add(thap);
    dsCapNhat.push((t) => thap.userData.capNhat(t));
    // bến gỗ nhỏ + bậc đá xuống nước
    {
      const go = new THREE.MeshStandardMaterial({ color: 0x5a3e2a, roughness: 0.85 });
      const a = huongNhin - 0.5;
      const ben = new THREE.Group();
      for (let k = 0; k < 9; k++) {
        const van = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.18, 0.55), go);
        van.position.set(0, 0.9, k * 0.62);
        van.rotation.z = (nn() - 0.5) * 0.04;
        van.castShadow = van.receiveShadow = true;
        ben.add(van);
      }
      for (const s of [-1, 1])
        for (let k = 0; k < 3; k++) {
          const coc = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 3.2, 8), go);
          coc.position.set(s * 1.5, -0.6, k * 2.4 + 0.2);
          coc.castShadow = true;
          ben.add(coc);
        }
      const denBen = new THREE.Mesh(
        new THREE.SphereGeometry(0.22, 12, 8),
        new THREE.MeshBasicMaterial({ color: new THREE.Color(1, 0.62, 0.3) }),
      );
      denBen.position.set(1.5, 1.9, 5.0);
      denBen.userData.denLong = true;
      ben.add(denBen);
      const r = banKinhCot(cotThap, a, 0.5).r;
      ben.position.set(cotThap.x + Math.cos(a) * (r - 1), 0, cotThap.z + Math.sin(a) * (r - 1));
      ben.rotation.y = Math.PI / 2 - a;
      nen.add(ben);
    }
    for (const k of [0]) {
      const a = huongNhin + (k ? 0.7 : -0.7);
      const den = new THREE.PointLight(0xffa860, 0, 26, 1.6);
      den.position.set(
        cotThap.x + Math.cos(a) * 9.5,
        cotThap.cao + 8 + k * 6,
        cotThap.z + Math.sin(a) * 9.5,
      );
      canh.add(den);
      denDem.push([den, 160]);
    }

    tienDo('Đang xây cầu đá…', 0.7);
    await nghi();
    cau = taoCau({ z: -186, x0: -50, x1: 50, ySan: 33, cacTru: [-26, 0, 25] });
    nen.add(cau);
    for (const x of [4]) {
      const den = new THREE.PointLight(0xffa860, 0, 40, 1.6);
      den.position.set(x, 37, -186);
      canh.add(den);
      denDem.push([den, 220]);
    }

    tienDo('Đang làm nước, thác và mưa ngược…', 0.76);
    await nghi();
    nuoc = taoMatNuoc(chatLuong);
    nuoc.renderOrder = -900;
    // Khi dừng bay, giữ ảnh phản chiếu giữa các lần cập nhật. Sóng vẫn chạy mỗi khung.
    const reflect = nuoc.onBeforeRender,
      lastPos = new THREE.Vector3(),
      lastRot = new THREE.Quaternion();
    let next = 0,
      skipped = false;
    nuoc.onBeforeRender = function (...args) {
      const turn = camera.quaternion.angleTo(lastRot);
      const travel = camera.position.distanceToSquared(lastPos);
      if (checked && tCanh < next && turn < 0.002 && travel < 0.035) return;
      // Khi bay, ảnh phản chiếu vẫn chiếu theo tọa độ thế giới. Cho phép
      // giữ lại tối đa một khung, trừ cú xoay nhanh hay dịch chuyển xa.
      if (checked && !skipped && preset !== 1 && turn < 0.08 && travel < 16 && tCanh < next) {
        skipped = true;
        return;
      }
      skipped = false;
      lastPos.copy(camera.position);
      lastRot.copy(camera.quaternion);
      next = tCanh + (preset === 2 ? 0.46 : 0.28);
      nen.reflect(() => reflect.apply(this, args));
    };
    canh.add(nuoc);
    // thác trên cột đá bên trái
    const cA = thongSo[11];
    const goc = 0.62,
      yThac = 56;
    const rr = banKinhCot(cA, goc, yThac).r - 1.6;
    const lechX = cA.ngaX * Math.pow(yThac / cA.cao, 2) * cA.r0 * 2.2,
      lechZ = cA.ngaZ * Math.pow(yThac / cA.cao, 2) * cA.r0 * 2.2;
    const thac = taoThac({
      x: cA.x + lechX + Math.cos(goc) * rr,
      z: cA.z + lechZ + Math.sin(goc) * rr,
      dinh: yThac,
      huong: goc,
      rong0: 5.5,
      rong1: 12,
    });
    canh.add(thac.mesh);
    canh.add(rieng(taoBotTron(thac.chan.x, thac.chan.z, 0, 14)));
    muaN = taoMuaNguoc(mobile ? 900 : CAO ? 3000 : 1800, mobile ? 1300 : CAO ? 4500 : 2600);
    canh.add(rieng(muaN.mua), rieng(muaN.gon));

    tienDo('Đang thả tinh thể, đá ven bờ, chim…', 0.84);
    await nghi();
    tinhThe = taoTinhThe(6, 8.8, 30);
    canh.add(tinhThe);
    dsCapNhat.push((t) => tinhThe.userData.capNhat(t));
    const tang = [
      [-36, 0, 46, 5.5],
      [-46, 0, 34, 3.2],
      [-30, 0.2, 57, 2.4],
      [24, 0, 30, 3.0],
      [11, 0, 26, 1.6],
      [20, 0, 17, 2.1],
      [33, 0.3, 62, 3.4],
      [-62, 0, 6, 4.5],
      [58, 0, -12, 3.6],
      [-16, 0, -60, 2.2],
      [-6, 0, -238, 4.0],
    ].map(([x, y, z, r], k) => taoTangDa(x, y, z, r, k * 3.1 + 1));
    const meshTang = new THREE.Mesh(gopHinh(tang), daMat);
    meshTang.castShadow = meshTang.receiveShadow = true;
    nen.add(meshTang);
    chim = taoDanChim(new THREE.Vector3(-22, 112, -238));
    canh.add(rieng(chim));
    dsCapNhat.push((t) => chim.userData.capNhat(t));

    // hơi sương: chân thác, chân cột nước, các lớp mù giữa các dãy đá xa, khói ống khói tháp
    const diemSuong = [];
    for (let k = 0; k < 9; k++)
      diemSuong.push({
        x: thac.chan.x + nn.khoang(-10, 10),
        y: nn.khoang(2, 9),
        z: thac.chan.z + nn.khoang(-8, 8),
        co: nn.khoang(16, 30),
        do: 0.5,
        det: 0.7,
      });
    for (let k = 0; k < 8; k++)
      diemSuong.push({
        x: -22 + nn.khoang(-12, 12),
        y: nn.khoang(2, 12),
        z: -238 + nn.khoang(-12, 12),
        co: nn.khoang(18, 30),
        do: 0.42,
        det: 0.7,
      });
    for (let k = 0; k < 18; k++)
      diemSuong.push({
        x: nn.khoang(-420, 420),
        y: nn.khoang(6, 26),
        z: nn.khoang(-700, -300),
        co: nn.khoang(160, 320),
        do: 0.32,
        det: 0.22,
      });
    for (let k = 0; k < 8; k++)
      diemSuong.push({
        x: nn.khoang(-200, 200),
        y: nn.khoang(3, 10),
        z: nn.khoang(-260, -120),
        co: nn.khoang(60, 120),
        do: 0.22,
        det: 0.25,
      });
    suongMo = taoHoiSuong(anhMay, diemSuong);
    canh.add(rieng(suongMo));
    dsCapNhat.push((t) => suongMo.userData.capNhat(t));
    // khói tháp
    const khoi = [];
    const mieng = thap.userData.miengKhoi;
    for (let k = 0; k < 10; k++) {
      const s = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: anhMay,
          transparent: true,
          opacity: 0.3,
          depthWrite: false,
          color: 0xd8d2cc,
          fog: true,
        }),
      );
      s.userData.pha = k / 10;
      khoi.push(s);
      canh.add(rieng(s));
    }
    dsCapNhat.push((t) =>
      khoi.forEach((s) => {
        const f = (t * 0.06 + s.userData.pha) % 1;
        s.position.set(
          mieng.x + f * 9 + Math.sin(f * 6 + s.userData.pha * 9) * 1.2,
          mieng.y + f * 22,
          mieng.z - f * 3,
        );
        s.scale.setScalar(2 + f * 12);
        s.material.opacity = 0.32 * Math.sin(Math.PI * f) * (1 - CHUNG.uDem.value * 0.5);
      }),
    );

    tienDo('Đang chuẩn bị hậu kỳ (tia nắng, quầng sáng)…', 0.92);
    await nghi();
    hauKy = taoHauKy(renderer, canh, camera, 1, 1);
    ganChungChoCanh(canh);
    datCheDo('hoangHon');
    tienDo('Đang chuẩn bị ánh sáng và vật liệu…');
    await nghi();
    // Dùng đúng đích HDR của khung thật để không biên dịch thêm một bộ shader cho màn hình.
    if (renderer.extensions.has('KHR_parallel_shader_compile')) {
      const target = renderer.getRenderTarget();
      let compiling;
      try {
        renderer.setRenderTarget(hauKy.composer.readBuffer);
        compiling = renderer.compileAsync(canh, camera);
      } finally {
        renderer.setRenderTarget(target);
      }
      await compiling;
      signal.throwIfAborted();
    }
    return true;
  }

  // ---------- Đổi kiểu ánh sáng ----------
  let cheDo = 'hoangHon',
    lumPhiaMt = 1;
  function doMauTroi(huong, laDem) {
    // Chụp một ô nhỏ của bầu trời theo hướng cho trước để lấy màu chân trời làm màu sương.
    const rt = new THREE.WebGLRenderTarget(16, 16, { type: THREE.FloatType });
    const cs = new THREE.Scene();
    const vat = laDem ? troi.troiDem : troi.troiNgay;
    const cha = vat.parent;
    cs.add(vat);
    const cam = new THREE.PerspectiveCamera(20, 1, 1, 9000);
    cam.lookAt(huong);
    const cu = renderer.getRenderTarget();
    renderer.setRenderTarget(rt);
    renderer.render(cs, cam);
    const buf = new Float32Array(16 * 16 * 4);
    renderer.readRenderTargetPixels(rt, 0, 0, 16, 16, buf);
    renderer.setRenderTarget(cu);
    if (cha) cha.add(vat);
    rt.dispose();
    let r = 0,
      g = 0,
      b = 0;
    for (let k = 0; k < 256; k++) {
      r += buf[k * 4];
      g += buf[k * 4 + 1];
      b += buf[k * 4 + 2];
    }
    const c = new THREE.Color(r / 256, g / 256, b / 256);
    // Card nào trả số hỏng (NaN, vô cực) thì dùng màu sương dự phòng, không để hỏng lan sang cả cảnh.
    if (![c.r, c.g, c.b].every((x) => Number.isFinite(x) && x >= 0 && x < 1e4))
      return laDem ? new THREE.Color(0.02, 0.03, 0.05) : new THREE.Color(0.55, 0.5, 0.45);
    return c;
  }

  function datCheDo(ten) {
    nen.invalidate();
    cheDo = ten;
    const c = CHE_DO[ten];
    const dir = c.mt.clone();
    CHUNG.uSunDir.value.copy(dir);
    CHUNG.uSunCol.value.setRGB(...c.mauNang);
    CHUNG.uDem.value = c.dem;
    nang.color.setRGB(...c.mauNang);
    nang.intensity = c.nang;
    troiSang.intensity = c.troiSang;
    datKhungBong(dir);
    const laDem = c.dem > 0.5;
    troi.troiNgay.visible = !laDem;
    troi.troiDem.visible = laDem;
    if (!laDem) {
      const u = troi.troiNgay.material.uniforms;
      for (const [k, v] of Object.entries(c.troi)) u[k].value = v;
      u.sunPosition.value.copy(dir).multiplyScalar(1000);
      u.showSunDisc.value = 0;
    } else {
      troi.uTrang.value.copy(dir);
    }
    // màu sương lấy từ chính bầu trời (chân trời quay lưng với mặt trời và phía mặt trời)
    const sau = new THREE.Vector3(-dir.x, 0, -dir.z).normalize();
    sau.y = 0.035;
    sau.normalize();
    const phuong = Math.atan2(dir.x, -dir.z);
    const truoc1 = new THREE.Vector3(Math.sin(phuong + 0.35), 0.035, -Math.cos(phuong + 0.35)).normalize();
    const truoc2 = new THREE.Vector3(Math.sin(phuong - 0.35), 0.035, -Math.cos(phuong - 0.35)).normalize();
    const mauSau = doMauTroi(sau, laDem),
      mauTruoc = doMauTroi(truoc1, laDem).add(doMauTroi(truoc2, laDem)).multiplyScalar(0.5);
    const benh = new THREE.Vector3(dir.z, 0.035, -dir.x).normalize();
    const mauBen = doMauTroi(benh, laDem);
    canh.fog.color.copy(mauSau).lerp(mauBen, 0.5);
    canh.fog.density = c.suong;
    {
      // giới hạn độ chói phía mặt trời (tránh cả khung bị trắng xoá)
      const lum = (c) => 0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b;
      const tran = Math.max(lum(canh.fog.color) * 1.9, 1e-4);
      lumPhiaMt = lum(mauTruoc);
      if (lum(mauTruoc) > tran) mauTruoc.multiplyScalar(tran / lum(mauTruoc));
    }
    CHUNG.uSuongMtMau.value.copy(mauTruoc);
    CHUNG.uSuongMt.value.copy(dir);
    CHUNG.uSuongCao.value.set(0, c.suongGiam);
    if (!laDem) troi.troiNgay.material.uniforms.showSunDisc.value = 1;
    // ảnh môi trường
    if (envHienTai) envHienTai.dispose();
    envHienTai = chupMoiTruong(renderer, pmrem, troi, laDem, c.mauDuoi);
    canh.environment = envHienTai.texture;
    canh.environmentIntensity = c.moiTruong;
    renderer.toneMappingExposure = c.phoiSang;
    // nước
    const u = nuoc.material.uniforms;
    u.sunDirection.value.copy(dir);
    u.sunColor.value.setRGB(...c.mauNang).multiplyScalar(laDem ? 0.6 : 1.0);
    u.waterColor.value.set(laDem ? 0x01080c : ten === 'chieu' ? 0x0b3c44 : 0x062a30);
    // sương mờ, đèn đêm
    suongMo.children.forEach((s) => s.material.color.set(c.mauSuongMo));
    canh.traverse((o) => {
      if (o.userData.denLong) o.material.color.setRGB(1, 0.62, 0.3).multiplyScalar(laDem ? 6 : 1.2);
      if (o.userData.loiDen) o.material.color.setRGB(...o.userData.loiDen).multiplyScalar(laDem ? 4 : 2);
    });
    thap.userData.matDongHo.material.emissiveIntensity = laDem ? 0.9 : 0;
    denDem.forEach(([d, manh]) => {
      d.intensity = laDem ? manh : 0;
    });
    hauKy.tia.uniforms.uNguong.value = Math.max(c.nguongTia, lumPhiaMt * 1.6);
    hauKy.bloom.threshold = laDem ? 0.6 : Math.max(1.0, lumPhiaMt * 1.25);
    hauKy.tia.uniforms.uMau.value.setRGB(...c.mauNang);
    hauKy.bloom.strength = c.bloom;
    renderer.shadowMap.needsUpdate = true;
  }
  function datGocNhin() {
    const a = camera.aspect; // Cùng góc nhìn khi đổi độ nét.
    camera.fov =
      a >= 1
        ? 48
        : Math.min(78, THREE.MathUtils.radToDeg(2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(27)) / a)));
    camera.updateProjectionMatrix();
  }
  let tCanh = 0,
    frames = 0,
    start = 0,
    raw = false;
  // Tự chỉnh chỉ áp dụng cho Nét. Bấm Siêu nét hoặc Mượt để đặt cố định.
  const levels = ['Nét', 'Siêu nét', 'Mượt'];
  const scales = mobile ? [1, 0.85, 0.72, 0.6] : [1, 0.85];
  let preset = 0,
    dpr = 0,
    scaleIndex = 0,
    slowSeconds = 0,
    lightOn;
  try {
    if (!measure) preset = Math.max(0, levels.indexOf(localStorage.getItem('vinh:do-net')));
  } catch {}
  function resize(w, h) {
    if (!w || !h) return;
    checked = false;
    width = w;
    height = h;
    dpr = devicePixelRatio;
    const ultra = preset === 1,
      fast = preset === 2;
    const pixels = mobile ? (ultra ? 1600000 : 870000) : ultra ? 3600000 : 2304000;
    const normal = mobile ? 1 : Math.max(1, Math.min(dpr, 1.5));
    const desired = fast ? 0.85 : ultra ? 2 : normal * scales[scaleIndex];
    const limit = Math.max(1, Math.sqrt(pixels / (w * h)));
    const scale = Math.min(
      desired,
      limit,
      Math.sqrt(4800000 / (w * h)),
      renderer.capabilities.maxTextureSize / Math.max(w, h),
    );
    renderer.setPixelRatio(scale);
    renderer.setSize(w, h, false);
    hauKy.datKichThuoc(canvas.width, canvas.height);
    nen.resize(fast ? 0 : mobile ? 1800000 : 4400000);
    camera.aspect = w / h;
    datGocNhin();
    quality.textContent = levels[preset] + ' ↻';
    quality.title = canvas.width + ' × ' + canvas.height + ' · Chuyển sang ' + levels[(preset + 1) % 3];
    quality.setAttribute('aria-label', 'Độ nét: ' + levels[preset] + '. ' + quality.title);
    quality.hidden = false;
  }
  quality.onclick = () => {
    preset = (preset + 1) % 3;
    scaleIndex = slowSeconds = 0;
    try {
      if (!measure) localStorage.setItem('vinh:do-net', levels[preset]);
    } catch {}
    resize(width, height);
    input.focus({ preventScroll: true });
  };
  let disposed = false;
  function dispose() {
    if (disposed) return;
    disposed = true;
    ready = false;
    canvas.remove();
    controls.remove();
    nen.dispose();
    envHienTai?.dispose();
    pmrem?.dispose();
    nang.shadow.dispose();
    hauKy?.composer.passes.forEach((p) => p.dispose?.());
    hauKy?.composer.dispose();
    canh.traverse((o) => {
      o.geometry?.dispose();
      o.material?.dispose?.();
      if (o.isInstancedMesh) o.dispose();
    });
    renderer.dispose();
    renderer.forceContextLoss();
  }
  signal.addEventListener('abort', dispose, { once: true });
  dung()
    .then(() => {
      if (signal.aborted) return;
      const group = new THREE.Group();
      group.position.set(6, 2.8, 38);
      marker.visible = false;
      group.add(actors);
      canh.add(group);
      ready = true;
    })
    .catch((e) => {
      if (!signal.aborted) {
        console.warn(e);
        dispose();
      }
    });
  return {
    get land() {
      return ready ? rocks : null;
    },
    draw(cam, dt, mode) {
      if (!ready) return false;
      // Giữ số nguồn sáng cố định để tránh biên dịch lại khi nhặt mẫu.
      for (const child of tinhThe.children) {
        if (child.isLight) child.intensity = marker.parent === actors ? 60 : 0;
        else child.visible = marker.parent === actors;
      }
      if (width !== input.clientWidth || height !== input.clientHeight || dpr !== devicePixelRatio)
        resize(input.clientWidth, input.clientHeight);
      if (cheDo !== mode) {
        datCheDo(mode);
        checked = false;
      }
      camera.position.copy(cam.position).add(actors.parent.position);
      camera.quaternion.copy(cam.quaternion);
      if (lightOn !== (marker.parent === actors)) {
        nen.invalidate();
        lightOn = marker.parent === actors;
      }
      camera.updateMatrixWorld();

      tCanh += dt;
      CHUNG.uTime.value = tCanh;
      troi.uThoiGian.value = tCanh;
      nuoc.material.uniforms.time.value = tCanh * 0.6;
      troi.troiNgay.material.uniforms.time.value = tCanh;
      for (const f of dsCapNhat) f(tCanh);
      hauKy.capNhatTia(CHUNG.uSunDir.value, mobile || preset === 2 ? 0 : CHE_DO[cheDo].tia);
      hauKy.mau.uniforms.uThoiGian.value = tCanh;

      if (raw) renderer.render(canh, camera);
      else {
        nen.update(dt);
        hauKy.composer.render(dt);
      }
      if (!checked) {
        checked = true;
        if (doSangKhung(canvas) < 1) {
          nen.invalidate();
          raw = true;
          renderer.render(canh, camera);
          if (doSangKhung(canvas) < 1) {
            dispose();
            return false;
          }
        }
        if (!canvas.isConnected) input.before(canvas);
        hud.textContent = 'Vịnh HD · ' + card.gon;
        start = performance.now();
        frames = slowSeconds = 0;
        return true;
      }
      frames++;
      const now = performance.now();
      if (now - start >= 1000) {
        const fps = Math.round((frames * 1000) / (now - start));
        hud.textContent = fps + ' FPS · ' + card.gon;
        if (measure) {
          const mirror = nuoc.material.uniforms.mirrorSampler.value.image;
          const label = mobile ? 'Điện thoại' : CAO ? 'Cao' : 'Vừa';
          hud.textContent += '\n' + label + ' · ' + canvas.width + '×' + canvas.height + ' · nước ' + mirror.width;
        }
        if (adaptive && preset === 0 && scaleIndex + 1 < scales.length) {
          // Bỏ qua khựng lúc biên dịch hoặc vừa chuyển thẻ. Hạ một bậc sau hai lần đo chậm.
          const valid = !document.hidden && now - start < 2000;
          slowSeconds = valid && fps < (mobile ? 27 : 54) ? slowSeconds + 1 : 0;
          if (slowSeconds >= 2) {
            scaleIndex++;
            resize(width, height);
          }
        }
        frames = 0;
        start = now;
      }
      return true;
    },
  };
};
