import Link from "next/link";
import { Page, meta } from "@/app/components/consulting/Page";
import { industries } from "@/app/data/consulting/catalog";

export const metadata = meta(
  "/industries",
  "Automation by industry",
  "Explore sample workflows for property managers, contractors, home services, offices, restaurants, retailers, manufacturers and engineering teams.",
);

export default function Industries() {
  return (
    <Page
      label="Industries"
      title="Find a familiar workday."
      intro="Look for a task that regularly slips between two people. Each example includes a small trial, a way to measure it and the decisions staff keep. All examples are fictional."
    >
      <div className="biz-fields">
        {industries.map(({ id, name, summary, workflows }) => (
          <article key={id} className="biz-panel">
            <h2>
              <Link href={`/industries/${id}`}>{name} →</Link>
            </h2>
            <p>{summary}</p>
            <p>
              <strong>Try starting with </strong>
              {workflows[0].title.toLowerCase()}.
            </p>
          </article>
        ))}
      </div>
      <section>
        <h2>Don’t see your line of work?</h2>
        <p>
          Start with what happens between a request and a decision. Your
          industry can be different and the missing handoff can be the same.
        </p>
        <div className="biz-links">
          <Link href="/tools/solution-finder">Find a starting point</Link>
          <Link href="/locations/north-alabama">Working in North Alabama</Link>
          <Link href="/pricing">Project pricing</Link>
        </div>
      </section>
    </Page>
  );
}
