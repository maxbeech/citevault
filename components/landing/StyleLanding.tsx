import Link from "next/link";
import Generator from "@/components/generator/Generator";
import Faq from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import { softwareAppLd, faqLd, breadcrumbLd, howToLd } from "@/lib/jsonld";
import type { QA } from "@/lib/jsonld";
import type { StyleEntry, SourceEntry } from "@/lib/seo/data";
import { SOURCE_TYPES, STYLES } from "@/lib/seo/data";

export default function StyleLanding({
  style,
  source,
}: {
  style: StyleEntry;
  source?: SourceEntry;
}) {
  const styleName = `${style.label}${style.edition ? " " + style.edition : ""}`;
  const heading = source
    ? `${styleName} citation generator for a ${source.label}`
    : `${styleName} citation generator`;
  const path = source
    ? `/${style.id}-citation-generator/${source.slug}`
    : `/${style.id}-citation-generator`;

  const steps = [
    `Paste your ${source ? source.label : "source"}'s URL, DOI or ISBN into the auto-fill box, or type the details by hand.`,
    `CitaVault formats it in ${styleName} instantly and checks any web link against the Wayback Machine.`,
    "Copy the citation as text, BibTeX or RIS, or save it to your browser bibliography.",
  ];

  const faq: QA[] = [
    {
      q: `How do I cite ${source ? "a " + source.label : "a source"} in ${styleName}?`,
      a: `Enter the ${source ? source.label + "'s" : "source's"} details (author, title, year and ${source?.id === "journal" ? "journal, volume and pages" : "URL or publisher"}) above and CitaVault builds a ${styleName} reference for you. ${source ? "Example: " + source.example + "." : ""}`,
    },
    {
      q: `Is this ${style.label} citation generator free?`,
      a: `Yes — generating ${styleName} citations is free with no account and no ads on the tool. CitaVault also flags dead source links, which most free generators do not.`,
    },
    {
      q: `Does it check my ${source ? source.label : "source"} link for link rot?`,
      a: "Yes. Any URL you cite is checked for a live response and looked up in the Internet Archive Wayback Machine, so you can swap a dead link for an archived snapshot before you submit.",
    },
  ];

  return (
    <>
      <JsonLd
        data={[
          softwareAppLd(),
          faqLd(faq),
          howToLd(`How to cite in ${styleName}`, steps),
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: `${style.label} generator`, path: `/${style.id}-citation-generator` },
            ...(source ? [{ name: source.label, path }] : []),
          ]),
        ]}
      />

      <section className="border-b border-slate-200 bg-gradient-to-b from-brand-50 to-slate-50">
        <div className="mx-auto max-w-5xl px-4 py-10 text-center">
          <h1 className="mx-auto max-w-3xl text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {heading}
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-slate-600">{style.blurb}</p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-8">
        <Generator initialStyle={style.id} initialSource={source?.id} />
      </section>

      <section className="prose-cite mx-auto max-w-3xl px-4 py-6">
        <h2>How to cite {source ? `a ${source.label}` : "a source"} in {styleName}</h2>
        <ol className="mb-4 list-decimal space-y-1 pl-6 text-slate-700">
          {steps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>

        {!source && (
          <>
            <h3>Cite a specific source type in {style.label}</h3>
            <ul>
              {SOURCE_TYPES.map((s) => (
                <li key={s.slug}>
                  <Link href={`/${style.id}-citation-generator/${s.slug}`}>
                    {style.label} citation for a {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}

        <h3>Other citation styles</h3>
        <ul>
          {STYLES.filter((s) => s.id !== style.id).map((s) => (
            <li key={s.id}>
              <Link href={`/${s.id}-citation-generator`}>
                {s.label} citation generator
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <Faq items={faq} title={`${styleName} FAQ`} />
    </>
  );
}
