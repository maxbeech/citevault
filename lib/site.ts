export const SITE = {
  name: "CitaVault",
  tagline: "Free citation generator with link-rot detection",
  domain: "citevault.vercel.app",
  url: "https://citevault.vercel.app",
  description:
    "Generate accurate APA, MLA, Chicago, Harvard, IEEE and Vancouver citations from a URL, DOI or ISBN. The only free citation generator that checks your sources for dead links using the Wayback Machine.",
  twitter: "@citevault",
} as const;

export function absoluteUrl(path: string): string {
  return `${SITE.url}${path.startsWith("/") ? path : "/" + path}`;
}
