import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import Generator from "@/components/generator/Generator";
import Faq from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import { softwareAppLd, faqLd, howToLd, breadcrumbLd } from "@/lib/jsonld";
import type { QA } from "@/lib/jsonld";
import { GUIDES, STYLES } from "@/lib/seo/data";

export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.map((g) => ({ guide: g.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { guide: string };
}): Metadata {
  const g = GUIDES.find((x) => x.slug === params.guide);
  if (!g) return {};
  return {
    title: `How to Cite ${g.what} in APA, MLA & Chicago`,
    description: `Learn how to cite ${g.what} in APA, MLA, Chicago, Harvard, IEEE and Vancouver. Free generator with auto-fill and link-rot detection.`,
    alternates: { canonical: `/how-to-cite/${g.slug}` },
  };
}

export default function GuidePage({
  params,
}: {
  params: { guide: string };
}) {
  const g = GUIDES.find((x) => x.slug === params.guide);
  if (!g) notFound();

  const steps = [
    `Find ${g.what} and copy its ${g.lookup.toUpperCase()} — ${
      g.lookup === "doi"
        ? "the DOI usually appears near the article title"
        : g.lookup === "isbn"
        ? "the ISBN is on the copyright page or back cover"
        : "the URL in your browser's address bar"
    }.`,
    `Paste it into CitaVault's auto-fill box and choose ${g.lookup.toUpperCase()}.`,
    "Pick your citation style — APA, MLA, Chicago, Harvard, IEEE or Vancouver.",
    "Check the link-rot indicator, then copy your finished citation.",
  ];

  const faq: QA[] = [
    {
      q: `What information do I need to cite ${g.what}?`,
      a: `To cite ${g.what} you typically need the author, title, publication or upload date, and the ${g.lookup === "url" ? "URL" : g.lookup.toUpperCase()}. CitaVault can auto-fill most of these for you.`,
    },
    {
      q: `Which style should I use to cite ${g.what}?`,
      a: "Use whichever style your assignment requires: APA for sciences and social sciences, MLA for humanities, Chicago for history, Harvard for many UK courses, IEEE for engineering and Vancouver for medicine.",
    },
  ];

  return (
    <>
      <JsonLd
        data={[
          softwareAppLd(),
          faqLd(faq),
          howToLd(`How to cite ${g.what}`, steps),
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "How to cite", path: "/guides" },
            { name: g.what, path: `/how-to-cite/${g.slug}` },
          ]),
        ]}
      />

      <section className="border-b border-slate-200 bg-gradient-to-b from-brand-50 to-slate-50">
        <div className="mx-auto max-w-5xl px-4 py-10 text-center">
          <h1 className="mx-auto max-w-3xl text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            How to cite {g.what}
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-slate-600">
            Build a correct citation for {g.what} in any major style, and catch
            broken links before you submit.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-8">
        <Generator initialSource={g.sourceType} />
      </section>

      <section className="prose-cite mx-auto max-w-3xl px-4 py-6">
        <h2>Steps to cite {g.what}</h2>
        <ol className="mb-4 list-decimal space-y-1 pl-6 text-slate-700">
          {steps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
        <h3>Cite {g.what} in a specific style</h3>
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

      <Faq items={faq} title={`Citing ${g.what} — FAQ`} />
    </>
  );
}
