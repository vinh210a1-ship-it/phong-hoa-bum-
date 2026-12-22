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
  const choDuoc = (pu) => pu.can.every((i) => i === '@nuoc' || (CHAT_ID[i] && (!CHAT_ID[i].khoa || (window.Truyen && window.Truyen.moChat(i)) || (CHAT_ID[i].khoa.pu ? P.G.khamPha.has(CHAT_ID[i].khoa.pu) : P.G.khamPha.size >= (CHAT_ID[i].khoa.so || 0)))));
  // Sau phần nhập môn, Liko đưa một manh mối. Nút đổi câu chỉ chuyển mục tiêu.
  const doan = them.querySelector('.doan');
  doan.setAttribute('role', 'group'); doan.setAttribute('aria-label', 'Đoán hiện tượng trước khi trộn');
  const doiCau = document.createElement('button');
  doiCau.id = 'nDoiCau'; doiCau.className = 'nut'; doiCau.textContent = 'Đổi câu';
  the.insertBefore(doiCau, $('nChiToi'));
  let mucTieu = null, goiY = false;
  function luaChon() {
    const co = P.G.khamPha;
    return PHAN_UNG.filter((p) => !co.has(p.id) && choDuoc(p)).sort((a, b) => a.nguyHiem - b.nguyHiem);
  }
  function viec() {
    const co = P.G.khamPha;
    const tr = window.Truyen && window.Truyen.viecLab(); if (tr) return tr; // cốt truyện đang cần lab
    const i = DAU.findIndex((d) => !co.has(d.id));
    if (i >= 0) return { ...DAU[i], so: `Việc ${i + 1}/${DAU.length}`, pu: PHAN_UNG.find((p) => p.id === DAU[i].id) };
    const ds = luaChon();
    const pu = ds.find((p) => p.id === mucTieu) || ds[0];
    if (!pu) return null;
    if (mucTieu !== pu.id) goiY = false;
    mucTieu = pu.id;
    const nhom = [...new Set(pu.can.map(id => CHAT_ID[id === '@nuoc' ? 'nuoc' : id].nhom))];
    const tu = nhom.map(id => NHOM.find(n => n.id === id).ten).join(', ');
    const cach = pu.goiY + (goiY ? '  •  Tủ ' + tu + (pu.lua ? ' · Bật lửa' : ' · Tắt lửa') : '');
    const ten = pu.tucThi ? 'Đoán trước khi cho chất vào cốc' : 'Khi trộn sẽ có gì?';
    return { ten, cach, so: `Liko · ${co.size}/${PHAN_UNG.length}`, pu, thuThach: true, nhieuCau: ds.length > 1 };
  }
  doiCau.onclick = () => {
    if (P.G.suCo || P.G.dangChay) return;
    const ds = luaChon(); if (ds.length < 2) return;
    mucTieu = ds[(ds.findIndex(p => p.id === mucTieu) + 1) % ds.length].id;
    goiY = dangChi = false;
    document.querySelectorAll('.goi-y').forEach(x => x.classList.remove('goi-y'));
    doan.querySelector('[aria-pressed="true"]')?.click();
    veViec();
  };
  function capNhatDoan() {
    const t = doan.querySelector('.nhan-doan');
    if (t) t.textContent = hienTai?.thuThach ? 'Đoán đúng +20' : 'Đoán trước:';
  }
  let hienTai = null, khoa = '';
  function veViec() {
    const v = viec(); hienTai = v;
    const k = v ? v.pu.id + v.so + v.cach : 'het'; if (k === khoa) return; khoa = k;
    the.classList.toggle('liko-lab', !!v?.thuThach);
    doiCau.hidden = !v?.nhieuCau;
    if (v?.thuThach) the.insertBefore(doan, doiCau); else if (doan.parentElement !== them) them.appendChild(doan);
    capNhatDoan();
    $('nChiToi').textContent = v?.thuThach && !goiY ? 'Gợi ý' : 'Chỉ cho tôi';
    the.querySelector('small').textContent = v ? v.so : 'Hoàn thành';
    the.querySelector('b').textContent = v ? v.ten : 'Bạn đã tìm hết các phản ứng đang mở';
    the.querySelector('span').textContent = v ? v.cach : 'Sang Xưởng pha chế hoặc xem Sổ tay.';
    $('nChiToi').hidden = !v;
  }
  function chiToi() {
    const v = hienTai; if (!v) return;
    if (P.G.suCo) { dangChi = false; P.toast('Dập sự cố trước đã!'); return; }
    moTu(false);
    // chất tiếp theo còn thiếu trong cốc
    const con = P.G.coc.slice(), thieuDS = [];
    // Trì hoãn chất làm phản ứng tức thì đến khi các chất khác đã ở trong cốc.
    const ds = v.pu.id === 'na-nuoc-pp' ? ['phenol', '@nuoc', 'na'] : v.pu.can;
    for (const id of ds) {
      const j = id === '@nuoc' ? con.findIndex(i => NHOM_NUOC.includes(i)) : con.indexOf(id);
      if (j >= 0) con.splice(j, 1); else thieuDS.push(id === '@nuoc' ? 'nuoc' : id);
    }
    const thieu = thieuDS[0];
    document.querySelectorAll('.goi-y').forEach((x) => x.classList.remove('goi-y'));
    if (con.length || (v.pu.thuTu && P.G.coc.length && P.G.coc[0] !== v.pu.thuTu[0])) {
      window.Kho?.dong(); $('nDo').classList.add('goi-y'); P.toast('Cốc khác với gợi ý. Bấm đổ bỏ để thử lại từ đầu.'); return;
    }
    if (!!v.pu.lua !== Canh.st.lua) { window.Kho?.dong(); $('nLua').classList.add('goi-y'); return; }
    if (!thieu) {
      window.Kho?.dong();
      if (!v.pu.tucThi) $('nTron').classList.add('goi-y');
      return;
    }
    const nhom = NHOM.find((n) => n.id === CHAT_ID[thieu].nhom);
    [...$('tab').children].find((b) => b.textContent === nhom.ten)?.click();
    const lo = document.querySelector(`.lo[data-id="${thieu}"]`);
    if (lo) { lo.classList.add('goi-y'); window.Kho && Kho.mo('khoLab'); setTimeout(() => lo.scrollIntoView({ block: 'center' }), 80); }
  }
  let dangChi = false;
  $('nChiToi').onclick = () => {
    if (P.G.dangChay || P.G.suCo) return;
    if (hienTai?.thuThach && !goiY) { goiY = true; veViec(); return; }
    dangChi = true; chiToi();
  };
  new MutationObserver(() => { veViec(); if (dangChi) setTimeout(chiToi, 30); }).observe($('cocBar'), { childList: true });
  $('nLua').addEventListener('click', () => { if (dangChi) setTimeout(chiToi, 30); });
  $('nTron').addEventListener('click', () => { dangChi = false; $('nTron').classList.remove('goi-y'); });
  new MutationObserver(() => { dangChi = false; veViec(); }).observe($('soKP'), { childList: true, characterData: true, subtree: true });
  veViec();
  window.Gon = { veViec }; // truyen.js gọi khi cốt truyện đổi bước

  /* nhóm chất đang chọn luôn nằm trong tầm nhìn khi hàng nhóm vuốt ngang */
  function hienTab() {
    const hang = $('tab'), b = hang.querySelector('[aria-selected="true"]');
    if (b) hang.scrollLeft += b.getBoundingClientRect().left - hang.getBoundingClientRect().left - (hang.clientWidth - b.offsetWidth) / 2;
  }
  new MutationObserver(hienTab).observe($('tab'), { childList: true });
  hienTab(); $('nVao').addEventListener('click', () => setTimeout(hienTab, 100));
  doan.insertAdjacentHTML('afterbegin', '<span class="nhan-doan">Đoán trước:</span>');
  doan.querySelectorAll(':scope > span:not(.nhan-doan)').forEach((x) => x.remove());
  capNhatDoan();

  /* ---------- 4. Sân khấu đổi kích thước thì vẽ lại canvas ---------- */
  if (window.ResizeObserver) {
    let cu = '';
    new ResizeObserver(([e]) => { const k = Math.round(e.contentRect.width) + 'x' + Math.round(e.contentRect.height); if (k !== cu && e.contentRect.width) { cu = k; window.dispatchEvent(new Event('resize')); } }).observe(san);
  }
})();
