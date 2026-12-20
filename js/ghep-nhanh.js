/* PHÒNG HÓA BÙM! — BÀN GHÉP NHANH (gói 2, nạp sau sach-thuoc.js)
   window.GhepNhanh = { ghep(idA, idB), cheDo }
   Trong Tủ nguyên liệu của Xưởng: kéo lọ A thả lên lọ B (chuột), hoặc chạm A rồi chạm B (điện thoại) là ra món ngay.
   Chỉ áp cho công thức đúng 2 nguyên liệu và không lửa (đọc thẳng CONG_THUC, không đổi dữ liệu).
   - Ghép sai: khói xì, hai lọ bật về chỗ cũ, không mất gì.
   - Cặp đúng nhưng cần lửa: hai lọ rung và hiện biểu tượng nồi.
   - Thuốc bậc còn niêm phong (SachThuoc.khoa): bật về kèm dấu sáp.
   - Món lạ (MON_LA, du-lieu-7.js): món hài không có trong sách, thầy hoặc Liko phản ứng.
   Chế độ chạm (Ghép / Nồi) lưu ở phb:gn-che-do. Thuốc ra vẫn đi qua Phong.raThuoc / Phong.raVat như nồi. */
window.GhepNhanh = (() => {
  const $ = (id) => document.getElementById(id);
  const P = window.__phb;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const chon1 = (a) => a[Math.floor(Math.random() * a.length)];
  const giam = matchMedia('(prefers-reduced-motion: reduce)');
  const am = (k, ...a) => { try { if (typeof AmThanh !== 'undefined' && AmThanh[k]) AmThanh[k](...a); } catch (e) { /* bỏ qua */ } };
  const NL = Phong.NL;
  const cho = (ms) => new Promise((r) => setTimeout(r, ms));
  const SAI = ['Xì... chỉ ra một làn khói. Hai lọ này không hợp nhau.', 'Phụt! Không có gì xảy ra, trừ mùi hơi lạ.', 'Hai lọ nhìn nhau rồi quay đi. Thử cặp khác nhé.', 'Khói xì nhỏ. Không mất gì, cứ thử tiếp!'];

  const lopKho = $('khoXuong'); if (!lopKho) return null;
  let cheDo = (() => { try { return JSON.parse(localStorage.getItem('phb:gn-che-do')) || 'ghep'; } catch (e) { return 'ghep'; } })();
  let chon = null, ban = false;

  /* ---------- bàn ghép trên đầu tủ ---------- */
  const banEl = document.createElement('div'); banEl.className = 'gn-ban'; banEl.setAttribute('role', 'group'); banEl.setAttribute('aria-label', 'Bàn ghép nhanh');
  banEl.innerHTML = `<div class="gn-che-do" role="group" aria-label="Chạm vào lọ để"><button type="button" data-gn-cd="ghep">Ghép nhanh</button><button type="button" data-gn-cd="noi">Cho vào nồi</button></div>
<div class="gn-mat" aria-hidden="true"><span class="gn-khe" id="gnA"></span><b class="gn-dau">+</b><span class="gn-khe" id="gnB"></span><b class="gn-dau">=</b><span class="gn-khe gn-ra" id="gnRa"></span></div>
<div class="gn-loi" id="gnLoi" aria-live="polite"></div><button type="button" class="nut nho gn-sach" id="gnSach"><i class="ic" data-ic="cuon" aria-hidden="true"></i> Sách Thuốc</button>`;
  lopKho.querySelector('.kho-than').prepend(banEl);
  const phu = lopKho.querySelector('.kho-bang small');
  $('gnSach').onclick = () => window.SachThuoc && window.SachThuoc.mo();
  banEl.querySelector('.gn-che-do').onclick = (e) => { const b = e.target.closest('[data-gn-cd]'); if (b) datCheDo(b.dataset.gnCd); };
  function datCheDo(k) {
    cheDo = k; try { localStorage.setItem('phb:gn-che-do', JSON.stringify(k)); } catch (e) { /* bỏ qua */ }
    banEl.querySelectorAll('[data-gn-cd]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.gnCd === k)));
    lopKho.classList.toggle('gn-ghep', k === 'ghep');
    boChon();
    phu.textContent = k === 'ghep' ? 'Ghép nhanh: chạm lọ này rồi chạm lọ kia (hoặc kéo lọ thả lên lọ). Món cần lửa thì dùng nồi.' : 'Bấm nguyên liệu để cho vào nồi. Kéo lọ thả lên lọ khác vẫn ghép nhanh được.';
    loi(k === 'ghep' ? 'Chọn hai lọ để ghép. Ghép sai không mất gì.' : 'Đang ở chế độ nồi: chạm lọ để cho vào nồi.');
  }
  const loi = (html) => { $('gnLoi').innerHTML = html; };
  const kheNL = (id) => { const n = NL[id]; return n ? `<span class="nl-hinh h-${n.hinh}" style="--m:${n.mau}"></span><small>${esc(n.ten)}</small>` : ''; };
  const nut = (id) => document.querySelector(`#xNL .nl[data-nl="${CSS.escape(id)}"]`);
  function boChon() { chon = null; document.querySelectorAll('#xNL .gn-chon').forEach((e) => e.classList.remove('gn-chon')); $('gnA').innerHTML = ''; $('gnB').innerHTML = ''; }

  /* ---------- chạm hai lần (bắt trước onclick cũ của nút) ---------- */
  $('xNL').addEventListener('click', (e) => {
    if (cheDo !== 'ghep') return;
    const b = e.target.closest('.nl'); if (!b) return;
    e.stopPropagation(); e.preventDefault();
    if (b.dataset.vuaKeo || ban) return;
    const id = b.dataset.nl;
    if (!chon) { chon = id; b.classList.add('gn-chon'); $('gnA').innerHTML = kheNL(id); $('gnB').innerHTML = ''; $('gnRa').innerHTML = ''; $('gnRa').className = 'gn-khe gn-ra'; loi(`Đã chọn <b>${esc(NL[id].ten)}</b>. Chạm lọ thứ hai để ghép, chạm lại để bỏ.`); am('bop'); return; }
    if (chon === id) { boChon(); loi('Đã bỏ chọn.'); return; }
    ghep(chon, id);
  }, true);

  /* ---------- hoạt ảnh ---------- */
  function tam(el) { const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }
  async function bay(a, b, kieu, mau) {
    const dich = tam($('gnRa'));
    if (giam.matches) { if (kieu !== 'dung') [a, b].forEach((e) => e && rung(e)); return; }
    const bong = [a, b].filter(Boolean).map((el) => {
      const h = el.querySelector('.nl-hinh'), r = h.getBoundingClientRect();
      const g = h.cloneNode(true); g.classList.add('gn-bong');
      Object.assign(g.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' });
      document.body.appendChild(g);
      return { g, dx: dich.x - (r.left + r.width / 2), dy: dich.y - (r.top + r.height / 2) };
    });
    if (kieu === 'dung') {
      await Promise.all(bong.map(({ g, dx, dy }) => g.animate([{ transform: 'none' }, { transform: `translate(${dx}px,${dy}px) scale(.55) rotate(200deg)`, opacity: .6 }], { duration: 420, easing: 'cubic-bezier(.5,0,.9,.5)' }).finished.catch(() => {})));
      bong.forEach(({ g }) => g.remove());
      const x = document.createElement('div'); x.className = 'gn-xoay'; x.style.setProperty('--m', mau || '#fff'); Object.assign(x.style, { left: dich.x + 'px', top: dich.y + 'px' });
      document.body.appendChild(x); am('xeo', 0.5);
      await x.animate([{ transform: 'translate(-50%,-50%) scale(.2) rotate(0)', opacity: 0 }, { opacity: 1, offset: .35 }, { transform: 'translate(-50%,-50%) scale(1.5) rotate(540deg)', opacity: 0 }], { duration: 640, easing: 'ease-out' }).finished.catch(() => {});
      x.remove();
    } else {
      await Promise.all(bong.map(({ g, dx, dy }) => g.animate([{ transform: 'none' }, { transform: `translate(${dx * 0.42}px,${dy * 0.42}px) scale(.8)`, offset: .45 }, { transform: 'none' }], { duration: 620, easing: 'ease-in-out' }).finished.catch(() => {})));
      bong.forEach(({ g }) => g.remove());
      [a, b].forEach((e) => e && rung(e));
    }
  }
  function khoi(kieu) {
    const d = tam($('gnRa')), k = document.createElement('div'); k.className = 'gn-khoi' + (kieu ? ' ' + kieu : '');
    Object.assign(k.style, { left: d.x + 'px', top: d.y + 'px' }); document.body.appendChild(k);
    setTimeout(() => k.remove(), 900);
  }
  function rung(el) { el.classList.remove('gn-rung'); void el.offsetWidth; el.classList.add('gn-rung'); setTimeout(() => el.classList.remove('gn-rung'), 600); }
  function nay(el) { el.classList.remove('gn-nay'); void el.offsetWidth; el.classList.add('gn-nay'); }

  /* ---------- luật ghép ---------- */
  async function ghep(a, b) {
    if (ban || !NL[a] || !NL[b]) return;
    if (a === b) { boChon(); return; }
    ban = true;
    const elA = nut(a), elB = nut(b);
    document.querySelectorAll('#xNL .gn-chon').forEach((e) => e.classList.remove('gn-chon'));
    $('gnA').innerHTML = kheNL(a); $('gnB').innerHTML = kheNL(b);
    const ra = $('gnRa'); ra.className = 'gn-khe gn-ra'; ra.innerHTML = '';
    const hai = (c) => c.can.length === 2 && c.can.includes(a) && c.can.includes(b);
    const ct = CONG_THUC.find((c) => hai(c) && !c.lua) || CONG_THUC.find((c) => hai(c) && c.lua);
    const la = MON_LA.find((m) => m.can.includes(a) && m.can.includes(b));
    try {
      if (ct && !ct.lua) {
        const kh = ct.thuoc && window.SachThuoc ? window.SachThuoc.khoa(ct.thuoc) : null;
        if (kh) {
          await bay(elA, elB, 'niem'); khoi('sap'); am('sai');
          ra.innerHTML = '<span class="gn-sap" aria-hidden="true"></span>'; nay(ra);
          loi(`<b>Niêm phong!</b> ${esc(kh.loi)}`);
          return;
        }
        const mon = ct.thuoc ? THUOC[ct.thuoc] : NL[ct.vat];
        await bay(elA, elB, 'dung', mon.mau);
        if (ct.vat) {
          const moi = Phong.raVat(ct.vat);
          ra.innerHTML = kheNL(ct.vat); nay(ra); am('leng', 8);
          loi(`${moi ? '<b>Chế được nguyên liệu mới!</b> ' : ''}<b>${esc(mon.ten)}</b> <span class="hiem h${mon.hiem}">${DO_HIEM[mon.hiem].ten}</span> <span class="nhan-kt">KHÔNG CÓ THẬT</span> · ${mon.tang === 3 ? 'tinh chất' : 'bán thành phẩm'}, từ giờ dùng mãi trong tủ.`);
        } else {
          const g = Math.round(Phong.gramMacDinh('xuong') * 2 * 10) / 10;
          ra.innerHTML = window.SachThuoc ? window.SachThuoc.chaiSVG(ct.thuoc) : Phong.chaiHTML(mon.mau); nay(ra); am('leng', 8);
          const moi = Phong.raThuoc(ct.thuoc, g, { nhanh: true });
          loi(`${moi ? '<b>Trang mới!</b> ' : ''}<b>${esc(mon.ten)}</b> <span class="hiem h${mon.hiem || 1}">${DO_HIEM[mon.hiem || 1].ten}</span> ${mon.nhan === 'that' ? '<span class="nhan-ct">CÓ THẬT</span>' : '<span class="nhan-kt">KHÔNG CÓ THẬT</span>'} · ${g} g, đã vào túi đồ.`);
        }
        return;
      }
      if (ct && ct.lua) {
        [elA, elB].forEach((e) => e && rung(e)); am('bop');
        ra.innerHTML = '<i class="ic" data-ic="noi" aria-hidden="true"></i>'; ra.classList.add('gn-noi'); nay(ra);
        loi('<b>Cặp này cần lửa!</b> Cho cả hai vào nồi, bật lửa, khuấy 3 vòng rồi múc ra chai.');
        return;
      }
      if (la) {
        await bay(elA, elB, 'dung', la.mau);
        const moi = window.SachThuoc ? window.SachThuoc.ghiLa(la.id) : true;
        ra.innerHTML = `<span class="chai-thuoc" style="--m:${la.mau}"></span>`; ra.classList.add('gn-la'); nay(ra); am(moi ? 'khamPha' : 'ting');
        const ai = la.ai === 'liko' ? 'Liko' : 'Thầy Vinh';
        loi(`<b>${moi ? 'Món lạ mới: ' : 'Món lạ: '}${esc(la.ten)}</b> <span class="nhan-kt">KHÔNG CÓ THẬT</span> · không có trong sách.<span class="gn-noi-ai"><b>${ai}:</b> “${esc(la.noi)}”</span>`);
        if (la.ai === 'liko' && window.CheTao && window.CheTao.LK) { try { window.CheTao.LK.bieuCam(la.bc); } catch (e) { /* bỏ qua */ } }
        return;
      }
      await bay(elA, elB, 'sai'); khoi(); am('phut');
      ra.innerHTML = '<span class="gn-x" aria-hidden="true">×</span>'; nay(ra);
      loi(chon1(SAI));
    } finally {
      chon = null; ban = false;
    }
  }

  datCheDo(cheDo);
  return { ghep, get cheDo() { return cheDo; }, datCheDo };
})();
