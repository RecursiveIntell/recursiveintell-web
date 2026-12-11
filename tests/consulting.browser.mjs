import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { chromium } from "playwright-core";
import axe from "axe-core";
import { checkTools } from "./consulting-tools.browser.mjs";
import { checkDemos } from "./consulting-demos.browser.mjs";
import { commercialRoutes } from "../app/lib/consulting/routes.ts";
import { legacyRouteRedirects } from "../app/config/routes.ts";
import { contact } from "../app/config/site.ts";

const baseURL = "http://127.0.0.1:" + (process.env.PORT || "3311");
const shots = process.env.SCREENSHOTS;
if (shots) await mkdir(shots, { recursive: true });
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH || "/usr/bin/chromium",
  args: ["--disable-gpu"],
});
console.log("Chromium", browser.version(), "axe", axe.version);
const page = await browser.newPage({
  baseURL,
  reducedMotion: "reduce",
  permissions: ["clipboard-read", "clipboard-write"],
});
page.setDefaultTimeout(8000);
const issues = [];
page.on("pageerror", (e) => issues.push(e.message));
const go = async (path) => {
  const res = await page.goto(path);
  assert.equal(res.status(), 200, path);
  await page.evaluate(() => document.fonts.ready);
};
const resize = (width) =>
  page.setViewportSize({ width, height: width < 700 ? 844 : 960 });
async function snap(name, fullPage = false) {
  if (shots)
    await page.screenshot({ path: shots + "/" + name + ".png", fullPage });
}
async function exercise() {
  await resize(390);
  await go("/");
  await page.waitForLoadState("networkidle");
  const menu = page.locator(".studio-menu");
  await menu.press("Enter");
  await page.waitForFunction(
    () => document.activeElement.textContent === "Services",
  );
  const resources = page.getByRole("button", { name: "Resources" });
  await resources.press("Space");
  assert.equal(await resources.getAttribute("aria-expanded"), "true");
  await page.keyboard.press("Tab");
  assert.equal(
    await page.evaluate(() => document.activeElement.pathname),
    "/demos",
  );
  await snap("menu-mobile");
  await page.keyboard.press("Escape");
  assert.equal(
    await resources.evaluate((el) => el === document.activeElement),
    true,
  );
  await page.keyboard.press("Escape");
  assert.equal(
    await menu.evaluate((el) => el === document.activeElement),
    true,
  );
  assert.equal(await menu.getAttribute("aria-expanded"), "false");
  await resize(1440);
  const engineering = page.getByRole("button", { name: "Engineering" });
  await engineering.press("Enter");
  await page
    .getByRole("navigation", { name: "Primary navigation" })
    .getByText("Selected work")
    .press("Enter");
  await page.waitForURL("**/work");
  console.log("PASS navigation and focus");
  await go("/services");
  await page.waitForLoadState("networkidle");
  const search = page.getByRole("search");
  const status = search.getByRole("status");
  await search.getByRole("searchbox").fill("Aptly");
  await search.getByLabel("Industry").selectOption("property-management");
  await search.getByLabel("Capability").selectOption("ai-assistants");
  assert.match(await status.innerText(), /^1 of 13/);
  await search.getByRole("searchbox").fill("noresults99");
  assert.match(await status.innerText(), /^0 of 13/);
  await search.getByText("Reset filters").click();
  assert.match(await status.innerText(), /^13 of 13/);
  console.log("PASS filters");
  await resize(390);
  await go("/contact/project");
  await page.waitForLoadState("networkidle");
  const leaked = [];
  const spy = (req) => {
    if (
      req.url().includes("XYZcheck") ||
      req.method() !== "GET" ||
      !req.url().startsWith(baseURL)
    )
      leaked.push(req.url());
  };
  page.on("request", spy);
  await page.getByText("Review email", { exact: true }).press("Enter");
  assert.equal(await page.evaluate(() => document.activeElement.id), "problem");
  await page.locator("#problem").fill("XYZcheck & job #2? + café");
  await page.locator("#outcome").fill("Draft <b>only</b>");
  await page.locator("#preference").selectOption("Text");
  const mail = new URL(
    await page
      .locator('a[href^="mailto:"]')
      .filter({ hasText: "Open email app" })
      .getAttribute("href"),
  );
  assert.equal(mail.pathname, contact.email);
  assert.equal(mail.searchParams.size, 2);
  const body = await page.getByLabel("Email body").inputValue();
  assert.equal(mail.searchParams.get("body").replaceAll("\r", ""), body);
  assert.match(body, /XYZcheck & job #2\? \+ café/);
  assert.match(body, /<b>only<\/b>/);
  await page.getByText("Copy summary").click();
  await page.getByText(/Copied\. Paste/).waitFor();
  assert.equal(await page.evaluate(() => navigator.clipboard.readText()), body);
  await page.evaluate(() =>
    Object.defineProperty(navigator, "clipboard", {
      value: undefined,
      configurable: true,
    }),
  );
  await page.getByText("Copy summary").click();
  await page.getByText(/Copy the selected text/).waitFor();
  await page.evaluate(() => delete navigator.clipboard);
  await page.getByRole("button", { name: "Reset" }).click();
  assert.equal(await page.locator("#problem").inputValue(), "");
  assert.equal(await page.getByLabel("Email body").count(), 0);
  assert.deepEqual(leaked, []);
  page.off("request", spy);
  console.log(
    "PASS inquiry validation, encoding, clipboard + fallback, reset and no submission",
  );
  for (const width of [390, 1440]) {
    await resize(width);
    for (const check of [checkTools, checkDemos]) {
      await check(page);
      console.log("PASS", width, check.name);
    }
  }
  for (const { source, destination } of legacyRouteRedirects) {
    const res = await page.request.get(source, { maxRedirects: 0 });
    assert.equal(res.status(), 308);
    assert.equal(
      new URL(res.headers().location, baseURL).pathname,
      destination,
    );
  }
  for (const slug of ["services", "tools", "demos", "industries", "guides"]) {
    assert.equal(
      (await page.request.get("/" + slug + "/unknown-test-id")).status(),
      404,
    );
  }
  const bridge = await page.request.get("/bridge");
  assert.match(await bridge.text(), /name="robots" content="noindex/);
  assert.match(bridge.headers()["permissions-policy"], /microphone=\(\)/);
  for (const path of [
    "/",
    "/josh?via=profile",
    "/services/automation",
    "/research",
  ]) {
    const response = await page.request.get(path, {
      headers: { Host: "www.recursiveintell.com" },
      maxRedirects: 0,
    });
    assert.equal(response.status(), 308);
    assert.equal(
      response.headers().location,
      "https://recursiveintell.com" + path,
    );
  }
  console.log("PASS redirects, 404, Bridge metadata and permissions");
}

async function layout() {
  const samples = [
    "/josh",
    "/research",
    "/about",
    "/",
    "/services",
    "/pricing",
    "/contact/project",
    "/industries/property-management",
    "/industries/contractors",
    "/services/technical",
    "/tools/roi",
    "/demos/maintenance",
  ];
  const paths = [
    "/",
    "/josh",
    "/research",
    "/about",
    "/portfolio",
    "/work",
    "/services",
    "/contact",
    "/privacy",
    ...commercialRoutes,
  ];
  for (const path of paths) {
    await resize(1440);
    await go(path);
    await page.addScriptTag({ content: axe.source });
    const result = await page.evaluate(async () => {
      const report = await window.axe.run(document, {
        runOnly: {
          type: "tag",
          values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"],
        },
      });
      return report.violations.map((v) => [
        v.id,
        v.nodes.slice(0, 3).map((n) => n.target),
      ]);
    });
    if (result.length) {
      issues.push([path, result]);
      console.error("axe", path, JSON.stringify(result));
    }
    for (const width of [1440, 1024, 768, 390, 375, 360, 320]) {
      await resize(width);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - innerWidth,
      );
      if (overflow > 0) {
        issues.push([path, width, overflow]);
        console.error("overflow", path, width, overflow);
      }
      if (samples.includes(path) && [390, 1440].includes(width)) {
        const file =
          (path === "/" ? "home" : path.slice(1).replaceAll("/", "-")) +
          "-" +
          width;
        await snap(file);
        if (
          ["/", "/pricing", "/demos/maintenance", "/tools/roi"].includes(path)
        )
          await snap(file + "-full", true);
      }
    }
  }
  console.log(
    paths.length,
    "pages · axe WCAG A/AA tags · widths 320, 360, 375, 390, 768, 1024, 1440",
  );
  await resize(1440);
  await go("/");
  await page.evaluate(() => {
    document.body.style.zoom = "200%";
  });
  assert.equal(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
    true,
    "200% zoom",
  );
  console.log("PASS 200% CSS zoom on home");
}
try {
  if (!process.env.LAYOUT_ONLY) await exercise();
  if (!process.env.ACTIONS_ONLY) await layout();
  assert.deepEqual(issues, []);
  console.log("PASS no JS errors or accessibility/layout failures");
} finally {
  await browser.close();
}
