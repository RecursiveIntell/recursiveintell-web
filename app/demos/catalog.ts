export const requests = [
  {
    id: "leak",
    label: "Leak under a sink",
    category: "Plumbing",
    intake: "There’s a small drip under the sink in the model apartment.",
    missing: "Which sink? Is the drip still active?",
    draft:
      "Thanks for the report. Which sink is affected, and is the drip still active? Staff will review your update and determine the next step.",
  },
  {
    id: "hvac",
    label: "HVAC noise",
    category: "Heating and cooling",
    intake: "The lounge air conditioner rattles sometimes.",
    missing: "When did the noise start? Is cooling affected?",
    draft:
      "Thanks for letting us know. When did the noise begin? Has the cooling changed? Staff will review your reply.",
  },
  {
    id: "door",
    label: "Closet door",
    category: "Interior fittings",
    intake: "The closet door sticks in our demo unit.",
    missing: "Which closet? When is access convenient?",
    draft:
      "Thanks for flagging this. Which closet is affected, and what times would work for a visit? Staff will confirm access separately.",
  },
  {
    id: "emergency",
    label: "Reported emergency",
    category: "Emergency procedure",
    intake: "This is an emergency. I need help right now.",
    missing: "Do not wait for more details here.",
    draft: null,
  },
  {
    id: "unknown",
    label: "Unclear request",
    category: "Needs a person",
    intake: "Something is wrong. Can someone call?",
    missing: "The issue and urgency are both unknown.",
    draft: null,
  },
];

export const jobs = [
  {
    id: "inquiry",
    label: "Roofing inquiry",
    unit: "building",
    count: 2,
    intake: "Could you prepare a photo record of our two showroom roofs?",
    scope: "Photo report",
    extra: "Annotated photo report",
    rates: [90, 120],
    missing: "Site access",
    options: ["Manager escort", "Authorized staff escort"],
  },
  {
    id: "inspection",
    label: "Inspection notes",
    unit: "section",
    count: 3,
    intake:
      "Three sections photographed. Client wants an organized project file.",
    scope: "Indexed photo set",
    extra: "Indexed set with captions",
    rates: [25, 45],
    missing: "Delivery format",
    options: ["PDF packet", "Labeled folders"],
  },
];

export const questions = [
  {
    id: "handoff",
    label: "Shift handoff",
    question: "Where do I log a shift handoff?",
    outcome: "Source found",
    answer: "Use the shift book. Include the next owner and the open task.",
    sources: [
      [
        "Operations handbook · v3.1 · §4",
        "Enter unfinished tasks and the next owner in the shift book.",
      ],
    ],
  },
  {
    id: "conflict",
    label: "Supplier changes",
    question: "Who approves a supplier change?",
    outcome: "Conflicting sources",
    answer:
      "Pause the change. Ask the policy owner which approval rule applies before updating the supplier.",
    sources: [
      [
        "Buying guide · v2.4 · §8",
        "The purchasing lead alone approves supplier changes.",
      ],
      [
        "Office procedures · v1.3 · §2",
        "Only the office manager may approve a supplier change.",
      ],
    ],
  },
  {
    id: "missing",
    label: "Photo retention",
    question: "How long do we keep delivery photos?",
    outcome: "No supporting source",
    answer:
      "I can’t establish a retention period from these documents. Ask the records owner for an approved schedule.",
    sources: [],
  },
];

export const traces = [
  {
    id: "success",
    label: "Success",
    review: "The coordinator approved the handoff.",
    action: "Add one task to the sample board.",
    receipt: "Task T-14 recorded once.",
  },
  {
    id: "denial",
    label: "Denial",
    review: "The coordinator denied the handoff.",
    action: "Blocked before execution.",
    receipt: "Denied. No task created.",
  },
  {
    id: "timeout",
    label: "Timeout",
    review: "The coordinator approved the handoff.",
    action: "Simulated request timed out before confirmation.",
    receipt:
      "Outcome unknown. Check the board for T-14 before retrying. No automatic retry.",
  },
  {
    id: "duplicate",
    label: "Duplicate",
    review: "Approved, but the log already has a receipt for Q-14.",
    action: "Skip the repeated request.",
    receipt: "Reused T-14. No second task created.",
  },
] as const;

export const disclosure =
  "Interactive simulation / fictional data / predefined responses. No external actions or live AI.";

export const samples = {
  maintenance: requests,
  contractors: jobs,
  workflow: traces,
  knowledge: questions,
};

export type DemoId = keyof typeof samples;

function simulation(
  id: DemoId,
  title: string,
  intro: string,
  limitations: string,
  related: [string, string],
) {
  return {
    id,
    title,
    intro,
    limitations,
    related,
    mode: "simulation",
    publicStatus: "interactive",
    reviewedAt: "2026-12-11",
    scenarioIds: samples[id].map((sample) => sample.id),
  };
}

export const demos = [
  simulation(
    "maintenance",
    "Maintenance Desk",
    "Review a repair request, adjust the reply and create a sample work order. Switch to an emergency to see why the routine queue stops.",
    "A real pilot needs staff-defined escalation, authorized property software, a test account and a plan for resident notices and record retention.",
    ["/industries/property-management", "Property management"],
  ),
  simulation(
    "contractors",
    "Contractor Desk",
    "Turn an inquiry or inspection note into a draft estimate. Fill the missing detail, select a rate and decide whether to follow up.",
    "Real estimates need approved pricing, confirmed site details and a person responsible for every quote and customer message.",
    ["/industries/contractors", "Roofing and construction"],
  ),
  simulation(
    "knowledge",
    "Knowledge Assistant",
    "Ask a sample question. Check the exact handbook passage behind the answer, then see what happens when policies disagree or evidence runs out.",
    "These answers are scripted. A private pilot needs authorized sources, role-based access, document version checks and evaluation questions.",
    ["/services/knowledge", "Business knowledge"],
  ),
  simulation(
    "workflow",
    "Workflow Inspector",
    "Trace one task from a shared inbox to a team board. Compare an approval with a refusal, a lost confirmation and a repeated request.",
    "A live connection needs vendor permissions, a durable record of each attempt and a way to reconcile missing confirmations.",
    ["/services/automation", "Workflow automation"],
  ),
];
