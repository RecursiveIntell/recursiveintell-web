import assert from "node:assert/strict";

// Playwright page with baseURL set to the local Next production server.
export async function checkTools(page) {
  const shell = page.locator("[data-tool]");
  const button = (name) => shell.getByRole("button", { name, exact: true });
  const read = () => shell.locator("section").innerText();
  const go = async (tool) => {
    await page.goto("/tools/" + tool, { waitUntil: "networkidle" });
    await page.locator('[data-tool="' + tool + '"]').waitFor();
  };
  const unexpected = [];
  const observe = (req) => {
    const url = new URL(req.url());
    if (
      url.origin !== new URL(page.url()).origin ||
      url.pathname.startsWith("/api/") ||
      !["GET", "HEAD"].includes(req.method())
    )
      unexpected.push(url.pathname);
  };
  const choose = async (tool, index = 1) => {
    await go(tool);
    assert(await button("View result").isDisabled());
    for (const select of await shell.getByRole("combobox").all())
      await select.selectOption({ index });
    await button("View result").press("Enter");
    assert(
      await shell
        .locator("section")
        .evaluate((el) => document.activeElement === el),
    );
  };
  const reset = async () => {
    await button("Reset").click();
    assert(await button("View result").isDisabled());
    assert.equal(await shell.getByRole("combobox").first().inputValue(), "");
  };

  await go("roi");
  page.on("request", observe);
  try {
    await shell.getByLabel("Monthly service (USD)").fill("299");
    assert.match(await read(), /\$137\.67/);
    assert.match(await read(), /7\.3 months/);
    const staff = shell.getByLabel("People doing the task");
    await staff.fill("");
    assert.equal(await staff.getAttribute("aria-invalid"), "true");
    assert.equal(await button("Copy result").count(), 0);
    await staff.fill("0");
    assert.match(await read(), /No projected payback/);
    await button("Reset").click();
    assert.equal(await staff.inputValue(), "3");
    await button("Copy result").click();
    await shell
      .getByText(/Copied to your clipboard|Clipboard unavailable/)
      .waitFor();
    if (await shell.locator("textarea").count())
      assert.match(
        await shell.locator("textarea").inputValue(),
        /Gross time recovered/,
      );

    await choose("readiness", 3);
    assert.match(await read(), /Candidate for a focused pilot/);
    await shell
      .getByLabel("Is access authorized for this use?")
      .selectOption("0");
    assert.match(await read(), /Blocker/);
    await reset();

    await choose("solution-finder");
    await shell.getByLabel("Main problem").selectOption("inquiries");
    assert.equal(
      await shell
        .getByRole("link", { name: "Try a simulation" })
        .getAttribute("href"),
      "/demos/maintenance",
    );
    await shell.getByLabel("Information involved").selectOption("sensitive");
    assert.match(await read(), /permissions and risk/);
    await reset();

    await choose("project-estimator");
    assert.match(await read(), /Basic automation/);
    await shell.getByLabel("Software connections").selectOption("unknown");
    assert.match(await read(), /custom quote required/);
    await reset();

    await choose("integration-check");
    await shell.getByLabel("Software or category").selectOption("aptly");
    await shell.getByLabel("Desired access").selectOption("write");
    assert.match(await read(), /approval before writes/);
    assert.match(await read(), /No connection built/);
    await shell.getByLabel("Software or category").selectOption("other");
    assert.match(await read(), /Unknown connection/);
    await reset();

    await choose("privacy-check");
    await shell.getByLabel("Authorized use").selectOption("no");
    assert.match(await read(), /Pause before using real records/);
    await reset();
    assert.deepEqual(unexpected, []);
  } finally {
    page.off("request", observe);
  }
}
