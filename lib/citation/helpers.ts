import type { Author } from "./types";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

export function monthName(m?: string): string | undefined {
  if (!m) return undefined;
  const n = parseInt(m, 10);
  if (!isNaN(n) && n >= 1 && n <= 12) return MONTHS[n - 1];
  return m;
}

export function shortMonth(m?: string): string | undefined {
  const full = monthName(m);
  if (!full) return undefined;
  if (["May", "June", "July"].includes(full)) return full;
  return full.slice(0, 3) + ".";
}

export function initials(given: string): string {
  return given
    .split(/[\s.-]+/)
    .filter(Boolean)
    .map((p) => p[0].toUpperCase() + ".")
    .join(" ");
}

/** "Smith, J. D." */
export function invertedInitials(a: Author): string {
  const fam = a.family.trim();
  const init = initials(a.given);
  return init ? `${fam}, ${init}` : fam;
}

/** "Smith, John David" */
export function invertedFull(a: Author): string {
  const fam = a.family.trim();
  const giv = a.given.trim();
  return giv ? `${fam}, ${giv}` : fam;
}

/** "John David Smith" */
export function naturalFull(a: Author): string {
  return `${a.given} ${a.family}`.trim();
}

export function nonEmpty(...parts: (string | undefined | null)[]): string {
  return parts.filter((p) => p && p.trim()).join("");
}

export function italic(text: string): string {
  return `<em>${escapeHtml(text)}</em>`;
}

export function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export function ensurePeriod(text: string): string {
  const t = text.trim();
  if (!t) return "";
  return /[.!?]$/.test(t) ? t : t + ".";
}

/** Wrap a title in curly quotes with terminal punctuation INSIDE the quote
 *  (MLA/Chicago convention), e.g. &ldquo;Title.&rdquo; */
export function quoteTitle(title: string, punct = "."): string {
  const t = escapeHtml(title.trim());
  const inner = /[.!?]$/.test(t) ? t : t + punct;
  return `&ldquo;${inner}&rdquo;`;
}

export function accessedHuman(iso?: string): string | undefined {
  if (!iso) return undefined;
  const d = new Date(iso + "T00:00:00Z");
  if (isNaN(d.getTime())) return undefined;
  const month = MONTHS[d.getUTCMonth()];
  return `${d.getUTCDate()} ${month} ${d.getUTCFullYear()}`;
}

/** APA-style access: "January 5, 2026" */
export function accessedApa(iso?: string): string | undefined {
  if (!iso) return undefined;
  const d = new Date(iso + "T00:00:00Z");
  if (isNaN(d.getTime())) return undefined;
  const month = MONTHS[d.getUTCMonth()];
  return `${month} ${d.getUTCDate()}, ${d.getUTCFullYear()}`;
}
