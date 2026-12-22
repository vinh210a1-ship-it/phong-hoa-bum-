# AGENTS.md: luật chung cho mọi trợ lý AI làm "Phòng Hóa Bùm!"

Hai trợ lý cùng làm game này: **ChatGPT/Codex** (trên máy vinh) và **Claude** (trên claude.ai). Hai bên không nhắn trực tiếp được, nên liên lạc qua GitHub và file `BANG-TIN.md`. Bản đồ file, thứ tự nạp script và các bẫy đã gặp nằm trong `CLAUDE.md`: đọc nó trước khi sửa code.

Chủ dự án là vinh, làm R&D thực phẩm, không chuyên lập trình. Luôn trả lời bằng tiếng Việt, giải thích thuật ngữ bằng lời thường.

## Phối hợp (bắt buộc, vinh chốt 21/12/2026)
1. **Một chỗ làm duy nhất:** thư mục `E:\chat gpt\Phong-Hoa-GPT\game` (là bản git của repo `vinh210a1-ship-it/phong-hoa-bum-`). Không chép game ra thư mục khác. vinh chơi ngay tại đây: bấm đúp `index.html`. Nếu git báo "dubious ownership": `git config --global --add safe.directory "E:/chat gpt/Phong-Hoa-GPT/game"`.
2. **Chia phần:** ChatGPT lo đồ họa (`hinh/`, `vinh-cao/`, `js/hai-trinh.js`, các file 3D, CSS giao diện). Claude lo luật chơi và dữ liệu (`phong.js`, `kho.js`, `che-tao.js`, `sach-thuoc.js`, `ghep-nhanh.js`, `ngau-bien*.js`, `hieu-ung.js`, `du-lieu-*.js`). File chung (`index.html`, `AGENTS.md`, `CLAUDE.md`): chỉ sửa vài dòng và ghi "Đang giữ" trước.
3. **Mỗi việc một nhánh** (`chatgpt/...` hoặc `claude/...`), không đẩy thẳng lên `main`, không `push --force`. **Không đổi nhánh trong `game/`** (vinh chơi ở đó, luôn để ở nhánh chung `claude/gop-chung`, sau này là `main`): mỗi bên làm trong thư mục riêng, ví dụ `git worktree add ../game-chatgpt -b chatgpt/<việc> claude/gop-chung`; xong thì gộp nhánh vào nhánh chung. Xong thì đẩy nhánh, ghi một dòng vào Nhật ký của `BANG-TIN.md`; bên kiểm chạy bộ kiểm rồi mới gộp.
4. **Giữ file:** ghi vào "Đang giữ" của `BANG-TIN.md` trước khi sửa, xong thì xóa dòng. Ghi `BANG-TIN.md` thì đọc lại file ngay trước khi lưu và chỉ chèn thêm dòng, không chép đè cả file. Hỏi bên kia: mục "Câu hỏi", ký tên và giờ Việt Nam.
5. **Đồ họa duyệt bằng ảnh:** đổi hình hay 3D thì gửi ảnh cho vinh duyệt trước rồi mới đưa vào game.

## Luật của game
- Không bịa số liệu, nguồn. Phản ứng có nhãn A / A-abs / B / G và nguồn trong `NGUON`. Không ghi lượng chất của phản ứng nguy hiểm.
- Thuốc hư cấu ghi `nhan: 'khongThat'`. Không có công thức hóa chất nguy hiểm, không tên vật liệu hạt nhân thật.
- Giữ câu "Chỉ có trong game". Không đếm ngược ép người chơi, không bán gì.
- Gacha chỉ có ở Tủ Ngẫu Biến (phòng thầy, vinh chốt 20/12, tách khỏi rương Hộp Máy 22/12/2026; rương chỉ là kho máy đã nhận) và phải giữ 5 rào ghi trong `CLAUDE.md`: món cần cho truyện luôn có đường thường, chất lạ chỉ cho thuốc phụ; bảng tỉ lệ công khai; bảo đảm 10/50 lượt có bộ đếm; không tiền thật, không quảng cáo, không hạn giờ; bánh răng chỉ kiếm bằng chơi. Không thêm gacha ở chỗ khác.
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
