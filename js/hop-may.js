// Rương Hộp Máy trên bàn thầy (nạp cuối, sau che-tao.js).
// Rương 2D cũ kỹ trong Phòng thầy; bấm vào thì nắp bật, ánh sáng trào ra rồi mở Hộp Máy (hop-may/hop_may.html)
// trong một khung riêng phủ cả màn hình. Hộp Máy là trang tự chạy, không dùng chung biến hay CSS với game.
// Đóng hộp thì khung về trang trắng để Hộp Máy ngừng vẽ 3D (đỡ tốn máy). Lưu: phb:hop-may (đã mở lần nào chưa).
window.HopMay = (() => {
  const $ = (id) => document.getElementById(id);
  const KHOA = 'phb:hop-may', DUONG = 'hop-may/hop_may.html';
  const daMo = () => { try { return localStorage.getItem(KHOA) === '1'; } catch (e) { return false; } };
  const ghiDaMo = () => { try { localStorage.setItem(KHOA, '1'); } catch (e) { /* không lưu được thì thôi */ } };
  const giam = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  const san = $('sanGS'); if (!san) return {};
  const nut = document.createElement('button');
  nut.className = 'hm-ruong'; nut.id = 'hmRuong'; nut.type = 'button';
  nut.title = 'Chiếc rương cũ của thầy: bấm để mở';
  nut.setAttribute('aria-label', 'Mở Hộp Máy: chiếc rương cũ trên bàn thầy');
  nut.innerHTML = `<svg viewBox="0 0 140 110" aria-hidden="true">
    <defs>
      <linearGradient id="hmGGo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a4a26"/><stop offset=".55" stop-color="#5a3318"/><stop offset="1" stop-color="#3a1f0e"/></linearGradient>
      <linearGradient id="hmGDong" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9a25a"/><stop offset="1" stop-color="#6e5226"/></linearGradient>
      <radialGradient id="hmGQuang" cx=".5" cy="1" r=".9"><stop offset="0" stop-color="#bff8ec"/><stop offset=".35" stop-color="rgba(98,232,207,.75)"/><stop offset="1" stop-color="rgba(98,232,207,0)"/></radialGradient>
    </defs>
    <path class="hm-tia" d="M30 52 L4 0 H136 L110 52 Z" fill="url(#hmGQuang)"/>
    <ellipse cx="70" cy="104" rx="60" ry="5" fill="rgba(0,0,0,.45)"/>
    <g class="hm-than">
      <rect x="14" y="52" width="112" height="50" rx="3" fill="url(#hmGGo)" stroke="#1e0e05" stroke-width="2.5"/>
      <path d="M16 66h108M16 82h108" stroke="#2a1508" stroke-width="1.4" opacity=".7"/>
      <path d="M24 60q20 3 40-1M70 74q24 3 46 0M22 92q30 2 52-2" stroke="#9a6a3a" stroke-width="1" fill="none" opacity=".55"/>
      <path d="M96 88l10 6M40 70l6-4" stroke="#1e0e05" stroke-width="1.2" opacity=".6"/>
      <path d="M14 55v-3h10v10h-3v-7Z M126 55v-3h-10v10h3v-7Z M14 99v3h10v-10h-3v7Z M126 99v3h-10v-10h3v7Z" fill="url(#hmGDong)" stroke="#3a2610" stroke-width="1"/>
      <rect x="61" y="56" width="18" height="20" rx="2" fill="url(#hmGDong)" stroke="#3a2610" stroke-width="1.4"/>
      <path d="M66 62a4 4 0 1 1 8 0v4h-8Z" fill="#2a1a0c"/>
      <circle cx="64" cy="72" r="1.6" fill="#7a8a5a" opacity=".8"/><circle cx="76" cy="58" r="1.3" fill="#7a8a5a" opacity=".7"/>
    </g>
    <g class="hm-nap">
      <path d="M12 52 V40 Q12 24 70 22 Q128 24 128 40 V52 Z" fill="url(#hmGGo)" stroke="#1e0e05" stroke-width="2.5"/>
      <path d="M12 46h116" stroke="url(#hmGDong)" stroke-width="4"/>
      <path d="M40 24v26M100 24v26" stroke="url(#hmGDong)" stroke-width="3.5"/>
      <g class="hm-van" fill="none" stroke="#62e8cf" stroke-width="1.3" stroke-linecap="round">
        <circle cx="70" cy="35" r="8"/><circle cx="70" cy="35" r="3.2"/>
        <path d="M70 25v-2M70 45v2M60 35h-2M80 35h2"/>
        <path d="M50 30l4 6-4 6M90 30l-4 6 4 6"/>
        <path d="M22 36q4-5 8 0t8 0M102 36q4-5 8 0t8 0"/>
      </g>
    </g>
  </svg><span>Hộp Máy</span>`;
  san.appendChild(nut);

  const man = document.createElement('div');
  man.className = 'hm-man'; man.id = 'hmMan'; man.hidden = true;
  man.setAttribute('role', 'dialog'); man.setAttribute('aria-modal', 'true'); man.setAttribute('aria-label', 'Hộp Máy');
  man.innerHTML = '<div class="hm-sang" aria-hidden="true"></div><iframe class="hm-khung" title="Hộp Máy: mười cỗ máy trong rương gỗ" src="about:blank"></iframe><div class="hm-thanh"><button class="nut hm-dong" id="hmDong" type="button">← Đóng hộp</button><b>Hộp Máy</b></div>';
  document.body.appendChild(man);
  const khung = man.querySelector('iframe');
  let dangMo = false;

  function thoaiLanDau(xong) {
    if (typeof Phong !== 'undefined' && Phong.noiGS) Phong.noiGS('Đừng nhìn vẻ ngoài cũ kỹ. Ông ngoại tôi bảo trong rương này nhốt mười cỗ máy, và chúng chỉ chịu chạy cho người tò mò.', 'ngai', { giu: 5200 });
    setTimeout(() => { if (window.CheTao && CheTao.noiLiko && CheTao.LK) CheTao.noiLiko('Ơ ơ, cho em xem với! Em chưa thấy thầy mở cái rương đó bao giờ!', 'ngacNhien', { giu: 3800 }); }, 1500);
    setTimeout(xong, giam() ? 1200 : 3200);
  }
  function mo() {
    if (dangMo) return; dangMo = true;
    const tiep = () => {
      nut.classList.add('mo');
      setTimeout(() => {
        khung.src = DUONG; man.hidden = false;
        requestAnimationFrame(() => man.classList.add('hien'));
        $('hmDong').focus();
      }, giam() ? 0 : 650);
    };
    if (!daMo()) { ghiDaMo(); thoaiLanDau(tiep); } else tiep();
  }
  function dong() {
    if (!dangMo || man.hidden) return;
    man.classList.remove('hien');
    setTimeout(() => { man.hidden = true; khung.src = 'about:blank'; nut.classList.remove('mo'); dangMo = false; nut.focus(); }, giam() ? 0 : 350);
  }
  nut.addEventListener('click', mo);
  $('hmDong').addEventListener('click', dong);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !man.hidden) dong(); });
  return { mo, dong, get dangMo() { return dangMo; } };
})();
