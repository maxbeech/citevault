import type { CitationData } from "../types";
import {
  invertedInitials,
  italic,
  escapeHtml,
  ensurePeriod,
  monthName,
  accessedApa,
} from "../helpers";

function authorList(d: CitationData): string {
  const a = d.authors.filter((x) => x.family);
  if (a.length === 0) return "";
  if (a.length === 1) return invertedInitials(a[0]);
  if (a.length <= 20) {
    const all = a.map(invertedInitials);
    const last = all.pop();
    return all.join(", ") + ", & " + last;
  }
  const first19 = a.slice(0, 19).map(invertedInitials).join(", ");
  const lastA = invertedInitials(a[a.length - 1]);
  return `${first19}, ... ${lastA}`;
}

function dateBlock(d: CitationData): string {
  if (!d.year) return "(n.d.)";
  const mn = monthName(d.month);
  if (d.sourceType === "website" || d.sourceType === "newspaper" || d.sourceType === "video") {
    if (mn && d.day) return `(${d.year}, ${mn} ${d.day})`;
    if (mn) return `(${d.year}, ${mn})`;
  }
  return `(${d.year})`;
}

/** APA 7th edition. */
export function apa(d: CitationData): string {
  const parts: string[] = [];
  const authors = authorList(d);
  if (authors) parts.push(ensurePeriod(authors));
  parts.push(dateBlock(d) + ".");

  if (d.sourceType === "journal") {
    parts.push(ensurePeriod(escapeHtml(d.title)));
    let src = "";
    if (d.containerTitle) src += italic(d.containerTitle);
    if (d.volume) src += `, ${italic(d.volume)}`;
    if (d.issue) src += `(${escapeHtml(d.issue)})`;
    if (d.pages) src += `, ${escapeHtml(d.pages)}`;
    if (src) parts.push(ensurePeriod(src));
    if (d.doi) parts.push(`https://doi.org/${escapeHtml(d.doi)}`);
    else if (d.url) parts.push(escapeHtml(d.url));
    return parts.join(" ");
  }

  if (d.sourceType === "book") {
    let t = italic(d.title);
    if (d.edition) t += ` (${escapeHtml(d.edition)} ed.)`;
    parts.push(ensurePeriod(t));
    if (d.publisher) parts.push(ensurePeriod(escapeHtml(d.publisher)));
    if (d.doi) parts.push(`https://doi.org/${escapeHtml(d.doi)}`);
    else if (d.url) parts.push(escapeHtml(d.url));
    return parts.join(" ");
  }

  // website / newspaper / video / report
  parts.push(ensurePeriod(italic(d.title)));
  if (d.containerTitle) parts.push(ensurePeriod(escapeHtml(d.containerTitle)));
  if (d.publisher && d.publisher !== d.containerTitle)
    parts.push(ensurePeriod(escapeHtml(d.publisher)));
  const acc = accessedApa(d.accessedDate);
  if (acc && d.sourceType === "website")
    parts.push(`Retrieved ${acc}, from`);
  if (d.url) parts.push(escapeHtml(d.url));
  else if (d.doi) parts.push(`https://doi.org/${escapeHtml(d.doi)}`);
  return parts.join(" ");
}
