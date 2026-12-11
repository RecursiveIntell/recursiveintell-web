"use client";

import { useReducer, useState, type Dispatch, type ReactNode } from "react";
import { workflows } from "../data/business";
import {
  disclosure,
  jobs,
  questions,
  requests,
  traces,
  samples,
  type DemoId,
} from "./catalog";
import { estimate, review, type Stage, type ReviewAction } from "./review";
import styles from "./simulation.module.css";

export default function Simulation({ id }: { id: DemoId }) {
  const [choice, setChoice] = useState(0);
  const [run, setRun] = useState(0);
  const options = samples[id];
  return (
    <section className={styles.sim} aria-label="Interactive simulation">
      <header>
        <p>{disclosure}</p>
        <button
          type="button"
          onClick={() => {
            setChoice(0);
            setRun((n) => n + 1);
          }}
        >
          Reset demo
        </button>
      </header>
      <noscript>Enable JavaScript to run the simulation.</noscript>
      <div className="biz-form">
        <label>
          {id === "knowledge" ? "Sample question" : "Sample scenario"}
          <select
            value={choice}
            onChange={(event) => setChoice(Number(event.target.value))}
          >
            {options.map(({ id, label }, i) => (
              <option value={i} key={id}>
                {label}
              </option>
            ))}
          </select>
        </label>
        <p>Choosing another sample clears this run.</p>
      </div>
      <div className={styles.workspace} key={`${choice}-${run}`}>
        {id === "maintenance" && <Maintenance sample={requests[choice]} />}
        {id === "contractors" && <Contractor sample={jobs[choice]} />}
        {id === "knowledge" && <Knowledge sample={questions[choice]} />}
        {id === "workflow" && <Workflow sample={traces[choice]} />}
      </div>
    </section>
  );
}

function Step({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className={styles.step}>
      <h2>{title}</h2>
      {children}
    </div>
  );
}

function Decision({
  stage,
  act,
  approve,
  record,
  receipt,
  history,
}: {
  stage: Stage;
  act: Dispatch<ReviewAction>;
  approve: string;
  record: string;
  receipt: string;
  history: string;
}) {
  const approved = stage === "approved" || stage === "recorded";
  return (
    <>
      <div className="biz-actions">
        <button
          type="button"
          className="studio-button primary"
          disabled={stage !== "ready"}
          onClick={() => act("approve")}
        >
          {approve}
        </button>
        <button
          type="button"
          disabled={stage !== "ready" && stage !== "incomplete"}
          onClick={() => act("reject")}
        >
          Reject draft
        </button>
        <button
          type="button"
          disabled={stage !== "approved"}
          onClick={() => act("record")}
        >
          {record}
        </button>
      </div>
      <div className={styles.log} role="status" aria-atomic="true">
        <h3>Activity log</h3>
        <ol>
          <li>{history}</li>
          {stage === "incomplete" && (
            <li>Complete the required fields before approval.</li>
          )}
          {stage === "ready" && (
            <li>Awaiting staff decision. No action taken.</li>
          )}
          {stage === "rejected" && (
            <li>Rejected by staff. No action taken. Reset to try again.</li>
          )}
          {approved && <li>Staff approved the draft. Edits locked.</li>}
          {stage === "recorded" && <li>{receipt} Nothing sent.</li>}
        </ol>
      </div>
    </>
  );
}

function Maintenance({ sample }: { sample: (typeof requests)[number] }) {
  const [draft, setDraft] = useState(sample.draft ?? "");
  const [stage, act] = useReducer(review, sample.draft ? "ready" : "blocked");
  return (
    <>
      <Step title="Resident request">
        <blockquote>{sample.intake}</blockquote>
        <p>
          <strong>Category</strong> · {sample.category}
        </p>
        <p>
          <strong>Information gap</strong> · {sample.missing}
        </p>
      </Step>
      {stage === "blocked" ? (
        <Step title="Routine queue blocked">
          <div role="status">
            {sample.id === "emergency"
              ? "Follow the property’s established emergency procedure now. Use the designated emergency channel, never this demo."
              : "Escalate directly to staff for a human urgency check. Follow the property’s emergency procedure if needed."}
            <p>No routine draft or work order created.</p>
          </div>
        </Step>
      ) : (
        <Step title="Staff review">
          <div className="biz-form">
            <label>
              Reply draft
              <textarea
                rows={5}
                maxLength={500}
                value={draft}
                aria-describedby="draft-guidance"
                readOnly={stage !== "ready" && stage !== "incomplete"}
                onChange={(event) => {
                  setDraft(event.target.value);
                  act(event.target.value.trim() ? "ready" : "incomplete");
                }}
              />
            </label>
            <p id="draft-guidance">
              Use fictional text only. Staff decide urgency and access. Approval
              unlocks a separate work order step. No one is dispatched.
            </p>
          </div>
          <Decision
            stage={stage}
            act={act}
            approve="Approve draft"
            record="Simulate work order"
            history={`${sample.category} request received. Reply prepared.`}
            receipt="Work order WO-17 created locally. Waiting for details."
          />
        </Step>
      )}
    </>
  );
}

function Contractor({ sample }: { sample: (typeof jobs)[number] }) {
  const [stage, act] = useReducer(review, "incomplete");
  const [detail, setDetail] = useState("");
  const [count, setCount] = useState(String(sample.count));
  const [tier, setTier] = useState(0);
  const locked = stage !== "incomplete" && stage !== "ready";
  const rate = sample.rates[tier];
  const total = estimate(count, rate);
  function validate(nextCount: string, nextDetail: string) {
    act(
      estimate(nextCount, rate) && sample.options.includes(nextDetail)
        ? "ready"
        : "incomplete",
    );
  }
  return (
    <>
      <Step title="Job file">
        <blockquote>{sample.intake}</blockquote>
        <p>
          <strong>Missing detail</strong> · {sample.missing}. Select a fictional
          confirmation from the list.
        </p>
        <div className="biz-form">
          <label>
            {sample.missing}
            <select
              disabled={locked}
              value={detail}
              onChange={(e) => {
                setDetail(e.target.value);
                validate(count, e.target.value);
              }}
            >
              <option value="">Awaiting confirmation</option>
              {sample.options.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </label>
          <p>
            <strong>Basic</strong> · {sample.scope} per {sample.unit}.<br />
            <strong>Plus</strong> · {sample.extra} per {sample.unit}.
          </p>
          <label>
            Sample approved price list
            <select
              value={tier}
              disabled={locked}
              onChange={(e) => setTier(Number(e.target.value))}
            >
              {sample.rates.map((rate, i) => (
                <option value={i} key={rate}>
                  {i ? "Plus" : "Basic"} · ${rate}
                </option>
              ))}
            </select>
          </label>
          <label>
            Number of {sample.unit}s (1–99)
            <input
              type="number"
              value={count}
              disabled={locked}
              min="1"
              max="99"
              step="1"
              aria-invalid={total === null}
              onChange={(e) => {
                setCount(e.target.value);
                validate(e.target.value, detail);
              }}
            />
          </label>
        </div>
      </Step>
      <Step title="Estimate draft">
        <p>
          Fictional rates in USD. This exercise cannot issue a binding quote or
          book a job.
        </p>
        <div aria-live="polite" className={styles.sum}>
          {total === null ? (
            "Enter a whole number from 1 to 99."
          ) : (
            <>
              {count} × ${rate} = ${total}
            </>
          )}
        </div>
        {detail && total !== null && (
          <>
            <p>
              <strong>Follow-up draft</strong>
            </p>
            <blockquote>
              Thanks for confirming the details. We’ve prepared a ${total}{" "}
              estimate for the{" "}
              {(tier ? sample.extra : sample.scope).toLowerCase()} work. Could
              you confirm the scope and arrangement ({detail.toLowerCase()})
              before scheduling?
            </blockquote>
          </>
        )}
        <Decision
          stage={stage}
          act={act}
          approve="Approve estimate"
          record="Simulate follow-up"
          history="Job file opened. Sample prices loaded."
          receipt={`Follow-up F-28 recorded locally for the $${total} draft.`}
        />
      </Step>
    </>
  );
}

function Knowledge({ sample }: { sample: (typeof questions)[number] }) {
  return (
    <>
      <Step title={sample.outcome}>
        <blockquote>{sample.question}</blockquote>
        <p role="status">{sample.answer}</p>
      </Step>
      <Step title="Source excerpts">
        {sample.sources.length ? (
          sample.sources.map(([title, quote]) => (
            <div key={title}>
              <p>
                <strong>{title}</strong>
              </p>
              <blockquote>{quote}</blockquote>
            </div>
          ))
        ) : (
          <p>
            No matching passage in the sample library. An unsupported answer
            stays open for review.
          </p>
        )}
      </Step>
    </>
  );
}

function Workflow({ sample }: { sample: (typeof traces)[number] }) {
  const [ran, setRan] = useState(false);
  const handoff = workflows.find((item) => item.id === "handoff")!;
  return (
    <>
      <Step title={handoff.label}>
        <p>
          <strong>Input Q-14</strong> · The shared inbox received a request for
          a revised project summary.
        </p>
        <p>
          <strong>Agent proposal</strong> · Create a follow-up task with just
          the request ID and subject. Leave contact details in the inbox.
        </p>
        <p>
          <strong>Review rule</strong> · A coordinator must approve the task.
          Check for an existing receipt before acting.
        </p>
        <button
          type="button"
          disabled={ran}
          className="studio-button primary"
          onClick={() => setRan(true)}
        >
          Run simulation
        </button>
      </Step>
      <Step title="Execution trace">
        <div role="status" aria-atomic="true">
          {ran ? (
            <ol>
              <li>
                <strong>Permission</strong> · {sample.review}
              </li>
              <li>
                <strong>Tool step</strong> · {sample.action}
              </li>
              <li>
                <strong>Receipt</strong> · {sample.receipt}
              </li>
            </ol>
          ) : (
            <p>Waiting to run. No task attempted.</p>
          )}
        </div>
        <p>{handoff.boundary}</p>
      </Step>
    </>
  );
}
