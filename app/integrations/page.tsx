import Link from "next/link";
import { Page, meta } from "@/app/components/consulting/Page";
import { integrations } from "@/app/data/consulting/integrations";

export const metadata = meta(
  "/integrations",
  "Software integration options",
  "Check documented options for Aptly, Jobber and Google Workspace. See what to verify before connecting software or giving an app permission to act.",
);

export default function Integrations() {
  return (
    <Page
      label="Software integrations"
      title="Can your tools work together?"
      intro="First, check for a setting or report that already does the job. If a gap remains, identify the smallest piece of information that needs to move and who should approve it."
    >
      <div className="biz-actions">
        <Link className="studio-button primary" href="/tools/integration-check">
          Check an action
        </Link>
        <Link className="studio-button" href="/compare/custom-vs-existing">
          Compare buying and building
        </Link>
      </div>
      <section>
        <h2>What the vendors document</h2>
        <p>
          An API is a way for programs to exchange information. These examples
          come from public documentation. I haven’t connected or tested your
          account. No vendor partnership is implied.
        </p>
        <nav aria-label="Jump to software" className="biz-links">
          {integrations.map(({ id, name }) => (
            <a key={id} href={`#${id}`}>
              {name}
            </a>
          ))}
        </nav>
        <div className="biz-grid">
          {integrations.map((item) => (
            <article
              className="biz-panel"
              id={item.id}
              key={item.id}
              tabIndex={-1}
            >
              <span className="studio-eyebrow">{item.status}</span>
              <h3>{item.name}</h3>
              <p>
                <strong>{item.mechanisms}</strong>
              </p>
              <p>{item.verifiedScope}</p>
              <details>
                <summary>What to check in {item.name}</summary>
                <p>{item.requirements}</p>
                <p>{item.boundaries}</p>
              </details>
              <p>
                <a href={item.sourceUrl}>{item.name} documentation ↗</a>
                {" · "}Reviewed{" "}
                <time dateTime={item.reviewedAt}>{item.reviewedAt}</time>
              </p>
            </article>
          ))}
        </div>
      </section>
      <section>
        <h2>Test the handoff before connecting accounts</h2>
        <p>
          For example, a new request in a property inbox may need only a missing
          field check.{" "}
          <a href="https://www.getaptly.com/">
            Aptly already offers maintenance and routing tools
          </a>
          . Its{" "}
          <a href="https://aptly.helpkit.so/integrations/vVQpukZPcgx25GULuxrwjv/connect-to-aptly%E2%80%99s-api/fPZrn228WQW331GV7rGLct">
            board import instructions
          </a>{" "}
          mention Premium. Confirm your plan and{" "}
          <a href="https://docs.getaptly.com/rate-limits">usage limits</a>{" "}
          before considering a separate connection.
        </p>
        <p>
          For a contractor, the gap might appear later.{" "}
          <a href="https://help.getjobber.com/en/articles/converting-a-quote-to-a-job/">
            Jobber explains how quotes become jobs
          </a>
          . Change one test line after conversion and have the office compare
          the two versions. A review checklist may be enough.
        </p>
        <p>
          For other software, start with field names or an invented example.
          Keep credentials and real records out of the inquiry. If an authorized
          test environment is available, check access, duplicate events,
          timeouts and manual recovery there before discussing live changes.
        </p>
        <div className="biz-links">
          <Link href="/services/integrations">Scope a connection</Link>
          <Link href="/demos/workflow">Simulate an approval</Link>
          <Link href="/data-and-ownership">Review data and access</Link>
        </div>
      </section>
    </Page>
  );
}
