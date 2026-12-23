// Đạo diễn: giữ nhịp trò chơi (thả dây → cây mọc → leo → lấy bụi trăng → xuống) và lái máy quay trong lúc đó.
// main.js chỉ hỏi: bây giờ là giây thứ mấy của cây (s), cây đang tan bao nhiêu (tan), và để hàm này đặt máy quay.
import * as THREE from 'three';
import { GIAY, LEO, matLeo, BAC, QUA } from './cay-moc.js';
import { matBay, DAI_BAY, THA_LUC } from './duong-bay.js';
import { BO_CUC } from './dat-trang.js';

const V = THREE.Vector3, T = BO_CUC.moc, muot = x => { x = Math.min(1, Math.max(0, x)); return x * x * x * (x * (x * 6 - 15) + 10); };
const XEM = [[new V(-2.4, 2.4, 0.2), new V(-6.6, 2.7, -14.4)], [new V(-3.5, 3.1, 3.4), new V(-4.4, 6.3, -13.8)]]; // chỗ đứng xem lúc dây rơi, và lúc cây mọc xong
const TAN_LAU = 2.4;
export { XEM };

export function taoDaoDien({ camera, dieuKhien, mocCay, chan, su }) {
	const D = { s: -1, tan: 0, pha: 'cho', che: 'tuDo', tour: 0 };
	let bay = null, tLeo = 0, tHut = -1, bacKeu = 0, bong = 0, changCu = -1, dapCu = -1, xoay = null, daNhat = false;
	const mat = new V(), nhin = new V(), q = new THREE.Quaternion(), m4 = new THREE.Matrix4(), huong = new V();
	const doi = p => { D.pha = p; su('pha', p); };
	const quat = (p, n) => q.setFromRotationMatrix(m4.lookAt(p, n, camera.up)).clone();
	// bay tới (p, n) trong ít giây, nhấc nhẹ lên giữa chừng để khỏi quệt mặt hồ
	const bayToi = (p, n, giay, xong) => { D.che = 'bay'; dieuKhien.enabled = false; bay = { a: camera.position.clone(), qa: camera.quaternion.clone(), b: p.clone(), qb: quat(p, n), t: 0, giay, cao: Math.min(9, camera.position.distanceTo(p) * 0.12), xong }; };
	// trả máy quay cho người xem, không giật hình: tâm xoay nằm đúng trên hướng đang nhìn
	const traLai = xa => { D.che = 'tuDo'; camera.getWorldDirection(huong); dieuKhien.target.copy(camera.position).addScaledVector(huong, xa || 10); dieuKhien.enabled = true; dieuKhien.update(); };
	const thaDay = () => { D.s = 0; D.tan = 0; bacKeu = 0; bong = 0; daNhat = false; mocCay.datNhat(0); mocCay.datHut(0); doi('roi'); su('tha'); };

	const HANH = {
		cho() { bayToi(XEM[0][0], XEM[0][1], Math.min(3.2, 1.2 + camera.position.distanceTo(XEM[0][0]) * 0.05), () => { D.che = 'xem'; thaDay(); }); doi('toi'); },
		leoDuoc() { const k = matLeo(0, mat, nhin); doi('leo'); bayToi(k.mat, k.nhin, 2.6, () => { D.che = 'leo'; tLeo = 0; changCu = dapCu = -1; }); },
		dinh() { if (daNhat) return; daNhat = true; tHut = 0; su('nhat'); doi('lay'); },
		layXong() { doi('xuong'); bayToi(XEM[1][0], XEM[1][1], 4.2, () => { traLai(XEM[1][0].distanceTo(XEM[1][1])); doi('het'); }); },
		het() { doi('tan'); D.tan = 0.0001; }
	};
	return Object.assign(D, {
		bam() { if (D.che === 'tour') return; const h = HANH[D.pha]; if (h) h(); },
		batTour() { if (D.che === 'tour') return this.tatTour(); if (!['cho', 'leoDuoc', 'het'].includes(D.pha)) return; const k = matBay(0, mat, nhin); D.tour = -1; bayToi(k.mat, k.nhin, Math.min(4, 0.6 + camera.position.distanceTo(k.mat) * 0.05), () => { D.che = 'tour'; D.tour = 0; dieuKhien.enabled = false; }); su('tour', true); },
		tatTour() { if (D.tour < 0 || D.che === 'tour') { bay = null; D.tour = 0; traLai(14); su('tour', false); } },
		get dangTour() { return D.che === 'tour' || D.tour < 0; },
		// trên đỉnh: kéo để ngó quanh tại chỗ
		ngo(dx, dy) { if (!xoay) return; xoay.y -= dx * 0.0032; xoay.x = Math.max(-1.25, Math.min(1.25, xoay.x - dy * 0.0032)); },
		chamVao(tia) { // tia = Raycaster đã hướng theo chỗ bấm
			if (D.pha === 'dinh' && tia.ray.distanceToPoint(QUA) < 0.62) { this.bam(); return true; }
			if (D.pha === 'cho' && D.che === 'tuDo' && tia.ray.distanceToPoint(huong.set(T.x, 3.3, T.z)) < 1.3) { this.bam(); return true; }
			return false;
		},
		capNhat(dt) {
			if (D.s >= 0 && D.pha !== 'tan') D.s = Math.min(D.s + dt, 1e6);
			if (D.pha === 'tan') { D.tan = Math.min(1, D.tan + dt / TAN_LAU); if (D.tan >= 1) { D.s = -1; D.tan = 0; mocCay.datNhat(0); su('bong'); doi('cho'); } }
			// các mốc của cây: chạm hồ, từng bậc kết tinh, nở xong
			if (D.pha === 'roi' && D.s >= GIAY.cham) { doi('moc'); su('cham'); }
			if (D.pha === 'moc') {
				const k = mocCay.moc; while (bacKeu < BAC.length && k > BAC[bacKeu].luc + 0.03) su('bac', bacKeu++);
				const moc = Math.floor((D.s - GIAY.bat) / 1.6); if (moc > bong && D.s < GIAY.xong) { bong = moc; su('bong'); }
				if (D.s >= GIAY.xong) { su('bong'); su('no'); if (D.che === 'xem') traLai(XEM[1][0].distanceTo(XEM[1][1])); doi('leoDuoc'); }
			}
			if (tHut >= 0) { tHut += dt; mocCay.datHut(Math.min(1, tHut / 1.7)); if (tHut > 1.7) { tHut = -1; mocCay.datNhat(1); mocCay.datHut(0); doi('layXong'); } }
			// máy quay
			if (D.che === 'bay' && bay) {
				bay.t += dt; const k = muot(bay.t / bay.giay); camera.position.lerpVectors(bay.a, bay.b, k); camera.position.y += Math.sin(Math.PI * k) * bay.cao; camera.quaternion.slerpQuaternions(bay.qa, bay.qb, k);
				if (bay.t >= bay.giay) { const x = bay.xong; bay = null; x && x(); }
			} else if (D.che === 'xem') {
				const k = muot((D.s - GIAY.cham - 0.4) / (GIAY.moc * 0.82)); camera.position.lerpVectors(XEM[0][0], XEM[1][0], k); nhin.lerpVectors(XEM[0][1], XEM[1][1], k); camera.lookAt(nhin);
			} else if (D.che === 'leo') {
				tLeo += dt; matLeo(Math.min(tLeo, LEO.dai), mat, nhin); camera.position.copy(mat); camera.lookAt(nhin);
				const c = LEO.chang.findIndex(k => tLeo < k.t0 + k.nhun + k.bay); if (c >= 0 && c !== changCu && tLeo > LEO.chang[c].t0 + LEO.chang[c].nhun) { changCu = c; su('nhay'); } const d = c < 0 ? LEO.chang.length : c; if (d !== dapCu && d > 0) su('dap', d); dapCu = d;
				if (tLeo >= LEO.dai) { D.che = 'dinh'; const e = new THREE.Euler().setFromQuaternion(camera.quaternion, 'YXZ'); xoay = { x: e.x, y: e.y }; doi('dinh'); }
			} else if (D.che === 'dinh' && xoay) {
				camera.quaternion.setFromEuler(new THREE.Euler(xoay.x, xoay.y, 0, 'YXZ'));
			} else if (D.che === 'tour') {
				D.tour += dt; if (D.pha === 'cho' && D.tour >= THA_LUC) thaDay();
				if (D.tour >= DAI_BAY) { D.tour = 0; traLai(14); su('tour', false); return; }
				matBay(D.tour, mat, nhin); camera.position.copy(mat); camera.lookAt(nhin);
			} else if (D.che === 'tuDo') { dieuKhien.update(); chan(camera.position); }
			if (D.che !== 'dinh') xoay = null;
		}
	});
}
