import Link from "next/link";
import type { Metadata } from "next";
import { GUIDES, ALTERNATIVES } from "@/lib/seo/data";

export const metadata: Metadata = {
  title: "How-to-cite guides — websites, videos, books and more",
  description:
    "Step-by-step guides for citing websites, YouTube videos, journal articles, books, ChatGPT and more in every major citation style.",
  alternates: { canonical: "/guides" },
};

export default function GuidesPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-bold text-ink">How-to-cite guides</h1>
      <p className="mt-2 text-slate-600">
        Learn how to cite any source type in APA, MLA, Chicago, Harvard, IEEE and
        Vancouver.
      </p>
      <ul className="mt-8 grid gap-3 sm:grid-cols-2">
        {GUIDES.map((g) => (
          <li key={g.slug}>
            <Link
              href={`/how-to-cite/${g.slug}`}
              className="block rounded-lg border border-slate-200 bg-white p-4 font-medium text-brand-600 hover:bg-slate-50"
            >
              How to cite {g.what}
            </Link>
          </li>
        ))}
      </ul>

      <h2 className="mt-12 text-2xl font-bold text-ink">Switching tools?</h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {ALTERNATIVES.map((a) => (
          <li key={a.slug}>
            <Link
              href={`/${a.slug}`}
              className="block rounded-lg border border-slate-200 bg-white p-4 font-medium text-brand-600 hover:bg-slate-50"
            >
              Free {a.competitor} alternative
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
