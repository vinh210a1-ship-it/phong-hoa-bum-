# Nặn toàn bộ đá của Cổng Triều: hai trụ, vòm, nền tròn, tảng đá bên trái. Chạy: python nan_cong.py <thư mục ra>
import sys, os, time, json; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import nan as N, numpy as np
from multiprocessing import get_context
C = dict(sanY=1.0, sanR=7.5, cx=5.0, rong=2.7, day=2.5, tru=6.6, r0=3.65, r1=6.4); YV = C['sanY'] + C['tru']; RM = (C['r0'] + C['r1']) / 2; YT = YV + 0.14
r = np.random.default_rng(77); KH = lambda a, b: float(r.uniform(a, b))

# ---------- đường khắc ----------
def tru_khac(e, rho, R, z, zmat, sau): return np.maximum(e, -np.maximum(rho - R, (zmat - sau) - z))  # hốc tròn trên mặt trước
def khac_vom(P, e, H):  # hai rãnh nằm của dải đồng và hốc tròn đặt giọt nước; tính theo bán kính thật nên khối cao thấp khác nhau vẫn thẳng hàng
    z = H[2]; R = P[:, 1] + RM + H[1] - (C['r1'] - C['r0']) / 2
    for r_ in (C['r0'] + 0.24, C['r1'] - 0.30): e = np.maximum(e, 0.072 - np.hypot(R - r_, P[:, 2] - z))
    return tru_khac(e, np.hypot(P[:, 0], R - RM), 0.42, P[:, 2], z, 0.085)
def khac_song(P, e, H):  # hai hàng sóng khắc chìm trên gờ đỡ chân vòm
    for (u, mat) in ((P[:, 0], np.abs(P[:, 2]) - H[2]), (P[:, 2], np.abs(P[:, 0]) - H[0])):
        for y0, pha in ((0.055, 0.0), (-0.055, 1.4)):
            y = P[:, 1] - y0 - 0.042 * np.sin(u * 2 * np.pi / 0.42 + pha); e = np.where(mat > -0.09, np.maximum(e, np.minimum(0.021 - np.abs(y), mat + 0.055)), e)
    return e
def khac_ban(P, e, H):  # mặt đá tròn giữa nền: vạch triều, hai vết lõm do Ferro đứng quá lâu
    rho = np.hypot(P[:, 0], P[:, 2]); g = np.arctan2(P[:, 0], P[:, 2]); y = P[:, 1] - H[1]
    v = np.minimum(np.abs(rho - 1.93), np.abs(rho - 1.58)) - 0.017; k = (g / (2 * np.pi) * 24 + 0.5) % 1 - 0.5; vach = np.maximum(np.abs(k) * 2 * np.pi / 24 * rho - 0.016, np.abs(rho - 1.755) - 0.115)
    e = np.maximum(e, np.minimum(-np.minimum(v, vach), y + 0.04))
    for b in (-1, 1): t = (P - np.array([b * 0.258, H[1] + 0.105, 1.10])) / np.array([0.27, 0.16, 0.40]); e = N.smax(e, (1 - np.linalg.norm(t, axis=1)) * 0.16, 0.02)
    return e

# ---------- danh sách khối: (tên nhóm, kích thước, hạt, bước lưới, tam giác, tùy chọn, phép đặt) ----------
ds = []
def them(nhom, wdh, hat, s, tam, o, dat, sac=1.0): ds.append((nhom, wdh, hat, s, tam, o, dat, sac * KH(0.84, 1.14), KH(-1, 1)))
for ben in (-1, 1):
    y = C['sanY'] - 0.15
    for k, h in enumerate([1.45, 1.2, 1.35, 1.15, 1.45]):
        w = C['rong'] * (1.17 if k == 0 else 1.05 if k == 1 else 1) + KH(-0.06, 0.06); d = C['day'] * (1.13 if k == 0 else 1.05 if k == 1 else 1) + KH(-0.05, 0.05); x = ben * C['cx'] + KH(-0.04, 0.04); hat = 10 + k + (20 if ben > 0 else 0)
        o = dict(ro=[0.42, 0.30, 0.10, 0, 0][k], mon=[1.7, 1.35, 1.0, 0.85, 0.8][k], nut=[1, 1, 2, 1, 1][k], sut=[5, 5, 6, 6, 5][k])
        if (k + (1 if ben > 0 else 0)) % 2 == 0: them('cong', (w, h - 0.012, d), hat, 0.026, 3400, o, ('thang', x, y + h / 2, KH(-0.03, 0.03), KH(-0.018, 0.018)))
        else:
            t = KH(0.40, 0.60) * w
            them('cong', (t - 0.014, h - 0.012, d), hat, 0.024, 2300, o, ('thang', x - w / 2 + t / 2, y + h / 2, KH(0.0, 0.05), KH(-0.015, 0.015))); them('cong', (w - t - 0.014, h - 0.012, d), hat + 50, 0.024, 2300, o, ('thang', x + t / 2, y + h / 2, KH(-0.05, 0.0), KH(-0.015, 0.015)))
        y += h
    them('cong', (C['rong'] * 1.21, 0.42, C['day'] * 1.18), 90 + ben, 0.0175, 6200, dict(khac=1, mon=0.8, sut=4, nut=1, duc=0.006, phong=0.012, canh=0.045), ('thang', ben * C['cx'], YV + 0.0, 0.0, 0.0), 1.06)
so = 13; buoc = np.pi / so
for k in range(so):
    dinh = k == 6; cao = C['r1'] - C['r0'] + (1.0 if dinh else KH(-0.10, 0.18)); them('cong', (buoc * RM - 0.016, cao, C['day'] * (1.2 if dinh else 0.97) + KH(-0.05, 0.05)), 200 + k, 0.024, 3600 if not dinh else 3800, dict(khac=2 if not dinh else 0, nut=[1, 0, 2, 1, 1, 0, 1, 1, 2, 0, 1, 1, 1][k], sut=5, sutTo=0.85, mon=0.85), ('vom', (k - 6) * buoc, (cao - (C['r1'] - C['r0'])) / 2), 1.08 if dinh else 1.0)
def vong(r0, r1, y, h, so, hat, tam, s=0.026, **o):
    rm = (r0 + r1) / 2; da = 2 * np.pi / so
    for k in range(so): them('nen', (da * rm - 0.022, h, r1 - r0 - 0.018), hat + k, s, tam, dict(dict(sut=3, sutTo=0.55, nut=int(r.random() < 0.45), duc=0.011, coDuc=0.24, phong=0.018, canh=0.05), **o), ('vong', rm, (k + 0.5 * (hat % 20 > 0)) * da + KH(-0.004, 0.004), y - h / 2 + KH(-0.016, 0.012)), 1.0)
them('nen', (4.12, 0.5, 4.12), 300, 0.0235, 9000, dict(tron=1, khac=3, sut=3, sutTo=0.5, nut=1, duc=0.004, phong=0.010, canh=0.05), ('thang', 0, C['sanY'] - 0.25, 0, 0), 1.05)
vong(2.06, 3.72, C['sanY'], 0.5, 12, 320, 900); vong(3.72, 5.55, C['sanY'], 0.5, 18, 341, 760); vong(5.55, 7.5, C['sanY'], 0.5, 24, 360, 760)
vong(7.0, 8.45, C['sanY'] - 0.36, 0.5, 29, 401, 640, mon=1.3); vong(7.9, 9.45, C['sanY'] - 0.72, 0.7, 32, 440, 640, mon=1.6, ro=0.25)
vong(8.95, 10.85, C['sanY'] - 1.14, 0.55, 34, 481, 380, 0.034, mon=1.9, ro=0.3); vong(10.4, 12.6, C['sanY'] - 1.66, 0.55, 36, 520, 260, 0.040, mon=2.2)

def tang_da(hat=3, s=0.034):  # Tảng Đá Bên Trái: đá tự nhiên, lớp nghiêng, mặt trước phẳng để gắn biển
    g = [np.arange(-1.12 * a, 1.12 * a, s) for a in (2.75, 2.2, 2.35)]; X = np.stack(np.meshgrid(*g, indexing='ij'), -1).astype(np.float32); g0 = np.array([v[0] for v in g]); sh = X.shape[:3]; P = X.reshape(-1, 3); Q = P + 11.0
    e = (np.linalg.norm(P / np.array([2.35, 1.75, 1.95], np.float32), axis=1) - 1) * 1.8; e += 0.62 * N.fbm(Q, 0.34, 0, 3)
    for n, d in (((0.10, 0.97, 0.10), 1.18), ((0.24, 0.10, 0.96), 1.42), ((-0.93, 0.25, 0.25), 1.95), ((0.90, 0.35, -0.05), 1.85), ((0.62, 0.05, 0.78), 1.80), ((-0.55, 0.62, 0.55), 1.72)):
        n = np.array(n, np.float32); n /= np.linalg.norm(n); e = N.smax(e, P @ n - d + 0.10 * N.nhieu(Q, 0.9, 1) * (0.35 if n[2] > 0.9 else 1), 0.05)
    lop = P @ np.array([0.22, 0.95, -0.12], np.float32) + 0.16 * N.nhieu(Q, 0.45, 2); t = (lop / 0.46 + 0.5) % 1 - 0.5; e += 0.045 * np.exp(-(t / 0.10) ** 2) * np.clip(0.7 + N.nhieu(Q, 0.7, 3), 0, 1.6)
    e += 0.055 * N.fbm(Q, 1.5, 3, 4) + 0.012 * N.fbm(Q, 6.0, 4, 2); z = N.fbm(Q, 0.5, 5, 4); e = np.maximum(e, np.minimum(0.03 - np.abs(z) / 0.78, e + 0.12))
    return e.reshape(sh), g0, s

def lam(a):
    nhom, (w, h, d), hat, s, tam, o, dat, sac, lanh = a; o = dict(o); kh = {1: khac_song, 2: khac_vom, 3: khac_ban, 0: None}[o.get('khac', 0)]; o['khac'] = kh
    if nhom == 'da': D, g0, st = tang_da()
    else: D, g0, st = N.khoi(w, h, d, hat, s, o)
    V, T, n, loi = N.boc(D, g0, st, tam)
    if dat[0] == 'thang':
        _, x, y, z, g = dat; c, sn = np.cos(g), np.sin(g); R = np.array([[c, 0, sn], [0, 1, 0], [-sn, 0, c]]); V = V @ R.T + [x, y, z]; n = n @ R.T
    elif dat[0] == 'vom':  # bẻ khối thẳng thành khối nêm của vòm
        _, a0, len_ = dat; rr = RM + V[:, 1] + len_; g = V[:, 0] / RM + a0; sn, c = np.sin(g), np.cos(g); nt = n[:, 0] * RM / rr; nr = n[:, 1]; V = np.stack([sn * rr, YT + c * rr, V[:, 2]], 1); n = np.stack([c * nt + sn * nr, -sn * nt + c * nr, n[:, 2]], 1)
    elif dat[0] == 'vong':
        _, rm, a0, y = dat; rr = rm + V[:, 2]; g = a0 - V[:, 0] / rm; sn, c = np.sin(g), np.cos(g); nt = -n[:, 0] * rm / rr; nr = n[:, 2]; V = np.stack([c * rr, V[:, 1] + y, sn * rr], 1); n = np.stack([c * nr - sn * nt, n[:, 1], sn * nr + c * nt], 1)
    n /= np.linalg.norm(n, axis=1, keepdims=True); a3 = V[T]; fn = np.cross(a3[:, 1] - a3[:, 0], a3[:, 2] - a3[:, 0]); ng = (fn * n[T].mean(1)).sum(1) < 0; T[ng] = T[ng][:, ::-1]
    return nhom, V.astype(np.float32), T, n.astype(np.float32), loi.astype(np.float32), sac, lanh

def ao(a):  # mỗi đỉnh bắn 56 tia ra nửa bầu trời: bị che bao nhiêu thì tối bấy nhiêu
    import bpy  # có bpy rồi mới gọi được mathutils
    from mathutils.bvhtree import BVHTree
    from mathutils import Vector
    V, T, Q, n = a; cay = BVHTree.FromPolygons(V.tolist(), T.tolist()); rg = np.random.default_rng(1); M = 56; i = np.arange(M) + 0.5; ph = i * 2.399963; c = np.sqrt(1 - i / M); sn = np.sqrt(i / M); H = np.stack([np.cos(ph) * sn, np.sin(ph) * sn, c], 1); out = np.empty(len(Q), np.float32); ray = cay.ray_cast
    up = np.where(np.abs(n[:, 2:3]) < 0.9, [[0, 0, 1.0]], [[1.0, 0, 0]]); t = np.cross(up, n); t /= np.linalg.norm(t, axis=1, keepdims=True); b = np.cross(n, t)
    for k in range(len(Q)):
        D = H[:, :1] * t[k] + H[:, 1:2] * b[k] + H[:, 2:] * n[k]; o = Vector((Q[k] + n[k] * 0.014).tolist()); s = 0.0
        for q in D.tolist():
            x = ray(o, q, 3.2)[3]
            s += 1.0 if x is None else min(1.0, (x / 3.2)) ** 0.75 * 0.85
        out[k] = s / M
    return out

if __name__ == '__main__':
    ra = sys.argv[1]; os.makedirs(ra, exist_ok=True); t0 = time.time(); cx = get_context('fork')
    # tảng đá bên trái nay nặn trong nan_vinh.py cùng đá bước chân
    with cx.Pool(4, maxtasksperchild=60) as p: kq = p.map(lam, ds, chunksize=1)
    print('nặn xong', len(kq), 'khối', round(time.time() - t0, 1), 's'); nhom = {}
    for n, V, T, nn, loi, sac, lanh in kq:
        g = nhom.setdefault(n, dict(V=[], T=[], N=[], L=[], S=[], C=[], I=[], b=0)); g['V'].append(V); g['T'].append(T + g['b']); g['N'].append(nn); g['L'].append(loi); g['S'].append(np.full(len(V), sac, np.float32)); g['C'].append(np.full(len(V), lanh, np.float32)); g['b'] += len(V)
    for g in nhom.values():
        for k in 'VTNLSC': g[k] = np.concatenate(g[k])
    b = 0; TV, TT = [], []
    for g in nhom.values(): TV.append(g['V']); TT.append(g['T'] + b); b += len(g['V'])
    TV, TT = np.concatenate(TV), np.concatenate(TT); viec = []
    for n, g in nhom.items():
        for i in range(0, len(g['V']), 4000): viec.append((n, i, (TV, TT, g['V'][i:i + 4000], g['N'][i:i + 4000])))
    with cx.Pool(4) as p: kqa = p.map(ao, [v[2] for v in viec], chunksize=1)
    for n, g in nhom.items(): g['A'] = np.concatenate([k for v, k in zip(viec, kqa) if v[0] == n])
    for n, g in nhom.items(): np.savez(os.path.join(ra, n + '.npz'), **{k: g[k] for k in 'VTNLSCA'}); print(n, 'đỉnh', len(g['V']), 'tam giác', len(g['T']), 'ao', np.percentile(g['A'], [1, 25, 50, 99]).round(2))
    print('tổng', round(time.time() - t0, 1), 's')
