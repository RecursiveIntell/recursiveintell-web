import Link from "next/link";
import { notFound } from "next/navigation";
import { Page, meta } from "@/app/components/consulting/Page";
import { RelatedExamples } from "@/app/components/consulting/Catalog";
import { industries, services } from "@/app/data/consulting/catalog";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return industries.map(({ slug }) => ({ slug }));
}

async function getField({ params }: Props) {
  const { slug } = await params;
  return industries.find((item) => item.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const field = await getField(props);
  return meta(
    `/industries/${field.slug}`,
    field.name + " workflows and AI consulting",
    field.summary,
  );
}

export default async function IndustryPage(props: Props) {
  const field = await getField(props);
  return (
    <Page label={field.name} title={field.title} intro={field.summary}>
      <section>
        <h2>A fictional workday</h2>
        <div className="biz-fields">
          <article className="biz-panel">
            <h3>Today</h3>
            <p>{field.before}</p>
          </article>
          <article className="biz-panel">
            <h3>With a review step</h3>
            <p>{field.after}</p>
          </article>
        </div>
        <div className="biz-actions">
          <Link
            href={`/demos/${field.demoIds[0]}`}
            className="studio-button primary"
          >
            Try the simulation →
          </Link>
          <Link href="#pilot">See a first pilot</Link>
        </div>
        <h3>What stays with people</h3>
        <p>{field.boundaries}</p>
      </section>
      <section>
        <h2>Where to look for repeat work</h2>
        <div className="biz-grid">
          {field.workflows.map(({ id, title, body }) => (
            <article key={id} className="biz-panel">
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </section>
      <section id="pilot">
        <h2>A first pilot</h2>
        <p>{field.pilot}</p>
        <div className="biz-fields">
          <article className="biz-panel">
            <h3>What to measure</h3>
            <p>{field.metrics}</p>
          </article>
          <article className="biz-panel">
            <h3>Before adding software</h3>
            <p>{field.software}</p>
          </article>
        </div>
        {field.id === "property-management" && (
          <p>
            <a href="https://www.getaptly.com/">
              Review Aptly’s native features ↗
            </a>
          </p>
        )}
        {field.id === "contractors" && (
          <p>
            <a href="https://help.getjobber.com/en/articles/converting-a-quote-to-a-job/">
              How Jobber converts quotes ↗
            </a>
          </p>
        )}
        <details>
          <summary>{field.faq[0]}</summary>
          <p>{field.faq[1]}</p>
        </details>
      </section>
      <RelatedExamples
        demoIds={field.demoIds}
        integrationIds={field.integrationIds}
      />
      <section>
        <h2>Ways to start</h2>
        <div className="biz-links">
          {field.serviceIds.map((id) => (
            <Link href={`/services/${id}`} key={id}>
              {services.find((service) => service.id === id)?.name}
            </Link>
          ))}
        </div>
        <p>
          Pricing depends on the task, the systems involved and how we’ll test
          it. <Link href="/pricing">Compare starting scopes</Link> or{" "}
          <Link href="/industries">browse other industries</Link>.
        </p>
        {field.id === "technology" && (
          <div className="biz-links">
            <Link href="/work">Engineering cases</Link>
            <Link href="/systems">System architecture</Link>
            <Link href="/evidence">Public evidence</Link>
            <Link href="/portfolio">Repository portfolio</Link>
          </div>
        )}
      </section>
    </Page>
  );
}
