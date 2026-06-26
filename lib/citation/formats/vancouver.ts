import type { CitationData } from "../types";
import { initials, escapeHtml, ensurePeriod, monthName, accessedHuman } from "../helpers";

function vanName(family: string, given: string): string {
  const init = initials(given).replace(/\./g, "");
  return init ? `${family} ${init}` : family;
}

function authorList(d: CitationData): string {
  const a = d.authors.filter((x) => x.family);
  if (a.length === 0) return "";
  const names = a.slice(0, 6).map((x) => vanName(x.family, x.given));
  let out = names.join(", ");
  if (a.length > 6) out += ", et al";
  return out;
}

/** Vancouver (ICMJE) style. */
export function vancouver(d: CitationData): string {
  const parts: string[] = [];
  const authors = authorList(d);
  if (authors) parts.push(ensurePeriod(authors));
  parts.push(ensurePeriod(escapeHtml(d.title)));

  if (d.sourceType === "book") {
    if (d.edition) parts.push(ensurePeriod(`${escapeHtml(d.edition)} ed`));
    let pub = "";
    if (d.publisher) pub += escapeHtml(d.publisher);
    if (d.year) pub += pub ? `; ${d.year}` : d.year;
    if (pub) parts.push(ensurePeriod(pub));
    return parts.join(" ");
  }

  if (d.sourceType === "journal") {
    let src = "";
    if (d.containerTitle) src += escapeHtml(d.containerTitle) + ".";
    if (d.year) src += ` ${d.year}`;
    if (d.volume) src += `;${escapeHtml(d.volume)}`;
    if (d.issue) src += `(${escapeHtml(d.issue)})`;
    if (d.pages) src += `:${escapeHtml(d.pages)}`;
    parts.push(ensurePeriod(src));
    if (d.doi) parts.push(`doi: ${escapeHtml(d.doi)}.`);
    return parts.join(" ");
  }

  // website / newspaper / video / report
  if (d.containerTitle) parts.push(`[Internet].`);
  let pub = "";
  if (d.publisher) pub += escapeHtml(d.publisher) + ";";
  const mn = monthName(d.month);
  if (d.year) pub += ` ${d.year}`;
  if (mn) pub += ` ${mn.slice(0, 3)}`;
  if (d.day) pub += ` ${d.day}`;
  if (pub) parts.push(ensurePeriod(pub));
  const acc = accessedHuman(d.accessedDate);
  if (acc) parts.push(`[cited ${acc}].`);
  if (d.url) parts.push(`Available from: ${escapeHtml(d.url)}`);
  return parts.join(" ");
}
