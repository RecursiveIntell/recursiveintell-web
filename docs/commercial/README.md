# Commercial studio handoff

The [work log](WORKLOG.md) records the base and checks. See the [source ledger](sources.md) for dates, scope corrections and limitations. Owner authorized the quote-only site release on December 11, 2026. Rates and new terms require separate approval. Local builds and PR checks do not establish publication.

## Route inventory

Each row below is implemented and verified locally in the default build. Each suffix is a separate static route under the named prefix. Unknown detail IDs return 404. All copy is subject to final editorial review.

| Surface | Routes or suffixes | Status and limits |
| --- | --- | --- |
| Existing surfaces | `/`, `/services`, `/contact`, `/privacy` | Revised. Retain both career and business paths, offer-01 through offer-04, direct links and concept art. |
| Buying | `/pricing`, `/pricing/how-pricing-works`, `/pricing/support`, `/how-we-work`, `/contact/project`, `/faq`, `/data-and-ownership` | Quote-only by default. Inquiry creates an unsent local draft. Terms, fees and service windows pending. |
| Services | `/services/` + ai-consulting, training, automation, ai-assistants, knowledge, custom-software, integrations, documents, reporting, websites, private-ai, managed-ai, technical | 13 pages. Search the 39 examples by task, industry or capability. Confirm capacity for any proposed scope. |
| Industries | `/industries` + property-management, contractors, home-services, professional-services, restaurants, retail, manufacturing, technology | 35 example workflows across eight pages. Fictional situations only. |
| Region | `/locations/north-alabama` | One regional page. Visits and travel require confirmation. |
| Vendor records | `/integrations` | Six documentation reviews. No installed connector or partnership. |
| Tools | `/tools` + roi, readiness, solution-finder, project-estimator, integration-check, privacy-check | Browser-local. Illustrative ROI inputs do not represent fees. Estimator and finder use supplied rates only in authorized builds. |
| Simulations | `/demos` + maintenance, contractors, workflow, knowledge | Four working scripted exercises. No remote access or external action. |
| Comparisons | `/compare` + consulting-options, custom-vs-existing, local-vs-cloud | Shorter comparisons live on the index and in the pricing guide. |
| Guides | `/guides` + first-workflow, scope, maintenance-handoff, contractor-follow-up, human-review, connecting-software, measure-a-pilot | Seven AI-assisted drafts and their index. Accessible via links, noindex and omitted from sitemap until approved. No personal byline. |
| Public research | `/research` | Four linked topics, measured limitations and proposed tests. No private work or unpublished results. |
| Existing engineering | `/josh`, `/about`, `/work`, both Ares case pages, `/systems`, `/ares`, `/evidence`, `/changes`, `/portfolio`, `/pro` | Existing rendered, contribution and public projection checks retained. |
| Other surfaces | `/mnemes`, `/product`, `/node`, `/proof`, `/platform`, `/install`, `/doctrine`, `/workshop`, `/api/workshop`, `/api/portfolio`, `/game/claw`, `/bridge` | Stable paths. The Bridge entry has no search listing. Anonymous HEAD to the separate host returned 401. Signed-in permissions were not exercised. |
| Deferred | Live sandbox, customer portal, managed connections, business assistant, more calculators or city pages, marketing analytics, customer case studies | Require real demand, scoped permissions, controls, costs or evidence. No reservation, payment or submission backend. |

## Maintenance

- Keep the founder page at `/josh`, studio description at `/about` and public profiles in `app/components/PublicIdentity.tsx`. Retain the stable entity IDs in service records. The apex domain owns document canonicals. The www host continues to serve the game and private or API routes directly.
- Refresh `app/data/public-repositories.json` from GitHub’s anonymous owner endpoint. Paginate as necessary. Confirm visibility, review any additions or removals and record only name, public URL, fork and archive flags. Recheck research links and measured limits before updating any claims. Keep the dated snapshot separate from live results.

- Edit shared navigation and contact in `app/config/site.ts`. Keep links and case facts with their existing owners. Service and industry records in `app/data/consulting/catalog.ts` refer to work numbers, demos, vendor IDs and price IDs. The service index sends only the filter fields to the browser. Maintain vendor requirements and dates alongside first-party links.
- Edit server metadata and layouts in the consulting Page component, `app/lib/page-metadata.ts` and `app/consulting.css`. Update the route registry for additional static pages. Keep service schema truthful and omit unavailable prices, addresses and reviews. The server registry drives sitemap inclusion. Guide access remains public even when noindex. Never put private content in a route.
- Preserve manual consent for mail and clipboard. Keep calculators deterministic in `app/lib/consulting/tools.ts`. Unknown permissions always stop a pilot. Use only fictional fixtures under `app/demos`. Check denial, duplicates, uncertain outcomes and recovery before extending the demos.
- The public bundle needs no rates. The server-side pricing registry reads a build-time JSON object keyed by price ID from `RI_RATE_BOOK`. Each non-custom rate requires integer USD min, plus max for ranges. Discovery uses zero and a minutes string. Standard monthly rows need hours and workflows. Keep the file outside the repository. Never use a NEXT_PUBLIC variable. An enabled build deliberately embeds display values in HTML and page data.

## Reproduce

Use the locked dependencies on Node 24. The normal CI path remains unchanged and includes the new commercial checks through npm test. Run the browser suite separately with a compatible Chromium binary. In one terminal run the first block, then use the second terminal for the browser checks.

```sh
npm ci
npm run lint
npx tsc --noEmit
npm test
npm run validate:artifact
npm run start -- -H 127.0.0.1 -p 3311
```

```sh
CHROMIUM_PATH=/usr/bin/chromium SCREENSHOTS=../captures npm run test:browser
```

For a **private local preview**, use a separate clean checkout with npm ci. Set these variables in both terminals. Keep all screenshots and build artifacts private. A robots directive does not protect a server.

```sh
export RI_PRICE_MODE=owner-review
export RI_RATE_BOOK="$(cat ../rates.json)"
npm run build
npm run test:commercial
npm run start -- -H 127.0.0.1 -p 3312
```

In the second terminal run `CHROMIUM_PATH=/usr/bin/chromium node tests/consulting-review.browser.mjs`. Owner review suppresses the sitemap, adds a banner and sets noindex. The existing full regression suite expects an indexable public build. Run it with the default or approved public configuration and a fresh build.

## Approval and release

1. Review the service list, travel, delivery capacity, free introductory call, rate book, usage exclusions, response windows and limits. Check the private margin worksheet against actual hours. Review guide wording and publication rights. Commercial, licensing, correction, support, data handling, notices and exit terms need separate written agreement.
2. Leave booking, analytics, CRM, provider access, customer accounts, mail sending and payment changes off. Any change needs owner approval, cost review, privacy review and a test environment. Retain the manual contact path until then.
3. Review both GitHub checks and changes against current main. Require explicit authorization to merge and separate authorization to deploy. Leave pricing variables unset for a quote-only release. Only after price approval set `RI_PRICE_MODE=published` with the approved rate book. Set `RI_GUIDES_APPROVED=yes` only after editorial approval. Rebuild from a clean workspace, rerun checks with the intended settings and inspect HTML, finder, sitemap and price displays. Never promote a review build.
4. After an authorized release, verify production contact, phone layout, external installer provenance, guide indexing, sample confirmations and unknown IDs. Verify the separate Bridge sign-in in an authorized environment. Record the deployed revision and prior working artifact. If the smoke test fails, restore the prior artifact and its configuration, verify again and prepare a reviewed corrective PR. To withdraw prices remove both rate variables and rebuild.
