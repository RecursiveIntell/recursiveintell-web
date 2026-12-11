import test from "node:test";
import assert from "node:assert/strict";
import {
  demos,
  requests,
  questions,
  jobs,
  traces,
} from "../app/demos/catalog.ts";
import { estimate, review } from "../app/demos/review.ts";

test("all four browser simulations have stable, unique cases and limits", () => {
  assert.deepEqual(demos.map((d) => d.id).sort(), [
    "contractors",
    "knowledge",
    "maintenance",
    "workflow",
  ]);
  for (const demo of demos) {
    assert.equal(demo.mode, "simulation");
    assert.ok(demo.limitations);
    assert.equal(new Set(demo.scenarioIds).size, demo.scenarioIds.length);
  }
  assert.deepEqual(
    requests.filter((r) => !r.draft).map((r) => r.id),
    ["emergency", "unknown"],
  );
  assert.deepEqual(
    questions.map((q) => q.sources.length),
    [1, 2, 0],
  );
  assert.deepEqual(
    traces.map((t) => t.id),
    ["success", "denial", "timeout", "duplicate"],
  );
});

test("approval is required, a rejection is final and repeated actions are inert", () => {
  const actions = ["incomplete", "ready", "approve", "reject", "record"];
  for (const stage of ["blocked", "rejected", "recorded"]) {
    for (const action of actions) assert.equal(review(stage, action), stage);
  }
  assert.equal(review("incomplete", "approve"), "incomplete");
  assert.equal(review("ready", "record"), "ready");
  assert.equal(review("ready", "reject"), "rejected");
  assert.equal(review("incomplete", "reject"), "rejected");
  const approved = ["ready", "incomplete", "ready", "approve"].reduce(
    review,
    "incomplete",
  );
  assert.equal(approved, "approved");
  for (const action of actions.slice(0, -1))
    assert.equal(review(approved, action), "approved");
  assert.equal(review(approved, "record"), "recorded");
});

test("sample prices use bounded whole quantities and rates only", () => {
  for (const count of [
    "",
    "NaN",
    "Infinity",
    "-1",
    "0",
    "2.5",
    "1e1",
    "100",
    " 1",
  ]) {
    assert.equal(estimate(count, 90), null);
  }
  for (const rate of [0, Infinity, NaN, -1, 0.5, Number.MAX_SAFE_INTEGER]) {
    assert.equal(estimate("2", rate), null);
  }
  for (const job of jobs) {
    for (const rate of job.rates) {
      assert.equal(estimate("1", rate), rate);
      assert.equal(estimate("99", rate), 99 * rate);
    }
  }
});
