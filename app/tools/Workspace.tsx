"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import {
  fieldsFor,
  evaluate,
  validAmount,
  type Tool,
  type Answers,
  type Options,
} from "@/app/lib/consulting/tools";
import css from "./workspace.module.css";

function CopyResult({ text }: { text: string }) {
  const [status, setStatus] = useState<"ready" | "copied" | "manual">("ready");
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("copied");
    } catch {
      setStatus("manual");
    }
  }
  return (
    <>
      <button className="studio-button" type="button" onClick={copy}>
        Copy result
      </button>
      <div role="status">
        {status === "copied" && <p>Copied to your clipboard.</p>}
        {status === "manual" && (
          <label>
            Clipboard unavailable. Select the text to copy it.
            <textarea
              rows={6}
              readOnly
              value={text}
              onFocus={(event) => event.currentTarget.select()}
            />
          </label>
        )}
      </div>
    </>
  );
}

export function Workspace({ tool, options }: { tool: Tool; options: Options }) {
  const fields = fieldsFor(tool, options);
  const defaults = Object.fromEntries(
    fields.map(({ id, initial }) => [id, initial ?? ""]),
  );
  const [answers, setAnswers] = useState<Answers>(defaults);
  const result = evaluate(tool, answers, options);
  const summary = useRef<HTMLElement>(null);
  const first = useRef<HTMLDivElement>(null);
  const isRoi = tool === "roi";
  const progress = fields.filter(({ id }) => answers[id] !== "").length;
  const copyText =
    result &&
    [
      result.title,
      ...(result.metrics?.map(([key, value]) => key + " — " + value) ?? []),
      ...result.notes,
      "",
      "Based on these inputs",
      ...fields.map(
        ({ id, label, choices }) =>
          label +
          " — " +
          (choices?.find(([key]) => key === answers[id])?.[1] ?? answers[id]),
      ),
    ].join("\n");

  return (
    <>
      <noscript>
        Enable JavaScript for local calculations. You can still review the
        questions and explore the linked resources.
      </noscript>
      <div className={css.workspace} data-tool={tool}>
        <div className="biz-form biz-panel" ref={first}>
          <span className="studio-eyebrow">
            {isRoi ? "Illustrative inputs" : "Your answers"}
          </span>
          <p>
            {isRoi
              ? "Replace the example values with your own. Include staff review only once, either in service costs or in review hours."
              : "Choose one answer per question. Your result updates here once all questions are answered."}{" "}
            Answers stay on this page.
          </p>
          <div className={css.fields}>
            {fields.map(({ id, label, max, choices }) => {
              const value = answers[id];
              const update = (next: string) =>
                setAnswers({ ...answers, [id]: next });
              const invalid = max !== undefined && !validAmount(id, value, max);
              return (
                <div key={id}>
                  <label htmlFor={id}>{label}</label>
                  {choices ? (
                    <select
                      id={id}
                      required
                      autoComplete="off"
                      value={value}
                      onChange={(event) => update(event.target.value)}
                    >
                      <option value="">Choose an answer</option>
                      {choices.map(([key, name]) => (
                        <option value={key} key={key}>
                          {name}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      id={id}
                      type="text"
                      inputMode={id === "staff" ? "numeric" : "decimal"}
                      autoComplete="off"
                      required
                      maxLength={16}
                      value={value}
                      aria-invalid={invalid}
                      aria-describedby={invalid ? id + "-error" : undefined}
                      onChange={(event) => update(event.target.value)}
                    />
                  )}
                  {invalid && (
                    <p id={id + "-error"} className={css.error}>
                      Enter a {id === "staff" ? "whole " : ""}number from 0 to{" "}
                      {max} using digits
                      {id !== "staff" && " and an optional decimal point"}.
                    </p>
                  )}
                </div>
              );
            })}
          </div>
          <div className="biz-actions">
            <button
              className="studio-button primary"
              type="button"
              disabled={!result}
              onClick={() => {
                summary.current?.focus({ preventScroll: true });
                summary.current?.scrollIntoView({ block: "start" });
              }}
            >
              View result
            </button>
            <button
              className="studio-button"
              type="button"
              onClick={() => {
                setAnswers(defaults);
                first.current
                  ?.querySelector<HTMLElement>("input, select")
                  ?.focus();
              }}
            >
              Reset
            </button>
          </div>
        </div>
        <section
          className={"biz-panel biz-form " + css.result}
          ref={summary}
          tabIndex={-1}
          aria-labelledby="result-title"
        >
          <span className="studio-eyebrow">Your result</span>
          <div aria-live="polite" aria-atomic="true">
            <h2 id="result-title">
              {result?.title ??
                (isRoi
                  ? "Check the highlighted values"
                  : progress + " of " + fields.length + " answered")}
            </h2>
            {result?.metrics && (
              <dl>
                {result.metrics.map(([key, value]) => (
                  <div key={key}>
                    <dt>{key}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
          {result && copyText ? (
            <>
              <ul>
                {result.notes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
              <CopyResult key={copyText} text={copyText} />
              <div className="biz-links">
                {result.links.map(([label, url]) =>
                  url.startsWith("/") ? (
                    <Link prefetch={false} key={url} href={url}>
                      {label}
                    </Link>
                  ) : (
                    <a key={url} href={url}>
                      {label}
                    </a>
                  ),
                )}
              </div>
            </>
          ) : (
            <p>
              {isRoi
                ? "Correct the values to restore the estimate."
                : "Complete the questions for a recommendation. There’s no email step."}
            </p>
          )}
        </section>
      </div>
      {isRoi && (
        <details>
          <summary>How the estimate works</summary>
          <p>
            A month averages 52 ÷ 12 weeks. Multiply people by weekly task
            hours, weeks per month and both percentages as fractions to get
            monthly hours recovered. Multiply those hours by hourly cost for
            gross value.
          </p>
          <p>
            Recurring cost includes service, usage and weekly review time valued
            at the same rate across the month. Subtract this from gross value
            for monthly net. First-year net counts twelve such months less
            setup. Divide setup by positive monthly net for payback. A zero
            setup then pays back immediately.
          </p>
          <p>
            The calculation assumes steady adoption and workload. It rounds for
            display only. Actual time recovered, fees and rework can change the
            result.
          </p>
        </details>
      )}
      <p>
        <Link href="/tools" prefetch={false}>
          All planning tools
        </Link>
      </p>
    </>
  );
}
