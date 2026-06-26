import type { CitationData } from "../types";
import { initials, italic, escapeHtml, ensurePeriod, accessedHuman } from "../helpers";

function ieeeName(family: string, given: string): string {
  const init = initials(given);
  return init ? `${init} ${family}` : family;
}

function authorList(d: CitationData): string {
  const a = d.authors.filter((x) => x.family);
  if (a.length === 0) return "";
  const names = a.map((x) => ieeeName(x.family, x.given));
  if (names.length === 1) return names[0];
  if (names.length <= 6) {
    const last = names.pop();
    return names.join(", ") + " and " + last;
  }
  return names[0] + " et al.";
}

/** IEEE reference style. */
export function ieee(d: CitationData): string {
  const parts: string[] = [];
  const authors = authorList(d);
  if (authors) parts.push(ensurePeriod(authors));

  if (d.sourceType === "book") {
    let t = italic(d.title);
    if (d.edition) t += `, ${escapeHtml(d.edition)} ed`;
    parts.push(ensurePeriod(t));
    let pub = "";
    if (d.publisher) pub += escapeHtml(d.publisher);
    if (d.year) pub += pub ? `, ${d.year}` : d.year;
    if (pub) parts.push(ensurePeriod(pub));
    return parts.join(" ");
  }

  if (d.sourceType === "journal") {
    parts.push(ensurePeriod(`&ldquo;${escapeHtml(d.title)},&rdquo;`).replace(/\.$/, ""));
    let src = "";
    if (d.containerTitle) src += italic(d.containerTitle);
    if (d.volume) src += `, vol. ${escapeHtml(d.volume)}`;
    if (d.issue) src += `, no. ${escapeHtml(d.issue)}`;
    if (d.pages) src += `, pp. ${escapeHtml(d.pages)}`;
    if (d.year) src += `, ${d.year}`;
    parts.push(ensurePeriod(src));
    if (d.doi) parts.push(`doi: ${escapeHtml(d.doi)}.`);
    return parts.join(" ");
  }

  // website / newspaper / video / report
  let title = `&ldquo;${escapeHtml(d.title)},&rdquo;`;
  parts.push(title);
  if (d.containerTitle) parts.push(ensurePeriod(italic(d.containerTitle)));
  if (d.year) parts.push(ensurePeriod(d.year));
  const acc = accessedHuman(d.accessedDate);
  if (acc) parts.push(`Accessed: ${acc}.`);
  if (d.url) parts.push(`[Online]. Available: ${escapeHtml(d.url)}`);
  return parts.join(" ");
}
