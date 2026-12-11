import { PublicIdentity } from "../components/PublicIdentity";
import { pageMetadata } from "../lib/page-metadata";
import type { Metadata } from "next";
import Link from "next/link";
import { StudioHeader, StudioFooter } from "../components/StudioChrome";
import { StudioIntro, StudioCTA, SystemGraphic } from "../components/Studio";
import { Achievements } from "../components/Achievements";
export const metadata: Metadata = pageMetadata("/about", {
  title: {
    absolute:
      "About RecursiveIntell | AI consulting and research in North Alabama",
  },
  description:
    "Josh Stevenson runs RecursiveIntell in Albertville, Alabama. Learn how his work on AI reliability informs small-business automation and software consulting.",
  alternates: { canonical: "/about" },
});
export default function About() {
  return (
    <main className="studio-page">
      <PublicIdentity page="/about" />
      <StudioHeader />
      <StudioIntro
        label="ALBERTVILLE, ALABAMA / REMOTE U.S."
        title="RecursiveIntell."
        accent="One engineer."
        body="RecursiveIntell is a founder-led applied R&D studio in North Alabama. Josh Stevenson works directly with business owners on automation and custom software, and with engineering teams on AI infrastructure."
      />
      <section className="studio-about-grid studio-shell">
        <SystemGraphic compact />
        <div>
          <p className="studio-eyebrow">ONE CONNECTED BODY OF WORK</p>
          <h2>
            From a request
            <br />
            <em>to a decision.</em>
          </h2>
          <p>
            A resident reports a leak but leaves out which sink is dripping.
            What should the coordinator ask next? In the{" "}
            <Link className="studio-text-link" href="/demos/maintenance">
              maintenance simulation
            </Link>
            , you can inspect the original report and see what a person would
            review.
          </p>
          <p>
            The same question drives the studio’s{" "}
            <Link className="studio-text-link" href="/research">
              public research
            </Link>
            . How can software remember the source of a record, keep corrections
            visible and show whether an action succeeded? Each project includes
            the limits of its evidence.
          </p>
          <Link href="/josh" className="studio-text-link">
            Meet Josh Stevenson ↗
          </Link>
        </div>
      </section>
      <section className="studio-section studio-shell">
        <div className="studio-section-heading">
          <div>
            <p className="studio-eyebrow">ENGINEERING PRINCIPLES</p>
            <h2>
              Less mystery.
              <br />
              <em>More understanding.</em>
            </h2>
          </div>
          <p>
            Useful systems make their state, ownership, and failure behavior
            understandable to the person who has to operate them.
          </p>
        </div>
        <div className="studio-principles">
          {[
            [
              "01",
              "Keep ownership clear.",
              "Choose the source of truth. Treat indexes and summaries as views that can be rebuilt.",
            ],
            [
              "02",
              "Preserve the boundary.",
              "A local system and an external provider have different responsibilities. Make that visible.",
            ],
            [
              "03",
              "Let evidence travel.",
              "Attach the source, test result, and limitations to the work so another engineer can assess it.",
            ],
          ].map(([n, t, p]) => (
            <article key={n}>
              <span>{n}</span>
              <h3>{t}</h3>
              <p>{p}</p>
            </article>
          ))}
        </div>
      </section>
      <Achievements />
      <StudioCTA />
      <StudioFooter />
    </main>
  );
}
