// Thế giới "Mặt Trăng Bạc": ghép các phần thành một cảnh, ba kiểu ánh sáng, hai kiểu hình.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { CHUNG, taoNgauNhien, caiMepBong, caiBoDenTat } from './chung.js';
import { taoHauKy } from './hau-ky.js';
import { tenCard } from './chan-doan.js';
import { taoTuChinh } from './tu-chinh.js';
import { taoMayDo } from './may-do.js';
import { BO_CUC, TRANG, doCao, kcHo, taoDatTrang, raiDa, vuong } from './dat-trang.js';
import { taoTroiTrang, taoBuiSang, chupMoiTruong, huongTu } from './troi-trang.js';
import { taoHoBac, taoGiotBac } from './ho-bac.js';
import { taoDuongXi, taoCayBac, taoChatLieuBac, chupLa, DamCay } from './cay-bac.js';
import { taoCayDa } from './cay-da.js';
import { taoDaiThienVan, taoThoNgoc } from './dai-thien-van.js';
import { taoBeDap, taoDuongDen } from './be-dap.js';
import { taoCuaKhoa, taoDauChan } from './cua-khoa.js';
import { taoCayMoc, GIAY, LEO, matLeo, BAC, QUA } from './cay-moc.js';
import { matBay, DAI_BAY, THA_LUC, CHANG } from './duong-bay.js';
import { taoDaoDien, XEM } from './dao-dien.js';
import { taoTieng } from './tieng.js';
import { gopTinh } from './gop.js';
import { veVanSan } from './van-san.js';

const $ = id => document.getElementById(id);
const thamSo = new URLSearchParams(location.search);
const MT = globalThis.MT; // vỏ ngoài (mat-trang/vo.js) đặt sẵn: mức hình, tiếng, lời trên nút, và những việc phải báo ra game
const MUC = ['thap', 'vua', 'cao'], TEN_MUC = { thap: 'Nhẹ', vua: 'Vừa', cao: 'Cao' }, chatLuong = MUC.includes(MT.cl) ? MT.cl : 'vua';
const CAO = chatLuong === 'cao', THAP = chatLuong === 'thap';

// ---------- Trình vẽ ----------
const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: thamSo.has('chup') });
const TI_LE = Math.min(devicePixelRatio, CAO ? 2 : THAP ? 1.5 : 1.25), MSAA = THAP ? 2 : 4; // điểm ảnh vẽ trên một điểm màn hình, và số mẫu khử răng cưa
renderer.setPixelRatio(TI_LE);
renderer.setSize(innerWidth, innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.shadowMap.autoUpdate = false;
$('khung').appendChild(renderer.domElement);
const card = tenCard(renderer);
$('card').textContent = card.gon;

const canh = new THREE.Scene();
// màn hình dọc: mở góc nhìn đứng rộng ra để bề ngang vẫn thấy được ít nhất 40 độ
const gocNhin = () => Math.min(78, Math.max(60, 2 * Math.atan(Math.tan(20 * Math.PI / 180) * innerHeight / innerWidth) * 180 / Math.PI));
const huongDinh = () => { const w = innerWidth / innerHeight; LEO.dich = -0.16 + 0.09 * Math.min(1, Math.max(0, (1.45 - w) / 0.7)); }; // hướng nhìn trên đỉnh: giữa quả cầu và Trái Đất; điện thoại dọc thì lệch sang Trái Đất vì nút bấm nằm bên phải
huongDinh();
const camera = new THREE.PerspectiveCamera(gocNhin(), innerWidth / innerHeight, 0.15, 6000);
camera.layers.enable(1); // lớp 1 = vật nhỏ không cần soi trong hồ
const choLop1 = o => { o.traverse(c => c.layers.set(1)); return o; };
const CAM_DAU = [0, 3.0, 38.5], NHIN_DAU = [0.35, 4.45, 28.6];
camera.position.set(...CAM_DAU);
const dieuKhien = new OrbitControls(camera, renderer.domElement);
dieuKhien.target.set(...NHIN_DAU);
dieuKhien.enableDamping = true; dieuKhien.dampingFactor = 0.06;
dieuKhien.minDistance = 2; dieuKhien.maxDistance = 220; dieuKhien.maxPolarAngle = Math.PI * 0.85;
dieuKhien.update();

const nghi = () => new Promise(r => requestAnimationFrame(() => setTimeout(r, 0)));
const tienDo = (t, p) => { $('ttTai').textContent = t; $('thanhTai').style.width = Math.round(p * 100) + '%'; };

// ---------- Đèn ----------
caiMepBong(); caiBoDenTat(); // phải gọi trước khi dựng vật liệu
const nang = new THREE.DirectionalLight(0xffffff, 4);
nang.castShadow = true;
nang.shadow.mapSize.setScalar(CAO ? 4096 : THAP ? 1024 : 3072);
nang.shadow.bias = -0.00025; nang.shadow.normalBias = 0.05; nang.shadow.radius = 1.6;
const anhDat = new THREE.DirectionalLight(0x9cc4ff, 0.4); // ánh Trái Đất chiếu xuống Mặt Trăng
const phu = new THREE.HemisphereLight(0x8090c0, 0x808088, 0.3);
canh.add(nang, nang.target, anhDat, phu);
function datKhungBong(dir) {
	const tam = new THREE.Vector3(2, 8, -10);
	nang.position.copy(tam).addScaledVector(dir, 400); nang.target.position.copy(tam);
	nang.target.updateMatrixWorld(); nang.updateMatrixWorld();
	const cam = nang.shadow.camera, nguoc = new THREE.Matrix4().lookAt(nang.position, tam, new THREE.Vector3(0, 1, 0)).invert();
	let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
	for (const x of [-72, 72]) for (const y of [-2, 34]) for (const z of [-86, 52]) {
		const p = new THREE.Vector3(x, y, z).sub(nang.position).applyMatrix4(nguoc);
		x0 = Math.min(x0, p.x); x1 = Math.max(x1, p.x); y0 = Math.min(y0, p.y); y1 = Math.max(y1, p.y);
	}
	y1 += Math.max(0, (x1 - x0) - (y1 - y0)); // bản đồ bóng vuông mà khung lại dẹt: kéo khung lên cho phủ sườn núi, độ nét chiều ngang giữ nguyên
	Object.assign(cam, { left: x0, right: x1, bottom: y0, top: y1, near: 100, far: 760 });
	cam.updateProjectionMatrix();
}

// ---------- Kiểu hình và giờ ----------
const TD = { huong: huongTu(2.5, 15.2), goc: 19 };
const CHE_DO = {
	binhMinh: { ten: 'Bình minh', mt: huongTu(116, 13), nang: 6.2, anhDat: 0.5, phu: 0.34, bloom: 0.26, phoiSang: 1.0, dem: 0.55 },
	ngay: { ten: 'Ban ngày', mt: huongTu(142, 38), nang: 5.6, anhDat: 0.2, phu: 0.34, bloom: 0.3, phoiSang: 0.90, dem: 0.12, dat: 0.60 },
	dem: { ten: 'Đêm Trái Đất', mt: huongTu(176, -14), nang: 0, anhDat: 2.6, phu: 0.42, bloom: 0.62, phoiSang: 1.35, dem: 1 }
};
const PHONG_CACH = {
	kyAo: {
		ten: 'Kỳ ảo rực rỡ', mauNang: { binhMinh: [1.0, 0.80, 0.58], ngay: [1.0, 0.95, 0.88], dem: [1, 1, 1] }, mauTD: [0.42, 0.66, 1.0],
		datToi: [0.052, 0.052, 0.088], datSang: [0.225, 0.22, 0.295], vien: [0.03, 0.34, 0.62], tho: 1.15, phu: 1, nenDem: [0.006, 0.010, 0.022], rang: 1, lapLanh: 1, ls: 0.10, xungDoi: 0.6, cauVong: 0.85, van: 0.42, mang: [0.018, 0.022, 0.036],
		dinh: [0.0075, 0.009, 0.036], chan: [0.050, 0.046, 0.135], nganHa: 0.15, tinhVan: 1.0, tv1: [0.150, 0.036, 0.190], tv2: [0.016, 0.110, 0.180], quang: [0.34, 0.17, 0.10], quangRong: 7,
		sao: 1.15, mauSao: 0.75, sangTD: 1.05, khi: [0.26, 0.55, 1.0], damTD: 1.18, quangTD: 1.35, hemTren: 0x7f86d8, hemDuoi: 0x8a86a8,
		env: { dat: [0.20, 0.19, 0.26], nenThem: [0.016, 0.016, 0.045], nhanNen: 1.5, td: 2.6, nang: 9 }, moiTruong: 1.0,
		mau: { uToiGoc: 0.30, uAm: 0.20, uLanh: 0.22, uBaoHoa: 1.14, uTuongPhan: 0.20, uHat: 0.010, uLechMau: 0.0006 }
	},
	that: {
		ten: 'Gần thật', mauNang: { binhMinh: [1.0, 0.97, 0.92], ngay: [1.0, 0.98, 0.95], dem: [1, 1, 1] }, mauTD: [0.62, 0.76, 1.0],
		datToi: [0.034, 0.033, 0.032], datSang: [0.165, 0.160, 0.152], vien: [0.0, 0.006, 0.012], lapLanh: 0.35, ls: 0.16, xungDoi: 0.8, tho: 1.5, phu: 0.34, nenDem: [0.0006, 0.0008, 0.0014], rang: 0.5, cauVong: 0.14, van: 0.08, mang: [0.006, 0.006, 0.007],
		dinh: [0.0012, 0.0013, 0.0017], chan: [0.0016, 0.0017, 0.0022], nganHa: 0.045, tinhVan: 0, tv1: [0, 0, 0], tv2: [0, 0, 0], quang: [0.010, 0.009, 0.007], quangRong: 9,
		sao: 0.75, mauSao: 0.45, sangTD: 0.92, khi: [0.30, 0.52, 0.95], damTD: 0.92, quangTD: 0.35, hemTren: 0x8088a0, hemDuoi: 0x9a958c,
		env: { dat: [0.23, 0.222, 0.21], nenThem: [0.006, 0.0065, 0.008], nhanNen: 1.6, td: 2.2, nang: 11 }, moiTruong: 0.9,
		mau: { uToiGoc: 0.24, uAm: 0.08, uLanh: 0.10, uBaoHoa: 1.0, uTuongPhan: 0.26, uHat: 0.012, uLechMau: 0.0004 }
	}
};

// ---------- Dựng cảnh ----------
const dsCapNhat = [];
const dam = []; // các đám cây tự đổi bản gần/xa
let tLaDung = null;
let mocCay, dd;
const tieng = taoTieng(MT.tieng, MT.doiTieng);
let troi, ho, hauKy, pmrem, env = null, dai, tho, cayDa, buiSang, beDap, cua;
async function dung() {
	const nn = taoNgauNhien(2212);
	tienDo('Đang thắp sao và Trái Đất…', 0.04); await nghi();
	troi = taoTroiTrang(renderer, chatLuong); await troi.tai();
	canh.add(troi.nhom);
	pmrem = new THREE.PMREMGenerator(renderer);
	tienDo('Đang đắp đất trăng và miệng hố…', 0.14); await nghi();
	veVanSan(renderer, chatLuong);
	const dat = taoDatTrang(chatLuong); const da = raiDa(CAO ? 520 : THAP ? 160 : 380); da.name = 'đá rải'; canh.add(dat, da);
	tienDo('Đang rót bạc vào hồ…', 0.3); await nghi();
	ho = taoHoBac(chatLuong, innerWidth / innerHeight); canh.add(ho); ho.renderOrder = 6; ho.userData.soi.push(dat.userData.soi);
	const tLa = tLaDung = chupLa(renderer), matGan = taoChatLieuBac({ tan: !THAP }), matThe = taoChatLieuBac({ the: tLa, a2c: !THAP, tan: !THAP });
	const themDam = (mau, ds, nguong, dai) => { if (!ds.length) return; const d = new DamCay(mau, ds, { matGan, matThe, matThan: matGan, nguong, dai, tLa, coGan: !THAP }); dam.push(d); canh.add(d.nhom); ho.userData.soi.push(b => d.soi(b)); };
	const matGiot = taoChatLieuBac({ tinh: false, nham: 0.06, env: 1.4 });
	const giot = choLop1(taoGiotBac(matGiot, THAP ? 60 : 170)); giot.name = 'giọt bạc'; canh.add(giot);

	tienDo('Đang cho bạc kết tinh thành rừng…', 0.4); await nghi();
	// dương xỉ bạc: vài bụi đặt tay ở tiền cảnh, còn lại rải ven hồ
	const dx = [[], [], []];
	const themDX = (x, z, co, k) => dx[k % 3].push({ x, y: doCao(x, z), z, q: nn() * 6.28, co, nx: nn.khoang(-0.08, 0.08), nz: nn.khoang(-0.08, 0.08) });
	[[-4.7, 33.4, 1.25, 0], [-3.7, 33.9, 0.85, 1], [-5.9, 32.7, 1.6, 2], [4.9, 33.3, 1.2, 1], [6.2, 32.4, 1.55, 0], [3.9, 34.0, 0.75, 2], [-8.1, 27.2, 0.8, 0], [-10.6, 27.6, 1.0, 1], [-7.4, 25.6, 0.6, 2]].forEach(a => themDX(...a));
	for (let thu = 0, n = 0; n < (THAP ? 40 : 110) && thu < 9000; thu++) {
		const a = nn() * 6.283, r = nn.khoang(8, 78), x = Math.cos(a) * r, z = -8 + Math.sin(a) * r, d = kcHo(x, z);
		if (d < 0.35 || d > 9 || nn() > Math.exp(-d * 0.22) || Math.hypot(x - CAM_DAU[0], z - CAM_DAU[2]) < 5.5 || Math.hypot(x - BO_CUC.dai.x, z - BO_CUC.dai.z) < 17) continue;
		if (Math.abs(x) < 3.4 && z > 28 && z < 38) continue;
		if (Math.hypot(x + 9, z - 26) < 4) continue;
		themDX(x, z, nn.khoang(0.5, 1.7), n++);
	}
	[0, 1, 2].forEach(k => themDam(taoDuongXi(41 + k * 9, { cao: 1.45, la: 7 + k * 2 }), dx[k], 14, 3));
	// cây bạc
	const cay = [];
	const themCay = (x, z, co) => cay.push({ x, y: doCao(x, z) - 0.1, z, q: nn() * 6.28, co, cao: nn.khoang(0.92, 1.15), nx: nn.khoang(-0.05, 0.05), nz: nn.khoang(-0.05, 0.05) });
	[[-9.9, 25.2, 0.78], [-46, -34, 1.7], [-51, -28, 1.3], [-42, -44, 2.0], [-55, -40, 2.3], [-36, -54, 1.6], [-30, -62, 2.1], [-38, -72, 1.9], [27, -66, 2.4], [22, -72, 1.9], [31, -58, 1.6], [16, -84, 2.3], [-9, -88, 2.0], [33, -66, 2.0], [56, -46, 2.2], [62, -38, 1.7], [54, -55, 2.6], [60, -20, 1.8]].forEach(a => themCay(...a));
	for (let thu = 0; cay.length < (THAP ? 60 : 135) && thu < 20000; thu++) {
		const a = nn() * 6.283, r = 40 + 95 * Math.pow(nn(), 1.4), x = Math.cos(a) * r, z = -12 + Math.sin(a) * r, d = kcHo(x, z);
		if (d < 1.6 || Math.hypot(x - BO_CUC.dai.x, z - BO_CUC.dai.z) < 21 || Math.hypot(x - CAM_DAU[0], z - CAM_DAU[2]) < 14) continue;
		if (z > 24 && Math.abs(x) < 11) continue;
		if (vuong(x, z)) continue;
		if (cay.some(c => Math.hypot(c.x - x, c.z - z) < 3.6)) continue;
		if (nn() > 0.25 + 0.75 * Math.exp(-d / 22)) continue;
		themCay(x, z, nn.khoang(0.7, 1.9));
	}
	for (let k = 0; k < 3; k++) themDam(taoCayBac(71 + k * 5, { cao: 8.5 - k, ban: 2.5 + k * 0.35, tang: 15 - k, canh: 5 }), cay.filter((_, i) => i % 3 === k), 22, 5);

	tienDo('Đang trồng cây đa của chú Cuội…', 0.6); await nghi();
	cayDa = await taoCayDa({ x: BO_CUC.cayDa.x, z: BO_CUC.cayDa.z, soChum: THAP ? 34 : CAO ? 112 : 86, coLa: THAP ? 1.4 : 1 });
	canh.add(cayDa); ho.userData.soi.push(cayDa.userData.soi);

	tienDo('Đang dựng đài thiên văn và Thỏ Ngọc…', 0.78); await nghi();
	dai = gopTinh(taoDaiThienVan()); tho = gopTinh(taoThoNgoc()); gopTinh(tho.userData.chay); gopTinh(tho.userData.dau); canh.add(dai, tho);
	beDap = gopTinh(taoBeDap()); const duongDen = gopTinh(taoDuongDen()); canh.add(beDap, duongDen);
	cua = taoCuaKhoa(); canh.add(gopTinh(cua), taoDauChan(BO_CUC.dauChan, { cao: dat.userData.cao }));
	mocCay = taoCayMoc({ chatLuong, ho }); canh.add(mocCay.nhom);
	Object.entries({ 'cây đa': cayDa, 'đài thiên văn': dai, 'Thỏ Ngọc': tho, 'bệ đáp': beDap, 'đường đèn': duongDen, 'cửa khóa': cua, 'cây bậc thang và cần cẩu': mocCay.nhom }).forEach(([ten, o]) => { o.name = ten; }); // tên để bảng đo tốc độ gọi cho đúng
	dd = taoDaoDien({ camera, dieuKhien, mocCay, su: suKien, chan: p => { const san = Math.max(doCao(p.x, p.z), 0) + 0.7; if (p.y < san) p.y = san; } });
	dsCapNhat.push(t => dai.userData.capNhat(t), t => tho.userData.capNhat(t));

	buiSang = taoBuiSang(THAP ? 160 : 520, (r, i) => {
		const c = i % 3 ? { x: 0, z: 2, R: 44 } : { x: BO_CUC.cayDa.x, z: BO_CUC.cayDa.z, R: 15 }, a = r() * 6.283, q = Math.sqrt(r()) * c.R;
		const x = c.x + Math.cos(a) * q, z = c.z + Math.sin(a) * q;
		return new THREE.Vector3(x, Math.max(doCao(x, z), 0) + 0.3 + 7 * Math.pow(r(), 1.8), z);
	});
	canh.add(choLop1(buiSang));
	dsCapNhat.push(t => { buiSang.userData.u.uTime.value = t; buiSang.userData.u.uCaoPx.value = innerHeight * renderer.getPixelRatio(); });

	tienDo('Đang chuẩn bị hậu kỳ…', 0.92); await nghi();
	hauKy = taoHauKy(renderer, canh, camera, innerWidth, innerHeight, { msaa: MSAA });
	hauKy.tia.uniforms.uManh.value = 0;
	datKieu(phongCach, cheDo);
	// Dịch trước mọi chất liệu cho card, nhiều cái một lúc. Để tới khung đầu mới dịch thì card làm lần lượt từng cái và trang đứng hình rất lâu.
	tienDo('Đang tráng bạc, mạ đồng…', 0.95); await nghi();
	const gom = ds => { const s = new THREE.Scene(), g = new THREE.PlaneGeometry(); g.deleteAttribute('normal'); ds.forEach(m => s.add(new THREE.Mesh(g, m))); return s; };
	renderer.setRenderTarget(hauKy.composer.renderTarget1); const cho = [renderer.compileAsync(canh, camera), renderer.compileAsync(gom(hauKy.chatLieu), camera)];
	renderer.setRenderTarget(null); cho.push(renderer.compileAsync(gom([hauKy.mau.material]), camera));
	await Promise.race([Promise.all(cho), new Promise(r => setTimeout(r, 45000))]);
	tienDo('Đang mời khán giả vào chỗ…', 0.98); await nghi();
	veNhap();
	return true;
}
// Vẽ nháp sau màn chờ, có đủ cả vật đang khuất và đang ẩn: mọi khối, mọi ảnh lên card hết từ lúc này. Không làm vậy thì bay tới đâu, hoặc lúc cây bậc thang mọc, máy mới nạp tới đó và cảnh khựng lại.
function veNhap() {
	veKhung(0);
	const an = [], cat = [];
	canh.traverse(o => { if (!o.visible) { an.push(o); o.visible = true; } if (o.frustumCulled) { cat.push(o); o.frustumCulled = false; } });
	const bong = () => { renderer.shadowMap.needsUpdate = true; tinhBong(); };
	bong(); hauKy.composer.render();
	an.forEach(o => { o.visible = false; }); cat.forEach(o => { o.frustumCulled = true; });
	bong(); // trả bóng đổ về đúng cảnh lúc mở đầu
}

let cheDo = CHE_DO[thamSo.get('gio')] ? thamSo.get('gio') : 'binhMinh', phongCach = PHONG_CACH[thamSo.get('kieu')] ? thamSo.get('kieu') : 'kyAo';
function datKieu(pc, cd) {
	phongCach = pc; cheDo = cd;
	const P = PHONG_CACH[pc], C = CHE_DO[cd], mt = C.mt.clone(), dem = cd === 'dem', nguon = dem ? TD.huong : mt;
	CHUNG.uSunDir.value.copy(nguon); CHUNG.uSunCol.value.setRGB(...(dem ? P.mauTD : P.mauNang[cd])); CHUNG.uDem.value = C.dem;
	// bóng đổ theo nguồn chính: Mặt Trời, còn ban đêm là Trái Đất
	nang.color.setRGB(...(dem ? P.mauTD : P.mauNang[cd])); nang.intensity = dem ? C.anhDat : C.nang;
	anhDat.color.setRGB(...P.mauTD); anhDat.intensity = dem ? 0 : C.anhDat; anhDat.position.copy(TD.huong).multiplyScalar(100);
	phu.color.set(P.hemTren); phu.groundColor.set(P.hemDuoi); phu.intensity = C.phu * P.phu;
	datKhungBong(nguon); renderer.shadowMap.needsUpdate = true;
	TRANG.uDatToi.value.setRGB(...P.datToi); TRANG.uDatSang.value.setRGB(...P.datSang).multiplyScalar(C.dat || 1); TRANG.uVienHo.value.setRGB(...P.vien);
	buiSang.visible = pc === 'kyAo'; buiSang.userData.u.uManh.value = cd === 'ngay' ? 0.35 : 1;
	TRANG.uLapLanh.value = P.lapLanh; TRANG.uLS.value = P.ls; TRANG.uXungDoi.value = P.xungDoi; TRANG.uTho.value = P.tho; TRANG.uCauVong.value = P.cauVong;
	ho.material.uniforms.uVan.value = P.van; ho.material.uniforms.uMang.value.setRGB(...P.mang);
	const U = troi.U; U.uSun.value.copy(mt);
	U.uDinh.value.setRGB(...P.dinh); U.uChan.value.setRGB(...P.chan); U.uNganHa.value = P.nganHa * (cd === 'ngay' ? 0.6 : 1); U.uTinhVan.value = P.tinhVan;
	U.uTV1.value.setRGB(...P.tv1); U.uTV2.value.setRGB(...P.tv2); U.uQuang.value.setRGB(...P.quang).multiplyScalar(cd === 'binhMinh' ? 1 : cd === 'ngay' ? 0.35 : 0.12); U.uQuangRong.value = P.quangRong;
	troi.uSao.uManh.value = P.sao * (cd === 'ngay' ? 0.7 : 1); troi.uSao.uMauDam.value = P.mauSao;
	troi.uDat.uSang.value = P.sangTD; troi.uDat.uKhi.value.setRGB(...P.khi); troi.uDat.uDam.value = P.damTD; troi.uDat.uQuangTD.value = P.quangTD; troi.uDat.uNenDem.value.setRGB(...P.nenDem); troi.uDat.uRang.value = P.rang;
	troi.datTraiDat({ huong: TD.huong, goc: TD.goc });
	troi.veNen();
	if (env) env.dispose();
	const sangNguon = dem ? 0.5 : 1;
	env = chupMoiTruong(renderer, pmrem, troi, {
		mt: nguon, huongTD: TD.huong, mauTD: P.mauTD.map(v => v * P.env.td), mauNang: dem ? P.mauTD : P.mauNang[cd], nangEnv: P.env.nang * sangNguon,
		dat: P.env.dat.map(v => v * (dem ? 0.35 : C.dat ? 0.5 + 0.5 * C.dat : 1)), nenThem: P.env.nenThem, nhanNen: P.env.nhanNen
	});
	canh.environment = env.texture; canh.environmentIntensity = P.moiTruong;
	renderer.toneMappingExposure = C.phoiSang * (P.phoiSang || 1);
	hauKy.bloom.strength = C.bloom * (pc === 'that' ? 0.45 : 1); hauKy.bloom.threshold = 1.05; hauKy.bloom.radius = 0.45;
	for (const [k, v] of Object.entries(P.mau)) hauKy.mau.uniforms[k].value = v;
	canh.traverse(o => { const d = o.material && o.material.userData && o.material.userData.den; if (d) o.material.color.setRGB(...d.mau).multiplyScalar(d.k * (0.35 + 0.65 * C.dem) * (pc === 'that' ? 0.7 : 1)); });
	dai.userData.diem.intensity = 90 * (0.2 + 0.8 * C.dem); tho.userData.diem.intensity = 14 * (0.35 + 0.65 * C.dem);
	document.querySelectorAll('[data-che-do]').forEach(b => b.setAttribute('aria-pressed', b.dataset.cheDo === cd));
}

// ---------- Vòng vẽ ----------
// Bóng đổ chỉ tính lại khi đổi giờ: bật bản cây dùng để đổ bóng, vẽ một khung tí hon, rồi tắt đi.
const rtNho = new THREE.WebGLRenderTarget(4, 4), mayBong = new THREE.PerspectiveCamera(1, 1, 0.1, 0.2);
mayBong.position.set(0, 3000, 0); mayBong.lookAt(0, 6000, 0.1); mayBong.layers.enable(1); mayBong.updateMatrixWorld(); // máy quay ngó lên trời: chỉ tính bóng, khỏi vẽ cảnh
function tinhBong() {
	dam.forEach(d => d.batBong(true)); ho.visible = false;
	renderer.setRenderTarget(rtNho); renderer.render(canh, mayBong); renderer.setRenderTarget(null);
	dam.forEach(d => d.batBong(false)); ho.visible = true;
}
const dongHo = new THREE.Timer(); dongHo.connect(document); // tab bị ẩn thì đồng hồ tự nghỉ
let tCanh = 0, dangChay = true, dem_ = 0, tDo = performance.now(), mayDo = null;
const datTiLe = k => { renderer.setPixelRatio(TI_LE * k); hauKy.composer.setPixelRatio(TI_LE * k); };
// Tự hạ độ nét chỉ ở mức Nhẹ (bật trong MT.xong, nối tiếp độ nét mà bước đo lúc mở cảnh đã chọn); Vừa và Cao giữ nguyên độ nét.
let tuChinh = null;
function veKhung(dt) {
	tCanh += dt;
	CHUNG.uTime.value = tCanh;
	const h = innerHeight * renderer.getPixelRatio();
	troi.uSao.uPx.value = Math.max(1, h / 1080);
	TRANG.uGocPx.value = 2 * Math.tan(camera.fov * Math.PI / 360) / h;
	dsCapNhat.forEach(f => f(tCanh));
	if (dangChay) dd.capNhat(dt);
	mocCay.dat(dd.s, tCanh, dd.tan); mocCay.datCaoPx(h);
	hauKy.mau.uniforms.uThoiGian.value = tCanh;
	dam.forEach(d => d.capNhat(camera.position));
	if (renderer.shadowMap.needsUpdate) tinhBong();
	if (mayDo && mayDo.veTho) renderer.render(canh, camera); else hauKy.composer.render();
}
function vong() {
	if (!dangChay) return;
	requestAnimationFrame(vong);
	dongHo.update(); const dt = dongHo.getDelta();
	if (mayDo.truoc) mayDo.truoc(dt);
	veKhung(Math.min(dt, 0.1));
	if (mayDo.sau) mayDo.sau();
	if (tuChinh) tuChinh.khung(dt);
	dem_++;
	const n = performance.now();
	if (n - tDo > 1000) { if (!mayDo.dangDo) $('fps').textContent = Math.round(dem_ * 1000 / (n - tDo)) + ' khung/giây' + (tuChinh && tuChinh.tiLe < 1 ? ' · độ nét ' + Math.round(tuChinh.tiLe * 100) + '%' : ''); dem_ = 0; tDo = n; }
}
// các phần có thể tắt riêng khi đo (?do)
const anDi = (...ds) => [() => ds.forEach(o => { o().visible = false; }), () => ds.forEach(o => { o().visible = true; })];
const congTac = () => { const nhomDam = dam.map(d => () => d.nhom), msaa = [() => mayDo.datMSAA(0), () => mayDo.datMSAA(MSAA)]; return [['tắt hồ và ảnh soi', ...anDi(() => ho)], ['tắt mặt đất', ...anDi(() => canh.getObjectByName('đất'))], ['tắt cây đa', ...anDi(() => cayDa)], ['tắt rừng cây bạc', ...anDi(...nhomDam)], ['tắt đài thiên văn, bệ đáp', ...anDi(() => dai, () => beDap)], ['tắt quầng sáng', () => { hauKy.bloom.enabled = false; }, () => { hauKy.bloom.enabled = true; }], ['tắt khử răng cưa', ...msaa]]; };
addEventListener('resize', () => {
	camera.aspect = innerWidth / innerHeight; camera.fov = gocNhin(); camera.updateProjectionMatrix(); huongDinh();
	renderer.setSize(innerWidth, innerHeight); hauKy && hauKy.datKichThuoc(innerWidth, innerHeight);
});

// Card đồ họa bị ngắt giữa chừng (máy vừa ngủ dậy, trình điều khiển khởi động lại): các ảnh card tự vẽ lúc mở cảnh mất hết, nên mời mở lại từ đầu.
renderer.domElement.addEventListener('webglcontextlost', () => { dangChay = false; MT.mat(); });

// ---------- Nút bấm, lời dẫn, tiếng ----------
function suKien(ten, x) {
	if (ten === 'bong') renderer.shadowMap.needsUpdate = true;
	else if (ten === 'pha') { $('nChinh').textContent = MT.NUT[x]; $('nChinh').disabled = !['cho', 'leoDuoc', 'dinh', 'layXong', 'het'].includes(x); $('loi').innerHTML = MT.LOI[x] || ''; }
	else if (ten === 'tour') { document.body.classList.toggle('dang-bay', x); $('nBay').querySelector('span').textContent = x ? 'Dừng bay' : 'Tự bay'; $('nBay').setAttribute('aria-pressed', x); }
	else if (ten === 'nhat') { tieng.nhat(); MT.lay(); }
	else if (tieng[ten]) tieng[ten](x);
}
suKien('pha', 'cho');
$('nChinh').addEventListener('click', () => { tieng.nen(); dd && dd.bam(); });
$('nBay').addEventListener('click', () => { tieng.nen(); dd && dd.batTour(); });
const veTieng = () => { $('nTieng').setAttribute('aria-pressed', tieng.bat); $('nTieng').querySelector('.song').style.opacity = tieng.bat ? 1 : 0.15; };
$('nTieng').addEventListener('click', () => { tieng.dat(!tieng.bat); veTieng(); }); veTieng();
{ // chạm nhẹ vào cuộn dây hoặc quả cầu; trên đỉnh cây thì kéo để ngó quanh; đang tự bay mà chạm vào cảnh thì dừng
	const c = renderer.domElement, tia = new THREE.Raycaster(), v = new THREE.Vector2(); let x0 = 0, y0 = 0, x1 = 0, y1 = 0, giu = false;
	c.addEventListener('pointerdown', e => { giu = true; x0 = x1 = e.clientX; y0 = y1 = e.clientY; if (dd && dd.dangTour) dd.tatTour(); });
	addEventListener('pointermove', e => { if (!giu || !dd) return; if (dd.che === 'dinh') dd.ngo(e.clientX - x1, e.clientY - y1); x1 = e.clientX; y1 = e.clientY; });
	addEventListener('pointerup', e => { if (!giu) return; giu = false; if (!dd || Math.hypot(e.clientX - x0, e.clientY - y0) > 7) return; v.set(e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2); tia.setFromCamera(v, camera); if (dd.chamVao(tia)) tieng.nen(); });
	addEventListener('keydown', e => { if (e.key === 'Escape' && dd && dd.dangTour) dd.tatTour(); });
}
document.querySelectorAll('[data-che-do]').forEach(b => b.addEventListener('click', () => datKieu(phongCach, b.dataset.cheDo)));
$('nChatLuong').querySelector('span').textContent = TEN_MUC[chatLuong];
$('nChatLuong').addEventListener('click', () => MT.doiMuc(MUC[(MUC.indexOf(chatLuong) + 1) % 3])); // đổi mức thì dựng lại cảnh từ đầu
{ // toàn màn hình (iPhone không cho trang web làm việc này nên nút tự ẩn)
	const n = $('nToan'), g = document.documentElement; n.hidden = !document.fullscreenEnabled;
	n.addEventListener('click', () => { const h = document.fullscreenElement ? document.exitFullscreen() : g.requestFullscreen(); h && h.catch && h.catch(() => { n.hidden = true; }); });
	document.addEventListener('fullscreenchange', () => { const t = !!document.fullscreenElement; n.setAttribute('aria-pressed', t); n.querySelector('span').textContent = t ? 'Thu nhỏ' : 'Toàn màn hình'; });
}

window.__mau = {
	san: false, loi: null, noiBo: { THREE, canh, camera, renderer, doCao, kcHo, BO_CUC, CHE_DO, PHONG_CACH, TD, get troi() { return troi; }, get ho() { return ho; }, get hauKy() { return hauKy; }, dam, matBay, DAI_BAY, THA_LUC, CHANG, matLeo, LEO, GIAY, BAC, QUA, XEM, CAM_DAU, get mocCay() { return mocCay; }, get dd() { return dd; }, get tLa() { return tLaDung; } },
	dung() { dangChay = false; }, datTiLe,
	tuGiuMuot(tiLe) { if (THAP) tuChinh = taoTuChinh({ mucTieu: 30, datTiLe, sanToiThieu: 0.6, batDau: tiLe }); },
	chay() { if (!dangChay) { dangChay = true; dongHo.update(); vong(); } },
	kham: () => mayDo.kham(), veKhung,
	ve({ t, cheDo: cd, kieu, cam, nhin, fov, moc = -1, leo, tour, tan = 0 } = {}) {
		if (t !== undefined) tCanh = t;
		dd.s = moc; dd.tan = tan;
		if (tour !== undefined) { const k = matBay(tour); cam = k.mat.toArray(); nhin = k.nhin.toArray(); dd.s = tour >= THA_LUC ? tour - THA_LUC : -1; }
		if (dd.s >= 0) renderer.shadowMap.needsUpdate = true;
		if (leo !== undefined) { dd.s = GIAY.xong + leo; const k = matLeo(leo); cam = k.mat.toArray(); nhin = k.nhin.toArray(); }
		if ((cd && cd !== cheDo) || (kieu && kieu !== phongCach)) datKieu(kieu || phongCach, cd || cheDo);
		cam = cam || CAM_DAU; nhin = nhin || NHIN_DAU; // không ghi góc nào thì về góc đầu
		camera.fov = fov || gocNhin(); camera.updateProjectionMatrix();
		camera.position.set(...cam); dieuKhien.target.set(...nhin); camera.lookAt(...nhin);
		camera.updateMatrixWorld();
		const t0 = performance.now(); veKhung(0); const gl = renderer.getContext(); gl.finish();
		return Math.round(performance.now() - t0);
	},
	// đếm tam giác từng khối trong cảnh, để biết phần nào nặng
	demHinh() {
		const ds = []; canh.traverse(o => { if (!o.isMesh && !o.isPoints) return; const g = o.geometry, n = (g.index ? g.index.count : g.attributes.position.count) / 3 * (o.isInstancedMesh ? o.count : 1); ds.push([Math.round(n), o.isInstancedMesh ? o.count : 1, o.material.type, o.name || (o.parent && o.parent.name) || '', o.layers.mask]); });
		return { tong: ds.reduce((s, a) => s + a[0], 0), khoi: ds.length, nang: ds.sort((a, b) => b[0] - a[0]).slice(0, 24) };
	},
	// số lệnh vẽ và tam giác thật sự gửi xuống card trong một khung (gồm cả lần vẽ ảnh soi dưới hồ)
	demKhung(o) { const i = renderer.info; this.ve(o); i.autoReset = false; i.reset(); this.ve(o); const r = { goi: i.render.calls, tamGiac: i.render.triangles }; i.autoReset = true; return r; },
	// chạy nhịp trò chơi mà không vẽ hình: dùng cho bài kiểm tự động
	buoc(giay, dt = 0.05) { for (let t = 0; t < giay - 1e-9; t += dt) { tCanh += dt; dd.capNhat(dt); mocCay.dat(dd.s, tCanh, dd.tan); } return { pha: dd.pha, che: dd.che, s: +dd.s.toFixed(2), tour: +dd.tour.toFixed(2), cam: camera.position.toArray().map(v => +v.toFixed(3)) }; },
	datKieu, thongTin: () => ({ card: card.gon, chatLuong, cheDo, phongCach, tamGiac: renderer.info.render.triangles, goi: renderer.info.render.calls, hinh: renderer.info.memory.geometries, anh: renderer.info.memory.textures })
};
dung().then(() => {
	mayDo = taoMayDo({ renderer, canh, camera, hauKy, card, chatLuong, tenMuc: TEN_MUC[chatLuong], layCheDo: () => CHE_DO[cheDo].ten, veKhung, congTac: congTac(), hienFps: s => { $('fps').textContent = s; }, msaa: MSAA, luonHien: thamSo.has('chan') });
	dangChay = false; window.__mau.san = true; MT.xong(window.__mau); // vỏ ngoài đo thử rồi mới gọi chay()
}).catch(e => { window.__mau.loi = String(e && e.stack || e); MT.hong(e); });
