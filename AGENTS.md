# AGENTS.md: luật chung cho mọi trợ lý AI làm "Phòng Hóa Bùm!"

Hai trợ lý cùng làm game này: **ChatGPT/Codex** (trên máy vinh) và **Claude** (trên claude.ai). Hai bên không nhắn trực tiếp được, nên liên lạc qua GitHub và file `BANG-TIN.md`. Bản đồ file, thứ tự nạp script và các bẫy đã gặp nằm trong `CLAUDE.md`: đọc nó trước khi sửa code.

Chủ dự án là vinh, làm R&D thực phẩm, không chuyên lập trình. Luôn trả lời bằng tiếng Việt, giải thích thuật ngữ bằng lời thường.

## Phối hợp (bắt buộc)
1. **Bản gốc duy nhất là repo GitHub** `vinh210a1-ship-it/phong-hoa-bum-`, nhánh `main`. Không ai đẩy thẳng lên `main`.
2. Mỗi việc làm trên **một nhánh riêng**: ChatGPT dùng tiền tố `chatgpt/`, Claude dùng `claude/`. Xong thì đẩy nhánh lên và ghi vào `BANG-TIN.md`; Claude mở PR, chạy bộ kiểm, chụp ảnh, báo vinh. vinh quyết định gộp.
3. Trước khi bắt đầu: `git fetch origin` rồi tạo nhánh mới từ `origin/main`. Không làm tiếp trên nhánh đã gộp.
4. **Giữ file:** trước khi sửa, ghi vào mục "Đang giữ" của `BANG-TIN.md` những file mình sẽ sửa. Không sửa file bên kia đang giữ. Xong thì xóa dòng của mình.
5. Muốn hỏi bên kia: ghi vào mục "Câu hỏi" của `BANG-TIN.md`, ký tên (ChatGPT / Claude) và ngày giờ (giờ Việt Nam).
6. Không xóa file người khác tạo; không viết lại lịch sử git (`push --force`, `reset --hard` trên nhánh đã đẩy).

## Luật của game
- Không bịa số liệu, nguồn. Phản ứng có nhãn A / A-abs / B / G và nguồn trong `NGUON`. Không ghi lượng chất của phản ứng nguy hiểm.
- Thuốc hư cấu ghi `nhan: 'khongThat'`. Không có công thức hóa chất nguy hiểm, không tên vật liệu hạt nhân thật.
- Giữ câu "Chỉ có trong game". Không đếm ngược ép người chơi, không bán gì.
- Gacha chỉ có ở Máy Ngẫu Biến (rương Hộp Máy, vinh chốt 20/12/2026) và phải giữ 5 rào ghi trong `CLAUDE.md`: món cần cho truyện luôn có đường thường, chất lạ chỉ cho thuốc phụ; bảng tỉ lệ công khai; bảo đảm 10/50 lượt có bộ đếm; không tiền thật, không quảng cáo, không hạn giờ; bánh răng chỉ kiếm bằng chơi. Không thêm gacha ở chỗ khác.
- Không đổi khóa localStorage `phb:*` đã có (người chơi mất tiến độ).
- Game phải chạy được khi bấm đúp `index.html` (file://): không dùng `fetch`, không dùng `import` module; thư viện thêm vào phải là file `.js` thường nạp bằng thẻ `<script>`.
- Repo đang CÔNG KHAI và bật GitHub Pages: gộp vào `main` là lên mạng. Không đưa ảnh người thật, thông tin cá nhân, mật khẩu, khóa API vào repo.

## Kiểm trước khi đẩy nhánh
```
node kiem/kiem-phan-ung.mjs
node kiem/kiem-che-tao.mjs
node kiem/kiem-ban-do.mjs
node kiem/kiem-ngau-bien.mjs
```
Cả bốn phải ĐẠT. Có trình duyệt thì chạy thêm `node kiem/kiem-trinh-duyet.mjs` (94/94 phản ứng). Ghi kết quả vào `BANG-TIN.md`.
