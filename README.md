# CitaVault

**The free citation generator that checks your sources for dead links.**

CitaVault generates accurate **APA 7, MLA 9, Chicago 17, Harvard, IEEE and Vancouver**
citations from a URL, DOI or ISBN — and is the only free citation generator that
flags **link rot** by checking every web source against the Internet Archive
Wayback Machine.

🔗 Live: https://citevault.vercel.app

## Features

- **6 citation styles**, switchable instantly for the same source.
- **Auto-fill** from a URL (page metadata), DOI (CrossRef API) or ISBN (Open Library API).
- **Link-rot detection** — dead URLs are flagged with the last-archived Wayback snapshot.
- **Export** to clean text, BibTeX and RIS (for Zotero / Mendeley / LaTeX).
- **Client-side bibliography** stored in your browser (no account required).
- **Programmatic SEO** — dozens of `/<style>-citation-generator/<source-type>` and
  how-to-cite landing pages, each with `schema.org` JSON-LD and FAQ blocks.
- **GEO artifacts** — `/llms.txt`, structured FAQ and HowTo schema so AI assistants
  can cite the tool accurately.

## Tech stack

- [Next.js 14](https://nextjs.org) (App Router, TypeScript)
- [Tailwind CSS](https://tailwindcss.com)
- Free public APIs: CrossRef (DOI), Open Library (ISBN), Archive.org Wayback Machine
- Deployed on [Vercel](https://vercel.com)

No database or auth is required for the core tool. Optional Pro features are
env-gated behind Stripe and degrade gracefully (HTTP 503) when keys are absent.

## Development

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm test         # unit tests (Vitest)
```

## Project layout

```
app/                Next.js routes (App Router) + API routes
  api/cite/         metadata lookup (doi | isbn | url)
  api/linkrot/      Wayback link-rot check
components/         UI + the interactive Generator
lib/citation/       citation data model + 6 style formatters + BibTeX/RIS
lib/sources/        CrossRef / Open Library / scrape / Wayback fetchers
lib/seo/            programmatic page data
```

## Licence

© 2026 CitaVault. Citation-style trademarks belong to their respective bodies;
CitaVault is an independent tool and is not affiliated with APA, MLA, or others.
