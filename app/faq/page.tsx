import Link from "next/link";
import { Page, meta } from "@/app/components/consulting/Page";
import { nvidiaContribution } from "@/app/data/achievements";

const intro =
  "Practical answers about fit, costs, software access and what happens after a project ends.";

export const metadata = meta(
  "/faq",
  "AI consulting questions for business owners",
  intro,
);

const groups = [
  {
    title: "Where to start",
    questions: [
      [
        "What kinds of businesses can you help?",
        "A property office sorting repair requests, a contractor organizing estimates and a software team checking an AI system all have something in common. Each can point to a specific job, a person responsible for it and a result they can check.",
        "/industries",
        "Browse industry examples",
      ],
      [
        "Do I need to know how AI works?",
        "No. Describe the last time a task went wrong or took too long. A rule, template or staff workshop may be enough.",
        "/services/training",
        "Explore training",
      ],
      [
        "Can we start small?",
        "Yes. Bring one problem to a first conversation. A paid assessment can end with a written recommendation. You can decide separately whether to fund implementation.",
        "/services#offer-01",
        "See the first assessment",
      ],
      [
        "Can I try an example?",
        "Yes. The public demos use fictional records and predefined responses. You can reject an action or inspect a failure without connecting a real account. They show possible workflows and do not establish customer results.",
        "/demos",
        "Try a simulation",
      ],
      [
        "Do you work locally or remotely?",
        "I’m based in North Alabama. Ask about remote work or a local visit with your location, preferred dates and the people who need to participate. Confirm travel costs and availability before planning around a visit.",
        "/locations/north-alabama",
        "Discuss a local project",
      ],
      [
        "Are you affiliated with NVIDIA or Aptly?",
        `${nvidiaContribution.boundary} I work independently. Aptly is an example of software a customer might already use. Listing it implies neither a partnership nor a working client connection.`,
        "/evidence",
        "See the public evidence",
      ],
    ],
  },
  {
    title: "Budget and timing",
    questions: [
      [
        "How much will it cost?",
        "The quote depends on how many steps, systems, permissions and checks the work needs. Mapping one workflow is a smaller purchase than implementing it. Ask for setup, training, recurring charges and optional extras on separate lines.",
        "/pricing",
        "Review pricing options",
      ],
      [
        "How long does it take?",
        "A review of a single process can move ahead with a walkthrough and fictional examples. A live integration may depend on vendor approval, staff availability and a test account. Agree on dates for each milestone and what could move them before starting.",
        "/how-we-work",
        "See the milestones",
      ],
      [
        "What’s included and what costs extra?",
        "Check the exact outputs, training, handoff and acceptance tests in the quote. Confirm hosting, licenses, model usage, travel, hardware and ongoing help separately. An assessment alone does not include a live installation.",
        "/pricing/how-pricing-works",
        "Read a quote",
      ],
      [
        "Do I need a subscription?",
        "An assessment can stand alone. A working deployment may need a software plan, hosting or usage fees. Ongoing help from me is a separate decision. Identify every account you must keep active before you choose.",
        "/compare",
        "Consider the alternatives",
      ],
      [
        "What if our process changes?",
        "Compare the new request with the written acceptance tests. Separate a failure to meet an agreed requirement from new functionality. Agree on any added cost, timing and tests before changing the system.",
        "/guides/scope",
        "Define the original scope",
      ],
    ],
  },
  {
    title: "Your tools and data",
    questions: [
      [
        "Can you use the software we already have?",
        "That’s the first thing to check. Look for built-in settings and exports. Before connecting anything, verify your plan, permissions, required fields and a safe test path. Vendor documentation alone cannot confirm access for your business.",
        "/tools/integration-check",
        "Check an integration",
      ],
      [
        "What if everything is on paper?",
        "Walk through a blank copy of one form. Decide which fields matter and who checks them. Try a shared checklist or a simple digital form before moving old files or commissioning software.",
        "/guides/first-workflow",
        "Pick a first task",
      ],
      [
        "Is my information private?",
        "Keep sensitive material out of initial messages. Email and other outside services have their own policies. Before a project uses business records, agree on permitted uses, providers, access, retention, backups and deletion.",
        "/privacy",
        "Read the website notice",
      ],
      [
        "Who owns our data and the code?",
        "Define control of business records, export rights, deliverables and licenses in writing. A project may depend on reusable tools or third-party software with separate rights. Specify whether you need source files or another developer to maintain it.",
        "/data-and-ownership",
        "Review ownership questions",
      ],
      [
        "Can this run locally?",
        "Sometimes. Check hardware, model quality and maintenance needs. A local interface can still send requests to a hosted model, email service or sign-in provider. Test what works when the connection is unavailable.",
        "/compare/local-vs-cloud",
        "Compare hosting options",
      ],
      [
        "Can it make regulated or high-risk decisions?",
        "I would keep housing eligibility, hiring, medical, legal, financial and safety decisions with qualified people. Start with low-risk administrative work. Sensitive or regulated records require separate authority, safeguards and appropriate professional review.",
        "/tools/privacy-check",
        "Review data needs",
      ],
    ],
  },
  {
    title: "Mistakes, results and support",
    questions: [
      [
        "What happens if AI makes a mistake?",
        "Treat generated text as a draft. Check the source, flag uncertain answers and route conflicts to an owner. Include a missing source in the pilot so you can see how the system handles a question it cannot answer.",
        "/demos/knowledge",
        "Try an unanswered question",
      ],
      [
        "Can staff review before anything happens?",
        "Yes. A scope can require staff to inspect the proposed change, edit it, reject it or approve a particular version. Test that rejection stops the action and that a changed draft needs a fresh review.",
        "/guides/human-review",
        "Design a review step",
      ],
      [
        "What if a connection fails?",
        "Plan how staff will spot a failure and finish manually. If a save times out, check the receiving system before trying again. Include a duplicate and an uncertain result in the acceptance test.",
        "/demos/workflow",
        "Inspect a failed action",
      ],
      [
        "How do we know it helped?",
        "Compare similar work before and during a pilot. Include review time, corrections, missed requests and provider costs. Decide in advance what would make you stop, revise or expand the project.",
        "/guides/measure-a-pilot",
        "Measure a pilot",
      ],
      [
        "Can we leave or run it ourselves?",
        "Plan the exit before buying. List account owners, exports, licenses, recovery steps and dependencies. Ask an operator to complete a test handoff and agree on any transition work and costs.",
        "/data-and-ownership",
        "Plan the handoff",
      ],
      [
        "When is support available?",
        "Agree on supported versions, contact hours, response targets, included time and escalation in writing. Confirm availability before relying on coverage. Keep a manual fallback for urgent work. Continuous support is not assumed.",
        "/pricing/support",
        "Review support choices",
      ],
    ],
  },
] as const;

export default function FAQ() {
  return (
    <Page label="FAQ" title="Before you hire me" intro={intro}>
      {groups.map(({ title, questions }) => (
        <section key={title}>
          <h2>{title}</h2>
          {questions.map(([question, body, href, label]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{body}</p>
              <p>
                <Link href={href}>{label}</Link>
              </p>
            </details>
          ))}
        </section>
      ))}
    </Page>
  );
}
