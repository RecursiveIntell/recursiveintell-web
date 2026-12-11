// Server imports only. Public builds do not need a price book.
// The private review path cannot be enabled by a URL or a client preference.
export const preview = process.env.RI_PRICE_MODE === "owner-review";
export const rated = process.env.RI_PRICE_MODE === "published";
type Rate = {
  min: number;
  max?: number;
  hours?: number;
  workflows?: number;
  minutes?: string;
};
const exclusions =
  "Third-party subscriptions, hosting, usage, hardware, tax and travel require separate confirmation.";
const offers = [
  [
    "discovery",
    "Discovery",
    "fit",
    "An introductory conversation about the task and whether to pursue it.",
  ],
  [
    "coaching",
    "Individual coaching",
    "hour",
    "Practice a repeatable task with example material.",
  ],
  [
    "training",
    "Small-team training",
    "from",
    "One agreed exercise and a reference guide for the team.",
  ],
  [
    "map",
    "Business AI Blueprint",
    "from",
    "Map one workflow and decide what to change. Includes the AI Workflow Map.",
  ],
  [
    "assessment",
    "Comprehensive assessment",
    "from",
    "Compare several workflows, risks and dependencies in a prioritized roadmap.",
  ],
  [
    "automation",
    "Basic automation",
    "range",
    "One predictable task, such as moving checked form fields into a spreadsheet.",
  ],
  [
    "pilot",
    "Workflow Quickstart",
    "range",
    "A Custom Agent Pilot for one task, with review, test cases and an operator handoff.",
  ],
  [
    "knowledge",
    "Business Knowledge Build",
    "open",
    "A defined document collection, source-linked answers and an update procedure.",
  ],
  [
    "integration",
    "Software integration",
    "open",
    "Connect agreed fields and test access, duplicates and interrupted transfers.",
  ],
  [
    "app",
    "Focused business app",
    "open",
    "A narrow interface, such as a single inspection checklist.",
  ],
  [
    "system",
    "Custom Business System",
    "from",
    "A packaged application that connects intake, review and handoff across roles.",
  ],
  [
    "website",
    "Business website",
    "from",
    "An informational site with an agreed page list and contact links.",
  ],
  [
    "intelligent",
    "Interactive website",
    "from",
    "A scoped booking request, intake flow or approved FAQ assistant.",
  ],
  [
    "private",
    "Private AI deployment",
    "from",
    "A defined host, model, data boundary and recovery test.",
  ],
  [
    "technical",
    "Technical consulting",
    "hourRange",
    "Architecture, reliability or implementation work against an agreed question.",
  ],
  [
    "platform",
    "Multi-workflow platform",
    "custom",
    "Set milestones for dependent workflows, access controls and rollout.",
  ],
  [
    "care",
    "Care",
    "monthly",
    "Basic monitoring. Request a review within the allowance.",
  ],
  [
    "business",
    "Business",
    "monthly",
    "Monitoring and a monthly review of exceptions.",
  ],
  [
    "operations",
    "Operations",
    "monthly",
    "Monitoring and a monthly review across the agreed workflows.",
  ],
  [
    "dedicated",
    "Dedicated",
    "monthlyFrom",
    "Define the number of workflows, hours, monitoring and review schedule together.",
  ],
] as const;
const book: Record<string, Rate> =
  preview || rated ? JSON.parse(process.env.RI_RATE_BOOK || "{}") : {};
function positive(value: unknown) {
  return typeof value === "number" && Number.isSafeInteger(value) && value > 0;
}
export const prices = offers.map(([id, name, type, scope]) => {
  const rate = book[id];
  if ((preview || rated) && type !== "custom") {
    if (
      !rate ||
      (type === "fit"
        ? rate.min !== 0 || !/^\d+(–\d+)?$/.test(rate.minutes ?? "")
        : !positive(rate.min)) ||
      (["range", "open", "hourRange"].includes(type) &&
        (!positive(rate.max) || Number(rate.max) < rate.min)) ||
      (type === "monthly" &&
        (!positive(rate.hours) || !positive(rate.workflows)))
    )
      throw Error("Missing or invalid rate for " + id);
  }
  return {
    id,
    name,
    type,
    scope,
    exclusions,
    currency: "USD",
    min: rate?.min ?? null,
    max: rate?.max ?? null,
    hours: rate?.hours ?? null,
    workflows: rate?.workflows ?? null,
    minutes: rate?.minutes ?? null,
    approvalStatus: rated ? "approved" : "pending",
    reviewedAt: "2026-12-11",
  };
});
const usd = (value: number) => "$" + value.toLocaleString("en-US");
export function getPrice(id: string) {
  const item = prices.find((row) => row.id === id);
  if (!item) throw Error("Unknown price " + id);
  const { type, min, max, minutes } = item;
  if (type === "custom") return "Custom quote";
  if (min === null) return type === "fit" ? "Ask about fit" : "By quote";
  if (type === "fit") return "Free · " + minutes + " minutes";
  const label =
    (["from", "monthlyFrom"].includes(type) ? "From " : "") +
    usd(min) +
    (max !== null ? "–" + usd(max) : "");
  const unit = type.startsWith("hour")
    ? "/hour"
    : type.startsWith("monthly")
      ? "/month"
      : type === "open"
        ? "+"
        : "";
  return label + unit;
}
