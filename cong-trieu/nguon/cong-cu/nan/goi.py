# Gói đá đã nặn thành một file js: bỏ tam giác nằm khuất hẳn trong mạch, ghi gọn số (vị trí 16 bit, hướng 8 bit), nén gzip, viết thành chữ (base64).
# Dùng thẻ script hay import đều được, không cần fetch nên chạy khi bấm đúp file.  Chạy: python goi.py <thư mục npz> <file js ra> [ferro]
import sys, os, json, gzip, base64, numpy as np
vao, ra = sys.argv[1:3]; FERRO = len(sys.argv) > 3 and sys.argv[3] == 'ferro'; C = dict(sanY=1.0, cx=5.0, r0=3.65, r1=6.4); YT = 1.0 + 6.6 + 0.14; NGUONG = 0.105
def hop(x0, x1, y0, y1, z0, z1):
    v = np.array([[x, y, z] for x in (x0, x1) for y in (y0, y1) for z in (z0, z1)], np.float32); m = np.array([[0,1,3],[0,3,2],[4,6,7],[4,7,5],[0,4,5],[0,5,1],[2,3,7],[2,7,6],[0,2,6],[0,6,4],[1,5,7],[1,7,3]]); a = v[m].reshape(-1, 3); fn = np.cross(a[1::3] - a[::3], a[2::3] - a[::3]); tam = v.mean(0)
    ng = ((a.reshape(-1, 3, 3).mean(1) - tam) * fn).sum(1) < 0; b = a.reshape(-1, 3, 3).copy(); b[ng] = b[ng][:, ::-1]; n = np.cross(b[:, 1] - b[:, 0], b[:, 2] - b[:, 0]); n /= np.linalg.norm(n, axis=1, keepdims=True); return b.reshape(-1, 3), np.repeat(n, 3, 0)
def ong(r0, r1, a0, a1, so, mat):  # lõi cong (vòm hoặc nền): mat(r, g, k) đổi (bán kính, góc, mặt 0/1) ra tọa độ
    V = []
    for i in range(so):
        g0, g1 = a0 + (a1 - a0) * i / so, a0 + (a1 - a0) * (i + 1) / so; p = lambda r, g, k: mat(r, g, k)
        for q in ([p(r0,g0,1),p(r1,g0,1),p(r1,g1,1),p(r0,g1,1)], [p(r0,g0,0),p(r0,g1,0),p(r1,g1,0),p(r1,g0,0)], [p(r1,g0,1),p(r1,g0,0),p(r1,g1,0),p(r1,g1,1)], [p(r0,g0,0),p(r0,g0,1),p(r0,g1,1),p(r0,g1,0)]): V += [q[0], q[1], q[2], q[0], q[2], q[3]]
    v = np.array(V, np.float32); n = np.cross(v[1::3] - v[::3], v[2::3] - v[::3]); n /= np.linalg.norm(n, axis=1, keepdims=True) + 1e-9; return v, np.repeat(n, 3, 0)
loi = {'cong': [hop(b * 5 - 1.17, b * 5 + 1.17, 0.4, 7.45, -1.08, 1.08) for b in (-1, 1)] + [ong(3.80, 6.22, -np.pi / 2, np.pi / 2, 26, lambda r, g, k: (np.sin(g) * r, YT + np.cos(g) * r, 1.05 if k else -1.05))],
       'nen': [ong(0.02, 7.35, 0, 2 * np.pi, 48, lambda r, g, k: (np.cos(g) * r, 0.90 if k else 0.3, -np.sin(g) * r)), ong(7.2, 9.3, 0, 2 * np.pi, 48, lambda r, g, k: (np.cos(g) * r, 0.18 if k else -0.2, -np.sin(g) * r)), ong(9.2, 12.4, 0, 2 * np.pi, 48, lambda r, g, k: (np.cos(g) * r, -0.78 if k else -1.0, -np.sin(g) * r))]}
def zz(x): return np.where(x < 0, -2 * x - 1, 2 * x).astype(np.uint32)
def varint(x):
    x = x.astype(np.uint64); out = []
    for k in range(5): out.append(((x >> (7 * k)) & 127).astype(np.uint8) | np.where(x >> (7 * (k + 1)) > 0, 128, 0).astype(np.uint8))
    co = np.stack([np.ones(len(x), bool)] + [x >> (7 * k) > 0 for k in range(1, 5)], 1); return np.stack(out, 1)[co].tobytes()
meta, khoi, o = {}, [], 0
DS = sorted(f[:-4] for f in os.listdir(vao) if f.startswith('f_') and f.endswith('.npz')) if FERRO else ('cong', 'nen', 'da', 'cot1', 'cot2', 'cot3', 'cot4', 'dao1', 'dao2')
for ten in DS:
    z = np.load(os.path.join(vao, ten + '.npz')); V, T, N, L, S, I, A = z['V'], z['T'], z['N'], z['L'], z['S'], z['C'], z['A']
    giu = ~(A[T] < (NGUONG if ten in ('cong', 'nen') else 0.045 if FERRO else 0.02)).all(1)
    if ten in ('cong', 'nen'): giu &= ~(N[T][:, :, 1] < -0.45).all(1) | (V[T][:, :, 1] > 1.6).any(1)  # mặt đáy nằm dưới nền, dưới nước: không bao giờ thấy
    if ten == 'cong': giu &= (V[T][:, :, 1] > 0.93).any(1)
    T = T[giu]
    for v, n in loi.get(ten, []): b = len(V); V = np.concatenate([V, v]); N = np.concatenate([N, n]); k = len(v); L = np.concatenate([L, np.zeros(k)]); S = np.concatenate([S, np.full(k, 0.5)]); I = np.concatenate([I, np.zeros(k)]); A = np.concatenate([A, np.zeros(k)]); T = np.concatenate([T, np.arange(b, b + k).reshape(-1, 3)])
    dau = np.full(len(V), -1); f = T.reshape(-1); u, i = np.unique(f, return_index=True); thu = u[np.argsort(i)]; dau[thu] = np.arange(len(thu)); T = dau[T]; V, N, L, S, I, A = (q[thu] for q in (V, N, L, S, I, A))
    b0, b1 = V.min(0), V.max(0); P = np.round((V - b0) / (b1 - b0) * 65535).astype(np.int64); n8 = np.round(np.clip(N, -1, 1) * 127).astype(np.int8); l8 = np.round(np.clip(L / 0.30, -1, 1) * 127).astype(np.int8)
    p8 = np.stack([np.round(np.sqrt(np.clip(A, 0, 1)) * 255), np.round(np.clip(S / 1.6, 0, 1) * 255), np.round((I * 0.5 + 0.5) * 255)], 1).astype(np.uint8)
    d = zz(np.diff(P, axis=0, prepend=np.zeros((1, 3), np.int64))); dong = [d[:, 0], d[:, 1], d[:, 2]]; tung = [b''.join(((q & 255).astype(np.uint8).tobytes(), (q >> 8).astype(np.uint16).tobytes())) for q in dong]
    kn = np.concatenate([np.diff(n8.astype(np.int16), axis=0, prepend=0), np.diff(l8.astype(np.int16), prepend=0)[:, None]], 1).astype(np.int8); kp = np.diff(p8.astype(np.int16), axis=0, prepend=0).astype(np.int8)
    ds = tung + [kn[:, k].tobytes() for k in range(4)] + [kp[:, k].tobytes() for k in range(3)]; t = T.reshape(-1); ti = varint(zz(np.diff(t, prepend=0))); ds.append(ti)
    b = b''.join(ds); meta[ten] = dict(o=o, dinh=len(V), tam=len(T), cm=len(ti), b0=[round(float(x), 5) for x in b0], b1=[round(float(x), 5) for x in b1]); khoi.append(b); o += len(b); print(ten, 'đỉnh', len(V), 'tam giác', len(T), 'byte', len(b))
raw = b''.join(khoi); gz = gzip.compress(raw, 9, mtime=0); s = base64.b64encode(gz).decode()
T_, F_ = ('FERRO', 'Bá tước Ferro đã nặn sẵn (cong-cu/nan/nan_ferro.py)') if FERRO else ('DA', 'Đá của Cổng Triều và Vịnh ở xa đã nặn sẵn (cong-cu/nan/nan_cong.py, nan_vinh.py)')
open(ra, 'w').write('// ' + F_ + '. Không sửa tay: sửa kịch bản nặn rồi gói lại bằng goi.py.\nglobalThis.CT_' + T_ + ' = { META: ' + json.dumps(meta, separators=(',', ':')) + ',\nB64: "' + s + '" };\n'); print('thô', len(raw), 'nén', len(gz), 'file', os.path.getsize(ra))
