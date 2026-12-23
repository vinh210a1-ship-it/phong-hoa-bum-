# Nặn cảnh xa của Vịnh Mưa Ngược và đá quanh cổng: cột đá vôi có ngấn nước và cây trên đỉnh, đảo bay, đá bước chân, tảng đá bên trái.
# Chạy: python nan_vinh.py <thư mục ra>.  Cột đá, đảo bay để ở gốc tọa độ (mét), cảnh tự đặt vào chỗ.
import sys, os, time; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import nan as N, nan_cong as nc, numpy as np
from multiprocessing import get_context
from scipy import ndimage

def luoi(x, y0, y1, z, s): g = [np.arange(-x, x + s, s), np.arange(y0, y1 + s, s), np.arange(-z, z + s, s)]; X = np.stack(np.meshgrid(*g, indexing='ij'), -1).astype(np.float32); return X.shape[:3], X.reshape(-1, 3), np.array([v[0] for v in g])
def smin(a, b, k): return -N.smax(-a, -b, k)

def cot_da(a):  # cột đá vôi: vài khối tròn đứng sát nhau, rãnh dọc do mưa, thềm ngang, ngấn khoét ở mực nước, tán cây trên đỉnh
    hat, cao, rong, s, tam = a; r = np.random.default_rng(700 + hat); sh, P, g0 = luoi(rong * 1.5, -5, cao * 1.16, rong * 1.35, s); Q = P + r.uniform(0, 90, 3).astype(np.float32); x, y, z = P.T
    e = np.full(len(P), 1e3, np.float32)
    for i in range(r.integers(4, 7)):
        c = r.uniform(-0.62, 0.62, 2) * rong * (0 if i == 0 else 1); h = cao * (1.0 if i == 0 else r.uniform(0.38, 0.88)); R = rong * (0.62 if i == 0 else r.uniform(0.30, 0.52)); ng = r.uniform(-0.05, 0.05, 2)
        t = np.clip(y / h, 0, 1.2); rr = R * (1.02 - 0.20 * t - 0.10 * np.sin(t * 5 + i)) ; d = np.hypot(x - c[0] - ng[0] * y, (z - c[1] - ng[1] * y) * r.uniform(0.85, 1.15)) - rr; m = r.uniform(0.75, 0.98); v = y - (h - 1.15 * R); q = np.maximum(d + m * R, 0); k = np.where(v > 0, np.hypot(q, v * m / 1.15) - m * R, d); e = smin(e, k.astype(np.float32), 5.0)
    doc = P * np.array([1, 0.13, 1], np.float32); f = 1 / (0.55 * rong)
    n1 = N.fbm(doc + Q[0], f * 1.4, 0, 4); n2 = N.fbm(Q, 1 / 26, 3, 3); ranh = 1 - np.abs(N.nhieu(doc + Q[0], f * 3.4, 1)); ranh2 = 1 - np.abs(N.nhieu(doc * 1.0 + Q[0] + 9, f * 8.0, 2))
    da = e + 0.17 * rong * n1 + 3.4 * n2 + 0.085 * rong * np.clip(ranh, 0, 1) ** 5 + 0.030 * rong * np.clip(ranh2, 0, 1) ** 4
    them = N.nhieu(P * np.array([0.25, 1, 0.25], np.float32) + Q[0], 1 / 9.5, 4); da += 1.5 * np.clip(them, -0.3, 1.2); da += 3.0 * np.exp(-((y - 2.6) / 2.7) ** 2)  # ngấn nước
    D = da.reshape(sh); G = np.gradient(ndimage.gaussian_filter(D, 1.6), s); ny = (G[1] / (np.sqrt(sum(g * g for g in G)) + 1e-6)).reshape(-1)
    mo = np.clip((ny - 0.16) * 2.4, 0, 1) * np.clip((y - 0.10 * cao) / (0.15 * cao), 0, 1) * np.clip(0.85 + 0.9 * N.nhieu(Q, 1 / 22, 5), 0, 1)
    tan = np.sqrt(np.clip(0.42 + 0.60 * N.nhieu(Q, 1 / 5.2, 1) + 0.28 * N.nhieu(Q, 1 / 2.4, 2), 0, 1.4)); cay = mo * 7.2 * tan; e2 = da - cay; D2 = e2.reshape(sh).astype(np.float32)
    V, T, n, loi = N.boc(D2, g0, s, tam); V[:, 1] = np.maximum(V[:, 1], -4.5); lay = ndimage.map_coordinates(ndimage.gaussian_filter(cay.reshape(sh), 0.8), ((V - g0) / s).T, order=1, mode='nearest'); giu = ~(V[T][:, :, 1] < -4).all(1)
    return 'cot%d' % hat, V, T[giu], n, loi, np.clip(lay / 1.8, 0, 1)

def dao_bay(a):  # đảo bay: mặt trên thoải có cây, bụng nhọn như chùm rễ
    hat, rong, s, tam = a; r = np.random.default_rng(800 + hat); sh, P, g0 = luoi(rong * 1.15, -rong * 1.15, rong * 0.50, rong * 0.95, s); Q = P + r.uniform(0, 90, 3).astype(np.float32); x, y, z = P.T
    R = np.hypot(x, z * 1.22) + 0.16 * rong * N.fbm(Q * np.array([1, 0, 1], np.float32), 1.6 / rong, 1, 3); sau = 0.95 * rong * np.clip(1 - (R / rong) ** 1.25, 0, 1) * (0.62 + 0.55 * np.clip(0.5 + N.fbm(P * np.array([1, 0.1, 1], np.float32) + Q[0], 4.2 / rong, 2, 3), 0, 1.6))
    tren = y - rong * (0.07 + 0.11 * N.fbm(Q * np.array([1, 0, 1], np.float32), 1.5 / rong, 4, 3) + 0.10 * np.clip(1 - R / (0.6 * rong), 0, 1)); duoi = (-y - sau) * 0.62; e = N.smax(N.smax(tren, duoi, 2.0), (R - rong) * 0.8, 2.5); e += 0.045 * rong * N.fbm(Q, 5.0 / rong, 3, 4) * np.clip(-tren / 4, 0, 1)
    mo = np.clip(1.6 - np.abs(tren) / 6, 0, 1) * np.clip((rong * 0.93 - R) / 5, 0, 1) * np.clip(0.55 + 1.2 * N.nhieu(Q, 1 / 17, 5), 0, 1); cay = mo * 6.6 * np.sqrt(np.clip(0.42 + 0.6 * N.nhieu(Q, 1 / 5.0, 1) + 0.28 * N.nhieu(Q, 1 / 2.3, 2), 0, 1.4))
    V, T, n, loi = N.boc((e - cay).reshape(sh).astype(np.float32), g0, s, tam); lay = ndimage.map_coordinates(ndimage.gaussian_filter(cay.reshape(sh), 0.8), ((V - g0) / s).T, order=1, mode='nearest'); return 'dao%d' % hat, V, T, n, loi, np.clip(lay / 1.8, 0, 1)

def da_buoc(a):  # đá bước chân: đá trôi mòn, mặt trên phẳng vừa bàn chân, lõm giữa vì nhiều người bước; và mỏm đá nhọn hơn
    x0, z0, rx, rz, cao, hat, phang, s, tam = a; sh, P, g0 = luoi(rx * 1.35, -cao * 1.3, cao * 1.35, rz * 1.35, s); Q = P + 13.0 * hat; x, y, z = P.T
    e = (np.sqrt((x / rx) ** 2 + (y / (cao * 1.25)) ** 2 + (z / rz) ** 2) - 1) * min(rx, rz, cao * 1.25); e += 0.30 * rx * N.fbm(Q, 0.75 / rx, 0, 3)
    if phang: e = N.smax(e, y - cao * (0.60 - 0.09 * np.exp(-(x * x + z * z) / (0.30 * rx * rx))) + 0.035 * N.fbm(Q, 1.6, 1, 3), 0.045)
    r = np.random.default_rng(hat)
    for _ in range(4 if phang else 6): n = r.normal(size=3); n[1] = abs(n[1]) * (0.12 if phang else 0.5); n /= np.linalg.norm(n); e = N.smax(e, (P @ n.astype(np.float32)) - 0.82 * np.sqrt((n[0] * rx) ** 2 + (n[1] * cao * 1.25) ** 2 + (n[2] * rz) ** 2), 0.045)
    e += 0.050 * N.fbm(Q, 1.9, 3, 4) + 0.010 * N.fbm(Q, 7.0, 4, 2); zz = N.fbm(Q, 0.8, 5, 4); e = np.maximum(e, np.minimum(0.022 - np.abs(zz) / 1.24, e + 0.09))
    V, T, n, loi = N.boc(e.reshape(sh).astype(np.float32), g0, s, tam); giu = (V[T][:, :, 1] > -0.75).any(1); V = V + np.array([x0, 0, z0], np.float32); return 'da', V, T[giu], n, loi, np.zeros(len(V))

def goi(v): return v[0](v[1])
if __name__ == '__main__':
    ra = sys.argv[1]; t0 = time.time(); cx = get_context('fork')
    viec = [(cot_da, (1, 150, 46, 1.25, 7000)), (cot_da, (2, 118, 34, 1.05, 6000)), (cot_da, (3, 176, 40, 1.30, 7000)), (cot_da, (4, 84, 52, 1.10, 6000)), (dao_bay, (1, 40, 0.80, 7000)), (dao_bay, (2, 21, 0.50, 4000)),
            (da_buoc, (-2.7, 12.0, 1.10, 0.92, 0.56, 8, 1, 0.022, 1500)), (da_buoc, (-4.6, 14.4, 0.95, 1.10, 0.52, 13, 1, 0.022, 1500)), (da_buoc, (-6.9, 16.6, 1.15, 0.95, 0.56, 21, 1, 0.022, 1500)), (da_buoc, (-9.8, 18.4, 1.25, 1.05, 0.54, 27, 1, 0.024, 1500)), (da_buoc, (13.6, 6.4, 1.45, 1.2, 0.85, 33, 0, 0.030, 1800)), (da_buoc, (15.4, 4.2, 0.9, 1.1, 0.5, 35, 0, 0.026, 1000)), (da_buoc, (15.5, -9, 1.9, 1.5, 1.2, 41, 0, 0.036, 1600)), (da_buoc, (-17, -13, 2.6, 2.1, 1.9, 47, 0, 0.045, 1800))]
    with cx.Pool(4, maxtasksperchild=4) as p: kq = p.map(goi, viec, chunksize=1)
    print('nặn', round(time.time() - t0, 1), 's')
    D, g0, s = nc.tang_da(); V, T, n, loi = N.boc(D, g0, s, 7000); c, sn = np.cos(0.32), np.sin(0.32); R = np.array([[c, 0, sn], [0, 1, 0], [-sn, 0, c]]); kq.append(('da', (V @ R.T + [-11.6, 0, 5.2]).astype(np.float32), T, n @ R.T, loi, np.zeros(len(V)))); nhom = {}
    r = np.random.default_rng(4)
    for ten, V, T, n, loi, cay in kq: g = nhom.setdefault(ten, dict(V=[], T=[], N=[], L=[], S=[], C=[], b=0)); g['V'].append(V); g['T'].append(T + g['b']); g['N'].append(n); g['L'].append(loi); g['S'].append(np.full(len(V), r.uniform(0.85, 1.1)) if ten == 'da' else cay * 1.6); g['C'].append(np.full(len(V), r.uniform(-0.6, 0.6))); g['b'] += len(V)
    viec = []
    for ten, g in nhom.items():
        for k in 'VTNLSC': g[k] = np.concatenate(g[k]).astype(np.int32 if k == 'T' else np.float32)
        k = 1.0 if ten == 'da' else 0.1 if ten.startswith('cot') else 0.12  # cảnh xa: co lại cho tia dò dài tương ứng
        for i in range(0, len(g['V']), 3000): viec.append((ten, (g['V'] * k, g['T'], g['V'][i:i + 3000] * k, g['N'][i:i + 3000])))
    with cx.Pool(4) as p: kqa = p.map(nc.ao, [v[1] for v in viec], chunksize=1)
    for ten, g in nhom.items(): g['A'] = np.concatenate([a for v, a in zip(viec, kqa) if v[0] == ten]); L = g['L']; g['L'] = L if ten == 'da' else L / (np.percentile(np.abs(L), 95) + 1e-9) * 0.22; np.savez(os.path.join(ra, ten + '.npz'), **{k: g[k] for k in 'VTNLSCA'}); print(ten, len(g['V']), len(g['T']), g['V'].min(0).round(1), g['V'].max(0).round(1))
    print('tổng', round(time.time() - t0, 1), 's')
