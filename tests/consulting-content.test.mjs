import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { services, industries } from "../app/data/consulting/catalog.ts";
import { serviceOffers } from "../app/data/services.ts";
import { integrations } from "../app/data/consulting/integrations.ts";
import {
  prices,
  getPrice,
  preview,
  rated,
} from "../app/data/consulting/pricing.ts";
import { guides, guidesApproved } from "../app/data/consulting/guides.ts";
import { demos } from "../app/demos/catalog.ts";
import { commercialRoutes } from "../app/lib/consulting/routes.ts";
import { inquiry } from "../app/lib/consulting/inquiry.ts";
import { contact, site } from "../app/config/site.ts";
import sitemap from "../app/sitemap.ts";

const unique = (items) => assert.equal(items.length, new Set(items).size);
const references = (keys, items) =>
  keys.forEach((key) =>
    assert.ok(
      items.some((x) => x.id === key),
      key,
    ),
  );
const html = (route) =>
  readFileSync(
    ".next/server/app/" + (route.slice(1) || "index") + ".html",
    "utf8",
  ).replace(
    /<script(?! type="application\/ld\+json")[^>]*>[\s\S]*?<\/script>/g,
    "",
  );
test("catalog keys, proof, canonical packages and approved contact paths agree", () => {
  unique(commercialRoutes);
  for (const list of [
    services,
    industries,
    integrations,
    prices,
    guides,
    demos,
  ]) {
    unique(list.map((x) => x.id));
    for (const item of list) assert.match(item.reviewedAt, /^\d{4}-\d\d-\d\d$/);
  }
  unique(services.flatMap((s) => s.useCases.map((u) => u.id)));
  unique(industries.flatMap((i) => i.workflowIds));
  for (const industry of industries) {
    references(industry.serviceIds, services);
    references(industry.integrationIds, integrations);
    references(industry.demoIds, demos);
    assert.ok(industry.workflows.length >= 3);
  }
  for (const service of services) {
    assert.ok(service.industryIds.length && service.evidenceIds.length);
    references(service.industryIds, industries);
    references(service.integrationIds, integrations);
    references(service.demonstrationIds, demos);
    assert.ok(serviceOffers.some((o) => o.number === service.offerNumber));
    assert.ok(getPrice(service.pricingId));
    const page = html("/services/" + service.id);
    assert.ok(page.includes(getPrice(service.pricingId)));
    assert.equal(
      JSON.parse(
        page.match(/<script type="application\/ld\+json">(.+?)<\/script>/s)[1],
      )["@type"],
      "Service",
    );
    for (const id of service.evidenceIds)
      assert.ok(
        page.includes('data-evidence="' + id + '" href="https://github.com/'),
        service.id + " " + id,
      );
  }
  assert.throws(() => getPrice("imaginary"));
  for (const offer of serviceOffers)
    assert.ok(html("/services").includes('id="offer-' + offer.number + '"'));
});
test("new pages have distinct metadata, SSR links, working fragments, no private routes or forms", () => {
  const map = sitemap().map((o) => new URL(o.url).pathname);
  const titles = [],
    descriptions = [],
    seen = new Set(["/"]),
    pages = new Map();
  for (const route of [
    "/",
    "/contact",
    "/privacy",
    "/services",
    ...commercialRoutes,
  ]) {
    const page = html(route);
    pages.set(route, page);
    const url = site.url + (route === "/" ? "" : route);
    assert.ok(page.includes('rel="canonical" href="' + url + '"'), route);
    assert.ok(page.includes('property="og:url" content="' + url + '"'), route);
    assert.equal(page.match(/<h1\b/g)?.length, 1, route);
    titles.push(page.match(/<title>(.*?)<\/title>/s)[1]);
    descriptions.push(page.match(/name="description" content="([^"]+)"/)[1]);
    assert.match(page, /href="\/contact\/project"/);
    assert.doesNotMatch(
      page,
      /<form\b|href="\/bridge|\/api\/bridge|[?&]access_token=/,
    );
    const approved =
      !preview && (!route.startsWith("/guides") || guidesApproved);
    assert.equal(map.includes(route), approved, route);
    assert.equal(
      page.includes('name="robots" content="noindex'),
      !approved,
      route,
    );
  }
  unique(titles);
  unique(descriptions);
  for (const route of seen) {
    const page = pages.get(route);
    if (!page) continue;
    for (const [, href] of page.matchAll(/<a\b[^>]*? href="([/#][^"]*)"/g)) {
      const { pathname, hash } = new URL(href, site.url + route);
      const target = pages.get(pathname) ?? html(pathname);
      if (hash)
        assert.ok(
          target.includes('id="' + hash.slice(1) + '"'),
          route + " → " + href,
        );
      seen.add(pathname);
    }
  }
  assert.deepEqual(
    commercialRoutes.filter((r) => !seen.has(r)),
    [],
  );
  assert.ok(!map.includes("/bridge"));
});
test("default prices are fail closed and review data requires an explicit mode", () => {
  if (!preview && !rated) {
    assert.ok(
      prices.every((p) => p.approvalStatus === "pending" && p.min === null),
    );
    for (const path of [
      "/pricing",
      "/pricing/support",
      "/tools/project-estimator",
    ])
      assert.doesNotMatch(html(path), /\$\d/);
  }
  const run = (mode, book) =>
    spawnSync(
      process.execPath,
      [
        "--input-type=module",
        "-e",
        'import {getPrice} from "./app/data/consulting/pricing.ts"; console.log(getPrice("automation"))',
      ],
      {
        encoding: "utf8",
        env: {
          ...process.env,
          RI_PRICE_MODE: mode,
          RI_RATE_BOOK: JSON.stringify(book),
        },
      },
    );
  const fixture = Object.fromEntries(
    prices.map(({ id }) => [
      id,
      {
        min: id === "discovery" ? 0 : 111,
        max: 222,
        minutes: "15",
        workflows: 1,
        hours: 1,
      },
    ]),
  );
  assert.equal(run("", fixture).stdout.trim(), "By quote");
  assert.equal(run("owner-review", fixture).stdout.trim(), "$111–$222");
  assert.equal(run("published", {}).status, 1);
  fixture.automation.max = 5;
  assert.equal(run("owner-review", fixture).status, 1);
});
test("project summary treats all input as text, with a copy-only path for long links", () => {
  assert.equal(inquiry({ problem: " " }, contact.email).error, "problem");
  assert.equal(
    inquiry({ problem: "a", outcome: "z".repeat(301) }, contact.email).error,
    "outcome",
  );
  const { href } = inquiry(
    { problem: "A & B\r\nbcc=bad", outcome: "? # + café" },
    contact.email,
  );
  const url = new URL(href);
  assert.equal(url.searchParams.size, 2);
  assert.match(url.searchParams.get("body"), /A & B bcc=bad/);
  assert.equal(
    inquiry({ problem: "月".repeat(300), outcome: "ok" }, contact.email).href,
    null,
  );
});

test("Josh, the studio, and each service share stable and visible public identities", () => {
  const data = (route) =>
    JSON.parse(
      html(route).match(
        /<script type="application\/ld\+json">(.+?)<\/script>/s,
      )[1],
    );
  const root = data("/")["@graph"];
  const org = root.find((node) => node["@type"] === "Organization");
  const person = root.find((node) => node["@type"] === "Person");
  const website = root.find((node) => node["@type"] === "WebSite");
  assert.equal(org.founder["@id"], person["@id"]);
  assert.equal(website.publisher["@id"], org["@id"]);
  assert.equal(person.name, contact.name);
  assert.equal(person.url, site.url + "/josh");
  for (const profile of person.sameAs) {
    assert.ok(html("/josh").includes('href="' + profile + '"'));
  }
  for (const [path, type, entity] of [
    ["/josh", "ProfilePage", person],
    ["/about", "AboutPage", org],
  ]) {
    const page = data(path)["@graph"].find((node) => node["@type"] === type);
    assert.equal(page.url, site.url + path);
    assert.deepEqual(page.mainEntity, entity);
  }
  for (const service of services) {
    const record = data("/services/" + service.slug);
    assert.equal(record.provider["@id"], org["@id"]);
    assert.equal(record.name, service.name);
  }
});

test("research links use the public inventory and keep measurement limits visible", () => {
  const research = html("/research");
  const inventory = JSON.parse(
    readFileSync("app/data/public-repositories.json", "utf8"),
  );
  const urls = inventory.repositories.map((repo) => repo.url);
  unique(urls);
  assert.equal(urls.length, inventory.total_public_repositories);
  const portfolio = html("/portfolio");
  for (const repo of inventory.repositories) {
    assert.equal(repo.url, "https://github.com/RecursiveIntell/" + repo.name);
    assert.ok(portfolio.includes('href="' + repo.url + '"'));
  }
  for (const [, url] of research.matchAll(
    /href="(https:\/\/github.com\/RecursiveIntell\/[^"/]+)\b/g,
  )) {
    assert.ok(urls.includes(url), url);
  }
  assert.match(research, /39\.52 characters per second/);
  assert.match(research, /7\.203125 oracle PPL to 24\.234375/);
  assert.match(research, /one combined sequence/);
  assert.match(html("/josh"), /href="\/research"/);
  assert.equal(
    sitemap().some((item) => item.url === site.url + "/research"),
    !preview,
  );
});
