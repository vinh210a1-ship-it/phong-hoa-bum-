# Đổi hai file dữ liệu nặng từ dạng module (export const) sang thẻ script thường, để bấm đúp index.html vẫn nạp được.
# Dùng: python3 -I tach-du-lieu.py <thư mục có cay-da.js và trai-dat.js dạng module> <thư mục mat-trang của game>
import re, sys
goc, ra = sys.argv[1:3]
for ten, bien, ten_moi in (('cay-da', 'MT_CAY_DA', 'cay-da-nan.js'), ('trai-dat', 'MT_TRAI_DAT', 'trai-dat.js')):
    chu = open(f'{goc}/{ten}.js', encoding='utf-8').read()
    khoa = re.findall(r'^export const (\w+)\s*=', chu, re.M)
    ghi_chu = '\n'.join(d for d in chu.split('\n', 3)[:3] if d.startswith('//'))
    than = '\n'.join(d for d in re.sub(r'^export const ', 'const ', chu, flags=re.M).split('\n') if not d.startswith('//')).strip()
    with open(f'{ra}/{ten_moi}', 'w', encoding='utf-8', newline='\n') as f:
        f.write(f'{ghi_chu}\n// Nạp bằng thẻ script (không phải module) để bấm đúp index.html vẫn chạy.\n(() => {{\n{than}\nglobalThis.{bien} = {{ {", ".join(khoa)} }};\n}})();\n')
    print(ten_moi, khoa)
