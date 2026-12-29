import { chromium } from "playwright-core";
import { AxeBuilder } from "@axe-core/playwright";
import { mkdirSync } from "node:fs";
const browser = await chromium.launch({ channel: "chrome", headless: true });
const base = "http://127.0.0.1:4321";
mkdirSync("review", { recursive: true });
try {
  for (const [width, height, colorScheme] of [
    [1440, 920, "dark"],
    [390, 844, "light"],
    [820, 1000, "light"],
    [320, 700, "dark"],
  ]) {
    const c = await browser.newContext({
      viewport: { width, height },
      colorScheme,
    });
    const p = await c.newPage();
    p.on("pageerror", (e) => {
      console.error(e);
      process.exitCode = 1;
    });
    p.on("response", (res) => {
      if (res.status() >= 400) {
        console.log(res.url(), res.status());
        process.exitCode = 1;
      }
    });
    await p.goto(base);
    await p.evaluate(() => document.fonts.ready);
    await p.waitForSelector("canvas.ready", { timeout: 3500 });
    await p.waitForTimeout(500);
    await p.screenshot({ path: "review/" + width + ".png" });
    await p.locator(".pause").click();
    await p.getByLabel("Play animation").click();
    await p.locator(".theme").click();
    if (width < 800) await p.locator(".menu").click();
    await p.locator('nav a[href="/about/"]').click();
    await p.waitForURL("**/about/");
    if (
      (await p.evaluate(
        () => getComputedStyle(document.documentElement).colorScheme,
      )) === colorScheme
    )
      throw Error("Theme lost");
    await p.emulateMedia({ reducedMotion: "reduce" });
    for (const url of [
      "/",
      "/about/",
      "/work/",
      "/work/ycotek/",
      "/work/sipradi/",
      "/work/leapfrog/",
    ]) {
      await p.goto(base + url);
      await p.evaluate(() => document.fonts.ready);
      if (
        await p.evaluate(
          () => document.documentElement.scrollWidth > innerWidth,
        )
      )
        throw Error("Overflow " + url + width);
      if (url === "/" && (await p.locator(".pause").isVisible()))
        throw Error("Motion");
      if (width === 1440 || width === 390) {
        const { violations } = await new AxeBuilder({ page: p })
          .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
          .analyze();
        for (const v of violations) {
          console.log(width, url, v.id, v.nodes[0].target);
          process.exitCode = 1;
        }
      }
    }
    await c.close();
    console.log("Checked", width);
  }
} finally {
  await browser.close();
}
