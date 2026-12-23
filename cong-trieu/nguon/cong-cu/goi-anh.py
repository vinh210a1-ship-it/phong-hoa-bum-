# Từ ba ảnh chụp cùng góc: ảnh nền vắng người lưu nguyên, hai ảnh có Ferro chỉ cắt phần khác nền (người + bóng).
# Chạy: python goi-anh.py <thư mục ảnh png> <thư mục ra>; in ra vị trí ô cắt để chép vào js/cong-trieu.js của game
import sys, json, numpy as np
from PIL import Image
vao, ra = sys.argv[1:3]; o = {}
for k in ('ngang', 'doc'):
    n = Image.open(f'{vao}/{k}-trong.png').convert('RGB'); a = np.asarray(n, np.int16); khac = np.zeros(a.shape[:2], bool); fe = {}
    for t in ('ri', 'khoi'):
        fe[t] = Image.open(f'{vao}/{k}-{t}.png').convert('RGB'); d = np.abs(np.asarray(fe[t], np.int16) - a).max(2) > 10; c = np.add.reduceat(np.add.reduceat(d, np.arange(0, d.shape[0], 8), 0), np.arange(0, d.shape[1], 8), 1) > 12; khac |= np.kron(c, np.ones((8, 8), bool))[:d.shape[0], :d.shape[1]]
    y, x = np.where(khac); x0, x1, y0, y1 = max(0, x.min() - 6), min(a.shape[1], x.max() + 7), max(0, y.min() - 6), min(a.shape[0], y.max() + 7)
    n.save(f'{ra}/{k}.webp', quality=84, method=6)
    for t in ('ri', 'khoi'): fe[t].crop((x0, y0, x1, y1)).save(f'{ra}/{k}-{t}.webp', quality=90, method=6)
    o[k] = dict(w=a.shape[1], h=a.shape[0], x=int(x0), y=int(y0), rong=int(x1 - x0), cao=int(y1 - y0))
print(json.dumps(o))
