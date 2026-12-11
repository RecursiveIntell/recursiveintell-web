export type Stage =
  "blocked" | "incomplete" | "ready" | "approved" | "rejected" | "recorded";
export type ReviewAction =
  "incomplete" | "ready" | "approve" | "reject" | "record";

// Both desks enforce the same review boundary, including repeated clicks.
export function review(stage: Stage, action: ReviewAction): Stage {
  if (stage === "approved" && action === "record") return "recorded";
  if (stage !== "ready" && stage !== "incomplete") return stage;
  if (action === "ready" || action === "incomplete") return action;
  if (action === "reject") return "rejected";
  if (action === "approve" && stage === "ready") return "approved";
  return stage;
}

export function estimate(count: string, rate: number) {
  if (
    !/^([1-9]|[1-9]\d)$/.test(count) ||
    !Number.isSafeInteger(rate) ||
    rate <= 0
  )
    return null;
  const total = Number(count) * rate;
  return Number.isSafeInteger(total) ? total : null;
}
