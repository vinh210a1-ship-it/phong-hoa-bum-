// Chuyến đi I • dữ liệu độc lập với túi thuốc và tiến độ cũ
(() => {
  const $ = (id) => document.getElementById(id);
  const key = "phb:vinh:1";
  let stage = 0;
  try {
    stage = Number(localStorage.getItem(key)) || 0;
  } catch {}
  function save(n) {
    stage = Math.max(stage, n);
    try {
      localStorage.setItem(key, String(stage));
    } catch {
      __phb.toast("Chuyến đi chỉ lưu trong lượt này.");
    }
    label();
  }
  // Hỏi trực tiếp, dùng lại bộ xử lý nhiệm vụ có sẵn của hai nhân vật.
  $("sanGS").insertAdjacentHTML(
    "beforeend",
    '<button class="nut" id="askGS">Trò chuyện</button>',
  );
  const ask = document.createElement("div");
  ask.id = "talkDock";
  ask.hidden = true;
  $("sanGS").append(ask);
  ask.append(document.querySelector(".tc-ai"), $("tcGui"));
  ask.insertAdjacentHTML(
    "beforeend",
    '<button class="nut" aria-label="Đóng trò chuyện">×</button>',
  );
  const hide = () => {
    ask.hidden = true;
    $("askGS").hidden = false;
  };
  ask.lastChild.onclick = hide;
  $("askGS").onclick = () => {
    ask.hidden = false;
    $("askGS").hidden = true;
    $("tcO").focus();
  };
  ask.onkeydown = (e) => {
    if (e.key === "Escape") hide();
  };
  $("tcGui").addEventListener("submit", hide);
  $("sanXuong").insertAdjacentHTML(
    "beforeend",
    '<button id="vGate"><span>✧</span><b>Vịnh Mưa Ngược</b><small></small></button>',
  );
  const gate = $("vGate");
  function label() {
    gate.lastChild.textContent = [
      "Xem công thức",
      "Dịch chuyển",
      "Chế kính thủy triều",
      "Soi dấu sao",
      "Bay cùng cá đuối",
    ][stage];
  }
  label();
  window.Vinh = {
    moKhoa() {
      save(1);
      AmThanh.dinh();
      gate.classList.add("ready");
    },
  };
  document.body.insertAdjacentHTML(
    "beforeend",
    `
 <dialog id="vBook">
 <button id="vCancel" aria-label="Đóng">×</button>
 <small>NHẬT KÝ CỦA LIKO　 /　 01</small><h2></h2><p></p><button id="vDo"></button></dialog>
 <dialog id="vBay" aria-label="Vịnh Mưa Ngược">
 <div id="vGlass">
 <canvas id="vSea" aria-hidden="true"></canvas>
<canvas id="vWater" aria-label="Kéo nhìn quanh, WASD di chuyển, E lên và Q xuống, R về điểm đầu" tabindex="0"></canvas>
<header><div><small>HẢI TRÌNH　·　I</small><strong>Vịnh Mưa Ngược</strong></div>
<div id="vRoutes"></div>
<button id="vTime" aria-label="Đổi ánh sáng">☾ Đêm</button><button id="vClean">Ngắm cảnh</button><button id="vSound"></button><button id="vExit">Về xưởng ↗</button></header>
<div id="vNav"><aside><div id="vMove"></div><span>W A S D　·　E / Q</span></aside>
<aside><output id="vRange"></output><button id="vHome">↺　Về điểm đầu</button><span>Kéo để nhìn quanh</span></aside></div>
 <div id="vStars"></div><div id="vTargets"></div>
 <button id="vPearl" hidden>◇<span>Hứng giọt triều</span></button>
 <footer><div><small>LIKO　 /　 BỘ ĐÀM</small><div id="vLine" aria-live="polite"></div><button id="vBonus" hidden>Thử sức</button></div>
 <button id="vBeat" aria-label="Gõ kính"><i></i><b></b></button></footer>
 </div></dialog>`,
  );
  const book = $("vBook"),
    bay = $("vBay"),
    canvas = $("vWater"),
    ctx = canvas.getContext("2d"),
    beat = $("vBeat"),
    line = $("vLine"),
    pearl = $("vPearl");
  gate.onclick = () => {
    if (stage !== 0 && stage !== 2) {
      openBay();
      return;
    }
    const lens = stage === 2;
    book.querySelector("h2").textContent = lens
      ? "Kính thủy triều"
      : "Thuốc Mưa Ngược";
    book.querySelector("p").textContent = lens
      ? "Giọt triều đã về cùng mình rồi! Gắn nó vào vòng đồng của buồng kính. Lần tới, ta sẽ thấy những chòm sao ẩn giữa ban ngày."
      : "Cho Nước và Bụi sao băng vào nồi trống. Khuấy 3 vòng rồi múc ra chai. Một lần pha là đủ để dịch chuyển cả phòng đến vịnh bất cứ lúc nào.";
    $("vDo").textContent = lens
      ? "Gắn giọt triều vào kính"
      : "Mở tủ nguyên liệu";
    $("vDo").onclick = () => {
      book.close();
      if (lens) {
        save(3);
        AmThanh.dinh();
        gate.focus();
        return;
      }
      Kho.mo("khoXuong");
      document
        .querySelector('[data-nl="n-nuoc"]')
        ?.scrollIntoView({ block: "center" });
    };
    book.showModal();
  };
  $("vCancel").onclick = () => book.close();
  const art = new Image();
  // Chuyến khảo sát tự do và cốt truyện của lọ Mưa Ngược dùng chung buồng kính.
  const worlds = [
    "Vịnh Mưa Ngược",
    "Rừng Đại Thụ",
    "Thành Phố Trên Mây",
    "Đại Dương Vực Sâu",
  ];
  const quests = [
    "Bay qua tinh thể trên mặt biển để lấy tinh chất bọt.",
    "Bay cao 16 m (giữ E hoặc +), tiến đến tinh thể hồng giữa tán anh đào.",
    "Bay cao 30 m (giữ E hoặc +), tiến qua vòng đồng để lấy mẫu mây.",
    "Bơi theo đàn sứa đến vòng sáng để thu tinh chất êm ru.",
  ];
  const prizes = ["r-bot", "r-cauvong", "r-may", "r-yen"];
  let world = 0,
    expedition = false,
    engine = null;
  const samples = new Set();
  try {
    for (const i of JSON.parse(localStorage.getItem("phb:hai-trinh") || "[]"))
      if (Number.isInteger(i) && worlds[i]) samples.add(i);
  } catch {}
  if (samples.size > 0) CheTao.su("khaoSat", samples.size);
  const surface = $("vSea"),
    line3 = $("vLine"),
    selectors = $("vRoutes"),
    status = $("vRange");
  const move = $("vMove");
  const action = (key, label, hint) =>
    '<button data-key="Key' +
    key +
    '" aria-label="' +
    hint +
    '" title="' +
    hint +
    '">' +
    label +
    "</button>";
  move.innerHTML =
    action("W", "↑", "Tiến") +
    action("A", "←", "Trái") +
    action("S", "↓", "Lùi") +
    action("D", "→", "Phải") +
    action("E", "＋", "Lên cao") +
    action("Q", "−", "Xuống thấp");
  const intro = $("vIntro");
  intro.onclick = () => {
    $("nVao").click();
    explore();
  };
  $("vExplore").onclick = explore;
  function explore() {
    if (__phb.G.dangChay || __phb.G.suCo) {
      __phb.toast("Hoàn thành thí nghiệm trước khi lên đường.");
      return;
    }
    expedition = true;
    world = 0;
    openBay(true);
  }
  function reward() {
    if (samples.has(world)) return;
    samples.add(world);
    try {
      localStorage.setItem("phb:hai-trinh", JSON.stringify([...samples]));
    } catch {}
    const prize = prizes[world],
      nl = NGUYEN_LIEU.find((n) => n.id === prize);
    const opened = CheTao.moNL(prize, "che");
    AmThanh.khamPha();
    line3.textContent =
      (opened ? "Đã mở trong xưởng • " : "Đã ghi mẫu • ") +
      nl.ten +
      " (" +
      samples.size +
      "/4). " +
      [
        "Thử pha Bọt siêu bền nhé!",
        "Dùng mẫu này để chế Keo cầu vồng!",
        "Ta có thể làm Thạch mây rồi!",
        "Mình nghe thấy tiếng gọi từ bên kia rặng san hô!",
      ][world];
    CheTao.su("khaoSat", samples.size);
    if (samples.size === 4) {
      CheTao.moNL("r-trang", "che");
      line3.textContent =
        "Đủ cả bốn mẫu rồi! Ánh trăng đóng chai đã sẵn sàng trong xưởng.";
    }
    routes();
  }
  const bonus = $("vBonus"),
    seals = new Set();
  try {
    for (const k of JSON.parse(localStorage.getItem("phb:dau-sao") || "[]"))
      if (Number.isInteger(k) && worlds[k]) seals.add(k);
  } catch {}
  if (seals.size) CheTao.su("dauSao", seals.size);
  function showBonus() {
    bonus.hidden = !expedition || !samples.has(world);
    bonus.textContent = engine?.challenge.active
      ? "Dừng thử thách"
      : (seals.has(world) ? "Chơi lại · " : "Thử sức · ") +
        ["Tiếng vọng", "Đèn trong lá", "Đường bay", "Định vị"][world];
  }
  bonus.onclick = () => {
    if (!engine) return;
    if (engine.challenge.active) {
      engine.challenge.end();
      line3.textContent = "Mẫu đã lưu. Lúc nào muốn thử lại, cứ gọi em!";
    } else engine.challenge.start();
    showBonus();
  };
  function complete(name) {
    if (world === 3) stop?.dapLai?.();
    const again = seals.has(world);
    seals.add(world);
    try {
      localStorage.setItem("phb:dau-sao", JSON.stringify([...seals]));
    } catch {}
    if (!again) CheTao.su("dauSao", seals.size);
    routes();
    showBonus();
    line3.textContent =
      seals.size === 4
        ? "Đủ 4 ấn sao! Về Xưởng trộn Bụi cực quang với Nước để pha Thuốc Cực Quang."
        : name +
          " · " +
          seals.size +
          "/4 ấn sao. Thử sức ở những vùng còn lại để mở Bụi cực quang.";
  }
  function routes() {
    showBonus();
    selectors.replaceChildren();
    worlds.forEach((s, i) => {
      const b = document.createElement("button");
      b.textContent =
        ["Vịnh", "Rừng", "Thành mây", "Vực sâu"][i] +
        (seals.has(i) ? " ✦" : samples.has(i) ? " ✓" : "");
      b.title = s;
      b.setAttribute("aria-pressed", i === world);
      selectors.append(b);
      b.onclick = () => {
        if (i === world && expedition) return;
        expedition = true;
        world = i;
        flight = school = -10;
        waves = [];
        beat.hidden = true;
        pearl.hidden = true;
        found = [];
        $("vStars").replaceChildren();
        sound();
        launch();
      };
    });
  }
  $("vTime").onclick = () => {
    const night = engine?.night();
    $("vTime").textContent = night ? "☀ Ngày" : "☾ Đêm";
  };
  function launch() {
    $("vTime").textContent = "☾ Đêm";
    engine?.dispose();
    engine = null;
    surface.hidden = false;
    $("vNav").hidden = false;
    selectors.hidden = !expedition;
    $("vTime").hidden = false;
    $("vExit").textContent = expedition ? "Trở lại ↗" : "Về xưởng ↗";
    $("vBay").querySelector("header small").textContent = expedition
      ? "KHẢO SÁT　 /　 0" + (world + 1)
      : "HẢI TRÌNH　 /　 01";
    $("vBay").querySelector("strong").textContent = worlds[world];
    bay.setAttribute("aria-label", worlds[world]);
    routes();
    if (expedition)
      line3.textContent = samples.has(world)
        ? "Mẫu đã lưu. Kéo để nhìn quanh, bay lên cao để nhìn toàn cảnh."
        : quests[world];
    try {
      if (
        !window.THREE ||
        !surface.getContext("webgl2", {
          alpha: false,
          antialias: innerWidth >= 780,
          powerPreference: "high-performance",
        })
      )
        throw Error("WebGL 2");
      engine = taoHaiTrinh(surface, canvas, world, {
        slow: slow.matches,
        low: false,
        collected: !expedition || samples.has(world),
        reward,
        complete,
        status(h, d, done, speed, near, dy) {
          const msg =
            "↕ " +
            h +
            " m" +
            (expedition
              ? done
                ? "　·　" + samples.size + "/4 mẫu"
                : "　·　◇ " +
                  d +
                  " m" +
                  (Math.abs(dy) > 4 ? (dy > 0 ? " ↑" : " ↓") : "")
              : "");
          if (msg !== status.textContent) status.textContent = msg;
          stop?.update?.(speed, near);
        },
      });
      canvas.focus({ preventScroll: true });
    } catch (err) {
      console.warn("Không dựng được cảnh 3D", err);
      bonus.hidden = true;
      $("vTime").hidden = true;
      surface.hidden = true;
      $("vNav").hidden = true;
      selectors.hidden = true;
      if (!art.src) art.src = "vinh.png";
      if (expedition) {
        line3.textContent =
          "Không mở được WebGL 2. Đang xem tranh Vịnh Mưa Ngược. Thử Chrome hoặc Edge có tăng tốc đồ họa.";
        $("vBay").querySelector("strong").textContent = worlds[0];
      }
    }
  }
  $("vHome").onclick = () => {
    engine?.reset();
    canvas.focus();
  };
  $("vClean").onclick = () => {
    bay.classList.toggle("clear");
    $("vClean").textContent = bay.classList.contains("clear")
      ? "Hiện bảng"
      : "Ngắm cảnh";
  };

  let W,
    H,
    scale,
    ox,
    oy,
    frame,
    start,
    last,
    t,
    beatIndex,
    score,
    hit,
    waves,
    school,
    stop,
    found,
    flight;
  const slow = matchMedia("(prefers-reduced-motion: reduce)");
  const TAU = Math.PI * 2,
    sin = Math.sin,
    cos = Math.cos;
  const stars = [
    [0.33, 0.36],
    [0.46, 0.26],
    [0.62, 0.41],
    [0.71, 0.29],
  ];
  function sound() {
    stop?.();
    stop = null;
    if (bay.open && !document.hidden && AmThanh.bat)
      stop = AmThanh.theGioi(world);
    $("vSound").textContent = AmThanh.bat ? "Tắt âm" : "Bật âm";
  }
  $("vSound").onclick = () => {
    $("nAm").click();
    sound();
  };
  document.addEventListener("visibilitychange", () => {
    if (bay.open) sound();
  });
  function resize() {
    if (!bay.open) return;
    W = canvas.clientWidth;
    H = canvas.clientHeight;
    const d = Math.min(1.5, devicePixelRatio, 1800 / W);
    canvas.width = Math.round(W * d);
    canvas.height = Math.round(H * d);
    ctx.setTransform(d, 0, 0, d, 0, 0);
    scale = Math.max(W / 1672, H / 941);
    ox = (W - 1672 * scale) / 2;
    oy = (H - 941 * scale) / 2;
  }
  new ResizeObserver(resize).observe(canvas);
  function openBay(free = false) {
    expedition = free;
    world = 0;
    bay.classList.remove("clear");
    $("vClean").textContent = "Ngắm cảnh";
    gate.classList.remove("ready");
    // Nền minh họa chỉ nạp khi máy không có WebGL.
    AmThanh.khoiDong();
    bay.showModal();
    resize();
    sound();
    start = performance.now();
    last = 0;
    t = 0;
    score = 0;
    hit = -1;
    beatIndex = -1;
    school = -10;
    flight = -10;
    waves = [];
    found = [];
    AmThanh.dinh();
    pearl.hidden = true;
    beat.hidden = expedition || stage !== 1;
    line.textContent =
      stage === 1
        ? slow.matches
          ? "Chạm ba lần lên kính để gọi đàn cá!"
          : "Gõ kính khi vòng tròn sáng vàng. Ba nhịp thôi!"
        : stage === 3
          ? "Nhìn qua kính kìa! Chạm bốn ngôi sao để nối đường bay."
          : "Chạm mặt nước để gọi cá đuối trở về nhé.";
    $("vStars").classList.remove("done");
    $("vStars").replaceChildren();
    if (!expedition && stage === 3)
      stars.forEach(([x, y], i) => {
        const b = document.createElement("button");
        b.textContent = "✦";
        b.style.left = x * 100 + "%";
        b.style.top = y * 100 + "%";
        b.ariaLabel = "Sao " + (i + 1);
        b.onclick = () => {
          if (found.includes(i)) return;
          found.push(i);
          b.classList.add("lit");
          AmThanh.tiengVinh([396, 495, 594, 792][found.length - 1]);
          if (found.length === 4) {
            $("vStars").classList.add("done");
            save(4);
            flight = t;
            school = t;
            line.textContent =
              "Cá đuối Thiên Hà! Nó nhớ tiếng mình. Chạm nước để gọi nó lần nữa.";
          }
        };
        $("vStars").append(b);
      });
    if (!expedition && stage === 4) flight = school = 0;
    launch();
    canvas.focus();
    frame = requestAnimationFrame(draw);
  }
  $("vExit").onclick = () => bay.close();
  bay.onclose = () => {
    cancelAnimationFrame(frame);
    engine?.dispose();
    engine = null;
    stop?.();
    stop = null;
    (expedition ? $("vExplore") : gate).focus();
  };
  pearl.onclick = () => {
    save(2);
    pearl.hidden = true;
    AmThanh.dinh();
    line.textContent =
      "Đã giữ được giọt triều. Về xưởng, mở Vịnh Mưa Ngược để lắp kính nhé!";
  };
  const period = 1.85;
  function tap(x, y) {
    waves.push([x, y, t]);
    if (waves.length > 14) waves.shift();
    AmThanh.tiengVinh(320 + 90 * (1 - y / H));
    if (expedition) {
      if (!engine?.challenge.active) {
        flight = t;
        school = t;
      }
      return;
    }
    if (stage === 4 && t - flight > 10) {
      found = [];
      flight = school = t;
      return;
    }
    if (stage !== 1 || score === 3) return;
    const k = Math.round(t / period);
    if (hit === k && !slow.matches) return;
    if (!slow.matches && Math.abs(t - k * period) > 0.7) {
      line.textContent =
        "Đợi viền tròn chuyển màu vàng rồi gõ. Mình vẫn giữ các nhịp trước.";
      return;
    }
    hit = k;
    score++;
    AmThanh.tiengVinh([528, 660, 792][score - 1]);
    line.textContent = [
      "",
      "Có tiếng đáp từ dưới nước! Thêm hai nhịp nữa.",
      "Đàn cá đang tới. Một nhịp nữa thôi!",
      "Kìa, giọt nước đang bay lên. Hứng lấy nó!",
    ][score];
    if (score === 2) school = t;
    if (score === 3) {
      beat.hidden = true;
      school = t;
      pearl.hidden = false;
    }
  }
  beat.onclick = () => tap(W * 0.5, H * 0.77);
  canvas.onclick = (e) => {
    let r = canvas.getBoundingClientRect();
    tap(e.clientX - r.left, e.clientY - r.top);
  };
  canvas.onkeydown = (e) => {
    if (!e.repeat && [" ", "Enter"].includes(e.key)) {
      e.preventDefault();
      tap(W * 0.5, H * 0.77);
    }
  };
  function ring(x, y, r, ratio, a, color = "#baffff") {
    ctx.globalAlpha = Math.max(0, a);
    ctx.strokeStyle = color;
    ctx.beginPath();
    ctx.ellipse(x, y, r, r * ratio, 0, 0, TAU);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
  function streak(x, y, dx, dy) {
    ctx.moveTo(x, y);
    ctx.lineTo(x + dx, y + dy);
  }
  function water() {
    ctx.save();
    ctx.translate(ox, oy);
    ctx.scale(scale, scale);
    // Vệt nước tăng tốc khi rơi, sương và sóng lan từ chân thác.
    ctx.beginPath();
    for (let i = 1; i <= 125; i++) {
      let f = (t * 0.61 + i * 0.618) % 1;
      let x = 253 + f * 63 + sin(i * 78) * (12 + f * 40);
      streak(x, 82 + f * f * 510, 1, 4 + 19 * f);
    }
    ctx.strokeStyle = "#f3fcff5e";
    ctx.stroke();
    for (let i = 0; i < 32; i++) {
      let f = (t * 0.38 + i * 0.618) % 1;
      let x = 318 + sin(i * 65) * (32 + f * 91),
        y = 600 - 55 * f;
      let g = ctx.createRadialGradient(x, y, 0, x, y, 46);
      g.addColorStop(0, "rgba(229,246,255," + 0.23 * (1 - f) + ")");
      g.addColorStop(1, "#ffffff00");
      ctx.fillStyle = g;
      ctx.fillRect(x - 46, y - 46, 92, 92);
    }
    for (let i = 0; i < 6; i++) {
      let f = (t * 0.23 + i / 6) % 1;
      ring(320, 609 + f * 18, 38 + 200 * f, 0.08, 0.44 * (1 - f));
    }
    ctx.beginPath();
    for (let i = 0; i < 460; i++) {
      const y = 610 + ((i * 79) % 330),
        x = (i * 277.56 + sin(t * 1.75 + i) * 9) % 1672;
      if (x < 110 || x > 1540) continue;
      streak(
        x,
        y + sin(t * 2 + x * 0.04) * 2,
        2 + (1 + sin(t * 2 + i)) * (y - 580) * 0.044,
        0.3,
      );
    }
    ctx.strokeStyle = "#fff3c670";
    ctx.stroke();
    ctx.restore();
    const sea = oy + 607 * scale;
    for (let i = 1; i < 96; i++) {
      let f = (t * (0.09 + (i % 5) * 0.025) + i * 0.721) % 1,
        x = ((i * 0.618) % 1) * W + sin(i + t + f) * 5;
      if (f < 0.12)
        ring(
          x,
          sea + ((i * 0.321) % 1) * (H - sea),
          f * 127,
          0.26,
          0.5 - f * 4,
        );
      ctx.globalAlpha = sin(f * Math.PI) * 0.7;
      ctx.strokeStyle = i % 3 ? "#befdff" : "#fff4bb";
      ctx.beginPath();
      streak(
        x,
        (sea + ((i * 0.321) % 1) * (H - sea)) * (1 - f * f),
        0,
        1 + f * 7,
      );
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  function fish(age) {
    for (let i = 0; i < 19; i++) {
      const f = (age * 0.13 + i * 0.037) % 1,
        x = W * (1.17 - 1.4 * f),
        y = H * (0.77 + 0.055 * sin(i * 43) + 0.03 * sin(f * 9 + i * 0.5));
      if (x < 0 || x > W) continue;
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(Math.min(1, W / 840) * (0.55 + (i % 4) * 0.15), 0.8);
      ctx.rotate(0.13 * cos(f * 9 + i * 0.5));
      ctx.shadowBlur = 10;
      ctx.shadowColor = "#10ffff";
      ctx.fillStyle = i % 4 ? "#8ffff0" : "#ffdc86";
      const dy = 6 * sin(t * 12 + i);
      ctx.beginPath();
      ctx.moveTo(-16, 0);
      ctx.quadraticCurveTo(-5, -8, 10, dy * 0.4);
      ctx.lineTo(20, dy - 5);
      ctx.lineTo(18, dy);
      ctx.lineTo(20, dy + 5);
      ctx.lineTo(10, dy * 0.4);
      ctx.quadraticCurveTo(-6, 7, -16, 0);
      ctx.fill();
      ctx.restore();
    }
  }
  function manta(age) {
    if (age < 0 || age > 10) return;
    const f = age / 10;
    ctx.save();
    ctx.translate(W * (-0.35 + f * 1.7), H * (0.66 - 0.38 * sin(f * Math.PI)));
    ctx.rotate(-0.55 * cos(f * Math.PI));
    const s = Math.min(W / 710, H / 420) * (0.55 + 0.5 * sin(f * Math.PI));
    ctx.scale(s, s);
    const p = age * 2.9;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-80, 15, -110, 24 * sin(p - 1), -196, 34 * sin(p - 2));
    ctx.strokeStyle = "#ffde99";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.save();
    ctx.shadowBlur = 10;
    ctx.shadowColor = "#53ebff";
    ctx.lineWidth = 1.4;
    ctx.strokeStyle = "#acefe7";
    for (let side of [-1, 1]) {
      ctx.save();
      ctx.scale(1, side);
      const y = 60 + 30 * sin(p + side * 0.48),
        b = sin(p - 1.2) * 12;
      const grad = ctx.createLinearGradient(0, 0, 0, y);
      grad.addColorStop(0, "#092443");
      grad.addColorStop(0.45, "#12536b");
      grad.addColorStop(0.85, "#289d9c");
      grad.addColorStop(1, "#afffe0");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(48, -1);
      ctx.bezierCurveTo(45, 21, 6, y * 0.38, -59, y);
      ctx.bezierCurveTo(-35, y * 0.58 + b, -41, 24, -76, 0);
      ctx.fill();
      ctx.stroke();
      ctx.clip();
      ctx.shadowBlur = 0;
      for (let i = 0; i < 20; i++) {
        ctx.beginPath();
        ctx.moveTo(27 - i * 3, 0);
        ctx.quadraticCurveTo(
          29 - i * 3,
          16,
          -80 + i * 2,
          y * (1.37 - i * 0.05),
        );
        ctx.strokeStyle = "#81ffeb38";
        ctx.lineWidth = 0.65;
        ctx.stroke();
      }
      for (let i = 0; i < 45; i++) {
        let a = i / 45;
        ctx.fillStyle = i % 3 ? "#b1fff2" : "#ffe4af";
        ctx.beginPath();
        ctx.arc(
          37 - a * 96,
          9 + y * (a * 0.79) + 2 * sin(a * 12),
          0.55 + 1.05 * (1 + sin(i * 4)) * 0.5,
          0,
          TAU,
        );
        ctx.fill();
        ctx.fillRect(
          sin(i * 55) * 42 - 4,
          9 + cos(i * 24) * 17 + y * 0.29,
          1.4,
          1.4,
        );
      }
      ctx.restore();
    }
    ctx.shadowBlur = 0;
    const body = ctx.createLinearGradient(0, -16, 0, 16);
    ["#11395b", "#227581", "#144959", "#061c39", "#0d5360"].forEach((c, i) =>
      body.addColorStop(i / 4, c),
    );
    ctx.fillStyle = body;
    ctx.beginPath();
    ctx.moveTo(-92, 0);
    ctx.bezierCurveTo(-26, -5, 46, -36, 53, 0);
    ctx.bezierCurveTo(46, 36, -26, 5, -92, 0);
    ctx.fill();
    for (let side of [-1, 1]) {
      ctx.save();
      ctx.scale(1, side);
      ctx.fillStyle = "#53aba9";
      ctx.beginPath();
      ctx.moveTo(30, 14);
      ctx.bezierCurveTo(48, 25, 59, 19, 67, 8);
      ctx.quadraticCurveTo(55, 17, 39, 7);
      ctx.fill();
      ctx.fillStyle = "#070f21";
      ctx.beginPath();
      ctx.ellipse(37, 12, 5, 3, 0.1, 0, TAU);
      ctx.fill();
      ctx.fillStyle = "#ffe7a6";
      ctx.beginPath();
      ctx.arc(39, 12, 1.7, 0, TAU);
      ctx.fill();
      for (let i = 0; i < 13; i++) {
        ctx.fillStyle = "#8fddd7";
        ctx.beginPath();
        ctx.arc(24 - i * 6, 4 + sin(i * 0.49) * 3, 0.7, 0, TAU);
        ctx.fill();
      }
      ctx.restore();
    }
    ctx.restore();
    ctx.restore();
  }
  let overlayDirty = false;
  function draw(now) {
    if (!bay.open) return;
    frame = requestAnimationFrame(draw);
    // 3D theo nhịp làm mới màn hình. Giữ chế độ giảm chuyển động và nhịp tranh dự phòng.
    if (slow.matches ? now - last < 65 : !engine && now - last < 15) return;
    last = now;
    t = (now - start) / 1000;
    // Khi kính trong suốt không cần xóa và gửi lại cả canvas. Xóa lần cuối khi hiệu ứng tắt.
    while (waves.length && t - waves[0][2] > 1.6) waves.shift();
    const starsVisible = found.length > 1 && (found.length < 4 || t - flight < 1.1);
    const drawOverlay = !engine || waves.length > 0 || starsVisible;
    if (overlayDirty || drawOverlay) ctx.clearRect(0, 0, W, H);
    overlayDirty = drawOverlay;
    if (engine) {
      engine.draw(
        now,
        flight >= 0 ? t - flight : -1,
        expedition || stage >= 2 || school >= 0,
      );
    } else {
      if (art.naturalWidth)
        ctx.drawImage(art, ox, oy, 1672 * scale, 941 * scale);
      if (!slow.matches) water();
    }
    if (!beat.hidden) {
      const k = Math.round(t / period),
        dist = Math.abs(t - k * period);
      beat.classList.toggle("on", slow.matches || dist < 0.52);
      beat.querySelector("i").style.transform =
        "scale(" + (slow.matches ? 1 : 0.82 + dist * 0.58) + ")";
      const counter = beat.querySelector("b");
      if (counter.textContent !== score + " / 3") counter.textContent = score + " / 3";
      if (beatIndex !== k && dist < 0.48) {
        beatIndex = k;
        if (!document.hidden) AmThanh.tiengVinh(392);
      }
    }
    if (!engine && (stage >= 2 || school >= 0))
      fish(slow.matches ? 3 : t - school);
    if (starsVisible) {
      ctx.strokeStyle = "#fff7ca";
      ctx.beginPath();
      for (let i of found) ctx.lineTo(stars[i][0] * W, stars[i][1] * H);
      ctx.stroke();
    }
    if (!engine && flight >= 0) manta(slow.matches ? 5 : t - flight);
    for (let [x, y, time] of waves) {
      let f = (t - time) / 1.6;
      if (f > 1) continue;
      ring(x, y, 8 + f * 130, 1, (1 - f) * 0.86);
      ring(x, y, 5 + f * 95, 1, (1 - f) * 0.6, "#ffe9ae");
    }
  }
})();
