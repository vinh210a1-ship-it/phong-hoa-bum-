# CLAUDE.md: bản đồ ngắn của "Phòng Hóa Bùm!" (bản 2D)

Đây là bản game chính (vinh chốt 30/11/2026: 2D làm lõi, bản Three.js ở `../game/` tạm dừng). Luôn trả lời vinh bằng tiếng Việt, giải thích thuật ngữ lập trình bằng lời thường.

## Chạy
Bấm đúp `index.html` (chạy bằng file://, không cần cài gì). Không có bước build, không có thư viện ngoài (chỉ phông Google).

## File nào làm gì (nạp theo đúng thứ tự trong index.html)
| File | Việc |
|---|---|
| `js/du-lieu.js` | Đợt 1: nguồn `NGUON`, tab `NHOM`, chất `CHAT`, sự cố `SU_CO`, dụng cụ `DUNG_CU`, `HIEU_QUA`, `LY_DO`, phản ứng `PHAN_UNG`, câu mắng `MANG`, `KHONG_GI` |
| `js/du-lieu-2.js` | Đợt 2: đẩy thêm vào cùng các mảng trên (45 phản ứng) |
| `js/du-lieu-3.js` | Đổi tên chủ lab thành Mr. Vinh Messi; `NGUYEN_LIEU`, `THUOC`, `CONG_THUC` (xưởng), `TRO_CHUYEN`, `TRA_LOI_KHAC`, `DO_VAT_PHONG` |
| `js/am-thanh.js` | `AmThanh`: tiếng tổng hợp bằng Web Audio (nổ, xèo, cửa, radio...) |
| `js/canh.js` | `Canh`: canvas phòng lab, hạt, kịch bản hiệu ứng `FX`, `heSo` (độ to theo gram), đồ trên tường bấm được (`vatTai`, `choiVat`) |
| `js/du-lieu-4.js` | Đợt 4: `DO_HIEM` (8 bậc), 34 nguyên liệu thô mới (`mo` = điều kiện mở), `BAN_THANH_PHAM` (20 bán thành phẩm `b-*`, 10 tinh chất `t-*`), 20 thuốc mới (`bh` có thể là mảng = biến hình kết hợp), `NHIEM_VU` (33, 14 ẩn), lời Liko `LIKO_CHUYEN`, `LIKO_KHAC`, `LIKO_THUOC`, `LIKO_CHUNG` |
| `js/giao-su.js` | `GiaoSu.tao(khung)`: hình SVG giáo sư, 15 `BIEU_CAM`, 14 `BIEN_HINH` |
| `js/liko.js` | `Liko.tao(khung)`: hình SVG Liko Ronaldo (cậu bé bụ bẫm da trắng, áo số 7), 14 biểu cảm, dùng chung các kiểu biến hình |
| `js/tro-choi.js` | Luật phòng lab: ghép chất, gram trong cốc, sự cố, thẻ, sổ; xuất `window.__phb` |
| `js/phong.js` | `Phong`: điều hướng 3 phòng, kéo thả, hộp chọn gram, Xưởng bào chế (chỉ hiện nguyên liệu đã mở, chia nhóm), phòng thầy, túi đồ (nút Đưa thầy / Đưa Liko), sổ biểu cảm |
| `js/che-tao.js` | `window.CheTao` (đợt 4, nạp cuối): mở khóa nguyên liệu (`coNL`, `moNL`, `kiemMo`), sự kiện `su(k, v)` từ các phòng, nhiệm vụ (`tienDo`, `kiemNV`), Sổ nhiệm vụ, Cây chế tạo, Chợ (đổi Điểm lab), Liko (`duaLiko`, `hoiLiko`, `noiLiko`), ván cờ nhanh. Lưu `phb:mo`, `phb:dem`, `phb:nv` |
| `js/du-lieu-5.js` | Đợt 5 gói 1: 11 nguồn mới (OpenStax Chemistry 2e, RSC), `VUNG` (12 vùng kiến thức: `ds` phản ứng, bản chất, cơ chế, gặp ở đâu, câu thầy, 2 câu hỏi `hoi` 3 đáp án, đáp án đúng đứng đầu mảng, game tự xáo), `NOI_VUNG` (3 câu thầy mỗi vùng), `TRUYEN` (lời kể, mốc 3/6/9/12), 5 nhiệm vụ mới |
| `js/ao.js` | Đợt 5: `Ao.IC` bộ biểu tượng nét (viết `<i class="ic" data-ic="tên">`, là mặt nạ CSS), hoa văn góc khung, hiệu ứng chuyển phòng; đặt `html[data-canh]` |
| `js/ban-do.js` | Đợt 5 gói 1 (nạp cuối): `window.BanDo`: vòng 12 ô quanh đồng hồ phòng thầy, hộp Bản đồ + trang bách khoa, câu hỏi "tại sao?" của Liko, ghép mảnh; `kiem()` gọi sau mỗi phản ứng; lưu `phb:ban-do` |
| `js/du-lieu-6.js` | Đợt 5 gói 4 (nạp NGAY SAU du-lieu-5, trước phong.js và che-tao.js vì hai file đó dựng bảng tra lúc nạp): 7 nguồn (Britannica, Wikipedia, RERF, Lưu trữ QG Mỹ, IOP, OpenStax 21.3/21.6), 3 nguyên liệu thô `mo:{tram:true}`, `CHE_BOM` (4 món tự chế của chuỗi bom), `THUOC.bomSaHoang` (`bom:true`, bậc 8), 4 nhiệm vụ `tr-*`, lời thoại `TRAM`, thẻ `TRAM_DOI`, `TRAM_PX` |
| `js/tram.js` | Đợt 5 gói 4 (nạp cuối): `window.Tram` = {mo, dong, daMo, laAdmin}. Khóa admin (bấm 5 lần logo, mã kiểm bằng băm cyrb53, chỉ lưu bản băm ở `phb:admin`), Trạm thử nghiệm (DOM + canvas), màn nổ (nấm mây = cụm mây vẽ sẵn, lõi + mặt ngoài cuộn như xuyến; `nam(t)`, `veMay`, sự kiện `SU_KIEN` theo giây), ngăn "Ngoài đời" và "Góc phóng xạ". Lưu `phb:tram` |
| `js/hop-may.js` | Đợt 6 lát 1 (nạp cuối): `window.HopMay` = {mo, dong, dangMo}. Rương gỗ cũ 2D trên bàn Phòng thầy (`#hmRuong`, vân phù văn sáng khi rê chuột); bấm thì nắp bật rồi mở `hop-may/hop_may.html` trong khung riêng phủ màn hình (`#hmMan`, thanh trên có nút `#hmDong` "Đóng hộp", Esc cũng đóng). Đóng thì khung về `about:blank` để Hộp Máy ngừng vẽ 3D. Lần đầu mở có thoại thầy + Liko, lưu `phb:hop-may` |
| `hop-may/` | Hộp Máy dựng sẵn từ skill hop-may (`build.py`, 10 máy gốc, three.js r159 gói trong file, ~1,2 MB) + 3 file LICENSE (three.js MIT, 2 phông OFL). Không sửa tay: thêm máy thì dựng lại bằng skill rồi chép đè |
| `ao.css` | Đợt 5: lớp áo "nhà giả kim" (nạp sau khối style gốc); mục 18 = bản đồ, câu hỏi, thẻ gọn; mục 19 = Trạm thử nghiệm; mục 20 = rương Hộp Máy (tiền tố `hm-`) |

Thêm phản ứng = thêm một mục `PHAN_UNG` (kèm `fx.k` có trong `Canh.FX`). Thêm thuốc = thêm `THUOC` + `CONG_THUC` (kèm `hiem` 1–8). Thêm nguyên liệu mở dần = thêm `mo`. Sau khi sửa dữ liệu chạy `node kiem/kiem-che-tao.mjs`, `node kiem/kiem-phan-ung.mjs`, `node kiem/kiem-ban-do.mjs` (12 vùng, câu hỏi, nguồn, biểu tượng; báo lỗi nếu đáp án đúng là câu dài nhất ở quá nửa số câu) và, khi có máy chủ tĩnh, `node kiem/kiem-trinh-duyet.mjs <url>` (bấm đủ 94 phản ứng) (kiểm món tồn tại, không trùng bộ công thức, mọi món đều làm ra được, số bước sâu nhất).

## Luật bắt buộc
- Không bịa số liệu, nguồn. Phản ứng có nhãn A / A-abs / B / G và nguồn trong `NGUON`. Không ghi lượng chất của phản ứng nguy hiểm.
- Thuốc hư cấu ghi `nhan: 'khongThat'` (hiện "KHÔNG CÓ THẬT"); chỉ đồ thật mới ghi `'that'`. Không có công thức hóa chất nguy hiểm trong xưởng.
- Câu mắng hài, không tục, không nhắm vào nhóm người nào. Giáo sư vẽ tôn trọng, không biếm họa chủng tộc.
- Giữ câu nhắc an toàn "Chỉ có trong game". Không gacha, không đếm ngược, không bán gì trong bản này.

## Bẫy đã gặp
- `const Phong` (phong.js): gọi hàm có dùng `Phong` trong lúc IIFE của nó đang chạy là lỗi TDZ. Vì vậy `__phb.veKe()` nằm sau khối `Phong`.
- Icon nguyên liệu dùng lớp `h-<hinh>`, không dùng `lo` (trùng lớp thẻ `.lo`).
- `Liko`, `GiaoSu`, `AmThanh` là `const` toàn cục, KHÔNG nằm trên `window`: kiểm bằng `typeof Liko !== 'undefined'`, đừng dùng `window.Liko`.
- `CheTao` khai bằng `window.CheTao = (() => {...})()` rồi mới gọi `window.CheTao.batDau()`: gọi `Phong.veNguyenLieu()` trong lúc IIFE đang chạy sẽ không thấy `CheTao`.
- Nhật ký: ghi mục mới lên đầu `../GIAO-TIEP.md`.
- Đợt 5: màu phòng đặt ở `html[data-canh]`, KHÔNG dùng `data-phong` (phong.js gắn sự kiện bấm cho mọi `[data-phong]`).
- Đợt 5: hoạt ảnh thở đặt trên `svg.gs .gs-nguoi` bên trong hình, không đặt trên khung bấm (công cụ kiểm thử báo phần tử "không ổn định").
- Đợt 5: index.html có luật toàn cục `.hoi { opacity: 0 }` (giọt mồ hôi của thầy). Lớp trạng thái của bản đồ vì vậy mang tiền tố `tt-` (`tt-chua`, `tt-mo`, `tt-hoi`, `tt-xong`); đặt tên lớp ngắn mới thì grep index.html trước.
- Đợt 5: hộp Bản đồ dùng chung `#manThe`/`#hopThe` nhưng nút đóng riêng `#nDongBD`; tro-choi.js chỉ đóng hộp khi có `#nDong`.
- Gói 4: mã admin KHÔNG nằm trong mã nguồn (chỉ có bản băm). Đây là khóa nhẹ (game chạy hết trên trình duyệt). Muốn đổi mã: chép hàm `bam` (nằm trong tram.js, không xuất ra ngoài) chạy riêng với mã mới, rồi thay hằng `MA`.
- Gói 4: lớp mới của Trạm dùng tiền tố `tram-`, `tb-`, `nd-`, `px-`, `gg-`, `br-`, `ad-` (tránh trùng `.hoi` và các lớp cũ); nút trong Trạm không mang `data-phong`.
- Gói 4: canvas Trạm vẽ mây trên lớp phụ độ phân giải thấp rồi tô màu bằng `source-atop`; khoét kính bằng `destination-out` phải đặt `fillStyle = '#000'` trước (màu trong suốt chỉ xóa được một phần).
- Gói 4: thử nhanh màn nổ bằng đồng hồ giả của Playwright (`page.clock.install()` rồi `runFor`), khỏi chờ thật 30 giây.
- Đợt 6: id trong SVG vẽ bằng JS phải khác id phần tử thật (từng đặt gradient `hmDong` trùng nút `#hmDong`, bấm không ăn); gradient của rương mang tiền tố `hmG`.
- Đợt 6: Hộp Máy có thanh nút riêng ở trên và dưới, nên nút "Đóng hộp" nằm trên một thanh gỗ cao 56 px phía trên khung, không đè lên Hộp Máy.
