import Link from "next/link";
import { SITE } from "@/lib/site";

export default function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2 font-bold text-ink">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-brand-600 text-sm text-white">
            C
          </span>
          <span className="text-lg">{SITE.name}</span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 sm:flex">
          <Link href="/#generator" className="hover:text-brand-600">
            Generator
          </Link>
          <Link href="/styles" className="hover:text-brand-600">
            Styles
          </Link>
          <Link href="/guides" className="hover:text-brand-600">
            Guides
          </Link>
          <Link href="/pricing" className="hover:text-brand-600">
            Pricing
          </Link>
        </nav>
        <Link
          href="/#generator"
          className="rounded-lg bg-brand-600 px-3 py-1.5 text-sm font-semibold text-white hover:bg-brand-700"
        >
          Cite now
        </Link>
      </div>
    </header>
  );
}
