import Link from "next/link";
import { Page, meta } from "@/app/components/consulting/Page";
import { getPrice, prices } from "@/app/data/consulting/pricing";

const intro =
  "Start by deciding who notices a stalled workflow, who can stop it, and how the team continues by hand. You can ask for an independent handoff or discuss ongoing care.";
export const metadata = meta(
  "/pricing/support",
  "Support and maintenance options",
  intro,
);
export default function Care() {
  return (
    <Page
      label="Pricing / Operations"
      title="Who looks after it?"
      intro={intro}
    >
      <p>
        Compare possible scopes for Systems Consulting + Ongoing Care.
        Availability, timing and coverage require a written agreement.
      </p>
      <div className="biz-grid">
        {prices
          .filter((p) => p.type.startsWith("monthly"))
          .map((p) => (
            <section className="biz-panel" key={p.id}>
              <p className="studio-eyebrow">{getPrice(p.id)}</p>
              <h2>{p.name}</h2>
              {p.hours && (
                <p>
                  Up to {p.workflows}{" "}
                  {p.workflows === 1 ? "workflow" : "workflows"} · {p.hours}{" "}
                  {p.hours === 1 ? "hour" : "hours"} of support per month
                </p>
              )}
              <p>{p.scope}</p>
            </section>
          ))}
      </div>
      <section>
        <h2>Draw the support boundary</h2>
        <p>
          Name the workflows, supported versions, checks and frequency. Agree on
          contact hours, response targets, incident ownership, time for minor
          edits and how to approve extra work. Confirm any rollover in writing.
          Continuous monitoring, round-the-clock cover and guaranteed resolution
          times cannot be assumed.
        </p>
        <p>
          A failed connection might need a new permission, a vendor fix or a
          change to your process. Agree who can pause transfers, reconcile
          records and authorize a retry. A new integration, usage, hosting or
          expansion needs a separate estimate.
        </p>
        <p>
          For an independent handoff, ask a staff member to run a normal case,
          recover a failed one and find the export instructions without my help.
          Then revoke any temporary access.
        </p>
        <div className="biz-links">
          <Link href="/data-and-ownership">Plan for an exit</Link>
          <Link href="/pricing">Compare initial costs</Link>
          <Link href="/services/managed-ai">Explore managed services</Link>
        </div>
      </section>
    </Page>
  );
}
