import Generator from "@/components/generator/Generator";
import Faq from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import { softwareAppLd, faqLd } from "@/lib/jsonld";
import type { QA } from "@/lib/jsonld";

const FAQ: QA[] = [
  {
    q: "Is CitaVault really free?",
    a: "Yes. Generating citations in APA, MLA, Chicago, Harvard, IEEE and Vancouver is completely free, with no account, no paywall and no ads on the tool. A Pro plan adds bulk export and unlimited saved bibliographies.",
  },
  {
    q: "What is link-rot detection?",
    a: "When you cite a web page, CitaVault checks whether the URL is still live and looks it up in the Internet Archive Wayback Machine. If the link is dead, we flag it and offer an archived snapshot so your citation does not point to a broken page. No other free citation generator does this.",
  },
  {
    q: "Which citation styles are supported?",
    a: "APA 7th edition, MLA 9th edition, Chicago 17th edition, Harvard (Cite Them Right), IEEE and Vancouver. You can switch between all six instantly for the same source.",
  },
  {
    q: "Can I auto-fill a citation from a DOI or ISBN?",
    a: "Yes. Paste a DOI and we pull metadata from CrossRef; paste an ISBN and we pull it from Open Library; paste a URL and we read the page's metadata. You can then edit any field before copying.",
  },
  {
    q: "Do you store my citations?",
    a: "Your saved bibliography lives in your browser's local storage, not on our servers. Nothing you cite is uploaded unless you explicitly use a Pro sync feature.",
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={[softwareAppLd(), faqLd(FAQ)]} />

      <section className="border-b border-slate-200 bg-gradient-to-b from-brand-50 to-slate-50">
        <div className="mx-auto max-w-5xl px-4 py-12 text-center sm:py-16">
          <span className="inline-block rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold text-brand-700">
            Free · No sign-up · Link-rot aware
          </span>
          <h1 className="mx-auto mt-4 max-w-3xl text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            The free citation generator that checks your sources for dead links
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
            Generate accurate APA, MLA, Chicago, Harvard, IEEE and Vancouver
            references from a URL, DOI or ISBN — and catch broken links before
            your professor does.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-10">
        <Generator />
      </section>

      <section className="mx-auto max-w-5xl px-4 py-8">
        <div className="grid gap-6 sm:grid-cols-3">
          {[
            ["6 citation styles", "APA 7, MLA 9, Chicago 17, Harvard, IEEE and Vancouver — switch instantly."],
            ["Link-rot detection", "Every web source is checked against the Wayback Machine for dead links."],
            ["Export anywhere", "Copy clean text, BibTeX or RIS into Word, LaTeX, Zotero or Mendeley."],
          ].map(([h, p]) => (
            <div key={h} className="rounded-xl border border-slate-200 bg-white p-5">
              <h3 className="font-semibold text-ink">{h}</h3>
              <p className="mt-1 text-sm text-slate-600">{p}</p>
            </div>
          ))}
        </div>
      </section>

      <Faq items={FAQ} />
    </>
  );
}
