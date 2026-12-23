// Dựng cảnh Cổng Triều và mọi điều khiển của nó: góc nhìn, mưa, Ferro. Trang xem thử và game cùng dùng file này.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { CHUNG, caiSuongMu, caiMepBong, caiBoDenTat } from './chung.js';
import { veVanSan } from './van-san.js';
import { taoHauKy } from './hau-ky.js';
import { taoVinhXa } from './vinh-xa.js';
import { moGoi, taoVatLieuDaNan, taoDaNan } from './da-cong.js';
import { C, taoDoDong, taoDenTreo, taoRong, DONG, SANG } from './cong.js';
import { taoTroi, moiTruong } from './troi-cong.js';
import { taoFerro } from './ferro-3d.js';
import { taoMua } from './mua.js';
import { taoBien } from './bien.js';

const V = THREE.Vector3, em = t => t * t * t * (t * (t * 6 - 15) + 10);
// Ba góc nhìn: vị trí mắt, điểm nhìn, độ mở; doc: bản cho màn hình dọc.
export const GOC_NHIN = {
	xa: { cam: [-3.4, 2.7, 27], nhin: [0.1, 6.6, 0], fov: 50, doc: { cam: [-2.2, 2.7, 28.5], nhin: [0.1, 6.4, 0], fov: 68 } },
	ferro: { cam: [-1.5, 2.75, 7.6], nhin: [0.05, 2.75, 0.9], fov: 38, doc: { cam: [-0.9, 2.7, 7.2], nhin: [0, 2.7, 0.9], fov: 50 } },
	gap: { cam: [-1.55, 2.95, 7.7], nhin: [0.05, 2.30, 0.9], fov: 40, doc: { cam: [-0.9, 2.95, 7.9], nhin: [0.02, 1.85, 0.9], fov: 54 } }, // hai góc dùng trong truyện: chừa chỗ cho khung chữ ở dưới
	mat: { cam: [-0.66, 3.45, 5.75], nhin: [0.03, 2.92, 1.0], fov: 38, doc: { cam: [-0.42, 3.42, 6.15], nhin: [0.02, 2.44, 1.0], fov: 50 } },
	chon: { cam: [-0.62, 3.40, 6.25], nhin: [0.02, 3.98, 1.0], fov: 40, doc: { cam: [-0.45, 3.05, 7.75], nhin: [0.02, 1.72, 1.0], fov: 54 } }, // lúc người chơi trả lời ông: màn hình ngang thì mặt ông nằm dưới hai nút, màn hình dọc thì nằm trên
	vom: { cam: [2.6, 1.75, 8.2], nhin: [-0.6, 9.4, -6], fov: 68, doc: { cam: [1.8, 1.75, 9.4], nhin: [-0.4, 9.2, -6], fov: 78 } }
};

let daCai = false;
function bangTen() { // biển đồng nhỏ bắt vít trên tảng đá bên trái: chữ khắc chìm, đồng xỉn ở góc
	const W = 640, H = 256, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'), g = x.createRadialGradient(W / 2, H / 2, 40, W / 2, H / 2, 360); g.addColorStop(0, '#d2a55c'); g.addColorStop(0.65, '#a87734'); g.addColorStop(1, '#4e5a44'); x.fillStyle = g; x.fillRect(0, 0, W, H);
	for (let i = 0; i < 260; i++) { x.fillStyle = `rgba(${i % 3 ? '60,40,16' : '90,130,110'},${0.05 + 0.08 * Math.random()})`; x.beginPath(); x.arc(Math.random() * W, Math.random() * H, 1 + Math.random() * 7, 0, 7); x.fill(); }
	const vien = (o, m, w) => { x.strokeStyle = m; x.lineWidth = w; x.strokeRect(20 + o, 20 + o, W - 40, H - 40); }; vien(1.5, 'rgba(255,226,160,.55)', 4); vien(0, '#3a2509', 4);
	x.textAlign = 'center'; x.font = '600 76px "Cormorant Garamond", Georgia, serif'; for (const [t, y] of [['Tảng Đá', 112], ['Bên Trái', 194]]) { x.fillStyle = 'rgba(255,228,165,.6)'; x.fillText(t, W / 2 + 1.6, y + 2.2); x.fillStyle = '#2a1806'; x.fillText(t, W / 2, y); }
	for (const [i, j] of [[44, 44], [W - 44, 44], [44, H - 44], [W - 44, H - 44]]) { x.fillStyle = '#2b1a08'; x.beginPath(); x.arc(i, j, 13, 0, 7); x.fill(); x.fillStyle = '#c99a50'; x.beginPath(); x.arc(i, j, 10, 0, 7); x.fill(); x.strokeStyle = '#2b1a08'; x.lineWidth = 3; x.beginPath(); x.moveTo(i - 7, j - 4); x.lineTo(i + 7, j + 4); x.stroke(); }
	const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; const kim = new THREE.MeshStandardMaterial({ color: 0x8a6430, metalness: 1, roughness: 0.45 }), mat = new THREE.MeshStandardMaterial({ map: t, color: 0x8f8272, metalness: 0.6, roughness: 0.55 });
	const m = new THREE.Mesh(new THREE.BoxGeometry(1.02, 0.41, 0.035), [kim, kim, kim, kim, mat, kim]); m.castShadow = true; return m;
}

export async function dungCanh(khung, { cl = 'vua', tienDo = () => {}, giuKhung = false, xoay = true, giam = false } = {}) {
	const CAO = cl === 'cao', THAP = cl === 'thap', nghi = () => new Promise(r => requestAnimationFrame(() => setTimeout(r, 0)));
	if (!daCai) { daCai = true; caiSuongMu(); caiMepBong(); caiBoDenTat(); } // sửa thư viện một lần, trước khi dựng vật liệu
	const co = () => [Math.max(1, khung.clientWidth || innerWidth), Math.max(1, khung.clientHeight || innerHeight)]; let [W, H] = co();
	const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: giuKhung });
	const TI_LE = Math.min(devicePixelRatio, CAO ? 2 : THAP ? 1.5 : 1.25);
	renderer.setPixelRatio(TI_LE); renderer.setSize(W, H); renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.12; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.shadowMap.autoUpdate = false;
	khung.appendChild(renderer.domElement);
	const canh = new THREE.Scene(); canh.fog = new THREE.FogExp2(0x46506a, 0.0030);
	const camera = new THREE.PerspectiveCamera(47, W / H, 0.1, 6000); camera.layers.enable(1); // lớp 1: vật không cần soi trong nước
	const dk = new OrbitControls(camera, renderer.domElement); Object.assign(dk, { enableDamping: true, dampingFactor: 0.06, maxPolarAngle: Math.PI * 0.62, minDistance: 3, maxDistance: 80, enablePan: false, enabled: xoay });

	// ---------- góc nhìn ----------
	const layGoc = ten => { const g = GOC_NHIN[ten]; return W / H < 0.85 ? g.doc : g; };
	let gocNay = 'xa', bay = null; const nen = { p: new V(), n: new V(), f: 50 }, tay = { a: 0, b: 0, z: 1, aD: 0, bD: 0, zD: 1 }, _c = new THREE.Spherical(), _o = new V();
	const datGoc = g => { nen.p.set(...g.cam); nen.n.set(...g.nhin); nen.f = g.fov; tay.a = tay.aD = tay.b = tay.bD = 0; tay.z = tay.zD = 1; camera.position.set(...g.cam); dk.target.set(...g.nhin); camera.fov = g.fov; camera.updateProjectionMatrix(); dk.update(); };
	datGoc(layGoc('xa'));
	const den = (ten, giay = 2.6) => new Promise(xong => { gocNay = ten; const g = layGoc(ten); if (giay <= 0) { bay = null; datGoc(g); xong(); return; }
		if (bay) bay.xong(); dk.enabled = false; tay.aD = tay.bD = 0; tay.zD = 1; bay = { t: 0, giay, c0: (xoay ? camera.position : nen.p).clone(), n0: (xoay ? dk.target : nen.n).clone(), f0: xoay ? camera.fov : nen.f, c1: new V(...g.cam), n1: new V(...g.nhin), f1: g.fov, xong }; });

	// ---------- dựng ----------
	tienDo('Đang gọi mưa về trời…', 0.08); await nghi();
	veVanSan(renderer, cl);
	const troi = taoTroi(renderer, cl); canh.add(troi.vom, troi.sao); canh.environment = moiTruong(renderer, troi); canh.environmentIntensity = 1.15;
	const mt = troi.U.uTrang.value;
	CHUNG.uSunDir.value.copy(mt); CHUNG.uSunCol.value.setRGB(1.0, 0.76, 0.46); CHUNG.uDem.value = 0.6; CHUNG.uSuongMt.value.copy(mt); CHUNG.uSuongMtMau.value.setRGB(0.66, 0.39, 0.33); CHUNG.uSuongCao.value.set(0, 0.02);
	// đèn: trăng sau cổng tạo viền sáng; ánh trời xanh phía trước cho thấy mặt đá; đèn lồng ấm
	const trang = new THREE.DirectionalLight(0xffcf94, 3.0); trang.position.copy(mt).multiplyScalar(60).add(new V(0, 6, 0)); trang.target.position.set(0, 6, 0);
	const truoc = new THREE.DirectionalLight(0x9db8ff, 1.75); truoc.position.set(-22, 26, 30); truoc.target.position.set(0, 5, 0); truoc.castShadow = true; truoc.shadow.mapSize.setScalar(THAP ? 1024 : 2048); Object.assign(truoc.shadow.camera, { left: -18, right: 18, bottom: -14, top: 18, near: 5, far: 90 }); truoc.shadow.bias = -0.0004; truoc.shadow.normalBias = 0.04;
	trang.position.copy(mt).multiplyScalar(60).add(trang.target.position); trang.castShadow = true; trang.shadow.mapSize.setScalar(THAP ? 1024 : 2048); Object.assign(trang.shadow.camera, { left: -15, right: 15, bottom: -9, top: 11, near: 20, far: 100 }); trang.shadow.bias = -0.0006; trang.shadow.normalBias = 0.05;
	canh.add(trang, trang.target, truoc, truoc.target, new THREE.HemisphereLight(0x5f86c8, 0x1c4a58, 0.75));
	tienDo('Đang xếp lại cổng đá…', 0.3); await nghi();
	const dong = DONG(), dongToi = DONG(0xb67a38, 0.4), sang = SANG(0.12, 0.92, 1.10, 1.5);
	const congTo = new THREE.Group(); const vlDa = taoVatLieuDaNan(renderer, { thap: THAP }), hinhDa = await moGoi(globalThis.CT_DA), khoi = taoDaNan(hinhDa, vlDa); congTo.add(khoi.cong, taoDoDong(dong, sang), taoRong(THAP)); canh.add(congTo, khoi.nen, khoi.da);
	for (const b of [-1, 1]) { const d = taoDenTreo(dongToi); d.position.set(b * C.cx, 5.0, C.day / 2 - 0.05); canh.add(d); const p = new THREE.PointLight(0xff9a45, 26, 14, 1.9); p.position.set(b * C.cx, 5.0, C.day / 2 + 1.0); canh.add(p); }
	const bang = bangTen(); bang.position.set(-10.86, 0.70, 6.40); bang.rotation.set(-0.10, 0.565, 0.03, 'YXZ'); canh.add(bang);
	tienDo('Đang đánh thức Bá tước Ferro…', 0.5); await nghi();
	const ferro = taoFerro(await moGoi(globalThis.CT_FERRO), { thap: THAP }); ferro.position.set(0, C.sanY - 0.03, 1.0); ferro.scale.setScalar(1.12); canh.add(ferro);
	const soi = new THREE.PointLight(0xffb56a, 7, 7, 1.8); soi.position.set(-1.8, 3.6, 4.4); canh.add(soi);
	tienDo('Đang rót biển phẳng như gương…', 0.66); await nghi();
	const mua = taoMua(THAP ? 800 : CAO ? 2300 : 1700); mua.gon.layers.set(1); canh.add(mua.mua, mua.gon); const vinhXa = taoVinhXa(hinhDa, mua.U); canh.add(vinhXa);
	const bien = taoBien(renderer, { cl, mt, muaU: mua.U, tiLe: W / H }); canh.add(bien);
	const hauKy = taoHauKy(renderer, canh, camera, W, H, { msaa: THAP ? 2 : 4 }); hauKy.tia.uniforms.uManh.value = 0; hauKy.bloom.strength = 0.42; hauKy.bloom.threshold = 1.1; hauKy.bloom.radius = 0.5;
	for (const [k, v] of Object.entries({ uToiGoc: 0.26, uAm: 0.18, uLanh: 0.20, uBaoHoa: 1.14, uTuongPhan: 0.20, uHat: 0.008, uLechMau: 0.0005 })) hauKy.mau.uniforms[k].value = v;
	renderer.shadowMap.needsUpdate = true;
	// dịch mọi chất liệu cùng lúc rồi vẽ nháp một khung, để lúc xem không bị khựng
	tienDo('Đang thắp đèn lồng…', 0.8); await nghi();
	const gom = ds => { const g = new THREE.Group(); ds.forEach(m => g.add(new THREE.Mesh(new THREE.PlaneGeometry(1, 1), m))); return g; };
	renderer.setRenderTarget(hauKy.composer.renderTarget1); const dich = [renderer.compileAsync(canh, camera)]; if (hauKy.chatLieu) dich.push(renderer.compileAsync(gom(hauKy.chatLieu), camera));
	renderer.setRenderTarget(null); dich.push(renderer.compileAsync(gom([hauKy.mau.material]), camera)); await Promise.all(dich);

	// ---------- mỗi khung hình ----------
	let gio = 12, quay = 0, ri = { v: 1, dich: 1, toc: 0.28 }, trong = { v: 0, dich: 0, toc: 1 }, bong = 0, soKhung = 0, luot = 0;
	const LIKO = new V(2.3, 2.1, 5.6); // trong truyện Liko đứng bên phải người xem, thấp hơn Ferro
	const F = ferro.userData, U = F.U, hen = [], cho = giay => new Promise(r => hen.push({ con: giay, r, luot })); // đếm theo đồng hồ của cảnh: máy chậm thì mọi thứ cùng chậm, không lệch nhịp
	const tien = (o, dt) => { if (o.v !== o.dich) o.v += Math.sign(o.dich - o.v) * Math.min(Math.abs(o.dich - o.v), o.toc * dt); };
	function capNhat(dt) {
		gio += dt; CHUNG.uTime.value = gio; bien.position.y = CHUNG.uNuoc.value = 0.03 * Math.sin(gio * 0.55); mua.khung(dt); quay += mua.S.v / 3.4 * 0.0016 * dt; troi.U.uQuay.value = quay; vinhXa.userData.khung(gio); // bão quay theo mưa: mưa đứng thì bão đứng
		for (let i = hen.length - 1; i >= 0; i--) if ((hen[i].con -= dt) <= 0) hen.splice(i, 1)[0].r();
		tien(ri, dt); tien(trong, dt); U.uRi.value = ri.v; U.uTrong.value = em(trong.v); F.khung(dt, camera); F.vay.userData.khung(dt, ri.v, mua.S.v);
		if (bong > 0) { bong -= dt; if (soKhung++ % (THAP ? 6 : 2) === 0) renderer.shadowMap.needsUpdate = true; } // chỉ lúc Ferro giơ tay mới phải vẽ lại bóng đổ
		if (bay) { bay.t += dt; const k = em(Math.min(1, bay.t / bay.giay)); nen.p.lerpVectors(bay.c0, bay.c1, k); nen.n.lerpVectors(bay.n0, bay.n1, k); nen.f = bay.f0 + (bay.f1 - bay.f0) * k; if (xoay) { camera.position.copy(nen.p); dk.target.copy(nen.n); camera.fov = nen.f; camera.updateProjectionMatrix(); camera.lookAt(dk.target); } if (bay.t >= bay.giay) { const b = bay; bay = null; if (xoay) { dk.enabled = true; dk.update(); } b.xong(); } }
		if (!xoay) { // trong truyện: đứng ở góc nền, trôi rất nhẹ cho có chiều sâu, cộng độ nghiêng khi người chơi kéo
			const k = 1 - Math.exp(-7 * dt); tay.a += (tay.aD - tay.a) * k; tay.b += (tay.bD - tay.b) * k; tay.z += (tay.zD - tay.z) * k; _c.setFromVector3(_o.subVectors(nen.p, nen.n)); _c.theta += tay.a + (giam ? 0 : 0.010 * Math.sin(gio * 0.23)); _c.phi = Math.min(1.72, Math.max(0.5, _c.phi + tay.b + (giam ? 0 : 0.004 * Math.sin(gio * 0.31 + 1)))); _c.radius *= tay.z;
			camera.position.setFromSpherical(_c).add(nen.n); if (camera.position.y < 0.6) camera.position.y = 0.6; if (camera.fov !== nen.f) { camera.fov = nen.f; camera.updateProjectionMatrix(); } camera.lookAt(nen.n);
		}
		else if (!bay) { dk.update(); if (camera.position.y < 0.6) { camera.position.y = 0.6; camera.lookAt(dk.target); } }
	}
	const datRi = (dich, giay = 0) => { ri.dich = dich; if (giay <= 0) { ri.v = dich; U.uRi.value = dich; } else ri.toc = 1 / giay; }, datTrong = (dich, giay = 0) => { trong.dich = dich; if (giay <= 0) trong.v = dich; else trong.toc = 1 / giay; };
	// Phần 3b của truyện: Ferro uống Thuốc Hồi Âm, mưa khựng một nhịp, rỉ bong ra treo lơ lửng, kính trong lại, rồi mưa đổi chiều. Trang xem thử và game cùng gọi hàm này.
	async function uongThuoc({ bao = () => {}, bay: cho3 = true } = {}) {
		const l = ++luot, con = () => l === luot; F.nhin('mat'); F.net('ngoNgang'); bao('dua'); if (cho3) den('ferro', 2.4); await cho(cho3 ? 1.7 : 0.4); if (!con()) return;
		bong = 6; bao('uong'); F.net('trangTrong'); await F.uong(); if (!con()) return; mua.dat('dung'); bao('dung'); F.net('ngoNgang'); await cho(1.5); if (!con()) return;
		datRi(0, 4.4); F.net('khoc'); bao('bong'); await cho(3.4); if (!con()) return; datTrong(1, 1.5); await cho(1.5); if (!con()) return; F.net('vui'); bao('trong'); await cho(1.8); if (!con()) return;
		if (cho3) { den('xa', 3.6); await cho(1.7); if (!con()) return; } mua.dat('xuong'); bao('xuong'); await cho(3.4); return con();
	}
	async function doiMua(ngay) { luot++; hen.length = 0; const l = luot; if (F.dangUong) F.dungUong(); if (ngay) { datRi(0); datTrong(1); mua.dat('xuong', true); F.daiMagie(true); F.vay.userData.xoa(true); return; }
		F.daiMagie(true); mua.dat('xuong'); await cho(0.5); if (l !== luot) return; datRi(0, 3.2); datTrong(1, 3.4); }
	function datLai(ngay) { luot++; hen.length = 0; F.dungUong(); F.daiMagie(false); F.cui(false); F.noi(false); F.vay.userData.xoa(); F.nhin(null); F.net('choDoi', !!ngay); datRi(1, ngay ? 0 : 0.8); datTrong(0, ngay ? 0 : 0.8); mua.dat('len', !!ngay); }
	const ve = () => hauKy.composer.render();
	function dep() { luot++; canh.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => m.dispose()); }); hauKy.composer.dispose(); dk.dispose(); renderer.dispose(); renderer.forceContextLoss(); renderer.domElement.remove(); }
	const kichThuoc = () => { [W, H] = co(); camera.aspect = W / H; if (!bay) { const g = layGoc(gocNay); camera.fov = nen.f = g.fov; if (!xoay) { nen.p.set(...g.cam); nen.n.set(...g.nhin); } } camera.updateProjectionMatrix(); renderer.setSize(W, H); hauKy.datKichThuoc(W, H); bien.userData.datCo(W, H); troi.uPx.value = Math.max(1, H * renderer.getPixelRatio() / 900); };
	troi.uPx.value = Math.max(1, H * renderer.getPixelRatio() / 900);
	capNhat(0); { const cat = []; canh.traverse(o => { if (o.frustumCulled) { cat.push(o); o.frustumCulled = false; } }); ve(); cat.forEach(o => { o.frustumCulled = true; }); } // vẽ nháp: mọi khối, mọi ảnh lên card từ lúc này
	tienDo('Xong', 1); await nghi();
	return { renderer, canh, camera, dk, ferro, mua, bien, troi, hauKy, den, capNhat, ve, kichThuoc,
		get goc() { return gocNay; }, doiMua, cho, uong() { bong = 6; return F.uong(); }, noi: F.noi, cui: F.cui, nhinLiko: () => F.nhin(LIKO), nghieng(da, db) { tay.aD = Math.max(-0.75, Math.min(0.75, tay.aD + da)); tay.bD = Math.max(-0.42, Math.min(0.20, tay.bD + db)); }, gan(k) { tay.zD = Math.max(0.62, Math.min(1.35, tay.zD * k)); }, dep, datGio: t => { gio = t; }, datRi, datTrong, uongThuoc, datLai, net: F.net, nhin: F.nhin,
		datTiLe(k) { renderer.setPixelRatio(TI_LE * k); kichThuoc(); } };
}
