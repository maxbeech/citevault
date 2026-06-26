import type { CitationData } from "../types";
import {
  invertedFull,
  naturalFull,
  italic,
  escapeHtml,
  ensurePeriod,
  monthName,
  accessedHuman,
} from "../helpers";

function authorList(d: CitationData): string {
  const a = d.authors.filter((x) => x.family);
  if (a.length === 0) return "";
  if (a.length === 1) return invertedFull(a[0]);
  if (a.length <= 3) {
    const rest = a.slice(1).map(naturalFull);
    const last = rest.pop();
    const joined = rest.length ? rest.join(", ") + ", and " + last : "and " + last;
    return `${invertedFull(a[0])}, ${joined}`;
  }
  return `${invertedFull(a[0])}, et al`;
}

function fullDate(d: CitationData): string {
  const mn = monthName(d.month);
  if (mn && d.day && d.year) return `${mn} ${d.day}, ${d.year}`;
  if (mn && d.year) return `${mn} ${d.year}`;
  return d.year || "";
}

/** Chicago 17th edition (notes-bibliography, bibliography entry). */
export function chicago(d: CitationData): string {
  const parts: string[] = [];
  const authors = authorList(d);
  if (authors) parts.push(ensurePeriod(authors));

  if (d.sourceType === "book") {
    let t = italic(d.title);
    if (d.edition) t += `. ${escapeHtml(d.edition)} ed`;
    parts.push(ensurePeriod(t));
    const place = d.publisher ? escapeHtml(d.publisher) : "";
    if (place && d.year) parts.push(ensurePeriod(`${place}, ${d.year}`));
    else if (place) parts.push(ensurePeriod(place));
    else if (d.year) parts.push(ensurePeriod(d.year));
    return parts.join(" ");
  }

  if (d.sourceType === "journal") {
    parts.push(ensurePeriod(`&ldquo;${escapeHtml(d.title)}&rdquo;`));
    let src = "";
    if (d.containerTitle) src += italic(d.containerTitle);
    if (d.volume) src += ` ${escapeHtml(d.volume)}`;
    if (d.issue) src += `, no. ${escapeHtml(d.issue)}`;
    if (d.year) src += ` (${d.year})`;
    if (d.pages) src += `: ${escapeHtml(d.pages)}`;
    parts.push(ensurePeriod(src));
    if (d.doi) parts.push(`https://doi.org/${escapeHtml(d.doi)}.`);
    else if (d.url) parts.push(ensurePeriod(escapeHtml(d.url)));
    return parts.join(" ");
  }

  // website / newspaper / video / report
  parts.push(ensurePeriod(`&ldquo;${escapeHtml(d.title)}&rdquo;`));
  if (d.containerTitle) parts.push(ensurePeriod(italic(d.containerTitle)));
  const fd = fullDate(d);
  if (fd) parts.push(ensurePeriod(fd));
  const acc = accessedHuman(d.accessedDate);
  if (acc) parts.push(`Accessed ${acc}.`);
  if (d.url) parts.push(ensurePeriod(escapeHtml(d.url)));
  return parts.join(" ");
}
