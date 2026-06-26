import type { CitationData } from "../citation/types";

const UA = "CitaVault/1.0 (https://citevault.vercel.app; citation generator)";

export async function fromDoi(doi: string): Promise<CitationData | null> {
  const clean = doi.trim().replace(/^https?:\/\/(dx\.)?doi\.org\//i, "");
  if (!clean) return null;
  const res = await fetch(
    `https://api.crossref.org/works/${encodeURIComponent(clean)}`,
    { headers: { "User-Agent": UA, Accept: "application/json" }, cache: "no-store" }
  );
  if (!res.ok) return null;
  const json = await res.json();
  const m = json.message;
  if (!m) return null;

  const authors = (m.author || []).map((a: { family?: string; given?: string }) => ({
    family: a.family || "",
    given: a.given || "",
  }));
  const issued = m.issued?.["date-parts"]?.[0] || [];
  const type = m.type === "book" || m.type === "monograph" ? "book" : "journal";

  return {
    sourceType: type,
    authors,
    title: Array.isArray(m.title) ? m.title[0] : m.title || "",
    containerTitle: Array.isArray(m["container-title"])
      ? m["container-title"][0]
      : m["container-title"] || "",
    publisher: m.publisher || "",
    year: issued[0] ? String(issued[0]) : "",
    month: issued[1] ? String(issued[1]) : "",
    day: issued[2] ? String(issued[2]) : "",
    volume: m.volume || "",
    issue: m.issue || "",
    pages: m.page || "",
    doi: clean,
    url: m.URL || "",
  };
}
