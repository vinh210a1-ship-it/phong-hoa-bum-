# Vẽ bản đồ đèn thành phố ban đêm từ dân số và tọa độ thành phố của GeoNames (CC BY 4.0), không dùng ảnh chụp.
# Dùng: python3 -I lam-den-dem.py <tp.json: [[kinh, vĩ, dân số], ...]> <ra.png>
import json, sys
import numpy as np
from PIL import Image
tp = np.array(json.load(open(sys.argv[1])), float)
W, H = 2048, 1024
def nhoe(a, s):
    # làm nhòe Gauss tách hai chiều; chiều ngang nối vòng vì bản đồ khép kín quanh Trái Đất
    n = max(1, int(np.ceil(s * 3.2))); k = np.exp(-0.5 * (np.arange(-n, n + 1) / s) ** 2); k /= k.sum()
    b = sum(np.roll(a, i - n, 1) * k[i] for i in range(2 * n + 1))
    p = np.pad(b, ((n, n), (0, 0)))
    return sum(p[i:i + H] * k[i] for i in range(2 * n + 1))
tong = np.zeros((H, W))
# (dân số từ, đến, độ sáng ở tâm, độ nhòe tính bằng điểm ảnh)
for tu, den, sang, s in ((1e3, 5e3, .07, .55), (5e3, 2e4, .17, .55), (2e4, 1e5, .42, .6), (1e5, 5e5, .95, .72), (5e5, 2e6, 1.7, 1.05), (2e6, 1e9, 2.6, 1.7)):
    t = tp[(tp[:, 2] >= tu) & (tp[:, 2] < den)]; a = np.zeros((H, W))
    x = (t[:, 0] + 180) / 360 * W - .5; y = (90 - t[:, 1]) / 180 * H - .5
    x0, y0 = np.floor(x).astype(int), np.floor(y).astype(int); fx, fy = x - x0, y - y0
    for dx, dy, w in ((0, 0, (1 - fx) * (1 - fy)), (1, 0, fx * (1 - fy)), (0, 1, (1 - fx) * fy), (1, 1, fx * fy)):
        np.add.at(a, (np.clip(y0 + dy, 0, H - 1), (x0 + dx) % W), w)
    tong += nhoe(a, s) * sang * 2 * np.pi * s * s * 1.25
anh = 1 - np.exp(-tong)
Image.fromarray((anh * 255 + .5).astype(np.uint8)).save(sys.argv[2]); print('sáng trung bình %.4f, điểm sáng nhất %.2f, phần > 0,3: %.4f' % (anh.mean(), anh.max(), (anh > .3).mean()))
