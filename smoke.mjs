import { chromium } from "playwright-core";
import { createServer } from "node:http";
import fs from "node:fs";
import assert from "node:assert/strict";
import { pages } from "./src/lib/pages.mjs";
const dir = process.env.PREVIEWS || "previews/";
fs.mkdirSync(dir, { recursive: true });
const server = createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]);
  if (p === "/favicon.ico") {
    res.writeHead(204);
    return res.end();
  }
  if (!pages.some(([s]) => "/" + s === p) && !p.startsWith("/_next/static/")) {
    res.writeHead(404);
    return res.end();
  }
  if (p.split("/").includes("..")) return res.end();
  if (!p.includes(".")) p = (p === "/" ? "/index" : p) + ".html";
  res.setHeader(
    "Content-Type",
    { js: "application/javascript", css: "text/css", woff2: "font/woff2" }[
      p.split(".").pop()
    ] || "text/html;charset=utf-8",
  );
  res.end(fs.readFileSync("out" + p));
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
let browser;
try {
  browser = await chromium.launch({
    executablePath:
      "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    headless: true,
    args: [
      "--headless=new",
      "--remote-debugging-port=0",
      "--disable-background-networking",
    ],
  });
  const p = await browser.newPage({ deviceScaleFactor: 2 }),
    errors = [];
  p.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  p.on("pageerror", (e) => errors.push(e.message));
  p.setDefaultTimeout(4000);
  async function shot(name, width, height, i) {
    await p.setViewportSize({ width, height });
    if (i !== undefined)
      await p.goto(
        "http://127.0.0.1:" + server.address().port + "/" + pages[i][0],
      );
    await p.waitForTimeout(350);
    assert(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    await p.screenshot({ path: dir + name + ".png" });
  }
  await shot("01-home-desktop", 1440, 1200, 0);
  await p.getByText("Essential Only").click();
  await shot("02-home-log-results", 1440, 1600);
  await shot("03-home-mobile", 390, 1200);
  await p.locator(".mobileMenu summary").click();
  assert.equal(await p.locator(".mobileMenu a:visible").count(), 6);
  await p.locator(".mobileMenu summary").click();
  const events = () =>
    p.evaluate(() =>
      window.__mlcEvents
        .map((e) => e.event)
        .filter((name) => name.startsWith("tool_")),
    );
  await p.getByLabel("Jan 1 odometer").pressSequentially("45000");
  await p.getByLabel("Dec 31 odometer").pressSequentially("57000");
  assert.deepEqual(await events(), ["tool_start"]);
  assert.match(await p.locator(".kpis").innerText(), /Select a tax year/);
  assert(
    await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
  );
  await p.getByRole("button", { name: "Use 2026" }).click();
  assert.equal(await p.locator(".profile select").inputValue(), "2026");
  assert.match(await p.locator(".kpis").innerText(), /1\.13%/);
  await p.waitForTimeout(1400);
  assert.deepEqual(await events(), ["tool_start", "tool_complete"]);
  await p.locator(".profile select").selectOption("All");
  await p.getByText("+ Add Trip").click();
  await p.locator("[aria-label=miles]").last().fill("100");
  assert.match(await p.locator(".parts").innerText(), /125.46/);
  const dl = p.waitForEvent("download");
  await p.getByText("Download CSV").click();
  assert.equal((await dl).suggestedFilename(), "FreeMileageLog-All.csv");
  assert(
    await p.evaluate(() =>
      window.__mlcEvents.some(
        (e) => e.event === "result_download" && e.format === "csv",
      ),
    ),
  );
  await shot("04-split-2026-calc", 1440, 1100, 2);
  assert.match(await p.locator(".result").innerText(), /4,244.50/);
  await shot("05-guide-rideshare", 1440, 1600, 5);
  assert.match(await p.locator(".result").innerText(), /114.75/);
  assert.deepEqual(
    await p.locator("select").last().locator("option").allTextContents(),
    ["Business", "Medical / Moving", "Charity"],
  );
  await p.setViewportSize({ width: 390, height: 1200 });
  for (const [slug] of pages.slice(0, 14)) {
    await p.goto("http://127.0.0.1:" + server.address().port + "/" + slug);
    assert(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      slug,
    );
    assert(
      (await p.locator("main").innerText()).split(/\s+/).length >= 350,
      slug,
    );
  }
  assert.deepEqual(errors, []);
  console.log("Smoke passed");
} finally {
  await browser?.close();
  server.close();
}
