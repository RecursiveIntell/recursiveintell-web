import Link from "next/link";
import { Page, meta } from "@/app/components/consulting/Page";
import { guides } from "@/app/data/consulting/guides";

const intro =
  "Pick a problem at your desk. Each guide gives you a practical exercise you can run with your team using fictional examples.";

export const metadata = meta(
  "/guides",
  "Small business automation guides",
  intro,
);

export default function Guides() {
  const [first, ...others] = guides;
  return (
    <Page
      label="FIELD GUIDES"
      title="Try a change before you buy."
      intro={intro}
    >
      <section>
        <p className="studio-eyebrow">First exercise</p>
        <h2>
          <Link href={`/guides/${first.id}`}>{first.name}</Link>
        </h2>
        <p>{first.summary}</p>
      </section>
      <section>
        <h2>Choose a task</h2>
        <div className="biz-grid">
          {others.map(({ id, name, summary }) => (
            <article className="biz-panel" key={id}>
              <h3>
                <Link href={`/guides/${id}`}>{name}</Link>
              </h3>
              <p>{summary}</p>
            </article>
          ))}
        </div>
      </section>
      <section>
        <h2>Before you ask for a quote</h2>
        <ul>
          <li>
            <Link href="/compare/custom-vs-existing">
              Check whether your current software can do the job.
            </Link>{" "}
            Start with a single missing feature.
          </li>
          <li>
            <Link href="/compare/consulting-options">
              Choose who should build it.
            </Link>{" "}
            Compare staff time, independent help and agency coverage.
          </li>
          <li>
            <Link href="/compare/local-vs-cloud">
              Decide where it should run.
            </Link>{" "}
            Include the cost of updates and recovery.
          </li>
          <li>
            <Link href="/pricing/how-pricing-works">
              Read a consulting estimate.
            </Link>{" "}
            Separate the first build from ongoing costs.
          </li>
        </ul>
      </section>
    </Page>
  );
}
