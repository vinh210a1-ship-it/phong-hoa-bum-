// Tự chỉnh độ nét: đo số khung/giây thật trên máy người xem; nếu thấp hơn mục tiêu thì hạ độ phân giải
// vẽ cảnh từng bậc (chữ và nút vẫn nét vì không nằm trong ảnh 3D). Giống chỉnh tốc độ dây chuyền theo
// năng suất thật đo được: chậm thì giảm tải một nấc, đo lại, chưa đủ thì giảm tiếp.
// Chỉ nâng lại khi đã chạy ổn định lâu, và không bao giờ nâng lên bậc từng bị chậm (tránh nhảy qua lại).
export const BAC = [1, 0.85, 0.72, 0.6, 0.5];

export function taoTuChinh({ mucTieu, datTiLe, boQuaDau = 2500, chuKy = 1500, sanToiThieu = 0.5, batDau = 1 }) {
	let k = Math.max(0, BAC.findIndex(b => b <= batDau + 1e-6)); // bậc hiện tại (0 = nét nhất)
	let bacCham = BAC.length; // bậc nét nhất đã thấy chậm; không nâng lên bậc này nữa
	let tong = 0, dem = 0, onDinh = 0;
	const t0 = performance.now();
	let tMoc = t0;
	const nhatKy = [];
	return {
		get tiLe() { return BAC[k]; },
		nhatKy,
		// gọi mỗi khung với thời gian thật giữa hai khung (giây)
		khung(dt) {
			const bay = performance.now();
			if (bay - t0 < boQuaDau || dt <= 0 || dt > 1 || document.hidden) return; // bỏ lúc mới mở (đang biên dịch), lúc tab bị ẩn và cú khựng dài
			tong += dt; dem++;
			if (bay - tMoc < chuKy) return;
			tMoc = bay;
			const fps = dem / tong;
			tong = 0; dem = 0;
			if (fps < mucTieu * 0.9 && k < BAC.length - 1 && BAC[k + 1] >= sanToiThieu - 1e-6) {
				bacCham = Math.min(bacCham, k);
				k++; onDinh = 0;
				datTiLe(BAC[k]);
				nhatKy.push(Math.round(fps) + '→' + Math.round(BAC[k] * 100) + '%');
			} else if (fps >= mucTieu * 0.98 && k > 0 && k - 1 > bacCham) {
				if (++onDinh >= 5) {
					k--; onDinh = 0;
					datTiLe(BAC[k]);
					nhatKy.push(Math.round(fps) + '↑' + Math.round(BAC[k] * 100) + '%');
				}
			} else onDinh = 0;
		}
	};
}
