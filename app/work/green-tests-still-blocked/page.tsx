import type { Metadata } from "next";
import Link from "next/link";
import { StudioHeader, StudioFooter } from "../../components/StudioChrome";
import { pageMetadata } from "../../lib/page-metadata";
import styles from "./article.module.css";

export const metadata: Metadata = pageMetadata("/work/green-tests-still-blocked", {
  title: "Green Tests, Still Blocked",
  description: "Acceptance tests for the gap between a green check and a safe landing.",
  alternates: { canonical: "/work/green-tests-still-blocked" },
});

export default function GreenTestsStillBlocked() {
  return (
    <main className="studio-page">
      <StudioHeader />
      <article className={`studio-shell ${styles.article}`}>
        <Link className="studio-text-link" href="/work">← Selected Work</Link>
        <header>
          <p>Illustrative engineering note</p>
          <h1>Green Tests, Still Blocked</h1>
          <p className={styles.lead}>A green test answers the question the test asked. It doesn&#x27;t decide whether a change should ship.</p>
        </header>
        <p>These are generalized engineering lessons from private checks, not a public incident reconstruction. The underlying records are not included, and the examples below are acceptance-test recipes, not independent reproductions or rollout claims.</p>
        <table>
          <thead><tr><th scope="col">What a test might verify (illustrative)</th><th scope="col">What to test next</th></tr></thead>
          <tbody>
                <tr><th scope="row">The status panel correctly reports work in progress.</th><td>A job that has been claimed but hasn&#x27;t started is shown as waiting. Test the transition, not just the steady state.</td></tr>
                <tr><th scope="row">The new package works on a clean install.</th><td>The normal upgrade replaces the previous build. Install the predecessor first, then verify which code the upgraded environment actually runs.</td></tr>
                <tr><th scope="row">Copied data works after migration.</th><td>The original data stayed untouched, and downgrade behavior is known. Test it on a copy before promising reversibility.</td></tr>
                <tr><th scope="row">An automated suggestion is relevant to the task.</th><td>Its pointer leads to the right place. Define disqualifying errors in advance, and don&#x27;t count examples seen during development as independent evidence.</td></tr>
                <tr><th scope="row">The checker held a lock while updating Git.</th><td>The lock also covers the decision to land. Serializing Git writers doesn&#x27;t make a separate hold check current.</td></tr>
          </tbody>
        </table>
        <section>
          <h2>Try the landing test in a disposable repo</h2>
          <p>Record the reviewed card revision, tested commit, and old integration ref. Write a hold through the operator interface before the ref moves. Attempt the landing and assert that the ref is <strong>unchanged</strong>, not just that an error appeared. Clear the hold, review the new card revision, and check that the exact tested commit lands. Repeat with a stale card and a moved base; each should refuse independently.</p>
          <p>The design to test: synchronize the hold writer and the landing decision. Under that boundary, read current authority and check the reviewed revision; then update the ref only if its old value still matches. Keep the test result separate from deployment status.</p>
        </section>
      </article>
      <StudioFooter />
    </main>
  );
}
