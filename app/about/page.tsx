import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About CitaVault",
  description:
    "CitaVault is a free citation generator with link-rot detection, supporting APA, MLA, Chicago, Harvard, IEEE and Vancouver.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="prose-cite mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-bold text-ink">About CitaVault</h1>
      <p>
        CitaVault is a free citation generator built around one idea that the big
        citation tools ignore: a citation is only useful if the source still
        exists. Web pages disappear, get moved, or quietly change. CitaVault
        checks every URL you cite against the Internet Archive Wayback Machine,
        flags dead links, and offers an archived snapshot so your bibliography
        never points to a broken page.
      </p>
      <h2>What we support</h2>
      <ul>
        <li>Six citation styles: APA 7, MLA 9, Chicago 17, Harvard, IEEE, Vancouver.</li>
        <li>Auto-fill from a URL, DOI (CrossRef) or ISBN (Open Library).</li>
        <li>Export to plain text, BibTeX and RIS.</li>
        <li>A browser-based bibliography — your data stays on your device.</li>
      </ul>
      <h2>How we make money</h2>
      <p>
        The core tool is free and ad-free. An optional Pro plan adds bulk export
        and unlimited saved bibliographies. We do not sell your data.
      </p>
      <p>
        <Link href="/#generator">Start citing →</Link>
      </p>
    </div>
  );
}
