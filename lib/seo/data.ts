import type { StyleId, SourceType } from "@/lib/citation/types";

export interface StyleEntry {
  id: StyleId;
  label: string;
  edition: string;
  editionSlug?: string; // e.g. "7th-edition"
  blurb: string;
}

export const STYLES: StyleEntry[] = [
  {
    id: "apa",
    label: "APA",
    edition: "7th edition",
    editionSlug: "7th-edition",
    blurb:
      "APA (American Psychological Association) 7th edition is the standard in psychology, education, nursing and the social sciences. It uses author-date in-text citations and a reference list.",
  },
  {
    id: "mla",
    label: "MLA",
    edition: "9th edition",
    editionSlug: "9th-edition",
    blurb:
      "MLA (Modern Language Association) 9th edition is used across the humanities, especially literature and languages. It uses author-page in-text citations and a Works Cited list built from a container model.",
  },
  {
    id: "chicago",
    label: "Chicago",
    edition: "17th edition",
    editionSlug: "17th-edition",
    blurb:
      "Chicago 17th edition is common in history, the arts and publishing. This generator produces bibliography-style entries for the notes-bibliography system.",
  },
  {
    id: "harvard",
    label: "Harvard",
    edition: "",
    blurb:
      "Harvard referencing (Cite Them Right) is widely used in UK and Australian universities across many disciplines. It uses author-date in-text citations and a reference list.",
  },
  {
    id: "ieee",
    label: "IEEE",
    edition: "",
    blurb:
      "IEEE style is the standard in engineering, computer science and electronics. It uses bracketed numeric in-text citations [1] and a numbered reference list.",
  },
  {
    id: "vancouver",
    label: "Vancouver",
    edition: "",
    blurb:
      "Vancouver style is used in medicine and the health sciences. It uses numbered in-text citations and a numbered reference list following ICMJE rules.",
  },
];

export interface SourceEntry {
  id: SourceType;
  label: string;
  slug: string;
  example: string;
}

export const SOURCE_TYPES: SourceEntry[] = [
  { id: "website", label: "website", slug: "website", example: "a blog post, news page or organisation page" },
  { id: "journal", label: "journal article", slug: "journal-article", example: "a peer-reviewed academic article, ideally with a DOI" },
  { id: "book", label: "book", slug: "book", example: "a printed or e-book, ideally with an ISBN" },
  { id: "newspaper", label: "newspaper article", slug: "newspaper-article", example: "an article from a print or online newspaper" },
  { id: "video", label: "online video", slug: "online-video", example: "a YouTube video or other streamed clip" },
  { id: "report", label: "report", slug: "report", example: "a government, NGO or company report" },
];

export interface AltEntry {
  slug: string;
  competitor: string;
  pain: string;
}

export const ALTERNATIVES: AltEntry[] = [
  { slug: "easybib-alternative", competitor: "EasyBib", pain: "EasyBib paywalls everything beyond MLA and shows ads on every page." },
  { slug: "citation-machine-alternative", competitor: "Citation Machine", pain: "Citation Machine pushes a paid subscription and a grammar upsell before you can copy a citation." },
  { slug: "bibme-alternative", competitor: "BibMe", pain: "BibMe locks most styles behind BibMe Plus and is cluttered with ads." },
  { slug: "scribbr-alternative", competitor: "Scribbr", pain: "Scribbr is excellent but funnels you toward paid editing services." },
  { slug: "mybib-alternative", competitor: "MyBib", pain: "MyBib is clean but has no way to catch dead links in your sources." },
];

export interface GuideEntry {
  slug: string;
  what: string;
  sourceType: SourceType;
  lookup: "url" | "doi" | "isbn";
}

export const GUIDES: GuideEntry[] = [
  { slug: "website", what: "a website", sourceType: "website", lookup: "url" },
  { slug: "youtube-video", what: "a YouTube video", sourceType: "video", lookup: "url" },
  { slug: "journal-article", what: "a journal article", sourceType: "journal", lookup: "doi" },
  { slug: "book", what: "a book", sourceType: "book", lookup: "isbn" },
  { slug: "chatgpt", what: "ChatGPT", sourceType: "website", lookup: "url" },
  { slug: "podcast", what: "a podcast episode", sourceType: "video", lookup: "url" },
  { slug: "tweet", what: "a tweet (X post)", sourceType: "website", lookup: "url" },
  { slug: "government-website", what: "a government website", sourceType: "website", lookup: "url" },
];

export const STYLE_BY_ID = Object.fromEntries(STYLES.map((s) => [s.id, s]));
export const SOURCE_BY_SLUG = Object.fromEntries(
  SOURCE_TYPES.map((s) => [s.slug, s])
);

export function styleFromGeneratorSlug(slug: string): {
  style: StyleEntry;
  isEdition: boolean;
} | null {
  for (const s of STYLES) {
    if (slug === `${s.id}-citation-generator`)
      return { style: s, isEdition: false };
    if (s.editionSlug && slug === `${s.id}-${s.editionSlug}-citation-generator`)
      return { style: s, isEdition: true };
  }
  return null;
}
