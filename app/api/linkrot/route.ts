import { NextRequest, NextResponse } from "next/server";
import { checkLinkRot } from "@/lib/sources/wayback";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const url = searchParams.get("url");
  if (!url) {
    return NextResponse.json({ error: "Provide ?url=" }, { status: 400 });
  }
  try {
    const result = await checkLinkRot(url);
    return NextResponse.json(result);
  } catch {
    return NextResponse.json({ error: "Check failed" }, { status: 502 });
  }
}
