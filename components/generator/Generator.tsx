"use client";

import { useEffect, useState } from "react";
import type { CitationData, StyleId } from "@/lib/citation/types";
import { STYLE_META } from "@/lib/citation/types";
import { renderCitation } from "@/lib/citation";
import CitationForm from "./CitationForm";
import OutputPanel from "./OutputPanel";

const STYLE_IDS = Object.keys(STYLE_META) as StyleId[];
const TODAY = new Date().toISOString().slice(0, 10);

const EMPTY: CitationData = {
  sourceType: "website",
  authors: [{ family: "", given: "" }],
  title: "",
  accessedDate: TODAY,
};

interface LinkRot {
  alive: boolean | null;
  archived: boolean;
  archivedUrl?: string;
  archivedDate?: string;
}

export default function Generator({
  initialStyle = "apa",
  initialSource,
}: {
  initialStyle?: StyleId;
  initialSource?: CitationData["sourceType"];
}) {
  const [data, setData] = useState<CitationData>({
    ...EMPTY,
    sourceType: initialSource || "website",
  });
  const [style, setStyle] = useState<StyleId>(initialStyle);
  const [lookup, setLookup] = useState("");
  const [lookupType, setLookupType] = useState<"url" | "doi" | "isbn">("url");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [linkRot, setLinkRot] = useState<LinkRot | null>(null);
  const [saved, setSaved] = useState<{ id: string; html: string; plain: string }[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("citevault:saved");
      if (raw) setSaved(JSON.parse(raw));
    } catch {}
  }, []);

  function persist(next: typeof saved) {
    setSaved(next);
    try {
      localStorage.setItem("citevault:saved", JSON.stringify(next.slice(0, 200)));
    } catch {}
  }

  async function autofill() {
    if (!lookup.trim()) return;
    setLoading(true);
    setError("");
    setLinkRot(null);
    try {
      const res = await fetch(
        `/api/cite?type=${lookupType}&value=${encodeURIComponent(lookup)}`
      );
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || "Lookup failed.");
      } else {
        setData({ ...EMPTY, ...json.data, accessedDate: TODAY });
        if (json.data.url) checkRot(json.data.url);
      }
    } catch {
      setError("Network error. Enter details manually below.");
    } finally {
      setLoading(false);
    }
  }

  async function checkRot(url: string) {
    try {
      const res = await fetch(`/api/linkrot?url=${encodeURIComponent(url)}`);
      if (res.ok) setLinkRot(await res.json());
    } catch {}
  }

  function save() {
    const r = renderCitation(style, data);
    if (!r.plain) return;
    persist([{ id: String(Date.now()), html: r.html, plain: r.plain }, ...saved]);
  }

  return (
    <div id="generator" className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-5">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="mb-1 text-base font-semibold text-ink">
            Auto-fill from a link, DOI or ISBN
          </h2>
          <p className="mb-3 text-xs text-slate-500">
            Paste a source and we will pull the details for you.
          </p>
          <div className="flex gap-2">
            <select
              value={lookupType}
              onChange={(e) => setLookupType(e.target.value as "url")}
              className="rounded-lg border border-slate-300 px-2 text-sm"
            >
              <option value="url">URL</option>
              <option value="doi">DOI</option>
              <option value="isbn">ISBN</option>
            </select>
            <input
              value={lookup}
              onChange={(e) => setLookup(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && autofill()}
              placeholder={
                lookupType === "doi"
                  ? "10.1038/nature12373"
                  : lookupType === "isbn"
                  ? "9780262033848"
                  : "https://example.com/article"
              }
              className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
            <button
              onClick={autofill}
              disabled={loading}
              className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700 disabled:opacity-60"
            >
              {loading ? "..." : "Auto-fill"}
            </button>
          </div>
          {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <CitationForm data={data} onChange={setData} />
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {STYLE_IDS.map((s) => (
            <button
              key={s}
              onClick={() => setStyle(s)}
              className={`rounded-lg px-3 py-1.5 text-sm font-medium ${
                style === s
                  ? "bg-ink text-white"
                  : "bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50"
              }`}
            >
              {STYLE_META[s].short}
            </button>
          ))}
        </div>

        <OutputPanel data={data} style={style} linkRot={linkRot} onSave={save} />

        {saved.length > 0 && (
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-ink">
                Your bibliography ({saved.length})
              </h3>
              <button
                onClick={() => persist([])}
                className="text-xs text-slate-400 hover:text-red-500"
              >
                Clear
              </button>
            </div>
            <ol className="space-y-3 text-sm text-slate-700">
              {saved.map((s) => (
                <li
                  key={s.id}
                  className="border-l-2 border-slate-200 pl-3"
                  dangerouslySetInnerHTML={{ __html: s.html }}
                />
              ))}
            </ol>
          </div>
        )}
      </div>
    </div>
  );
}
