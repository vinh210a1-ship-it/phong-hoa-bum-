/* PHÒNG HÓA BÙM! — ÂM THANH tổng hợp bằng Web Audio (không cần file âm thanh) */
const AmThanh = (() => {
  let ctx = null, master = null, noiseBuf = null, bat = true;
  let baoDong = null, nhacId = null;

  function khoiDong() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
    try {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      master = ctx.createGain(); master.gain.value = 0.55;
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -14; comp.ratio.value = 6;
      master.connect(comp); comp.connect(ctx.destination);
      noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
      const d = noiseBuf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    } catch (e) { ctx = null; }
  }
  const san = () => ctx && bat;

  function nhieu(dur, loc, tanSo, q, vol, tanSoCuoi, tre = 0) {
    if (!san()) return;
    const t = ctx.currentTime + tre;
    const src = ctx.createBufferSource(); src.buffer = noiseBuf; src.loop = true;
    const f = ctx.createBiquadFilter(); f.type = loc; f.frequency.setValueAtTime(tanSo, t);
    if (tanSoCuoi) f.frequency.exponentialRampToValueAtTime(Math.max(20, tanSoCuoi), t + dur);
    f.Q.value = q;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f); f.connect(g); g.connect(master);
    src.start(t, Math.random()); src.stop(t + dur + 0.05);
  }
  function ton(kieu, f0, f1, dur, vol, tre = 0) {
    if (!san()) return;
    const t = ctx.currentTime + tre;
    const o = ctx.createOscillator(); o.type = kieu;
    o.frequency.setValueAtTime(f0, t);
    if (f1) o.frequency.exponentialRampToValueAtTime(Math.max(10, f1), t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + 0.05);
  }

  return {
    khoiDong,
    get bat() { return bat; },
    set bat(v) { bat = v; if (!v) this.tatBaoDong(); },
    no(p = 1) { // tiếng nổ, p 0.5..7
      const s = Math.min(p, 6);
      nhieu(0.5 + s * 0.35, 'lowpass', 2800 + s * 600, 0.7, Math.min(1, 0.35 + s * 0.12), 60);
      ton('sine', 110 + s * 10, 28, 0.4 + s * 0.2, Math.min(1, 0.5 + s * 0.1));
      nhieu(0.12, 'highpass', 1800, 0.5, 0.6);
      if (s >= 3) { nhieu(1.2 + s * 0.3, 'lowpass', 500, 0.5, 0.35, 40, 0.12); }
      if (s >= 5) { for (let i = 0; i < 5; i++) nhieu(0.3, 'bandpass', 2500 + Math.random() * 3000, 2, 0.25, 800, 0.2 + i * 0.13); }
    },
    xeo(dur = 1.2) { nhieu(dur, 'bandpass', 5000, 1.2, 0.18, 2500); },
    suiBot(dur = 1.5) { for (let i = 0; i < dur * 14; i++) ton('sine', 500 + Math.random() * 1500, 300, 0.05, 0.05, Math.random() * dur); },
    vu() { nhieu(1.0, 'bandpass', 250, 1.5, 0.7, 1800); },
    phut() { nhieu(1.6, 'bandpass', 900, 0.8, 0.5, 300); ton('sine', 90, 40, 0.5, 0.4); },
    lepBep(n = 10, dur = 2) { for (let i = 0; i < n; i++) nhieu(0.05, 'highpass', 2000, 0.7, 0.35, null, Math.random() * dur); },
    roRit(dur = 3) { nhieu(dur, 'lowpass', 1200, 0.7, 0.25, 600); this.lepBep(dur * 25, dur); },
    gaoThet(dur = 2.5) {
      if (!san()) return;
      const t = ctx.currentTime;
      const o = ctx.createOscillator(); o.type = 'sawtooth';
      o.frequency.setValueAtTime(900, t);
      o.frequency.linearRampToValueAtTime(1600, t + 0.4);
      o.frequency.linearRampToValueAtTime(1350, t + dur);
      const lfo = ctx.createOscillator(); lfo.frequency.value = 14;
      const lg = ctx.createGain(); lg.gain.value = 60; lfo.connect(lg); lg.connect(o.frequency);
      const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.12, t + 0.1); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(master); o.start(t); lfo.start(t); o.stop(t + dur); lfo.stop(t + dur);
      this.roRit(dur);
    },
    xit(dur = 0.9) { nhieu(dur, 'highpass', 3000, 0.4, 0.35); },
    nuoc() { nhieu(0.6, 'lowpass', 1200, 1, 0.4, 300); this.suiBot(0.5); },
    tom() { ton('sine', 700, 180, 0.12, 0.25); nhieu(0.15, 'lowpass', 1500, 1, 0.15, 400); },
    cat() { nhieu(1.2, 'bandpass', 3500, 0.6, 0.2, 1500); },
    quat(dur = 2) { nhieu(dur, 'bandpass', 400, 0.8, 0.35, 450); },
    sua() { nhieu(0.35, 'bandpass', 700, 3, 0.7, 180); ton('sawtooth', 260, 90, 0.3, 0.35); nhieu(0.6, 'lowpass', 400, 0.6, 0.4, 60, 0.05); },
    chuong() { [1318.5, 1046.5].forEach((f, i) => { ton('sine', f, null, 1.5, 0.11, i * 0.24); ton('sine', f * 2.76, null, 0.45, 0.025, i * 0.24); }); }, // chuông cửa phòng thầy
    giay() { nhieu(0.2, 'bandpass', 3000, 0.9, 0.16, 1700); nhieu(0.18, 'highpass', 4200, 0.5, 0.08, null, 0.14); }, // lật trang giấy
    khoi() { nhieu(1.0, 'lowpass', 800, 0.7, 0.22, 220); }, // phụt khói nhẹ
    leng(n = 8) { for (let i = 0; i < n; i++) ton('sine', 1400 + Math.random() * 1800, null, 0.4, 0.06, i * 0.09 + Math.random() * 0.05); },
    dap() { ton('sine', 70, 40, 0.18, 0.5); ton('sine', 60, 35, 0.16, 0.35, 0.16); },
    lanh() { nhieu(1.6, 'highpass', 6000, 0.7, 0.12, 9000); [1568, 2093].forEach((f, i) => ton('triangle', f, null, 0.9, 0.06, i * 0.15)); },
    bop() { nhieu(0.08, 'highpass', 2500, 0.6, 0.9); ton('sine', 300, 80, 0.12, 0.5); },
    cua() { nhieu(0.5, 'lowpass', 600, 1.2, 0.35, 200); ton('sine', 140, 70, 0.25, 0.3, 0.32); nhieu(0.06, 'highpass', 1500, 0.6, 0.4, null, 0.34); },
    nhac(bat) { // radio: giai điệu lặp tự viết
      if (nhacId) { clearInterval(nhacId); nhacId = null; }
      if (!bat) return;
      const giai = [523, 659, 784, 659, 587, 698, 880, 698, 523, 659, 784, 1047, 988, 784, 659, 587];
      let i = 0;
      const nhip = () => { if (!san()) return; const f = giai[i % giai.length]; ton('triangle', f, null, 0.22, 0.07); if (i % 4 === 0) ton('sine', f / 4, null, 0.3, 0.12); if (i % 2 === 1) nhieu(0.04, 'highpass', 7000, 0.5, 0.06); i++; };
      nhip(); nhacId = setInterval(nhip, 210);
    },
    ting() { [0, 0.09, 0.18, 0.3].forEach((d, i) => ton('triangle', [660, 880, 1100, 1320][i], null, 0.35, 0.18, d)); },
    khamPha() { [523, 659, 784, 1047, 1319].forEach((f, i) => ton('square', f, null, 0.18, 0.08, i * 0.08)); [1047, 1319, 1568].forEach((f) => ton('triangle', f, null, 0.8, 0.07, 0.45)); },
    sai() { ton('square', 220, 110, 0.35, 0.15); ton('square', 180, 90, 0.4, 0.12, 0.12); },
    dung() { ton('triangle', 880, null, 0.12, 0.15); ton('triangle', 1320, null, 0.25, 0.15, 0.1); },
    noi(cao = 1) { ton('square', (170 + Math.random() * 120) * cao, null, 0.06, 0.045); },
    thamDam() { ton('sine', 60, 50, 0.25, 0.5); },
    /* ----- gói 4: Trạm thử nghiệm ----- */
    bip(cao = 0) { const f = cao ? 1320 : 880; ton('square', f, null, 0.12, 0.07); if (cao) ton('square', f, null, 0.1, 0.06, 0.16); }, // đếm ngược
    coi(dur = 2.4) { // còi báo động lên xuống
      if (!san()) return;
      const t = ctx.currentTime, o = ctx.createOscillator(); o.type = 'sawtooth';
      o.frequency.setValueAtTime(420, t);
      for (let i = 0; i * 1.2 < dur; i++) { o.frequency.linearRampToValueAtTime(820, t + i * 1.2 + 0.6); o.frequency.linearRampToValueAtTime(420, t + i * 1.2 + 1.2); }
      const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 1800;
      const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.06, t + 0.15); g.gain.setValueAtTime(0.06, t + dur - 0.3); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(f); f.connect(g); g.connect(master); o.start(t); o.stop(t + dur + 0.05);
    },
    bumLon() { // tiếng nổ rất lớn vọng từ xa: ầm trầm kéo dài + lách tách
      if (!san()) return;
      ton('sine', 72, 22, 3.2, 1);
      nhieu(0.6, 'lowpass', 1400, 0.7, 0.9, 120);
      nhieu(7.5, 'lowpass', 220, 0.6, 0.85, 35);
      nhieu(5.5, 'bandpass', 90, 0.8, 0.7, 40, 0.3);
      for (let i = 0; i < 26; i++) nhieu(0.06 + Math.random() * 0.12, 'bandpass', 600 + Math.random() * 2400, 1.5, 0.12 + Math.random() * 0.12, null, 0.25 + Math.random() * 4.5);
    },
    dapKinh() { // sóng xung kích đập vào kính: thịch + tiếng rạn
      ton('sine', 55, 30, 0.6, 0.9); nhieu(0.35, 'lowpass', 900, 0.8, 0.8, 100);
      for (let i = 0; i < 9; i++) nhieu(0.04 + Math.random() * 0.05, 'highpass', 3000 + Math.random() * 3000, 0.8, 0.5, null, 0.03 + i * 0.045 + Math.random() * 0.03);
      for (let i = 0; i < 5; i++) ton('sine', 2400 + Math.random() * 2600, null, 0.25, 0.04, 0.05 + Math.random() * 0.4);
    },
    gio(dur = 4) { nhieu(dur, 'bandpass', 380, 0.7, 0.45, 900); nhieu(dur * 0.8, 'highpass', 2500, 0.4, 0.12, 5000, 0.2); }, // gió giật
    tach(vol = 0.5) { nhieu(0.012, 'highpass', 3500, 0.5, vol); }, // một tiếng "tách" của máy Geiger
    cong() { ton('square', 1600, 400, 0.03, 0.12); nhieu(0.03, 'highpass', 2500, 0.6, 0.35); }, // gạt công tắc
    dinh() { ton('sine', 1175, null, 0.9, 0.12); ton('sine', 1568, null, 1.2, 0.1, 0.18); }, // thang máy tới nơi
    batBaoDong() {
      if (!san() || baoDong) return;
      baoDong = setInterval(() => { ton('square', 1050, null, 0.18, 0.06); ton('square', 800, null, 0.18, 0.06, 0.22); }, 520);
    },
    tatBaoDong() { if (baoDong) { clearInterval(baoDong); baoDong = null; } }
  };
})();
