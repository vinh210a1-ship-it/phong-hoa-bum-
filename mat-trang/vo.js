/* MẶT TRĂNG BẠC: VỎ NGOÀI CỦA CẢNH. Trang này chạy trong khung do js/mat-trang.js của game mở.
   Mở ra thì chuyện gì xảy ra:
     1. Hiện ngay ảnh chụp sẵn từ chính cảnh 3D (anh/), đúng góc nhìn lúc mở đầu. Không ai phải nhìn màn đen.
     2. Phía sau, nạp ba file bằng thẻ script (chạy được khi bấm đúp index.html): cay-da-nan.js là cây đa đã nặn sẵn,
        trai-dat.js là ảnh Trái Đất, canh.js là mã cảnh đã đóng gói. Rồi dựng cảnh.
     3. Vẽ thử vài chục khung hình để đo. Đủ mượt thì ảnh tan ra thành 3D. Không đủ thì chơi bằng ảnh: vẫn đủ các bước,
        vẫn lấy được muối mặt trăng.
   Game nhớ giúp (gửi qua địa chỉ ?nho=): '1' luôn 3D · '0' luôn ảnh · 'yeu:<tên card>' đã đo và không đủ mượt ·
   'dang:<tên card>' lần trước trang tắt ngang lúc đang dựng · trống = tự đo.
   Lời trên nút và lời dẫn (NUT, LOI) dùng chung cho cả 3D lẫn ảnh, sửa ở đây là xong, không phải đóng gói lại. */
(() => {
	'use strict';
	const $ = id => document.getElementById(id), hoi = new URLSearchParams(location.search), than = document.body;
	const cha = parent !== window ? parent : null, gui = (mt, them) => { if (cha) cha.postMessage({ mt, ...them }, '*'); };
	const DA = hoi.get('da') === '1', NHO = hoi.get('nho') || '', TU_CHON = NHO === '1' || hoi.has('cl'); // TU_CHON: người chơi tự bấm chọn 3D hoặc mức hình, game không đo rồi đổi ý họ nữa
	const DU = 24; // khung/giây tối thiểu để dùng 3D

	const NUT = { cho: 'Thả dây đồng', toi: 'Đang tới cần cẩu…', roi: 'Dây đang rơi…', moc: 'Cây bạc đang mọc…', leoDuoc: 'Leo lên', leo: 'Đang leo…', dinh: 'Lấy muối mặt trăng', lay: 'Đang hứng muối…', layXong: 'Xuống hồ', xuong: 'Đang xuống…', het: 'Thả cuộn dây mới', tan: 'Cây tan vào hồ…' };
	const LOI = {
		cho: 'Có cuộn dây đồng treo trên hồ bạc. Thả xuống thử xem.',
		roi: 'Trọng lực ở đây chỉ bằng khoảng 1/6 Trái Đất, nên dây rơi rất chậm.',
		moc: 'Đồng nhường electron cho ion bạc. Bạc bám lại thành cành, đồng tan ra làm nước xanh lam.<br>Cu + 2AgNO<sub>3</sub> → Cu(NO<sub>3</sub>)<sub>2</sub> + 2Ag',
		leoDuoc: 'Đây là phản ứng thật được phóng to. Bản nhỏ nằm ở phòng Lab, mục “Cây bạc”.',
		leo: 'Người nhẹ hẳn đi, nhảy một lần hai bậc.',
		dinh: 'Muối mặt trăng chỉ có trong game. Chạm vào quả cầu để lấy.',
		layXong: DA ? 'Hũ muối này bạn đã có ở Xưởng bào chế.' : 'Muối mặt trăng đã nằm ở Xưởng bào chế.'
	};
	const che = ten => { than.className = ten + (hoi.has('so') ? ' so' : ''); }; // dang-mo: đang dựng · co-3d · bang-anh

	/* ---------- máy này dùng 3D hay ảnh ---------- */
	const CARD = (() => { // tên card đang vẽ cho trình duyệt; '' = không có WebGL2
		try {
			const g = document.createElement('canvas').getContext('webgl2', { powerPreference: 'high-performance' }); if (!g) return '';
			const x = g.getExtension('WEBGL_debug_renderer_info'), m = g.getExtension('WEBGL_lose_context'), t = String(g.getParameter(x ? x.UNMASKED_RENDERER_WEBGL : g.RENDERER) || '?');
			if (m) m.loseContext(); return t;
		} catch (e) { return ''; }
	})();
	const YEU = /SwiftShader|llvmpipe|Basic Render|Intel.*\bU?HD\b/i; // không có card thật, hoặc chip Intel UHD: đã đo 9 đến 14 khung/giây ở mức Nhẹ
	const giam = matchMedia('(prefers-reduced-motion: reduce)').matches;
	const dung3D = !!CARD && NHO !== '0' && (NHO === '1' || !(giam || YEU.test(CARD) || NHO === 'yeu:' + CARD || NHO === 'dang:' + CARD));
	const MUC = hoi.get('cl') || (/\bArc\b|RTX|GTX|Radeon RX|Apple M\d/i.test(CARD) ? 'cao' : matchMedia('(pointer: coarse)').matches || /Intel|Iris|Mali|Adreno|PowerVR/i.test(CARD) ? 'thap' : 'vua');
	const nho = (k, v) => gui('nho', { k, v });
	const moLai = (k, v) => { nho(k, v); const u = new URL(location.href); u.searchParams.set(k, v); location.replace(u.href); }; // nhớ lựa chọn rồi mở lại trang từ đầu: card được trả sạch bộ nhớ

	/* ---------- ảnh ---------- */
	const kieu = () => (innerWidth / innerHeight < 0.63 ? 'doc' : 'ngang'); // đúng chỗ cảnh 3D bắt đầu mở rộng góc nhìn cho màn hình dọc
	let anhMoi = null, tenAnh = 'mo';
	function hinh(ten) {
		tenAnh = ten; const src = 'anh/' + kieu() + '-' + ten + '.webp'; if (anhMoi && anhMoi.dataset.src === src) return;
		const a = anhMoi = new Image(); a.alt = ''; a.dataset.src = src; a.src = src;
		a.decode().catch(() => { /* ảnh hỏng thì vẫn chơi tiếp */ }).then(() => {
			if (a !== anhMoi || !$('anh')) return; const cu = [...$('anh').children]; $('anh').append(a); void a.offsetWidth; a.classList.add('hien'); setTimeout(() => cu.forEach(c => c.remove()), 1000);
		});
	}
	addEventListener('resize', () => { if ($('anh')) hinh(tenAnh); });
	hinh('mo');

	/* ---------- lấy muối mặt trăng: báo ngay cho game, chữ thì đợi hũ đầy ---------- */
	let henNhan = 0;
	$('nhanNho').textContent = DA ? 'Đã có ở Xưởng' : 'Nguyên liệu mới';
	function lay() { gui('lay'); clearTimeout(henNhan); henNhan = setTimeout(() => { $('nhan').classList.add('hien'); henNhan = setTimeout(() => $('nhan').classList.remove('hien'), 3600); }, 1500); }

	/* ---------- chơi bằng 3D ---------- */
	const hong = e => { console.warn('Mặt Trăng Bạc: không dựng được 3D, chơi bằng ảnh.', e); moLai('nho', 'yeu:' + CARD); };
	function mo3D() {
		che('dang-mo'); nho('nho', 'dang:' + CARD);
		$('nAnh').hidden = !TU_CHON; $('nAnh').onclick = $('nChoiAnh').onclick = () => moLai('nho', '0');
		globalThis.MT = {
			cl: MUC, NUT, LOI, lay, hong, xong, tieng: hoi.get('tieng') !== '0', doiTieng: v => gui('tieng', { v }), doiMuc: v => moLai('cl', v),
			mat() { che('dang-mo'); $('ray').hidden = true; $('ttTai').textContent = 'Card đồ họa vừa bị ngắt giữa chừng.'; const b = $('nChoiAnh'); b.textContent = 'Mở lại cảnh'; b.onclick = () => location.reload(); } // máy vừa ngủ dậy, trình điều khiển khởi động lại
		};
		for (const f of ['cay-da-nan.js', 'trai-dat.js', 'canh.js']) { const s = document.createElement('script'); s.async = false; s.src = f; s.onerror = () => hong(new Error('không nạp được ' + f)); document.head.append(s); }
	}
	async function xong(m) { // cảnh đã dựng xong, còn khuất sau ảnh
		if (hoi.has('chup')) { che('co-3d'); $('anh').remove(); return; } // công cụ chụp ảnh tự lái cảnh
		if (m.kham().daSua.includes('chưa tìm ra cách')) return hong(new Error('khung hình ra màu đen'));
		const tiLe = await doMuot(m); if (!tiLe) return moLai('nho', 'yeu:' + CARD);
		nho('nho', NHO === '1' ? '1' : ''); m.tuGiuMuot(tiLe); m.chay();
		requestAnimationFrame(() => requestAnimationFrame(() => { che('co-3d'); setTimeout(() => $('anh').remove(), 1600); }));
	}
	// Bỏ 6 khung đầu, lấy khung hình ở giữa của 24 khung sau. Chậm thì hạ độ nét một nấc rồi đo lại. Trả về độ nét dùng được, 0 = máy không kham nổi.
	async function doMuot(m) {
		if (TU_CHON) return 1;
		const g = m.noiBo.renderer.getContext(), diem = new Uint8Array(4);
		for (const k of MUC === 'thap' ? [1, 0.85, 0.72] : [1, 0.85]) {
			if (k < 1) m.datTiLe(k);
			const d = []; let t = 0;
			for (let i = 0; i < 30; i++) { const n = await new Promise(r => requestAnimationFrame(r)); if (i > 5) d.push(n - t); t = n; m.veKhung(0); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, diem); } // đọc lại một điểm: bắt card vẽ xong mới sang khung sau
			if (1000 / d.sort((a, b) => a - b)[12] >= DU) return k;
		}
		return 0;
	}

	/* ---------- chơi bằng ảnh: cùng các bước, cùng lời ---------- */
	function moAnh() {
		che('bang-anh');
		const HINH = { cho: 'mo', roi: 'mo', moc: 'moc', leoDuoc: 'moc', leo: 'dinh', dinh: 'dinh', lay: 'dinh', layXong: 'lay', xuong: 'moc', het: 'moc', tan: 'mo' };
		const BAM = { cho: 'roi', leoDuoc: 'leo', dinh: 'lay', layXong: 'xuong', het: 'tan' }, TU = { roi: ['moc', 2200], moc: ['leoDuoc', 5000], leo: ['dinh', 1700], lay: ['layXong', 1700], xuong: ['het', 1500], tan: ['cho', 1500] };
		let pha = '', hen = 0;
		const sang = p => {
			pha = p; hinh(HINH[p]); $('nChinh').textContent = NUT[p]; $('nChinh').disabled = !BAM[p]; $('loi').innerHTML = LOI[p] || ''; if (p === 'lay') lay();
			clearTimeout(hen); if (TU[p]) hen = setTimeout(() => sang(TU[p][0]), TU[p][1]);
		};
		$('nChinh').onclick = () => { if (BAM[pha]) sang(BAM[pha]); };
		$('n3D').hidden = !CARD; $('n3D').onclick = () => moLai('nho', '1');
		for (const t of ['moc', 'dinh', 'lay']) new Image().src = 'anh/' + kieu() + '-' + t + '.webp';
		sang('cho');
	}

	/* ---------- ra khỏi cảnh ---------- */
	$('nVe').onclick = () => { if (cha) gui('dong'); else history.back(); };
	addEventListener('keydown', e => { if (e.key === 'Escape' && !document.fullscreenElement && !than.classList.contains('dang-bay')) gui('dong'); }); // đang tự bay thì Escape chỉ dừng bay (main.js)
	if (dung3D) mo3D(); else moAnh();
})();
