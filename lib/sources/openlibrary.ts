import type { CitationData } from "../citation/types";

const UA = "CitaVault/1.0 (https://citevault.vercel.app)";

function splitName(name: string): { family: string; given: string } {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return { family: parts[0], given: "" };
  const family = parts.pop() as string;
  return { family, given: parts.join(" ") };
}

export async function fromIsbn(isbn: string): Promise<CitationData | null> {
  const clean = isbn.replace(/[^0-9Xx]/g, "");
  if (!clean) return null;
  const res = await fetch(
    `https://openlibrary.org/api/books?bibkeys=ISBN:${clean}&format=json&jscmd=data`,
    { headers: { "User-Agent": UA }, cache: "no-store" }
  );
  if (!res.ok) return null;
  const json = await res.json();
  const b = json[`ISBN:${clean}`];
  if (!b) return null;

  const authors = (b.authors || []).map((a: { name: string }) => splitName(a.name));
  const year = (b.publish_date || "").match(/\d{4}/)?.[0] || "";
  const publisher = (b.publishers || [])[0]?.name || "";

  return {
    sourceType: "book",
    authors,
    title: b.title || "",
    publisher,
    year,
    isbn: clean,
    url: b.url || "",
  };
}
