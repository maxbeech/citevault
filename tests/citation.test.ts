import { describe, it, expect } from "vitest";
import { renderCitation } from "@/lib/citation";
import { toBibtex, toRis } from "@/lib/citation/bibtex";
import type { CitationData } from "@/lib/citation/types";

const journal: CitationData = {
  sourceType: "journal",
  authors: [
    { family: "Smith", given: "Jane" },
    { family: "Doe", given: "John" },
  ],
  title: "Attention is all you need",
  containerTitle: "Journal of Machine Learning",
  year: "2023",
  volume: "12",
  issue: "4",
  pages: "100-118",
  doi: "10.1000/xyz123",
};

const website: CitationData = {
  sourceType: "website",
  authors: [{ family: "Brown", given: "Alex" }],
  title: "How citations work",
  containerTitle: "Example.com",
  publisher: "Example.com",
  year: "2026",
  month: "6",
  day: "20",
  url: "https://example.com/citations",
  accessedDate: "2026-06-26",
};

describe("APA formatter", () => {
  it("formats a journal article with author-date and DOI", () => {
    const r = renderCitation("apa", journal);
    expect(r.plain).toContain("Smith, J., & Doe, J.");
    expect(r.plain).toContain("(2023).");
    expect(r.plain).toContain("Attention is all you need.");
    expect(r.plain).toContain("https://doi.org/10.1000/xyz123");
  });

  it("italicises the journal title in HTML", () => {
    const r = renderCitation("apa", journal);
    expect(r.html).toContain("<em>Journal of Machine Learning</em>");
  });
});

describe("MLA formatter", () => {
  it("uses quoted title and Accessed date for a website", () => {
    const r = renderCitation("mla", website);
    expect(r.plain).toContain('"How citations work."');
    expect(r.plain).toContain("Accessed 26 June 2026");
  });
});

describe("IEEE + Vancouver", () => {
  it("IEEE puts initials before family name", () => {
    const r = renderCitation("ieee", journal);
    expect(r.plain).toContain("J. Smith");
  });
  it("Vancouver abbreviates without periods", () => {
    const r = renderCitation("vancouver", journal);
    expect(r.plain).toContain("Smith J");
  });
});

describe("all six styles render non-empty", () => {
  const styles = ["apa", "mla", "chicago", "harvard", "ieee", "vancouver"] as const;
  for (const s of styles) {
    it(`${s} produces output for a website`, () => {
      const r = renderCitation(s, website);
      expect(r.plain.length).toBeGreaterThan(10);
      expect(r.plain).not.toContain("undefined");
    });
  }
});

describe("exports", () => {
  it("BibTeX includes a key, title and doi", () => {
    const b = toBibtex(journal);
    expect(b).toMatch(/@article\{smith2023/);
    expect(b).toContain("title = {Attention is all you need}");
    expect(b).toContain("doi = {10.1000/xyz123}");
  });
  it("RIS has TY and ER markers", () => {
    const r = toRis(website);
    expect(r.startsWith("TY  - ELEC")).toBe(true);
    expect(r.trim().endsWith("ER  -")).toBe(true);
  });
});
