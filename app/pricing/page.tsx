import Link from "next/link";
import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { faqLd } from "@/lib/jsonld";
import Faq from "@/components/Faq";

export const metadata: Metadata = {
  title: "Pricing — free citations, optional Pro",
  description:
    "CitaVault is free for unlimited citations in six styles. Pro adds bulk export, unlimited saved bibliographies and priority link-rot checks.",
  alternates: { canonical: "/pricing" },
};

const TIERS = [
  {
    name: "Free",
    price: "$0",
    note: "forever",
    features: [
      "All six citation styles",
      "URL, DOI and ISBN auto-fill",
      "Link-rot detection",
      "Copy as text, BibTeX, RIS",
      "Save up to 50 citations in your browser",
    ],
    cta: "Start citing",
    highlight: false,
  },
  {
    name: "Pro",
    price: "$5",
    note: "per month ($39/yr)",
    features: [
      "Everything in Free",
      "Unlimited saved bibliographies",
      "Bulk export a whole reference list",
      "Word (.docx) export",
      "Priority Wayback link-rot checks",
    ],
    cta: "Go Pro",
    highlight: true,
  },
];

const FAQ = [
  {
    q: "Is the citation tool really free?",
    a: "Yes. Every citation style and link-rot detection are free with no account. Pro only adds bulk and convenience features.",
  },
  {
    q: "What happens if Pro is not enabled yet?",
    a: "Pro billing is env-gated. If checkout is not configured, Pro endpoints return a clear upgrade message instead of charging you.",
  },
];

export default function PricingPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <JsonLd data={faqLd(FAQ)} />
      <h1 className="text-center text-3xl font-bold text-ink">Simple pricing</h1>
      <p className="mt-2 text-center text-slate-600">
        The core citation generator is free. Pro is for power users with long
        reference lists.
      </p>
      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {TIERS.map((t) => (
          <div
            key={t.name}
            className={`rounded-2xl border p-6 ${
              t.highlight
                ? "border-brand-500 bg-white shadow-lg ring-1 ring-brand-500"
                : "border-slate-200 bg-white"
            }`}
          >
            <h2 className="text-lg font-semibold text-ink">{t.name}</h2>
            <p className="mt-2">
              <span className="text-3xl font-bold text-ink">{t.price}</span>{" "}
              <span className="text-sm text-slate-500">{t.note}</span>
            </p>
            <ul className="mt-4 space-y-2 text-sm text-slate-700">
              {t.features.map((f) => (
                <li key={f} className="flex gap-2">
                  <span className="text-brand-600">✓</span>
                  {f}
                </li>
              ))}
            </ul>
            <Link
              href="/#generator"
              className={`mt-6 block rounded-lg px-4 py-2 text-center text-sm font-semibold ${
                t.highlight
                  ? "bg-brand-600 text-white hover:bg-brand-700"
                  : "border border-slate-300 text-slate-700 hover:bg-slate-50"
              }`}
            >
              {t.cta}
            </Link>
          </div>
        ))}
      </div>
      <Faq items={FAQ} title="Pricing FAQ" />
    </div>
  );
}
