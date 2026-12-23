# Đóng gói ảnh Trái Đất và danh mục sao thành file .js để cảnh chạy không cần tải ảnh riêng.
# Dùng: python3 -I lam-tai-nguyen.py <thư mục gói three-globe> <thư mục gói d3-celestial> <thư mục ra> <den.png do lam-den-dem.py vẽ>
import base64, io, json, math, struct, sys
from PIL import Image
Image.MAX_IMAGE_PIXELS = None
tg, dc, ra, den = sys.argv[1:5]
def goi(im, q, day=2):
    # day = 0: giữ đủ nét cả ba kênh màu (ảnh gộp cần vậy, vì mỗi kênh chứa một bản đồ riêng)
    b = io.BytesIO(); im.save(b, 'JPEG', quality=q, subsampling=day); return base64.b64encode(b.getvalue()).decode()
ngay = Image.open(tg + '/example/img/earth-blue-marble.jpg').convert('RGB').resize((2048, 1024), Image.LANCZOS)
dem = Image.open(den).convert('L')
may = Image.open(tg + '/example/clouds/clouds.png').convert('RGBA')
nen = Image.new('RGBA', may.size, (0, 0, 0, 255)); nen.alpha_composite(may)
may = nen.convert('L').resize((2048, 1024), Image.LANCZOS)
nuoc = Image.open(tg + '/example/img/earth-water.png').convert('L').resize((1024, 512), Image.LANCZOS)
# mây (đỏ), biển (lục), đèn đêm (lam) gộp trong một ảnh
gop = Image.merge('RGB', (may, nuoc.resize((2048, 1024)), dem))
with open(ra + '/trai-dat.js', 'w') as f:
    f.write('// Mặt đất, biển và mây của Trái Đất: gói npm three-globe 2.45.7. Đèn thành phố: vẽ từ dân số các thành phố của GeoNames (CC BY 4.0). Xem GHI-CONG.md.\n')
    f.write("export const ANH_NGAY = 'data:image/jpeg;base64," + goi(ngay, 86) + "';\n")
    f.write("// đỏ = mây, lục = biển, lam = đèn thành phố ban đêm\n")
    f.write("export const ANH_GOP = 'data:image/jpeg;base64," + goi(gop, 82, 0) + "';\n")
sao = json.load(open(dc + '/data/stars.6.json'))['features']
b = bytearray()
for s in sao:
    lon, lat = s['geometry']['coordinates']
    try: bv = float(s['properties']['bv'])
    except ValueError: bv = 0.6
    m = float(s['properties']['mag'])
    b += struct.pack('<hhbb', round(lon / 180 * 32767), round(lat / 90 * 32767), max(-127, min(127, round(m * 18))), max(-127, min(127, round(bv * 50))))
with open(ra + '/sao.js', 'w') as f:
    f.write('// %d ngôi sao thật tới cấp sao 6 (danh mục Hipparcos), lấy từ gói npm d3-celestial 0.7.35 (giấy phép BSD-3). Xem GHI-CONG.md.\n' % len(sao))
    f.write('// Mỗi sao 6 byte: xích kinh int16 (/32767*180), xích vĩ int16 (/32767*90), cấp sao int8 (/18), chỉ số màu B-V int8 (/50).\n')
    f.write("export const SAO = '" + base64.b64encode(bytes(b)).decode() + "';\n")
print(len(sao), 'sao')
