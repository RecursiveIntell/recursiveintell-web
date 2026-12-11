import Link from "next/link";
import { Page, meta } from "@/app/components/consulting/Page";

const intro =
  "Start with the decision in front of you. Sometimes a saved report, a checklist or a short training session is enough.";

export const metadata = meta(
  "/compare",
  "Compare AI consulting and software options",
  intro,
);

const choices = [
  [
    "consulting-options",
    "Who should do the work?",
    "Compare doing it yourself, hiring an independent builder, working with me or bringing in an agency.",
  ],
  [
    "custom-vs-existing",
    "Do we need custom software?",
    "Check built-in features, subscriptions and automation platforms before funding a build.",
  ],
  [
    "local-vs-cloud",
    "Where should it run?",
    "Trace what leaves your business and who restores service if a machine or connection fails.",
  ],
] as const;

const questions = [
  [
    "Should we pay by the hour or agree on a fixed fee?",
    "A fixed fee works well for one report with agreed fields, sample inputs and a clear acceptance test. Ask how changes are priced. If the main question is whether a vendor permits the work, consider a short hourly investigation with a spending cap, a written finding and a stop point before implementation.",
    "/pricing/how-pricing-works",
    "Read the pricing guide",
  ],
  [
    "Do we need a chatbot, an assistant or an agent?",
    "Teams use these names differently. Ask what each can actually do. A chatbot might answer a question about opening hours. An assistant might draft a reply using an approved handbook. An agent might also look up an order and propose a change. Inspect the sources, permissions and exact point where a person can stop it.",
    "/demos/workflow",
    "Inspect a simulated action",
  ],
  [
    "Should a person or software answer incoming requests?",
    "Try a simple form or recorded greeting for routine details such as a callback preference. A carefully limited assistant could prepare a summary for review. Give people a direct route to staff for sensitive questions, complaints, commitments and urgent issues. Compare missed handoffs and correction time before expanding the role.",
    "/industries/home-services",
    "See a service desk example",
  ],
  [
    "Should we buy a subscription or pay for a deployment?",
    "A subscription can fit a standard process with a small team and predictable usage. Ask how seat increases, data exports and cancellation work. A separate deployment can fit unusual access rules or a specialized workflow. Count installation, hosting, updates, backups, provider charges and exit work for both choices over the same period.",
    "/pricing/support",
    "Plan for upkeep",
  ],
] as const;

export default function Compare() {
  return (
    <Page label="BUYING GUIDE" title="What’s worth paying for?" intro={intro}>
      <div className="biz-grid">
        {choices.map(([id, name, body]) => (
          <section className="biz-panel" key={id}>
            <h2>
              <Link href={`/compare/${id}`}>{name}</Link>
            </h2>
            <p>{body}</p>
          </section>
        ))}
      </div>
      <section>
        <h2>Decisions inside the quote</h2>
        {questions.map(([name, body, href, link]) => (
          <details key={name}>
            <summary>{name}</summary>
            <p>{body}</p>
            <p>
              <Link href={href}>{link}</Link>
            </p>
          </details>
        ))}
      </section>
    </Page>
  );
}
