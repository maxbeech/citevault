export interface LinkRotResult {
  url: string;
  alive: boolean | null; // null = could not determine
  status?: number;
  archived: boolean;
  archivedUrl?: string;
  archivedDate?: string; // human readable
}

const UA = "CitaVault/1.0 (+https://citevault.vercel.app)";

function formatStamp(ts: string): string {
  // ts = yyyymmddhhmmss
  if (ts.length < 8) return ts;
  const y = ts.slice(0, 4);
  const m = ts.slice(4, 6);
  const d = ts.slice(6, 8);
  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];
  const mi = parseInt(m, 10) - 1;
  return `${parseInt(d, 10)} ${months[mi] || m} ${y}`;
}

/** Check whether a URL is alive and whether the Wayback Machine has a snapshot. */
export async function checkLinkRot(url: string): Promise<LinkRotResult> {
  let target = url.trim();
  if (!/^https?:\/\//i.test(target)) target = "https://" + target;

  const result: LinkRotResult = { url: target, alive: null, archived: false };

  // 1. Liveness check (HEAD, fall back to GET).
  try {
    const head = await fetch(target, {
      method: "HEAD",
      headers: { "User-Agent": UA },
      redirect: "follow",
      signal: AbortSignal.timeout(8000),
    });
    result.status = head.status;
    result.alive = head.status >= 200 && head.status < 400;
  } catch {
    result.alive = false;
  }

  // 2. Wayback availability.
  try {
    const wb = await fetch(
      `https://archive.org/wayback/available?url=${encodeURIComponent(target)}`,
      { headers: { "User-Agent": UA }, signal: AbortSignal.timeout(8000), cache: "no-store" }
    );
    if (wb.ok) {
      const json = await wb.json();
      const snap = json?.archived_snapshots?.closest;
      if (snap?.available) {
        result.archived = true;
        result.archivedUrl = snap.url;
        result.archivedDate = formatStamp(String(snap.timestamp || ""));
      }
    }
  } catch {
    /* ignore wayback errors */
  }

  return result;
}
