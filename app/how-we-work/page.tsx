import Link from "next/link";
import { Page, meta } from "@/app/components/consulting/Page";
import { processSteps, workflows } from "@/app/data/business";

const intro =
  "Tell me what keeps landing back on someone’s desk. In a first conversation we can decide whether a setting, a little training or a scoped project would help.";

export const metadata = meta(
  "/how-we-work",
  "How a consulting project works",
  intro,
);

const steps = {
  Map: {
    heading: "Follow one example together",
    detail:
      "Bring a description of the job and the person who checks it. Leave private records out. If a built-in feature solves it, you can stop there. A paid assessment can document the gaps, compare alternatives and recommend a small test.",
    link: ["/services#offer-01", "See the AI Workflow Map"],
  },
  Build: {
    heading: "Agree on the finish line",
    detail:
      "Before implementation, agree in writing on the deliverables, exclusions, quote, timing, test cases and owner for each decision. Separate vendor charges from development. Start with fictional examples, review a working milestone and price any requested change before expanding.",
    link: ["/guides/scope", "Write a testable scope"],
  },
  Verify: {
    heading: "Let staff try to break the plan",
    detail:
      "Run a normal request, a missing field, a rejection, a duplicate and an interrupted save. Test a user without permission. Compare each result with the agreed checks. Record failures and repeat after fixes. The person responsible for the work decides whether to proceed.",
    link: ["/demos/workflow", "Explore a failed action"],
  },
  Operate: {
    heading: "Choose who runs it next",
    detail:
      "Before launch, agree on a manual fallback and how to restore the prior version. Walk the operator through review, error recovery and export. Decide whether your team will handle updates or you want a separate, limited support arrangement. Compare results with the starting workload.",
    link: ["/pricing/support", "Explore support options"],
  },
} as const;

const example = workflows.find(({ id }) => id === "report")!;

export default function HowWeWork() {
  return (
    <Page
      label="HOW WE WORK"
      title="Start with one recurring problem."
      intro={intro}
    >
      <div className="biz-fields">
        {processSteps.map(([number, step, summary]) => {
          const { heading, detail, link } = steps[step];
          return (
            <section className="biz-panel" key={step}>
              <p className="studio-eyebrow">
                {number} / {step}
              </p>
              <h2>{heading}</h2>
              <p>{summary}</p>
              <p>{detail}</p>
              <p>
                <Link href={link[0]}>{link[1]}</Link>
              </p>
            </section>
          );
        })}
      </div>
      <section>
        <h2>What would count as a finished report?</h2>
        <p>
          Imagine a weekly list of open jobs. The office manager wants a draft
          by crew, with unassigned jobs visible so they can resolve gaps before
          sharing it. A sample scope could read like this.
        </p>
        <ol>
          {[
            example.source,
            example.agent,
            example.approval,
            example.action,
            example.record,
          ].map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
        <p>
          {example.boundary} Give the owner a sample with one missing crew name.
          The job should appear once, clearly flagged, and nothing should go to
          staff until the owner checks it.
        </p>
      </section>
      <div className="biz-links">
        <Link href="/pricing">How to budget</Link>
        <Link href="/data-and-ownership">Who controls what</Link>
        <Link href="/guides/measure-a-pilot">Measure a pilot</Link>
      </div>
    </Page>
  );
}
