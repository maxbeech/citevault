"use client";

import { useState } from "react";
import type { CitationData, StyleId } from "@/lib/citation/types";
import { STYLE_META } from "@/lib/citation/types";
import { renderCitation } from "@/lib/citation";
import { toBibtex, toRis } from "@/lib/citation/bibtex";

interface LinkRot {
  alive: boolean | null;
  archived: boolean;
  archivedUrl?: string;
  archivedDate?: string;
}

export default function OutputPanel({
  data,
  style,
  linkRot,
  onSave,
}: {
  data: CitationData;
  style: StyleId;
  linkRot: LinkRot | null;
  onSave: () => void;
}) {
  const [copied, setCopied] = useState<string>("");
  const rendered = renderCitation(style, data);

  function copy(text: string, label: string) {
    navigator.clipboard?.writeText(text).then(() => {
      setCopied(label);
      setTimeout(() => setCopied(""), 1800);
    });
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wide text-brand-600">
          {STYLE_META[style].label} {STYLE_META[style].edition}
        </span>
        <button
          onClick={onSave}
          className="text-xs font-medium text-slate-500 hover:text-brand-600"
        >
          + Save to list
        </button>
      </div>

      <p
        className="rounded-lg bg-slate-50 p-4 text-[15px] leading-relaxed text-ink"
        style={{ paddingLeft: "2.5rem", textIndent: "-1.5rem" }}
        dangerouslySetInnerHTML={{ __html: rendered.html }}
      />

      {linkRot && data.url && (
        <div className="mt-3 text-sm">
          {linkRot.alive === false ? (
            <p className="rounded-md bg-red-50 px-3 py-2 text-red-700">
              ⚠ This URL appears to be dead (link rot).{" "}
              {linkRot.archived && linkRot.archivedUrl ? (
                <>
                  Last archived {linkRot.archivedDate}.{" "}
                  <a
                    className="font-semibold underline"
                    href={linkRot.archivedUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Use the archived snapshot
                  </a>
                  .
                </>
              ) : (
                "No Wayback Machine snapshot found."
              )}
            </p>
          ) : linkRot.alive ? (
            <p className="rounded-md bg-green-50 px-3 py-2 text-green-700">
              ✓ Source URL is live
              {linkRot.archived && linkRot.archivedDate
                ? ` · archived ${linkRot.archivedDate}`
                : ""}
              .
            </p>
          ) : null}
        </div>
      )}

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          onClick={() => copy(rendered.plain, "text")}
          className="rounded-lg bg-brand-600 px-3 py-1.5 text-sm font-semibold text-white hover:bg-brand-700"
        >
          {copied === "text" ? "Copied!" : "Copy citation"}
        </button>
        <button
          onClick={() => copy(toBibtex(data), "bibtex")}
          className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          {copied === "bibtex" ? "Copied!" : "BibTeX"}
        </button>
        <button
          onClick={() => copy(toRis(data), "ris")}
          className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          {copied === "ris" ? "Copied!" : "RIS"}
        </button>
      </div>
    </div>
  );
}
