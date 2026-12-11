import Link from "next/link";
import { Page, meta } from "@/app/components/consulting/Page";

const intro =
  "Suppose the office retypes completed jobs into a Friday report. Before commissioning an app, give three smaller fixes a fair test.";

export const metadata = meta(
  "/compare/custom-vs-existing",
  "Existing software, automation platforms or custom code?",
  intro,
);

export default function CustomVsExisting() {
  return (
    <Page
      label="COMPARE / SOFTWARE"
      title="Can the tools you own do it?"
      intro={intro}
    >
      <section>
        <h2>Try the report you already have</h2>
        <p>
          Look for a saved view, a scheduled export or a filter by completion
          date. Compare a normal week and a week with a reopened job. If the
          totals match and a coworker can repeat the steps, write them down and
          stop there.
        </p>
      </section>
      <section>
        <h2>Check the next plan or a specialist app</h2>
        <p>
          Ask for a trial with fictional records. Check whether the plan
          includes the right fields, user roles, history and an export you can
          still read after cancellation. Count seats and minimum commitments as
          well as the advertised rate.
        </p>
      </section>
      <section>
        <h2>Compare an automation platform with code</h2>
        <div className="biz-grid">
          <article className="biz-panel">
            <h3>Connect existing steps</h3>
            <p>
              A platform can fit when the steps are standard, both products have
              working connections and staff want to edit the rules visually.
              Check run limits, where copies of the data go and how to find a
              failed job. Confirm that the connector exposes the exact fields on
              your plan.
            </p>
          </article>
          <article className="biz-panel">
            <h3>Build just the missing rule</h3>
            <p>
              Custom code may earn its keep if reopened jobs need special
              treatment across systems or reviewers need a precise history of
              changes. Ask for tests, an operator guide and a named maintainer.
              Include hosting, fixes when vendors change and the cost to move
              the code later.
            </p>
          </article>
        </div>
      </section>
      <section>
        <h2>Make the same mistake on purpose</h2>
        <p>
          Run each option twice on the same fictional week. Reopen one job after
          the first run. Can staff explain the difference, avoid double counting
          and restore the original report? If the simple option passes, put the
          remaining budget toward staff training or another problem.
        </p>
      </section>
      <div className="biz-links">
        <Link href="/tools/integration-check">Check software access</Link>
        <Link href="/services/custom-software">
          Explore a small custom build
        </Link>
        <Link href="/compare">All comparisons</Link>
      </div>
    </Page>
  );
}
