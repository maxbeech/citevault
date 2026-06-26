import { NextRequest, NextResponse } from "next/server";
import { fromDoi } from "@/lib/sources/crossref";
import { fromIsbn } from "@/lib/sources/openlibrary";
import { fromUrl } from "@/lib/sources/scrape";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const type = searchParams.get("type");
  const value = searchParams.get("value");

  if (!type || !value) {
    return NextResponse.json(
      { error: "Provide ?type=doi|isbn|url and ?value=" },
      { status: 400 }
    );
  }

  try {
    let data = null;
    if (type === "doi") data = await fromDoi(value);
    else if (type === "isbn") data = await fromIsbn(value);
    else if (type === "url") data = await fromUrl(value);
    else
      return NextResponse.json({ error: "Unknown type" }, { status: 400 });

    if (!data) {
      return NextResponse.json(
        { error: `No metadata found for that ${type}.` },
        { status: 404 }
      );
    }
    return NextResponse.json({ data });
  } catch (e) {
    return NextResponse.json(
      { error: "Lookup failed. Try entering details manually." },
      { status: 502 }
    );
  }
}
