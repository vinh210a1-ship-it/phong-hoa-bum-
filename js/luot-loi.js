/* PHÒNG HÓA BÙM! — PHÁT LƯỢT LỜI (nạp trước tro-choi.js)
   window.LuotLoi = { dangKy, noi, xoa, dangNoi, thongBao, boThongBao, choBang }
   Trước đây lời thầy, lời Liko, thông báo nổi và bảng nhiệm vụ tự bật theo đồng hồ riêng nên chồng lên nhau.
   Từ giờ mọi khung chữ xin lượt ở đây:
     1. Phòng thầy: mỗi lúc MỘT người nói. Lời tự bật (o.cho: chào, khen nhiệm vụ, câu nối của Liko) xếp hàng chờ người kia nói xong.
        Lời đáp lại một cú bấm thì nói ngay, người kia im. Bấm vào khung lời: hiện hết câu, bấm nữa: qua câu sau.
     2. Trên đầu màn hình: mỗi lúc MỘT thông báo. Thông báo do người chơi vừa bấm thì hiện ngay; còn lại chờ bảng nhiệm vụ,
        cảnh truyện, thẻ đang mở và người đang nói xong mới hiện. */
window.LuotLoi = (() => {
  const $ = (id) => document.getElementById(id);
  const co = (q) => !!document.querySelector(q);
  const phong = () => (typeof Phong !== 'undefined' ? Phong.phong : 'lab');

  /* ---------- 1. lời của thầy và Liko ---------- */
  const NGUOI = {}; // ai → { el, tat(), hetChu() → true nếu vừa hiện nốt câu đang gõ }
  let ai = null, hen = 0, hang = [];
  function dangKy(ten, n) {
    NGUOI[ten] = n;
    n.el.addEventListener('click', (e) => { e.stopPropagation(); if (ai === ten && !n.hetChu()) het(); });
  }
  function im() { clearTimeout(hen); if (ai) NGUOI[ai].tat(); ai = null; }
  function het() { im(); hen = setTimeout(tiep, 300); }
  function bat(l) { im(); ai = l.ten; hen = setTimeout(het, l.chay()); if (window.HuongDan) window.HuongDan.nhip(); } // dấu chấm than né ngay
  const hep = () => innerWidth <= 850; // màn hẹp: bảng nhiệm vụ che đúng chỗ khung lời
  const vuong = () => (hep() && co('.bang-bao')) || document.body.classList.contains('tr-mo') || document.body.classList.contains('kho-mo') || !$('manThe').hidden || co('.st-kp, .chuyen');
  function tiep() {
    if (ai || !hang.length) return;
    if (vuong()) { clearTimeout(hen); hen = setTimeout(tiep, 250); return; }
    bat(hang.shift());
  }
  // chay(): bật khung lời, trả về số ms khung ở lại
  function noi(ten, chay, o = {}) {
    if (!o.cho) { hang = []; bat({ ten, chay }); return; }
    if (phong() !== 'gs') return; // không ai ở đó nghe; lời vẫn nằm trong nhật ký trò chuyện
    hang.push({ ten, chay }); if (hang.length > 4) hang.shift();
    if (!ai) tiep();
  }
  function xoa() { hang = []; im(); }

  /* ---------- 2. thông báo nổi ---------- */
  let tb = null, cho = [], henTB = 0, lanBam = -1e9;
  for (const k of ['pointerdown', 'pointerup', 'click', 'keydown']) window.addEventListener(k, () => { lanBam = performance.now(); }, true);
  function tatTB() { if (!tb) return; clearTimeout(tb.hen); tb.el.remove(); tb = null; }
  function hien(t) {
    const el = document.createElement('div'); el.textContent = t.chu; $('toast').appendChild(el);
    tb = { ...t, el, tu: performance.now(), hen: setTimeout(() => { tatTB(); bomTB(); }, t.ms) };
  }
  const vuongTB = () => tb || ai || hang.length || document.body.classList.contains('tr-mo') || !$('manThe').hidden || !$('manDau').hidden || co('.bang-bao, .st-kp, .hu-lop, .tr-nhat, .chuyen');
  function bomTB() {
    clearTimeout(henTB); if (!cho.length) return;
    if (vuongTB()) { henTB = setTimeout(bomTB, 250); return; }
    hien(cho.shift()); if (cho.length) henTB = setTimeout(bomTB, 250);
  }
  function thongBao(chu, ms = 2600) {
    const t = { chu, ms };
    if (performance.now() - lanBam < 120) { // trả lời cú bấm: hiện ngay
      if (tb && tb.chu !== chu && performance.now() - tb.tu < 1200) cho.unshift({ chu: tb.chu, ms: tb.ms });
      tatTB(); hien(t); return;
    }
    if ((tb && tb.chu === chu) || cho.some((x) => x.chu === chu)) return;
    cho.push(t); if (cho.length > 5) cho.shift();
    bomTB();
  }
  // Bỏ một thông báo đã hết ý nghĩa (đang hiện hay còn xếp hàng), ví dụ lời gọi vào phòng thầy khi người chơi đã vào rồi
  function boThongBao(chu) { cho = cho.filter((x) => x.chu !== chu); if (tb && tb.chu === chu) { tatTB(); bomTB(); } }
  // Bảng nhiệm vụ hỏi trước khi hiện
  const choBang = () => !tb && !document.body.classList.contains('tr-mo') && $('manDau').hidden && !co('.st-kp, .hu-lop, .chuyen') && (!hep() || ($('manThe').hidden && !ai));

  return { dangKy, noi, xoa, thongBao, boThongBao, choBang, get dangNoi() { return !!ai || hang.length > 0; } };
})();
