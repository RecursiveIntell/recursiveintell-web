import Link from "next/link";
import { Page, meta } from "@/app/components/consulting/Page";
import { toolList } from "@/app/lib/consulting/tools";

const title = "Free planning tools";
const intro =
  "Choose a first project, weigh the cost or check a data boundary. These tools run in your browser without sending your answers or asking for an email.";
export const metadata = meta("/tools", title, intro);

export default function Tools() {
  return (
    <Page label="Resources / Tools" title={title} intro={intro}>
      <div className="biz-grid">
        {toolList.map(({ id, title, intro }) => (
          <article className="biz-panel" key={id}>
            <h2>
              <Link href={"/tools/" + id}>{title}</Link>
            </h2>
            <p>{intro}</p>
          </article>
        ))}
      </div>
      <p>
        Want to see the handoff between software and staff?{" "}
        <Link href="/demos">Try an interactive simulation</Link> with fictional
        records.
      </p>
    </Page>
  );
}
