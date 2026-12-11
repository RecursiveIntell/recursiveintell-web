export const fields = [
  ["name", "Your name", 70],
  ["company", "Business name", 90],
  ["preference", "Preferred reply method", 40],
  ["industry", "Industry", 75],
  ["team", "Approximate team size", 35],
  ["software", "Current software", 120],
  ["problem", "What do you keep doing by hand?", 360],
  ["outcome", "What would a useful result look like?", 300],
  ["budget", "Budget, if known", 70],
  ["timeframe", "Timeframe, if known", 70],
] as const;
export type Field = (typeof fields)[number][0];
export function inquiry(values: Partial<Record<Field, string>>, email: string) {
  const lines = [];
  for (const [id, label, max] of fields) {
    const text = (values[id] ?? "").trim().replace(/\s+/gu, " ");
    if ((id === "problem" || id === "outcome") && !text)
      return {
        error: id,
        message: "Describe the task and desired result to prepare your email.",
      };
    if (text.length > max)
      return {
        error: id,
        message: "Shorten this answer to " + max + " characters.",
      };
    if (text) lines.push(label + "\n" + text);
  }
  const body = lines.join("\n\n");
  const href =
    "mailto:" +
    email +
    "?subject=" +
    encodeURIComponent("RecursiveIntell project inquiry") +
    "&body=" +
    encodeURIComponent(body.toWellFormed().replaceAll("\n", "\r\n"));
  return { body, href: href.length <= 1900 ? href : null };
}
