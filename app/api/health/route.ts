import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    ok: true,
    service: "clippilot-ai",
    stage: "foundation",
    timestamp: new Date().toISOString(),
  });
}