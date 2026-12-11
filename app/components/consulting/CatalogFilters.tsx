"use client";

import Link from "next/link";
import { useState } from "react";

type Option = { id: string; name: string };
type Listing = Option & {
  summary: string;
  examples: string[];
  industryIds: string[];
  software: string[];
};

export function CatalogFilters({
  listings,
  industries,
}: {
  listings: Listing[];
  industries: Option[];
}) {
  const [query, setQuery] = useState("");
  const [industry, setIndustry] = useState("");
  const [service, setService] = useState("");
  const words = query.toLowerCase().trim().split(/\s+/);
  const results = listings.filter((item) => {
    if (industry && !item.industryIds.includes(industry)) return false;
    if (service && item.id !== service) return false;
    const labels = industries
      .filter(({ id }) => item.industryIds.includes(id))
      .map(({ name }) => name);
    const text = [
      item.name,
      item.summary,
      ...item.examples,
      ...item.software,
      ...labels,
    ]
      .join(" ")
      .toLowerCase();
    return words.every((word) => text.includes(word));
  });

  return (
    <>
      <div
        className="biz-form biz-panel"
        role="search"
        aria-label="Find services"
      >
        <div className="biz-grid">
          <label>
            Search by problem or tool
            <input
              type="search"
              placeholder="Try invoice, shift or Jobber"
              maxLength={100}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
          <label>
            Industry
            <select
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
            >
              <option value="">All industries</option>
              {industries.map(({ id, name }) => (
                <option key={id} value={id}>
                  {name}
                </option>
              ))}
            </select>
          </label>
          <label>
            Capability
            <select
              value={service}
              onChange={(e) => setService(e.target.value)}
            >
              <option value="">All services</option>
              {listings.map(({ id, name }) => (
                <option key={id} value={id}>
                  {name}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className="biz-actions">
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setIndustry("");
              setService("");
            }}
          >
            Reset filters
          </button>
          <span role="status">
            {results.length} of {listings.length} services
            {results.length
              ? ""
              : ". Try a broader search or reset the filters."}
          </span>
          <Link href="/tools/solution-finder">Help me choose →</Link>
        </div>
      </div>
      <div className="biz-links">
        {industry && (
          <Link href={`/industries/${industry}`}>
            See examples for this industry →
          </Link>
        )}
      </div>
      <div className="biz-grid">
        {results.map((item) => (
          <article key={item.id} className="biz-panel">
            <h3>
              <Link href={`/services/${item.id}`}>{item.name} →</Link>
            </h3>
            <p>{item.summary}</p>
            <details>
              <summary>Example tasks</summary>
              <ul>
                {item.examples.map((example) => (
                  <li key={example}>{example}</li>
                ))}
              </ul>
            </details>
          </article>
        ))}
      </div>
    </>
  );
}
