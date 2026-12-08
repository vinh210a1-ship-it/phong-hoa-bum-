/* PHÒNG HÓA BÙM! — LỚP ÁO (đợt 5)
   1) Bộ biểu tượng nét mảnh kiểu khắc đồng thay cho chữ: viết <i class="ic" data-ic="tên"></i> ở bất cứ đâu,
      kể cả HTML do JS vẽ sau, vì biểu tượng là mặt nạ CSS (không cần JS chạy lại).
   2) Hoa văn góc khung cho sân khấu từng phòng.
   3) Hiệu ứng chuyển phòng: lab = trang giấy lật đi, xưởng = phụt khói, phòng thầy = hai cánh cửa gỗ mở + chuông.
   Màu từng phòng nằm ở ao.css (html[data-canh]; không dùng data-phong vì phong.js gắn sự kiện cho mọi [data-phong]). phong.js gọi Ao.vao(p) khi đổi phòng. */
window.Ao = (() => {
  const $ = (id) => document.getElementById(id);
  const giamChuyenDong = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 1. biểu tượng (khung 24 × 24, nét 1,6) ---------- */
  const IC = {
    binh: '<path d="M9.5 3h5M10.5 3v6.2L5.6 17.6A2.3 2.3 0 0 0 7.6 21h8.8a2.3 2.3 0 0 0 2-3.4l-4.9-8.4V3"/><path d="M7.4 15.4h9.2" stroke-width="1.1"/><circle cx="11" cy="18.2" r=".7"/><circle cx="13.8" cy="17.4" r="1"/>',
    binhCau: '<path d="M10.3 3h3.4M10.8 3v5.3a6.7 6.7 0 1 0 2.4 0V3"/><path d="M6 15.6c2.1-1 4 1 6 0s3.9-1 6 0" stroke-width="1.1"/>',
    xu: '<circle cx="12" cy="12" r="8.6"/><circle cx="12" cy="12" r="6.3" stroke-width=".8"/><path d="M12 8.1l1.16 2.36 2.6.38-1.88 1.84.44 2.6L12 14.06l-2.32 1.22.44-2.6-1.88-1.84 2.6-.38z" stroke-width="1.1"/>',
    lua: '<path d="M12 21.2c-3.7 0-6.2-2.6-6.2-5.9 0-3.4 2.6-5.1 3.6-7.8.6 1.7 1.5 2.7 2.5 3.1-.1-3.2 1.1-6 3.4-8 .1 3.1 1.6 4.9 2.6 6.4 1 1.5 1.4 2.9 1.4 4.4 0 4.6-3.3 7.8-7.3 7.8z"/><path d="M12 21.2c-1.6 0-2.7-1.1-2.7-2.6 0-1.7 1.3-2.6 2.1-3.9.9 1.3 2.5 2.1 2.5 3.9 0 1.5-.8 2.6-1.9 2.6z" stroke-width="1.1"/>',
    mang: '<path d="M4 4.6h16v11.2h-8.4l-4.8 3.8v-3.8H4z"/><path d="M12 7.6v4.3M12 13.7v.1"/>',
    so: '<path d="M12 6.4C10 4.9 7 4.4 3.6 4.9v13.4c3.4-.5 6.4 0 8.4 1.5 2-1.5 5-2 8.4-1.5V4.9C17 4.4 14 4.9 12 6.4zM12 6.4v13.4"/><path d="M6 8.6c1.6-.2 3 0 4 .5M6 11.6c1.6-.2 3 0 4 .5M14 9.1c1-.5 2.4-.7 4-.5M14 12.1c1-.5 2.4-.7 4-.5" stroke-width="1"/>',
    mat: '<circle cx="12" cy="12" r="8.6"/><path d="M8.7 9.8c.6-.8 1.6-.8 2.2 0M13.1 9.8c.6-.8 1.6-.8 2.2 0"/><path d="M8.3 13.8c1.9 2.6 5.5 2.6 7.4 0"/>',
    cuon: '<path d="M8 4.2h9.6a2 2 0 0 1 2 2V18"/><path d="M4.4 6.4a2.2 2.2 0 0 1 4.4 0v12.2a2 2 0 0 0 2 2h8.6a2 2 0 0 0 0-4H11"/><path d="M4.4 6.4v1.4h4.4"/><path d="M11.4 8.6h5.4M11.4 11.6h5.4" stroke-width="1.1"/>',
    cay: '<path d="M12 21v-7.2M12 13.8L6.4 9.4M12 13.8l5.6-4.4M12 13.8V7.4"/><circle cx="12" cy="5.4" r="2"/><circle cx="5.4" cy="8" r="2"/><circle cx="18.6" cy="8" r="2"/><path d="M8.4 21h7.2"/>',
    can: '<path d="M12 4.4v15.4M8.4 20h7.2M4.4 7.4h15.2"/><circle cx="12" cy="3.6" r=".9"/><path d="M4.4 7.4L2 13h4.8zM19.6 7.4L17.2 13H22z"/><path d="M2 13a2.4 2 0 0 0 4.8 0M17.2 13a2.4 2 0 0 0 4.8 0"/>',
    loa: '<path d="M4 9.2h3.6L12.4 5v14l-4.8-4.2H4z"/><path d="M15.6 9.2c1.4 1.5 1.4 4.1 0 5.6M18.2 6.6c2.8 2.9 2.8 7.9 0 10.8"/>',
    loaTat: '<path d="M4 9.2h3.6L12.4 5v14l-4.8-4.2H4z"/><path d="M15.8 9.6l5 5M20.8 9.6l-5 5"/>',
    denKhi: '<path d="M8.4 21h7.2M10.2 21l.8-7.4h2l.8 7.4"/><path d="M12 11.7c-1.8 0-3.1-1.2-3.1-2.9 0-2 2-3.1 3.1-5.6 1.1 2.5 3.1 3.6 3.1 5.6 0 1.7-1.3 2.9-3.1 2.9z"/>',
    qua: '<path d="M6.4 20.6l1.9-10.4h7.4l1.9 10.4z"/><path d="M9.9 10.2V8.7a2.1 2.1 0 0 1 4.2 0v1.5"/><path d="M10.4 15.6h3.2" stroke-width="1.1"/>',
    bongDen: '<path d="M9.2 17.6h5.6M10 20.6h4M12 3.4a6 6 0 0 0-3.6 10.8c.6.5.8 1.2.8 2v.4h5.6v-.4c0-.8.2-1.5.8-2A6 6 0 0 0 12 3.4z"/>',
    dongHoCat: '<path d="M7 3.5h10M7 20.5h10M8 3.5v1.8c0 3 4 4.6 4 6.7s-4 3.7-4 6.7v1.8M16 3.5v1.8c0 3-4 4.6-4 6.7s4 3.7 4 6.7v1.8"/><path d="M10.2 18.4h3.6" stroke-width="1.1"/>',
    thung: '<path d="M4.5 7h15M9.6 7V4.8h4.8V7M6.4 7l1 13.2h9.2l1-13.2"/><path d="M10 10.6v6.4M14 10.6v6.4" stroke-width="1.1"/>',
    tui: '<path d="M5 9.4h14l-1.1 10.8H6.1z"/><path d="M9 9.4V7.4a3 3 0 0 1 6 0v2"/><path d="M9.8 13.4h4.4" stroke-width="1.1"/>',
    cua: '<path d="M6.5 20.6V3.8h11v16.8M4.4 20.6h15.2"/><path d="M14.6 12.4v.1" stroke-width="2.4"/>',
    ma: '<path d="M7.4 20.6h9.4"/><path d="M8.8 20.6c.1-2.6 1.3-4.5 3.1-6.1-1.8-.2-3.4.6-4.4 1.8l-1.7-1.5C6.6 11.1 8.4 8.4 11 7l-.3-2.5 2 1.4c3.5.4 5.3 3.7 4.8 7.7-.3 2.6-.9 4.4-.9 7"/><circle cx="12.7" cy="9.4" r=".7"/>',
    muoi: '<path d="M17.6 3.4l-5.2 9.7"/><path d="M12.4 13.1c-1.6-.9-3.8-.2-4.7 1.5-1 2 0 4.3 2 5.1 2 .8 4.2-.2 4.7-2.1.5-1.7-.4-3.6-2-4.5z"/>',
    noi: '<path d="M4.4 10.6h15.2M5.6 10.6c0 5.2 2.8 8.6 6.4 8.6s6.4-3.4 6.4-8.6"/><path d="M8 19l-1 2M16 19l1 2"/><path d="M9 7.6c-.9-.9.1-1.9 0-2.9M12 7.6c-.9-.9.1-1.9 0-2.9M15 7.6c-.9-.9.1-1.9 0-2.9" stroke-width="1.1"/>',
    thienCau: '<circle cx="12" cy="12.4" r="7.4"/><ellipse cx="12" cy="12.4" rx="7.4" ry="2.7" transform="rotate(-24 12 12.4)"/><path d="M12 5v14.8" stroke-width="1"/><path d="M19.4 2.6l.55 1.25 1.25.55-1.25.55-.55 1.25-.55-1.25-1.25-.55 1.25-.55z" stroke-width="1"/>',
    canhBao: '<path d="M12 3.6l9.2 16.2H2.8z"/><path d="M12 9.6v4.6M12 16.9v.1"/>',
    no: '<path d="M12 2.8l1.9 5.1 5.2-2.1-2.6 4.8 5 2-5.2 1 1.1 5.3-4.9-3-4.9 3 1.1-5.3-5.2-1 5-2-2.6-4.8 5.2 2.1z"/>',
    mau: '<path d="M9.6 4.4l6.6 14.2H3z"/><path d="M12.4 10.4l8.4-2.6M13.4 12.6h7.8M14.2 14.8l6.8 2.4" stroke-width="1.1"/>',
    bot: '<circle cx="8.6" cy="15" r="4.2"/><circle cx="16" cy="8.8" r="3"/><circle cx="16.8" cy="17" r="2"/><circle cx="8.2" cy="6.4" r="1.6"/>',
    em: '<path d="M3.4 11.6c2.6-2 5.4-2 8 0s5.4 2 8 0"/><path d="M5.4 16.4h13.2" stroke-width="1.1"/>',
    khoa: '<rect x="5.4" y="10.4" width="13.2" height="10" rx="1.6"/><path d="M8.4 10.4V7.8a3.6 3.6 0 0 1 7.2 0v2.6"/><path d="M12 14.2v2.4" stroke-width="1.1"/>',
    sao: '<path d="M12 3.2l2.4 6.4 6.4 2.4-6.4 2.4-2.4 6.4-2.4-6.4-6.4-2.4 6.4-2.4z"/>',
    thayVinh: '<circle cx="12" cy="8.4" r="4.2"/><path d="M4.6 20.6c.8-4 3.6-6.2 7.4-6.2s6.6 2.2 7.4 6.2"/><path d="M9.6 8.2h1.8M12.6 8.2h1.8" stroke-width="1.1"/>',
    gui: '<path d="M4 12l16-7.4-5 15.4-3.4-6.6z"/><path d="M11.6 13.4L20 4.6" stroke-width="1.1"/>',
    tay: '<path d="M7.6 12.4V6.6a1.4 1.4 0 0 1 2.8 0v4.6V4.8a1.4 1.4 0 0 1 2.8 0v6.4V6a1.4 1.4 0 0 1 2.8 0v6.8"/><path d="M16 9.4a1.4 1.4 0 0 1 2.8 0v4.8c0 3.8-2.6 6.6-6.4 6.6-2.6 0-4.4-1.2-5.6-3.4L4.6 13a1.4 1.4 0 0 1 2.4-1.4l.6 1"/>',
    // gói 1: bản đồ Sphaera Chemica và 12 vùng kiến thức
    banDo: '<circle cx="12" cy="12" r="8.8"/><circle cx="12" cy="12" r="6.4" stroke-width=".8" stroke-dasharray="1.4 1.7"/><path d="M12 4.6l1.7 5.7 5.7 1.7-5.7 1.7L12 19.4l-1.7-5.7L4.6 12l5.7-1.7z" stroke-width="1.2"/>',
    hoi: '<circle cx="12" cy="12" r="8.8"/><path d="M9.3 9.4a2.8 2.8 0 1 1 3.9 2.6c-.8.4-1.2 1-1.2 1.9v.6"/><path d="M12 17v.1" stroke-width="2.2"/>',
    manh: '<path d="M4 8h3.4a2.3 2.3 0 1 1 4.2 0H16v3.4a2.3 2.3 0 1 1 0 4.2V20H4z"/>',
    kiem: '<path d="M7.6 3.6L12 2l4.4 1.6v4.8L12 10 7.6 8.4z"/><path d="M7.6 3.6L12 5.2l4.4-1.6M12 5.2V10" stroke-width="1.1"/><path d="M5.6 12.8l-1.2-1.6M18.4 12.8l1.2-1.6" stroke-width="1.1"/><path d="M2.6 16c1.6-1.2 3.1-1.2 4.7 0s3.1 1.2 4.7 0 3.1-1.2 4.7 0 3.1 1.2 4.7 0M4.4 20c1.3-1 2.6-1 3.9 0s2.6 1 3.9 0 2.6-1 3.9 0" />',
    ph: '<path d="M12 3c3.3 4.2 6 7.4 6 10.9a6 6 0 0 1-12 0C6 10.4 8.7 7.2 12 3z"/><path d="M6.3 13.6h11.4" stroke-width="1.1"/><path d="M9.2 16.8h.1M12 18.2h.1M14.8 16.8h.1" stroke-width="1.9"/>',
    nhietKe: '<path d="M10 14.4V5.2a2 2 0 0 1 4 0v9.2a4.2 4.2 0 1 1-4 0z"/><path d="M12 9v8.4" stroke-width="2.2"/><path d="M16.6 6h2.6M16.6 9h2.6M16.6 12h1.6" stroke-width="1.1"/>',
    xucTac: '<path d="M2.6 18.6h3.2c2.6 0 3.2-12.6 6.2-12.6s3.6 12.6 6.2 12.6h3.2"/><path d="M5.8 18.6c2.2 0 3.4-5.6 6.2-5.6s4 5.6 6.2 5.6" stroke-dasharray="1.6 2" stroke-width="1.2"/><path d="M2.6 21.4h18.8" stroke-width="1"/>',
    electron: '<circle cx="5.6" cy="14.6" r="3.4"/><circle cx="18.4" cy="14.6" r="3.4"/><path d="M8.2 10.8c2.2-2.8 5.4-2.8 7.6 0"/><path d="M15.9 8.6l-.1 2.3-2.2-.6" stroke-width="1.2"/><circle cx="12" cy="5.4" r="1.4" stroke-width="1.1"/><path d="M11.3 5.4h1.4" stroke-width=".9"/>',
    ketTua: '<path d="M5.6 3.6h12.8M7 3.6v14a3 3 0 0 0 3 3h4a3 3 0 0 0 3-3v-14"/><path d="M8.8 17.8l1.5-1.9 1.5 1.9M12.4 18.3l1.3-1.5 1.3 1.5" stroke-width="1.1"/><path d="M10 9.6h.1M13.8 8.2h.1M11.8 12.4h.1M14.4 13.2h.1" stroke-width="1.9"/>',
    phuc: '<circle cx="12" cy="12" r="2.8"/><path d="M12 9.2V5.6M12 14.8v3.6M9.6 10.6L6.5 8.8M14.4 13.4l3.1 1.8M9.6 13.4l-3.1 1.8M14.4 10.6l3.1-1.8" stroke-width="1.1"/><circle cx="12" cy="4.2" r="1.4"/><circle cx="12" cy="19.8" r="1.4"/><circle cx="5.2" cy="8" r="1.4"/><circle cx="18.8" cy="16" r="1.4"/><circle cx="5.2" cy="16" r="1.4"/><circle cx="18.8" cy="8" r="1.4"/>',
    phatQuang: '<path d="M8.4 19.6l7.4-12a1.9 1.9 0 0 0-3.2-2L5.2 17.6a1.9 1.9 0 0 0 3.2 2z"/><path d="M17.8 11.4l2.6.3M16.6 15l2.2 1.4M4.6 8l-1.8-1.5M8.4 4.4L8 2.6M19.8 4.6l-1.6 1.1" stroke-width="1.2"/>',
    song: '<path d="M2.6 12c1.6-5.4 3.2-5.4 4.8 0s3.2 5.4 4.8 0 3.2-5.4 4.8 0 2.4 4 3.6 2.6"/><path d="M2.6 20.4h18.8M2.6 3.6v16.8" stroke-width="1"/>',
    // gói 4: Trạm thử nghiệm
    nam: '<path d="M6 11.4C3.9 11.2 2.8 9.7 3.2 8c.4-1.5 1.8-2.3 3.2-2.1.6-1.8 2.4-3 4.3-2.8a3.6 3.6 0 0 1 2.6 0c1.9-.2 3.7 1 4.3 2.8 1.4-.2 2.8.6 3.2 2.1.4 1.7-.7 3.2-2.8 3.4"/><path d="M6 11.4c1.8.8 3.8 1.1 6 1.1s4.2-.3 6-1.1"/><path d="M10.4 12.5l-.7 6.3M13.6 12.5l.7 6.3"/><path d="M7.4 15.5c1.3.6 2.9.9 4.6.9s3.3-.3 4.6-.9" stroke-width="1.1"/><path d="M3.6 20.6h16.8M7 20.6c1.4-1.2 3.1-1.8 5-1.8s3.6.6 5 1.8" stroke-width="1.2"/>',
    cafe: '<path d="M5 8.6h11v6.6a4.2 4.2 0 0 1-4.2 4.2H9.2A4.2 4.2 0 0 1 5 15.2z"/><path d="M16 10.4h1.2a2.4 2.4 0 0 1 0 4.8H16"/><path d="M8.4 6c-.8-.8.2-1.6 0-2.6M11.4 6c-.8-.8.2-1.6 0-2.6M14.4 6c-.8-.8.2-1.6 0-2.6" stroke-width="1.1"/>',
    mayQuay: '<path d="M3.4 9.4h11.4v8.8H3.4z"/><path d="M14.8 12l5.8-2.8v9.2l-5.8-2.8"/><circle cx="6.4" cy="6" r="2.2"/><circle cx="11.6" cy="6" r="2.2"/>',
    phongXa: '<circle cx="12" cy="12" r="1.6"/><path d="M10.5 9.4L7.7 4.55A8.6 8.6 0 0 1 16.3 4.55L13.5 9.4A3 3 0 0 0 10.5 9.4z"/><path d="M15 12h5.6a8.6 8.6 0 0 1-4.3 7.45l-2.8-4.85A3 3 0 0 0 15 12z"/><path d="M10.5 14.6l-2.8 4.85A8.6 8.6 0 0 1 3.4 12H9a3 3 0 0 0 1.5 2.6z"/>',
    chop: '<circle cx="12" cy="12" r="3.6"/><path d="M12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3M5.5 5.5l2.1 2.1M16.4 16.4l2.1 2.1M5.5 18.5l2.1-2.1M16.4 7.6l2.1-2.1" stroke-width="1.3"/>',
    phim: '<rect x="3.4" y="5.4" width="17.2" height="13.2" rx="1.6"/><path d="M10 9.2v5.6l4.8-2.8z"/>'
  };
  const url = (v) => 'url("data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="black" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${v}</svg>`) + '")';
  const st = document.createElement('style'); st.id = 'aoBieuTuong';
  st.textContent = Object.entries(IC).map(([k, v]) => `.ic[data-ic="${k}"]{--i:${url(v)}}`).join('\n')
    + `\n#nAm[aria-pressed="false"] .ic{--i:${url(IC.loaTat)}}`;
  document.head.appendChild(st);
  const ic = (ten) => `<i class="ic" data-ic="${ten}" aria-hidden="true"></i>`;

  /* ---------- 2. hoa văn góc khung ---------- */
  const GOC = `<svg class="goc" viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-linecap="round" aria-hidden="true">
    <path d="M6 114V30C6 16 16 6 30 6h84" stroke-width="2.2"/><path d="M12 114V34c0-12 10-22 22-22h80" stroke-width=".9"/>
    <path d="M30 6c-2 10 4 18 14 18 9 0 13-8 9-14-3-5-11-4-11 2 0 4 4 6 7 4" stroke-width="1.6"/>
    <path d="M6 30c10-2 18 4 18 14 0 9-8 13-14 9-5-3-4-11 2-11 4 0 6 4 4 7" stroke-width="1.6"/>
    <path d="M24 44c8 6 16 6 22-2M44 24c6 8 6 16-2 22" stroke-width="1.1"/>
    <path d="M42 46c10 2 18 10 20 22-8-6-16-8-24-6 4-6 4-11 4-16Z" fill="currentColor" fill-opacity=".14" stroke-width="1.1"/>
    <path d="M46 42c2 10 10 18 22 20-6-8-8-16-6-24-6 4-11 4-16 4Z" fill="currentColor" fill-opacity=".14" stroke-width="1.1"/>
    <path d="M60 6c4 6 10 8 16 6M86 6c4 5 9 6 14 4M6 60c6 4 8 10 6 16M6 86c5 4 6 9 4 14" stroke-width="1"/>
    <circle cx="44" cy="44" r="3" fill="currentColor"/><circle cx="70" cy="9" r="1.6" fill="currentColor"/><circle cx="9" cy="70" r="1.6" fill="currentColor"/></svg>`;
  const GOC_SAO = `<svg class="goc" viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-linecap="round" aria-hidden="true">
    <path d="M6 114V6h108" stroke-width="1.6"/><path d="M12 114V12h102" stroke-width=".7"/>
    <path d="M12 52a40 40 0 0 1 40-40" stroke-width=".9"/><path d="M12 74a62 62 0 0 1 62-62" stroke-width=".6" stroke-dasharray="2 4"/>
    <path d="M30 18l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="currentColor" stroke-width=".8"/>
    <circle cx="58" cy="26" r="1.4" fill="currentColor"/><circle cx="26" cy="60" r="1.4" fill="currentColor"/><circle cx="46" cy="44" r="1" fill="currentColor"/>
    <path d="M58 26L46 44 26 60" stroke-width=".6"/></svg>`;
  const GOC_DONG = `<svg class="goc" viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-linecap="round" aria-hidden="true">
    <path d="M8 70V8h62" stroke-width="5"/><path d="M16 70V16h54" stroke-width="1.2"/>
    <circle cx="8" cy="8" r="5" fill="currentColor"/><circle cx="8" cy="70" r="3.4" fill="currentColor"/><circle cx="70" cy="8" r="3.4" fill="currentColor"/>
    <circle cx="8" cy="40" r="2" fill="#1a110b"/><circle cx="40" cy="8" r="2" fill="#1a110b"/></svg>`;
  const KIEU_GOC = { 'phong-lab': GOC, 'phong-xuong': GOC_DONG, 'phong-gs': GOC_SAO };
  document.querySelectorAll('.phong > .chinh > .san, .phong .san').forEach((san) => {
    if (san.querySelector('.goc')) return;
    const ph = san.closest('.phong'); const g = KIEU_GOC[ph && ph.id] || GOC;
    ['tt', 'tp', 'dt', 'dp'].forEach((k) => san.insertAdjacentHTML('beforeend', g.replace('class="goc"', `class="goc ${k}"`)));
  });

  /* ---------- 3. chip "Chỉ trong game" ---------- */
  const nAT = $('nAnToan'), atChu = $('atChu');
  if (nAT && atChu) {
    const dat = (mo) => { atChu.hidden = !mo; nAT.setAttribute('aria-expanded', String(mo)); };
    nAT.addEventListener('click', () => dat(atChu.hidden));
    document.addEventListener('click', (e) => { if (!atChu.hidden && !e.target.closest('#anToan')) dat(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !atChu.hidden) dat(false); });
  }

  /* ---------- 4. chuyển phòng ---------- */
  const khoi = () => Array.from({ length: 9 }, (_, i) => {
    const x = [50, 22, 78, 35, 65, 12, 88, 50, 30][i], y = [62, 48, 52, 80, 82, 70, 72, 30, 22][i];
    return `<i style="--x:${x}%;--y:${y}%;--t:${(i * 0.035).toFixed(3)}s;--s:${(0.8 + (i % 3) * 0.22).toFixed(2)}"></i>`;
  }).join('') + Array.from({ length: 14 }, (_, i) => `<b style="--x:${(8 + i * 6.4).toFixed(1)}%;--t:${(i * 0.05).toFixed(2)}s;--d:${(18 + (i * 37) % 40)}vh"></b>`).join('');
  const MAN = {
    lab: () => '<div class="trang"><span class="vien-trang"></span></div>',
    xuong: khoi,
    gs: () => `<div class="la trai"><span class="o-tren"></span><span class="o-duoi"></span><span class="nam"></span></div>
      <div class="la phai"><span class="o-tren"></span><span class="o-duoi"></span><span class="nam"></span><span class="bien">Studiolum<br><small>Prof. Vinh Messi</small></span></div>
      <div class="anh-sang"></div>`
  };
  let dangChay = null;
  function vao(p, coAmThanh = true) {
    document.documentElement.dataset.canh = p;
    if (coAmThanh && typeof AmThanh !== 'undefined') {
      try { if (p === 'gs') { AmThanh.cua(); setTimeout(() => AmThanh.chuong(), 380); } else if (p === 'xuong') AmThanh.khoi(); else AmThanh.giay(); } catch (e) { /* âm thanh không bắt buộc */ }
    }
    if (giamChuyenDong() || !MAN[p]) return;
    if (dangChay) dangChay.remove();
    const d = document.createElement('div'); d.className = 'chuyen chuyen-' + p; d.setAttribute('aria-hidden', 'true');
    d.innerHTML = MAN[p]();
    document.body.appendChild(d); dangChay = d;
    const xong = () => { d.remove(); if (dangChay === d) dangChay = null; };
    d.addEventListener('animationend', (e) => { if (e.target === d) xong(); });
    setTimeout(xong, 2000);
  }
  if (!document.documentElement.dataset.canh) document.documentElement.dataset.canh = 'lab';
  // vào lab lần đầu từ màn mở đầu: lật trang
  const nVao = $('nVao'); if (nVao) nVao.addEventListener('click', () => setTimeout(() => vao('lab'), 0));

  return { vao, ic, IC };
})();
