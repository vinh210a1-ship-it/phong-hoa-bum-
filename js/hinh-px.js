/* Hình pixel (nạp sau hinh/danh-sach.js, trước phong.js): window.PX = { thuoc(id), nl(id) }.
   Trả về đường dẫn hình nếu id có trong HINH_PX, không thì null để chỗ gọi vẽ hình cũ.
   nlHinh(n): thẻ icon nguyên liệu dùng chung cho Xưởng, bàn ghép, kết quả, Máy Ngẫu Biến. */
window.PX = (() => {
  const ds = window.HINH_PX || {};
  const co = (loai) => new Set(ds[loai] || []);
  const TH = co('thuoc'), NL = co('nl');
  return {
    thuoc: (id) => (TH.has(id) ? `hinh/thuoc/${id}.png` : null),
    nl: (id) => (NL.has(id) ? `hinh/nl/${id}.png` : null),
  };
})();
window.nlHinh = (n) => {
  const p = window.PX.nl(n.id);
  return p ? `<span class="nl-hinh px" style="background-image:url(${p})"></span>` : `<span class="nl-hinh h-${n.hinh}" style="--m:${n.mau}"></span>`;
};
