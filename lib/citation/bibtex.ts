import type { CitationData } from "./types";

const TYPE_MAP: Record<string, string> = {
  website: "online",
  book: "book",
  journal: "article",
  newspaper: "article",
  video: "online",
  report: "techreport",
};

function citeKey(d: CitationData): string {
  const fam = (d.authors[0]?.family || "ref").replace(/[^a-zA-Z]/g, "");
  return `${fam}${d.year || "nd"}`.toLowerCase();
}

function authorsBib(d: CitationData): string {
  return d.authors
    .filter((a) => a.family)
    .map((a) => `${a.family}, ${a.given}`.trim())
    .join(" and ");
}

export function toBibtex(d: CitationData): string {
  const type = TYPE_MAP[d.sourceType] || "misc";
  const fields: [string, string | undefined][] = [
    ["author", authorsBib(d) || undefined],
    ["title", d.title],
    ["journal", d.sourceType === "journal" ? d.containerTitle : undefined],
    ["publisher", d.sourceType === "book" ? d.publisher : undefined],
    ["year", d.year],
    ["volume", d.volume],
    ["number", d.issue],
    ["pages", d.pages?.replace("-", "--")],
    ["doi", d.doi],
    ["url", d.url],
    ["note", d.containerTitle && d.sourceType !== "journal" ? d.containerTitle : undefined],
  ];
  const body = fields
    .filter(([, v]) => v)
    .map(([k, v]) => `  ${k} = {${v}}`)
    .join(",\n");
  return `@${type}{${citeKey(d)},\n${body}\n}`;
}

export function toRis(d: CitationData): string {
  const tyMap: Record<string, string> = {
    website: "ELEC",
    book: "BOOK",
    journal: "JOUR",
    newspaper: "NEWS",
    video: "VIDEO",
    report: "RPRT",
  };
  const lines: string[] = [`TY  - ${tyMap[d.sourceType] || "GEN"}`];
  d.authors.filter((a) => a.family).forEach((a) => {
    lines.push(`AU  - ${a.family}, ${a.given}`.trim());
  });
  lines.push(`TI  - ${d.title}`);
  if (d.containerTitle) lines.push(`T2  - ${d.containerTitle}`);
  if (d.year) lines.push(`PY  - ${d.year}`);
  if (d.volume) lines.push(`VL  - ${d.volume}`);
  if (d.issue) lines.push(`IS  - ${d.issue}`);
  if (d.publisher) lines.push(`PB  - ${d.publisher}`);
  if (d.doi) lines.push(`DO  - ${d.doi}`);
  if (d.url) lines.push(`UR  - ${d.url}`);
  lines.push("ER  - ");
  return lines.join("\n");
}
