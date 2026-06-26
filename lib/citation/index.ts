import type { CitationData, RenderedCitation, StyleId } from "./types";
import { apa } from "./formats/apa";
import { mla } from "./formats/mla";
import { chicago } from "./formats/chicago";
import { harvard } from "./formats/harvard";
import { ieee } from "./formats/ieee";
import { vancouver } from "./formats/vancouver";

const FORMATTERS: Record<StyleId, (d: CitationData) => string> = {
  apa,
  mla,
  chicago,
  harvard,
  ieee,
  vancouver,
};

/** Convert formatter HTML output to clean copy-ready plain text. */
export function htmlToPlain(html: string): string {
  return html
    .replace(/<\/?em>/g, "")
    .replace(/&ldquo;|&rdquo;/g, '"')
    .replace(/&lsquo;|&rsquo;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim();
}

export function renderCitation(
  style: StyleId,
  data: CitationData
): RenderedCitation {
  const html = FORMATTERS[style](data).replace(/\s+/g, " ").trim();
  return { style, html, plain: htmlToPlain(html) };
}

export function renderAllStyles(data: CitationData): RenderedCitation[] {
  return (Object.keys(FORMATTERS) as StyleId[]).map((s) =>
    renderCitation(s, data)
  );
}

export * from "./types";
export * from "./bibtex";
