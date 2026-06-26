"use client";

import type { CitationData, SourceType, Author } from "@/lib/citation/types";
import { SOURCE_META } from "@/lib/citation/types";

const SOURCE_TYPES = Object.keys(SOURCE_META) as SourceType[];

function Field({
  label,
  value,
  onChange,
  placeholder,
  half,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  half?: boolean;
}) {
  return (
    <label className={half ? "block" : "col-span-2 block"}>
      <span className="mb-1 block text-xs font-medium text-slate-600">
        {label}
      </span>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
      />
    </label>
  );
}

export default function CitationForm({
  data,
  onChange,
}: {
  data: CitationData;
  onChange: (d: CitationData) => void;
}) {
  const set = (patch: Partial<CitationData>) => onChange({ ...data, ...patch });

  const setAuthor = (i: number, patch: Partial<Author>) => {
    const authors = data.authors.map((a, idx) =>
      idx === i ? { ...a, ...patch } : a
    );
    set({ authors });
  };

  return (
    <div className="space-y-4">
      <div>
        <span className="mb-1 block text-xs font-medium text-slate-600">
          Source type
        </span>
        <div className="flex flex-wrap gap-2">
          {SOURCE_TYPES.map((t) => (
            <button
              key={t}
              onClick={() => set({ sourceType: t })}
              className={`rounded-full px-3 py-1 text-sm ${
                data.sourceType === t
                  ? "bg-brand-600 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {SOURCE_META[t].label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <span className="mb-1 block text-xs font-medium text-slate-600">
          Authors
        </span>
        <div className="space-y-2">
          {data.authors.map((a, i) => (
            <div key={i} className="flex gap-2">
              <input
                value={a.given}
                onChange={(e) => setAuthor(i, { given: e.target.value })}
                placeholder="First / given name"
                className="w-1/2 rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
              <input
                value={a.family}
                onChange={(e) => setAuthor(i, { family: e.target.value })}
                placeholder="Last / family name"
                className="w-1/2 rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
              {data.authors.length > 1 && (
                <button
                  onClick={() =>
                    set({ authors: data.authors.filter((_, x) => x !== i) })
                  }
                  className="px-2 text-slate-400 hover:text-red-500"
                  aria-label="Remove author"
                >
                  ×
                </button>
              )}
            </div>
          ))}
        </div>
        <button
          onClick={() =>
            set({ authors: [...data.authors, { family: "", given: "" }] })
          }
          className="mt-2 text-xs font-medium text-brand-600 hover:text-brand-700"
        >
          + Add author
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Field
          label="Title"
          value={data.title}
          onChange={(v) => set({ title: v })}
          placeholder="Title of the work"
        />
        <Field
          label={
            data.sourceType === "journal"
              ? "Journal name"
              : data.sourceType === "book"
              ? "Publisher"
              : "Website / publisher"
          }
          value={
            data.sourceType === "book"
              ? data.publisher || ""
              : data.containerTitle || ""
          }
          onChange={(v) =>
            data.sourceType === "book"
              ? set({ publisher: v })
              : set({ containerTitle: v, publisher: v })
          }
        />
        <Field half label="Year" value={data.year || ""} onChange={(v) => set({ year: v })} placeholder="2026" />
        <Field half label="Month" value={data.month || ""} onChange={(v) => set({ month: v })} placeholder="6" />
        {data.sourceType === "journal" && (
          <>
            <Field half label="Volume" value={data.volume || ""} onChange={(v) => set({ volume: v })} />
            <Field half label="Issue" value={data.issue || ""} onChange={(v) => set({ issue: v })} />
            <Field half label="Pages" value={data.pages || ""} onChange={(v) => set({ pages: v })} placeholder="120-138" />
            <Field half label="DOI" value={data.doi || ""} onChange={(v) => set({ doi: v })} />
          </>
        )}
        <Field
          label="URL"
          value={data.url || ""}
          onChange={(v) => set({ url: v })}
          placeholder="https://..."
        />
      </div>
    </div>
  );
}
