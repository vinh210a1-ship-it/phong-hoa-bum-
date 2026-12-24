/* =========================================================================
   PHÒNG HÓA BÙM! — LÕI CHẾ TẠO ĐỢT 4
   Mở khóa nguyên liệu, nhiệm vụ (kể cả ẩn), Sổ nhiệm vụ, Cây chế tạo, Chợ (đổi bằng Điểm lab,
   KHÔNG dùng tiền thật), Liko Ronaldo (ngồi học cờ trong phòng thầy), ván cờ nhanh.
   Khai báo kiểu window.CheTao để phong.js gọi qua window (tránh lỗi TDZ).
   ========================================================================= */
window.CheTao = (() => {
  const $ = (id) => document.getElementById(id);
  const P = window.__phb;
  const chon = (a) => a[Math.floor(Math.random() * a.length)];
  const cho = (ms) => new Promise((r) => setTimeout(r, ms));
  const boDau = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd');
  const docLS = (k, md) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? md : v; } catch (e) { return md; } };
  const ghiLS = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* không lưu được thì vẫn chơi */ } };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------- tra cứu ---------- */
  const NLM = Object.fromEntries(NGUYEN_LIEU.map((n) => [n.id, n]));
  const CT_CUA = {}; CONG_THUC.forEach((c) => { const k = c.vat || c.thuoc; if (!CT_CUA[k]) CT_CUA[k] = c; });
  const DUNG = {}; CONG_THUC.forEach((c) => c.can.forEach((id) => { (DUNG[id] = DUNG[id] || []).push(c.vat || c.thuoc); }));
  const ten = (id) => (THUOC[id] ? THUOC[id].ten : NLM[id] ? NLM[id].ten : id);
  const hiem = (id) => (THUOC[id] ? THUOC[id].hiem || 1 : NLM[id] ? NLM[id].hiem || 1 : 1);
  const that = (id) => (THUOC[id] ? THUOC[id].nhan === 'that' : NLM[id] ? !!NLM[id].that : false);
  const mauHiem = (h) => DO_HIEM[h].mau;
  const badge = (h) => `<span class="hiem h${h}">${DO_HIEM[h].ten}</span>`;
  const nhan = (id) => (that(id) ? '<span class="nhan-ct">CÓ THẬT</span>' : '<span class="nhan-kt">KHÔNG CÓ THẬT</span>');
  const memo = {};
  const buoc = (id) => { if (id in memo) return memo[id]; memo[id] = 0; const c = CT_CUA[id]; memo[id] = c ? 1 + Math.max(...c.can.map(buoc)) : 0; return memo[id]; };
  const TEN_DOAN = { no: 'cháy nổ', mau: 'đổi màu, phát sáng', bot: 'sủi bọt, bốc khói', khong: 'im lặng (không phản ứng)' };
  const demDoan = (x) => PHAN_UNG.filter((p) => P.G.khamPha.has(p.id) && p.doan === x).length;

  /* ---------- trạng thái (lưu trên máy người chơi) ---------- */
  const MO = new Set(docLS('phb:mo', []));
  const D = Object.assign({ dap: 0, tanHoang: 0, gram: 0, vat: 0, chatVinh: 0, chatLiko: 0, bong: 0, thatBai: 0, coVua: 0, coVuaThang: 0, duaVinh: 0, duaLiko: 0, duaLikoAn: 0, tramNo: 0, tramDoi: 0 }, docLS('phb:dem', {}));
  ['che', 'dsVinh', 'dsLiko', 'dv', 'tu', 'tuLiko', 'bcLiko', 'px'].forEach((k) => { D[k] = new Set(Array.isArray(D[k]) ? D[k] : []); });
  const NV = new Set(docLS('phb:nv', []));
  function luuD() { const o = {}; Object.entries(D).forEach(([k, v]) => { o[k] = v instanceof Set ? [...v] : v; }); ghiLS('phb:dem', o); }

  /* ---------- mở khóa nguyên liệu ---------- */
  function coNL(id) { const n = NLM[id]; if (!n) return false; if (!n.mo && !n.che) return true; return MO.has(id); }
  function moNL(id, nguon) {
    if (!NLM[id] || MO.has(id)) return false;
    MO.add(id); ghiLS('phb:mo', [...MO]);
    if (nguon !== 'che') bangBao({ tieu: nguon === 'cho' ? 'ĐÃ ĐỔI ĐƯỢC' : 'MỞ NGUYÊN LIỆU MỚI', ten: ten(id), h: hiem(id), phu: nguon === 'nv' ? 'Phần thưởng nhiệm vụ. Có ngay trong Xưởng bào chế.' : 'Có ngay trong Xưởng bào chế.' });
    if (daBatDau) Phong.veNguyenLieu();
    return true;
  }
  function kiemMo() {
    NGUYEN_LIEU.forEach((n) => {
      if (!n.mo || MO.has(n.id)) return;
      const m = n.mo;
      if ((m.doan && demDoan(m.doan) >= m.so) || (m.kp && P.G.khamPha.size >= m.kp) || (m.dap && D.dap >= m.dap) || (m.tram && window.Tram && window.Tram.daMo())) moNL(n.id, 'tu');
    });
  }
  function cachMo(n) {
    const m = n.mo || {};
    if (m.doan) return `Khám phá ${m.so} phản ứng ${TEN_DOAN[m.doan] || m.doan} ở phòng lab (đang có ${Math.min(demDoan(m.doan), m.so)}/${m.so}).`;
    if (m.kp) return `Khám phá tổng cộng ${m.kp} phản ứng ở phòng lab (đang có ${Math.min(P.G.khamPha.size, m.kp)}/${m.kp}).`;
    if (m.dap) return `Dập đúng ${m.dap} sự cố bằng tủ cấp cứu (đã dập ${Math.min(D.dap, m.dap)}/${m.dap}).`;
    if (m.diem) return `Đổi ở Chợ bằng ${m.diem} Điểm lab.`;
    if (m.tram) return 'Mở khi vào Trạm thử nghiệm (ghép đủ 12 mảnh bản đồ Sphaera Chemica).';
    if (m.truyen) return `Có được khi theo cốt truyện, phần ${m.truyen} (xem Sổ câu hỏi).`;
    if (m.ngauBien) return 'Chất lạ: chỉ có từ Tủ Ngẫu Biến (trong phòng thầy). Chỉ dùng cho thuốc phụ, không chặn truyện.';
    if (m.nv) {
      const ds = NHIEM_VU.filter((v) => (v.thuong.nl || []).includes(n.id));
      return ds.map((v) => (v.an && !NV.has(v.id) ? `Phần thưởng một nhiệm vụ ẩn của ${v.ai === 'liko' ? 'Liko' : 'thầy'}. Gợi ý: ${v.goiY}` : `Phần thưởng nhiệm vụ "${v.ten}" (${v.ai === 'liko' ? 'Liko' : 'thầy Vinh'}).`)).join(' ') || 'Phần thưởng nhiệm vụ.';
    }
    if (n.che) return 'Tự chế trong Xưởng bào chế.';
    return 'Có sẵn trong Xưởng.';
  }

  /* ---------- nhiệm vụ ---------- */
  function tienDo(v) {
    const d = v.dk, k = d.k;
    switch (k) {
      case 'dauSao': return [D.dauSao||0,d.so];
      case 'khaoSat': return [D.khaoSat || 0, d.so];
      case 'kp': return [P.G.khamPha.size, d.so];
      case 'doan': return [demDoan(d.doan), d.so];
      case 'dap': case 'tanHoang': case 'vat': case 'bong': case 'thatBai': case 'chatVinh': case 'chatLiko': case 'coVua': case 'coVuaThang': case 'duaLikoAn': return [D[k], d.so];
      case 'gram': return [D.gram >= d.so ? 1 : 0, 1];
      case 'che': return [D.che.has(d.id) ? 1 : 0, 1];
      case 'cheSo': return [D.che.size, d.so];
      case 'cheHiem': return [[...D.che].some((id) => hiem(id) >= d.hiem) ? 1 : 0, 1];
      case 'duaVinh': return d.id ? [D.dsVinh.has(d.id) ? 1 : 0, 1] : [D.duaVinh, d.so];
      case 'duaLiko': return d.id ? [D.dsLiko.has(d.id) ? 1 : 0, 1] : [D.duaLiko, d.so];
      case 'caHai': return [(D.dsVinh.has(d.id) ? 1 : 0) + (D.dsLiko.has(d.id) ? 1 : 0), 2];
      case 'bc': return [Phong.daThay(), d.so];
      case 'bcLiko': return [D.bcLiko.size, d.so];
      case 'dvCung': return [d.ds.filter((x) => D.dv.has(x)).length, d.ds.length];
      case 'tu': return [D.tu.has(d.tu) ? 1 : 0, 1];
      case 'tuLiko': return [D.tuLiko.has(d.tu) ? 1 : 0, 1];
      case 'manh': return [window.BanDo ? window.BanDo.soManh() : 0, d.so];
      case 'hoiDung': return [window.BanDo ? window.BanDo.dung1() : 0, d.so];
      case 'vungMo': return [window.BanDo ? window.BanDo.vungMo() : 0, d.so];
      case 'tramNo': return [D.tramNo, d.so];
      case 'tramDoi': return [D.tramDoi, d.so];
      case 'tramPX': return [D.px.size, d.so];
      default: return [0, 1];
    }
  }
  let hangCho = [];
  function kiemNV() {
    NHIEM_VU.forEach((v) => { if (NV.has(v.id)) return; const [a, b] = tienDo(v); if (a >= b) hoanThanh(v); });
    capNhatNut();
  }
  function hoanThanh(v) {
    NV.add(v.id); ghiLS('phb:nv', [...NV]);
    P.G.diem += v.thuong.diem || 0;
    if (P.luu) P.luu(); if (P.capNhatSo) P.capNhatSo();
    const qua = (v.thuong.nl || []).map((id) => `${ten(id)} (${DO_HIEM[hiem(id)].ten})`).join(', ');
    const baoNV = () => bangBao({ tieu: v.an ? 'NHIỆM VỤ ẨN!' : 'XONG NHIỆM VỤ', ten: v.ten, h: v.an ? 6 : 3, phu: `${v.ai === 'liko' ? 'Liko' : 'Thầy Vinh'}: +${v.thuong.diem} Điểm lab${qua ? '. Quà: ' + qua : ''}.`, an: v.an, nv: true });
    if (v.id === 'tr-no') setTimeout(baoNV, 8500); else baoNV();
    (v.thuong.nl || []).forEach((id) => moNL(id, 'nv'));
    if (AmThanh) AmThanh.khamPha();
    const cauVinh = v.an ? ['Ơ! Em phát hiện bí mật của tôi rồi à? Được, thưởng cho em!', 'Ha! Tôi giấu nhiệm vụ đó kỹ lắm mà. Giỏi!'] : ['Tốt lắm. Nhận thưởng đi, đừng làm nổ gì để ăn mừng nhé.', 'Xong rồi à? Nhanh đấy. Thưởng cho em!'];
    const cauLiko = v.an ? ['Ơ! Sao anh biết bí mật của em? Hay quá, em tặng anh này!', 'Woa, nhiệm vụ bí mật! Anh là thám tử à?'] : ['Hoan hô! Anh làm được rồi! Em tặng quà nè!', 'Yeah! Cảm ơn anh, quà của anh đây!'];
    setTimeout(() => { if (v.ai === 'liko') noiLiko(chon(cauLiko), v.an ? 'ngacNhien' : 'cuoiLon', { cho: true }); else Phong.noiGS(chon(cauVinh), v.an ? 'ngacNhien' : 'vui', { cho: true }); }, 400);
  }
  function capNhatNut() {
    capNhatGhim();
    const s = $('soNV'); if (s) s.textContent = NV.size; const t = $('tongNV'); if (t) t.textContent = NHIEM_VU.length;
  }

  /* ---------- bảng báo nổi (nhiệm vụ, mở khóa) ---------- */
  function bangBao(o) {
    hangCho.push(o); if (hangCho.length === 1) chayBang();
  }
  function chayBang() {
    const o = hangCho[0]; if (!o) return;
    if (!LuotLoi.choBang()) { setTimeout(chayBang, 250); return; } // còn thông báo hay cảnh khác đang hiện
    const d = document.createElement('div'); d.className = 'bang-bao' + (o.an ? ' an' : '') + (o.h >= 8 ? ' cv' : '');
    d.style.setProperty('--h', mauHiem(o.h));
    d.innerHTML = `<small>${esc(o.tieu)}</small><b>${esc(o.ten)}</b>${o.nv ? '' : badge(o.h)}<span>${esc(o.phu || '')}</span>`;
    d.setAttribute('role', 'status');
    document.body.appendChild(d);
    setTimeout(() => d.classList.add('di'), 2900);
    setTimeout(() => { d.remove(); hangCho.shift(); chayBang(); }, 3300);
  }

  /* ---------- ghi sự kiện từ các phòng ---------- */
  function su(k, v) {
    if (window.Truyen) window.Truyen.su(k, v);
    if (window.HuongDan) window.HuongDan.su(k, v);
    switch (k) {
      case 'dauSao': D.dauSao=Math.max(D.dauSao||0,v); break;
      case 'khaoSat': D.khaoSat=Math.max(D.khaoSat||0,v);break;
      case 'pu': kiemMo(); break;
      case 'dap': D.dap++; kiemMo(); break;
      case 'tanHoang': D.tanHoang++; break;
      case 'gram': D.gram = Math.max(D.gram, +v || 0); break;
      case 'vat': D.vat++; break;
      case 'che': if (v === 'thatBai') D.thatBai++; else if (v) D.che.add(v); break;
      case 'duaVinh': D.duaVinh++; if (v) D.dsVinh.add(v); break;
      case 'dv': if (v) D.dv.add(v); break;
      case 'bong': D.bong++; break;
      case 'chatVinh': D.chatVinh++; break;
      case 'tu': NHIEM_VU.forEach((n) => { if (n.dk.k === 'tu' && boDau(v).includes(n.dk.tu)) D.tu.add(n.dk.tu); }); break;
      case 'coVua': D.coVua++; if (v !== 'thua') D.coVuaThang++; break;
      case 'tramNo': D.tramNo++; break;
      case 'tramDoi': D.tramDoi++; break;
      case 'tramPX': if (v) D.px.add(v); break;
      default: break;
    }
    luuD(); kiemNV();
  }

  /* ---------- modal chung ---------- */
  function moHop(html, lop) {
    const h = $('hopThe'); h.className = 'hop ' + (lop || ''); h.innerHTML = html + '<p style="text-align:right;margin:12px 0 0"><button class="nut" id="nDongCT">Đóng</button></p>';
    $('manThe').hidden = false;
    const dong = () => { $('manThe').hidden = true; h.className = 'hop'; };
    $('nDongCT').onclick = dong; $('nDongCT').focus({ preventScroll: true }); h.scrollTop = 0;
    return h;
  }

  /* ---------- Sổ nhiệm vụ ---------- */
  const khoaGhim = 'phb:nv-ghim';
  let ghim = docLS(khoaGhim, null);
  const daAn = v => v.an && !NV.has(v.id);
  const tenGhim = v => daAn(v) ? v.goiY || 'Nhiệm vụ ẩn' : v.ten;
  function mucGhim(v) {
    if (NV.has(v.id)) return '✓ Xong';
    if (daAn(v)) return 'Ẩn';
    const [a,b] = tienDo(v);
    return Math.min(a,b) + '/' + b;
  }
  function capNhatGhim() {
    const so = $('nSoTay'), muc = $('nNV');
    if (!so || !muc) return;
    const v = NHIEM_VU.find(n => n.id === ghim);
    const label = v ? tenGhim(v) + ' · ' + mucGhim(v) : '';
    so.title = label ? 'Sổ tay · ' + label : 'Sổ tay';
    so.setAttribute('aria-label', so.title);
    if (v) so.dataset.ghim = NV.has(v.id) ? '✓' : mucGhim(v);
    else delete so.dataset.ghim;
    muc.title = label ? 'Nhiệm vụ · ' + label : 'Nhiệm vụ';
    muc.setAttribute('aria-label', muc.title);
    const chu = muc.querySelector('.chu-muc');
    if (chu) {
      chu.querySelector('.nv-goi')?.remove();
      if (label) {
        const goi = document.createElement('small'); goi.className = 'nv-goi';
        goi.textContent = label;
        chu.append(goi);
      }
    }
  }
  // Nút Sổ tay được gon.js tạo sau che-tao.js.
  document.addEventListener('DOMContentLoaded', capNhatGhim, {once:true});

  function moNhiemVu() {
    const phanLoai = v => NV.has(v.id) ? 'xong' : v.an ? 'an' : 'lam';
    const dsLoc = [['tat','Tất cả'],['lam','Còn làm'],['xong','Đã xong'],['an','Ẩn']];
    const locNut = dsLoc.map(([id, ten]) => {
      const n = NHIEM_VU.filter(v => id === 'tat' || phanLoai(v) === id).length;
      return `<button data-loc-nv="${id}" aria-pressed="${id === 'tat'}">${ten} <small>${n}</small></button>`;
    }).join('');
    const h = moHop(`<div id="nvTieu"><h2>Sổ nhiệm vụ</h2><small>${NV.size} / ${NHIEM_VU.length}</small></div>
      <div id="nvLoc"><div role="group" aria-label="Lọc nhiệm vụ">${locNut}</div>
      <input type="search" placeholder="Tìm tên, gợi ý hoặc quà…" aria-label="Tìm nhiệm vụ" autocomplete="off" id="nvTim"></div>
      <div id="nvTheo" role="status"></div><div id="nvDanhSach"></div>`, 'rong so-nv-lab');
    const dong = $('nDongCT'), p = dong.parentNode;
    $('nvTieu').append(dong); p.remove();
    let loc = 'tat';
    const hop = $('nvDanhSach'), theo = $('nvTheo'), tim = $('nvTim');
    function the(v) {
      const xong = NV.has(v.id), daGhim = v.id === ghim;
      const nut = xong ? '' : `<button class="nv-ghim" data-ghim-nv="${esc(v.id)}" aria-label="${daGhim ? 'Bỏ ghim' : 'Ghim'} ${esc(tenGhim(v))}" aria-pressed="${daGhim}">${daGhim ? 'Bỏ ghim' : 'Ghim'}</button>`;
      if (daAn(v)) return `<div class="nv an"><b>??? Nhiệm vụ ẩn</b><small>${esc(v.goiY || 'Tự khám phá')}</small>${nut}</div>`;
      const [a,b] = tienDo(v);
      const pt = xong ? 100 : Math.min(100, Math.round(a / b * 100));
      const qua = (v.thuong.nl || []).map(id => esc(ten(id)) + ' ' + badge(hiem(id))).join(' ');
      return `<div class="nv ${xong ? 'xong' : ''} ${v.an ? 'la-an' : ''}">
        <b>${xong ? '✓ ' : ''}${esc(v.ten)}${v.an ? ' <i>(ẩn)</i>' : ''}</b>
        <small>${esc(v.de)}</small><div class="thanh-tien"><i style="width:${pt}%"></i></div>
        <small class="qua">+${v.thuong.diem} điểm lab${qua ? ' · ' + qua : ''}</small>
        <div class="nv-cuoi">${!xong ? '<small>'+mucGhim(v)+'</small>' : ''}${nut}</div></div>`;
    }
    function capNhat() {
      const v = NHIEM_VU.find(n => n.id === ghim);
      theo.innerHTML = v ? `<span>Đang ghim</span><b>${esc(tenGhim(v))} · ${mucGhim(v)}</b><button class="nv-ghim" data-ghim-nv="${esc(v.id)}">Bỏ ghim</button>` :
        '<small>Ghim một việc để xem tiến độ trên Sổ tay. Nhiệm vụ ẩn chỉ hiện gợi ý.</small>';
      const tu = boDau(tim.value.trim());
      const ds = NHIEM_VU.filter(v => {
        if (loc !== 'tat' && phanLoai(v) !== loc) return false;
        const nd = daAn(v) ? v.goiY : [v.ten, v.de, v.goiY, ...(v.thuong.nl || []).map(ten)].join(' ');
        return boDau(v.ai+' '+nd).includes(tu);
      });
      const hang = v => {
        if (NV.has(v.id)) return -2;
        if (v.an) return -1;
        const [a,b] = tienDo(v); return a/b;
      };
      function khoi(ai,tieu) {
        const nhom = ds.filter(v => v.ai === ai).sort((a,b)=>hang(b)-hang(a));
        if (!nhom.length) return '';
        return `<div class="muc"><h3>${tieu} <small>· ${nhom.length}</small></h3>
          <div class="ds-nv">${nhom.map(the).join('')}</div></div>`;
      }
      hop.innerHTML = khoi('vinh','Mr. Vinh Messi giao') + khoi('liko','Liko Ronaldo giao')
        || '<p class="nv-trong">Chưa có nhiệm vụ phù hợp. Thử bộ lọc khác nhé.</p>';
    }
    $('nvLoc').onclick = e => {
      const b = e.target.closest('[data-loc-nv]'); if (!b) return;
      loc = b.dataset.locNv;
      h.querySelectorAll('[data-loc-nv]').forEach(x => x.setAttribute('aria-pressed',String(x===b)));
      capNhat(); hop.scrollTop=0;
    };
    tim.oninput = () => { capNhat(); hop.scrollTop=0; };
    function doiGhim(e) {
      const nut = e.target.closest('[data-ghim-nv]'); if (!nut) return;
      const id = nut.dataset.ghimNv;
      const viTri = hop.scrollTop;
      ghim = ghim === id ? null : id;
      ghiLS(khoaGhim, ghim);
      capNhatGhim(); capNhat(); hop.scrollTop = viTri;
      const giu = [...hop.querySelectorAll('[data-ghim-nv]')].find(n => n.dataset.ghimNv === id);
      (giu || dong).focus({preventScroll:true});
    }
    hop.onclick = theo.onclick = doiGhim;
    capNhat();
  }

  /* ---------- Cây chế tạo ---------- */
  let locCay = 'tat', chiChua = false;
  function nhomCua(id) { if (THUOC[id]) return 'thuoc'; const n = NLM[id]; if (!n) return 'nl'; return n.tang === 3 ? 'tinh' : n.tang === 2 ? 'ban' : 'nl'; }
  function moCay() {
    // Gói 4: chất lạ và thuốc phụ của Tủ Ngẫu Biến chỉ vào cây khi đã có chất lạ đầu tiên (hoặc admin)
    const coLa = NGUYEN_LIEU.some((n) => n.la && coNL(n.id)) || !!(window.Tram && window.Tram.laAdmin());
    const anLa = (id) => !coLa && ((NLM[id] && NLM[id].la) || (THUOC[id] && THUOC[id].bonus));
    const ids = [...NGUYEN_LIEU.map((n) => n.id), ...Object.keys(THUOC).filter((k) => CT_CUA[k])].filter((id) => !anLa(id));
    const daCo = (id) => (THUOC[id] ? D.che.has(id) || id === 'thatBai' && D.thatBai > 0 : coNL(id));
    const the = (id) => {
      const h = hiem(id), c = CT_CUA[id], n = NLM[id], t = THUOC[id], co = daCo(id);
      // Gói 2: thuốc chưa chế thì công thức ẩn như trong Sách Thuốc (chỉ hiện phần gợi ý đã mở)
      const an = t && !co && window.SachThuoc ? window.SachThuoc.lamTu(id) : null;
      if (an && an.nac < 3) return `<div class="cay-the chua-co" data-nhom="thuoc" style="--h:${mauHiem(h)}"><div class="cay-dau"><b>${esc(ten(id))}</b>${badge(h)} ${nhan(id)}</div><p><b>Làm từ:</b> ${an.nl.map((x) => (x.lo ? `<span class="cay-nl ${coNL(x.id) ? '' : 'chua'}" style="--h:${mauHiem(hiem(x.id))}">${esc(x.ten)}</span>` : '<span class="cay-nl chua">???</span>')).join(' + ')}</p><p class="cay-phu">Chưa có · <button class="lien" data-sach="${id}">câu đố trong Sách Thuốc</button></p></div>`;
      const lam = c ? `<p><b>Làm từ:</b> ${c.can.map((x) => `<span class="cay-nl ${coNL(x) ? '' : 'chua'}" style="--h:${mauHiem(hiem(x))}">${esc(ten(x))}</span>`).join(' + ')} ${c.lua ? '· cần lửa' : '· không cần lửa'}</p>` : '';
      const mo = !c && n ? `<p><b>Cách có:</b> ${esc(cachMo(n))}</p>` : '';
      const dung = (DUNG[id] || []).length ? `<p><b>Dùng để làm:</b> ${DUNG[id].map((x) => esc(ten(x))).join(', ')}</p>` : '';
      const bh = t && t.bh ? [].concat(t.bh) : [];
      const bhChu = bh.length > 1 ? `<p><b>Biến hình kết hợp:</b> ${bh.length} kiểu cùng lúc</p>` : '';
      const sb = buoc(id);
      return `<div class="cay-the ${co ? 'co' : 'chua-co'}" data-nhom="${nhomCua(id)}" style="--h:${mauHiem(h)}"><div class="cay-dau"><b>${esc(ten(id))}</b>${badge(h)} ${nhan(id)}</div>${lam}${mo}${dung}${bhChu}<p class="cay-phu">${co ? '✓ Đã có' : 'Chưa có'}${sb ? ` · ${sb} bước chế` : ' · nguyên liệu thô'}</p></div>`;
    };
    const sapXep = ids.sort((a, b) => ({ nl: 0, ban: 1, tinh: 2, thuoc: 3 }[nhomCua(a)] - { nl: 0, ban: 1, tinh: 2, thuoc: 3 }[nhomCua(b)]) || hiem(a) - hiem(b));
    const h = moHop(`<h2>Cây chế tạo</h2><p class="phu-de">Nguyên liệu → bán thành phẩm → tinh chất → thuốc. Mọi món hư cấu (KHÔNG CÓ THẬT) chỉ tồn tại trong game. Món sâu nhất cần ${Math.max(...ids.map(buoc))} bước chế. Đã có ${ids.filter(daCo).length}/${ids.length} món.</p>
      <div class="loc-cay" role="group" aria-label="Lọc">${[['tat', 'Tất cả'], ['nl', 'Nguyên liệu'], ['ban', 'Bán thành phẩm'], ['tinh', 'Tinh chất'], ['thuoc', 'Thuốc']].map(([k, c]) => `<button class="nut nho" data-loc="${k}" aria-pressed="${k === locCay}">${c}</button>`).join('')}<label class="chi-chua"><input type="checkbox" id="chiChua" ${chiChua ? 'checked' : ''}> Chỉ món chưa có</label></div>
      <div class="bac-hiem">${DO_HIEM.slice(1).map((d, i) => `<span class="hiem h${i + 1}">${i + 1}. ${d.ten}</span>`).join('')}</div>
      <div class="luoi-cay" id="luoiCay">${sapXep.map(the).join('')}</div>`, 'rong');
    const loc = () => h.querySelectorAll('.cay-the').forEach((el) => { el.hidden = (locCay !== 'tat' && el.dataset.nhom !== locCay) || (chiChua && el.classList.contains('co')); });
    h.querySelectorAll('[data-loc]').forEach((b) => (b.onclick = () => { locCay = b.dataset.loc; h.querySelectorAll('[data-loc]').forEach((x) => x.setAttribute('aria-pressed', x === b)); loc(); }));
    $('chiChua').onchange = (e) => { chiChua = e.target.checked; loc(); };
    h.querySelectorAll('[data-sach]').forEach((b) => (b.onclick = () => { $('manThe').hidden = true; window.SachThuoc.mo(b.dataset.sach); }));
    loc();
  }

  /* ---------- Chợ: đổi Điểm lab, không có tiền thật ---------- */
  function moCho() {
    const ds = NGUYEN_LIEU.filter((n) => n.mo && n.mo.diem);
    const ve = () => {
      const h = moHop(`<h2>Chợ nguyên liệu</h2><p class="phu-de">Đổi bằng <b>Điểm lab</b> kiếm được khi chơi. Không có tiền thật, không mua bán gì. Bạn đang có <b>${P.G.diem}</b> Điểm lab.</p>
        <div class="ds-cho">${ds.map((n) => { const co = MO.has(n.id); return `<div class="cho-o ${co ? 'co' : ''}" style="--h:${mauHiem(n.hiem)}"><div><b>${esc(n.ten)}</b> ${badge(n.hiem)} ${nhan(n.id)}<small>Dùng để làm: ${(DUNG[n.id] || []).map((x) => esc(ten(x))).join(', ') || 'chưa có công thức'}</small></div>${co ? '<span class="da-lam">✓ Đã có</span>' : `<button class="nut nho" data-doi="${n.id}" ${P.G.diem < n.mo.diem ? 'disabled' : ''}>Đổi ${n.mo.diem} điểm</button>`}</div>`; }).join('')}</div>`);
      h.querySelectorAll('[data-doi]').forEach((b) => (b.onclick = () => {
        const n = NLM[b.dataset.doi]; if (!n || MO.has(n.id) || P.G.diem < n.mo.diem) return;
        P.G.diem -= n.mo.diem; P.luu(); P.capNhatSo(); moNL(n.id, 'cho'); if (AmThanh) AmThanh.ting(); ve();
      }));
    };
    ve();
  }

  /* ---------- Liko Ronaldo ---------- */
  let LK = null, dangNoi = false, goId = 0, dangGo = '', dangAn = false, daBatDau = false;
  function logLk(ai, chu) {
    const log = $('tcLog'); if (!log) return;
    const d = document.createElement('div'); d.className = 'tc-dong ' + (ai === 'lk' ? 'lk' : 'ban');
    d.innerHTML = `<b>${ai === 'lk' ? 'Liko Ronaldo' : 'Bạn'}</b><span></span>`; d.querySelector('span').textContent = chu;
    log.appendChild(d); log.scrollTop = log.scrollHeight; while (log.children.length > 40) log.firstChild.remove();
  }
  LuotLoi.dangKy('lk', {
    el: $('likoLoi'),
    tat() { clearInterval(goId); dangGo = ''; if (LK) LK.noi(false); $('likoLoi').classList.remove('hien'); },
    hetChu() { if (!dangGo) return false; clearInterval(goId); $('likoLoiChu').textContent = dangGo; dangGo = ''; LK.noi(false); return true; }
  });
  function noiLiko(chu, bc, o = {}) { // o.cho: lời tự bật, chờ thầy nói xong (js/luot-loi.js)
    if (!LK || (window.Truyen && window.Truyen.likoVang())) return; // cốt truyện: em đang ở với Bá tước, ghế trống
    if (o.log !== false) logLk('lk', chu);
    LuotLoi.noi('lk', () => hienLoiLK(chu, bc, o), o);
  }
  function hienLoiLK(chu, bc, o) {
    LK.bieuCam(bc || LK.bc);
    const b = $('likoLoi'), s = $('likoLoiChu');
    b.classList.add('hien'); clearInterval(goId); s.textContent = ''; dangGo = chu; LK.noi(true);
    let i = 0;
    goId = setInterval(() => { s.textContent = chu.slice(0, ++i); if (i % 2 === 0 && chu[i] !== ' ' && AmThanh) AmThanh.noi(1.7); if (i >= chu.length) { clearInterval(goId); dangGo = ''; LK.noi(false); } }, 24);
    return o.giu || Math.max(4000, chu.length * 70);
  }
  const TU_KHOA = [
    [0, ['ten', 'la ai', 'gioi thieu', 'bao nhieu tuoi', 'tuoi']],
    [1, ['hoc', 'khai cuoc', 'nhap thanh', 'chieu het', 'co vua', 'quan']],
    [2, ['doi', 'an', 'banh', 'keo', 'caramen']],
    [3, ['thay', 'vinh', 'nghiem', 'mang']],
    [4, ['messi', 'ronaldo', 'bong da', 'cau thu', 'siuu']],
    [5, ['danh co', 'choi co', 'van co', 'thach dau']],
    [6, ['so', 'lab', 'no', 'bum', 'khoi']],
    [7, ['chuyen vui', 'ke chuyen', 'cuoi', 'hai huoc', 'dua']],
    [8, ['thuoc', 'uong', 'bien hinh']],
    [9, ['tam biet', 'bye', 'di day', 'hen gap']]
  ];
  function hoiLiko(v, k) {
    k = boDau(k || v);
    logLk('ban', v); D.chatLiko++;
    let bimat = false;
    NHIEM_VU.forEach((n) => { if (n.dk.k === 'tuLiko' && k.includes(n.dk.tu)) { D.tuLiko.add(n.dk.tu); bimat = true; } });
    luuD();
    if (bimat) { setTimeout(() => noiLiko('Suỵt! Bí mật là... em giấu một lọ "Nước mắt cười của Liko" trong cặp, hứng lúc em cười lăn vì thầy kêu meo. Em cho anh, đừng kể với thầy nhé!', 'ngai'), 300); kiemNV(); return; }
    let tot = -1, diem = 0;
    TU_KHOA.forEach(([i, ds]) => { const d = ds.filter((w) => (` ${k} `).includes(` ${w} `) || (w.length > 3 && k.includes(w))).length; if (d > diem) { diem = d; tot = i; } });
    if (tot >= 0) { const c = LIKO_CHUYEN[tot]; setTimeout(() => noiLiko(chon(c.tra), c.bc), 300); }
    else { const c = chon(LIKO_KHAC); setTimeout(() => noiLiko(c.chu, c.bc), 300); }
    kiemNV();
  }
  function dangNoiLiko() { return dangNoi; }
  function chonNguoi(laLiko) {
    dangNoi = laLiko;
    const a = $('tcVinh'), b = $('tcLiko'); if (a) a.setAttribute('aria-pressed', !laLiko); if (b) b.setAttribute('aria-pressed', laLiko);
    const c1 = $('tcChon'), c2 = $('tcChonLk'); if (c1) c1.hidden = laLiko; if (c2) c2.hidden = !laLiko;
    const o = $('tcO'); if (o) { o.placeholder = laLiko ? 'Gõ câu hỏi cho Liko...' : 'Gõ câu hỏi cho thầy...'; o.setAttribute('aria-label', laLiko ? 'Câu hỏi cho Liko' : 'Câu hỏi cho thầy'); }
  }
  const AN_DUOC = ['caramen', 'traChanh', 'suaDong'];
  async function duaLiko(ma) {
    const mon = Phong.TUI.find((t) => t.ma === ma); if (!mon) return;
    if (Phong.phong !== 'gs') Phong.diToi('gs');
    if (dangAn) { P.toast('Liko đang bận "thưởng thức" món trước.'); return; }
    if (window.Truyen && window.Truyen.likoVang()) return;
    if (mon.loai === 'vat') { noiLiko(...ARC1.kyVat[mon.vat].liko); return; }
    const d = Phong.moTa(mon);
    logLk('ban', 'Đưa Liko: ' + d.ten);
    if (mon.loai !== 'mau' && THUOC[mon.thuoc] && THUOC[mon.thuoc].bom) { noiLiko(TRAM.lkBom, 'soHai', { giu: 6000 }); return; }
    if (mon.loai === 'mau') { noiLiko('Không không! Đây là mẫu hóa chất thật, em không uống đâu! Thầy dặn hóa chất thật chỉ người lớn đeo kính, đeo găng mới được đụng.', 'soHai', { giu: 7000 }); return; }
    const t = THUOC[mon.thuoc]; if (!t) return;
    dangAn = true; Phong.xoaTui(mon);
    noiLiko('Ực... ực... ực...', 'an', { log: false, giu: 1400 });
    if (AmThanh) { AmThanh.tom(); setTimeout(() => AmThanh.tom(), 250); }
    await cho(1200);
    D.duaLiko++; D.dsLiko.add(mon.thuoc); if (AN_DUOC.includes(mon.thuoc)) D.duaLikoAn++;
    luuD();
    const ds = t.bh ? [].concat(t.bh) : [];
    const m = Phong.MANH(mon.g);
    if (ds.length) {
      if (AmThanh) AmThanh.no(mon.g > 500 ? 2 : 1);
      let bao = false;
      ds.forEach((b) => LK.bienHinh(b, m.giay + (ds.length > 2 ? 6 : 0), () => { if (!bao) { bao = true; noiLiko('Ơ, hết rồi à? Em muốn biến hình nữa!', 'buon', { cho: true }); } }));
      if (ds.length >= 3) { const k = $('likoKhung'); k.classList.add('sieu-bh'); setTimeout(() => k.classList.remove('sieu-bh'), 2500); }
    }
    const cau = LIKO_THUOC[mon.thuoc] || (ds.length ? chon(LIKO_CHUNG) : 'Hừm, chẳng thấy gì lạ. Anh pha nhầm à?');
    noiLiko(cau, mon.thuoc === 'thatBai' ? 'khoc' : AN_DUOC.includes(mon.thuoc) ? 'an' : ds.length ? 'cuoiLon' : 'nghiNgo', { giu: 6000 });
    if (t.nhan === 'that' && t.that) setTimeout(() => logLk('lk', 'Anh ơi, cái này ngoài đời có thật đấy: ' + t.that), 900);
    setTimeout(() => { dangAn = false; kiemNV(); }, 1800);
  }

  /* ---------- ván cờ nhanh với Liko (oẳn tù tì kiểu cờ, KHÔNG phải luật cờ vua thật) ---------- */
  const NUOC = [
    { id: 'tc', ten: 'Tấn công', bt: '⚔️', thang: 'bay' },
    { id: 'bay', ten: 'Thí quân bẫy', bt: '🪤', thang: 'tt' },
    { id: 'tt', ten: 'Giữ trung tâm', bt: '🏰', thang: 'tc' }
  ];
  function moCo() {
    let hiep = 0, ban = 0, lk = 0;
    if (Phong.phong !== 'gs') Phong.diToi('gs');
    const ve = (kq) => {
      const xong = hiep >= 3;
      const h = moHop(`<h2>Ván cờ nhanh với Liko</h2><p class="phu-de">Trò chơi nhanh cho vui, kiểu oẳn tù tì, <b>không phải luật cờ vua thật</b>. Mỗi hiệp chọn một kế: Tấn công thắng Thí quân bẫy, Thí quân bẫy thắng Giữ trung tâm, Giữ trung tâm thắng Tấn công. Ba hiệp.</p>
        <div class="co-ti"><span>Bạn <b>${ban}</b></span><span>Hiệp ${Math.min(hiep + (xong ? 0 : 1), 3)}/3</span><span>Liko <b>${lk}</b></span></div>
        <div class="co-kq" aria-live="polite">${kq || 'Chọn kế đầu tiên của bạn.'}</div>
        ${xong ? `<p style="text-align:center"><button class="nut" id="coLai">Đánh ván nữa</button></p>` : `<div class="co-chon">${NUOC.map((n) => `<button class="nut" data-nuoc="${n.id}"><span class="bt">${n.bt}</span>${n.ten}</button>`).join('')}</div>`}`, 'co');
      h.querySelectorAll('[data-nuoc]').forEach((b) => (b.onclick = () => {
        const a = NUOC.find((n) => n.id === b.dataset.nuoc), l = chon(NUOC);
        hiep++;
        let chu;
        if (a.id === l.id) { chu = `Cả hai cùng chọn ${a.ten}. Hòa hiệp này!`; noiLiko(chon(['Hừm, anh đọc được ý em à?', 'Giống nhau! Lần sau em đổi kế.']), 'suyNghi', { log: false }); }
        else if (a.thang === l.id) { ban++; chu = `Bạn ${a.ten}, Liko ${l.ten}. Bạn thắng hiệp này!`; noiLiko(chon(['Ui da! Em quên mất kế đấy.', 'Hông chịu đâu! Hiệp sau em gỡ!']), 'buon', { log: false }); }
        else { lk++; chu = `Bạn ${a.ten}, Liko ${l.ten}. Liko thắng hiệp này!`; noiLiko(chon(['Hi hi! Thầy Vinh dạy em kế này đấy!', 'Em thắng rồi! Chiếu tướng!']), 'tuHao', { log: false }); }
        if (hiep >= 3) {
          const kqv = ban > lk ? 'thang' : ban === lk ? 'hoa' : 'thua';
          chu += kqv === 'thang' ? ' <b>Bạn thắng cả ván!</b>' : kqv === 'hoa' ? ' <b>Hòa cả ván.</b>' : ' <b>Liko thắng cả ván.</b>';
          setTimeout(() => noiLiko(kqv === 'thang' ? 'Anh giỏi quá... em sẽ về học thêm khai cuộc. Hu hu.' : kqv === 'hoa' ? 'Hòa! Chơi ván nữa không anh?' : 'Em thắng! Em sẽ khoe với thầy Vinh!', kqv === 'thang' ? 'khoc' : kqv === 'hoa' ? 'vui' : 'tuHao'), 900);
          su('coVua', kqv);
        }
        ve(chu);
      }));
      const cl = $('coLai'); if (cl) cl.onclick = () => { hiep = 0; ban = 0; lk = 0; ve(); };
    };
    ve();
  }

  /* ---------- khởi động (gọi sau khi window.CheTao đã có) ---------- */
  function batDau() {
    const k = $('likoKhung');
    if (k && typeof Liko !== 'undefined') {
      LK = Liko.tao(k, { ghi: (bc) => { if (!D.bcLiko.has(bc)) { D.bcLiko.add(bc); luuD(); if (daBatDau) kiemNV(); } } });
      k.addEventListener('click', () => {
        D.chatLiko++; luuD();
        const c = chon(LIKO_CHUYEN.slice(0, 9));
        noiLiko(chon(c.tra), c.bc); kiemNV();
      });
    }
    const box = $('tcChonLk');
    if (box) {
      box.innerHTML = LIKO_CHUYEN.map((c, i) => `<button class="nut nho" data-lk="${i}">${esc(c.hoi)}</button>`).join('');
      box.querySelectorAll('[data-lk]').forEach((b) => (b.onclick = () => { const c = LIKO_CHUYEN[+b.dataset.lk]; logLk('ban', c.hoi); D.chatLiko++; luuD(); setTimeout(() => noiLiko(chon(c.tra), c.bc), 300); kiemNV(); }));
    }
    if ($('tcVinh')) $('tcVinh').onclick = () => chonNguoi(false);
    if ($('tcLiko')) $('tcLiko').onclick = () => { chonNguoi(true); if (!LK) return; noiLiko(chon(['Anh muốn hỏi em gì ạ?', 'Liko nghe đây!', 'Hỏi nhanh nhé, em đang nghĩ nước cờ.']), 'vui', { log: false }); };
    ['nCo', 'banCoLk'].forEach((id) => { const e = $(id); if (e) e.onclick = moCo; });
    if ($('nNV')) $('nNV').onclick = moNhiemVu;
    if ($('nCay')) $('nCay').onclick = moCay;
    if ($('nCho')) $('nCho').onclick = moCho;
    daBatDau = true;
    kiemMo(); kiemNV();
    Phong.veNguyenLieu(); Phong.veTui();
  }

  return { coNL, moNL, cachMo, su, kiemMo, kiemNV, duaLiko, hoiLiko, dangNoiLiko, moNhiemVu, moCay, moCho, moCo, batDau, noiLiko, get LK() { return LK; }, tienDo, D, NV, MO };
})();
window.CheTao.batDau();
