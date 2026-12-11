/** Browser-local calculations. Keep vendor documentation and price records in
 * server-owned data. Only plain, displayable fields are passed into the tools. */
export type Answers = Record<string, string>;
export type Vendor = {
  id: string;
  name: string;
  status: string;
  mechanisms: string;
  verifiedScope: string;
  requirements: string;
  sourceUrl: string;
  boundaries: string;
};
export type Options = {
  vendors?: readonly Vendor[];
  prices?: Record<string, string>;
  budget?: { min: number; max: number };
  preview?: boolean;
};
type Output = {
  title: string;
  notes: string[];
  links: [string, string][];
  metrics?: [string, string][];
};

export const toolList = [
  {
    id: "solution-finder",
    title: "Solution finder",
    intro:
      "Start with a bottleneck. Match it to a small change you can try, a service to explore and a working example.",
  },
  {
    id: "readiness",
    title: "Readiness assessment",
    intro:
      "Check whether one repeated task is ready for a pilot. Permissions and staff oversight matter more than a high score.",
  },
  {
    id: "roi",
    title: "Time and ROI calculator",
    intro:
      "See how much time you could recover, what it might be worth and how long it could take to cover setup and ongoing costs.",
  },
  {
    id: "project-estimator",
    title: "Project estimator",
    intro:
      "Choose the parts of one project. See which package fits, what drives cost and when a written assessment comes first.",
  },
  {
    id: "integration-check",
    title: "Integration check",
    intro:
      "Look up a software connection and see what to verify before sharing access. This checks a reference list without contacting a vendor.",
  },
  {
    id: "privacy-check",
    title: "Privacy check",
    intro:
      "Plan who can see a record, where it can travel and who can act on it. Use categories only. Keep names and real records out.",
  },
] as const;

export type Tool = (typeof toolList)[number]["id"];
type Choice = [string, string];
type Field = {
  id: string;
  label: string;
  choices?: Choice[];
  max?: number;
  initial?: string;
};

const roiFields = [
  { id: "staff", label: "People doing the task", max: 100000, initial: "3" },
  {
    id: "hours",
    label: "Task hours per person each week",
    max: 168,
    initial: "5",
  },
  {
    id: "rate",
    label: "Hourly cost including benefits (USD)",
    max: 100000,
    initial: "22",
  },
  {
    id: "share",
    label: "Share that can be automated (%)",
    max: 100,
    initial: "50",
  },
  {
    id: "adoption",
    label: "Expected use of automation (%)",
    max: 100,
    initial: "80",
  },
  {
    id: "setup",
    label: "One-time setup (USD)",
    max: 100000000,
    initial: "1000",
  },
  {
    id: "service",
    label: "Monthly service (USD)",
    max: 100000000,
    initial: "250",
  },
  {
    id: "usage",
    label: "Monthly usage and hosting (USD)",
    max: 100000000,
    initial: "40",
  },
  {
    id: "oversight",
    label: "Total staff review hours each week",
    max: 16800000,
    initial: "1",
  },
];

export function validAmount(id: string, raw: string, max: number) {
  if (
    typeof raw !== "string" ||
    raw.length > 16 ||
    !/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(raw)
  )
    return false;
  const n = Number(raw);
  return (
    Number.isFinite(n) && n <= max && (id !== "staff" || Number.isInteger(n))
  );
}

export function calculateRoi(input: Answers) {
  const values: Record<string, number> = {};
  for (const { id, max } of roiFields) {
    if (!validAmount(id, input[id], max)) return null;
    values[id] = Number(input[id]);
  }
  const {
    staff,
    hours,
    rate,
    share,
    adoption,
    setup,
    service,
    usage,
    oversight,
  } = values;
  const weeks = 52 / 12;
  const recovered = staff * hours * weeks * (share / 100) * (adoption / 100);
  const gross = recovered * rate;
  const recurring = service + usage + oversight * weeks * rate;
  const net = gross - recurring;
  const year = 12 * net - setup;
  const payback = net > 0 ? setup / net : null;
  return { recovered, gross, recurring, net, year, payback };
}

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});
function roi(a: Answers): Output | null {
  const totals = calculateRoi(a);
  if (!totals) return null;
  const { recovered, gross, recurring, net, year, payback } = totals;
  const months =
    payback === null
      ? "No projected payback"
      : payback === 0
        ? "Immediate"
        : payback < 0.1
          ? "Under 0.1 months"
          : payback.toFixed(1) + " months";
  return {
    title: "Monthly impact",
    metrics: [
      [
        "Gross time recovered",
        recovered.toLocaleString("en-US", { maximumFractionDigits: 2 }) + " h",
      ],
      ["Gross time value", currency.format(gross)],
      ["Recurring cost with review", currency.format(recurring)],
      ["Monthly net value", currency.format(net)],
      ["First-year net after setup", currency.format(year)],
      ["Setup payback", months],
    ],
    notes: [
      "This values staff time. Payroll may stay the same. Decide how the team would use any time it gets back.",
      net > 0
        ? "Try cutting adoption in half. Would the project still justify setup and support?"
        : "Ongoing costs meet or exceed the time value. Try a simpler change in your current software first.",
    ],
    links: [
      ["Plan a pilot", "/how-we-work"],
      ["Explore scope", "/tools/project-estimator"],
    ],
  };
}

const checks = [
  [
    "volume",
    "How often does the task recur?",
    "Occasionally",
    "Each week",
    "Most days",
    "Count cases for a typical week.",
  ],
  [
    "digital",
    "Where are the inputs?",
    "Paper or memory",
    "Some digital records",
    "Digital and available",
    "Make a simple digital sample.",
  ],
  [
    "steps",
    "How consistent are the steps?",
    "Different each time",
    "Some patterns",
    "Clear process",
    "Map one normal case and one exception.",
  ],
  [
    "owner",
    "Who owns the decision?",
    "No named owner",
    "Possible owner",
    "Named owner",
    "Name the person accountable for decisions.",
  ],
  [
    "review",
    "Can staff review and stop the work?",
    "No reviewer",
    "Partial coverage",
    "Reviewer and backup",
    "Assign a reviewer with authority to stop actions.",
  ],
  [
    "access",
    "Is access authorized for this use?",
    "No or unsure",
    "Test data only",
    "Authorized",
    "Check access for each source. Stay within the approved test scope.",
  ],
  [
    "sensitive",
    "Have you identified sensitive fields and confirmed protection?",
    "Unknown",
    "Controls pending",
    "None or protected",
    "Classify the fields and agree how to remove or protect them.",
  ],
  [
    "risk",
    "What decisions would the system make? Treat high stakes without staff review as unsafe.",
    "Unsafe or unclear",
    "High stakes, reviewed",
    "Low-risk drafts only",
    "Keep consequential decisions outside automation. Limit the exercise to low-risk drafts.",
  ],
  [
    "connection",
    "Can the software share the needed fields?",
    "Unknown",
    "Manual export",
    "Tested transfer",
    "Verify permissions and test a sample export.",
  ],
  [
    "budget",
    "Have you weighed time value against cost?",
    "No",
    "Roughly",
    "Both reviewed",
    "Include setup, provider fees and staff review in a trial budget.",
  ],
  [
    "baseline",
    "Can you compare the pilot to today?",
    "No baseline",
    "A few examples",
    "Measured baseline",
    "Record current time, errors and rework.",
  ],
  [
    "recovery",
    "Can staff recover from a failure?",
    "No fallback",
    "Manual plan",
    "Tested fallback",
    "Rehearse returning to the manual process.",
  ],
  [
    "change",
    "Who will adopt the change?",
    "No team input",
    "Some interest",
    "Team prepared",
    "Try a rehearsal with the people doing the work.",
  ],
] as const;

function readiness(a: Answers): Output {
  const score = checks.reduce((sum, [id]) => sum + Number(a[id]), 0);
  const percentage = (100 * score) / (2 * checks.length);
  const blockers = new Set(
    ["access", "risk", "sensitive", "owner", "review"].filter(
      (id) =>
        a[id] === "0" ||
        (a.risk === "1" && ["owner", "review"].includes(id) && a[id] !== "2"),
    ),
  );
  const title = blockers.size
    ? "Pause before a pilot"
    : percentage < 40
      ? "Organize the basics"
      : percentage < 80 || a.risk === "1" || a.sensitive === "1"
        ? "Assess the workflow first"
        : "Candidate for a focused pilot";
  return {
    title,
    metrics: [
      [
        "Readiness",
        `${score} / ${2 * checks.length} (${Math.round(percentage)}%)`,
      ],
    ],
    notes: [
      "Each answer scores 0, 1 or 2 in order. Below 40% start with the basics, from 40% assess scope and from 80% consider a pilot. Blockers take priority. Sensitive fields awaiting controls and higher stakes need review.",
      ...checks
        .filter(([id]) => blockers.has(id))
        .map((row) => "Blocker — " + row[5]),
      ...checks
        .filter(([id]) => a[id] !== "2" && !blockers.has(id))
        .map((row) => row[5]),
      "This is a planning exercise. Verify the result with your team before using any real data.",
    ],
    links: [
      ["Review data handling", "/tools/privacy-check"],
      ["Map the work", "/services/ai-consulting"],
    ],
  };
}

const industries: Choice[] = [
  ["property-management", "Property management"],
  ["contractors", "Roofing & building"],
  ["home-services", "Home services"],
  ["professional-services", "Professional offices"],
  ["restaurants", "Food & hospitality"],
  ["retail", "Retail"],
  ["manufacturing", "Manufacturing"],
  ["technology", "Technology"],
  ["other", "Other"],
];
const problems: Record<string, [string, string, string, string]> = {
  repeated: [
    "Repeated data entry",
    "automation",
    "Compare two copies of the same record. Test moving one field and holding duplicates for review.",
    "workflow",
  ],
  inquiries: [
    "Missed inquiries",
    "ai-assistants",
    "Try a draft reply that flags one missing detail and waits for a person to confirm.",
    "workflow",
  ],
  knowledge: [
    "Hard-to-find answers",
    "knowledge",
    "Pick five common questions. Require an approved source for each answer and an explicit handoff when one is missing.",
    "knowledge",
  ],
  gaps: [
    "Software gaps",
    "custom-software",
    "Sketch one screen that shows unresolved tasks. Try a saved view before paying for a new app.",
    "workflow",
  ],
  reporting: [
    "Slow reporting",
    "reporting",
    "Recreate a weekly exception list from a sample export. Check totals and flag missing records.",
    "workflow",
  ],
  training: [
    "Team training",
    "training",
    "Rehearse a common task with fictional data. Have a colleague explain when to reject a draft.",
    "knowledge",
  ],
};
function finderFields(budget?: Options["budget"]): Field[] {
  const usd = (n: number) => "$" + n.toLocaleString("en-US");
  return [
    { id: "industry", label: "Industry", choices: industries },
    {
      id: "pain",
      label: "Main problem",
      choices: Object.entries(problems).map(([id, [name]]) => [id, name]),
    },
    {
      id: "software",
      label: "Current tools",
      choices: [
        ["none", "Paper or no system"],
        ["office", "Email or spreadsheets"],
        ["app", "Business software"],
        ["custom", "Custom software"],
      ],
    },
    {
      id: "budget",
      label: "Available budget",
      choices: [
        ["small", budget ? "Under " + usd(budget.min) : "Assessment only"],
        [
          "modest",
          budget
            ? usd(budget.min) + " to under " + usd(budget.max)
            : "One simple workflow",
        ],
        [
          "larger",
          budget ? usd(budget.max) + " or more" : "Larger build possible",
        ],
        ["unknown", "Uncertain"],
      ],
    },
    {
      id: "data",
      label: "Information involved",
      choices: [
        ["routine", "Routine or fictional"],
        ["sensitive", "Sensitive or regulated"],
        ["unknown", "Unsure"],
      ],
    },
    {
      id: "approval",
      label: "Who checks the result?",
      choices: [
        ["staff", "Staff reviewer"],
        ["draft", "Draft or exercise only"],
        ["none", "No reviewer or unsure"],
      ],
    },
  ];
}

function finder(a: Answers): Output {
  const [name, service, sample, example] = problems[a.pain];
  const pause = a.data !== "routine" || a.approval === "none";
  const assess =
    pause ||
    a.budget === "unknown" ||
    a.budget === "small" ||
    a.software === "none" ||
    (a.pain === "gaps" && a.budget === "modest");
  const demo =
    a.pain !== "inquiries"
      ? example
      : a.industry === "property-management"
        ? "maintenance"
        : a.industry === "contractors"
          ? "contractors"
          : example;
  const current: Answers = {
    none: "Write down the steps on a single sheet. A shared checklist may be enough.",
    office:
      "Test a template, rule or spreadsheet filter before adding software.",
    app: "Check the built-in settings with your administrator before paying for an integration.",
    custom:
      "Ask the maintainer to check for an existing feature or supported export first.",
  };
  const budget: Answers = {
    small:
      "Keep the spend to a fit review or a single assessment. Ask for a price before committing.",
    modest:
      "Ask about one narrow workflow. Defer custom screens and extra connections.",
    larger:
      "Price a pilot before funding a larger build. Confirm the cost of each additional connection.",
    unknown:
      "Measure today’s effort and choose a spending limit before requesting a build.",
  };
  return {
    title: pause
      ? "Start with a review of permissions and risk"
      : assess
        ? "Map one task first"
        : name + " — try a small pilot",
    notes: [
      ...(pause
        ? [
            "Use fictional examples only. Confirm the data classification, a named reviewer and decision limits before any trial.",
          ]
        : []),
      current[a.software],
      budget[a.budget],
      "Sample exercise for " + name.toLowerCase() + " — " + sample,
      a.approval === "draft"
        ? "Keep the exercise separate from any account that can change records."
        : "Name the person who can approve an action and check their permissions.",
    ],
    links: [
      ["Explore this service", "/services/" + service],
      [
        "Industry examples",
        a.industry === "other" ? "/industries" : "/industries/" + a.industry,
      ],
      ["Try a simulation", "/demos/" + demo],
      pause
        ? ["Review privacy", "/tools/privacy-check"]
        : assess
          ? ["Explore an assessment", "/services/ai-consulting"]
          : ["Estimate the pilot", "/tools/project-estimator"],
    ],
  };
}

const estimateFields: Field[] = [
  {
    id: "flows",
    label: "Workflows",
    choices: [
      ["one", "One"],
      ["few", "Two or three"],
      ["many", "Four or more"],
    ],
  },
  {
    id: "logic",
    label: "Steps",
    choices: [
      ["simple", "Fixed rules"],
      ["draft", "AI drafts with review"],
      ["complex", "Branches or teams"],
    ],
  },
  {
    id: "connections",
    label: "Software connections",
    choices: [
      ["none", "None"],
      ["one", "One verified link"],
      ["many", "Two or more"],
      ["unknown", "Access unknown"],
    ],
  },
  {
    id: "sources",
    label: "Data",
    choices: [
      ["simple", "One clean sample"],
      ["docs", "Approved documents"],
      ["complex", "Mixed sources"],
      ["risk", "Sensitive or regulated"],
    ],
  },
  {
    id: "ui",
    label: "Interface",
    choices: [
      ["existing", "Existing screen"],
      ["new", "New internal screen"],
      ["portal", "Multi-role portal"],
    ],
  },
  {
    id: "host",
    label: "Deployment",
    choices: [
      ["current", "Approved host"],
      ["private", "Private installation"],
      ["unknown", "Unsure"],
    ],
  },
  {
    id: "support",
    label: "Ongoing support",
    choices: [
      ["none", "Run it ourselves"],
      ["review", "Discuss monthly care"],
      ["custom", "Special coverage"],
    ],
  },
];

export const estimatePriceIds = [
  "automation",
  "pilot",
  "knowledge",
  "integration",
  "app",
  "private",
  "care",
] as const;
const packages = {
  automation: ["Basic automation", "one sequence of fixed rules", "automation"],
  pilot: [
    "Custom Agent Pilot",
    "one assisted draft with staff review",
    "ai-assistants",
  ],
  knowledge: [
    "Business Knowledge Build",
    "one approved collection and answer checks",
    "knowledge",
  ],
  integration: [
    "Integration",
    "one verified connection and a failure test",
    "integrations",
  ],
  app: [
    "Custom business app",
    "one internal screen for a defined task",
    "custom-software",
  ],
  private: [
    "Private AI deployment",
    "one agreed host and model boundary",
    "private-ai",
  ],
} as const;
function estimate(a: Answers, prices: Answers = {}): Output {
  // A package describes one primary cost driver. Combining drivers requires a
  // written scope instead of stacking overlapping implementation charges.
  const drivers: (keyof typeof packages)[] = [];
  if (a.connections === "one") drivers.push("integration");
  if (a.ui === "new") drivers.push("app");
  if (a.sources === "docs") drivers.push("knowledge");
  if (a.host === "private") drivers.push("private");
  if (a.logic === "draft" && a.sources !== "docs") drivers.push("pilot");
  const reasons = [
    a.flows !== "one" && "multiple workflows",
    a.logic === "complex" && "branching steps",
    a.connections === "many" && "multiple connections",
    a.connections === "unknown" && "unverified access",
    a.sources === "risk" && "sensitive data",
    a.sources === "complex" && "data cleanup",
    a.ui === "portal" && "role-specific access",
    a.host === "unknown" && "unconfirmed hosting",
    drivers.length > 1 && "overlapping packages",
  ].filter(Boolean);
  const custom = reasons.length > 0;
  const id = drivers[0] ?? "automation";
  const [name, scope, service] = packages[id];
  const support =
    a.support === "none"
      ? "Allow time for handoff and maintenance by your staff."
      : a.support === "custom" || custom
        ? "Discuss support separately. Confirm coverage, versions, contact hours and response targets."
        : "Optional monthly care, priced separately — " +
          (prices.care || "By quote") +
          ". Confirm coverage before relying on it.";
  return {
    title: custom ? "Assessment and custom quote required" : name,
    metrics: [
      ["Indicative setup", custom ? "Custom quote" : prices[id] || "By quote"],
    ],
    notes: [
      custom
        ? "Your scope needs review because of " +
          reasons.join(", ") +
          ". Confirm access and separate high-risk decisions before pricing."
        : "Assumes " +
          scope +
          " for a single workflow. Confirm the input, reviewer and acceptance test in writing.",
      "One package at a time. This planning estimate excludes hardware, hosting, subscriptions, taxes, travel and model usage. Only a written scope can confirm price.",
      support,
    ],
    links: [
      ["Explore scope", "/services/" + (custom ? "ai-consulting" : service)],
      ["How pricing works", "/pricing/how-pricing-works"],
      ["Support options", "/pricing/support"],
    ],
  };
}

function connection(a: Answers, vendors: readonly Vendor[]): Output {
  const vendor = vendors.find((item) => item.id === a.vendor);
  const guidance =
    a.action === "read"
      ? "Start with a redacted sample export. Confirm the fields and read-only permissions in a sandbox."
      : "Test a fictional record in a sandbox. Require staff approval before writes. Verify duplicate prevention, failure logs and rollback.";
  return {
    title: vendor ? vendor.name + " — " + vendor.status : "Unknown connection",
    notes: [
      "Check built-in features first. Confirm subscription, account permissions and limits with the vendor.",
      ...(vendor
        ? [
            vendor.mechanisms,
            vendor.verifiedScope,
            vendor.requirements,
            vendor.boundaries,
          ]
        : [
            "Ask for official documentation and a test account. No supported connection has been established here.",
          ]),
      guidance,
      "Never share credentials in an inquiry. Documentation alone cannot confirm access to your account.",
    ],
    links: [
      ...(vendor && /^https:\/\//.test(vendor.sourceUrl)
        ? [["Vendor documentation", vendor.sourceUrl] as [string, string]]
        : []),
      ["Browse software", "/integrations"],
      ["Discuss an integration", "/services/integrations"],
    ],
  };
}

const privacyFields: Field[] = [
  {
    id: "kind",
    label: "Data type",
    choices: [
      ["sample", "Public or fictional"],
      ["internal", "Routine internal"],
      ["sensitive", "Sensitive or regulated"],
      ["unknown", "Unclassified"],
    ],
  },
  {
    id: "permission",
    label: "Authorized use",
    choices: [
      ["yes", "Documented"],
      ["no", "No or unsure"],
    ],
  },
  {
    id: "location",
    label: "Storage location",
    choices: [
      ["local", "Company device"],
      ["cloud", "Hosted service"],
      ["unknown", "Mixed or unsure"],
    ],
  },
  {
    id: "model",
    label: "Processing preference",
    choices: [
      ["none", "No model"],
      ["local", "Local model"],
      ["external", "External provider"],
      ["unknown", "Unsure"],
    ],
  },
  {
    id: "review",
    label: "Decision controls",
    choices: [
      ["draft", "Draft only"],
      ["approval", "Staff approval"],
      ["risk", "Automatic or unsure"],
    ],
  },
  {
    id: "retention",
    label: "Retention and deletion",
    choices: [
      ["yes", "Defined and tested"],
      ["no", "Undefined or unsure"],
    ],
  },
];
function privacy(a: Answers): Output {
  const warnings = [
    a.permission !== "yes" &&
      "Obtain written authority for each use before processing records.",
    ["unknown", "sensitive"].includes(a.kind) &&
      "Classify fields and get specialist review for sensitive information.",
    a.location === "unknown" &&
      "Locate every copy, including temporary exports.",
    a.model === "unknown" &&
      "Identify the processor and its handling of prompts.",
    a.model === "external" &&
      a.location === "local" &&
      "An external model can receive data even when files stay on the device. Confirm permitted transfers.",
    a.review === "risk" &&
      "Remove automatic decisions and name an accountable reviewer.",
    a.retention !== "yes" &&
      "Set a deletion date and test it across copies and logs.",
  ].filter((note): note is string => Boolean(note));
  return {
    title: warnings.length
      ? "Pause before using real records"
      : "Review the plan with your data owner",
    notes: [
      ...warnings,
      warnings.length
        ? "Use fictional records for any rehearsal."
        : "Start with one minimized sample and keep staff in control of any external action.",
      a.model === "external" || a.location === "cloud"
        ? "Review provider terms for retention, training, access and deletion."
        : "Check device access, sync settings and backups. Verify where any model sends requests.",
      "Use company-owned credentials with minimum permissions. Separate customers, redact logs, test backup recovery and assign an escalation contact.",
      "This is a checklist only. It cannot certify security or compliance.",
    ],
    links: [
      ["Data and ownership", "/data-and-ownership"],
      ["Local and cloud options", "/compare/local-vs-cloud"],
    ],
  };
}

export function fieldsFor(
  tool: Tool,
  { vendors = [], budget }: Options = {},
): Field[] {
  switch (tool) {
    case "roi":
      return roiFields;
    case "readiness":
      return checks.map(([id, label, ...options]) => ({
        id,
        label,
        choices: options.slice(0, 3).map((name, i) => [String(i), name]),
      }));
    case "solution-finder":
      return finderFields(budget);
    case "project-estimator":
      return estimateFields;
    case "integration-check":
      return [
        {
          id: "vendor",
          label: "Software or category",
          choices: [
            ...vendors.map(({ id, name }): Choice => [id, name]),
            ["other", "Other or unknown"],
          ],
        },
        {
          id: "action",
          label: "Desired access",
          choices: [
            ["read", "Read or export"],
            ["write", "Create or edit"],
          ],
        },
      ];
    case "privacy-check":
      return privacyFields;
  }
}

export function evaluate(
  tool: Tool,
  answers: Answers,
  options: Options = {},
): Output | null {
  if (tool === "roi") return roi(answers);
  if (
    !fieldsFor(tool, options).every(({ id, choices }) =>
      choices?.some(([value]) => value === answers[id]),
    )
  )
    return null;
  switch (tool) {
    case "readiness":
      return readiness(answers);
    case "solution-finder":
      return finder(answers);
    case "project-estimator": {
      const result = estimate(answers, options.prices);
      if (options.preview)
        result.notes.unshift(
          "Owner preview only. Proposed prices are pending approval.",
        );
      return result;
    }
    case "integration-check":
      return connection(answers, options.vendors ?? []);
    case "privacy-check":
      return privacy(answers);
  }
}
