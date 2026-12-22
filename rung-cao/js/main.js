import * as THREE from 'three';

import { CHUNG, caiSuongMu, ganChungChoCanh, taoNgauNhien, gopHinh } from '../../vinh-cao/js/chung.js';
import { taoChatLieuDa, taoTangDa } from '../../vinh-cao/js/da.js';
import { taoMauCay, trongCay, taoChatLieuLa, taoChatLieuVo } from '../../vinh-cao/js/cay.js';
import { taoMatNuoc, taoHoiSuong } from '../../vinh-cao/js/nuoc.js';
import { taoChatLieuDong } from '../../vinh-cao/js/kien-truc.js';
import { taoTroi, chupMoiTruong } from '../../vinh-cao/js/troi.js';
import { taoHauKy } from '../../vinh-cao/js/hau-ky.js';
import anhMayUrl from '../../vinh-cao/tai-nguyen/may.js';
import { tenCard, doSangKhung } from '../../vinh-cao/js/chan-doan.js';

import {
  RUNG,
  MUC_NUOC,
  doCao,
  kcSuoi,
  taoDat,
  taoChatLieuVoCay,
  taoDaiThu,
  taoChatLieuHoa,
  taoMauAnhDao,
  trongAnhDao,
  taoKhucGo,
  taoCanhHoaRoi,
  taoHoaTrenNuoc,
  taoDomDom,
  taoNam,
  taoChatLieuGo,
  taoDenLong,
  taoChoi,
  taoCauTreo,
  taoTinhTheHong,
  anhHoa,
} from './rung.js';

import { taoNenTinh } from '../../vinh-cao/js/nen-tinh.js';
import { taoXuongNhua } from './xuong-nhua.js';
import { taoVomRe } from './vom-re.js';
import { taoGioHoa } from './gio-hoa.js';
import { taoThamQuan } from './tham-quan.js';
import { taoSen } from './sen.js';
caiSuongMu();
window.taoRungCao = function (input, low, signal, actors, marker) {
  const params = new URLSearchParams(location.search);
  const measure = params.has('do');
  // Thu nhỏ cửa sổ trên laptop chỉ chuyển sang Vừa, không dùng cấu hình điện thoại.
  const renderer = new THREE.WebGLRenderer({ powerPreference: 'high-performance' });
  const card = tenCard(renderer);
  const tietKiem = /Intel.*(UHD|HD Graphics)/i.test(card.gon);
  const requested = params.get('cl');
  const defaults = matchMedia('(pointer:coarse)').matches ? 'thap' : low || tietKiem ? 'vua' : 'cao';
  const chatLuong = ['thap', 'vua', 'cao'].includes(requested) ? requested : defaults;
  const mobile = chatLuong === 'thap',
    CAO = chatLuong === 'cao';
  const adaptive = mobile && !measure && !params.has('codinh');
  const THAP = mobile;
  const khongKhuRangCua = THAP || (!CAO && tietKiem);

  let ready = false,
    width = 0,
    height = 0,
    checked = false;
  renderer.shadowMap.autoUpdate = false;
  const canvas = renderer.domElement,
    hud = document.createElement('output');
  canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
  const bay = input.closest('#vBay');
  const controls = document.createElement('div');
  controls.style.cssText =
    'position:absolute;bottom:9px;left:50%;transform:translateX(-50%);z-index:8;color:#fffbec;background:#071829c9;border-radius:14px;font:11px monospace;pointer-events:none;white-space:nowrap;display:flex;align-items:center;gap:7px;max-width:85%;padding-right:11px';
  const quality = document.createElement('button');
  quality.id = 'vQuality';
  quality.type = 'button';
  quality.style.cssText =
    'padding:3px 10px;color:#ffe2a1;border-radius:14px;background:#122937;border:1px solid #c8a66a;cursor:pointer;pointer-events:auto;font:bold 11px/16px system-ui;min-width:74px';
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
  const tienDo = (t) => (hud.textContent = 'Rừng HD · ' + t);
  const nghi = async () => {
    await new Promise(requestAnimationFrame);
    signal.throwIfAborted();
  };

  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const canh = new THREE.Scene();
  canh.fog = new THREE.FogExp2(0x8899aa, 0.002);
  const camera = new THREE.PerspectiveCamera(48, innerWidth / innerHeight, 0.5, 9000);
  camera.position.set(5, 7, 27);
  camera.layers.enable(1);

  let soDom = 0,
    lanDoi = 0;
  const nen = taoNenTinh(renderer, canh, camera);
  const CAM_DAU = [5, 7, 27];
  const choLop1 = (o) => {
    o.traverse((c) => c.layers.set(1));
    return o;
  };
  // Hành lang bay giữ khoảng trống phía trước vòm rễ và tinh thể.
  const duongBay = new THREE.CatmullRomCurve3(
    [
      [5, 7, 50],
      [5, 7, 27],
      [5, 10, 5],
      [5, 16, -22],
      [3, 12, -42],
      [0, 10, -65],
      [-7, 7, -80],
    ].map((p) => new THREE.Vector3(...p)),
  );
  const nang = new THREE.DirectionalLight(0xffffff, 3);
  nang.castShadow = true;
  nang.shadow.mapSize.setScalar(mobile ? 1024 : 2048);
  nang.shadow.bias = -0.00025;
  nang.shadow.normalBias = 0.35;
  nang.shadow.radius = 2.5;
  canh.add(nang, nang.target);
  const troiSang = new THREE.HemisphereLight(0x9ab4d0, 0x1c2622, 0.25);
  canh.add(troiSang);

  function datKhungBong(dir) {
    const tam = new THREE.Vector3(10, 20, -60);
    nang.position.copy(tam).addScaledVector(dir, 700);
    nang.target.position.copy(tam);
    nang.target.updateMatrixWorld();
    nang.updateMatrixWorld();
    const cam = nang.shadow.camera;
    const nguoc = new THREE.Matrix4().lookAt(nang.position, tam, new THREE.Vector3(0, 1, 0)).invert();
    let x0 = 1e9,
      x1 = -1e9,
      y0 = 1e9,
      y1 = -1e9;
    for (const x of [-100, 120])
      for (const y of [-4, 72])
        for (const z of [-215, 75]) {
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
    cam.near = 200;
    cam.far = 1300;
    cam.updateProjectionMatrix();
  }

  // ---------- Ba kiểu ánh sáng ----------
  const huongTu = (phuongVi, doCaoMt) => {
    const a = THREE.MathUtils.degToRad(phuongVi),
      e = THREE.MathUtils.degToRad(doCaoMt);
    return new THREE.Vector3(Math.sin(a) * Math.cos(e), Math.sin(e), -Math.cos(a) * Math.cos(e)).normalize();
  };
  const CHE_DO = {
    hoangHon: {
      ten: 'Bình minh',
      mt: huongTu(-18, 15),
      mauNang: [1.0, 0.6, 0.34],
      nang: 3.3,
      troiSang: 0.83,
      troi: {
        turbidity: 8,
        rayleigh: 3.0,
        mieCoefficient: 0.009,
        mieDirectionalG: 0.88,
        cloudCoverage: 0.45,
        cloudDensity: 0.55,
        cloudElevation: 0.55,
      },
      phoiSang: 0.51,
      suong: 0.0068,
      suongGiam: 0.045,
      suongNhan: 0.42,
      tia: 0.7,
      nguongTia: 2.0,
      moiTruong: 0.48,
      mauDuoi: 0x1a1410,
      dem: 0,
      mauSuongMo: 0xffd2bc,
      bloom: 0.22,
      domDom: 0.22,
      nam: 0.15,
      nen: [0.17, 0.12, 0.13],
      nuoc: 0x0b4841,
      denCau: 30,
    },
    chieu: {
      ten: 'Chiều',
      mt: huongTu(146, 39),
      mauNang: [1.0, 0.92, 0.8],
      nang: 3.2,
      troiSang: 0.48,
      troi: {
        turbidity: 3.2,
        rayleigh: 1.4,
        mieCoefficient: 0.004,
        mieDirectionalG: 0.8,
        cloudCoverage: 0.45,
        cloudDensity: 0.5,
        cloudElevation: 0.45,
      },
      phoiSang: 0.42,
      suong: 0.0046,
      suongGiam: 0.04,
      suongNhan: 0.4,
      tia: 0.25,
      nguongTia: 2.6,
      moiTruong: 0.58,
      mauDuoi: 0x1a2418,
      dem: 0,
      mauSuongMo: 0xeef2ea,
      bloom: 0.21,
      domDom: 0,
      nam: 0,
      nen: [0.2, 0.22, 0.24],
      nuoc: 0x095255,
      denCau: 22,
    },
    dem: {
      ten: 'Đêm trăng',
      mt: huongTu(-25, 34),
      mauNang: [0.5, 0.62, 1.0],
      nang: 0.85,
      troiSang: 0.31,
      troi: null,
      phoiSang: 1.66,
      suong: 0.0065,
      suongGiam: 0.05,
      suongNhan: 1.0,
      tia: 0.3,
      nguongTia: 1.2,
      moiTruong: 1.8,
      mauDuoi: 0x020406,
      dem: 1,
      mauSuongMo: 0x2c3a52,
      bloom: 0.45,
      domDom: 1,
      nam: 1,
      nen: [0.012, 0.016, 0.03],
      nuoc: 0x02070a,
      denCau: 60,
    },
  };

  // ---------- Bố cục ----------
  // Cây Mẹ (bên trái, có chòi), cây B (cuối cầu treo), các đại thụ quanh khoảng rừng, vòng đại thụ xa trong sương.
  const DAI_THU = [
    { x: 24, z: -26, r0: 6.2, cao: 36, hat: 101, soRe: 8, rePhu: 0 },
    { x: -14, z: -28, r0: 4.3, cao: 32, hat: 91, soRe: 7, rePhu: 0 },
    { ten: 'me', x: -26, z: -50, r0: 5.8, cao: 38, hat: 96, soRe: 6, rePhu: 10 },
    { ten: 'b', x: -32, z: -1, r0: 3.6, cao: 28, hat: 102, soRe: 6, rePhu: 6 },
    { x: -44, z: -36, r0: 4.1, cao: 31, hat: 103, rePhu: 6 },
    { x: -36, z: -128, r0: 4.6, cao: 36, hat: 104, rePhu: 8 },
    { x: 58, z: -112, r0: 4.2, cao: 33, hat: 105, rePhu: 6 },
    { x: 61, z: -172, r0: 5.0, cao: 38, hat: 106, rePhu: 8 },
    { x: -62, z: 22, r0: 3.4, cao: 27, hat: 107 },
    { x: 72, z: 14, r0: 3.6, cao: 29, hat: 108 },
  ];
  const XA = [];
  {
    const nn = taoNgauNhien(909);
    for (let k = 0; k < 40; k++) {
      const vong2 = k >= 16;
      const a = (vong2 ? (k - 16) / 24 + 0.02 : k / 16) * Math.PI * 2 + nn.khoang(-0.12, 0.12),
        r = vong2 ? nn.khoang(270, 420) : nn.khoang(150, 290);
      const x = 5 + Math.cos(a) * r,
        z = -60 + Math.sin(a) * r;
      if (kcSuoi(x, z) < 22 || Math.hypot(x - CAM_DAU[0], z - CAM_DAU[2]) < 90) continue;
      XA.push({ x, z, r0: nn.khoang(4, 6.5), cao: nn.khoang(30, 44), hat: 200 + k, chiTiet: false });
    }
  }
  const TINH_THE = { x: 5, z: -22 };

  // ---------- Dựng cảnh ----------
  const dsCapNhat = [];
  let nuoc,
    troi,
    hauKy,
    pmrem,
    envHienTai = null,
    suongMo,
    tinhThe,
    matNam,
    denDem = [];
  const anhMay = new THREE.TextureLoader().load(anhMayUrl);
  anhMay.colorSpace = THREE.SRGBColorSpace;

  async function dung() {
    const nn = taoNgauNhien(2026);
    const matDo = CAO ? 0.8 : THAP ? 0.44 : 0.61;
    tienDo('Đang dựng bầu trời…', 0.03);
    await nghi();
    troi = taoTroi();
    canh.add(troi.troiNgay, troi.troiDem);
    pmrem = new THREE.PMREMGenerator(renderer);

    tienDo('Đang đắp đất rừng và lòng suối…', 0.08);
    await nghi();
    nen.add(taoDat(chatLuong, DAI_THU));

    tienDo('Đang dựng các cây đại thụ…', 0.16);
    await nghi();
    const matVo = taoChatLieuVoCay({ reu: 1.0 });
    const matHoa = taoChatLieuHoa({ gio: 0.05, nhe: !CAO });
    if (khongKhuRangCua) {
      matHoa.alphaToCoverage = false;
      matHoa.alphaTest = 0.5;
    }
    const thongTin = {};
    const doTan = new THREE.MeshDepthMaterial({
      depthPacking: THREE.RGBADepthPacking,
      map: anhHoa(),
      alphaTest: 0.5,
      side: THREE.DoubleSide,
    });
    const dsThu = [...DAI_THU, ...XA];
    for (let i = 0; i < dsThu.length; i++) {
      const o = dsThu[i];
      const cay = taoDaiThu({ ...o, mat: i < 2 ? 0.8 : matDo });
      const mThan = new THREE.Mesh(cay.than, matVo);
      mThan.castShadow = mThan.receiveShadow = true;
      const mLa = new THREE.Mesh(cay.la, matHoa);
      mLa.castShadow = mLa.receiveShadow = true;
      mLa.customDepthMaterial = doTan;
      if (i < DAI_THU.length && kcSuoi(o.x, o.z) <= 40) nen.add(mThan);
      else canh.add(mThan);
      canh.add(mLa);
      // phản chiếu suối chỉ cần cây gần suối; cây xa (kể cả vòng chân trời) để lớp 1 cho đỡ vẽ hai lần
      if (i >= DAI_THU.length || kcSuoi(o.x, o.z) > 40) {
        choLop1(mThan);
        choLop1(mLa);
      }
      if (o.ten) thongTin[o.ten] = { ...o, y0: cay.y0, banKinh: cay.banKinh, tamO: cay.tamO };
      if (i % 3 === 2) {
        tienDo(
          'Đang dựng các cây đại thụ… ' + (i + 1) + '/' + dsThu.length,
          0.16 + (0.34 * i) / dsThu.length,
        );
        await nghi();
      }
    }

    tienDo('Đang trồng anh đào, bụi rậm, đá rêu…', 0.52);
    await nghi();
    const tranhThan = (x, z, them = 0) =>
      DAI_THU.some((t) => Math.hypot(x - t.x, z - t.z) < t.r0 * 2.6 + 3 + them);
    // Hành lang dẫn tới tinh thể: cây xanh cao và anh đào rải rác không mọc sát đường bay
    const mauBay = duongBay.getSpacedPoints(500);
    const ganDuongBay = (x, z, r, duoiCao = 99) =>
      mauBay.some((p) => p.y < duoiCao && (p.x - x) ** 2 + (p.z - z) ** 2 < r * r);

    const viAnhDao = [];
    // Trồng thành cụm ngoài mép hồ.
    for (const [x, z, co] of [
      [-12, 7, 1.55],
      [29, 7, 1.34],
      [-20, -12, 1.4],
      [35, -11, 1.47],
      [-8, -47, 1.52],
      [15, -59, 1.91],
      [-15, 29, 1.5],
      [27, 29, 1.72],
    ]) {
      viAnhDao.push({
        x,
        y: doCao(x, z) - 0.18,
        z,
        xoay: nn() * 6.28,
        co,
        nghieng: [0.02, -0.03],
        g: 0.95,
        b: 0.98,
      });
    }
    for (let thu = 0; viAnhDao.length < (THAP ? 40 : 62) && thu < 4000; thu++) {
      const a = nn() * Math.PI * 2,
        r = nn.khoang(18, 135);
      const x = 8 + Math.cos(a) * r,
        z = -45 + Math.sin(a) * r;
      if (
        doCao(x, z) < 0 ||
        kcSuoi(x, z) < 9 ||
        tranhThan(x, z) ||
        Math.hypot(x - CAM_DAU[0], z - CAM_DAU[2]) < 14
      )
        continue;
      if (viAnhDao.some((v) => Math.hypot(v.x - x, v.z - z) < 9) || ganDuongBay(x, z, 9, 17)) continue;
      viAnhDao.push({
        x,
        y: doCao(x, z) - 0.2,
        z,
        xoay: nn() * 6.28,
        co: nn.khoang(1.0, 1.55),
        nghieng: [nn.khoang(-0.08, 0.08), nn.khoang(-0.08, 0.08)],
        g: nn.khoang(0.85, 1),
        b: nn.khoang(0.9, 1),
      });
    }
    const matVoAnhDao = taoChatLieuVoCay({ reu: 0.45, ngang: true });
    const phan = 3;
    for (let k = 0; k < phan; k++) {
      const ds = viAnhDao.filter((_, i) => i % phan === k),
        mau = taoMauAnhDao(300 + k * 11, matDo);
      const gan = ds.filter((v) => kcSuoi(v.x, v.z) < 22),
        xa = ds.filter((v) => kcSuoi(v.x, v.z) >= 22);
      if (gan.length) canh.add(trongAnhDao(mau, gan, matHoa, matVoAnhDao));
      if (xa.length) canh.add(choLop1(trongAnhDao(mau, xa, matHoa, matVoAnhDao)));
    }
    // bụi rậm xanh dưới tán
    const viBui = [];
    for (let thu = 0; viBui.length < (THAP ? 110 : 210) && thu < 6000; thu++) {
      const a = nn() * Math.PI * 2,
        r = nn.khoang(10, 190);
      const x = 8 + Math.cos(a) * r,
        z = -50 + Math.sin(a) * r;
      if (
        doCao(x, z) < 0 ||
        kcSuoi(x, z) < 7.5 ||
        tranhThan(x, z, -2) ||
        Math.hypot(x - CAM_DAU[0], z - CAM_DAU[2]) < 6 ||
        ganDuongBay(x, z, 5, 8)
      )
        continue;
      viBui.push({
        x,
        y: doCao(x, z) - 0.25,
        z,
        xoay: nn() * 6.28,
        co: nn.khoang(0.6, 1.25),
        sac: nn.khoang(0.22, 0.3),
        dam: nn.khoang(0.3, 0.5),
        sang: nn.khoang(0.32, 0.5),
      });
    }
    const matLa = taoChatLieuLa(),
      matVoBui = taoChatLieuVo();
    if (THAP) {
      matLa.alphaToCoverage = false;
      matLa.alphaTest = 0.5;
    }
    const viXanh = [];
    for (let thu = 0; viXanh.length < (THAP ? 24 : 40) && thu < 4000; thu++) {
      const a = nn() * Math.PI * 2,
        r = nn.khoang(25, 200);
      const x = 8 + Math.cos(a) * r,
        z = -55 + Math.sin(a) * r;
      if (
        doCao(x, z) < 0 ||
        kcSuoi(x, z) < 9 ||
        tranhThan(x, z) ||
        Math.hypot(x - CAM_DAU[0], z - CAM_DAU[2]) < 16
      )
        continue;
      if (viAnhDao.some((v) => Math.hypot(v.x - x, v.z - z) < 7) || ganDuongBay(x, z, 11)) continue;
      viXanh.push({
        x,
        y: doCao(x, z) - 0.3,
        z,
        xoay: nn() * 6.28,
        co: nn.khoang(1.3, 2.0),
        nghieng: [nn.khoang(-0.06, 0.06), nn.khoang(-0.06, 0.06)],
        sac: nn.khoang(0.2, 0.3),
        dam: nn.khoang(0.35, 0.55),
        sang: nn.khoang(0.3, 0.42),
      });
    }
    [viXanh.slice(0, viXanh.length >> 1), viXanh.slice(viXanh.length >> 1)].forEach((ds, k) => {
      const mau = taoMauCay(k ? 'tung' : 'tan', 140 + k * 5, matDo);
      const gan = ds.filter((v) => kcSuoi(v.x, v.z) < 22),
        xa = ds.filter((v) => kcSuoi(v.x, v.z) >= 22);
      if (gan.length) canh.add(trongCay(mau, gan, matLa, matVoBui));
      if (xa.length) canh.add(choLop1(trongCay(mau, xa, matLa, matVoBui)));
    });
    // bụi thấp, khuất sau bờ: không vào phản chiếu
    [viBui.slice(0, viBui.length >> 1), viBui.slice(viBui.length >> 1)].forEach((ds, k) =>
      canh.add(choLop1(trongCay(taoMauCay('bui', 120 + k * 7, matDo), ds, matLa, matVoBui))),
    );
    // đá rêu ven suối + khúc gỗ đổ
    const daMat = taoChatLieuDa({ reu: 1.6 });
    const da = [];
    for (let thu = 0; da.length < 22 && thu < 3000; thu++) {
      const x = nn.khoang(-40, 50),
        z = nn.khoang(-150, 60);
      const d = kcSuoi(x, z);
      if (doCao(x, z) < -0.7 || d < 3.5 || d > 19 || tranhThan(x, z)) continue;
      da.push(taoTangDa(x, doCao(x, z) - 0.2, z, nn.khoang(0.6, 1.9), da.length * 3.1 + 1));
    }
    const meshDa = new THREE.Mesh(gopHinh(da), daMat);
    meshDa.castShadow = meshDa.receiveShadow = true;
    nen.add(meshDa);
    const matGoDo = taoChatLieuVoCay({ reu: 1.9 });
    for (const [a, b, r, h] of [
      [[-24, 20], [-9, 6], 0.75, 1],
      [[30, -70], [40, -88], 0.95, 2],
      [[-20, -70], [-34, -60], 0.7, 3],
    ]) {
      const m = new THREE.Mesh(
        taoKhucGo(new THREE.Vector3(a[0], 0, a[1]), new THREE.Vector3(b[0], 0, b[1]), r, h),
        matGoDo,
      );
      m.castShadow = m.receiveShadow = true;
      canh.add(m);
    }
    // nấm phát sáng ở kẽ rễ
    const viNam = [];
    for (const t of DAI_THU) {
      for (let k = 0; k < 14; k++) {
        const a = nn() * Math.PI * 2,
          r = t.r0 * nn.khoang(1.5, 2.6);
        const x = t.x + Math.cos(a) * r,
          z = t.z + Math.sin(a) * r;
        if (kcSuoi(x, z) < 5.5) continue;
        const cum = 1 + Math.floor(nn() * 4);
        for (let c = 0; c < cum; c++)
          viNam.push({
            x: x + nn.khoang(-0.4, 0.4),
            y: doCao(x, z) - 0.05,
            z: z + nn.khoang(-0.4, 0.4),
            co: nn.khoang(0.6, 1.5),
            xoay: nn() * 6.28,
            nx: nn.khoang(-0.2, 0.2),
            nz: nn.khoang(-0.2, 0.2),
          });
      }
    }
    const nam = taoNam(viNam);
    matNam = nam.userData.matNam;
    canh.add(choLop1(nam));

    tienDo('Đang dựng chòi, cầu treo và đèn lồng…', 0.66);
    await nghi();
    const matDong = taoChatLieuDong({ gi: 0.35, nham: 0.32 });
    const matGo = taoChatLieuGo();
    const matDay = new THREE.MeshStandardMaterial({ color: 0x4a3524, roughness: 0.95 });
    const me = thongTin.me,
      cb = thongTin.b;
    const yChoi = 14;
    const choi = (t, rong) => {
      const [cx, cz] = t.tamO(yChoi / t.cao);
      let rMax = 0;
      for (let k = 0; k < 24; k++) rMax = Math.max(rMax, t.banKinh((k / 24) * Math.PI * 2, yChoi).r);
      return { tam: new THREE.Vector3(cx, t.y0 + yChoi, cz), rTrong: rMax + 0.15, rong };
    };
    const cM = choi(me, 3.4),
      cB = choi(cb, 2.8);
    const huongMB = Math.atan2(cB.tam.z - cM.tam.z, cB.tam.x - cM.tam.x);
    nen.add(taoChoi(cM.tam, cM.tam.y, cM.rTrong, cM.rong, matDong, matGo, [huongMB]));
    nen.add(taoChoi(cB.tam, cB.tam.y, cB.rTrong, cB.rong, matDong, matGo, [huongMB + Math.PI]));
    const A = cM.tam
      .clone()
      .add(
        new THREE.Vector3(Math.cos(huongMB), 0, Math.sin(huongMB)).multiplyScalar(cM.rTrong + cM.rong - 0.2),
      );
    const B = cB.tam
      .clone()
      .add(
        new THREE.Vector3(Math.cos(huongMB), 0, Math.sin(huongMB)).multiplyScalar(
          -(cB.rTrong + cB.rong - 0.2),
        ),
      );
    const cau = taoCauTreo(A, B, matGo, matDay, matDong);
    nen.add(cau.nhom);
    // đèn lồng: dưới mép hai chòi, dọc cầu, trong lùm anh đào, cột đèn ven suối
    const den = [];
    for (const [c, n] of [
      [cM, 7],
      [cB, 4],
    ])
      for (let k = 0; k < n; k++) {
        const a = huongMB + ((k + 0.5) / n) * Math.PI * 2;
        den.push({
          p: c.tam
            .clone()
            .add(
              new THREE.Vector3(
                Math.cos(a) * (c.rTrong + c.rong + 0.05),
                -0.85,
                Math.sin(a) * (c.rTrong + c.rong + 0.05),
              ),
            ),
          treo: 0.5,
        });
      }
    cau.choDen.forEach((p) => den.push({ p: p.clone().add(new THREE.Vector3(0, -0.6, 0)), treo: 0.45 }));
    const cotDen = [
      [-11, 24],
      [-10, 1],
      [-12, -17],
      [-20, -44],
      [21, 13],
    ].map(([x, z]) => {
      let px = x; // dời ra mép bờ nếu rơi vào lòng suối
      for (let k = 0; k < 20 && doCao(px, z) < -0.06; k++) px += x < 0 ? -1 : 1;
      return new THREE.Vector3(px, doCao(px, z), z);
    });
    const imCot = new THREE.InstancedMesh(
      gopHinh([
        new THREE.CylinderGeometry(0.05, 0.07, 2.6, 8).translate(0, 1.3, 0).toNonIndexed(),
        new THREE.CylinderGeometry(0.03, 0.03, 0.7, 6)
          .rotateZ(Math.PI / 2)
          .translate(0.32, 2.55, 0)
          .toNonIndexed(),
      ]),
      matDong,
      cotDen.length,
    );
    cotDen.forEach((p, i) => {
      imCot.setMatrixAt(i, new THREE.Matrix4().makeTranslation(p.x, p.y - 0.1, p.z));
      den.push({ p: p.clone().add(new THREE.Vector3(0.62, 2.05, 0)), treo: 0.08 });
    });
    imCot.castShadow = true;
    canh.add(imCot);
    canh.add(taoDenLong(den, matDong));
    const themDen = (p, manh, tam = 26) => {
      const d = new THREE.PointLight(0xffa860, 0, tam, 1.7);
      d.position.copy(p);
      canh.add(d);
      denDem.push([d, manh]);
    };
    themDen(
      cM.tam
        .clone()
        .add(
          new THREE.Vector3(
            Math.cos(huongMB + 2.5) * (cM.rTrong + 2),
            -1.2,
            Math.sin(huongMB + 2.5) * (cM.rTrong + 2),
          ),
        ),
      120,
      30,
    );
    themDen(cau.diem(0.5, 0, 0.5), 90, 24);
    themDen(
      cB.tam
        .clone()
        .add(new THREE.Vector3(0, -1.2, 0))
        .addScaledVector(new THREE.Vector3(Math.cos(huongMB), 0, Math.sin(huongMB)), cB.rTrong + 1.5),
      70,
      22,
    );
    themDen(cotDen[0].clone().add(new THREE.Vector3(0.6, 2.0, 0)), 40, 18);
    themDen(cotDen[2].clone().add(new THREE.Vector3(0.6, 2.0, 0)), 40, 18);

    tienDo('Đang làm mặt suối, cánh hoa, đom đóm…', 0.76);
    await nghi();
    nuoc = taoMatNuoc(THAP && innerWidth < 520 ? 'vua' : chatLuong);
    nuoc.geometry.dispose();
    nuoc.geometry = new THREE.PlaneGeometry(1100, 1100);
    nuoc.position.set(5, MUC_NUOC, -80);
    nuoc.material.uniforms.size.value = 4.2;
    nuoc.material.uniforms.distortionScale.value = 0.72;
    canh.add(nuoc);
    // Nước vẫn chuyển động mỗi khung. Khi đứng yên, giãn nhịp vẽ lại cảnh phản chiếu.
    const veNuoc = nuoc.onBeforeRender;
    const pCu = new THREE.Vector3(),
      qCu = new THREE.Quaternion();
    let lan = -1, lanVe = -1, daBoQua = false;
    nuoc.onBeforeRender = function (...args) {
      // Sóng vẫn chạy từng khung. Giới hạn nhịp cập nhật hình phản chiếu đứng yên.
      // Bay chậm chỉ dùng lại ảnh một khung. Luôn vẽ lại khi xoay nhanh hoặc đổi sáng.
      const d2 = pCu.distanceToSquared(camera.position);
      const angle = 1 - Math.abs(qCu.dot(camera.quaternion));
      if (lan === lanDoi && preset !== 1) {
        if (d2 < 1e-7 && angle < 1e-8 && tCanh - lanVe < (THAP ? 1 / 12 : 1 / 24)) return;
        if (!daBoQua && d2 < 0.36 && angle < 0.0001 && tCanh - lanVe < 0.034) {
          daBoQua = true;
          return;
        }
      }
      pCu.copy(camera.position);
      qCu.copy(camera.quaternion);
      lanVe = tCanh;
      daBoQua = false;
      lan = lanDoi;
      nen.reflect(() => veNuoc.apply(this, args));
    };
    const xuongNhua = taoXuongNhua(canh, THAP);
    const re = taoVomRe(canh, THAP, matVo);
    const gio = taoGioHoa(canh, THAP, TINH_THE);
    const sen = taoSen(canh, THAP, kcSuoi, doCao);
    dsCapNhat.push((t) => {
      const dem = cheDo === 'dem';
      xuongNhua(t, dem);
      re(t, dem, soDom);
      sen(t, dem);
      gio(t, dem, lightOn);
    });
    const hoaRoi = taoCanhHoaRoi(
      CAO ? 4200 : THAP ? 1200 : 2800,
      new THREE.Vector3(8, 0, -30),
      90,
      44,
      chatLuong,
    );
    canh.add(choLop1(hoaRoi));
    canh.add(taoHoaTrenNuoc(CAO ? 1100 : THAP ? 350 : 750));
    const domDom = taoDomDom(CAO ? 520 : THAP ? 180 : 360, (r, i) => {
      for (;;) {
        const a = r() * Math.PI * 2,
          rr = Math.sqrt(r()) * 95;
        const x = 8 + Math.cos(a) * rr,
          z = -30 + Math.sin(a) * rr;
        if (tranhThan(x, z, -4)) continue;
        const cao = i % 10 < 7 ? r.khoang(0.4, 3.5) : r.khoang(6, 22);
        return new THREE.Vector3(x, Math.max(doCao(x, z), MUC_NUOC) + cao, z);
      }
    });
    canh.add(choLop1(domDom));

    tienDo('Đang thả tinh thể hồng ở độ cao 16 m…', 0.84);
    await nghi();
    tinhThe = taoTinhTheHong(TINH_THE.x, 16, TINH_THE.z, taoChatLieuDong);
    canh.add(tinhThe);
    dsCapNhat.push((t) => tinhThe.userData.capNhat(t));

    // sương tầng thấp giữa các gốc cây, hơi nước trên mặt suối, vài làn mỏng trong tán
    const diemSuong = [];
    for (let k = 0; k < 34; k++) {
      const a = nn() * Math.PI * 2,
        r = nn.khoang(20, 230);
      const x = 8 + Math.cos(a) * r,
        z = -60 + Math.sin(a) * r;
      if (Math.hypot(x - CAM_DAU[0], z - CAM_DAU[2]) < 35) continue;
      diemSuong.push({
        x,
        y: doCao(x, z) + nn.khoang(1.5, 5),
        z,
        co: nn.khoang(40, 80),
        do: nn.khoang(0.16, 0.28),
        det: 0.22,
      });
    }
    for (let k = 0; k < 12; k++) {
      const z = nn.khoang(-200, 40);
      let x = 0,
        tot = 1e9;
      for (let xx = -40; xx <= 40; xx += 2) {
        const d = kcSuoi(xx, z);
        if (d < tot) {
          tot = d;
          x = xx;
        }
      }
      if (Math.hypot(x - CAM_DAU[0], z - CAM_DAU[2]) < 28) continue;
      diemSuong.push({ x, y: MUC_NUOC + nn.khoang(0.6, 1.6), z, co: nn.khoang(14, 26), do: 0.16, det: 0.3 });
    }
    for (let k = 0; k < 8; k++)
      diemSuong.push({
        x: nn.khoang(-60, 80),
        y: nn.khoang(22, 32),
        z: nn.khoang(-150, -20),
        co: nn.khoang(50, 90),
        do: 0.1,
        det: 0.25,
      });
    suongMo = taoHoiSuong(anhMay, diemSuong);
    canh.add(choLop1(suongMo));
    dsCapNhat.push((t) => suongMo.userData.capNhat(t));

    tienDo('Đang chuẩn bị hậu kỳ (tia nắng, quầng sáng)…', 0.92);
    await nghi();
    hauKy = taoHauKy(renderer, canh, camera, 1, 1, { msaa: khongKhuRangCua ? 0 : CAO ? 4 : 2, tiaNua: true });
    ganChungChoCanh(canh);
    datCheDo('hoangHon');
    tienDo('Đang biên dịch shader…', 0.97);
    await nghi();
    await hauKy.chuanBi(signal);
    return true;
  }

  // ---------- Đổi kiểu ánh sáng ----------
  let cheDo = 'hoangHon',
    lumPhiaMt = 1;
  function doMauTroi(huong, laDem) {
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
    if (![c.r, c.g, c.b].every((x) => Number.isFinite(x) && x >= 0 && x < 1e4))
      return laDem ? new THREE.Color(0.02, 0.03, 0.05) : new THREE.Color(0.55, 0.5, 0.45);
    return c;
  }

  function datCheDo(ten) {
    nen.invalidate();
    lanDoi++;
    cheDo = ten;
    const c = CHE_DO[ten];
    const dir = c.mt.clone();
    CHUNG.uSunDir.value.copy(dir);
    CHUNG.uSunCol.value.setRGB(...c.mauNang);
    CHUNG.uDem.value = c.dem;
    nang.color.setRGB(...c.mauNang);
    nang.intensity = c.nang;
    troiSang.intensity = c.troiSang;
    RUNG.uNangManh.value = c.nang;
    RUNG.uDomDom.value = c.domDom;
    RUNG.uNen.value.setRGB(...c.nen);
    datKhungBong(dir);
    renderer.shadowMap.needsUpdate = true;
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
    // màu sương lấy từ chân trời (quay lưng và phía mặt trời lệch ±20°, có kẹp độ chói)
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
    // trong rừng, tán lá che bớt trời: sương tối và ngả xanh rêu hơn chân trời trống
    const lum = (x) => 0.2126 * x.r + 0.7152 * x.g + 0.0722 * x.b;
    canh.fog.color
      .multiplyScalar(c.suongNhan)
      .lerp(new THREE.Color(0.5, 0.58, 0.46).multiplyScalar(lum(canh.fog.color)), laDem ? 0 : 0.22);
    canh.fog.density = c.suong;
    {
      const tran = Math.max(lum(canh.fog.color) * 1.9, 1e-4);
      lumPhiaMt = lum(mauTruoc);
      if (lum(mauTruoc) > tran) mauTruoc.multiplyScalar(tran / lum(mauTruoc));
    }
    CHUNG.uSuongMtMau.value.copy(mauTruoc);
    CHUNG.uSuongMt.value.copy(dir);
    CHUNG.uSuongCao.value.set(0, c.suongGiam);
    if (!laDem) troi.troiNgay.material.uniforms.showSunDisc.value = 1;
    if (envHienTai) envHienTai.dispose();
    envHienTai = chupMoiTruong(renderer, pmrem, troi, laDem, c.mauDuoi);
    canh.environment = envHienTai.texture;
    canh.environmentIntensity = c.moiTruong;
    renderer.toneMappingExposure = c.phoiSang;
    const u = nuoc.material.uniforms;
    u.sunDirection.value.copy(dir);
    u.sunColor.value.setRGB(...c.mauNang).multiplyScalar(laDem ? 0.6 : 1.0);
    u.waterColor.value.set(c.nuoc);
    suongMo.children.forEach((s) => s.material.color.set(c.mauSuongMo));
    canh.traverse((o) => {
      if (o.userData.denLong)
        o.material.color.setRGB(1, 0.62, 0.3).multiplyScalar(laDem ? 7 : ten === 'hoangHon' ? 2.2 : 1.1);
      if (o.userData.loiDen) o.material.color.setRGB(...o.userData.loiDen).multiplyScalar(laDem ? 3.5 : 2);
    });
    matNam.emissiveIntensity = c.nam * 2.4;
    tinhThe.userData.den.intensity = c.denCau;
    denDem.forEach(([d, manh]) => {
      d.intensity = laDem ? manh : ten === 'hoangHon' ? manh * 0.25 : 0;
    });
    hauKy.tia.uniforms.uNguong.value = Math.max(c.nguongTia, lumPhiaMt * 1.6);
    hauKy.bloom.threshold = laDem ? 0.6 : Math.max(1.0, lumPhiaMt * 1.25);
    hauKy.tia.uniforms.uMau.value.setRGB(...c.mauNang);
    hauKy.bloom.strength = c.bloom;
  }

  const offset = new THREE.Vector3(5, 0, -13);
  const rocks = DAI_THU.map((o) => [o.x - offset.x, o.z - offset.z, o.r0 * 1.08, o.cao, 0, false, 0.65]);
  // Chừa lối qua vòm và bám theo bờ đất nếu hạ xuống sát mặt nước.
  function nangKhoiDat(pos) {
    if (!ready) return;
    const x = pos.x + offset.x,
      z = pos.z + offset.z;
    pos.y = Math.max(pos.y, doCao(x, z) + 1.35);
    if (pos.y > 6.2 && pos.y < 20.3) {
      const u = x - 21,
        w = z + 16,
        d = Math.hypot(u, w);
      if (d < 5.1) {
        pos.x = 16 + (d ? u / d : 1) * 5.1;
        pos.z = -3 + (d ? w / d : 0) * 5.1;
      }
    }
  }
  function datGocNhin() {
    // Màn hình dọc chừa thêm chỗ cho bình hổ phách bên phải vòm.
    const doc = Math.min(1, Math.max(0, (1 - camera.aspect) * 2));
    camera.fov = 54 + doc * 39;
    if (doc) camera.setViewOffset(width, height, doc * width * 0.118, 0, width, height);
    else camera.clearViewOffset();
    camera.updateProjectionMatrix();
  }
  let thamQuan;
  let tCanh = 0,
    frames = 0,
    start = 0,
    raw = false;
  // Tự chỉnh chỉ áp dụng cho Nét trên điện thoại. Bấm Siêu nét hoặc Mượt để đặt cố định.
  const levels = ['Nét', 'Siêu nét', 'Mượt'];
  const scales = [1, 0.85, 0.72, 0.6];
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

    nen.resize(mobile ? 0 : 4000000);
    lanDoi++;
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
    nen.dispose();
    anhMay.dispose();
    controls.remove();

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

      ready = true;
      if (params.has('thamquan') && bay) {
        if (params.has('dem')) bay.querySelector('#vTime').click();
        thamQuan = taoThamQuan(bay, signal);
      }
    })
    .catch((e) => {
      if (!signal.aborted) {
        console.warn(e);
        dispose();
      }
    });
  return {
    nangKhoiDat,
    get land() {
      return ready ? rocks : null;
    },
    draw(cam, dt, mode, progress, viewport) {
      if (!ready) return false;
      soDom = progress;
      const hide = !measure && !!bay?.classList.contains('clear');
      if (controls.hidden !== hide) {
        controls.hidden = hide;
        controls.style.display = hide ? 'none' : 'flex';
      }
      if (width !== viewport.w || height !== viewport.h || dpr !== devicePixelRatio)
        resize(viewport.w, viewport.h);
      if (cheDo !== mode) {
        datCheDo(mode);
        checked = false;
      }
      camera.position.copy(cam.position).add(offset);

      camera.quaternion.copy(cam.quaternion);
      if (lightOn !== (marker.parent === actors)) {
        nen.invalidate();
        lanDoi++;
      }
      lightOn = marker.parent === actors;
      for (const child of tinhThe.children) {
        if (child.isLight) child.intensity = lightOn ? CHE_DO[cheDo].denCau : 0;
        else child.visible = lightOn;
      }
      if (lightOn) tinhThe.position.y = marker.position.y;
      if (thamQuan && !thamQuan(camera, dt)) thamQuan = undefined;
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
        hud.textContent = 'Rừng HD · ' + card.gon;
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
          hud.textContent +=
            '\n' + label + ' · ' + canvas.width + '×' + canvas.height + ' · nước ' + mirror.width;
        }
        if (adaptive && preset === 0 && scaleIndex + 1 < scales.length) {
          // Bỏ qua khựng lúc biên dịch hoặc vừa chuyển thẻ. Hạ một bậc sau hai lần đo chậm.
          const valid = !document.hidden && now - start < 2000;
          slowSeconds = valid && fps < 27 ? slowSeconds + 1 : 0;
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
