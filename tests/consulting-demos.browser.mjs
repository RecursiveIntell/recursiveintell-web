import assert from "node:assert/strict";

// Supply a Playwright page with baseURL set to the local production server.
export async function checkDemos(page) {
  const panel = page.getByRole("region", { name: "Interactive simulation" });
  const button = (name) => panel.getByRole("button", { name, exact: true });
  const sample = panel.getByRole("combobox", {
    name: /^Sample (scenario|question)$/,
  });
  const reset = () => button("Reset demo").click();
  const receipt = async (expected) =>
    assert.match(await panel.getByRole("status").innerText(), expected);
  const blocked = async (name) =>
    assert.equal(await button(name).isDisabled(), true, name);
  const navigate = async (route) => {
    await page.goto(`/demos/${route}`, { waitUntil: "networkidle" });
    await panel.getByText(/fictional data.*predefined responses/i).waitFor();
  };
  const unexpected = [];
  // Allow ordinary Next navigation, script loads and same-site route prefetches.
  function observe(request) {
    const url = new URL(request.url());
    if (
      url.origin !== new URL(page.url()).origin ||
      !["GET", "HEAD"].includes(request.method()) ||
      url.pathname.startsWith("/api/")
    )
      unexpected.push(url.pathname);
  }

  await navigate("maintenance");
  page.on("request", observe);
  try {
    const draft = panel.getByLabel("Reply draft");
    await blocked("Simulate work order");
    await draft.fill("   ");
    await blocked("Approve draft");
    await draft.fill("Fictional reply for the sample.");
    await button("Approve draft").press("Enter");
    await blocked("Approve draft");
    assert.equal(await draft.isEditable(), false);
    await button("Simulate work order").press("Space");
    await receipt(/WO-17/);
    await blocked("Simulate work order");
    await reset();
    assert.match(await draft.inputValue(), /sink/);
    await receipt(/Awaiting staff/);
    for (const index of [1, 2]) {
      await sample.selectOption(String(index));
      await button("Reject draft").click();
      await blocked("Simulate work order");
      await blocked("Approve draft");
      await receipt(/Rejected/);
    }
    for (const index of [3, 4]) {
      await sample.selectOption(String(index));
      await receipt(/emergency procedure/);
      assert.equal(await button("Simulate work order").count(), 0);
      assert.equal(await draft.count(), 0);
    }
    await reset();
    assert.equal(await sample.inputValue(), "0");

    await navigate("contractors");
    await blocked("Approve estimate");
    await panel.getByLabel("Site access").selectOption({ index: 1 });
    await panel.getByLabel("Sample approved price list").selectOption("1");
    const count = panel.getByRole("spinbutton");
    await count.fill("100");
    await blocked("Approve estimate");
    await count.fill("3");
    assert.match(await panel.innerText(), /3 × \$120 = \$360/);
    await blocked("Simulate follow-up");
    await button("Approve estimate").click();
    await button("Simulate follow-up").click();
    await receipt(/F-28.*\$360/);
    await blocked("Simulate follow-up");
    await sample.selectOption("1");
    await blocked("Approve estimate");
    await button("Reject draft").click();
    await receipt(/Rejected/);
    await blocked("Simulate follow-up");
    await reset();
    assert.equal(await count.inputValue(), "2");

    await navigate("knowledge");
    await receipt(/shift book/);
    assert.match(await panel.innerText(), /v3.1/);
    await sample.selectOption("1");
    await receipt(/policy owner/);
    assert.match(await panel.innerText(), /v2\.4[\s\S]*v1\.3/);
    await sample.selectOption("2");
    await receipt(/can’t establish/);
    const sources = panel
      .getByRole("heading", { name: "Source excerpts" })
      .locator("..");
    assert.match(await sources.innerText(), /No matching passage/);
    assert.equal(await sources.locator("blockquote").count(), 0);
    await reset();
    await receipt(/shift book/);

    await navigate("workflow");
    const outcomes = [
      /recorded once/,
      /Denied\. No task/,
      /Outcome unknown/,
      /No second task/,
    ];
    for (const [i, expected] of outcomes.entries()) {
      await sample.selectOption(String(i));
      await receipt(/Waiting to run/);
      await button("Run simulation").click();
      await receipt(expected);
      await blocked("Run simulation");
    }
    await reset();
    await receipt(/Waiting to run/);
    assert.deepEqual(unexpected, []);
  } finally {
    page.off("request", observe);
  }
}
