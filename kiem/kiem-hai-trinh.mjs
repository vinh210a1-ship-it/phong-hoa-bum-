// node kiem/kiem-hai-trinh.mjs [URL] [thư mục ảnh]
// Chỉ dùng hồ sơ tạm. Điều khiển thật qua giao diện kể cả sau khi tải lại.
import { chromium } from "playwright";
import assert from "node:assert/strict";
import { join } from "node:path";
const browser = await chromium.launch(
  process.platform === "win32" ? { channel: "chrome" } : {},
);
try {
  const p = await browser.newPage({ viewport: { width: 1366, height: 768 } });
  p.setDefaultTimeout(12000);
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => {
    if (m.type() === "error" || /NaN|WebGL 2|shader error/i.test(m.text()))
      errors.push(m.text());
  });
  p.on("response", (r) => {
    if (r.status() >= 400) errors.push(r.url());
  });
  const c = (s) => p.locator(s).first().click(),
    wait = (t) => p.waitForTimeout(t);
  const shot = async (name) => {
    if (process.argv[3])
      await p.screenshot({
        path: join(process.argv[3], name + ".jpg"),
        quality: 90,
      });
  };
  await p.goto(process.argv[2] || "http://127.0.0.1:5174/");
  await c("#vIntro");
  await wait(2000);
  for (let i = 0; i < 4; i++) {
    if (i) {
      await p.locator("#vRoutes button").nth(i).click();
      await wait(1000);
    }
    assert.ok(await p.isVisible("#vSea"));
    assert.ok(
      await p.evaluate(
        () => !!document.querySelector("#vSea").getContext("webgl2"),
      ),
    );
    await shot("vung-" + i);
    if (i === 0) {
      await c("#vTime");
      await wait(2050);
      await shot("dem");
      await c("#vClean");
      await wait(250);
      await shot("kinh");
      await c("#vClean");
      await c("#vTime");
      await c("#vSound");
      await c("#vSound");
      await p.mouse.move(450, 410);
      await p.mouse.down();
      await p.mouse.move(770, 320, { steps: 8 });
      await p.mouse.up();
      await wait(380);
      await shot("goc");
      await c("#vHome");
    }
    if (i === 1 || i === 2) {
      await p.keyboard.down("e");
      await p.waitForFunction(
        (h) =>
          parseInt(document.querySelector("#vRange").textContent.slice(2)) >= h,
        i === 1 ? 13 : 27,
      );
      await p.keyboard.up("e");
      await wait(540);
    }
    await p.keyboard.down("w");
    await p.waitForFunction(
      (i) =>
        JSON.parse(localStorage.getItem("phb:hai-trinh") || "[]").includes(i),
      i,
    );
    await p.keyboard.up("w");
    await wait(420);
    console.log(await p.innerText("#vLine"));
  }
  await shot("bon-mau");
  await c("#vExit");
  await wait(350);
  const before = await p.evaluate(() => window.__phb.G.diem);
  await p.reload();
  await c("#nVao");
  await wait(1750);
  assert.equal(await p.evaluate(() => window.__phb.G.diem), before);
  assert.ok(
    await p.evaluate(
      () =>
        CheTao.NV.has("ht-du") &&
        CheTao.NV.has("ht-mau") &&
        ["r-cauvong", "r-trang", "r-may", "r-bot", "r-yen"].every((x) =>
          CheTao.coNL(x),
        ),
    ),
  );
  await c("#nBanDo");
  await shot("dia-do");
  await c("#nDongBD");
  await p.setViewportSize({ width: 390, height: 760 });
  await c("#vExplore");
  await wait(1650);
  await shot("doc");
  await c("#vExit");
  assert.deepEqual(errors, []);
  console.log(
    "ĐẠT • 4 thế giới 3D, 2 nhiệm vụ, mẫu, điểm, nhớ sau tải lại, đóng mở lại.",
  );
} finally {
  await browser.close();
}
