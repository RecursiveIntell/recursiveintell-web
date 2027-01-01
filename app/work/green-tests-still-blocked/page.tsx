import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { StudioHeader, StudioFooter } from "../../components/StudioChrome";
import { pageMetadata } from "../../lib/page-metadata";
import styles from "./article.module.css";

const assetRoot = "/engineering/green-tests-still-blocked";
const sections: [string, string[], string, string][] = [
  [
    "",
    [
      "The status panel said the job was “running now.” It hadn’t started. The scheduler had assigned the work, but there was no start time. If I’m deciding whether to intervene, those are different signals: “running now” tells me to wait for a result; “waiting to start” tells me the work hasn’t begun.",
      "The patch’s targeted suite had passed. A reviewer tried a claimed-but-not-started job and held the patch for a correction. The probe didn’t fail an assertion. It printed the wrong label. The green suite and the wrong answer were both real."
    ],
    "queued-run",
    "Read the status-review receipt"
  ],
  [
    "The clean-install smoke test passed. The upgrade left the old code in place.",
    [
      "The clean-install smoke test ran the native executable successfully. Then the reviewer started where an existing user would: with the old build installed. Both packages declared the same version, and the ordinary upgrade left the new native module absent. A forced reinstall put it in place.",
      "The data migration was a different check. Migrated copies passed reference grading; the unmigrated comparison did not. The recorded tree digests for the originals stayed unchanged. An older build reported errors on a migrated specimen despite returning a successful exit status. That result does not establish general compatibility or irreversibility. This was not the release gate."
    ],
    "package-and-migration",
    "Read the upgrade and migration receipt"
  ],
  [
    "Helpful hints still pointed to the wrong code.",
    [
      "I’d already seen examples while developing a tool that points readers to relevant code. That made my own scores a poor basis for deciding whether to promote it. The review rule called for useful suggestions and rejected wrong pointers, even if the rest of the results looked good.",
      "The assigned reviewers rated most suggestions useful or relevant. They flagged the same misleading pointer, so the candidate didn’t pass. Separate assignments don’t prove the reviewers were isolated from each other."
    ],
    "review-gate",
    "Read the review-gate receipt"
  ],
  [
    "The hold came first. The change landed anyway.",
    [
      "The checker had already started when I posted a hold. The integration ref, Git’s pointer to the accepted revision, still moved afterward. The execution record, message ledger and Git reflog put those events in that order.",
      "The landing command took a Git lock, but it didn’t recheck the hold inside that lock. The lock answered “who gets to update Git first?” It didn’t answer “is this change still allowed to land?”"
    ],
    "landing-race",
    "Read the landing-order receipt"
  ],
  [
    "What changed in the replay",
    [
      "I designed the guard to check the current hold and card revision under the board lock, then update Git only if the old ref still matches. The point is to make the hold and the landing decision share a lock, not just to refresh the chat context.",
      "On a copied board and disposable Git repository, a late hold left the ref unchanged. Clearing the hold didn’t revive a stale review. A fresh review landed the exact tested candidate. Those are local replay results, not evidence of a production rollout."
    ],
    "guard-replay",
    "Read the local replay receipt"
  ]
];

export const metadata: Metadata = pageMetadata("/work/green-tests-still-blocked", {
  title: "Green Tests, Still Blocked",
  description: "What a passing test suite missed, what an upgrade left behind, and what happened when a hold arrived mid-run.",
  alternates: { canonical: "/work/green-tests-still-blocked" },
});

export default function GreenTestsStillBlocked() {
  return (
    <main className="studio-page">
      <StudioHeader />
      <article className={`studio-shell ${styles.article}`}>
        <Link className="studio-text-link" href="/work">← Selected Work</Link>
        <header>
          <p className={styles.kicker}>Engineering note · Redacted incident account</p>
          <h1>Green Tests, Still Blocked</h1>
        </header>
        <figure className={styles.hero}>
          <Image src={`${assetRoot}/green-tests-hero.webp`} alt="A green rail signal beside an amber barrier lowered across the track" width={1600} height={900} sizes="(max-width: 920px) 96vw, 850px" priority />
          <figcaption>Editorial illustration, not incident evidence.</figcaption>
        </figure>
        {sections.map(([heading, paragraphs, receipt, label]) => (
          <section key={receipt}>
            {heading && <h2>{heading}</h2>}
            {receipt === "landing-race" && (
              <figure className={styles.timeline}>
                <ol aria-label="Observed event order">
                  <li>Checker started</li><li>Hold posted</li><li>Ref moved</li>
                </ol>
                <figcaption>Event order, not to scale.</figcaption>
              </figure>
            )}
            {paragraphs.map((text) => <p key={text}>{text}</p>)}
            <a className={styles.receipt} href={`${assetRoot}/${receipt}.txt`}>{label} ↗</a>
          </section>
        ))}
        <footer className={styles.note}><p><strong>Evidence boundary:</strong> The linked receipts are redacted excerpts and summaries of internal records, not full logs or independent replications. The landing-guard replay is a separate local experiment. Counts, timing, identities and source identifiers are withheld.</p></footer>
      </article>
      <StudioFooter />
    </main>
  );
}
