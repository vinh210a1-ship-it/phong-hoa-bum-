# Nặn đá bằng "trường khoảng cách": mỗi điểm trong khối biết mình cách mặt đá bao xa; đục, sứt, nứt là cộng trừ trên con số đó.
# Xong thì bọc lưới tam giác (marching cubes), rồi Blender giảm bớt tam giác ở chỗ phẳng.
import numpy as np
from scipy import ndimage
from scipy.spatial import cKDTree
from skimage import measure

NV, O = 96, 12  # khối nhiễu lặp lại: 96 điểm một cạnh, 12 "ô nhiễu"
_vol = {}
def vol(hat):
    hat %= 6
    if hat not in _vol:
        r = np.random.default_rng(900 + hat).standard_normal((NV, NV, NV)).astype(np.float32)
        v = ndimage.gaussian_filter(r, NV / O / 2.7, mode='wrap'); _vol[hat] = (v / v.std()).astype(np.float32)
    return _vol[hat]
def nhieu(P, f, hat=0, dich=0.0):  # một tầng nhiễu, tần số f (ô trên mét)
    return ndimage.map_coordinates(vol(hat), ((P * f + dich) * (NV / O)).T, order=1, mode='grid-wrap')
def fbm(P, f, hat=0, bac=4, dich=0.0):
    s = np.zeros(len(P), np.float32); a = 0.5
    for i in range(bac): s += a * nhieu(P, f * 2.03 ** i, hat + i, dich + 3.7 * i); a *= 0.5
    return s
def smax(a, b, k):  # lấy số lớn hơn, chỗ giao bo mềm k mét
    h = np.clip(0.5 + 0.5 * (a - b) / k, 0, 1); return b + (a - b) * h + k * h * (1 - h)

def khoi(w, h, d, hat, s=0.024, o=None):
    """Một khối đá đẽo kích thước w × h × d (mét). o: tùy chọn. Trả về (đỉnh, mặt, trường, gốc lưới, bước)."""
    o = o or {}; r = np.random.default_rng(5000 + hat); H = np.array([w, h, d]) / 2; le = 0.09
    n = np.ceil((H + le) * 2 / s).astype(int) + 1; g0 = -(n - 1) * s / 2
    ax = [g0[i] + np.arange(n[i]) * s for i in range(3)]; X = np.stack(np.meshgrid(*ax, indexing='ij'), -1).astype(np.float32)
    bo = o.get('bo', 0.035); q = np.abs(X) - (H - bo)
    if o.get('tron'): q = np.stack([np.linalg.norm(X[..., ::2], axis=-1) - (H[0] - bo), q[..., 1], np.full(X.shape[:3], -9.0, np.float32)], -1)
    D = np.linalg.norm(np.maximum(q, 0), axis=-1) + np.minimum(q.max(-1), 0) - bo
    m = np.abs(D) < o.get('dai', 0.34); P = X[m]; e = D[m].astype(np.float32); lech = r.uniform(0, 40, 3).astype(np.float32); Q = P + lech; A = np.abs(P) - H
    if o.get('tron'): A = np.stack([np.linalg.norm(P[:, ::2], axis=1) - H[0], A[:, 1], np.full(len(P), -9.0)], 1).astype(np.float32)
    mon = o.get('mon', 1.0)  # sóng mài nhiều hay ít
    e += o.get('phong', 0.030) * fbm(Q, 0.55, hat, 3)
    n1 = nhieu(Q, 1.1, hat + 1); n2 = nhieu(Q, 3.1, hat + 2)
    canh = o.get('canh', 0.075) * mon * np.clip(0.55 + 0.55 * n1 + 0.25 * n2, 0.12, 3)
    for i, j in ((0, 1), (1, 2), (0, 2)): e = smax(e, (A[:, i] + A[:, j] + canh) * 0.7071, 0.025 * mon)
    e = smax(e, (A.sum(1) + 0.13 * mon + 0.08 * n1) * 0.57735, 0.03)
    # mảng sứt ở cạnh và góc
    for _ in range(o.get('sut', 5)):
        c = r.uniform(-1, 1, 3); k = r.integers(3); c[k] = np.sign(c[k]) if r.random() < 0.3 else c[k]; i, j = [v for v in range(3) if v != k]; c[i] = np.sign(c[i]); c[j] = np.sign(c[j])
        R = r.uniform(0.16, 0.52) * o.get('sutTo', 1.0); ra = R * r.uniform(0.62, 0.86); tam = c * H + np.sign(c) * np.array([ra if v != k else 0 for v in range(3)]) * 0.7071
        t = P - tam.astype(np.float32); l = np.linalg.norm(t * r.uniform(0.75, 1.25, 3).astype(np.float32), axis=1); gan = l < R + 0.2
        if gan.any(): e[gan] = smax(e[gan], (R - l[gan]) * 0.85 + 0.035 * n2[gan] + 0.03 * n1[gan], 0.012)
    # vết đục: những lõm nông kề nhau
    duc = o.get('duc', 0.017)
    if duc > 0:
        co = o.get('coDuc', 0.21); N = int(np.prod(H * 2 + 0.3) / co ** 3); tr = cKDTree(r.uniform(-1, 1, (N, 3)) * (H + 0.15)); gan = np.abs(e) < 0.16; f1, idx = tr.query(P[gan], workers=1)
        sau = r.uniform(0.35, 1.3, N)[idx]; e[gan] += duc * mon ** 0.3 * sau * (1 - np.clip(f1 / (co * 0.62), 0, 1.25) ** 2)
    e += o.get('nham', 0.0075) * fbm(Q, 4.6, hat + 3, 3)
    # vết nứt chạy vòng qua khối
    for k in range(o.get('nut', 1)):
        z = fbm(Q + 17.0 * (k + 1), 0.42, hat + 4 + k, 4); gz = 0.42 * 1.55; t = np.abs(z - r.uniform(-0.15, 0.15)) / gz; vung = np.clip(0.4 + nhieu(Q, 0.5, hat + k, 9.0) * 1.3, 0, 1)
        e = np.maximum(e, np.minimum((0.021 + 0.010 * n2) * vung - t * 0.9, e + 0.075 * vung - 0.004))
    # lỗ rỗ do sóng và sinh vật biển
    ro = o.get('ro', 0.0)
    if ro > 0:
        gan = (np.abs(e) < 0.10) & (nhieu(Q, 0.9, hat + 5, 2.0) > 0.35 - ro)
        if gan.any(): co = 0.13; N = int(np.prod(H * 2 + 0.2) / co ** 3); C = r.uniform(-1, 1, (N, 3)) * (H + 0.08); f1, idx = cKDTree(C).query(P[gan], workers=1); rk = (r.uniform(0.2, 1, N) ** 2 * 0.062)[idx]; e[gan] = smax(e[gan], rk - f1, 0.012)
    if o.get('khac'): e = o['khac'](P, e, H)
    D[m] = e
    return D, g0, s

def boc(D, g0, s, tam):
    """Bọc lưới, giảm còn khoảng `tam` tam giác; lấy pháp tuyến và độ lồi lõm từ trường gốc nên bản ít tam giác vẫn sáng tối như bản đầy đủ."""
    import bpy
    v, f, _, _ = measure.marching_cubes(D, 0.0, spacing=(s, s, s)); v = v + g0
    me = bpy.data.meshes.new('t'); me.from_pydata(v.tolist(), [], f[:, ::-1].tolist()); me.update(); ob = bpy.data.objects.new('t', me); bpy.context.scene.collection.objects.link(ob)
    md = ob.modifiers.new('g', 'DECIMATE'); md.ratio = min(1.0, tam / len(f)); dg = bpy.context.evaluated_depsgraph_get(); m2 = ob.evaluated_get(dg).to_mesh()
    V = np.empty(len(m2.vertices) * 3, np.float32); m2.vertices.foreach_get('co', V); V = V.reshape(-1, 3); m2.calc_loop_triangles(); T = np.empty(len(m2.loop_triangles) * 3, np.int32); m2.loop_triangles.foreach_get('vertices', T); T = T.reshape(-1, 3)
    bpy.data.objects.remove(ob); bpy.data.meshes.remove(me)
    c = ((V - g0) / s).T; Dm = ndimage.gaussian_filter(D, 0.8); lay = lambda F: ndimage.map_coordinates(F, c, order=1, mode='nearest')
    N = np.stack([lay(np.gradient(Dm, axis=i)) for i in range(3)], 1); N /= np.linalg.norm(N, axis=1, keepdims=True) + 1e-9
    loi = lay(ndimage.gaussian_laplace(D, 2.4)) / s  # dương: gờ lồi (bị mài sáng), âm: khe lõm
    a = V[T]; fn = np.cross(a[:, 1] - a[:, 0], a[:, 2] - a[:, 0]); nguoc = (fn * N[T].mean(1)).sum(1) < 0; T[nguoc] = T[nguoc][:, ::-1]
    return V, T, N, loi
