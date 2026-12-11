import Link from "next/link";
import { Page, meta } from "@/app/components/consulting/Page";

export const metadata = meta(
  "/locations/north-alabama",
  "AI consulting in North Alabama",
  "Talk with Josh Stevenson about a maintenance inbox, contractor callbacks or shift records. Compare existing software with a small automation pilot.",
);

export default function NorthAlabama() {
  return (
    <Page
      label="North Alabama"
      title="What gets handed back to the office twice?"
      intro="I’m Josh Stevenson, an independent AI systems engineer based in North Alabama. I help small teams look for repeat work worth fixing, starting with the software they already pay for."
    >
      <section>
        <h2>Three conversations to start locally</h2>
        <div className="biz-grid">
          <article className="biz-panel">
            <h3>Between properties</h3>
            <p>
              When a coordinator covers several buildings, a second message can
              look like another repair. Try matching fictional requests and
              keeping human review in the loop.
            </p>
            <Link href="/industries/property-management">
              Maintenance coordination →
            </Link>
          </article>
          <article className="biz-panel">
            <h3>Between job sites</h3>
            <p>
              When crews travel between towns, a calendar opening alone tells
              you little. Compare service areas, travel buffers and confirmed
              visits before a dispatcher offers a time.
            </p>
            <Link href="/industries/home-services">Service scheduling →</Link>
          </article>
          <article className="biz-panel">
            <h3>Between shifts</h3>
            <p>
              Marshall County’s{" "}
              <a href="https://marshallteam.org/existing-industry/">
                industry directory
              </a>{" "}
              lists packaging and automotive suppliers. For a shift team, one
              useful test is finding the correct document revision for two
              similar part numbers.
            </p>
            <Link href="/industries/manufacturing">Document lookup →</Link>
          </article>
        </div>
      </section>
      <section>
        <h2>Bring a blank example</h2>
        <p>
          Pick one busy day. Count how often somebody copied a detail into
          another system or called back for a missing field. A blank work order
          or an invented job is enough to walk through the problem. Keep
          resident, employee and customer records private.
        </p>
        <p>
          For a local visit, mention the general area and who should be
          involved. We’ll confirm availability and any travel costs in advance.
          For remote work, tell me your time zone and whether a screen
          walkthrough with sample data would work.
        </p>
        <div className="biz-links">
          <Link href="/industries/contractors">Roofing and construction</Link>
          <Link href="/tools/roi">Estimate the value of staff time</Link>
          <Link href="/pricing">How projects are priced</Link>
          <Link href="/work">Inspect my engineering work</Link>
        </div>
      </section>
    </Page>
  );
}
