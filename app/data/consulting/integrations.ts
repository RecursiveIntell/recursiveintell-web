// Documentation review only. No connector is registered by adding a record.
// Recheck scope and terms against the actual account before quoting any work.
const review = {
  status: "Vendor documented · No connection built",
  reviewedAt: "2026-12-11",
} as const;

export const integrations = [
  {
    ...review,
    id: "aptly",
    name: "Aptly",
    mechanisms: "Core API and Model Context Protocol (MCP)",
    verifiedScope:
      "Aptly documents boards, card fields, contacts and comments. Check its built-in inbox, routing and maintenance features first.",
    requirements:
      "Confirm the product, subscription, board permissions, field types and request limits. For a gap such as missing request details, start with read-only access to one test board.",
    boundaries:
      "MCP inherits the signed-in user’s broad access. Prefer a restricted Core API key for a narrow pilot. Staff handle urgency, vendor contact and approval.",
    sourceUrl: "https://docs.getaptly.com/introduction",
  },
  {
    ...review,
    id: "jobber",
    name: "Jobber",
    mechanisms: "GraphQL API with OAuth permissions",
    verifiedScope:
      "Jobber documents linked quotes and jobs. A contractor could check which approved estimates still need a handoff.",
    requirements:
      "Confirm account authorization, the active API version and which records the app can read. Compare a fictional quote and the resulting job in a test account.",
    boundaries:
      "A converted job keeps the quote details from conversion. Check later edits separately and have staff confirm pricing and scheduling.",
    sourceUrl: "https://developer.getjobber.com/docs/",
  },
  {
    ...review,
    id: "sheets",
    name: "Google Sheets",
    mechanisms: "Sheets API with file permissions",
    verifiedScope:
      "Google documents spreadsheet access. A weekly work list could flag duplicate job numbers or missing owners.",
    requirements:
      "Agree on a unique row identifier, required columns and who can change them. Try a copy of a sample spreadsheet with invented rows.",
    boundaries:
      "Sheets permissions cannot isolate a single tab. Keep unrelated data in a different file and check for concurrent edits before updating rows.",
    sourceUrl: "https://developers.google.com/workspace/sheets/api/scopes",
  },
  {
    ...review,
    id: "calendar",
    name: "Google Calendar",
    mechanisms: "Calendar API with availability permissions",
    verifiedScope:
      "Google documents free and busy time separately from event details. A coordinator could compare openings without reading meeting notes.",
    requirements:
      "Confirm whose schedule to check, working hours, travel buffers and time zones. Test an overlap and a last-minute change.",
    boundaries:
      "An open slot can disappear. Recheck availability and require staff confirmation before booking or sending invitations.",
    sourceUrl: "https://developers.google.com/workspace/calendar/api/auth",
  },
  {
    ...review,
    id: "gmail",
    name: "Gmail",
    mechanisms: "Gmail API with separate access levels",
    verifiedScope:
      "Google documents mail access and draft management. Start by trying reply templates for fictional messages outside the inbox.",
    requirements:
      "Check administrator consent, mailbox scope, retention and any Google verification requirements. Define who reviews messages.",
    boundaries:
      "The compose permission also permits sending. Keep drafts outside Gmail if the workflow must have no ability to send.",
    sourceUrl: "https://developers.google.com/workspace/gmail/api/auth/scopes",
  },
  {
    ...review,
    id: "drive",
    name: "Google Drive",
    mechanisms: "Drive API with file selection",
    verifiedScope:
      "Google documents access to selected files. A small set of approved procedures could support source-linked answers for new staff.",
    requirements:
      "Name the document owner, permitted readers and current versions. Test with sample files and remove one to check what happens when access changes.",
    boundaries:
      "File selection can include permission to modify a file. Restrict actions and verify that revoked documents also disappear from search and stored copies.",
    sourceUrl:
      "https://developers.google.com/workspace/drive/api/guides/api-specific-auth",
  },
] as const;
