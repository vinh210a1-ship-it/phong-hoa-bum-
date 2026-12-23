/* PHÒNG HÓA BÙM! — MẶT TRĂNG BẠC (nạp sau vinh.js; CSS ở mat-trang.css, tiền tố mt-)
   Thêm nút "Mặt trăng" vào hàng nút Vịnh, Rừng, Thành mây, Vực sâu của phần Thám hiểm 3D (#vRoutes, do vinh.js vẽ). vinh.js và
   hai-trinh.js không phải sửa. Bỏ hai dòng nạp mat-trang trong index.html là game về như cũ.
   Cảnh là một trang riêng (mat-trang/index.html) chạy trong khung iframe phủ kín màn hình, nên không đụng tên nút, tên lớp CSS của
   game, và đóng khung là card đồ họa được trả hết bộ nhớ. Hai bên nói chuyện bằng postMessage (nhắn tin giữa hai trang), vì khi
   bấm đúp index.html trình duyệt coi hai file là hai nơi khác nhau, không cho với tay sang nhau.
   Cảnh gửi về: {mt:'lay'} lấy được muối mặt trăng · {mt:'nho', k, v} nhớ lựa chọn 3D hay ảnh, mức hình · {mt:'tieng', v} · {mt:'dong'}.
   Lưu: phb:mat-trang '1' = đã lấy muối · phb:trang-3d, phb:trang-muc (nghĩa ghi ở đầu mat-trang/vo.js). */
(() => {
  'use strict';
  const $ = (id) => document.getElementById(id), bay = $('vBay'), hang = $('vRoutes'); if (!bay || !hang) return;
  const GOC = document.documentElement, CHAT = 'r-muoitrang', KHOA = { nho: 'phb:trang-3d', cl: 'phb:trang-muc' };
  const NHA = ((document.currentScript || {}).src || 'js/mat-trang.js').replace(/js\/mat-trang\.js[^/]*$/, 'mat-trang/');
  const doc = (k) => { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } };
  const ghi = (k, v) => { try { if (v) localStorage.setItem(k, v); else localStorage.removeItem(k); } catch (e) { /* máy không cho nhớ */ } };
  let hop = null, khung = null;

  function them() { // vinh.js xóa hàng nút rồi vẽ lại mỗi lần đổi vùng, nên nút này tự gắn lại
    if (hang.querySelector('.mt-nut')) return;
    const n = document.createElement('button'); n.type = 'button'; n.className = 'mt-nut'; n.title = 'Mặt Trăng Bạc'; n.setAttribute('aria-pressed', 'false');
    n.textContent = 'Mặt trăng' + (doc('phb:mat-trang') ? ' ✓' : ''); n.onclick = mo; hang.append(n);
  }
  new MutationObserver(them).observe(hang, { childList: true });

  function mo() {
    if (hop) return; if (bay.open) bay.close(); // đóng vùng đang xem: hai cảnh 3D không chạy cùng lúc
    const q = new URLSearchParams({ nho: doc(KHOA.nho), da: doc('phb:mat-trang') || CheTao.coNL(CHAT) ? '1' : '', tieng: AmThanh.bat ? '1' : '0' });
    if (doc(KHOA.cl)) q.set('cl', doc(KHOA.cl)); if (window.Tram && window.Tram.laAdmin()) q.set('so', '1');
    hop = document.createElement('dialog'); hop.className = 'mt-hop'; hop.setAttribute('aria-label', 'Mặt Trăng Bạc');
    khung = document.createElement('iframe'); khung.title = 'Mặt Trăng Bạc'; khung.allow = 'fullscreen; autoplay'; khung.onload = () => khung && khung.focus(); khung.src = NHA + 'index.html?' + q;
    hop.append(khung); const h = hop; h.oncancel = (e) => { e.preventDefault(); dong(); }; h.onclose = () => { if (hop === h) dong(); }; document.body.append(hop); hop.showModal(); GOC.classList.add('mt-kin');
  }
  function dong() {
    if (!hop) return; tatNgang(); const h = hop; hop = khung = null; h.close(); h.remove(); GOC.classList.remove('mt-kin'); const n = $('vExplore'); if (n) n.focus();
  }
  // 'dang:' chỉ được ở lại khi trang chết hẳn giữa lúc dựng cảnh (máy hết bộ nhớ). Người chơi tự đóng thì xóa, lần sau vẫn tự đo.
  function tatNgang() { if (hop && doc(KHOA.nho).startsWith('dang:')) ghi(KHOA.nho, ''); }
  addEventListener('pagehide', tatNgang);

  addEventListener('message', (e) => {
    if (!khung || e.source !== khung.contentWindow || !e.data) return; const { mt, k, v } = e.data;
    if (mt === 'dong') dong();
    else if (mt === 'lay') { CheTao.moNL(CHAT, 'che'); ghi('phb:mat-trang', '1'); }
    else if (mt === 'nho' && KHOA[k]) ghi(KHOA[k], String(v || ''));
    else if (mt === 'tieng' && AmThanh.bat !== !!v) $('nAm').click();
  });
  them();
})();
