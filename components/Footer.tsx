import Link from "next/link";
import { SITE } from "@/lib/site";

const STYLES = [
  ["APA", "/apa-citation-generator"],
  ["MLA", "/mla-citation-generator"],
  ["Chicago", "/chicago-citation-generator"],
  ["Harvard", "/harvard-citation-generator"],
  ["IEEE", "/ieee-citation-generator"],
  ["Vancouver", "/vancouver-citation-generator"],
];

const GUIDES = [
  ["Cite a website", "/how-to-cite/website"],
  ["Cite a YouTube video", "/how-to-cite/youtube-video"],
  ["Cite a journal article", "/how-to-cite/journal-article"],
  ["Cite ChatGPT", "/how-to-cite/chatgpt"],
];

const ALTS = [
  ["EasyBib alternative", "/easybib-alternative"],
  ["Citation Machine alternative", "/citation-machine-alternative"],
  ["BibMe alternative", "/bibme-alternative"],
];

function Col({ title, links }: { title: string; links: string[][] }) {
  return (
    <div>
      <h3 className="mb-3 text-sm font-semibold text-ink">{title}</h3>
      <ul className="space-y-2 text-sm text-slate-600">
        {links.map(([label, href]) => (
          <li key={href}>
            <Link href={href} className="hover:text-brand-600">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-5xl grid-cols-2 gap-8 px-4 py-12 sm:grid-cols-4">
        <Col title="Citation styles" links={STYLES} />
        <Col title="How-to guides" links={GUIDES} />
        <Col title="Alternatives" links={ALTS} />
        <div>
          <h3 className="mb-3 text-sm font-semibold text-ink">{SITE.name}</h3>
          <ul className="space-y-2 text-sm text-slate-600">
            <li><Link href="/styles" className="hover:text-brand-600">All styles</Link></li>
            <li><Link href="/guides" className="hover:text-brand-600">All guides</Link></li>
            <li><Link href="/pricing" className="hover:text-brand-600">Pricing</Link></li>
            <li><Link href="/about" className="hover:text-brand-600">About</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-200 px-4 py-6 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} {SITE.name}. Free citation generator with
        link-rot detection. Not affiliated with any citation-style body.
      </div>
    </footer>
  );
}
