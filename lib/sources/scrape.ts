import type { CitationData } from "../citation/types";

const UA =
  "Mozilla/5.0 (compatible; CitaVault/1.0; +https://citevault.vercel.app)";

function meta(html: string, patterns: RegExp[]): string {
  for (const re of patterns) {
    const m = html.match(re);
    if (m && m[1]) return decode(m[1].trim());
  }
  return "";
}

function decode(s: string): string {
  return s
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(parseInt(n, 10)));
}

function prop(name: string): RegExp[] {
  return [
    new RegExp(
      `<meta[^>]+(?:property|name)=["']${name}["'][^>]+content=["']([^"']+)["']`,
      "i"
    ),
    new RegExp(
      `<meta[^>]+content=["']([^"']+)["'][^>]+(?:property|name)=["']${name}["']`,
      "i"
    ),
  ];
}

/** Best-effort metadata extraction from a web page's HTML head. */
export async function fromUrl(url: string): Promise<CitationData | null> {
  let target = url.trim();
  if (!/^https?:\/\//i.test(target)) target = "https://" + target;
  let res: Response;
  try {
    res = await fetch(target, {
      headers: { "User-Agent": UA, Accept: "text/html" },
      cache: "no-store",
      redirect: "follow",
    });
  } catch {
    return null;
  }
  if (!res.ok) return null;
  const html = (await res.text()).slice(0, 200_000);

  const title =
    meta(html, prop("og:title")) ||
    meta(html, prop("twitter:title")) ||
    decode((html.match(/<title[^>]*>([^<]+)<\/title>/i)?.[1] || "").trim());

  const siteName = meta(html, prop("og:site_name"));
  const published =
    meta(html, prop("article:published_time")) ||
    meta(html, prop("og:article:published_time")) ||
    meta(html, prop("date")) ||
    meta(html, prop("publishdate"));

  const authorRaw =
    meta(html, prop("author")) || meta(html, prop("article:author"));
  const authors = authorRaw && /^[a-zA-Z]/.test(authorRaw)
    ? authorRaw.split(/,|\band\b/).map((n) => {
        const parts = n.trim().split(/\s+/);
        const family = parts.pop() || "";
        return { family, given: parts.join(" ") };
      })
    : [];

  let year = "", month = "", day = "";
  const dm = published.match(/(\d{4})-(\d{2})-(\d{2})/);
  if (dm) {
    year = dm[1];
    month = dm[2];
    day = dm[3];
  } else {
    year = published.match(/\d{4}/)?.[0] || "";
  }

  const host = (() => {
    try {
      return new URL(target).hostname.replace(/^www\./, "");
    } catch {
      return "";
    }
  })();

  return {
    sourceType: "website",
    authors,
    title: title || host,
    containerTitle: siteName || host,
    publisher: siteName || host,
    year,
    month,
    day,
    url: res.url || target,
  };
}
