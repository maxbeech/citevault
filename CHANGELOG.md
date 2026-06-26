# Changelog

All notable changes to CitaVault are documented here.

## [0.1.0] — 2026-06-26

Initial release — autonomous Product Factory build (Factory: 3).

### Added
- Citation engine with six styles: APA 7, MLA 9, Chicago 17, Harvard, IEEE, Vancouver.
- Source types: website, book, journal article, newspaper, online video, report.
- Auto-fill from URL (page metadata scrape), DOI (CrossRef) and ISBN (Open Library).
- Link-rot detection via the Internet Archive Wayback Machine, with archived-snapshot
  fallback for dead URLs.
- Export to plain text, BibTeX and RIS.
- Client-side bibliography saved in `localStorage`.
- Interactive generator on the homepage with instant style switching.
- API routes: `/api/cite` (metadata lookup) and `/api/linkrot` (Wayback check).
- SEO foundation: per-style and per-source-type metadata, JSON-LD (SoftwareApplication,
  FAQPage, HowTo, Breadcrumb), and an FAQ section.
