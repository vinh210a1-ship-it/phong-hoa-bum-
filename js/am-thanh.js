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

  // Cảnh ngoài buồng kính. Mỗi chuyến có một đường âm riêng đi qua master.
  const cacCanh = new Set();
  function theGioi(id) {
    if (!ctx || !master || !noiseBuf) return Object.assign(() => {}, { update() {} });
    const bus = ctx.createGain(), sources = new Set();
    const cuaSo = (n) => Math.min(1, Math.max(0, Number(n) || 0));
    const ran = (a, b) => a + (b - a) * Math.random();
    let stopped = false, timer, speed = -1, water = -1;
    bus.gain.value = 0;
    bus.connect(master);
    const mute = () => bus.gain.setTargetAtTime(bat ? .77 : 0, ctx.currentTime, bat ? .32 : .025);
    cacCanh.add(mute);
    mute();

    function start(src, t = ctx.currentTime, duration = 0) {
      sources.add(src);
      src.onended = () => {
        src.disconnect();
        sources.delete(src);
        if (stopped && !sources.size) bus.disconnect();
      };
      if (src.buffer) src.start(t, ran(0, 1.95));
      else src.start(t);
      if (duration) src.stop(t + duration);
      return src;
    }
    function pan(src, val) {
      if (!ctx.createStereoPanner) { src.connect(bus); return; }
      const p = ctx.createStereoPanner();
      p.pan.value = val; src.connect(p).connect(bus);
    }
    function mod(param, rate, depth) {
      const osc = ctx.createOscillator(), g = ctx.createGain();
      osc.frequency.value = rate; g.gain.value = depth;
      osc.connect(g).connect(param);
      start(osc);
      return osc.frequency;
    }
    function air(frequency, level, side, q, sway) {
      const src = ctx.createBufferSource(), filter = ctx.createBiquadFilter(), g = ctx.createGain();
      src.buffer = noiseBuf; src.loop = true; src.playbackRate.value = ran(.81, 1.1);
      filter.type = 'bandpass'; filter.frequency.value = frequency; filter.Q.value = q;
      g.gain.value = level;
      src.connect(filter).connect(g);
      pan(g, side);
      mod(filter.frequency, sway, frequency * .19);
      start(src);
      return { hz: filter.frequency, vol: g.gain };
    }
    function hum(hz, level, rate) {
      const osc = ctx.createOscillator(), g = ctx.createGain();
      osc.frequency.value = hz; g.gain.value = level;
      osc.connect(g).connect(bus);
      start(osc);
      return mod(g.gain, rate, level * .46);
    }
    // Gió lướt trên kính và lớp nền phía xa, điều chế chậm, lệch pha.
    const deep = id === 3;
    const motion = air(deep ? 140 : 360, 0, 0, .8, .23);
    air([280, 410, 195, 105][id], [.23, .18, .18, .26][id], .45, .81, .091);
    air([1260, 1670, 670, 350][id], [.074, .047, .079, .062][id], -.51, 1.4, .146);
    const spray = id === 0 ? air(900, 0, -.37, .64, .183) : null;
    const motor = id === 2 ? hum(72, .036, 2.2) : null;
    if (motor) { hum(108, .016, 2.17); hum(144.3, .009, 4.48); }
    if (deep) { hum(56, .023, .121); hum(84.3, .014, .127); }

    function call(delay, seconds, notes, level, side, attack = .24) {
      const t = ctx.currentTime + delay, osc = ctx.createOscillator(), g = ctx.createGain();
      osc.frequency.setValueAtTime(notes[0], t);
      for (let j = 1; j < notes.length; j++)
        osc.frequency.exponentialRampToValueAtTime(notes[j], t + seconds * j / (notes.length - 1));
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(level, t + seconds * attack);
      g.gain.exponentialRampToValueAtTime(.0001, t + seconds);
      osc.connect(g); pan(g, side);
      start(osc, t, seconds + .02);
    }
    function chorus() {
      if (stopped) return;
      // Dừng lập lịch âm mới khi khóa màn hình hoặc tắt tiếng.
      if (!bat || ctx.state !== 'running' || document.hidden) {
        timer = setTimeout(chorus, 950);
        return;
      }
      const side = ran(-.74, .74), p = ran(.91, 1.12);
      if (id === 0) {
        // Hải âu kêu kéo dài, sau đó một tiếng đáp ở phía đối diện.
        const a = [560, 890, 1110, 1030, 950, 780, 580].map(n => n*p);
        call(0, .95, a, .031, side, .34);
        call(0, .86, a.map(n => n*2.01), .006, side, .31);
        call(ran(.65, 1.3), .54, a.map(n => n*.87), .017, -side);
      } else if (id === 1) {
        // Chim rừng đổi độ cao và nhịp trả lời.
        const pitch = p*ran(1080, 1520);
        call(0, .32, [pitch,1.54*pitch,1.35*pitch], .026, side);
        const count = Math.floor(ran(2, 6));
        for (let i=0; i<count; i++) {
          const n = pitch*ran(.92, 1.11);
          call(.32+i*.14, .125, [1.39*n, n, 1.18*n], .018, side*.87);
        }
        call(1.8,.4,[pitch*.91,pitch*1.1,pitch*.72],.012,-side);
      } else if (id === 2) {
        // Chuông đồng có họa âm lệch nhẹ và tiếng van xả hơi.
        const tone = Math.random()<.5 ? 294 : 392;
        [1,2.01,2.76,4.08].forEach((n,j) => call(0, 2.5/(1+j*.33), [tone*n,tone*n*.997], .03/(1+j), side, .009));
        const hiss = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
        hiss.buffer = noiseBuf; f.type='bandpass'; f.Q.value=.71;
        const t = ctx.currentTime+1.3;
        f.frequency.setValueAtTime(1770,t); f.frequency.exponentialRampToValueAtTime(320,t+1.4);
        g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(.16,t+.13);
        g.gain.exponentialRampToValueAtTime(.0001,t+1.5);
        hiss.loop=true; hiss.connect(f).connect(g); pan(g,-side); start(hiss,t,1.52);
      } else {
        // Cá voi luyến dài, tiếng vọng và bọt nước ngắn bay lên.
        const a = [95,132,191,205,209,183,160,107].map(n => n*p);
        call(0,4.3,a,.072,side,.37);
        call(.08,3.9,a.map(n=>n*1.995),.017,side,.41);
        call(.73,4.6,a.map(n=>n*.985),.018,-side,.33);
        for (let j=0;j<7;j++) {
          const n = ran(210,550);
          call(2+j*.17+ran(0,.1),ran(.08,.19),[n,n*1.8],.021,-side,.074);
        }
      }
      timer = setTimeout(chorus, id===1 ? ran(3800,8800) : ran(8200,16000));
    }
    timer = setTimeout(chorus, ran(1150,2200));

    function stop() {
      if (stopped) return;
      stopped = true; clearTimeout(timer); cacCanh.delete(mute);
      const t = ctx.currentTime;
      bus.gain.setTargetAtTime(0,t,.022);
      for (const src of sources) src.stop(t+.145);
    }
    stop.update = (v, w) => {
      if (stopped) return;
      const targetV=cuaSo(v), targetW=cuaSo(w), t=ctx.currentTime;
      if (Math.abs(speed-targetV) > .008) {
        speed = targetV;
        motion.vol.setTargetAtTime(.029+speed*.19,t,.17);
        motion.hz.setTargetAtTime((deep?140:350)*(1+speed*.95),t,.22);
        if (motor) motor.setTargetAtTime(2.2+speed*1.5,t,.27);
      }
      if (spray && Math.abs(water-targetW)>.008) {
        water=targetW;
        spray.vol.setTargetAtTime(.044+water*.24,t,.24);
        spray.hz.setTargetAtTime(910+water*595,t,.3);
      }
    };
    // Đáp lời khi tàu bắt đủ hai tín hiệu của trạm nghe.
    if (deep) stop.dapLai = () => {
      if (stopped || !bat || document.hidden || ctx.state !== 'running') return;
      clearTimeout(timer);
      chorus();
    };
    stop.update(0,0);
    return stop;
  }

  return {
    khoiDong,
    theGioi,
    tiengVinh(n) { ton('sine', n, n*.995, 1.7, .18); ton('sine', n*2.01, n*2, .56, .055); },
    thac() {
      if(!san()) return () => {};
      const src=ctx.createBufferSource(), loc=ctx.createBiquadFilter(), g=ctx.createGain();
      src.buffer=noiseBuf; src.loop=true; loc.type='lowpass'; loc.frequency.value=1100;
      g.gain.value=0; g.gain.setTargetAtTime(.21,ctx.currentTime,.5);
      src.connect(loc).connect(g).connect(master); src.start();
      return () => {g.gain.setTargetAtTime(0,ctx.currentTime,.04);src.stop(ctx.currentTime+.25)};
    },
    get bat() { return bat; },
    set bat(v) { bat = v; cacCanh.forEach(apply=>apply()); if (!v) this.tatBaoDong(); },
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
