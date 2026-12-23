# Ghi công và giấy phép

Mọi hình khối, vân đá, vân đồng, lá, tinh thể và tiếng động trong cảnh đều do code trong thư mục này dựng ra. Cây đa dựng bằng Blender, không dùng mẫu hay ảnh có sẵn của ai; [hình làm ra bằng Blender thuộc về người làm](https://www.blender.org/about/license/#artwork), dùng trong game được. Kịch bản gọi tới Blender nếu công khai thì phải theo giấy phép hợp với GPL, nên không để trong repo này mà cất ở thư mục dự án (`mau-3d-trang/cong-cu/blender/`). Những thứ lấy từ bên ngoài chỉ có bảng dưới đây. Kiểm ngày 22/12/2026.

| Dùng cho | Lấy từ | Giấy phép | Phải làm gì khi phát hành |
|---|---|---|---|
| Vẽ 3D trong trình duyệt | three.js r187 | MIT, © 2010-2026 three.js authors | Kèm giấy phép (`lib/THREE-LICENSE.txt`) |
| Mặt đất của Trái Đất, bản đồ biển | Gói npm three-globe 2.45.7 (`earth-blue-marble.jpg`, `earth-water.png`) | Gói: MIT, © 2019 Vasco Asturiano | Kèm giấy phép MIT bên dưới, ghi công NASA |
| Mây của Trái Đất | Gói three-globe (`clouds.png`), gốc là Natural Earth III của Tom Patterson | Phạm vi công cộng | Ghi "Tom Patterson, www.shadedrelief.com" |
| Đèn thành phố ban đêm | Tự vẽ từ tọa độ và dân số của khoảng 112 nghìn thành phố trong GeoNames, qua gói npm all-the-cities 3.1.0 | Dữ liệu: CC BY 4.0. Gói: MIT, © 2018 Nabil Ashraf | Ghi "GeoNames, www.geonames.org, CC BY 4.0, đã đổi thành bản đồ ánh sáng" |
| 5.044 ngôi sao | Gói npm d3-celestial 0.7.35, gốc là danh mục XHIP (Anderson và Francis, 2012, VizieR V/137D) | BSD 3 điều, © 2015 Olaf Frohn | Kèm giấy phép BSD bên dưới |
| Phông chữ | Cormorant Garamond, Be Vietnam Pro, dùng chung `phong-chu.css` của game | SIL Open Font License 1.1 | Khi nhúng file phông vào game thì kèm giấy phép OFL |

## Điều đã chắc và điều chưa chắc

- **Mây:** so số với bản đồ "Fair weather" của Natural Earth III thì khớp (tương quan 0,81, trong khi ảnh đối chứng chỉ 0,20). [Điều khoản của trang gốc](http://www.shadedrelief.com/natural3/pages/use.html) ghi rõ là phạm vi công cộng.
- **Mặt đất:** gói three-globe không ghi ảnh gốc của ai. Tên file và hình trùng bộ [Blue Marble: Next Generation](https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/) của NASA (bản có độ sâu đáy biển), nên mình ghi công NASA. Đây là suy luận từ việc so hình bằng mắt.
- **NASA:** [trang hướng dẫn dùng ảnh](https://www.nasa.gov/nasa-brand-center/images-and-media/) nói ảnh của họ nhìn chung không có bản quyền ở Mỹ, đề nghị ghi nguồn NASA, và không được làm người xem hiểu là NASA bảo trợ.
- **Ảnh ban đêm có sẵn trong gói three-globe thì không dùng**, vì không rõ nguồn và màu khác hẳn bản đồ ban đêm của NASA.

## Câu ghi công dùng được ngay trong game

> Trái Đất: NASA Blue Marble; mây: Tom Patterson, www.shadedrelief.com; đèn thành phố: vẽ từ dữ liệu GeoNames (CC BY 4.0). Sao: XHIP qua d3-celestial, © 2015 Olaf Frohn. Dựng bằng three.js.

## Giấy phép MIT (three-globe, © 2019 Vasco Asturiano; all-the-cities, © 2018 Nabil Ashraf)

```
Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## Giấy phép BSD 3 điều (d3-celestial)

```
Copyright (c) 2015, Olaf Frohn
All rights reserved.

Redistribution and use in source and binary forms, with or without modification, are permitted provided that the following conditions are met:

1. Redistributions of source code must retain the above copyright notice, this list of conditions and the following disclaimer.

2. Redistributions in binary form must reproduce the above copyright notice, this list of conditions and the following disclaimer in the documentation and/or other materials provided with the distribution.

3. Neither the name of the copyright holder nor the names of its contributors may be used to endorse or promote products derived from this software without specific prior written permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
```
