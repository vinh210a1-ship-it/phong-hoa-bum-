import { chromium } from "playwright";
import assert from "node:assert/strict";
const b = await chromium.launch({ channel: "chrome" });
try {
  const p = await b.newPage({ viewport: { width: 1366, height: 720 } });
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("response", (r) => {
    if (r.status() >= 400) errors.push(r.url());
  });
  const w = (t) => p.waitForTimeout(t),
    c = (s) => p.locator(s).first().click({ timeout: 5000 }),
    snap = async (n) => {
      if (process.argv[2])
        await p.screenshot({
          path: process.argv[2] + "/phb" + n + ".jpg",
          quality: 89,
        });
    };
  await p.goto("http://127.0.0.1:5174/");
  await c("#nVao");
  await w(1800);
  await c("[data-phong=xuong]");
  await w(500);
  await snap(21);
  await c("#vGate");
  await c("#vDo");
  await w(400);
  for (let x of ["n-nuoc", "x-sao"]) {
    await c('[data-nl="' + x + '"]');
    await w(350);
    if (await p.isVisible("#gOk")) await c("#gOk");
    await w(410);
  }
  await p.keyboard.press("Escape");
  await w(400);
  for (let i = 0; i < 3; i++) await c("#xKhuayNut");
  await c("#xMuc");
  await w(1450);
  console.log(await p.evaluate(() => Phong.TUI));
  await snap(22);
  await c("#vGate");
  await w(1600);
  await snap(23);
  for (let i = 0; i < 7 && !(await p.isVisible("#vPearl")); i++) {
    await p.waitForSelector("#vBeat.on", { timeout: 3500 });
    await c("#vBeat");
    await w(1180);
    console.log(await p.innerText("#vLine"));
  }
  await w(1800);
  await snap(24);
  await c("#vPearl");
  await c("#vExit");
  await c("#vGate");
  await c("#vDo");
  await c("#vGate");
  await w(1600);
  await snap(25);
  for (let x of await p.locator("#vStars button").all())
    await x.click({ timeout: 1500 });
  await w(4460);
  await snap(26);
  await p.reload();
  await c("#nVao");
  await w(1650);
  console.log(
    await p.evaluate(() => [localStorage.getItem("phb:vinh:1"), Phong.TUI]),
  );
  assert.equal(await p.evaluate(() => localStorage.getItem("phb:vinh:1")), "4");
  await c("[data-phong=gs]");
  await w(450);
  for (let [id, q] of [
    ["tcVinh", "ronaldo"],
    ["tcLiko", "bí mật"],
  ]) {
    await c("#askGS");
    await c("#" + id);
    await p.fill("#tcO", q, { timeout: 2000 });
    await snap(27);
    await p.press("#tcO", "Enter");
    await w(800);
    console.log(await p.evaluate(() => Array.from(CheTao.NV)));
  }
  assert.ok(
    await p.evaluate(() => CheTao.NV.has("va2") && CheTao.NV.has("la1")),
  );
  await p.setViewportSize({ width: 390, height: 760 });
  await c("[data-phong=xuong]");
  await w(500);
  await snap(28);
  await c("#vGate");
  await w(1650);
  await snap(29);
  await c("#vExit");
  assert.deepEqual(errors, []);
  console.log("OK");
} finally {
  await b.close();
}
