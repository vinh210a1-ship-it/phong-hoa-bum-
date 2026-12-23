// Tự khám và đo tốc độ trên máy người xem.
// (1) Lúc mở: đếm điểm ảnh hỏng, đo độ sáng khung; khung đen thì tắt dần từng bước hậu kỳ cho tới khi hiện hình.
// (2) ?do: lần lượt tắt từng phần của cảnh rồi đo thời gian card vẽ một khung, để biết phần nào nặng thật.
import * as THREE from 'three';
import { demDiemHong, timVatLieuHong, doSangKhung } from './chan-doan.js';

const DEN = 4; // khung có độ sáng trung bình dưới mức này (thang 0..255) coi như đen

export function taoMayDo({ renderer, canh, camera, hauKy, card, chatLuong, tenMuc, layCheDo, veKhung, congTac, hienFps, msaa, luonHien }) {
	const M = { veTho: false, dangDo: false }, hop = document.getElementById('chanDoan'), so = n => Number(n || 0).toLocaleString('vi-VN');
	const hien = (tieuDe, dong) => { hop.querySelector('h3').textContent = tieuDe; hop.querySelector('pre').textContent = dong.join('\n'); hop.hidden = false; };
	document.getElementById('nDongChan').addEventListener('click', () => { hop.hidden = true; });
	const coKhung = () => renderer.getDrawingBufferSize(new THREE.Vector2()).toArray();
	const veVaDo = () => { veKhung(0); return doSangKhung(renderer.domElement); };
	const datMSAA = n => { for (const rt of [hauKy.composer.renderTarget1, hauKy.composer.renderTarget2]) { rt.samples = n; rt.dispose(); } };
	M.datMSAA = datMSAA;

	M.kham = () => {
		const kq = { card: card.gon, cardTho: card.tho, chatLuong, cheDo: layCheDo(), khung: coKhung(), daSua: [] };
		try { const d = demDiemHong(renderer, canh, camera); Object.assign(kq, { hong: d.hong, vocuc: d.vc, diem: d.w * d.h, sangCanh: +d.sangTB.toFixed(3), sangMax: +d.sangMax.toFixed(1) }); } catch (e) { kq.loiDem = String(e && e.message || e); }
		kq.sangKhung = +veVaDo().toFixed(1);
		if (kq.sangKhung < DEN) {
			const thu = [
				['tắt quầng sáng', () => { hauKy.bloom.enabled = false; }, () => { hauKy.bloom.enabled = true; }],
				['tắt chỉnh màu', () => { hauKy.mau.enabled = false; }, () => { hauKy.mau.enabled = true; }],
				['tắt khử răng cưa', () => datMSAA(0), () => datMSAA(msaa)],
				['vẽ thẳng, bỏ hậu kỳ', () => { M.veTho = true; }, () => { M.veTho = false; }]
			];
			kq.thu = {};
			for (const [ten, bat, tra] of thu) { bat(); const s = veVaDo(); kq.thu[ten] = +s.toFixed(1); if (s >= DEN) { kq.daSua.push(ten); break; } tra(); }
			if (!kq.daSua.length) kq.daSua.push('chưa tìm ra cách');
		}
		if ((kq.hong || 0) + (kq.vocuc || 0) > 0) try { kq.vatLieu = timVatLieuHong(renderer, canh, camera); } catch (e) { kq.loiTim = String(e && e.message || e); }
		M.ketQua = kq; console.info('Mặt Trăng Bạc · tự khám', JSON.stringify(kq));
		if (kq.sangKhung < DEN || (kq.hong || 0) + (kq.vocuc || 0) > 0 || kq.loiDem || luonHien) {
			const dong = ['Card đồ họa: ' + kq.card, 'Chất lượng: ' + tenMuc + ' · ánh sáng: ' + kq.cheDo + ' · khung ' + kq.khung.join('×'),
				'Điểm ảnh hỏng (NaN / vô cực): ' + so(kq.hong) + ' / ' + so(kq.vocuc) + ' trên ' + so(kq.diem), 'Độ sáng cảnh: ' + kq.sangCanh + ' (lớn nhất ' + kq.sangMax + ') · khung cuối: ' + kq.sangKhung + '/255'];
			if (kq.thu) dong.push('Thử: ' + Object.entries(kq.thu).map(([k, v]) => k + ' → ' + v).join('; '));
			if (kq.daSua.length) dong.push('Đã tự sửa: ' + kq.daSua.join(', '));
			(kq.vatLieu || []).forEach(v => dong.push('Hỏng ở: ' + v.ten + ' ×' + v.so + ' @' + v.o + ' (' + v.hong + '/' + v.vc + ')'));
			if (kq.loiDem) dong.push('Lỗi khi đếm: ' + kq.loiDem); if (kq.loiTim) dong.push('Lỗi khi tìm: ' + kq.loiTim);
			hien('Tự chẩn đoán', dong);
		}
		return kq;
	};

	// Đo: mỗi lượt bỏ 1 giây đầu, lấy 3 giây sau. truoc/sau gọi quanh lệnh vẽ của mỗi khung.
	M.do = () => {
		const gl = renderer.getContext(), ext = gl.getExtension('EXT_disjoint_timer_query_webgl2'), pha = [['đầy đủ', null, null], ...congTac], BO = 1000, DO = 3000, cho = [], ra = [];
		let i = 0, t0 = performance.now(), hoi = null, gpu = [], dts = []; M.dangDo = true; hienFps('Đang đo 1/' + pha.length + '…');
		M.truoc = dt => {
			const bay = performance.now() - t0; if (bay > BO) dts.push(dt);
			if (ext && bay > BO) { hoi = gl.createQuery(); gl.beginQuery(ext.TIME_ELAPSED_EXT, hoi); }
			while (cho.length && gl.getQueryParameter(cho[0], gl.QUERY_RESULT_AVAILABLE)) { const q = cho.shift(); if (!gl.getParameter(ext.GPU_DISJOINT_EXT)) gpu.push(gl.getQueryParameter(q, gl.QUERY_RESULT) / 1e6); gl.deleteQuery(q); }
			if (bay <= BO + DO) return;
			gpu.sort((a, b) => a - b); ra.push([pha[i][0], gpu.length ? gpu[gpu.length >> 1] : NaN, dts.length / dts.reduce((x, y) => x + y, 1e-9)]);
			if (pha[i][2]) pha[i][2]();
			i++; gpu = []; dts = []; t0 = performance.now();
			if (i < pha.length) { pha[i][1](); hienFps('Đang đo ' + (i + 1) + '/' + pha.length + '…'); return; }
			M.dangDo = false; M.truoc = M.sau = null;
			const goc = ra[0][1], f = v => v < 10 ? v.toFixed(1) : Math.round(v);
			hien('Đo tốc độ trên máy này', ['Card: ' + card.gon + ' · chất lượng ' + tenMuc + ' · khung ' + coKhung().join('×'), ext ? 'Thời gian card vẽ 1 khung (ms, trung vị) · khung/giây' : 'Trình duyệt không cho đo thời gian card; chỉ có khung/giây (bị trần theo tần số màn hình)',
				...ra.map(([ten, ms, v]) => ten + ': ' + (Number.isFinite(ms) ? ms.toFixed(1) + ' ms' + (ten === ra[0][0] ? '' : ' (' + (ms >= goc ? '+' : '') + (ms - goc).toFixed(1) + ')') + ' · ' : '') + f(v) + ' khung/giây')]);
			M.ketQuaDo = ra; console.info('Mặt Trăng Bạc · đo', JSON.stringify(ra));
		};
		M.sau = () => { if (hoi) { gl.endQuery(ext.TIME_ELAPSED_EXT); cho.push(hoi); hoi = null; } };
	};
	return M;
}
