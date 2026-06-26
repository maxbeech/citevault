import Link from "next/link";
import Generator from "@/components/generator/Generator";
import Faq from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import { softwareAppLd, faqLd, breadcrumbLd } from "@/lib/jsonld";
import type { QA } from "@/lib/jsonld";
import type { AltEntry } from "@/lib/seo/data";
import { STYLES } from "@/lib/seo/data";

export default function AltLanding({ alt }: { alt: AltEntry }) {
  const faq: QA[] = [
    {
      q: `Is CitaVault a free ${alt.competitor} alternative?`,
      a: `Yes. CitaVault generates APA, MLA, Chicago, Harvard, IEEE and Vancouver citations for free with no account and no ads on the tool — and unlike ${alt.competitor}, it flags dead source links using the Wayback Machine.`,
    },
    {
      q: `Why switch from ${alt.competitor}?`,
      a: alt.pain + " CitaVault keeps every style free and adds link-rot detection so your bibliography never points to a broken page.",
    },
    {
      q: "Can I export to Word, LaTeX or Zotero?",
      a: "Yes — copy a citation as plain text for Word or Google Docs, or as BibTeX / RIS for LaTeX, Zotero and Mendeley.",
    },
  ];

  return (
    <>
      <JsonLd
        data={[
          softwareAppLd(),
          faqLd(faq),
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: `${alt.competitor} alternative`, path: `/${alt.slug}` },
          ]),
        ]}
      />

      <section className="border-b border-slate-200 bg-gradient-to-b from-brand-50 to-slate-50">
        <div className="mx-auto max-w-5xl px-4 py-10 text-center">
          <h1 className="mx-auto max-w-3xl text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            A free {alt.competitor} alternative with link-rot detection
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-slate-600">
            {alt.pain} CitaVault is a clean, free, no-account citation generator
            that supports six styles and checks your sources for dead links.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-8">
        <Generator />
      </section>

      <section className="prose-cite mx-auto max-w-3xl px-4 py-6">
        <h2>How CitaVault compares to {alt.competitor}</h2>
        <ul>
          <li>Six citation styles free — no style is paywalled.</li>
          <li>No ads on the citation tool and no forced account.</li>
          <li>Link-rot detection via the Internet Archive Wayback Machine.</li>
          <li>Export to text, BibTeX and RIS.</li>
        </ul>
        <h3>Pick your citation style</h3>
        <ul>
          {STYLES.map((s) => (
            <li key={s.id}>
              <Link href={`/${s.id}-citation-generator`}>
                {s.label} citation generator
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <Faq items={faq} title={`${alt.competitor} alternative — FAQ`} />
    </>
  );
}
