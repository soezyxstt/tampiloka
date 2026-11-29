import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";

const origin = process.argv[2] || "http://127.0.0.1:4173";
const output = process.argv[3];
if (output) await mkdir(output, { recursive: true });
const browser = await chromium.launch({ args: ["--no-sandbox"] });

try {
  for (const width of [1440, 768, 390, 320]) {
    const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: "reduce" });
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    page.on("response", response => {
      if (["stylesheet", "script"].includes(response.request().resourceType()) && response.status() >= 400) {
        errors.push(response.request().resourceType() + " HTTP " + response.status());
      }
    });
    for (const [route, name] of [["/", "home"], ["/en", "home-en"], ["/paket?family=cafe&billing=annual", "pricing"], ["/en/pricing", "pricing-en"]]) {
      const response = await page.goto(new URL(route, origin).href, { waitUntil: "load" });
      assert.equal(response?.status(), 200, route);
      await page.locator(".site-header").waitFor({ state: "visible" });
      await page.evaluate(() => document.fonts.ready);
      const label = route + " at " + width + "px";
      const styles = await page.evaluate(() => {
        const read = selector => {
          const node = document.querySelector(selector);
          if (!node) return null;
          const css = getComputedStyle(node);
          return { display: css.display, visibility: css.visibility, position: css.position, gap: css.gap, height: node.getBoundingClientRect().height };
        };
        return {
          header: read(".site-header"),
          desktop: read(".header-desktop-nav"),
          mobile: read(".header-mobile-actions"),
          panel: read(".header-subnav__panel"),
          footer: read(".footer-main"),
          language: [...document.querySelectorAll(".language-switcher")].filter(node => node.getClientRects().length).map(node => getComputedStyle(node).display),
          overflow: document.documentElement.scrollWidth > innerWidth,
        };
      });
      assert.equal(styles.header.display, "flex", label + ": header layout");
      assert.equal(styles.header.position, "sticky", label + ": shared navigation CSS loaded");
      assert.ok(styles.header.height <= 125, label + ": header must not expand into the page");
      assert.equal(styles.desktop.display, width >= 768 ? "flex" : "none", label + ": desktop visibility");
      assert.equal(styles.mobile.display, width >= 768 ? "none" : "flex", label + ": mobile visibility");
      assert.equal(styles.panel.position, "absolute", label + ": dropdown is positioned");
      assert.equal(styles.panel.visibility, "hidden", label + ": dropdown initially hidden");
      // A flex item blockifies inline-flex to flex in computed styles.
      assert.equal(styles.language.length, 1, label + ": only one visible language switcher");
      assert.ok(["flex", "inline-flex"].includes(styles.language[0]), label + ": language switcher uses flex layout");
      assert.equal(styles.footer.display, "grid", label + ": shared footer CSS loaded");
      assert.equal(styles.overflow, false, label + ": no horizontal overflow");
      await page.locator(".site-loader").waitFor({ state: "detached" });
      if (output) await page.screenshot({ path: output + "/" + name + "-" + width + ".png" });
      if (width >= 768) {
        const trigger = page.locator(".header-subnav__trigger");
        await trigger.focus();
        await page.keyboard.press("Enter");
        await page.waitForFunction(() => {
          const panel = document.querySelector(".header-subnav__panel");
          return panel?.getAttribute("data-open") === "true" && getComputedStyle(panel).visibility === "visible";
        });
        await page.keyboard.press("Escape");
        await page.waitForFunction(() => getComputedStyle(document.querySelector(".header-subnav__panel")).visibility === "hidden");
      } else {
        await page.locator(".header-menu-trigger").click();
        await page.locator(".header-sheet").waitFor({ state: "visible" });
        const toggle = page.locator(".header-sheet__toggle");
        await toggle.click();
        await page.waitForFunction(() => document.querySelector(".header-sheet__submenu")?.getAttribute("data-open") === "true");
        await page.keyboard.press("Escape");
        await page.keyboard.press("Escape");
        await page.locator(".header-sheet").waitFor({ state: "hidden" });
      }
    }
    assert.deepEqual(errors, [], "No runtime or asset errors at " + width + "px");
    console.log("Shared header, dropdown, footer and navigation verified at " + width + "px in ID and EN.");
    await page.close();
  }
  const noJs = await browser.newPage({ viewport: { width: 1440, height: 900 }, javaScriptEnabled: false });
  await noJs.goto(origin, { waitUntil: "load" });
  assert.equal(await noJs.locator(".header-mobile-actions").evaluate(el => getComputedStyle(el).display), "none");
  assert.equal(await noJs.locator(".header-subnav__panel").evaluate(el => getComputedStyle(el).visibility), "hidden");
  if (output) await noJs.screenshot({ path: output + "/home-no-js.png" });
  await noJs.close();
  console.log("Shared CSS also works without JavaScript.");
} finally {
  await browser.close();
}
