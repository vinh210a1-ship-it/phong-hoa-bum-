# Nặn Bá tước Ferro theo hình 2D đã duyệt (cot-truyen/ferro). Mọi mảnh nằm đúng chỗ ở tư thế đứng nghỉ; js/ferro-3d.js gắn khớp để cử động.
# Trục: x sang phải người xem (bên rỉ), y lên, z về phía người xem. Đơn vị: 1 = bề ngang đầu.  Chạy: python nan_ferro.py <thư mục ra>
import sys, os, time, json; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import nan as N, nan_cong as nc, numpy as np
from scipy import ndimage
from scipy.interpolate import PchipInterpolator
from skimage.draw import polygon2mask
from multiprocessing import get_context
f32 = np.float32; smax = N.smax; smin = lambda a, b, k: -N.smax(-a, -b, k); sst = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
Y0 = 2.02  # đáy hàm

class Hinh2D:  # khoảng cách tới một hình phẳng, đo sẵn trên giấy kẻ ô mịn
    def __init__(o, polys, b0, b1, px=0.0022):
        o.b0, o.px = np.array(b0, float), px; n = np.ceil((np.array(b1) - o.b0) / px).astype(int); m = np.zeros(n, bool)
        for p in polys: m ^= polygon2mask(n, (np.array(p) - o.b0) / px)
        o.d = ((ndimage.distance_transform_edt(~m) - ndimage.distance_transform_edt(m)) * px).astype(f32)
    def __call__(o, u, v): return ndimage.map_coordinates(o.d, np.stack([(u - o.b0[0]) / o.px, (v - o.b0[1]) / o.px]), order=1, mode='nearest')
def xoay(ds, k=160):  # khối tròn xoay từ mặt nghiêng [(y, bán kính), ...]
    y, R = np.array(ds, float).T; t = np.linspace(0, 1, len(y)); tt = np.linspace(0, 1, k); yy, RR = PchipInterpolator(t, y)(tt), PchipInterpolator(t, R)(tt); p = np.concatenate([np.stack([RR, yy], 1), np.stack([-RR[::-1], yy[::-1]], 1)]); m = RR.max() + 0.12
    h = Hinh2D([p], (-m, y.min() - 0.12), (m, y.max() + 0.12)); return lambda rho, yv: h(rho, yv)
class Luoi:
    def __init__(o, b0, b1, s): o.s, o.g0 = s, np.array(b0, float); n = np.ceil((np.array(b1) - o.g0) / s).astype(int) + 1; o.sh = tuple(n); o.P = np.stack(np.meshgrid(*[o.g0[i] + np.arange(n[i]) * s for i in range(3)], indexing='ij'), -1).astype(f32).reshape(-1, 3); o.x, o.y, o.z = o.P.T
    def boc(o, e, tam): D = np.asarray(e, f32).reshape(o.sh); o.D = D; return N.boc(D, o.g0, o.s, tam)
    def cham(o, p, huong):  # bắn từ p theo hướng, trả về điểm chạm mặt và pháp tuyến
        p = np.array(p, float); h = np.array(huong, float); h /= np.linalg.norm(h); lay = lambda q: ndimage.map_coordinates(o.D, ((np.array(q) - o.g0) / o.s)[:, None], order=1, mode='nearest')[0]
        for _ in range(4000):
            if lay(p) < 0: break
            p = p + h * o.s * 0.3
        g = np.array([lay(p + d) - lay(p - d) for d in np.eye(3) * o.s * 2.0]); return p, g / (np.linalg.norm(g) + 1e-9)
def bua(P, bd, hat=0): return bd * N.fbm(P + 5.1 * hat, 5.5, hat, 3)  # vết búa gò
def capsule(P, a, b, r0, r1): a, b = np.array(a, f32), np.array(b, f32); d = b - a; t = np.clip(((P - a) @ d) / (d @ d), 0, 1); return np.linalg.norm(P - a - t[:, None] * d, axis=1) - (r0 + (r1 - r0) * t)
def dinh_tan(ds, r=0.0155, seg=10):  # đinh tán: chỏm cầu dẹt có vành
    V, T, Nn, L = [], [], [], []; b = 0
    for p, n, k in ds:
        rr = r * k; t = np.cross(n, [0, 1, 0] if abs(n[1]) < 0.9 else [1, 0, 0]); t /= np.linalg.norm(t); u = np.cross(n, t); v, nn, lo = [p + n * rr * 0.72], [n], [0.25]
        for j, (a, h, o, l) in enumerate([(0.55, 0.60, 0.5, 0.25), (0.92, 0.26, 0.9, 0.1), (1.0, -0.25, 1.0, -0.3)]):
            for i in range(seg): g = i * 2 * np.pi / seg; d = np.cos(g) * t + np.sin(g) * u; v.append(p + d * rr * a + n * rr * h); m = d * o + n * np.sqrt(max(0, 1 - o * o)); nn.append(m / np.linalg.norm(m)); lo.append(l)
        q = [[0, 1 + i, 1 + (i + 1) % seg] for i in range(seg)]
        for j in range(2):
            for i in range(seg): A, B = 1 + j * seg + i, 1 + j * seg + (i + 1) % seg; q += [[A, A + seg, B + seg], [A, B + seg, B]]
        V += v; Nn += nn; L += lo; T += [[a + b for a in x] for x in q]; b += len(v)
    return np.array(V, f32), np.array(T, np.int32), np.array(Nn, f32), np.array(L, f32)
def huong_dung(V, T, n): a = V[T]; fn = np.cross(a[:, 1] - a[:, 0], a[:, 2] - a[:, 0]); g = (fn * n[T].mean(1)).sum(1) < 0; T = T.copy(); T[g] = T[g][:, ::-1]; return T
def gop(*ds): V, T, n, L, b = [], [], [], [], 0; [(V.append(v), T.append(t + b), n.append(q), L.append(l), b := b + len(v)) for v, t, q, l in ds]; return np.concatenate(V), np.concatenate(T), np.concatenate(n), np.concatenate(L)
def lat(m): V, T, n, L = m; k = np.array([-1, 1, 1], f32); return V * k, T[:, ::-1].copy(), n * k, L  # soi gương sang bên kia
def dat(m, R=None, t=(0, 0, 0)): V, T, n, L = m; R = np.eye(3) if R is None else np.asarray(R); return (V @ R.T + np.array(t)).astype(f32), T, (n @ R.T).astype(f32), L
def quayX(a): c, s = np.cos(a), np.sin(a); return np.array([[1, 0, 0], [0, c, -s], [0, s, c]])
def quayY(a): c, s = np.cos(a), np.sin(a); return np.array([[c, 0, s], [0, 1, 0], [-s, 0, c]])
def quayZ(a): c, s = np.cos(a), np.sin(a); return np.array([[c, -s, 0], [s, c, 0], [0, 0, 1]])

# ---------- đầu ----------
MD = [(0, 0.0), (0, 0.33), (0.012, 0.392), (0.05, 0.436), (0.12, 0.464), (0.22, 0.486), (0.36, 0.50), (0.50, 0.495), (0.62, 0.470), (0.74, 0.420), (0.84, 0.346), (0.92, 0.250), (0.975, 0.140), (1.0, 0.0)]
MAT = (0.0885, 0.430); YAW = 0.30; A0 = 0.452  # trục kính nghiêng ra ngoài: tâm vành kính cách giữa mặt 0,0885 + 0,452 sin 0,30 = 0,222 như hình 2D
def dau():
    L = Luoi((-0.58, -0.05, -0.54), (0.58, 1.07, 0.60), 0.0088); x, y, z = L.x, L.y, L.z; hx = xoay(MD); goc = hx(np.hypot(x, z / 0.96), y); ph = np.arctan2(x, z); e = goc.copy()
    yj = 0.043 + 0.100 * (1 - np.cos(np.clip(ph, -1.9, 1.9))); e -= 0.013 * sst(yj + 0.005, yj - 0.005, y); e = np.maximum(e, np.minimum(0.0065 - np.abs(y - yj), e + 0.010))  # tấm hàm chồng lên
    truoc = z > 0; w = np.where(truoc & (y < 0.47), 0.056 * np.clip((y - 0.255) / 0.215, 0, 1) ** 0.8, 0.052 - 0.006 * np.clip(y - 0.6, 0, 1)); mui = np.where(truoc, 0.062 * np.exp(-((y - 0.335) / 0.095) ** 2), 0)
    day = (0.022 + mui) * (1 - 0.50 * np.clip(np.abs(x) / np.maximum(w, 0.004), 0, 1)) + 0.004; dai = np.maximum(np.abs(x) - w, goc - day); dai = np.where(~truoc & (y < 0.10), 9, dai); e = smin(e, dai, 0.006)
    for b in (-1, 1):
        c = np.array([b * MAT[0], MAT[1], 0], f32); h = np.array([np.sin(b * YAW), 0, np.cos(YAW)], f32); q = L.P - c; a = q @ h; r = np.linalg.norm(q - a[:, None] * h, axis=1); e = smin(e, np.where(a > 0, smax(r - 0.196, a - A0, 0.012), 9), 0.018); e = np.maximum(e, -np.maximum(r - 0.137, (A0 - 0.055) - a))
    for c, R, s in (((0.36, 0.80, 0.24), 0.17, 0.020), ((-0.40, 0.66, 0.26), 0.13, 0.012), ((0.10, 0.96, -0.2), 0.15, 0.014), ((-0.30, 0.2, -0.42), 0.2, 0.018), ((0.46, 0.55, -0.15), 0.13, 0.014)): r = np.linalg.norm(L.P - np.array(c, f32), axis=1); e += s * np.clip(1 - (r / R) ** 2, 0, 1) ** 2  # vết móp
    e += bua(L.P, 0.0030); m = L.boc(e, 11000); D = [L.cham((b * 0.087, yy, 1.0), (0, 0, -1)) + (1.0,) for b in (-1, 1) for yy in (0.72, 0.845)]
    for b in (-1, 1):
        for xx, yy in ((0.27, 0.048), (0.425, 0.092)): D.append(L.cham((b * xx, yy, 1.0), (0, 0, -1)) + (1.05,))
        for g in (1.75, 2.35, 2.9): D.append(L.cham((np.sin(b * g), 0.085, np.cos(g)), (-np.sin(b * g), 0, -np.cos(g))) + (1.05,))
        for yy in (0.3, 0.48, 0.66, 0.82): D.append(L.cham((b * 0.082, yy, -1.0), (0, 0, 1)) + (1.0,))
    return dat(gop(m, dinh_tan(D)), t=(0, Y0, 0))
def mat_kinh():  # vành kính bảo hộ bằng đồng
    L = Luoi((-0.215, -0.215, -0.03), (0.215, 0.215, 0.075), 0.0062); r = np.hypot(L.x, L.y); e = smax(np.abs(r - 0.160) - 0.0285, np.abs(L.z - 0.012) - 0.024, 0.010); e = smin(e, np.hypot(r - 0.141, L.z - 0.040) - 0.0105, 0.006); e = np.maximum(e, 0.0035 - np.hypot(r - 0.178, L.z - 0.037)); m = L.boc(e, 2600)
    D = [(np.array([np.cos(g) * 0.1635, np.sin(g) * 0.1635, 0.0365]), np.array([0, 0, 1.0]), 0.62) for g in (np.arange(8) + 0.5) * np.pi / 4]; g = gop(m, dinh_tan(D)); return [dat(g, quayY(b * YAW), np.array([b * MAT[0], Y0 + MAT[1], 0]) + A0 * np.array([np.sin(b * YAW), 0, np.cos(YAW)])) for b in (-1, 1)]
def tai():
    L = Luoi((-0.12, -0.12, -0.06), (0.12, 0.12, 0.075), 0.0062); r = np.hypot(L.x, L.y); z = L.z; e = smax(r - 0.094, np.abs(z) - 0.040, 0.016); e = np.maximum(e, -np.maximum(r - 0.060, 0.026 - z)); g = 0.62; u, v = L.x * np.cos(g) + L.y * np.sin(g), -L.x * np.sin(g) + L.y * np.cos(g); e = np.minimum(e, np.maximum(np.maximum(np.abs(u) - 0.048, np.abs(v) - 0.011), np.abs(z - 0.02) - 0.019)); m = L.boc(e, 1500)
    return [dat(m, quayY(b * 1.02), (b * 0.502, Y0 + 0.352, 0.055)) for b in (-1, 1)]
def ria():  # ria mép vểnh, khía theo chiều sợi
    d = np.array([[0, 0.214, 0.042], [-0.055, 0.238, 0.052], [-0.120, 0.240, 0.056], [-0.190, 0.216, 0.050], [-0.255, 0.190, 0.040], [-0.315, 0.182, 0.031], [-0.368, 0.200, 0.0245], [-0.388, 0.240, 0.0205], [-0.366, 0.273, 0.0190], [-0.330, 0.268, 0.0200], [-0.323, 0.243, 0.0225]]); t = np.linspace(0, 1, len(d)); tt = np.linspace(0, 1, 90); c = PchipInterpolator(t, d)(tt); R = np.interp(c[:, 1], [q[0] for q in MD[1:]], [q[1] for q in MD[1:]])
    z = 0.96 * np.sqrt(np.maximum(R ** 2 - c[:, 0] ** 2, 0)) + 0.024 + 0.030 * np.exp(-(c[:, 0] / 0.16) ** 2) + 0.052 * np.exp(-((c[:, 0] + 0.235) / 0.105) ** 2) + 0.018 * sst(0.75, 1, tt); C = np.stack([c[:, 0], c[:, 1], z], 1).astype(f32); tg = np.gradient(C, axis=0); tg /= np.linalg.norm(tg, axis=1, keepdims=True); up = np.cross(tg, np.array([0, 0, 1.0])); up /= np.linalg.norm(up, axis=1, keepdims=True)
    dC, dr = np.gradient(C, axis=0), np.gradient(c[:, 2]); ds = np.linalg.norm(dC, axis=1); dr = dr / ds
    L = Luoi((-0.44, 0.11, 0.24), (0.03, 0.33, 0.63), 0.0058); k = np.array([1, 1, 1.15], f32); i = np.empty(len(L.P), int)
    for a in range(0, len(L.P), 40000): i[a:a + 40000] = np.linalg.norm((L.P[a:a + 40000, None] - C[None, ::2]) * k, axis=2).argmin(1) * 2
    q = L.P - C[i]; s = np.clip((q * tg[i]).sum(1), -0.012, 0.012) * ((i > 0) & (i < 88)); q = q - s[:, None] * tg[i]; rr = np.maximum(c[i, 2] + s * dr[i], 0.012); e = np.linalg.norm(q * k, axis=1) - rr; v = (q * up[i]).sum(1) / rr; tl = i / 90 + s / (ds.sum())  # chiếu lên trục ria để khía không bị bậc thang
    e = e + 0.0044 * (np.exp(-((v - 0.36) / 0.12) ** 2) + np.exp(-((v + 0.10) / 0.12) ** 2) + 0.8 * np.exp(-((v + 0.52) / 0.11) ** 2)) * sst(0.02, 0.06, -L.x) * sst(0.0, 0.16, 0.74 - tl); m = L.boc(e, 3000); m = dat(m, t=(0, Y0, 0)); return gop(m, lat(m))
def may(b):  # lông mày bằng thép, hình lưỡi liềm, vắt ngang phía trước nửa trên của kính
    hx = xoay(MD); L = Luoi((0.0, 0.44, 0.10), (0.48, 0.74, 0.66), 0.0062); x, y, z = L.x, L.y, L.z; t = np.clip((x - 0.018) / (0.424 - 0.018), 0, 1); tren = 0.676 - 0.27 * (t - 0.36) ** 2 - 0.045 * t ** 3; duoi = tren - 0.098 * np.sin(np.pi * np.clip(t * 0.92 + 0.060, 0, 1)) ** 0.72
    q = L.P - np.array([MAT[0], MAT[1], 0], f32); h = np.array([np.sin(YAW), 0, np.cos(YAW)], f32); a = q @ h; r = np.linalg.norm(q - a[:, None] * h, axis=1); g = smin(hx(np.hypot(x, z / 0.96), y), np.where(a > 0, smax(r - 0.189, a - (A0 + 0.052), 0.02), 9), 0.075)
    k = np.maximum(np.maximum(y - tren, duoi - y) * 0.86, np.maximum(0.018 - x, x - 0.424)); day = 0.030 * np.sin(np.pi * np.clip(t * 0.90 + 0.07, 0, 1)) ** 0.6 - 0.004; e = smax(k, np.abs(g - 0.034 - 0.014 * np.sin(np.pi * t)) - day, 0.013); e = np.where(z < 0.1, 9, e); e = np.maximum(e, np.minimum(0.0034 - np.abs(y - (tren * 0.66 + duoi * 0.34)), e + 0.006)); m = dat(L.boc(e, 1500), t=(0, Y0, 0)); return m if b > 0 else lat(m)
def mien():  # vương miện: gốc tọa độ ở tâm vành đáy
    n = 7; cao = np.array([0.300, 0.255, 0.215, 0.225, 0.225, 0.205, 0.245]); L = Luoi((-0.37, -0.03, -0.37), (0.37, 0.33, 0.37), 0.0066); rho = np.hypot(L.x, L.z); ph = np.arctan2(L.x, L.z); u = ph / (2 * np.pi / n); k = np.round(u).astype(int) % n; t = np.abs(u - np.round(u)) * 2; h = 0.088 + (cao[k] - 0.088) * (1 - t) ** 1.12; R = 0.258 + 0.030 * (np.maximum(L.y, 0) / 0.1) ** 1.25; y = L.y
    e = np.maximum(np.maximum(np.abs(rho - R) - 0.0098, (y - h) * 0.46), -y); vanh = np.maximum(np.abs(rho - R) - 0.0165, np.maximum(-y - 0.004, y - 0.058)); e = smin(e, vanh, 0.004); e = np.maximum(e, np.minimum(0.0042 - np.abs(y - 0.073), e + 0.004)); e = np.maximum(e, np.minimum(0.004 - np.abs(y - 0.012), e + 0.005)); e = np.maximum(e, np.minimum(0.0040 - np.abs((h - y) * 0.46 - 0.018), e + 0.0035) * (y > 0.09) - 9 * (y <= 0.09)); m = L.boc(e, 5600)
    D = [(np.array([np.sin(g), 0, np.cos(g)]) * 0.2745 + [0, 0.036, 0], np.array([np.sin(g), 0, np.cos(g)]), 0.55) for g in (np.arange(21) + 0.5) * 2 * np.pi / 21 if abs(((g + np.pi) % (2 * np.pi)) - np.pi + 0.62) > 0.2]; return gop(m, dinh_tan(D))

# ---------- mình ----------
MT = [(0.90, 0.0), (0.90, 0.40), (0.915, 0.44), (0.96, 0.456), (1.10, 0.482), (1.28, 0.516), (1.44, 0.526), (1.57, 0.502), (1.67, 0.446), (1.76, 0.366), (1.81, 0.310), (1.82, 0.0)]
def than():
    L = Luoi((-0.58, 0.86, -0.52), (0.58, 1.86, 0.56), 0.0098); x, y, z = L.x, L.y, L.z; hx = xoay(MT); e = hx(np.hypot(x, z / 0.83), y); f = z > 0; e -= np.where(f, 0.020 * np.exp(-np.abs(x) / 0.050) * sst(1.78, 1.6, y), 0.010 * np.exp(-np.abs(x) / 0.04)); e = np.maximum(e, np.minimum(0.0045 - np.abs(x), e + 0.007))
    yp = 1.055 + 0.185 * np.clip(1 - np.abs(x) / 0.40, 0, 1) ** 0.85; e -= np.where(f, 0.013 * sst(yp + 0.005, yp - 0.005, y), 0); yv = 1.605 + 0.30 * np.clip(np.abs(x) - 0.12, 0, 1) - 0.35 * np.clip(np.abs(x) - 0.12, 0, 1) ** 2; e = np.maximum(e, np.minimum(0.0045 - np.abs(y - yv), e + 0.006))
    for b in (-1, 1): r = np.hypot(y - 1.44, z * 0.95); a = b * x - 0.46; e = smin(e, np.maximum(np.hypot(r - 0.205, a) - 0.018, -9), 0.012); e = np.maximum(e, -np.maximum(r - 0.175, 0.415 - b * x))  # lỗ tay có viền cuộn
    for c, R, s in (((0.33, 1.20, 0.30), 0.15, 0.018), ((-0.36, 1.52, 0.26), 0.12, 0.012), ((0.2, 1.5, -0.38), 0.2, 0.02)): r = np.linalg.norm(L.P - np.array(c, f32), axis=1); e += s * np.clip(1 - (r / R) ** 2, 0, 1) ** 2
    e += bua(L.P, 0.0034, 1); m = L.boc(e, 8500); D = []
    for b in (-1, 1):
        for xx in (0.115, 0.25, 0.36): yy = 1.055 + 0.185 * (1 - xx / 0.40) ** 0.85 - 0.032; D.append(L.cham((b * xx, yy, 1), (0, 0, -1)) + (1.0,))
        for xx, yy in ((0.19, 1.665), (0.30, 1.640)): D.append(L.cham((b * xx, yy, 1), (0, 0, -1)) + (1.0,))
    return gop(m, dinh_tan(D))
def co():  # giáp cổ có khe thở
    L = Luoi((-0.43, 1.74, -0.41), (0.43, 2.06, 0.43), 0.0075); r = np.hypot(L.x, L.z / 0.96); y = L.y; ph = np.arctan2(L.x, L.z); R = 0.318 + 0.30 * np.clip(y - 1.80, 0, 1); e = np.maximum(np.abs(r - R) - 0.013, np.abs(y - 1.90) - 0.125); e = smin(e, np.hypot(r - R - 0.004, y - 2.018) - 0.0165, 0.006)
    for k in range(-2, 3): g = k * 0.262; d = np.maximum(np.abs(np.arctan2(np.sin(ph - g), np.cos(ph - g))) * R - 0.0115, np.abs(y - 1.945) - 0.052); e = np.maximum(e, -np.where(np.abs(ph) < 1.2, d, 9))
    e += bua(L.P, 0.002, 2); return L.boc(e, 3600)
def vong_co():  # vòng cổ đồng, chúc về trước như chuỗi hạt
    L = Luoi((-0.50, -0.09, -0.50), (0.50, 0.10, 0.52), 0.0078); r = np.hypot(L.x, L.z / 0.97); R = 0.408 + 0.16 * L.y; e = smax(np.abs(r - R) - 0.0125, np.abs(L.y) - 0.056, 0.006); e = smin(e, np.hypot(r - R - 0.004, np.abs(L.y) - 0.054) - 0.0125, 0.005); m = L.boc(e, 4200); D = [L.cham((np.sin(g), 0.0, np.cos(g)), (-np.sin(g), 0, -np.cos(g))) + (1.1,) for g in (-1.15, -0.58, 0, 0.58, 1.15, 1.9, -1.9, 2.6, -2.6)]; return dat(gop(m, dinh_tan(D)), quayX(0.26), (0, 1.800, 0.012))
def vay():  # váy giáp ba lớp chồng nhau, mỗi lớp nhọn ở giữa
    L = Luoi((-0.68, 0.60, -0.60), (0.68, 0.99, 0.62), 0.0098); r = np.hypot(L.x, L.z / 0.88); ph = np.arctan2(L.x, L.z); y = L.y; e = np.full(len(y), 9.0, f32); m3 = 0.030 * np.exp(-(ph / 0.35) ** 2)
    for k, (yt, yb, r0, r1) in enumerate(((0.965, 0.862, 0.452, 0.500), (0.885, 0.768, 0.470, 0.543), (0.792, 0.655, 0.505, 0.592))): t = (yt - y) / (yt - yb); R = r0 + (r1 - r0) * t; b = yb - m3; l = np.maximum(np.abs(r - R) - 0.0105, np.maximum(y - yt, b - y)); l = np.minimum(l, np.hypot(r - R, y - b) - 0.0155); e = np.minimum(e, l)
    e += bua(L.P, 0.0026, 3); m = L.boc(e, 6800); D = [L.cham((np.sin(g) * 1.0, yy, np.cos(g) * 1.0), (-np.sin(g), 0, -np.cos(g))) + (0.95,) for yy in (0.832, 0.735) for g in np.arange(12) * np.pi / 6 + np.pi / 12]; return gop(m, dinh_tan(D))
def that_lung():
    L = Luoi((-0.52, 0.92, -0.45), (0.52, 1.03, 0.47), 0.0085); r = np.hypot(L.x, L.z / 0.84); e = smax(np.abs(r - 0.478) - 0.014, np.abs(L.y - 0.972) - 0.036, 0.008); e = np.maximum(e, np.minimum(0.003 - np.abs(np.abs(L.y - 0.972) - 0.024), e + 0.004)); return L.boc(e, 2200)
def khoa_lung():  # khóa thắt lưng hình vỏ sò
    L = Luoi((-0.13, -0.12, -0.03), (0.13, 0.13, 0.05), 0.0052); r = np.hypot(L.x, L.y + 0.045); g = np.arctan2(L.x, L.y + 0.045); mep = 0.128 + 0.0065 * np.cos(g * 15); d = np.maximum(r - mep, np.abs(g) * 0.09 - 0.125); cao = 0.022 * np.sqrt(np.clip(1 - (r / 0.135) ** 2, 0, 1)) + 0.0055 * np.cos(g * 15) * sst(0.02, 0.07, r); e = np.maximum(d, np.maximum(L.z - cao - 0.010, -L.z - 0.01)); e = np.minimum(e, np.linalg.norm(L.P - np.array([0, -0.052, 0.012], f32), axis=1) - 0.022); return dat(L.boc(e, 2200), t=(0, 0.975, 0.418))

# ---------- khiên và huân chương ----------
def bezier(p0, p1, p2, n=20): t = np.linspace(0, 1, n)[:, None]; return (1 - t) ** 2 * np.array(p0) + 2 * t * (1 - t) * np.array(p1) + t * t * np.array(p2)
def khien():
    p = np.concatenate([bezier((0, 0.282), (0.10, 0.225), (0.226, 0.205)), bezier((0.226, 0.205), (0.232, -0.02), (0.170, -0.135)), bezier((0.170, -0.135), (0.10, -0.235), (0, -0.282))]); p = np.concatenate([p, (p * [-1, 1])[::-1]]); h = Hinh2D([p], (-0.32, -0.36), (0.32, 0.36), 0.0016)
    L = Luoi((-0.262, -0.316, -0.04), (0.262, 0.316, 0.085), 0.0056); x, y = L.x, L.y; cong = 0.10 * x * x; z = L.z + cong * 2.6; d = h(x, y); vien = smax(np.abs(d + 0.017) - 0.019, np.abs(z - 0.022) - 0.026, 0.009)
    vom = np.where(y > 0.05, np.abs(np.hypot(x, y - 0.05) - 0.072) - 0.0215, np.maximum(np.abs(np.abs(x) - 0.072) - 0.0215, -y - 0.062)); song = np.minimum(np.abs(y + 0.098 - 0.0135 * np.sin(x * 2 * np.pi / 0.108 + 0.6)) - 0.0068, np.abs(y + 0.146 - 0.0125 * np.sin(x * 2 * np.pi / 0.108 + 2.2)) - 0.0064); song = np.maximum(song * 0.8, np.maximum(np.abs(x) - np.where(y > -0.122, 0.158, 0.112), d + 0.045))
    dap = smax(np.minimum(vom, song), np.abs(z - 0.028) - 0.013, 0.006); return dat(L.boc(np.minimum(vien, dap), 7000), quayX(-0.035), (0, 1.300, 0.462)), dat(L.boc(smax(d + 0.018, np.abs(z - 0.012) - 0.0135, 0.004), 1200), quayX(-0.035), (0, 1.300, 0.462))
def huan_chuong():
    L = Luoi((-0.095, -0.095, -0.02), (0.095, 0.095, 0.035), 0.0044); r = np.hypot(L.x, L.y); g = np.arctan2(L.x, L.y); z = L.z; e = smax(r - 0.072 - 0.004 * np.cos(g * 22), np.abs(z) - 0.0105, 0.005); e = np.maximum(e, -np.maximum(np.maximum(r - 0.057, 0.0045 - z), -9)); k = (g / (2 * np.pi / 5) + 0.5) % 1 - 0.5; a = np.abs(k) * 2 * np.pi / 5; sao = (r * np.cos(a - 0.0) - 0.043 + 0.0) * 0.55 + r * np.sin(a) * 0.86 - 0.0035; sao = r * np.sin(a) * np.cos(0.314) + r * np.cos(a) * np.sin(0.314) - 0.044 * np.sin(0.314); return L.boc(e, 1800), L.boc(np.maximum(sao, np.abs(z - 0.006) - 0.0065), 500)

# ---------- vai, tay ----------
VAI = np.array([0.640, 1.455, 0.0]); KHUYU = np.array([0.835, 1.085, 0.0]); CO_TAY = np.array([0.820, 0.735, 0.150])
def vai():
    L = Luoi((-0.31, -0.29, -0.31), (0.31, 0.29, 0.31), 0.0074); x, y, z = L.x, L.y, L.z; R = np.array([0.272, 0.250, 0.268], f32); r = np.linalg.norm(L.P / R, axis=1); e = (r - 1) * 0.262; u = y + 0.16 * x  # các lá giáp xếp chồng, viền dưới cuộn
    for y0, k in ((-0.045, 0.0105), (-0.118, 0.0095)): e += k * sst(y0 + 0.005, y0 - 0.005, u); e = np.maximum(e, np.minimum(0.0050 - np.abs(u - y0), e + 0.008))
    day = -0.190; e = np.maximum(e, day - u); mep = np.hypot((r - 0.985) * 0.262, u - day); e = smin(e, mep - 0.0165, 0.006); trong = np.linalg.norm(L.P / (R - 0.028), axis=1) - 1; e = np.maximum(e, -np.maximum(trong * 0.24, u + 0.02))
    e += bua(L.P, 0.0030, 4); m = L.boc(e, 5200); D = [L.cham((np.sin(g), -0.083 - 0.16 * np.sin(g) * 0.262, np.cos(g)), (-np.sin(g), 0, -np.cos(g))) + (1.05,) for g in (-1.2, -0.6, 0.0, 0.6, 1.2, 1.9, 2.5, -2.5, -1.9)]; return dat(gop(m, dinh_tan(D)), quayZ(0.10), VAI)
def huong(a, b): d = (b - a) / np.linalg.norm(b - a); y = -d; x = np.array([1.0, 0, 0]); x -= (x @ y) * y; x /= np.linalg.norm(x); return np.stack([x, y, np.cross(x, y)], 1)  # khung: -y chạy dọc ống tay
def tay_tren():  # ống lưới sắt gấp nếp (tối) và chụp khuỷu (thép)
    l = np.linalg.norm(KHUYU - VAI); R = huong(VAI, KHUYU); L = Luoi((-0.15, -l - 0.02, -0.15), (0.15, 0.10, 0.15), 0.0078); r = np.hypot(L.x, L.z); e = smax(r - 0.098 - 0.0085 * np.cos(L.y * 2 * np.pi / 0.048), np.abs(L.y + l / 2 - 0.03) - l / 2 - 0.03, 0.02); toi = dat(L.boc(e, 2600), R, VAI)
    L = Luoi((-0.17, -0.15, -0.17), (0.19, 0.15, 0.17), 0.0072); e = np.linalg.norm(L.P / np.array([0.128, 0.112, 0.128], f32), axis=1) * 0.12 - 0.12; e = np.minimum(e, np.maximum(np.hypot(L.y, L.z) - 0.098 + 0.006 * np.cos(np.arctan2(L.y, L.z) * 8), np.abs(L.x - 0.118 + 0.5 * np.hypot(L.y, L.z) ** 2 * 3) - 0.0125)); e = smin(e, np.linalg.norm(L.P - np.array([0.132, 0, 0], f32), axis=1) - 0.034, 0.008); e = np.maximum(e, np.minimum(0.0045 - np.abs(np.abs(L.y) - 0.036), e + 0.006) - 9 * (L.x > 0.09)); return toi, dat(L.boc(e, 2600), R, KHUYU)
def tay_duoi():
    R = huong(KHUYU, CO_TAY); l = np.linalg.norm(CO_TAY - KHUYU); L = Luoi((-0.21, -l - 0.27, -0.21), (0.21, 0.02, 0.21), 0.0074); x, y, z = L.x, L.y, L.z; r = np.hypot(x, z); t = -y / l; ong = np.maximum(np.maximum(r - (0.100 + 0.020 * np.sin(np.pi * np.clip(t, 0, 1))), -y - l), y + 0.030)
    lo = np.clip((l + 0.015 + y) / 0.185, 0, 1); Rl = 0.098 + 0.082 * lo ** 1.4; loe = np.maximum(np.abs(r - Rl) - 0.0095, np.maximum(-y - l - 0.02, y + l - 0.170)); e = np.minimum(ong, loe); e = np.minimum(e, np.maximum(np.abs(r - 0.100) - 0.013, np.abs(y + l) - 0.018)); n = -1.0  # lòng bàn tay quay vào trong (phía -x với tay bên phải)
    q = np.abs(np.stack([x - 0.004, y + l + 0.075, z], 1)) - np.array([0.030, 0.052, 0.068], f32); ban = np.linalg.norm(np.maximum(q, 0), axis=1) + np.minimum(q.max(1), 0) - 0.022; e = smin(e, ban, 0.012); e = np.minimum(e, np.maximum(np.linalg.norm((L.P - np.array([0.030, -l - 0.070, 0], f32)) / np.array([0.045, 0.072, 0.088], f32), axis=1) * 0.05 - 0.05, -9))
    for i, zz in enumerate((0.066, 0.023, -0.020, -0.062)): d = [0.006, 0, 0.004, 0.012][i]; a = (0.012, -l - 0.128 + d, zz); b = (0.010, -l - 0.182 + d, zz); c = (n * 0.052, -l - 0.205 + d, zz * 0.96); g = (n * 0.080, -l - 0.158 + d, zz * 0.94); f = np.minimum(np.minimum(capsule(L.P, a, b, 0.0265, 0.0245), capsule(L.P, b, c, 0.0245, 0.0225)), capsule(L.P, c, g, 0.0225, 0.0195)); e = smin(e, f, 0.004); e = np.minimum(e, np.linalg.norm(L.P - np.array([0.022, -l - 0.126 + d, zz], f32), axis=1) - 0.0275)
    e = smin(e, np.minimum(capsule(L.P, (0.0, -l - 0.045, 0.072), (n * 0.030, -l - 0.098, 0.108), 0.030, 0.0265), capsule(L.P, (n * 0.030, -l - 0.098, 0.108), (n * 0.074, -l - 0.142, 0.088), 0.0265, 0.021)), 0.006); e += bua(L.P, 0.0018, 5); thep = dat(L.boc(e, 6800), R, KHUYU)
    L = Luoi((-0.22, -0.03, -0.22), (0.22, 0.03, 0.22), 0.0074); r = np.hypot(L.x, L.z); e = np.hypot(r - 0.1795, L.y) - 0.0135; return thep, dat(L.boc(e, 1500), R, KHUYU + R @ np.array([0, -l + 0.170, 0]))

# ---------- chân ----------
def chan():
    X = 0.232; L = Luoi((-0.24, 0.0, -0.26), (0.26, 0.90, 0.44), 0.0094); x, y, z = L.x, L.y, L.z; r = np.hypot(x, z + 0.005); dui = np.maximum(np.maximum(r - (0.172 + 0.030 * np.clip((y - 0.6) / 0.25, 0, 1)), y - 0.88), 0.592 - y); e = smin(dui, np.hypot(r - 0.174, y - 0.600) - 0.0145, 0.006)
    goi = np.linalg.norm((L.P - np.array([0, 0.532, 0.022], f32)) / np.array([0.172, 0.108, 0.180], f32), axis=1) * 0.14 - 0.14; goi = np.maximum(goi, np.minimum(0.0045 - np.abs(np.abs(y - 0.532) - 0.030), goi + 0.007)); goi = np.minimum(goi, np.maximum(np.hypot(y - 0.532, z) - 0.090 + 0.005 * np.cos(np.arctan2(y - 0.532, z) * 8), np.abs(x - 0.172) - 0.0125)); e = np.minimum(e, goi)
    ong = xoay([(0.150, 0.0), (0.150, 0.150), (0.20, 0.158), (0.29, 0.186), (0.38, 0.184), (0.455, 0.152), (0.475, 0.0)])(r, y) - 0.012 * np.exp(-np.abs(x) / 0.030) * (z > 0); e = np.minimum(e, ong); e = np.minimum(e, np.hypot(r - 0.156, y - 0.168) - 0.0145)
    zt = np.clip((z + 0.02) / 0.40, 0, 1); cao = 0.205 - 0.120 * zt ** 1.3; rong = 0.150 * np.sqrt(np.clip(1 - np.clip((z - 0.10) / 0.300, 0, 1) ** 2.6, 0, 1)) * np.where(z < -0.02, np.sqrt(np.clip(1 - ((-0.02 - z) / 0.185) ** 2, 0, 1)), 1) + 0.002; q = np.abs(x) / rong; giay = np.maximum((np.sqrt(q ** 2 * 0.98 + (np.maximum(y - 0.02, 0) / (cao)) ** 2) - 1) * np.minimum(rong, cao) * 0.82, -y + 0.012)
    for zz in (0.085, 0.170, 0.250): u = z + 0.30 * y - zz - 0.05; giay = np.maximum(giay, np.minimum(0.0050 - np.abs(u), giay + 0.009)); giay -= 0.0045 * sst(-0.03, 0.0, -np.abs(u + 0.018))
    e = np.minimum(e, giay); e += bua(L.P, 0.0028, 6); m = L.boc(np.maximum(e, 0.012 - y), 7000); D = [L.cham((s * 1.0, 0.532, 0.0), (-s, 0, 0)) + (1.6,) for s in (1,)] + [L.cham((np.sin(g), 0.63, np.cos(g)), (-np.sin(g), 0, -np.cos(g))) + (0.95,) for g in (-0.6, 0.6)]
    m = dat(gop(m, dinh_tan(D)), quayY(0.14), (X, 0, 0)); L = Luoi((-0.24, -0.02, -0.26), (0.24, 0.62, 0.42), 0.012); x, y, z = L.x, L.y, L.z; zt = np.clip((z - 0.10) / 0.31, 0, 1); rong = 0.158 * np.sqrt(np.clip(1 - zt ** 2.6, 0, 1)) * np.where(z < -0.02, np.sqrt(np.clip(1 - ((-0.02 - z) / 0.195) ** 2, 0, 1)), 1) + 0.002; de = smax(np.abs(x) - rong, np.abs(y - 0.013) - 0.014, 0.004); de = np.minimum(de, np.maximum(np.hypot(x, z) - 0.135, np.abs(y - 0.53) - 0.09)); return m, dat(L.boc(de, 1000), quayY(0.14), (X, 0, 0))
def loi_toi():  # ruột tối nhìn thấy qua khe: bụng dưới váy giáp, ống cổ
    L = Luoi((-0.46, 0.66, -0.42), (0.46, 2.10, 0.42), 0.020); r = np.hypot(L.x, L.z / 0.9); y = L.y; e = np.minimum(np.maximum(r - 0.415, np.abs(y - 0.80) - 0.11), np.maximum(r - 0.275, np.abs(y - 1.92) - 0.16)); return L.boc(e, 700)
def ha():  # một con hà
    L = Luoi((-0.05, -0.012, -0.05), (0.05, 0.075, 0.05), 0.0038); r = np.hypot(L.x, L.z); g = np.arctan2(L.x, L.z); R = 0.044 - 0.42 * np.clip(L.y, 0, 0.06) + 0.0032 * np.cos(g * 8 + 1); e = smax((r - R) * 0.9, L.y - 0.058, 0.006); e = np.maximum(e, -np.maximum((r - 0.013) * 0.9, 0.018 - L.y)); return L.boc(np.maximum(e, -L.y - 0.008), 700)

def goi(v): return v()
def may_p(): return may(1)
if __name__ == '__main__':
    ra = sys.argv[1]; os.makedirs(ra, exist_ok=True); t0 = time.time(); ds = [dau, than, vay, chan, tay_duoi, mien, khien, vai, ria, co, vong_co, tay_tren, mat_kinh, tai, may_p, that_lung, khoa_lung, huan_chuong, loi_toi, ha]
    with get_context('fork').Pool(4, maxtasksperchild=5) as p: kq = dict(zip([f.__name__ for f in ds], p.map(goi, ds, chunksize=1)))
    print('nặn', round(time.time() - t0, 1), 's'); mk = kq['mat_kinh']; hc = dat(kq['huan_chuong'][0], quayY(-0.55), (-0.292, 1.385, 0.392)); sao = dat(kq['huan_chuong'][1], quayY(-0.55), (-0.292, 1.385, 0.392)); th, td = kq['tay_duoi']; tt, tk = kq['tay_tren']; ch, de = kq['chan']
    M = {'dau_thep': kq['dau'], 'dau_dong': gop(kq['ria'], *mk, *kq['tai']), 'mayP_thep': kq['may_p'], 'mayT_thep': lat(kq['may_p']), 'mien_dong': dat(kq['mien'], t=(0, 5.0, 0)), 'than_thep': gop(kq['than'], kq['co']), 'than_dong': gop(kq['vong_co'], kq['khien'][0], hc, kq['khoa_lung']), 'than_men': kq['khien'][1], 'than_sao': sao, 'than_toi': gop(kq['that_lung'], kq['loi_toi']), 'chan_thep': gop(kq['vay'], ch, lat(ch)), 'chan_toi': gop(de, lat(de)),
         'vaiP_thep': kq['vai'], 'vaiT_thep': lat(kq['vai']), 'trenP_toi': tt, 'trenT_toi': lat(tt), 'trenP_thep': tk, 'trenT_thep': lat(tk), 'duoiP_thep': th, 'duoiT_thep': lat(th), 'duoiP_dong': td, 'duoiT_dong': lat(td), 'ha_ha': dat(kq['ha'], t=(0, -5.0, 0))}
    for k, m in M.items():
        if not (np.isfinite(m[0]).all() and np.isfinite(m[2]).all()): sys.exit('số hỏng ở ' + k)
    TV, TT, b = [], [], 0
    for V, T, n, l in M.values(): TV.append(V); TT.append(T + b); b += len(V)
    TV, TT = np.concatenate(TV) * 3.0, np.concatenate(TT); viec = [(k, (TV, TT, m[0][i:i + 4000] * 3.0, m[2][i:i + 4000])) for k, m in M.items() for i in range(0, len(m[0]), 4000)]
    with get_context('fork').Pool(4) as p: kqa = p.map(nc.ao, [v[1] for v in viec], chunksize=1)
    tong = 0
    for k, (V, T, n, l) in M.items(): A = np.concatenate([a for v, a in zip(viec, kqa) if v[0] == k]); T = huong_dung(V, T, n); np.savez(os.path.join(ra, 'f_' + k + '.npz'), V=V.astype(f32), T=T, N=n.astype(f32), L=l * 0.30 / (np.percentile(np.abs(l), 97) + 1e-9), S=np.full(len(V), 0.8), C=np.zeros(len(V)), A=A); tong += len(T); print(k, len(V), len(T), 'ao', np.percentile(A, [5, 50, 95]).round(2))
    print('tổng tam giác', tong, round(time.time() - t0, 1), 's')
