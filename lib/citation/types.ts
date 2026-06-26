export type SourceType =
  | "website"
  | "book"
  | "journal"
  | "newspaper"
  | "video"
  | "report";

export type StyleId =
  | "apa"
  | "mla"
  | "chicago"
  | "harvard"
  | "ieee"
  | "vancouver";

export interface Author {
  family: string;
  given: string;
}

export interface CitationData {
  sourceType: SourceType;
  authors: Author[];
  title: string;
  /** Journal name, website name, newspaper, or book (for a chapter). */
  containerTitle?: string;
  publisher?: string;
  year?: string;
  month?: string; // numeric "1".."12" or name
  day?: string;
  volume?: string;
  issue?: string;
  pages?: string;
  doi?: string;
  url?: string;
  /** ISO yyyy-mm-dd of access. */
  accessedDate?: string;
  edition?: string;
  isbn?: string;
}

/** A rendered citation: plain text for copy, html for display (italics etc.). */
export interface RenderedCitation {
  style: StyleId;
  plain: string;
  html: string;
}

export const STYLE_META: Record<
  StyleId,
  { label: string; edition: string; short: string }
> = {
  apa: { label: "APA", edition: "7th edition", short: "APA 7" },
  mla: { label: "MLA", edition: "9th edition", short: "MLA 9" },
  chicago: { label: "Chicago", edition: "17th edition", short: "Chicago 17" },
  harvard: { label: "Harvard", edition: "", short: "Harvard" },
  ieee: { label: "IEEE", edition: "", short: "IEEE" },
  vancouver: { label: "Vancouver", edition: "", short: "Vancouver" },
};

export const SOURCE_META: Record<
  SourceType,
  { label: string; plural: string }
> = {
  website: { label: "Website", plural: "websites" },
  book: { label: "Book", plural: "books" },
  journal: { label: "Journal article", plural: "journal articles" },
  newspaper: { label: "Newspaper article", plural: "newspaper articles" },
  video: { label: "Online video", plural: "online videos" },
  report: { label: "Report", plural: "reports" },
};
