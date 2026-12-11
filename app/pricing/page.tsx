import Link from "next/link";
import { Page, meta } from "@/app/components/consulting/Page";
import {
  getPrice,
  prices,
  preview,
  rated,
} from "@/app/data/consulting/pricing";

const intro =
  "Start with one example of work that keeps coming back. I’ll check whether a setting, a template or training could solve it before we discuss a build.";
export const metadata = meta(
  "/pricing",
  "AI consulting, software and support pricing",
  intro,
);
const paths: Record<string, string> = {
  map: "/services/ai-consulting",
  pilot: "/services/ai-assistants",
  system: "/services/custom-software",
};
export default function Pricing() {
  return (
    <Page label="Services / Pricing" title="What would it cost?" intro={intro}>
      <div className="biz-links">
        <Link href="/contact/project" className="studio-button primary">
          {rated || preview ? getPrice("discovery") + " · " : ""}Discuss your
          project →
        </Link>
        <Link href="/tools/project-estimator">Estimate the scope</Link>
        <Link href="/pricing/support">Monthly care</Link>
      </div>
      <p>
        {rated || preview
          ? "Planning figures in USD. Confirm the work and final price in writing."
          : "I quote each project in writing. Describe the number of steps, tools and reviewers so I can separate the initial work from ongoing costs."}
      </p>
      <div className="biz-grid">
        {prices
          .filter((p) => paths[p.id])
          .map((p) => (
            <section key={p.id} className="biz-panel">
              <p className="studio-eyebrow">{getPrice(p.id)}</p>
              <h2>{p.name}</h2>
              <p>{p.scope}</p>
              <p>
                <Link href={paths[p.id]}>See what’s included →</Link>
              </p>
            </section>
          ))}
      </div>
      <section>
        <h2>Smaller tasks and specialist work</h2>
        <p>
          A fixed rule can handle a simple transfer. A pilot adds judgement and
          a review step. A focused app can cover one screen, while the system
          package connects several roles. Choose the closest scope once.
        </p>
        <dl className="rate-lines">
          {prices
            .filter(
              (p) =>
                !paths[p.id] &&
                !p.type.startsWith("monthly") &&
                p.id !== "discovery",
            )
            .map((p) => (
              <div key={p.id}>
                <dt>{p.name}</dt>
                <dd>{p.scope}</dd>
                <dd>{getPrice(p.id)}</dd>
              </div>
            ))}
        </dl>
        <p>
          {prices[0].exclusions} A larger document set or extra connection may
          exceed an open-ended range. Support is optional and scoped separately.
        </p>
        <div className="biz-links">
          <Link href="/pricing/how-pricing-works">How I work out a quote</Link>
          <Link href="/compare/consulting-options">Compare providers</Link>
          <Link href="/tools/roi">Check whether the time is worth it</Link>
        </div>
      </section>
    </Page>
  );
}
