import type { CitationData } from "../types";
import {
  invertedInitials,
  italic,
  escapeHtml,
  ensurePeriod,
  accessedHuman,
} from "../helpers";

function authorList(d: CitationData): string {
  const a = d.authors.filter((x) => x.family);
  if (a.length === 0) return "";
  if (a.length === 1) return invertedInitials(a[0]);
  const all = a.map(invertedInitials);
  const last = all.pop();
  return all.join(", ") + " and " + last;
}

/** Harvard (Cite Them Right style). */
export function harvard(d: CitationData): string {
  const parts: string[] = [];
  const authors = authorList(d);
  if (authors) parts.push(ensurePeriod(authors));
  parts.push(`(${d.year || "no date"})`);

  if (d.sourceType === "book") {
    let t = italic(d.title);
    if (d.edition) t += `. ${escapeHtml(d.edition)} edn`;
    parts.push(ensurePeriod(t));
    if (d.publisher) parts.push(ensurePeriod(escapeHtml(d.publisher)));
    return parts.join(" ");
  }

  if (d.sourceType === "journal") {
    parts.push(ensurePeriod(`&lsquo;${escapeHtml(d.title)}&rsquo;`));
    let src = "";
    if (d.containerTitle) src += italic(d.containerTitle);
    if (d.volume) src += `, ${escapeHtml(d.volume)}`;
    if (d.issue) src += `(${escapeHtml(d.issue)})`;
    if (d.pages) src += `, pp. ${escapeHtml(d.pages)}`;
    parts.push(ensurePeriod(src));
    if (d.doi) parts.push(`doi: ${escapeHtml(d.doi)}.`);
    return parts.join(" ");
  }

  // website / newspaper / video / report
  parts.push(ensurePeriod(italic(d.title)));
  if (d.containerTitle) parts.push(ensurePeriod(escapeHtml(d.containerTitle)));
  const acc = accessedHuman(d.accessedDate);
  if (d.url) {
    parts.push(`Available at: ${escapeHtml(d.url)}`);
    if (acc) parts.push(`(Accessed: ${acc}).`);
    else parts[parts.length - 1] += ".";
  }
  return parts.join(" ");
}
