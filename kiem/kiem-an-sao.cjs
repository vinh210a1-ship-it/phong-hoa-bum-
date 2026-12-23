// Hồ sơ tạm đã có bốn mẫu. Kiểm riêng bốn thử thách và pha thuốc.
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
(async () => {
  const b = await chromium.launch({ channel: "chrome" });
  try {
    const p = await b.newPage({ viewport: { width: 1220, height: 716 } });
    p.setDefaultTimeout(9000);
    let w = (t) => p.waitForTimeout(t),
      c = (s) => p.locator(s).first().click(),
      snap = (n) =>
        p.screenshot({
          path:
            (process.env.TEMP || require("os").tmpdir()) +
            "/proof" +
            n +
            ".jpg",
          quality: 91,
        });
    p.on("pageerror", (e) => console.log(e.stack));
    p.on("console", (m) => {
      if (m.type() == "error" || m.text().includes("NaN"))
        console.log(m.text().slice(0, 430));
    });
    await p.goto("http://127.0.0.1:5174/");
    await p.evaluate(() => localStorage.setItem("phb:hai-trinh", "[0,1,2,3]"));
    await p.reload();
    await c("#vIntro");
    await w(1700);
    await p.evaluate(() => {
      window.notes = [];
      new MutationObserver((ms) => {
        for (let m of ms)
          if (m.target.classList.contains("shine"))
            notes.push(m.target.textContent);
      }).observe(document.querySelector("#vTargets"), {
        subtree: true,
        attributes: true,
        attributeFilter: ["class"],
      });
    });
    for (let i = 0; i < 4; i++) {
      if (i) {
        await p.locator("#vRoutes button").nth(i).click();
        await w(650);
      }
      await c("#vBonus");
      await w(820);
      if (process.argv[2]) await snap(i);
      if (i === 0) {
        await w(1770);
        for (let name of await p.evaluate(() => notes.slice())) {
          await p
            .locator("#vTargets button")
            .nth(["I", "II", "III"].indexOf(name))
            .click();
          await w(110);
        }
      }
      if (i === 1) {
        for (let j = 0; j < 3; j++) {
          await p.locator(".firebug").nth(j).click({ force: true });
          await w(80);
        }
      }
      if (i === 2) {
        for (let [y, z] of [
          [22, 18],
          [31, -7],
          [19, -33],
        ]) {
          if (y !== 22) {
            const key = y > 22 ? "e" : "q";
            await p.keyboard.down(key);
            await p.waitForFunction((y) => {
              const h = parseInt(
                document.querySelector("#vRange").textContent.slice(2),
              );
              return y === 31 ? h >= 28 : h <= 22;
            }, y);
            await p.keyboard.up(key);
            await w(450);
          }
          await p.keyboard.down("w");
          await p.waitForFunction(
            (j) =>
              document
                .querySelector("#vLine")
                .textContent.startsWith(j + "/3") ||
              document
                .querySelector("#vBonus")
                .textContent.includes("Chơi lại"),
            [22, 31, 19].indexOf(y) + 1,
          );
          await p.keyboard.up("w");
          await w(560);
        }
      }
      if (i === 3) {
        await c("#vTargets button");
        for (let j = 0; j < 2; j++) {
          await p.waitForSelector(".sonar.matched");
          await w(250);
          await c("#vTargets button");
          await w(120);
        }
        await w(2750);
        if (process.argv[2]) await snap("whale");
      }
      console.log(
        i,
        await p.innerText("#vLine"),
        await p.evaluate(() => localStorage.getItem("phb:dau-sao")),
      );
      assert.ok((await p.innerText("#vBonus")).includes("Chơi lại"));
    }
    await c("#vExit");
    await w(550);
    await c("[data-phong=xuong]");
    await w(600);
    await c("#nTuKhoX");
    await w(400);
    for (let x of ["n-nuoc", "r-cucquang"]) {
      await c('[data-nl="' + x + '"]');
      await w(300);
      if (await p.isVisible("#gOk")) await c("#gOk");
      await w(380);
    }
    await p.keyboard.press("Escape");
    await w(350);
    for (let i = 0; i < 3; i++) await c("#xKhuayNut");
    await c("#xMuc");
    await w(1650);
    if (process.argv[2]) await snap("potion");
    console.log(await p.evaluate(() => [Phong.TUI, CheTao.NV.has("ht-dau")]));
    assert.ok(
      await p.evaluate(() => Phong.TUI.some((x) => x.thuoc === "cucQuang")),
    );
  } finally {
    await b.close();
  }
})();
