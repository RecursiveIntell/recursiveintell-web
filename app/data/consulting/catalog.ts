// Only material suitable for the public site. Examples describe possible scopes.
const reviewedAt = "2026-12-11";
type Demo = "maintenance" | "workflow" | "knowledge" | "contractors";
type Integration = "aptly" | "calendar" | "sheets" | "jobber";

type Scope = {
  id: string;
  name: string;
  title: string;
  summary: string;
  examples: [string, string, string];
  deliverable: string;
  prerequisites: string;
  acceptanceCriteria: string;
  approvalRequirements: string;
  exclusions: string;
  alternative: string;
  faq: [string, string];
  pricingId: string;
  offerNumber: string;
  evidenceIds: string[];
  demonstrationIds: Demo[];
  integrationIds: Integration[];
};

const scopes: Scope[] = [
  {
    id: "ai-consulting",
    name: "AI consulting",
    title: "Which task is worth automating first?",
    summary:
      "For owners deciding where to invest, I trace one repeat task from the first request to the last handoff and compare the simplest workable options.",
    examples: [
      "Count how often staff retype an email inquiry into a customer record.",
      "Compare a saved reply, a form rule and an AI draft on the same difficult cases.",
      "Rank opportunities by time spent, cost of mistakes and review effort.",
    ],
    prerequisites:
      "A person who does the work, a blank form or fictional example, and an estimate of weekly volume and exceptions.",
    deliverable:
      "A one-workflow map with owners, bottlenecks, software options, assumptions and a recommendation to stop, configure or pilot.",
    acceptanceCriteria:
      "Have the operator walk through an ordinary case and a troublesome one. Every decision needs an owner and a fallback. Agree on a measure before funding a build.",
    approvalRequirements:
      "You decide what to change and whether to fund the next step.",
    exclusions:
      "The review excludes software installation and any savings guarantee.",
    alternative:
      "If the bottleneck is a missing owner, assign one and measure again before buying software.",
    faq: [
      "Can I compare several departments?",
      "Yes. Ask about a wider assessment with a ranked roadmap. Keep a separate baseline for each process so a busy inbox doesn’t hide a costly exception elsewhere.",
    ],
    pricingId: "map",
    offerNumber: "01",
    evidenceIds: ["03"],
    demonstrationIds: ["workflow"],
    integrationIds: ["sheets"],
  },
  {
    id: "training",
    name: "AI coaching and team training",
    title: "Help staff check the draft before they use it.",
    summary:
      "For a team trying AI at work, I build a hands-on lesson around one familiar task and show everyone how to spot a plausible mistake.",
    examples: [
      "Practice turning shift notes into a handoff with an explicit list of unknowns.",
      "Check a suggested customer reply against a dated return policy.",
      "Rehearse what to leave out of a prompt using invented records.",
    ],
    prerequisites:
      "An audience, a training goal, your approved tool list and a fictional version of the task. Leave real records and passwords out.",
    deliverable:
      "An individual session or small-team workshop with a practice set, worked answers, a check-before-use guide and prompts staff can adapt.",
    acceptanceCriteria:
      "A participant repeats the exercise without the trainer, finds a planted error and explains who handles unclear cases.",
    approvalRequirements:
      "A manager sets permitted uses. Staff remain responsible for anything they share.",
    exclusions:
      "Training confers no certification and does not include a software rollout.",
    alternative:
      "If everyone just needs the same three sentences, a shared template and a short walkthrough may cover it.",
    faq: [
      "Do beginners need an AI subscription?",
      "A workshop can start with prepared outputs on paper. For live practice, agree on approved accounts and any license cost first.",
    ],
    pricingId: "training",
    offerNumber: "01",
    evidenceIds: ["03"],
    demonstrationIds: ["knowledge"],
    integrationIds: ["sheets"],
  },
  {
    id: "automation",
    name: "Workflow automation",
    title: "Move repeat work out of the inbox.",
    summary:
      "For teams sorting the same requests every day, I can turn a predictable handoff into a rule with a visible queue for exceptions.",
    examples: [
      "Tag form submissions, flag duplicate leads and prepare a callback list for dispatch.",
      "Draft a reminder when an estimate has no recorded follow-up.",
      "Prepare a weekly spreadsheet of incomplete jobs for the office.",
    ],
    prerequisites:
      "A trigger, a stable record identifier, the destination for each field and a person responsible for failed runs.",
    deliverable:
      "One scoped workflow with rules, an exception list, test inputs and instructions to pause, reconcile and restart it.",
    acceptanceCriteria:
      "Replay the same request twice, withhold a required field and interrupt delivery. Check for one intended record, clear exceptions and safe recovery before enabling retries.",
    approvalRequirements:
      "A person confirms external messages, schedule commitments, access changes and anything involving money.",
    exclusions:
      "No unsupervised decisions about customers or expansion to other departments.",
    alternative:
      "Try the rules in your inbox or scheduling app first. A filter and a shared view can be enough.",
    faq: [
      "Does this need AI?",
      "Often a fixed rule is easier to test. Add a model only if interpreting varied language earns back the extra cost and review time.",
    ],
    pricingId: "automation",
    offerNumber: "01",
    evidenceIds: ["07"],
    demonstrationIds: ["workflow"],
    integrationIds: ["calendar", "sheets"],
  },
  {
    id: "ai-assistants",
    name: "Custom AI assistants",
    title: "Put a draft in front of the right person.",
    summary:
      "For operations teams juggling requests, I scope an assistant that prepares one decision, shows its sources and waits for the reviewer.",
    examples: [
      "Turn a resident’s routine maintenance request into a draft work order with missing details marked.",
      "Group research notes by question and link the supporting passages.",
      "Suggest a department for each inquiry and hold ambiguous cases for staff.",
    ],
    prerequisites:
      "An approved task, allowed sources and tools, sample exceptions, reviewer roles and clear reasons to stop.",
    deliverable:
      "A pilot for one workflow with review, correction and refusal controls, a record of attempted actions and an operator walkthrough.",
    acceptanceCriteria:
      "Deny a proposal and check that nothing happens. Approve one, then simulate a timeout and verify that the operator can tell what remains uncertain.",
    approvalRequirements:
      "The reviewer owns priority, commitments and any action outside the draft.",
    exclusions:
      "No broad account access, emergency triage or autonomous consequential decisions.",
    alternative:
      "If the next action follows directly from a checkbox, use a form rule instead.",
    faq: [
      "What changes when staff edit a proposal?",
      "Treat the edit as a new draft. Attach approval to the exact version and show what changed before any action.",
    ],
    pricingId: "pilot",
    offerNumber: "02",
    evidenceIds: ["03"],
    demonstrationIds: ["maintenance", "workflow"],
    integrationIds: ["aptly"],
  },
  {
    id: "knowledge",
    name: "Business knowledge search",
    title: "Give every answer a place to check.",
    summary:
      "For teams searching manuals, policies and onboarding notes, I can build a lookup that points back to the exact source and flags gaps.",
    examples: [
      "Show the current exchange policy beside the answer a clerk plans to use.",
      "Find the onboarding checklist for a particular role and location.",
      "Identify two manuals with conflicting instructions for the document owner.",
    ],
    prerequisites:
      "A small approved document set, access groups, version history, real question patterns and someone responsible for updates.",
    deliverable:
      "A search and answer interface, indexed source set, update procedure, permission tests and a reusable set of questions with expected evidence.",
    acceptanceCriteria:
      "Test current, superseded, missing, conflicting and restricted sources. Check cited text against the original, then repeat after a document update and a permission change.",
    approvalRequirements:
      "The policy owner resolves conflicts. Staff check consequential answers at the source.",
    exclusions:
      "No promise of perfect recall or correctness. Restricted records stay outside unauthorized users’ searches.",
    alternative:
      "For a short stable handbook, a contents page and named editor may solve the problem.",
    faq: [
      "Can a new employee see a manager’s files?",
      "Define separate access groups before indexing. Test that titles, snippets and answers from restricted files stay out of that employee’s results.",
    ],
    pricingId: "knowledge",
    offerNumber: "03",
    evidenceIds: ["01"],
    demonstrationIds: ["knowledge"],
    integrationIds: ["sheets"],
  },
  {
    id: "custom-software",
    name: "Custom business software",
    title: "Give field notes a clear route back to the office.",
    summary:
      "For teams stretching a spreadsheet across several roles, I design a focused app around what each person needs to see, change and hand off.",
    examples: [
      "Collect inspection notes on a phone and flag incomplete sections for review.",
      "Give a coordinator a dashboard of jobs waiting on another trade.",
      "Let an authorized customer view just their approved status updates in a portal.",
    ],
    prerequisites:
      "A sketch of the work, role list, sample records, access rules and a named owner for hosting, backups and updates.",
    deliverable:
      "A scoped interface, working data flow, access checks, export format and operating notes. Agree on source delivery and licensing in writing.",
    acceptanceCriteria:
      "Complete a sample job on the target devices, interrupt a save and try viewing another role’s records. Verify recovery, access limits and an export that can be read independently.",
    approvalRequirements:
      "Your administrator grants roles and your staff approve changes to customer-visible status.",
    exclusions:
      "A first app does not include a full business platform, ongoing hosting or open-ended revisions.",
    alternative:
      "If a standard project board handles the task with a few custom fields, trial it before commissioning code.",
    faq: [
      "Does a mobile interface work without signal?",
      "Offline entry adds storage, conflict and recovery work. Identify dead zones at the start and test reconnection explicitly if that capability is in scope.",
    ],
    pricingId: "app",
    offerNumber: "04",
    evidenceIds: ["02"],
    demonstrationIds: ["contractors"],
    integrationIds: ["jobber", "sheets"],
  },
  {
    id: "integrations",
    name: "Software integrations",
    title: "Stop typing the same record twice.",
    summary:
      "For offices juggling disconnected software, I check what each system actually allows before proposing a connection.",
    examples: [
      "Map an approved CSV export to a CRM customer list and isolate unmatched rows.",
      "Check whether a scheduling form can draft a calendar appointment through an official API.",
      "Assess a webhook or an MCP tool for a narrow, read-only lookup.",
    ],
    prerequisites:
      "Exact product and plan names, an administrator who can authorize a sandbox, field definitions, expected volume and the authoritative record.",
    deliverable:
      "A field map, permission list, scoped adapter if access checks pass, error log, reconciliation steps and a way to disconnect.",
    acceptanceCriteria:
      "Test a repeated event, changed field, expired authorization and rate limit. Compare source and destination counts and prove a replay cannot duplicate an accepted update.",
    approvalRequirements:
      "The account owner approves each data direction and any write permissions separately.",
    exclusions:
      "No scraping, shared passwords, assumed vendor partnerships or workarounds for blocked access.",
    alternative:
      "For a monthly handoff, a checked export may be simpler and cheaper to maintain than a live connection.",
    faq: [
      "What if a vendor changes its API?",
      "Pause affected writes, compare the last confirmed records and retest against the new contract. Decide in advance who monitors vendor notices and funds changes.",
    ],
    pricingId: "integration",
    offerNumber: "04",
    evidenceIds: ["07"],
    demonstrationIds: ["workflow"],
    integrationIds: ["aptly", "jobber", "calendar", "sheets"],
  },
  {
    id: "documents",
    name: "Document processing",
    title: "Keep a questionable field from becoming a bad record.",
    summary:
      "For offices retyping forms, I can sort documents, extract agreed fields and send uncertain entries to a person with the original in view.",
    examples: [
      "Separate delivery slips from invoices and mark a missing order number.",
      "Normalize supplier names against an approved list while keeping the original text.",
      "Prepare a draft inspection report from structured notes and highlight blanks.",
    ],
    prerequisites:
      "Sanitized samples across layouts, expected field values, allowed formats, data handling rules and a reviewer.",
    deliverable:
      "A classification and extraction pilot, field definitions, a review queue and a report comparing each field with checked examples.",
    acceptanceCriteria:
      "Use unseen examples, duplicates and unreadable pages. Count correct values, wrong values and blanks separately by field. Require uncertain entries to stay visible.",
    approvalRequirements:
      "Staff verify amounts, identities, contractual language and sensitive fields before any use.",
    exclusions:
      "No payment authorization, contract interpretation or silent guesses for missing values.",
    alternative:
      "If the sender can supply a consistent spreadsheet, start by importing that instead of reading a scan.",
    faq: [
      "Can we start with handwritten forms?",
      "Test representative samples against checked answers first. If corrections take as long as retyping, a simpler intake form may be the better investment.",
    ],
    pricingId: "pilot",
    offerNumber: "02",
    evidenceIds: ["03"],
    demonstrationIds: ["contractors"],
    integrationIds: ["sheets"],
  },
  {
    id: "reporting",
    name: "Reporting and analytics",
    title: "See what needs attention before the weekly meeting.",
    summary:
      "For managers rebuilding the same report by hand, I organize source records into a repeatable summary with exceptions you can trace.",
    examples: [
      "Group overdue callbacks by owner and show when each was last updated.",
      "Compare counted stock against the latest inventory export.",
      "Prepare a shift summary with a list of missing sign-offs.",
    ],
    prerequisites:
      "A sample export, metric definitions, time zone, cutoff time and a person who can reconcile the totals.",
    deliverable:
      "A repeatable report, source timestamps, metric definitions, missing-data checks and instructions for rerunning a period.",
    acceptanceCriteria:
      "Reconcile a known week against the original records. Remove an input and check that the report shows incomplete coverage instead of counting the missing data as zero.",
    approvalRequirements:
      "A manager validates definitions, investigates exceptions and decides when to circulate the report.",
    exclusions:
      "No financial assurance or automatic operational decisions from unverified figures.",
    alternative:
      "If the source system already has a scheduled report with the right filters, use it.",
    faq: [
      "Do I need a dashboard?",
      "Only if someone will act between reports. For a single weekly meeting, a short exception list may work better.",
    ],
    pricingId: "automation",
    offerNumber: "01",
    evidenceIds: ["03"],
    demonstrationIds: ["workflow"],
    integrationIds: ["sheets"],
  },
  {
    id: "websites",
    name: "Business websites",
    title: "Help visitors ask a question you can answer.",
    summary:
      "For businesses fielding vague inquiries, I design clear service pages and a way to gather just enough information for a useful first conversation.",
    examples: [
      "Let a homeowner prepare a project summary without sharing private photos.",
      "Show booking requests as pending until staff confirm availability.",
      "Scope a help assistant that links to approved public answers and defers exceptions.",
    ],
    prerequisites:
      "Approved services, content rights, contact destinations, domain access plan and someone who owns incoming inquiries.",
    deliverable:
      "A scoped informational site, mobile layouts, contact checks and editing notes. Booking, forms and assistants are separate options.",
    acceptanceCriteria:
      "Follow a visitor’s path on a phone and with a keyboard. Check that links reach the right destination and that an interrupted request never displays a false confirmation.",
    approvalRequirements:
      "The owner approves public claims, privacy notices, retention, spam controls and any data collection before launch.",
    exclusions:
      "No unsolicited outreach, automatic booking promises or guaranteed search placement.",
    alternative:
      "If the issue is one unclear call to action, revise that page and test the existing contact path first.",
    faq: [
      "Can people inquire without a website database?",
      "Yes. A local summary can open the visitor’s email app. A hosted form introduces storage, delivery and consent decisions that need their own review.",
    ],
    pricingId: "website",
    offerNumber: "04",
    evidenceIds: ["03"],
    demonstrationIds: ["knowledge"],
    integrationIds: ["calendar"],
  },
  {
    id: "private-ai",
    name: "Private and local AI",
    title: "Find out what can stay on your hardware.",
    summary:
      "For teams with data restrictions or unreliable connectivity, I can test a local model against your task and trace what still needs a network.",
    examples: [
      "Compare a small local model with an approved hosted option on the same questions.",
      "Trace document copies through the search index, logs and backups.",
      "Unplug network access in a test environment and record which functions stop.",
    ],
    prerequisites:
      "Hardware specifications, permitted data locations, sample queries, user count, response needs and a recovery owner.",
    deliverable:
      "A scoped host and model setup with a data-flow map, access rules, measured limits, backup plan and recovery instructions.",
    acceptanceCriteria:
      "Measure response time and answer quality on the agreed machine. Test loss of connectivity, blocked provider access and restoring a backup before relying on the setup.",
    approvalRequirements:
      "You approve every provider, data destination and fallback. Operators decide when a degraded service should stop.",
    exclusions:
      "Local processing alone cannot establish security, compliance or complete offline operation. Hardware is separate.",
    alternative:
      "If a managed tool meets your data rules and nobody can maintain a server, compare its total cost first.",
    faq: [
      "Will my current computer be enough?",
      "That depends on model size, document volume and simultaneous users. Test a representative workload before ordering hardware.",
    ],
    pricingId: "private",
    offerNumber: "04",
    evidenceIds: ["01"],
    demonstrationIds: ["knowledge"],
    integrationIds: [],
  },
  {
    id: "managed-ai",
    name: "Managed AI and ongoing care",
    title: "Know who checks the workflow after launch.",
    summary:
      "For owners maintaining an existing system, I can scope recurring checks, maintenance and a clear route for staff to report trouble.",
    examples: [
      "Compare scheduled runs with expected records and flag missing outputs.",
      "Retest a workflow after a supported software update.",
      "Review recurring corrections with staff and prioritize small improvements.",
    ],
    prerequisites:
      "An inventory of supported versions, agreed access, known failure modes, a manual fallback and named contacts on both sides.",
    deliverable:
      "A written list of covered workflows, checks, available hours, response targets, escalation steps and handoff arrangements.",
    acceptanceCriteria:
      "Stage a missed run. Confirm who sees it, how staff continue manually and how the operator verifies recovery. Review a sample report of time used and unresolved items.",
    approvalRequirements:
      "The owner approves upgrades, additional work and costs outside the allowance.",
    exclusions:
      "No continuous coverage, unlimited changes or automatic rollover. Provider fees and new projects are separate.",
    alternative:
      "If your operator can run the checklist and restore service, an independent handoff may be enough.",
    faq: [
      "What happens if I stop care?",
      "Agree on the export, final documentation, open issues, access revocation and next operator before starting the arrangement.",
    ],
    pricingId: "care",
    offerNumber: "04",
    evidenceIds: ["02"],
    demonstrationIds: ["workflow"],
    integrationIds: ["calendar"],
  },
  {
    id: "technical",
    name: "Technical consulting",
    title: "Make the next engineering decision reproducible.",
    summary:
      "For developers evaluating an agent runtime, retrieval system or deployment change, I work from a concrete failure and a revision we can test.",
    examples: [
      "Trace a Hermes or MCP tool call from permission through failure and recovery.",
      "Evaluate semantic memory and retrieval against stale, conflicting and restricted sources.",
      "Compare inference routes or cache strategies against a matched quality baseline.",
    ],
    prerequisites:
      "A reproducible case, approved access to the relevant Rust, Python or TypeScript code, environment constraints and a named engineering owner.",
    deliverable:
      "A focused architecture review or implementation pass with test cases, exact commands, measured limits and a deployment or rollback decision.",
    acceptanceCriteria:
      "Replay the failure and the expected path on the agreed revision. Compare like-for-like workloads, publish the measurement method internally and flag untested hardware or assumptions.",
    approvalRequirements:
      "Your team approves access, architecture changes and release. Keep experiments separate from the production path.",
    exclusions:
      "No penetration testing, certification, private research transfer or blanket performance claims.",
    alternative:
      "For a documented configuration issue, first reproduce it with the vendor’s supported example and check upstream fixes.",
    faq: [
      "Can we stop at a review?",
      "Yes. Define the decision up front, such as whether a cache saves enough memory at acceptable quality. Close the review with evidence either way.",
    ],
    pricingId: "technical",
    offerNumber: "04",
    evidenceIds: ["03", "05"],
    demonstrationIds: ["workflow", "knowledge"],
    integrationIds: [],
  },
];

type Field = {
  id: string;
  name: string;
  title: string;
  summary: string;
  examples: [string, string, string][];
  before: string;
  after: string;
  software: string;
  pilot: string;
  metrics: string;
  boundaries: string;
  faq: [string, string];
  serviceIds: string[];
  integrationIds: Integration[];
  demoIds: Demo[];
};

const fields: Field[] = [
  {
    id: "property-management",
    name: "Property management",
    title: "Less paperwork. Better visibility. More time for your properties.",
    summary:
      "Give staff one place to check what a resident reported, what’s missing and who owns the next step. Start with the tools already in the office.",
    examples: [
      [
        "intake",
        "Resident intake",
        "Group possible duplicates for staff review. Ask for missing routine details in a draft response and link the original message.",
      ],
      [
        "work-orders",
        "Work orders",
        "Suggest a category and prepare a draft. Staff determine urgency, approve the work and confirm who can enter.",
      ],
      [
        "vendors",
        "Vendor coordination",
        "Track requests awaiting a reply, prepare a follow-up and record the time a vendor actually confirms.",
      ],
      [
        "inspections",
        "Inspections and upkeep",
        "Organize inspection notes by area. Turn approved recurring tasks into reminders with a named owner.",
      ],
      [
        "handover",
        "Shift handover",
        "Link the staff procedure and prepare an open-item summary, including after-hours escalations and unresolved callbacks.",
      ],
      [
        "updates",
        "Resident updates",
        "Draft status messages only from recorded events and flag any promised visit that lacks confirmation.",
      ],
    ],
    before:
      "A resident mentions a recurring drip in a second message. A new ticket starts even though a vendor is already reviewing the first.",
    after:
      "The desk sees a possible match and both messages. A coordinator confirms the match, checks the open order and approves one update with no invented arrival time.",
    software:
      "If you use Aptly, first check its inbox, routing and maintenance settings. For a remaining gap, confirm the plan, permissions, fields and limits before trying a read-only test board. Keep the property system as the official record.",
    pilot:
      "Use invented requests on one test queue. Compare the staff process with a draft-and-review version. Before any private trial, obtain manager approval and agree on access, retention, deletion and necessary resident notices.",
    metrics:
      "Compare complete requests and minutes per reviewed case. Check duplicates, rejected drafts, failed transfers and the final work order against its source. Every action should have the right reviewer.",
    boundaries:
      "For urgent or uncertain situations, follow the property’s established emergency procedure immediately. Never wait on a draft or routine queue. Staff handle escalation and priority. Screening, eligibility, eviction, rent enforcement and accommodation decisions are outside this scope.",
    faq: [
      "Can a vendor see resident messages?",
      "A pilot can use fictional summaries alone. For an approved handoff, specify the minimum fields the vendor needs and who may release them. Keep unrelated conversation history out.",
    ],
    serviceIds: [
      "ai-assistants",
      "automation",
      "integrations",
      "reporting",
      "ai-consulting",
    ],
    integrationIds: ["aptly", "calendar"],
    demoIds: ["maintenance", "workflow"],
  },
  {
    id: "contractors",
    name: "Roofing and construction",
    title: "Keep the job moving from first call to final walk-through.",
    summary:
      "Connect inquiry notes, inspection records and estimate drafts so the office can see which jobs need a callback and which need a decision.",
    examples: [
      [
        "leads",
        "New leads",
        "Prepare a callback sheet with the requested work, site details still needed and the next contact owner.",
      ],
      [
        "inspection",
        "Inspection packet",
        "Group approved photo references and notes by job and area. Leave incomplete sections open for the inspector.",
      ],
      [
        "estimate",
        "Estimate preparation",
        "Match verified quantities to an approved price list. Flag unknown items or expired rates before a person sets the price.",
      ],
      [
        "milestones",
        "Materials and milestones",
        "Link delivery notes, crew handoffs and missing documentation to a weekly project summary.",
      ],
      [
        "warranty",
        "Closeout",
        "Collect final approvals and warranty references and prepare a follow-up reminder.",
      ],
    ],
    before:
      "For fictional job R-17, the office has an inquiry and a photo folder. An estimator starts from an old price sheet without seeing the revised inspection note.",
    after:
      "The intake record links the inspection revision to R-17. Missing quantities hold the draft. Once verified, the estimator reviews current rates, edits the draft and approves the next conversation.",
    software:
      "Try your job system’s quote template first. In Jobber, check for changes after a quote became a job. Later edits to the quote don’t automatically carry over to that job.",
    pilot:
      "Start with one inquiry type and an inspection template. Replay an incomplete inquiry, an updated material list and a duplicate request before trying a connection.",
    metrics:
      "Track time to a reviewed draft, the share with required fields complete and whether approved line items match the job record.",
    boundaries:
      "The contractor checks measurements, materials, prices, promises and every outgoing quote. Structural diagnosis, safety advice and insurance coverage decisions stay outside the workflow.",
    faq: [
      "What if a supplier changes prices?",
      "Keep the price-list date with each draft. Mark older drafts for the estimator to recheck before sending anything.",
    ],
    serviceIds: [
      "documents",
      "automation",
      "custom-software",
      "websites",
      "integrations",
    ],
    integrationIds: ["jobber", "sheets"],
    demoIds: ["contractors"],
  },
  {
    id: "home-services",
    name: "Home and field services",
    title: "Make the next service call easier to prepare.",
    summary:
      "For HVAC, plumbing, electrical, landscaping, pest control and appliance teams, organize requests around what a dispatcher needs to confirm.",
    examples: [
      [
        "queue",
        "Intake queue",
        "Collect the service type, preferred times and missing appointment details for a callback.",
      ],
      [
        "schedule",
        "Schedule preparation",
        "Show candidate openings alongside travel time, staff availability and existing appointments.",
      ],
      [
        "history",
        "Technician records",
        "Link prior visits and the relevant manual revision for a qualified technician to verify.",
      ],
      [
        "reminders",
        "Return visits",
        "Draft a customer update or recurring maintenance reminder from a staff-approved service interval.",
      ],
    ],
    before:
      "A customer calls back to change a preferred time. An old calendar note still points to the original window.",
    after:
      "A coordinator sees both requests, checks current availability and confirms one visit. Unanswered requests stay on the callback list.",
    software:
      "Compare your field-service queue and shared calendar first. Choose one schedule as authoritative and check who may view availability versus create an appointment.",
    pilot:
      "Pick one routine service category. Simulate a changed appointment, a customer with two properties and a time slot that disappears before confirmation.",
    metrics:
      "Compare callback preparation time, missing details and duplicate bookings. Verify that no draft becomes a dispatch without approval.",
    boundaries:
      "Staff control urgency, emergency procedures, dispatch, price and customer promises. Exclude hazardous troubleshooting and automated technical advice.",
    faq: [
      "Can this handle after-hours calls?",
      "Routine requests can be queued for staffed hours. Direct urgent situations to your existing emergency procedure without relying on an assistant.",
    ],
    serviceIds: [
      "automation",
      "integrations",
      "ai-assistants",
      "websites",
      "managed-ai",
    ],
    integrationIds: ["calendar", "jobber"],
    demoIds: ["workflow"],
  },
  {
    id: "professional-services",
    name: "Professional offices",
    title: "Make routine office answers easier to verify.",
    summary:
      "Give coordinators a current checklist for onboarding, meeting preparation and routine correspondence without opening confidential client files.",
    examples: [
      [
        "onboarding",
        "Staff onboarding",
        "Find current setup steps by role and link the person who maintains each procedure.",
      ],
      [
        "meetings",
        "Meeting packets",
        "Pull action items from approved administrative notes and flag missing owners.",
      ],
      [
        "letters",
        "Correspondence",
        "Draft routine reminders from approved language with blank fields for staff to verify.",
      ],
      [
        "records",
        "Record checks",
        "Extract form titles and revision dates from a non-sensitive document library and list obsolete copies.",
      ],
    ],
    before:
      "A new coordinator follows an old checklist attached to an email and misses the latest internal review step.",
    after:
      "The coordinator sees the current checklist, its effective date and the owner who can resolve a discrepancy.",
    software:
      "Start with the permissions and version history in your existing shared folders. Keep restricted files out of the first index and check whether a simple directory is sufficient.",
    pilot:
      "Choose one non-sensitive internal procedure and make a small set of questions, including one the procedure cannot answer.",
    metrics:
      "Measure lookup time and correct source selection. Test a withdrawn document and verify that restricted material remains inaccessible.",
    boundaries:
      "Staff approve correspondence. Exclude regulated records, legal and medical advice, financial recommendations and hiring decisions from this pilot.",
    faq: [
      "Can this start without a document system?",
      "Yes. Begin with a short list of approved documents, their owners and review dates. Decide whether search adds value after the list is usable.",
    ],
    serviceIds: [
      "knowledge",
      "training",
      "documents",
      "private-ai",
      "ai-consulting",
    ],
    integrationIds: ["sheets", "calendar"],
    demoIds: ["knowledge"],
  },
  {
    id: "restaurants",
    name: "Restaurants and hospitality",
    title: "Leave the next shift a clear list of open work.",
    summary:
      "Turn end-of-shift notes into a brief handoff that separates confirmed tasks from questions for the next manager.",
    examples: [
      [
        "shift",
        "Shift handoff",
        "Group open facilities requests and supplier callbacks by owner and due date.",
      ],
      [
        "supplies",
        "Supply counts",
        "Compare packaging counts with an approved list and flag missing entries for a recount.",
      ],
      [
        "training",
        "New staff",
        "Find the approved guest-service checklist and show the relevant passage during training.",
      ],
      [
        "guest",
        "Guest requests",
        "Prepare a reply about a group booking and mark availability as pending until checked.",
      ],
    ],
    before:
      "The closing manager notes an overdue delivery in a message thread. Nobody knows whether the supplier called back.",
    after:
      "The opening report lists the delivery as unconfirmed, names the person checking it and links the last note.",
    software:
      "Try a shared shift log with a short list of required fields before connecting scheduling or inventory systems.",
    pilot:
      "Compare two shifts using a fictional closing log. Include a duplicate callback, a missing count and a late correction after handoff.",
    metrics:
      "Count unresolved items with a named owner, missed updates and minutes spent reconciling the two shifts.",
    boundaries:
      "Managers own food safety, allergen information, staffing, guest compensation and purchases. Keep those decisions out of automated handoffs.",
    faq: [
      "Do all staff need another account?",
      "A manager may only need a printable one-page summary. Choose a format staff can use during a busy changeover.",
    ],
    serviceIds: ["reporting", "training", "knowledge", "automation"],
    integrationIds: ["sheets"],
    demoIds: ["knowledge", "workflow"],
  },
  {
    id: "retail",
    name: "Retail and e-commerce",
    title: "Find the orders that need a second look.",
    summary:
      "Help a shop team see missing shipment details, stock discrepancies and product questions before replying to customers.",
    examples: [
      [
        "orders",
        "Order exceptions",
        "Group delayed orders with no tracking number and separate split shipments for review.",
      ],
      [
        "products",
        "Product questions",
        "Link answers to the correct catalog revision and distinguish similar product variants.",
      ],
      [
        "suppliers",
        "Supplier coordination",
        "Prepare a discrepancy list comparing requested quantities with a receiving log.",
      ],
      [
        "returns",
        "Returns",
        "Show the current return policy and draft a reply for a staff member to check.",
      ],
    ],
    before:
      "A partial shipment makes an order look complete. A clerk prepares a reply using the tracking number for just one package.",
    after:
      "The order appears on an exception list with the missing line identified. The clerk checks the second shipment before responding.",
    software:
      "Look for native order filters and saved views in the store first. For exports, match order and line identifiers and keep payment data out.",
    pilot:
      "Use an invented week of orders with split packages, cancellations and similar product names. Compare the list with a manually checked answer key.",
    metrics:
      "Count missed exceptions and false alarms, then time the review of each flagged order. Check that drafts make no unsupported delivery promises.",
    boundaries:
      "Staff approve refunds, substitutions, supplier orders, price changes and customer communication. Exclude payment credentials.",
    faq: [
      "Should the tool update stock automatically?",
      "Start read-only. Investigate discrepancies first, especially when returns or in-store sales change counts during an export.",
    ],
    serviceIds: [
      "reporting",
      "knowledge",
      "websites",
      "integrations",
      "ai-assistants",
    ],
    integrationIds: ["sheets"],
    demoIds: ["knowledge"],
  },
  {
    id: "manufacturing",
    name: "Manufacturing and industry",
    title: "Keep the right document revision within reach.",
    summary:
      "Support shift leads and document coordinators with read-only procedure lookup, maintenance records and traceable reporting.",
    examples: [
      [
        "manuals",
        "Document search",
        "Locate an approved manual by asset identifier and display its revision, owner and effective date.",
      ],
      [
        "maintenance",
        "Maintenance records",
        "List missing entries in a preventive maintenance log for the planner to investigate.",
      ],
      [
        "quality",
        "Quality documentation",
        "Group incomplete forms by batch and flag a missing reviewer without approving any inspection.",
      ],
      [
        "shift",
        "Shift reports",
        "Prepare open administrative follow-ups with references back to the original record.",
      ],
    ],
    before:
      "Two lines use similar asset names. A coordinator retrieves the wrong revision while assembling a review packet.",
    after:
      "A lookup requires the asset identifier and shows both the current revision and its source. A conflict goes to document control.",
    software:
      "Use the document register or an approved read-only export. Separate the review environment from equipment networks and confirm which version the document owner accepts.",
    pilot:
      "Test a small authorized library with similar identifiers, an obsolete revision, a missing record and a role without access.",
    metrics:
      "Measure retrieval time, revision accuracy and correct refusals. Track how often staff need to resolve conflicts before using a record.",
    boundaries:
      "Qualified staff own procedures, safety decisions and inspection sign-off. No equipment control, safety-critical recommendations or automated certification.",
    faq: [
      "Can the test run away from the production line?",
      "Yes. Use an isolated copy of approved administrative examples and verify update handling before considering any live document source.",
    ],
    serviceIds: [
      "knowledge",
      "private-ai",
      "reporting",
      "documents",
      "custom-software",
    ],
    integrationIds: ["sheets"],
    demoIds: ["knowledge"],
  },
  {
    id: "technology",
    name: "Technology companies",
    title: "Reproduce a failure before changing the architecture.",
    summary:
      "I help engineering teams test agent behavior, memory retrieval and deployment choices against a specific workload and failure mode.",
    examples: [
      [
        "runtime",
        "Agent runtime review",
        "Trace an MCP request through permission checks, the tool call and a lost response.",
      ],
      [
        "retrieval",
        "Durable memory",
        "Evaluate source freshness, conflicting records and cross-user isolation in retrieval tests.",
      ],
      [
        "inference",
        "Inference and caching",
        "Compare local models or cache strategies at matched quality, recording latency, memory and fallback cost.",
      ],
      [
        "release",
        "Release checks",
        "Exercise Rust service upgrades, interrupted deployments and rollback against a pinned revision.",
      ],
    ],
    before:
      "A worker reports a timeout after a tool accepted a request. Retrying immediately could repeat the action.",
    after:
      "A replay fixture distinguishes denied, completed and uncertain outcomes. An operator reconciles the uncertain result before retry.",
    software:
      "Start with your existing test runner, synthetic workload and sanitized traces. Keep provider credentials and private repositories out of demos. Scope any private code review separately.",
    pilot:
      "Choose one reliability question, one version and a comparison baseline. Run the normal case and a deliberately interrupted case with the same inputs.",
    metrics:
      "Compare observed outcomes with expected effects, count duplicate actions and record resource usage and test limitations. Agree on failure thresholds in advance.",
    boundaries:
      "Your engineers authorize systems access and deployment. Public artifacts show engineering work. Experimental results carry their own limitations and confer no production guarantees or access to private research.",
    faq: [
      "Can I assess the engineering before talking?",
      "Start with the source-linked work and evidence pages. Check the revision, test scope and open limitations for any claim that matters to your decision.",
    ],
    serviceIds: [
      "technical",
      "private-ai",
      "managed-ai",
      "custom-software",
      "ai-consulting",
    ],
    integrationIds: [],
    demoIds: ["workflow", "knowledge"],
  },
];

// Derive the inverse relationship instead of maintaining conflicting lists.
export const industries = fields.map(({ examples, ...field }) => {
  const workflows = examples.map(([key, title, body]) => ({
    id: field.id + "-" + key,
    title,
    body,
  }));
  return {
    ...field,
    slug: field.id,
    reviewedAt,
    availability: "Scoped pilot",
    workflows,
    workflowIds: workflows.map(({ id }) => id),
  };
});

export const services = scopes.map(({ examples, ...scope }) => ({
  ...scope,
  slug: scope.id,
  reviewedAt,
  availability: "Scope on request",
  useCases: examples.map((label, i) => ({
    id: scope.id + "-" + (i + 1),
    label,
  })),
  industryIds: industries
    .filter((field) => field.serviceIds.includes(scope.id))
    .map(({ id }) => id),
}));
