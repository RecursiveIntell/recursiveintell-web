import { test } from "node:test";
import assert from "node:assert/strict";
import {
  calculateRoi,
  evaluate,
  fieldsFor,
  toolList,
} from "../app/lib/consulting/tools.ts";
import { integrations } from "../app/data/consulting/integrations.ts";

const options = { vendors: integrations };
const example = {
  staff: "3",
  hours: "5",
  rate: "22",
  share: "50",
  adoption: "80",
  setup: "1000",
  service: "299",
  usage: "40",
  oversight: "1",
};
const initial = (tool, index = 0) =>
  Object.fromEntries(
    fieldsFor(tool, options).map(({ id, choices, initial }) => [
      id,
      choices?.[index][0] ?? initial,
    ]),
  );
function near(n, expected) {
  assert(Math.abs(n - expected) < 1e-8, `${n} differed from ${expected}`);
}

test("ROI recovers gross hours before review, prices that review, and rounds only for display", () => {
  const totals = calculateRoi(example);
  near(totals.recovered, 26);
  near(totals.gross, 572);
  near(totals.recurring, 434 + 1 / 3);
  near(totals.net, 137 + 2 / 3);
  near(totals.year, 652);
  near(totals.payback, 1000 / (137 + 2 / 3));
  assert.deepEqual(
    evaluate("roi", example).metrics.map(([, value]) => value),
    ["26 h", "$572.00", "$434.33", "$137.67", "$652.00", "7.3 months"],
  );
  near(calculateRoi({ ...example, adoption: "40.5" }).recovered, 13.1625);
  near(calculateRoi({ ...example, oversight: ".5" }).recurring, 339 + 143 / 3);
});

test("ROI accepts zero, excludes payback for nonpositive net and rejects invalid or extreme inputs", () => {
  assert.equal(calculateRoi({ ...example, setup: "0" }).payback, 0);
  for (const id of ["staff", "rate", "hours", "share", "adoption"]) {
    const totals = calculateRoi({ ...example, [id]: "0" });
    assert.equal(totals.gross, 0);
    assert(totals.net < 0 && totals.year < 0);
    assert.equal(totals.payback, null);
  }
  const zero = Object.fromEntries(Object.keys(example).map((k) => [k, "0"]));
  assert.deepEqual(calculateRoi(zero), {
    recovered: 0,
    gross: 0,
    recurring: 0,
    net: 0,
    year: 0,
    payback: null,
  });
  const maxima = Object.fromEntries(
    fieldsFor("roi").map(({ id, max }) => [id, String(max)]),
  );
  assert(Number.isFinite(calculateRoi(maxima).net));
  assert.equal(calculateRoi({ ...example, staff: "0.5" }), null);
  for (const { id, max } of fieldsFor("roi")) {
    for (const value of [
      "",
      " ",
      "-1",
      "1e500",
      null,
      undefined,
      Infinity,
      "NaN",
      "0xFF",
      "%",
      String(max + 1),
    ]) {
      assert.equal(evaluate("roi", { ...example, [id]: value }), null);
    }
  }
});

test("every selection is deterministic, incomplete answers never produce advice", () => {
  assert.equal(new Set(toolList.map((t) => t.id)).size, 6);
  for (const { id: tool } of toolList) {
    const fields = fieldsFor(tool, options);
    assert.equal(new Set(fields.map((f) => f.id)).size, fields.length);
    assert.equal(evaluate(tool, {}, options), null);
    if (tool === "roi") continue;
    const answers = initial(tool);
    for (const { id, choices } of fields) {
      for (const invalid of ["", "__proto__", "constructor", undefined]) {
        assert.equal(
          evaluate(tool, { ...answers, [id]: invalid }, options),
          null,
        );
      }
      for (const [value] of choices) {
        const modified = { ...answers, [id]: value };
        const output = evaluate(tool, modified, options);
        assert(output.title && output.notes.length && output.links.length);
        assert.deepEqual(evaluate(tool, modified, options), output);
        for (const [label, url] of output.links) {
          assert(label && /^(\/[^/]|https:\/\/)/.test(url));
          assert(!url.includes("undefined"));
        }
      }
    }
  }
});

test("hard stops take precedence over the readiness score", () => {
  const ready = initial("readiness", 2);
  const score = (overrides) =>
    evaluate("readiness", { ...ready, ...overrides });
  assert.match(score({}).title, /focused pilot/);
  for (const id of ["access", "sensitive", "owner", "review", "risk"]) {
    const output = score({ [id]: "0" });
    assert.match(output.title, /Pause/);
    assert.match(output.metrics[0][1], /92%/);
    assert(output.notes.some((note) => note.startsWith("Blocker")));
  }
  assert.match(score({ risk: "1", review: "1" }).title, /Pause/);
  assert.match(score({ risk: "1" }).title, /Assess/);
  assert.match(score(initial("readiness", 1)).title, /Pause/);
  const low = {
    ...initial("readiness"),
    risk: "2",
    owner: "2",
    review: "2",
    sensitive: "2",
    access: "2",
  };
  assert.match(score(low).title, /Organize/);
  assert.match(score({ ...low, volume: "1" }).title, /Assess/);
});

test("solution finder routes industries to relevant demos and pauses on uncertain controls", () => {
  const find = (a) =>
    evaluate("solution-finder", {
      ...initial("solution-finder"),
      pain: "inquiries",
      ...a,
    });
  assert.equal(find({}).links[2][1], "/demos/maintenance");
  assert.equal(
    find({ industry: "contractors" }).links[2][1],
    "/demos/contractors",
  );
  assert.equal(find({ pain: "knowledge" }).links[0][1], "/services/knowledge");
  assert.match(find({ software: "office", budget: "modest" }).title, /pilot/);
  assert.match(find({ software: "office", budget: "small" }).title, /Map/);
  assert.match(find({ approval: "none" }).title, /permissions/);
  assert.match(find({ data: "unknown" }).title, /permissions/);
});

test("one estimate, no package stacking or invented prices", () => {
  const prices = {
    automation: "basic rate",
    pilot: "pilot rate",
    knowledge: "document rate",
    integration: "adapter rate",
    private: "local rate",
    app: "app rate",
    care: "care rate",
  };
  const base = initial("project-estimator");
  const quote = (a) =>
    evaluate("project-estimator", { ...base, ...a }, { prices });
  assert.equal(evaluate("project-estimator", base).metrics[0][1], "By quote");
  for (const [fields, id] of [
    [{}, "automation"],
    [{ logic: "draft" }, "pilot"],
    [{ sources: "docs", logic: "draft" }, "knowledge"],
    [{ connections: "one" }, "integration"],
    [{ host: "private" }, "private"],
    [{ ui: "new" }, "app"],
  ])
    assert.equal(quote(fields).metrics[0][1], prices[id]);
  assert.match(quote({ support: "review" }).notes.at(-1), /care rate/);
  assert.doesNotMatch(quote({ support: "custom" }).notes.at(-1), /care rate/);
  for (const a of [
    { flows: "few" },
    { flows: "many" },
    { logic: "complex" },
    { sources: "risk" },
    { sources: "complex" },
    { connections: "unknown" },
    { connections: "many" },
    { ui: "portal" },
    { host: "unknown" },
    { ui: "new", connections: "one" },
    { host: "private", sources: "docs" },
  ]) {
    assert.equal(quote(a).metrics[0][1], "Custom quote");
    assert.doesNotMatch(JSON.stringify(quote(a)), /basic rate|app rate/);
  }
});

test("vendor documentation is a scoped reference, unknowns and writes remain bounded", () => {
  const check = (vendor, action = "read") =>
    evaluate("integration-check", { vendor, action }, options);
  assert.match(check("aptly").title, /No connection built/);
  assert.match(check("aptly").notes.join(" "), /built-in/);
  for (const vendor of integrations) {
    assert.equal(check(vendor.id).links[0][1], vendor.sourceUrl);
    assert.match(
      check(vendor.id, "write").notes.join(" "),
      /approval before writes/,
    );
  }
  assert.match(check("other").title, /Unknown/);
  assert(!check("other").links.some(([, url]) => url.startsWith("https:")));
});

test("privacy questions stop on unknown authority, risky decisions or processing gaps", () => {
  const review = (a) =>
    evaluate("privacy-check", { ...initial("privacy-check"), ...a });
  assert.match(review({}).title, /Review/);
  for (const warning of [
    { kind: "sensitive" },
    { kind: "unknown" },
    { permission: "no" },
    { review: "risk" },
    { retention: "no" },
    { location: "unknown" },
    { model: "unknown" },
    { model: "external", location: "local" },
  ])
    assert.match(review(warning).title, /Pause/);
});

test("budget bands use supplied rates and owner previews label the estimate", () => {
  const bands = (options) =>
    fieldsFor("solution-finder", options).find((f) => f.id === "budget")
      .choices;
  assert(!JSON.stringify(bands({})).includes("$"));
  assert.deepEqual(
    bands({ budget: { min: 100, max: 2345 } }).map(([, name]) => name),
    ["Under $100", "$100 to under $2,345", "$2,345 or more", "Uncertain"],
  );
  assert.match(
    evaluate("project-estimator", initial("project-estimator"), {
      preview: true,
    }).notes[0],
    /pending approval/,
  );
});
