import Link from "next/link";
import { industries, services } from "@/app/data/consulting/catalog";
import { integrations } from "@/app/data/consulting/integrations";
import { demos } from "@/app/demos/catalog";
import { CatalogFilters } from "./CatalogFilters";

export function Catalog() {
  // Pass only searchable summaries to the browser. Never include price records.
  const options = industries.map(({ id, name }) => ({ id, name }));
  const listings = services.map(
    ({ id, name, summary, useCases, industryIds, integrationIds }) => ({
      id,
      name,
      summary,
      industryIds,
      examples: useCases.map(({ label }) => label),
      software: integrations
        .filter((item) => integrationIds.some((key) => key === item.id))
        .map((item) => item.name),
    }),
  );
  return (
    <section id="catalog">
      <h2>What needs to work better?</h2>
      <CatalogFilters listings={listings} industries={options} />
    </section>
  );
}

export function RelatedExamples({
  demoIds,
  integrationIds,
}: {
  demoIds: string[];
  integrationIds: string[];
}) {
  return (
    <section>
      <h2>Try a sample task</h2>
      <p>
        These browser simulations use fictional records and predefined replies.
        They never contact a customer or change a business system.
      </p>
      <div className="biz-actions">
        {demos
          .filter(({ id }) => demoIds.includes(id))
          .map(({ id, title }) => (
            <Link key={id} className="studio-button" href={`/demos/${id}`}>
              {title} →
            </Link>
          ))}
      </div>
      {integrationIds.length > 0 && (
        <p>
          Check vendor options before assuming a connection works. These are
          documentation reviews only.
        </p>
      )}
      <div className="biz-links">
        {integrations
          .filter(({ id }) => integrationIds.includes(id))
          .map(({ id, name }) => (
            <Link key={id} href={`/integrations#${id}`}>
              {name} requirements
            </Link>
          ))}
        <Link href="/tools/integration-check">Check another system</Link>
      </div>
    </section>
  );
}
