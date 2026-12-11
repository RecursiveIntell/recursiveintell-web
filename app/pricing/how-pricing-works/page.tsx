import Link from "next/link";
import { Page, meta } from "@/app/components/consulting/Page";
import { getPrice } from "@/app/data/consulting/pricing";

const intro =
  "Two offices ask for a Friday report. One exports a tidy spreadsheet. The other reconciles three accounts, each with different permissions. The time to build the report is only part of the price.";
export const metadata = meta(
  "/pricing/how-pricing-works",
  "How I price a consulting project",
  intro,
);
export default function PricingGuide() {
  return (
    <Page
      label="Pricing / Buying guide"
      title="What goes into the quote?"
      intro={intro}
    >
      <section>
        <h2>Trace one report from start to finish</h2>
        <div className="biz-grid">
          <article className="biz-panel">
            <h3>One reliable export</h3>
            <p>
              Staff download a sheet. A rule groups open jobs by owner, flags
              blank dates and prepares a draft. Test it with a normal week, a
              repeated row and an empty file.
            </p>
            <p>Basic automation · {getPrice("automation")}</p>
          </article>
          <article className="biz-panel">
            <h3>Records across systems</h3>
            <p>
              First check that every account permits the export. Decide which
              system wins a conflict. Match job IDs on a sample, then interrupt
              a transfer and check the recovery. Quote the complete workflow
              once.
            </p>
            <p>Access assessment · {getPrice("assessment")}</p>
          </article>
        </div>
      </section>
      <section>
        <h2>Pick a way to fund the work</h2>
        <p>
          For a known input and a testable output, ask for a fixed scope. For an
          uncertain connection, agree on an investigation limit and a written
          finding before paying for implementation. For several dependencies,
          review each milestone before authorizing the next.
        </p>
        <p>
          Ask for a separate line for setup, documentation, training, recurring
          support and outside charges. Compare the first year by adding the
          build, twelve months of subscriptions and expected usage, and the cost
          of staff review. Include an export or exit plan if changing suppliers
          would take work.
        </p>
        <p>
          Ask who accepts the report, who corrects defects and how a new source
          or field changes the quote. If an existing report already answers the
          question, save that view and skip the build.
        </p>
        <div className="biz-links">
          <Link href="/pricing">See scopes and pricing</Link>
          <Link href="/guides/scope">Write a testable scope</Link>
          <Link href="/pricing/support">Plan for upkeep</Link>
        </div>
      </section>
    </Page>
  );
}
