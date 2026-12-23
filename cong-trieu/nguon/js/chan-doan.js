// Tự chẩn đoán khi khung hình ra màu đen trên một số card đồ họa.
// Việc làm: (1) đọc tên card trình duyệt đang dùng; (2) vẽ cảnh vào một tấm đệm số thực rồi đếm
// điểm ảnh hỏng (NaN = "không phải số", Inf = vô cực); một điểm hỏng đi qua bước quầng sáng
// có thể lan đen cả khung; (3) đo độ sáng khung cuối; nếu đen thì lần lượt tắt từng bước hậu kỳ
// để tìm bước gây lỗi, giữ cách nào hiện được hình, và ghi lại để báo người làm.
import * as THREE from 'three';

export function tenCard(renderer) {
	const gl = renderer.getContext();
	const ext = gl.getExtension('WEBGL_debug_renderer_info');
	const tho = String((ext && gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)) || gl.getParameter(gl.RENDERER) || '?');
	// "ANGLE (NVIDIA, NVIDIA GeForce RTX 3050 Laptop GPU (0x000025A2) Direct3D11 vs_5_0 ps_5_0, D3D11)" -> tên gọn
	const m = tho.match(/^ANGLE \([^,]*,\s*(.+?)\s*(\(0x[0-9a-fA-F]+\)|Direct3D|OpenGL|Vulkan|Metal|,|\)$)/);
	return { gon: (m ? m[1] : tho).trim(), tho };
}

// Vẽ cảnh (không hậu kỳ) vào đệm số thực, đếm điểm hỏng. Rộng tối đa 1920 để đọc ngược không quá nặng.
export function demDiemHong(renderer, canh, camera, rongToiDa = 1920) {
	const v = renderer.getDrawingBufferSize(new THREE.Vector2());
	const k = Math.min(1, rongToiDa / v.x);
	const w = Math.max(16, Math.round(v.x * k)), h = Math.max(16, Math.round(v.y * k));
	const rt = new THREE.WebGLRenderTarget(w, h, { type: THREE.FloatType });
	const cu = renderer.getRenderTarget();
	renderer.setRenderTarget(rt);
	renderer.clear();
	renderer.render(canh, camera);
	const buf = new Float32Array(w * h * 4);
	renderer.readRenderTargetPixels(rt, 0, 0, w, h, buf);
	renderer.setRenderTarget(cu);
	rt.dispose();
	let hong = 0, vc = 0, tong = 0, lon = 0;
	for (let i = 0; i < w * h; i++) {
		const r = buf[i * 4], g = buf[i * 4 + 1], b = buf[i * 4 + 2];
		if (r !== r || g !== g || b !== b) { hong++; continue; }
		if (!Number.isFinite(r + g + b)) { vc++; continue; }
		const l = 0.2126 * r + 0.7152 * g + 0.0722 * b;
		tong += l;
		if (l > lon) lon = l;
	}
	return { w, h, hong, vc, sangTB: tong / Math.max(1, w * h - hong - vc), sangMax: lon };
}

// Tìm vật liệu sinh điểm hỏng: mỗi lần chỉ để hiện các vật dùng một vật liệu.
export function timVatLieuHong(renderer, canh, camera) {
	const nhom = new Map();
	canh.traverse(o => {
		if (!o.material || !(o.isMesh || o.isPoints || o.isSprite || o.isLine)) return;
		const ms = Array.isArray(o.material) ? o.material : [o.material];
		for (const m of ms) { if (!nhom.has(m)) nhom.set(m, []); nhom.get(m).push(o); }
	});
	const tatCa = [...new Set([...nhom.values()].flat())];
	const cu = tatCa.map(o => o.visible);
	const kq = [];
	const p = new THREE.Vector3();
	for (const [m, ds] of nhom) {
		tatCa.forEach(o => { o.visible = false; });
		ds.forEach(o => { o.visible = true; });
		const d = demDiemHong(renderer, canh, camera, 960);
		if (d.hong + d.vc > 0) {
			ds[0].getWorldPosition(p);
			const khoa = m.customProgramCacheKey !== THREE.Material.prototype.customProgramCacheKey ? ':' + String(m.customProgramCacheKey()).slice(0, 16) : '';
			kq.push({ ten: (m.name || m.type.replace('Material', '')) + khoa, so: ds.length, o: `${Math.round(p.x)},${Math.round(p.y)},${Math.round(p.z)}`, hong: d.hong, vc: d.vc });
		}
	}
	tatCa.forEach((o, i) => { o.visible = cu[i]; });
	return kq.sort((a, b) => (b.hong + b.vc) - (a.hong + a.vc)).slice(0, 6);
}

// Độ sáng trung bình (0..255) của khung vừa vẽ lên màn hình. Phải gọi ngay sau lệnh vẽ, cùng một lượt.
const nho = document.createElement('canvas');
nho.width = 48; nho.height = 27;
const ctxNho = nho.getContext('2d', { willReadFrequently: true });
export function doSangKhung(canvas) {
	ctxNho.clearRect(0, 0, 48, 27);
	ctxNho.drawImage(canvas, 0, 0, 48, 27);
	const d = ctxNho.getImageData(0, 0, 48, 27).data;
	let s = 0;
	for (let i = 0; i < d.length; i += 4) s += d[i] + d[i + 1] + d[i + 2];
	return s / (d.length / 4 * 3);
}
