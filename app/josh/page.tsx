import { pageMetadata } from "../lib/page-metadata";
import type { Metadata } from "next";
import Link from "next/link";
import { StudioHeader, StudioFooter } from "../components/StudioChrome";
import { SelectedProjects } from "../components/Studio";
import { Achievements } from "../components/Achievements";
import { PublicIdentity, profiles } from "../components/PublicIdentity";
import { contact } from "../config/site";
export const metadata: Metadata = pageMetadata("/josh", {
  title: { absolute: "Josh Stevenson | RecursiveIntell" },
  description:
    "Josh Stevenson is the AI systems engineer behind RecursiveIntell in Albertville, Alabama. Explore his Rust projects, NVIDIA PAIR contributions and consulting.",
  alternates: { canonical: "/josh" },
  openGraph: {
    title: "Josh Stevenson | RecursiveIntell",
    type: "profile",
    url: "/josh",
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image", images: ["/opengraph-image"] },
});
export default function Josh() {
  return (
    <main className="studio-page">
      <PublicIdentity page="/josh" />
      <StudioHeader />
      <section className="studio-profile studio-shell">
        <div>
          <p className="studio-eyebrow">THE ENGINEER BEHIND RECURSIVEINTELL</p>
          <h1>
            Josh
            <br />
            <em>Stevenson.</em>
          </h1>
          <p className="studio-lede">
            I’m an independent AI systems engineer in Albertville, Alabama, and
            the founder of{" "}
            <Link href="/about" className="studio-text-link">
              RecursiveIntell
            </Link>
            . I build agent runtimes, persistent memory and tools that let
            people check what an AI system actually did.
          </p>
          <p>
            For a property manager, that might mean seeing which repair requests
            still need a decision. For an engineering team, it might mean
            reconstructing a failed run from the original inputs. In both cases,
            someone needs to see where the work stopped and take over.
          </p>
          <p>
            I work in Rust, Python, Go, C and TypeScript. I’m open to remote
            U.S. engineering roles and{" "}
            <Link className="studio-text-link" href="/services">
              consulting projects
            </Link>{" "}
            in North Alabama and beyond.
          </p>
          <div className="studio-actions">
            <a className="studio-button primary" href={contact.careerHref}>
              Discuss an engineering role <span>↗</span>
            </a>
            <Link href="/research" className="studio-text-link">
              Read the research →
            </Link>
            <a href="#proof" className="studio-text-link">
              See the work ↓
            </a>
          </div>
        </div>
        <aside className="studio-profile-card">
          <span className="studio-monogram" aria-hidden="true">
            JS<span>_</span>
          </span>
          <p>
            AI SYSTEMS ENGINEER
            <br />
            FOUNDER / RECURSIVEINTELL
          </p>
          <dl>
            <div>
              <dt>Location</dt>
              <dd>Albertville, Alabama</dd>
            </div>
            <div>
              <dt>Work</dt>
              <dd>Remote U.S.</dd>
            </div>
            <div>
              <dt>Focus</dt>
              <dd>Agents · memory · infrastructure</dd>
            </div>
          </dl>
          <a href={`mailto:${contact.email}`}>{contact.email} ↗</a>
          <a href={contact.phoneHref}>{contact.phoneDisplay}</a>
          <a href={contact.textHref}>Send a text ↗</a>
          <div
            className="studio-actions"
            aria-label="Public profiles"
            role="group"
          >
            {Object.entries(profiles).map(([name, url]) => (
              <a className="studio-text-link" key={url} href={url} rel="me">
                {name} ↗
              </a>
            ))}
          </div>
        </aside>
      </section>
      <Achievements />
      <section className="studio-section studio-shell" id="proof">
        <div className="studio-section-heading">
          <div>
            <p className="studio-eyebrow">A SHORT INSPECTION PATH</p>
            <h2>
              Source, decisions,
              <br />
              <em>and outcomes.</em>
            </h2>
          </div>
          <p>
            Start with two accepted NVIDIA PAIR contributions and public Hermes
            reviews, then explore Ares, memory, and the supporting systems. Each
            project makes its evidence and development status visible.
          </p>
        </div>
        <SelectedProjects all />
        <div className="studio-section-tail">
          <Link className="studio-text-link" href="/work/ares-runtime-case">
            September runtime integration case ↗
          </Link>
          <Link className="studio-text-link" href="/work/ares-approval-case">
            Historical permit-to-outcome case ↗
          </Link>
        </div>
      </section>
      <section className="studio-note studio-shell">
        <span className="studio-eyebrow">A RUST WALKTHROUGH</span>
        <h2>Memory with a history.</h2>
        <p>
          The archived semantic-memory fixture exercises supersession,
          historical reconstruction, replay, namespace isolation, and integrity
          rebuild. It demonstrates declared local scenarios; it does not
          establish factual truth, production fitness, or model-level
          prompt-injection resistance.
        </p>
        <div className="studio-actions">
          <a
            className="studio-text-link"
            href="https://github.com/RecursiveIntell/semantic-memory/blob/530b70e816030a4114346b8af60118d41d6ed8dd/examples/hostile_memory_integrity.rs"
            target="_blank"
            rel="noreferrer"
          >
            Read the executable fixture ↗
          </a>
          <a
            className="studio-text-link"
            href="https://github.com/RecursiveIntell/semantic-memory/blob/530b70e816030a4114346b8af60118d41d6ed8dd/docs/benchmarks/hostile-memory-integrity-receipt.json"
            target="_blank"
            rel="noreferrer"
          >
            Inspect the recorded receipt ↗
          </a>
        </div>
      </section>
      <section className="studio-section studio-shell" id="consulting">
        <div className="studio-section-heading">
          <div>
            <p className="studio-eyebrow">WORKING TOGETHER</p>
            <h2>
              Bring a role.
              <br />
              <em>Or a hard problem.</em>
            </h2>
          </div>
          <div>
            <p>
              I’m open to engineering conversations and focused consulting
              engagements. A useful first conversation names the system, the
              constraint, and what you need to change.
            </p>
            <Link href="/services" className="studio-text-link">
              Explore consulting →
            </Link>
          </div>
        </div>
      </section>
      <StudioFooter />
    </main>
  );
}
