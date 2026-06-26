import Link from "next/link";
import type { Metadata } from "next";
import { STYLES, SOURCE_TYPES } from "@/lib/seo/data";

export const metadata: Metadata = {
  title: "All citation styles — APA, MLA, Chicago, Harvard, IEEE, Vancouver",
  description:
    "Free citation generators for every major style. Pick APA, MLA, Chicago, Harvard, IEEE or Vancouver and cite any source type.",
  alternates: { canonical: "/styles" },
};

export default function StylesPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-bold text-ink">Citation styles</h1>
      <p className="mt-2 text-slate-600">
        Choose a style to open its free generator, or jump straight to a source
        type.
      </p>
      <div className="mt-8 space-y-6">
        {STYLES.map((s) => (
          <div key={s.id} className="rounded-xl border border-slate-200 bg-white p-5">
            <Link
              href={`/${s.id}-citation-generator`}
              className="text-lg font-semibold text-brand-600 hover:text-brand-700"
            >
              {s.label} {s.edition} citation generator
            </Link>
            <p className="mt-1 text-sm text-slate-600">{s.blurb}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {SOURCE_TYPES.map((src) => (
                <Link
                  key={src.slug}
                  href={`/${s.id}-citation-generator/${src.slug}`}
                  className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-700 hover:bg-slate-200"
                >
                  {src.label}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
