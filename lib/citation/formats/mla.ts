import type { CitationData } from "../types";
import {
  invertedFull,
  naturalFull,
  italic,
  escapeHtml,
  ensurePeriod,
  shortMonth,
  accessedHuman,
} from "../helpers";

function authorList(d: CitationData): string {
  const a = d.authors.filter((x) => x.family);
  if (a.length === 0) return "";
  if (a.length === 1) return invertedFull(a[0]);
  if (a.length === 2) return `${invertedFull(a[0])}, and ${naturalFull(a[1])}`;
  return `${invertedFull(a[0])}, et al`;
}

function pubDate(d: CitationData): string {
  const sm = shortMonth(d.month);
  if (d.day && sm && d.year) return `${d.day} ${sm} ${d.year}`;
  if (sm && d.year) return `${sm} ${d.year}`;
  return d.year || "";
}

/** MLA 9th edition. */
export function mla(d: CitationData): string {
  const parts: string[] = [];
  const authors = authorList(d);
  if (authors) parts.push(ensurePeriod(authors));

  if (d.sourceType === "book") {
    let t = italic(d.title);
    if (d.edition) t += `. ${escapeHtml(d.edition)} ed`;
    parts.push(ensurePeriod(t));
    if (d.publisher) parts.push(ensurePeriod(escapeHtml(d.publisher)));
    if (d.year) parts.push(ensurePeriod(d.year));
    return parts.join(" ");
  }

  if (d.sourceType === "journal") {
    parts.push(ensurePeriod(`&ldquo;${escapeHtml(d.title)}&rdquo;`));
    let src = "";
    if (d.containerTitle) src += italic(d.containerTitle);
    if (d.volume) src += `, vol. ${escapeHtml(d.volume)}`;
    if (d.issue) src += `, no. ${escapeHtml(d.issue)}`;
    if (d.year) src += `, ${d.year}`;
    if (d.pages) src += `, pp. ${escapeHtml(d.pages)}`;
    parts.push(ensurePeriod(src));
    if (d.doi) parts.push(ensurePeriod(`https://doi.org/${escapeHtml(d.doi)}`));
    else if (d.url) parts.push(ensurePeriod(escapeHtml(d.url)));
    return parts.join(" ");
  }

  // website / newspaper / video / report
  parts.push(ensurePeriod(`&ldquo;${escapeHtml(d.title)}&rdquo;`));
  if (d.containerTitle) parts.push(ensurePeriod(italic(d.containerTitle)));
  if (d.publisher && d.publisher !== d.containerTitle)
    parts.push(ensurePeriod(escapeHtml(d.publisher)));
  const pd = pubDate(d);
  if (pd) parts.push(ensurePeriod(pd));
  if (d.url) parts.push(ensurePeriod(escapeHtml(d.url.replace(/^https?:\/\//, ""))));
  const acc = accessedHuman(d.accessedDate);
  if (acc) parts.push(`Accessed ${acc}.`);
  return parts.join(" ");
}
