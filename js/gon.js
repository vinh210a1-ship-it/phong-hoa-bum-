/* PHÒNG HÓA BÙM! — LỚP GỌN (đợt 6): thẻ "Việc đang làm", nút Sổ tay, nút Thêm, tủ cấp cứu chỉ hiện khi cần.
   Chỉ sắp xếp lại giao diện; luật chơi và cách lưu tiến độ giữ nguyên. Bỏ gon.js + gon.css là về bố cục cũ. */
(() => {
  const $ = (id) => document.getElementById(id);
  const P = window.__phb;
  const phong = $('phong-lab'), dk = phong.querySelector('.dieu-khien'), tu = $('tu'), san = $('san');

  /* ---------- 1. Sổ tay: gom các sổ vào một nút (chuyển nguyên nút cũ nên giữ nguyên chức năng và số) ---------- */
  const nutDau = document.querySelector('.app .nut-dau');
  const nSoTay = document.createElement('button');
  nSoTay.className = 'nut ic-nut'; nSoTay.id = 'nSoTay'; nSoTay.title = 'Sổ tay'; nSoTay.setAttribute('aria-expanded', 'false');
  nSoTay.innerHTML = '<i class="ic" data-ic="so" aria-hidden="true"></i><span class="chu-nut">Sổ tay</span>';
  const menu = document.createElement('div'); menu.className = 'so-tay'; menu.hidden = true;
  [['nNV', 'Nhiệm vụ'], ['nSo', 'Phản ứng đã tìm'], ['nCay', 'Cây chế tạo'], ['nCho', 'Chợ'], ['nBC', 'Biểu cảm của thầy'], ['nMang', 'Câu mắng']].forEach(([id, ten]) => {
    const b = $(id); if (!b) return;
    b.insertAdjacentHTML('beforeend', `<span class="chu-muc">${ten}</span>`); menu.appendChild(b);
  });
  nutDau.insertBefore(nSoTay, $('nAm')); nutDau.appendChild(menu);
  const dongMenu = () => { menu.hidden = true; nSoTay.setAttribute('aria-expanded', 'false'); };
  nSoTay.onclick = (e) => { e.stopPropagation(); menu.hidden = !menu.hidden; nSoTay.setAttribute('aria-expanded', String(!menu.hidden)); };
  document.addEventListener('click', (e) => { if (!menu.hidden && !nSoTay.contains(e.target)) dongMenu(); });

  /* ---------- 2. Nút Thêm: công cụ ít dùng ---------- */
  const them = document.createElement('div'); them.className = 'them-cc'; them.hidden = true;
  const nThem = document.createElement('button');
  nThem.className = 'nut co-chu'; nThem.id = 'nThem'; nThem.textContent = 'Thêm ▾'; nThem.setAttribute('aria-expanded', 'false');
  const nTu = document.createElement('button'); nTu.className = 'nut'; nTu.id = 'nTu'; nTu.textContent = 'Tủ cấp cứu'; nTu.setAttribute('aria-pressed', 'false');
  them.append(dk.querySelector('[data-nut-gram]'), $('nToi'), $('nCham'), nTu, dk.querySelector('.doan'));
  dk.append(nThem, them);
  nThem.onclick = (e) => { e.stopPropagation(); them.hidden = !them.hidden; nThem.setAttribute('aria-expanded', String(!them.hidden)); };
  document.addEventListener('click', (e) => { if (!them.hidden && !them.contains(e.target)) { them.hidden = true; nThem.setAttribute('aria-expanded', 'false'); } });
  const moTu = (v) => { tu.classList.toggle('mo', v); nTu.setAttribute('aria-pressed', String(v)); };
  nTu.onclick = () => { moTu(!tu.classList.contains('mo')); them.hidden = true; };
  const dongTu = document.createElement('button'); dongTu.className = 'dong-tu'; dongTu.textContent = '× Về kệ'; dongTu.onclick = () => moTu(false);
  tu.querySelector('.tu-dau').appendChild(dongTu);

  /* ---------- 3. Thẻ "Việc đang làm" ---------- */
  const DAU = [
    { id: 'nui-lua', ten: 'Làm sủi bọt bằng đồ trong bếp', cach: 'Cho Giấm, rồi Baking soda, rồi bấm TRỘN.' },
    { id: 'bapcai-giam', ten: 'Đổi màu nước bắp cải', cach: 'Nước bắp cải gặp một thứ chua.' },
    { id: 'bapcai-soda', ten: 'Đổi bắp cải sang màu khác', cach: 'Lần này dùng một thứ có tính kiềm trong bếp.' },
    { id: 'ran-den', ten: 'Gọi rắn đen', cach: 'Hai thứ bột trắng trong bếp, và nhớ bật Lửa.' },
    { id: 'dau-chay', ten: 'Tập xử lý sự cố', cach: 'Bật Lửa, cho Dầu ăn, bấm TRỘN. Cháy thì tủ cấp cứu tự mở.' }
  ];
  const the = document.createElement('div'); the.className = 'viec'; the.setAttribute('aria-live', 'polite');
  the.innerHTML = '<div class="viec-chu"><small></small><b></b><span></span></div><button class="nut" id="nChiToi">Chỉ cho tôi</button>';
  phong.prepend(the);
  const CHAT_ID = Object.fromEntries(CHAT.map((c) => [c.id, c]));
  const choDuoc = (pu) => pu.can.every((i) => i === '@nuoc' || (CHAT_ID[i] && (!CHAT_ID[i].khoa || (CHAT_ID[i].khoa.pu ? P.G.khamPha.has(CHAT_ID[i].khoa.pu) : P.G.khamPha.size >= (CHAT_ID[i].khoa.so || 0)))));
  function viec() {
    const co = P.G.khamPha;
    const i = DAU.findIndex((d) => !co.has(d.id));
    if (i >= 0) return { ...DAU[i], so: `Việc ${i + 1}/${DAU.length}`, pu: PHAN_UNG.find((p) => p.id === DAU[i].id) };
    const pu = PHAN_UNG.filter((p) => !co.has(p.id) && choDuoc(p)).sort((a, b) => a.nguyHiem - b.nguyHiem)[0];
    if (!pu) return null;
    return { ten: 'Tìm một phản ứng mới', cach: pu.goiY + (pu.lua ? ' (cần lửa)' : ''), so: `Đã tìm ${co.size}/${PHAN_UNG.length}`, pu };
  }
  let hienTai = null, khoa = '';
  function veViec() {
    const v = viec(); hienTai = v;
    const k = v ? v.so + v.cach : 'het'; if (k === khoa) return; khoa = k;
    the.querySelector('small').textContent = v ? v.so : 'Hoàn thành';
    the.querySelector('b').textContent = v ? v.ten : 'Bạn đã tìm hết các phản ứng đang mở';
    the.querySelector('span').textContent = v ? v.cach : 'Sang Xưởng pha chế hoặc xem Sổ tay.';
    $('nChiToi').hidden = !v;
  }
  function chiToi() {
    const v = hienTai; if (!v) return;
    if (P.G.suCo) { P.toast('Dập sự cố trước đã!'); return; }
    moTu(false);
    // chất tiếp theo còn thiếu trong cốc
    const con = P.G.coc.slice();
    const thieu = v.pu.can.map((c) => (c === '@nuoc' ? 'nuoc' : c)).find((c) => { const j = con.indexOf(c); if (j < 0) return true; con.splice(j, 1); return false; });
    document.querySelectorAll('.goi-y').forEach((x) => x.classList.remove('goi-y'));
    if (v.pu.lua && !Canh.st.lua) { window.Kho && Kho.dong(); $('nLua').classList.add('goi-y'); return; }
    if (!thieu) { window.Kho && Kho.dong(); $('nTron').classList.add('goi-y'); return; }
    const nhom = NHOM.find((n) => n.id === CHAT_ID[thieu].nhom);
    [...$('tab').children].find((b) => b.textContent === nhom.ten)?.click();
    const lo = document.querySelector(`.lo[data-id="${thieu}"]`);
    if (lo) { lo.classList.add('goi-y'); window.Kho && Kho.mo('khoLab'); setTimeout(() => lo.scrollIntoView({ block: 'center' }), 80); }
  }
  let dangChi = false;
  $('nChiToi').onclick = () => { dangChi = true; chiToi(); };
  new MutationObserver(() => { veViec(); if (dangChi) setTimeout(chiToi, 30); }).observe($('cocBar'), { childList: true });
  $('nLua').addEventListener('click', () => { if (dangChi) setTimeout(chiToi, 30); });
  $('nTron').addEventListener('click', () => { dangChi = false; $('nTron').classList.remove('goi-y'); });
  new MutationObserver(() => { dangChi = false; veViec(); }).observe($('soKP'), { childList: true, characterData: true, subtree: true });
  veViec();

  /* nhóm chất đang chọn luôn nằm trong tầm nhìn khi hàng nhóm vuốt ngang */
  function hienTab() {
    const hang = $('tab'), b = hang.querySelector('[aria-selected="true"]');
    if (b) hang.scrollLeft += b.getBoundingClientRect().left - hang.getBoundingClientRect().left - (hang.clientWidth - b.offsetWidth) / 2;
  }
  new MutationObserver(hienTab).observe($('tab'), { childList: true });
  hienTab(); $('nVao').addEventListener('click', () => setTimeout(hienTab, 100));
  them.querySelector('.doan').insertAdjacentHTML('afterbegin', '<span class="nhan-doan">Đoán trước:</span>');
  them.querySelectorAll('.doan > span:not(.nhan-doan)').forEach((x) => x.remove());

  /* ---------- 4. Sân khấu đổi kích thước thì vẽ lại canvas ---------- */
  if (window.ResizeObserver) {
    let cu = '';
    new ResizeObserver(([e]) => { const k = Math.round(e.contentRect.width) + 'x' + Math.round(e.contentRect.height); if (k !== cu && e.contentRect.width) { cu = k; window.dispatchEvent(new Event('resize')); } }).observe(san);
  }
})();
