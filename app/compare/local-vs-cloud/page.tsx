import Link from "next/link";
import { Page, meta } from "@/app/components/consulting/Page";

const intro =
  "Imagine staff need answers from an internal handbook. Follow one question from the employee’s screen to the answer, the activity log and the backup.";

export const metadata = meta(
  "/compare/local-vs-cloud",
  "Local, cloud and hybrid AI deployment",
  intro,
);

export default function LocalVsCloud() {
  return (
    <Page
      label="COMPARE / DEPLOYMENT"
      title="Where should the work happen?"
      intro={intro}
    >
      <div className="biz-grid">
        <section className="biz-panel">
          <h2>On your equipment</h2>
          <p>
            Consider this when documents must stay on site and someone can
            maintain the machine. Test answer quality, speed and simultaneous
            users on the intended hardware. Include electricity, updates,
            replacement and recovery.
          </p>
          <p>
            Check whether sign-in, search, models, backups or diagnostics still
            contact outside services.
          </p>
        </section>
        <section className="biz-panel">
          <h2>With a cloud provider</h2>
          <p>
            Consider hosted services when usage varies, staff work across
            locations or maintaining hardware is impractical. Check account
            ownership, internet access, usage fees and provider availability.
          </p>
          <p>
            Identify which questions, excerpts and logs the provider receives
            and how long it keeps them.
          </p>
        </section>
        <section className="biz-panel">
          <h2>Split between the two</h2>
          <p>
            A local search could retrieve an approved excerpt for a hosted
            model. That excerpt and the question still travel outside your
            business. Confirm this is allowed and budget for operating both
            parts.
          </p>
          <p>
            When permission is unclear, show the authorized source directly and
            skip the outside request.
          </p>
        </section>
      </div>
      <section>
        <h2>Ask for two demonstrations</h2>
        <ol>
          <li>
            Use a fictional restricted handbook. Sign in as a person without
            access and check that neither search results nor the answer reveal
            its contents.
          </li>
          <li>
            Simulate a provider outage. Check which features remain available,
            how staff find the manual and who restores normal operation.
          </li>
        </ol>
        <p>
          Compare the cost of equipment spread over its useful life, power,
          subscriptions, usage, backup storage and staff time over the same
          period. Repeat at a busy month’s volume. An option that works for one
          desk can stall with a full shift.
        </p>
        <p>
          For terminology, see{" "}
          <a href="https://www.nist.gov/publications/nist-definition-cloud-computing">
            NIST’s definition of cloud computing
          </a>
          .
        </p>
      </section>
      <div className="biz-links">
        <Link href="/services/private-ai">Assess a private deployment</Link>
        <Link href="/tools/privacy-check">Check data handling</Link>
        <Link href="/compare">All comparisons</Link>
      </div>
    </Page>
  );
}
