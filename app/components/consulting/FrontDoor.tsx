import Link from "next/link";
import {
  Files,
  Cable,
  Workflow,
  MessagesSquare,
  PanelsTopLeft,
  GraduationCap,
} from "lucide-react";
import { getPrice, rated, preview } from "@/app/data/consulting/pricing";
import styles from "../../home.module.css";

const solutions = [
  [
    "automation",
    "Automate repeat work",
    "Turn a weekly export into a review list.",
    Workflow,
  ],
  [
    "ai-assistants",
    "Prepare replies",
    "Let staff check a draft before it leaves.",
    MessagesSquare,
  ],
  [
    "knowledge",
    "Find answers in documents",
    "See which policy supports the answer.",
    Files,
  ],
  [
    "integrations",
    "Connect existing software",
    "Check access before moving records.",
    Cable,
  ],
  [
    "custom-software",
    "Build a missing tool",
    "Give field notes a home in the office.",
    PanelsTopLeft,
  ],
  [
    "training",
    "Learn where AI helps",
    "Practice one task with your team.",
    GraduationCap,
  ],
] as const;
const sectors = [
  ["property-management", "Property management"],
  ["contractors", "Roofing & construction"],
  ["home-services", "Home services"],
  ["professional-services", "Professional offices"],
] as const;
export function FrontDoor() {
  return (
    <>
      <section className={styles.section}>
        <header className={styles.sectionHeading}>
          <div>
            <p className={styles.kicker}>BUSINESS SOLUTIONS</p>
            <h2>What takes up your day?</h2>
          </div>
          <Link className={styles.textLink} href="/tools/solution-finder">
            Find a starting point →
          </Link>
        </header>
        <div className={styles.solutions}>
          {solutions.map(([slug, title, description, Icon]) => (
            <Link key={slug} href={"/services/" + slug}>
              <Icon aria-hidden size={23} strokeWidth={1.45} />
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </Link>
          ))}
        </div>
        <div className={styles.sectors}>
          {sectors.map(([id, title]) => (
            <Link key={id} href={"/industries/" + id}>
              {title} →
            </Link>
          ))}
          <Link href="/industries">All industries →</Link>
        </div>
      </section>
      <section className={styles.try}>
        <div>
          <p className={styles.kicker}>
            FICTIONAL DATA / INTERACTIVE SIMULATIONS
          </p>
          <h2>See it working.</h2>
          <p>
            Take the staff seat. Check the missing details, edit the response
            and decide what happens next. Nothing goes to a customer.
          </p>
          <div className={styles.actions}>
            <Link href="/demos" className={styles.primary}>
              All four demos →
            </Link>
            <Link href="/tools" className={styles.secondary}>
              Free tools →
            </Link>
          </div>
        </div>
        <div className={styles.samples}>
          <Link href="/demos/maintenance">
            <span>01 / MAINTENANCE DESK</span>
            <strong>“There’s a drip under the sink.”</strong>
            <p>Review a request →</p>
          </Link>
          <Link href="/demos/contractors">
            <span>02 / CONTRACTOR DESK</span>
            <strong>“Can you document both roofs?”</strong>
            <p>Check an estimate →</p>
          </Link>
        </div>
      </section>
      <section className={styles.section}>
        <header className={styles.sectionHeading}>
          <div>
            <p className={styles.kicker}>SCOPE &amp; COST</p>
            <h2>Start with one task.</h2>
          </div>
          <Link className={styles.textLink} href="/pricing">
            Pricing &amp; options →
          </Link>
        </header>
        <div className={styles.pathway}>
          {[
            [
              "discovery",
              "Talk it through",
              "See what your tools already cover.",
              "/contact/project",
            ],
            [
              "map",
              "Map the work",
              "Identify the gap and who owns it.",
              "/services#offer-01",
            ],
            [
              "pilot",
              "Test a pilot",
              "Check a real exception before rollout.",
              "/services#offer-02",
            ],
            [
              "care",
              "Plan upkeep",
              "Choose handoff or ongoing care.",
              "/pricing/support",
            ],
          ].map(([id, title, detail, href], i) => (
            <Link key={id} href={href}>
              <span>
                0{i + 1} {rated || preview ? " / " + getPrice(id) : ""}
              </span>
              <h3>{title} →</h3>
              <p>{detail}</p>
            </Link>
          ))}
        </div>
        <p className={styles.start}>
          Ask for a written quote separating setup, software costs and optional
          support.{" "}
          <Link href="/compare">
            Compare doing it yourself and hiring help →
          </Link>
        </p>
      </section>
    </>
  );
}
