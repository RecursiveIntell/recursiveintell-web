import Link from "next/link";
import { notFound } from "next/navigation";
import { Page, meta } from "@/app/components/consulting/Page";
import { RelatedExamples } from "@/app/components/consulting/Catalog";
import { services, industries } from "@/app/data/consulting/catalog";
import { getPrice, prices } from "@/app/data/consulting/pricing";
import { serviceOffers } from "@/app/data/services";
import { workCases } from "@/app/data/work";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

async function getService({ params }: Props) {
  const { slug } = await params;
  return services.find((item) => item.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const item = await getService(props);
  return meta(`/services/${item.slug}`, item.name, item.summary);
}

export default async function ServicePage(props: Props) {
  const item = await getService(props);
  const offer = serviceOffers.find(({ number }) => number === item.offerNumber);
  const price = prices.find(({ id }) => id === item.pricingId);
  return (
    <Page
      label={item.name}
      title={item.title}
      intro={item.summary}
      path={`/services/${item.slug}`}
    >
      <div className="biz-fields">
        <section>
          <h2>Where this helps</h2>
          <ul>
            {item.useCases.map(({ id, label }) => (
              <li key={id}>{label}</li>
            ))}
          </ul>
          <h3>When to skip it</h3>
          <p>{item.alternative}</p>
        </section>
        <section className="biz-panel">
          <span className="studio-eyebrow">
            {item.availability} / {price?.name}
          </span>
          <h2>{getPrice(item.pricingId)}</h2>
          <p>
            {price?.scope} {price?.exclusions}
          </p>
          <div className="biz-actions">
            <Link className="studio-button primary" href="/contact/project">
              Discuss this task →
            </Link>
            <Link href="/pricing">Compare costs</Link>
          </div>
        </section>
      </div>
      <section>
        <h2>How we’ll test the work</h2>
        <div className="biz-grid">
          <article className="biz-panel">
            <h3>What we need</h3>
            <p>{item.prerequisites}</p>
          </article>
          <article className="biz-panel">
            <h3>What you get</h3>
            <p>{item.deliverable}</p>
          </article>
          <article className="biz-panel">
            <h3>What counts as done</h3>
            <p>{item.acceptanceCriteria}</p>
          </article>
        </div>
        <div className="biz-links">
          {offer && (
            <Link href={`/services#offer-${offer.number}`}>{offer.name}</Link>
          )}
          <Link href="/how-we-work">From first conversation to handoff</Link>
        </div>
      </section>
      <section>
        <h2>Who makes the decision?</h2>
        <p>
          {item.approvalRequirements} {item.exclusions}
        </p>
        <details>
          <summary>{item.faq[0]}</summary>
          <p>{item.faq[1]}</p>
        </details>
      </section>
      <RelatedExamples
        demoIds={item.demonstrationIds}
        integrationIds={item.integrationIds}
      />
      <section>
        <h2>Examples by industry</h2>
        <div className="biz-links">
          {industries
            .filter(({ id }) => item.industryIds.includes(id))
            .map(({ id, name }) => (
              <Link href={`/industries/${id}`} key={id}>
                {name}
              </Link>
            ))}
        </div>
        <h3>Related engineering work</h3>
        <p>
          These public artifacts show implementation details. They don’t
          establish results for a customer.
        </p>
        <div className="biz-links">
          {workCases
            .filter(({ number }) => item.evidenceIds.includes(number))
            .map((record) => (
              <a
                key={record.number}
                data-evidence={record.number}
                href={record.source}
              >
                {record.sourceLabel}
                {record.number === "01" && " (archived source)"} ↗
              </a>
            ))}
          <Link href="/work">Scope and limitations</Link>
          <Link href="/services#catalog">Browse services</Link>
        </div>
      </section>
    </Page>
  );
}
