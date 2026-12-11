import Link from "next/link";
import { Page, meta } from "../components/consulting/Page";
import publicRepos from "../data/public-repositories.json";
import { workCases } from "../data/work";

export const metadata = meta(
  "/research",
  "AI systems research by Josh Stevenson",
  "Inspect public experiments in agent reliability, memory history, KV-cache compression and embedded AI, with source code, measured limits and open questions.",
);

function Source({ name }: { name: string }) {
  const repo = publicRepos.repositories.find((entry) => entry.name === name);
  if (!repo)
    throw new Error("Research links require a reviewed public repository");
  return <a href={repo.url}>{name} ↗</a>;
}

export default function Research() {
  const cache = workCases.find((item) => item.number === "05")!;
  return (
    <Page
      label="Public research / RecursiveIntell"
      title="What can you verify after an AI run?"
      intro={
        <>
          Research by <Link href="/josh">Josh Stevenson</Link> on the records,
          tests and hardware behind local AI. These notes explain what the
          public experiments show, where they fall short and what to test next.
        </>
      }
      cta={false}
    >
      <nav className="biz-links" aria-label="Research topics">
        <a href="#execution">Agent reliability</a>
        <a href="#memory">Memory history</a>
        <a href="#cache">KV compression</a>
        <a href="#embedded">Embedded AI</a>
      </nav>
      <section id="execution" className="biz-fields">
        <div>
          <p className="studio-eyebrow">01 / Agent reliability</p>
          <h2>Did the action happen?</h2>
          <p>
            Imagine a tool times out while saving a work order. The order might
            already exist. Retrying immediately could send a second crew. A
            useful record separates permission to act, the attempt and the
            outcome that the receiving system confirmed.
          </p>
          <p>
            The <Link href="/work/ares-approval-case">Ares approval case</Link>{" "}
            follows the path from permission to recorded outcome. Ares is an
            independent downstream project built on Hermes Agent.
          </p>
        </div>
        <div className="biz-panel">
          <h3>Replay a decision</h3>
          <p>
            The experimental Rust execution kernel records steps for later
            verification and replay. A reviewer can inspect what the run
            recorded. Confirming that an outside system changed still requires
            evidence from that system.
          </p>
          <p>
            <strong>Next test</strong> · Drop the reply after a successful
            write. Can a reviewer reconcile the result before authorizing a
            retry?
          </p>
          <div className="biz-links">
            <Source name="recursive-agent" />
            <Source name="Ares" />
            <Source name="agent-graph-mcp" />
          </div>
        </div>
      </section>
      <section id="memory" className="biz-fields">
        <div>
          <p className="studio-eyebrow">02 / Memory history</p>
          <h2>Which answer was available on Tuesday?</h2>
          <p>
            A policy takes effect Monday. On Wednesday someone corrects its
            effective date. Answering a question about Tuesday requires two
            dates. When did the policy apply, and when did the system learn
            about the change?
          </p>
          <p>
            The <Source name="bitemporal-runtime" /> primitives keep those dates
            separate. The <Link href="/proof">retrieval walkthrough</Link> shows
            why a search result also needs a source.
          </p>
        </div>
        <div className="biz-panel">
          <h3>Rebuild the search index</h3>
          <p>
            In the Rust memory work, SQLite holds durable records. Search
            indexes can be rebuilt from those records. A result can point to its
            source even when the source itself contains a mistake.
          </p>
          <p>
            <strong>Next test</strong> · Rebuild after a correction, then
            compare the historical answer and its source with the current
            answer. Check that a second workspace cannot retrieve either record.
          </p>
          <div className="biz-links">
            <Source name="Libraries" />
            <Link href="/mnemes">Mnemes</Link>
            <Source name="Gloss" />
          </div>
        </div>
      </section>
      <section id="cache">
        <p className="studio-eyebrow">03 / KV-cache compression</p>
        <h2>How much quality did a smaller cache cost?</h2>
        <p>
          Language models keep intermediate values called keys and values to
          reuse earlier context. In proveKV, eight contexts share an 800-token
          prefix and each adds 28 tokens. Storing the common part once saves
          space. Reconstructing it introduces a separate question about
          prediction quality.
        </p>
        <div className="biz-fields">
          <div className="biz-panel">
            <h3>Storage · eight contexts</h3>
            <p>{cache.evidence}</p>
            <p>
              These ratios compare stored representations. They do not measure
              GPU memory during inference.
            </p>
          </div>
          <div className="biz-panel">
            <h3>Prediction · one combined sequence</h3>
            <p>
              Perplexity (PPL) measures how surprised a model is by the next
              token. Lower is better. {cache.boundary}
            </p>
            <p>
              The test joined all eight continuations into one sequence. It did
              not use the reconstructed per-agent values.
            </p>
          </div>
        </div>
        <p>
          <strong>Next test</strong> · Score each continuation independently
          against an uncompressed run, include its own reconstructed cache and
          compare the cost of falling back to exact values.
        </p>
        <div className="biz-links">
          <a href={cache.source + "/blob/main/CLAIMS.json"}>
            Read the proveKV measurements ↗
          </a>
          <Source name="fib-quant" />
          <Source name="turbo-quant" />
        </div>
      </section>
      <section id="embedded" className="biz-fields">
        <div>
          <p className="studio-eyebrow">04 / Embedded AI</p>
          <h2>What actually ran on the board?</h2>
          <p>
            Training a model on a workstation and exporting weights answers only
            part of the question. The ESP32-S3 experiment runs a small recurrent
            language model directly on a microcontroller. Each step generates a
            character.
          </p>
          <div className="biz-links">
            <Source name="esp32-max-lm-training" />
            <Source name="esp32-s3-lstm-proof" />
          </div>
        </div>
        <div className="biz-panel">
          <h3>39.52 characters per second</h3>
          <p>
            The on-device test reports this rate for a specific character-level
            LSTM. A tokenizer can group multiple characters into one token, so
            this number cannot be compared directly with a chatbot’s tokens per
            second.
          </p>
          <p>
            <strong>Next test</strong> · Record peak memory and sustained output
            rate together under the same board settings. A short speed
            measurement alone cannot establish how much room a real application
            has left.
          </p>
        </div>
      </section>
      <section className="biz-cta">
        <div>
          <h2>Looking for the underlying code?</h2>
          <p>
            Browse the public repository index, follow the{" "}
            <Link href="/systems">architecture map</Link> or{" "}
            <Link href="/services/technical">
              discuss a technical assessment
            </Link>
            .
          </p>
        </div>
        <Link className="studio-button primary" href="/portfolio">
          Repository library →
        </Link>
      </section>
    </Page>
  );
}
