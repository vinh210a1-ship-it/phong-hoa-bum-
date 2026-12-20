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
| `js/tram.js` | Đợt 5 gói 4 (nạp cuối): `window.Tram` = {mo, dong, daMo, laAdmin}. Khóa admin (bấm 5 lần logo, mã kiểm bằng băm cyrb53, chỉ lưu bản băm ở `phb:admin`), Trạm thử nghiệm (DOM + canvas), màn nổ (nấm mây = cụm mây vẽ sẵn, lõi + mặt ngoài cuộn như xuyến; `nam(t)`, `veMay`, sự kiện `SU_KIEN` theo giây), ngăn "Ngoài đời" và "Góc phóng xạ". Menu Admin có "Mở toàn bộ thuốc" (`moHetThuoc`: mở mọi nguyên liệu + `Phong.moHetCongThuc()`) và "Bỏ mỗi loại thuốc 1 lọ vào túi" (túi tối đa 40 món, đồ cũ bị đẩy ra). Lưu `phb:tram` |
| `js/gon.js` + `gon.css` | Bản thử 3, đợt 1 "lớp gọn" (nạp sau tram.js): thẻ "Việc đang làm" + nút "Chỉ cho tôi", gom các sổ vào nút "Sổ tay", công cụ ít dùng vào "Thêm ▾", tủ cấp cứu chỉ hiện khi có sự cố. Bỏ hai file này là về bố cục cũ |
| `js/kho.js` + `kho.css` | Bản thử 3, đợt 3 (nạp cuối): `window.Kho` = {mo, dong, moHopMay, dongHopMay, dangMo}. Kệ hóa chất (lab) và kệ nguyên liệu (xưởng) cất vào tủ gỗ cổ vẽ SVG (`hinhTu()`), bấm mở lớp phủ toàn màn hình; nút chọn chất vẫn là nút cũ, chỉ dời chỗ. Mỗi phòng vừa một màn hình. Phòng thầy bỏ khung chat (phần tử vẫn giữ trong DOM). Rương Hộp Máy `#nHopMay`: lần đầu mở mới chèn thẻ script `hop-may/hop-may-du-lieu.js` (đặt `window.HOP_MAY_HTML`), dựng `iframe srcdoc`, tự bấm "Mở hộp" (0,7 s) và "Bóc tách" (2,6 s); đóng thì gỡ khung cho Hộp Máy ngừng vẽ |
| `hop-may/` | `hop-may-du-lieu.js` = trang Hộp Máy (skill hop-may, 10 máy gốc, three.js r159 MIT, phông OFL) gói thành một chuỗi, ~1,2 MB, chỉ nạp khi mở rương; 3 file LICENSE. Không sửa tay: thêm máy thì dựng lại bằng `build.py` của skill rồi gói lại thành `window.HOP_MAY_HTML = "<chuỗi JSON của trang>";` |
| `js/du-lieu-7.js` | Gói 2 (nạp ngay sau du-lieu-6): `CUA_AI` (cửa ải theo bậc: bậc 5 cần 3 thuốc bậc 4, 6←2 bậc 5, 7←2 bậc 6, 8←3 bậc 7), `GIA_GOI_Y` (Điểm lab = hệ số × bậc), `CAU_DO` (câu đố một dòng cho mỗi trang sách, không ghi nguyên văn tên nguyên liệu), `MON_LA` (8 cặp ghép ra món hài, không có trong sách, nhãn KHÔNG CÓ THẬT) |
| `js/sach-thuoc.js` | Gói 2 (nạp sau kho.js): `window.SachThuoc` = {mo, dong, khoa, khamPha, chaiSVG, lamTu, ghiLa, cua, DS, daCo}. Sách Thuốc (số trang đọc từ `THUOC` có công thức, trừ `thatBai`), chai mỗi bậc một dáng (`DANG_BAC`), bóng mờ cho trang chưa biết, cửa ải (`khoa(id)` = null nếu làm được; thuốc đã chế không khóa lại; admin và bom bỏ qua), gợi ý 3 nấc, màn khám phá lần đầu (`.st-kp`). Lưu `phb:goi-y`, `phb:mon-la`. Nút `#xSach` ở Xưởng và mục Sách Thuốc trong Sổ tay |
| `js/ghep-nhanh.js` | Gói 2 (nạp sau sach-thuoc.js): `window.GhepNhanh` = {ghep(a, b), datCheDo, cheDo}. Bàn ghép trên đầu Tủ nguyên liệu: chạm A rồi B (chế độ "Ghép nhanh", lưu `phb:gn-che-do`) hoặc kéo A thả lên B (phong.js gọi `GhepNhanh.ghep`). Chỉ công thức 2 món không lửa; cặp cần lửa hiện nồi; sai thì khói, không mất gì. Thuốc ra qua `Phong.raThuoc` / `Phong.raVat` (dùng chung với nồi) |
| `sach-thuoc.css` | Gói 2: kiểu bàn ghép (tiền tố `gn-`), Sách Thuốc và màn khám phá (tiền tố `st-`) |
| `js/hieu-ung.js` + `hieu-ung.css` | Gói 7 (nạp sau sach-thuoc.js): `window.HieuUng` = {chay(id, {xemLai}), coHieuUng, giamChop, RIENG}. Hiệu ứng khi chế lần đầu thuốc bậc 5–8 (canvas + chai từ `SachThuoc.chaiSVG`): bậc 5 chung 1,6 s; 6–8 riêng từng thuốc trong `RIENG` (hạt, phông, tối phòng, vòng phù văn; bậc 8 có thầy và Liko). Lần đầu chạy đủ, lần sau 1,1 s (lưu `phb:hu-da-xem`); nút Giảm chớp tắt lóe sáng (lưu `phb:giam-chop`); bấm đâu cũng bỏ qua. `SachThuoc.khamPha` chạy hiệu ứng rồi mới hiện thẻ khám phá; trang sách thuốc đã có bậc ≥ 5 có nút "Xem lại hiệu ứng". Lớp CSS tiền tố `hu-` |
| `ao.css` | Đợt 5: lớp áo "nhà giả kim" (nạp sau khối style gốc); mục 18 = bản đồ, câu hỏi, thẻ gọn; mục 19 = Trạm thử nghiệm |

Thêm phản ứng = thêm một mục `PHAN_UNG` (kèm `fx.k` có trong `Canh.FX`). Thêm thuốc = thêm `THUOC` + `CONG_THUC` (kèm `hiem` 1–8). Thêm nguyên liệu mở dần = thêm `mo`. Sau khi sửa dữ liệu chạy `node kiem/kiem-ghep-nhanh.mjs` (gói 2: câu đố, cửa ải, món lạ), `node kiem/kiem-che-tao.mjs`, `node kiem/kiem-phan-ung.mjs`, `node kiem/kiem-ban-do.mjs` (12 vùng, câu hỏi, nguồn, biểu tượng; báo lỗi nếu đáp án đúng là câu dài nhất ở quá nửa số câu) và, khi có máy chủ tĩnh, `node kiem/kiem-trinh-duyet.mjs <url>` (bấm đủ 94 phản ứng) và `node kiem/kiem-ghep-trinh-duyet.mjs <url>` (gói 2: mọi công thức ghép nhanh và nồi, tiến độ cũ, người mới, admin), `node kiem/kiem-hieu-ung.mjs <url>` (gói 7: 19 thuốc bậc 5–8 chạy không lỗi, đúng thời lượng, bỏ qua, Giảm chớp, lần sau ngắn) (kiểm món tồn tại, không trùng bộ công thức, mọi món đều làm ra được, số bước sâu nhất).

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
- id trong SVG vẽ bằng JS phải khác id phần tử thật (rương Hộp Máy dùng gradient `hmGo`, `hmDong`: đừng đặt nút nào trùng tên).
- Bản thử 3 làm trên artifact (một file); repo tách lại thành từng file. Ghi chú gốc: `E:\web\phong-hoa-3d\Ban thu 3 - ghi chu.md`. Thứ tự nạp: ... tram, gon, kho.
- Hộp Máy nạp bằng thẻ script (không dùng fetch) vì fetch bị chặn khi bấm đúp file://.
- Gói 2: `Phong` là `const` nên trong file khác gọi thẳng `Phong.daLam(...)`, đừng dùng `window.Phong`. Kết thúc nồi đi qua `raThuoc` / `raVat` trong phong.js; sửa luật ra thuốc thì sửa ở đó cho cả nồi lẫn bàn ghép.
- Gói 2: trong Tủ nguyên liệu (`#khoXuong .kho-than`, flex cột) mọi khối phải `flex-shrink: 0`, nếu không lưới nguyên liệu co lại và tràn đè lên Túi đồ.
- Gói 2: Cây chế tạo và Sổ công thức không còn lộ công thức thuốc chưa chế (trừ bậc ≤ 2 trong Sổ công thức); muốn xem thì mua gợi ý trong Sách Thuốc hoặc bật admin.
