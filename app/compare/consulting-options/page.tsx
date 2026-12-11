import Link from "next/link";
import { Page, meta } from "@/app/components/consulting/Page";

const intro =
  "Compare four ways to handle the same job. Imagine you need to turn incoming estimate requests into a checked list for tomorrow’s crew meeting.";

export const metadata = meta(
  "/compare/consulting-options",
  "DIY, independent consultant or agency?",
  intro,
);

const options = [
  [
    "Use your own team",
    "Your office lead already knows the inbox and spreadsheet. Try a shared template and a daily reminder for a week.",
    "Budget for staff time, software seats and training a second person. Someone on your team needs to maintain the rules and handle errors.",
  ],
  [
    "Hire a freelancer",
    "You know the exact output and need someone familiar with your particular software to configure it or write a small script.",
    "Confirm who builds it, who reviews it and whether updates are available. Ask for a documented export, access to the configuration and a separate price for later changes.",
  ],
  [
    "Work with me",
    "I’m an independent engineer. Bring me a workflow where the rules or connections are still unclear. We can map the exceptions together and test a small implementation with sample requests.",
    "You work directly with me. Agree on what you can run yourself, the handoff materials and any support hours. I work solo, so confirm capacity before planning simultaneous launches or time-critical coverage.",
  ],
  [
    "Engage an agency",
    "Consider a team when several offices need training, a redesigned site and new software at the same time, or you need backup staff for ongoing operations.",
    "Ask who can speak directly to the engineers, who owns the result across teams and what coverage is guaranteed in writing. Check subcontractors, retainers and handoff costs.",
  ],
] as const;

export default function ConsultingOptions() {
  return (
    <Page label="COMPARE / PEOPLE" title="Who should build it?" intro={intro}>
      <div className="biz-fields">
        {options.map(([title, fit, tradeoff]) => (
          <section key={title} className="biz-panel">
            <h2>{title}</h2>
            <p>{fit}</p>
            <p>{tradeoff}</p>
          </section>
        ))}
      </div>
      <section>
        <h2>Give every bidder the same problem</h2>
        <p>
          Ask for a walkthrough with a duplicate inquiry, a missing phone number
          and an unavailable inbox. Who notices the gap before the meeting? Can
          another employee recover the list? Ask to see an example of the
          instructions your staff would receive.
        </p>
        <p>
          Compare the first year of setup, staff time, software and provider
          fees, maintenance and any transition costs. Mark missing items as
          unknown. A low estimate that omits operator time can look better on
          paper than it feels on Monday morning.
        </p>
      </section>
      <div className="biz-links">
        <Link href="/guides/scope">Write a testable scope</Link>
        <Link href="/work">Inspect my work</Link>
        <Link href="/compare">All comparisons</Link>
      </div>
    </Page>
  );
}
