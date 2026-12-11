// AI-assisted editorial drafts for owner review. The examples are original
// exercises. Related reading supports concepts, never specific pilot outcomes.
type LinkPair = readonly [label: string, url: string];
type GuideDraft = {
  id: string;
  name: string;
  summary: string;
  sections: readonly (readonly [heading: string, body: string])[];
  exercise: string;
  related: readonly LinkPair[];
  sources: readonly LinkPair[];
};

const dataGuide = [
  "Federal Trade Commission • Protecting personal information",
  "https://www.ftc.gov/business-guidance/resources/protecting-personal-information-guide-business",
] as const;

const drafts = [
  {
    id: "first-workflow",
    name: "Find one task worth automating",
    summary:
      "Spend a week counting interruptions. You may find a missing field, a training gap or a good first project.",
    sections: [
      [
        "Keep a tally where the work happens",
        "Give the person at the desk a short list of tasks and a place to add surprises. For each repeat, mark the trigger, minutes of hands-on work, destination and reason for any second pass. Skip names and message text. Record time waiting for a reply separately so a long delay doesn’t look like hours of paid effort.",
      ],
      [
        "Look for a pattern you can remove",
        "Suppose a dispatcher chases 12 missing equipment numbers a week, at four minutes per call. That’s 48 minutes of effort. Before buying software, put the equipment field next to the appointment request, explain where to find the number and allow “unknown.” Count the calls again. Making a field mandatory can push people to enter guesses, so count unusable answers too.",
      ],
      [
        "Test readiness with an exception",
        "Ask two staff members to handle a fictional request with no equipment number and conflicting addresses. If they choose different next steps, get the process owner to settle the rule first. If both know exactly when to stop, that rule can become a test for an automated draft.",
      ],
      [
        "Decide whether to spend anything",
        "Compare the time still lost after the easy fix with the effort to check drafts, maintain the tool and train new employees. Leave rare or judgment-heavy cases with staff. A repeated task is a pilot candidate when a named person can authorize the inputs, review the result and switch back to the old process.",
      ],
    ],
    exercise:
      "At the end of the week, circle the most frequent repeat with an agreed rule. Write down one change you can try with your existing tools and the number you expect it to move.",
    related: [
      ["Check readiness", "/tools/readiness"],
      ["Map a workflow", "/services/ai-consulting"],
      ["Compare existing and custom tools", "/compare/custom-vs-existing"],
    ],
    sources: [],
  },
  {
    id: "scope",
    name: "Write a project scope you can test",
    summary:
      "Turn “help us with quotes” into one deliverable, a clear stopping point and a short test both sides can run.",
    sections: [
      [
        "Start with a sentence your staff can check",
        "Try this example. “When an inquiry reaches the office, show the estimator a draft job card with the requested work, source reference and unanswered questions. Only the estimator can mark it ready for review.” Name the person who owns the inbox and the one who can approve changes.",
      ],
      [
        "Draw the line around the first version",
        "Use one input format and one review screen. For the first test, agree to use fictional inquiries supplied by the office. Leave live email, price calculations, scheduling and customer messages outside the job. If someone asks for calendar access later, get the change in writing with its cost and effect on the schedule.",
      ],
      [
        "Make acceptance observable",
        "Give the builder a complete request, a request missing the service area and the same request twice. Expect one draft for the complete request, a clearly marked gap for the incomplete one and no second job for the duplicate. Add a rejected draft and a failed save. Check what the reviewer sees and what, if anything, changed.",
      ],
      [
        "Put a price on the handoff",
        "Ask each bidder to separate the review screen, installation, training, hosting, model usage and ongoing help. Agree who will supply test access and when. Name the files, licenses, instructions and export format that should be available at the end. Decide how to resolve a failed check before signing.",
      ],
    ],
    exercise:
      "Hand the scope to a coworker who missed the meeting. If they can run the examples and say whether to accept the work, you have a useful basis for comparing quotes.",
    related: [
      ["Compare providers", "/compare/consulting-options"],
      ["Understand pricing", "/pricing/how-pricing-works"],
      ["Explore custom software", "/services/custom-software"],
    ],
    sources: [],
  },
  {
    id: "maintenance-handoff",
    name: "Track a repair from intake to vendor reply",
    summary:
      "A maintenance request can fall between a shared inbox, a work order and a vendor’s reply. Give each handoff an owner.",
    sections: [
      [
        "Start in the property system",
        "Pick one fictional routine request, such as a loose cabinet handle. Check whether the software already has an intake form, status field, staff assignment and reminder. Ask a staff member to find the latest update without opening a second inbox. Wherever they have to guess is a candidate for a small change.",
      ],
      [
        "Give staff a draft to check",
        "Attach the original reference to the draft. Show which details came from the request and which are still unknown. A missing room number should produce a question. An unclear or potentially urgent situation goes directly to staff under the property’s established escalation procedure. Keep emergency reporting channels visible and separate from the routine queue.",
      ],
      [
        "Separate assignment from confirmation",
        "Imagine the coordinator selects a vendor on Tuesday and gets a reply on Thursday. “Sent” and “confirmed” represent two different events. Give each a timestamp, an owner and a record of the approved communication. Staff must confirm access, cost authorization and scheduling before making commitments. Share only details authorized for that vendor.",
      ],
      [
        "Check what happens at shift change",
        "Have the next coordinator find every request waiting on a reply. Include a duplicate message, a vendor decline and a timed-out update. Each should have one current record and one clear next action. Count duplicate orders, incomplete requests, staff review time and mismatches with the property system. Keep closure and urgency decisions with staff.",
      ],
    ],
    exercise:
      "Run the exercise with made-up data. Before using resident information, confirm the actual software, manager approval, permitted access, notices and retention requirements. Keep screening and other housing decisions outside this workflow.",
    related: [
      ["Try the maintenance desk", "/demos/maintenance"],
      ["Property workflows", "/industries/property-management"],
      ["Explore automation", "/services/automation"],
    ],
    sources: [dataGuide],
  },
  {
    id: "contractor-follow-up",
    name: "Keep the next call attached to the job",
    summary:
      "Connect a roofing inquiry, field notes and an estimate draft without promising a price or appointment too early.",
    sections: [
      [
        "Give the inquiry one reference",
        "Imagine a shop receives a call about replacing a detached garage roof. A second message arrives with photos. Before creating another lead, staff check for an existing reference and confirm whether the two messages belong together. Keep the preferred reply channel, permission to follow up, requested work and next contact owner on that job.",
      ],
      [
        "Keep observations separate from assumptions",
        "After a visit, attach authorized photos and dated notes to the same record. Distinguish what the customer requested, what the field team documented and what remains to be checked. If quantities or material choices are missing, list them for the estimator. Leave structural, safety and insurance judgments to qualified people.",
      ],
      [
        "Review the numbers in context",
        "For each draft line, show quantity, unit, unit price and price-list version. Have the estimator check exclusions, labor, fees and totals. If a price changes after review, return the revised version for approval. Only an authorized person should commit to a price, start date or change in scope.",
      ],
      [
        "Make follow-up easy to stop",
        "Create a reminder for the assigned person to review. Check for replies, a declined job or a request to stop contact before sending anything. Record the outcome. At the end of the week count inquiries missing a next step and compare the time from a complete request to an approved draft.",
      ],
    ],
    exercise:
      "Try a second photo message, a missing quantity and a customer who declines before the reminder. Ask the team to show which record changed, which draft is current and why follow-up stopped.",
    related: [
      ["Try the contractor desk", "/demos/contractors"],
      ["Roofing and construction", "/industries/contractors"],
      ["Organize job documents", "/services/documents"],
    ],
    sources: [],
  },
  {
    id: "human-review",
    name: "Give a reviewer a real choice",
    summary:
      "Design a review step where staff can check the source, correct a mistake and stop the action before it happens.",
    sections: [
      [
        "Start with a low-risk example",
        "Use a fictional customer asking to move an appointment. Decide who is authorized to see the request, check the calendar and contact the customer. For a first trial, a fabricated schedule and a draft reply are enough. Keep real contact details and private calendar entries out of the exercise.",
      ],
      [
        "Show the proposed change",
        "Put the original request, current appointment and proposed time side by side. Show the exact message, destination and any uncertainty. Give the reviewer three choices. They can edit the draft, reject it or approve this version. Keep sending disabled until the required review is complete.",
      ],
      [
        "Invalidate stale approval",
        "Suppose the slot fills while the reviewer is reading. Check availability again before applying the change. If the slot or recipient has changed, stop and ask for a fresh decision. If the calendar update times out, check the actual calendar before attempting a second write. Give staff a way to finish manually.",
      ],
      [
        "Decide what evidence to keep",
        "A reference, version, reviewer, decision, time and action result can help reconstruct events. Consider whether full message text is needed at all. Set limits for access, retention, backups and deletion. If authority or sensitive data handling is unclear, pause the project for appropriate review.",
      ],
    ],
    exercise:
      "In a test environment, reject the change and inspect the calendar and outbox. Then change the recipient after approval. Neither path should send the original reply or alter the appointment.",
    related: [
      ["Inspect an approval", "/demos/workflow"],
      ["Review privacy questions", "/tools/privacy-check"],
      ["Explore assistants", "/services/ai-assistants"],
    ],
    sources: [
      dataGuide,
      [
        "NIST • Voluntary risk management guidance",
        "https://www.nist.gov/itl/ai-risk-management-framework",
      ],
    ],
  },
  {
    id: "connecting-software",
    name: "What does an API let you do?",
    summary:
      "An API gives software a defined way to ask another system for something. Check the exact action before paying for a connection.",
    sections: [
      [
        "Describe the action without technical terms",
        "“Show open jobs in a morning report” and “update job status from the report” require different powers. An application programming interface, or API, might allow one and restrict the other. Write a sentence for every action with the source, destination, fields, owner and frequency.",
      ],
      [
        "Try the built-in route first",
        "Check saved views, scheduled reports and approved exports. A weekly spreadsheet may only need a dated export and a quick count of rows. If staff need near-current updates, ask whether the vendor can send a notification when something changes. That kind of notification is often called a webhook.",
      ],
      [
        "Ask for proof at the right level",
        "Get the relevant documentation, plan requirements, permission list and usage limits. Confirm whether a separate test account is available. Ask the builder to show a fictional record moving through the intended steps with only the necessary access. A listing in a vendor directory cannot answer those questions for your account.",
      ],
      [
        "Plan for an uncertain result",
        "Imagine a new job was saved but the reply never arrived. Repeating the operation could create another job. Use a stable reference to check what was saved first. If the result cannot be verified, put it in a staff review queue. Agree who handles exceptions, account changes and service interruptions.",
      ],
    ],
    exercise:
      "Ask your vendor whether your plan can read one sample job, which fields are visible, and whether updates need extra permission. Keep passwords, keys and real records out of the inquiry.",
    related: [
      ["Check an integration", "/tools/integration-check"],
      ["Explore connection options", "/services/integrations"],
      ["Compare local and cloud", "/compare/local-vs-cloud"],
    ],
    sources: [
      [
        "MDN • Introduction to web APIs",
        "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Client-side_APIs/Introduction",
      ],
    ],
  },
  {
    id: "measure-a-pilot",
    name: "Measure time recovered after review",
    summary:
      "Count corrections, exceptions and oversight alongside faster drafts. Use the result to decide whether a pilot deserves another month.",
    sections: [
      [
        "Agree on the decision first",
        "Choose the task, who will test it and when you will stop to compare. Decide in advance what would justify continuing. An example might require fewer minutes per completed job with no increase in missed requests, duplicate records or unauthorized actions. Treat a serious failure as a reason to pause even if the average improves.",
      ],
      [
        "Compare similar work",
        "Measure ordinary staff effort from intake to a checked result. Record waiting time separately. Include incomplete, repeated and unusual requests in both periods. Track the mix of easy and difficult jobs, staff experience and any changes in volume. A short quiet week may tell you very little about the busy season.",
      ],
      [
        "Work through a fictional week",
        "Suppose 40 requests at eight minutes each take 320 minutes. With a pilot, those same requests take five minutes each including ordinary review. Four need an extra ten minutes of rework, and a supervisor spends another 20 minutes checking exceptions. That totals 260 minutes. The office recovered one hour that week. Payroll could stay exactly the same.",
      ],
      [
        "Check the price of keeping it",
        "Estimate the value of the recovered hour only once. If review or supervision is already included in the measured time, leave it out of any extra oversight charge. Subtract provider fees, upkeep and other monthly costs. Compare the remainder with setup costs, and repeat the estimate using lower adoption.",
      ],
    ],
    exercise:
      "Report the dates, sample size, minutes per completed request, exceptional cases, costs and what staff did with the time. Keep the old process available until the owner agrees the change is useful.",
    related: [
      ["Calculate time value", "/tools/roi"],
      ["Plan operational reports", "/services/reporting"],
      ["Review ongoing care", "/pricing/support"],
    ],
    sources: [],
  },
] as const satisfies readonly GuideDraft[];

export const guidesApproved = process.env.RI_GUIDES_APPROVED === "yes";
export const guides = drafts.map((guide) => ({
  ...guide,
  reviewedAt: "2026-12-11",
  publicationStatus: guidesApproved ? "approved" : "owner-review",
}));
