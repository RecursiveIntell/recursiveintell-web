"use client";
import { useState, useRef } from "react";
import { contact } from "@/app/config/site";
import { fields, inquiry, type Field } from "@/app/lib/consulting/inquiry";

export function Inquiry() {
  const [values, setValues] = useState<Partial<Record<Field, string>>>({});
  const [notice, setNotice] = useState("");
  const [checked, setChecked] = useState(false);
  const summary = useRef<HTMLTextAreaElement>(null);
  const { error, message, body, href } = inquiry(values, contact.email);
  function update(id: Field, value: string) {
    setValues({ ...values, [id]: value });
    setNotice("");
  }
  async function copy() {
    if (!body) return;
    try {
      await navigator.clipboard.writeText(body);
      setNotice("Copied. Paste it into your email app.");
    } catch {
      summary.current?.focus();
      summary.current?.select();
      setNotice("Copy the selected text manually.");
    }
  }
  return (
    <div className="inquiry">
      <div className="biz-form">
        <h2>Outline your project</h2>
        <p id="inquiry-note">
          Only the two questions marked required need an answer. Skip names of
          clients, resident details, credentials and confidential information.
          Add any callback number in your mail app.
        </p>
        <div className="biz-fields">
          {fields.map(([id, label, max]) => {
            const required = id === "problem" || id === "outcome";
            const attrs = {
              id,
              value: values[id] ?? "",
              onChange: (
                e: React.ChangeEvent<
                  HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
                >,
              ) => update(id, e.target.value),
              required,
              "aria-invalid": checked && error === id,
              "aria-describedby":
                checked && error === id ? "inquiry-error" : "inquiry-note",
            };
            return (
              <div
                key={id}
                style={required ? { gridColumn: "1 / -1" } : undefined}
              >
                <label htmlFor={id}>
                  {label}
                  {required && " (required)"}
                </label>
                {id === "preference" ? (
                  <select {...attrs}>
                    <option value="">Choose if helpful</option>
                    <option>Email</option>
                    <option>Phone</option>
                    <option>Text</option>
                  </select>
                ) : required ? (
                  <textarea {...attrs} maxLength={max} rows={3} />
                ) : (
                  <input {...attrs} maxLength={max} autoComplete="off" />
                )}
              </div>
            );
          })}
        </div>
        <div className="biz-actions">
          <button
            type="button"
            className="primary"
            onClick={() => {
              setChecked(true);
              if (error) document.getElementById(error)?.focus();
              else summary.current?.focus();
            }}
          >
            Review email
          </button>
          <button
            type="button"
            onClick={() => {
              setChecked(false);
              setValues({});
              setNotice("");
              document.getElementById("name")?.focus();
            }}
          >
            Reset
          </button>
        </div>
        {checked && error && (
          <p role="alert" id="inquiry-error">
            {message}
          </p>
        )}
      </div>
      <section className="biz-panel">
        <h2>Email preview</h2>
        <p>To {contact.email}</p>
        <p>Subject · RecursiveIntell project inquiry</p>
        {body ? (
          <>
            <textarea
              aria-label="Email body"
              rows={11}
              ref={summary}
              value={body}
              readOnly
            />
            <div className="biz-actions">
              <button type="button" onClick={copy}>
                Copy summary
              </button>
              {href ? (
                <a className="studio-button primary" href={href}>
                  Open email app ↗
                </a>
              ) : (
                <p>
                  This draft may exceed email link limits. Copy it and paste it
                  into a new message.
                </p>
              )}
            </div>
          </>
        ) : (
          <p>Describe the task and your goal to see the full message here.</p>
        )}
        <p role="status">{notice}</p>
        <p>
          Nothing is submitted here. Opening your email app passes it the draft.
          Review and send there, or copy the text yourself.
        </p>
      </section>
    </div>
  );
}
