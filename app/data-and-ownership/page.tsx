import Link from "next/link";
import { Page, meta } from "@/app/components/consulting/Page";

const intro =
  "Before granting access, agree on what the system can read, what it can change and what you can take with you. Use these questions to prepare a written scope.";

export const metadata = meta(
  "/data-and-ownership",
  "Project data, access, ownership and handoff",
  intro,
);

export default function DataAndOwnership() {
  return (
    <Page
      label="PROJECT PLANNING"
      title="Who controls the data and the software?"
      intro={intro}
    >
      <section>
        <h2>Keep the first conversation simple</h2>
        <p>
          Describe a task in general terms. Use a fictional example if helpful.
          Leave out credentials, private source code, customer messages,
          resident details and regulated records. The{" "}
          <Link href="/privacy">website privacy notice</Link> covers this site.
          A client project needs its own data plan and agreement.
        </p>
      </section>
      <section>
        <h2>Follow one record through the project</h2>
        <p>
          Take an example work order. A dashboard might only need the request
          number, category and status. The resident’s contact details can stay
          in the original system. Check the logs and backups for extra copies
          too.
        </p>
        <ol>
          <li>
            <strong>Authority.</strong> Identify the business owner who can
            approve each use, any required notices and the staff allowed to see
            the result.
          </li>
          <li>
            <strong>Access.</strong> Prefer accounts the business controls and
            permissions it can revoke. Start with read-only test access.
            Document any action that needs a person’s approval.
          </li>
          <li>
            <strong>Providers.</strong> Map storage, model requests, transfers,
            logs and backups. Check each provider’s terms, retention and data
            use. Local software can still call outside services.
          </li>
          <li>
            <strong>Recovery.</strong> Name who can pause work, investigate an
            incident, notify the right people and restore a previous version.
            Agree on how long each copy is kept and how deletion is checked.
          </li>
        </ol>
      </section>
      <section>
        <h2>Separate the things you may need later</h2>
        <div className="biz-grid">
          <article className="biz-panel">
            <h3>Business records</h3>
            <p>
              Specify who controls the original data and generated outputs,
              which uses are permitted, and what a usable export must contain.
              Check whether another tool can open that export.
            </p>
          </article>
          <article className="biz-panel">
            <h3>Project deliverables</h3>
            <p>
              List the source files, configuration, documentation and training
              included in the quote. Agree on rights to run, modify or transfer
              each item and whether another developer can maintain it.
            </p>
          </article>
          <article className="biz-panel">
            <h3>Reusable technology</h3>
            <p>
              Identify pre-existing tools, private research, licensed models and
              third-party components separately. Do not assume a custom build
              transfers those assets. Specify licenses, dependencies and ongoing
              fees in writing.
            </p>
          </article>
        </div>
      </section>
      <section>
        <h2>Rehearse the last day</h2>
        <p>
          Ask an operator to export a fictional job, find the instructions, run
          a backup and recover a test copy. Agree who takes over billing and
          support, who removes access and how outstanding copies will be
          returned or deleted. Identify any costs to migrate or keep using the
          system independently.
        </p>
        <p>
          These are planning questions. Any rights, duties and support terms
          depend on the written agreement and applicable provider terms. Get
          appropriate professional review for legal, privacy or regulated
          requirements.
        </p>
      </section>
      <div className="biz-links">
        <Link href="/tools/privacy-check">Run the privacy checklist</Link>
        <Link href="/compare/local-vs-cloud">Compare deployment options</Link>
        <Link href="/how-we-work">Review the process</Link>
      </div>
    </Page>
  );
}
