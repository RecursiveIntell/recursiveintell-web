"use client";

import { useEffect, useState } from "react";
import { publicEvidence } from "../data/public-evidence";
import styles from "./evidence.module.css";

const filters = ["All records", "Merged", "Reviews & drafts", "External coverage"] as const;
type Filter = (typeof filters)[number];

function group(status: string): Exclude<Filter, "All records"> {
  if (status.startsWith("Merged")) return "Merged";
  if (status.startsWith("Reviewed") || status.startsWith("Draft")) return "Reviews & drafts";
  return "External coverage";
}

export function EvidenceIndex() {
  const [filter, setFilter] = useState<Filter>("All records");
  const [enhanced, setEnhanced] = useState(false);
  useEffect(() => {
    const reveal = () => {
      const id = location.hash.slice(1);
      if (publicEvidence.some(item => item.id === id && document.getElementById(id)?.hidden)) {
        setFilter("All records");
        requestAnimationFrame(() => requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView()));
      }
    };
    const frame = requestAnimationFrame(() => setEnhanced(true));
    window.addEventListener("hashchange", reveal);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("hashchange", reveal); };
  }, []);
  const visible = (status: string) => filter === "All records" || group(status) === filter;
  const count = publicEvidence.filter(item => visible(item.status)).length;
  return (
    <>
      {enhanced && <div className={styles.controls}>
        <div role="group" aria-label="Filter engineering evidence">
          {filters.map(item => <button type="button" key={item} aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>)}
        </div>
        <p role="status">{count} {count === 1 ? "record" : "records"}</p>
      </div>}
      <div className={styles.records}>
        {publicEvidence.map(item => <article className={styles.record} id={item.id} key={item.id} hidden={!visible(item.status)}>
          <div className={styles.index}>
            <time dateTime={item.date}>{item.dateLabel}</time>
            <span>{item.category}</span>
            <strong data-group={group(item.status)}>{item.status}</strong>
          </div>
          <div>
            <h3>{item.title}</h3>
            <p>{item.summary}</p>
            <details><summary>What this establishes</summary><p>{item.boundary}</p>{item.revision && <p>Reviewed or merged revision: <code>{item.revision.slice(0, 12)}</code></p>}</details>
            <div className={styles.links}>
              <a href={item.source}>{item.sourceLabel} <span aria-hidden="true">↗</span></a>
              {item.supportingSource && <a href={item.supportingSource}>{item.supportingLabel} <span aria-hidden="true">↗</span></a>}
            </div>
          </div>
        </article>)}
      </div>
    </>
  );
}
