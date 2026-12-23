// Đường tự bay: mỗi chặng ghi giây tới nơi, chỗ đặt mắt và điểm nhìn. Giữa hai chặng nội suy mượt (cong Hermite theo thời gian).
// Ở giây THA_LUC, nếu cây bậc thang chưa mọc thì cần cẩu tự thả dây đồng, để một chuyến bay thấy đủ mọi thứ.
import * as THREE from 'three';

export const THA_LUC = 80;
export const CHANG = [
	[0, [0, 3.0, 38.5], [1.2, 7.4, 8]],
	[6, [2.6, 2.2, 29.5], [5.4, 4.0, 12]],
	[11, [10.4, 2.9, 23.0], [6.6, 2.6, 17]],
	[16, [13.4, 3.9, 12.5], [14, 5.4, 0]],
	[21, [16.0, 6.6, 0.5], [32, 10.5, -28]],
	[27, [16.8, 11.4, -15], [35, 14.5, -31]],
	[33, [15.6, 14.0, -31], [12, 8.5, -60]],
	[39, [12.0, 12.6, -45], [4.6, 6.5, -68]],
	[45, [2.6, 9.0, -48.5], [4.4, 10.5, -72]],
	[50, [-7.0, 6.6, -58], [-23, 4.6, -83]],
	[55, [-14.6, 4.7, -67], [-27, 4.4, -84]],
	[59.5, [-18.6, 5.3, -63.5], [-44, 6.0, -70]],
	[64, [-19.2, 6.2, -54], [-42, 8.0, -38]],
	[69, [-15.6, 6.0, -42], [-24.5, 7.0, -21]],
	[74, [-6.5, 4.0, -28], [-9.5, 3.4, -15]],
	[79, [3.6, 2.8, -18], [-6.6, 3.0, -14.4]],
	[84, [3.2, 2.5, -4.5], [-6.4, 2.7, -14.6]],
	[90, [-1.6, 2.8, 2.6], [-5.0, 4.4, -14]],
	[95, [-3.4, 3.4, 3.4], [-4.4, 6.6, -13.8]],
	[101, [2.0, 9.4, 1.6], [-3.4, 10.0, -13.8]],
	[107, [1.2, 14.4, -1.4], [-2.2, 14.6, -16]],
	[113, [2.2, 9.6, 13], [1.0, 9.6, -14]],
	[120, [0, 3.0, 38.5], [1.2, 7.4, 8]]
];
export const DAI_BAY = CHANG[CHANG.length - 1][0];

const noiSuy = (k, t, ra) => {
	let i = 0; while (i < CHANG.length - 2 && t >= CHANG[i + 1][0]) i++;
	const [t1, , ] = CHANG[i], [t2] = CHANG[i + 1], A = CHANG[Math.max(0, i - 1)], B = CHANG[i], C = CHANG[i + 1], D = CHANG[Math.min(CHANG.length - 1, i + 2)], h = t2 - t1, u = Math.min(1, Math.max(0, (t - t1) / h)), u2 = u * u, u3 = u2 * u;
	for (let j = 0; j < 3; j++) {
		// độ dốc ở hai đầu đoạn; điểm đầu và cuối đường bay thì đứng yên
		const m1 = i === 0 ? 0 : (C[k][j] - A[k][j]) / (C[0] - A[0]), m2 = i === CHANG.length - 2 ? 0 : (D[k][j] - B[k][j]) / (D[0] - B[0]);
		ra.setComponent(j, (2 * u3 - 3 * u2 + 1) * B[k][j] + (u3 - 2 * u2 + u) * h * m1 + (-2 * u3 + 3 * u2) * C[k][j] + (u3 - u2) * h * m2);
	}
	return ra;
};
export const matBay = (t, mat = new THREE.Vector3(), nhin = new THREE.Vector3()) => ({ mat: noiSuy(1, t, mat), nhin: noiSuy(2, t, nhin) });
