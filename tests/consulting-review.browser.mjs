// Run only with a matching local owner-review build. Avoid printing draft amounts.
import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import { getPrice, prices, preview } from "../app/data/consulting/pricing.ts";
assert.ok(preview, "Expected RI_PRICE_MODE=owner-review");
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH || "/usr/bin/chromium",
  args: ["--disable-gpu"],
});
try {
  const page = await browser.newPage({
    baseURL: "http://127.0.0.1:" + (process.env.PORT || 3312),
  });
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: width === 390 ? 844 : 960 });
    for (const path of [
      "/pricing",
      "/pricing/support",
      "/tools/project-estimator",
      "/tools/solution-finder",
    ]) {
      await page.goto(path, { waitUntil: "networkidle" });
      assert.match(
        await page.locator("meta[name=robots]").first().getAttribute("content"),
        /noindex/,
      );
      await page.getByText(/Owner review only/).waitFor();
      assert.ok(
        await page.evaluate(
          () => innerWidth >= document.documentElement.scrollWidth,
        ),
      );
      if (path.startsWith("/pricing")) {
        const text = (await page.locator("main").innerText()).toLowerCase();
        for (const row of prices.filter(
          (r) => r.type.startsWith("monthly") === path.endsWith("support"),
        )) {
          assert.ok(text.includes(getPrice(row.id).toLowerCase()), row.id);
          if (row.hours) {
            assert.ok(text.includes(row.hours + " hour"));
            assert.ok(text.includes(row.workflows + " workflow"));
          }
        }
      } else if (path.endsWith("estimator")) {
        for (const el of await page.getByRole("combobox").all())
          await el.selectOption({ index: 1 });
        assert.ok(
          (await page.locator("main").innerText()).includes(
            getPrice("automation"),
          ),
        );
      } else
        assert.match(await page.locator("#budget").innerText(), /Under \$/);
      if (process.env.SCREENSHOTS)
        await page.screenshot({
          path:
            process.env.SCREENSHOTS +
            "/OWNER" +
            path.replaceAll("/", "-") +
            "-" +
            width +
            ".png",
          fullPage: true,
        });
      console.log("PASS", width, path);
    }
  }
  assert.doesNotMatch(
    await (await page.request.get("/sitemap.xml")).text(),
    /<loc>/,
  );
  console.log(
    "PASS owner banner, rates, estimator, budget choices, noindex and empty sitemap",
  );
} finally {
  await browser.close();
}
