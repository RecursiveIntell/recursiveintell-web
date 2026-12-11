import Link from "next/link";
import { Page, meta } from "@/app/components/consulting/Page";
import { demos, disclosure } from "./catalog";

export const metadata = meta(
  "/demos",
  "Interactive business demos",
  "Test a fictional maintenance desk, contractor estimate, policy lookup and approval workflow in your browser. No account or business records needed.",
);

export default function Demos() {
  return (
    <Page
      label="DEMONSTRATIONS"
      title="Try a task from your workday."
      intro={disclosure}
    >
      <div className="biz-grid">
        {demos.map((demo, i) => (
          <article className="biz-panel" key={demo.id}>
            <span className="studio-eyebrow">SIMULATION / 0{i + 1}</span>
            <h2>
              <Link href={`/demos/${demo.id}`}>{demo.title} ↗</Link>
            </h2>
            <p>{demo.intro}</p>
          </article>
        ))}
      </div>
      <section>
        <h2>What would a real trial involve?</h2>
        <p>
          These exercises show review decisions with invented examples. They run
          in this tab and don’t establish customer results or a live
          integration. There’s no public AI sandbox here.
        </p>
        <p>
          For a private pilot, we’d agree on one task, the records staff can use
          and a test for success. Start with a{" "}
          <Link href="/tools/readiness">readiness check</Link> or explore the{" "}
          <Link href="/evidence">engineering evidence</Link>.
        </p>
      </section>
    </Page>
  );
}
