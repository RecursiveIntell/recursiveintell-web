"use client";

import { useId, useState } from "react";
import { coreLinks } from "../content";
import styles from "./node-planner.module.css";

const choices = [
  { label: "Model connection", values: ["To decide", "Local model endpoint", "Hosted model provider"] },
  { label: "Network", values: ["To decide", "Private local network", "Private mesh or VPN", "Single device only"] },
  { label: "Primary use", values: ["To decide", "Project memory", "Cross-device recall", "Status display and local utilities"] },
] as const;

export function NodePlanner() {
  const id = useId();
  const [values, setValues] = useState<string[]>(choices.map(choice => choice.values[0]));
  const brief = ["I’d like to discuss the Node R1 prototype.", "", ...choices.map((choice, index) => `${choice.label}: ${values[index]}`)].join("\n");

  return (
    <div className={styles.planner}>
      <h3>Plan a conversation</h3>
      <p>Choose a starting point, then review it in your mail app. There’s no form submission, checkout, or credential entry.</p>
      <div className={styles.fields}>
        {choices.map((choice, index) => <div key={choice.label}>
          <label htmlFor={`${id}-${index}`}>{choice.label}</label>
          <select id={`${id}-${index}`} value={values[index]} onChange={event => setValues(current => current.map((value, i) => i === index ? event.target.value : value))}>
            {choice.values.map(value => <option key={value}>{value}</option>)}
          </select>
        </div>)}
      </div>
      <a className="button button-primary" href={`${coreLinks.nodeInterest}&body=${encodeURIComponent(brief)}`}>Open email draft <span aria-hidden="true">↗</span></a>
      <p className={styles.note}>Your mail app opens a draft. Nothing is sent until you send it.</p>
    </div>
  );
}
