import { NextResponse } from "next/server";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";

export const runtime = "nodejs";
export const maxDuration = 60;

const allowed = new Set(["video/mp4", "video/quicktime", "video/webm", "video/x-matroska"]);
const MAX_BYTES = 500 * 1024 * 1024;

export async function POST(request: Request) {
  try {
    const form = await request.formData();
    const file = form.get("video");
    if (!(file instanceof File)) return NextResponse.json({ error: "Choose a video file first." }, { status: 400 });
    if (!allowed.has(file.type)) return NextResponse.json({ error: "Unsupported format. Use MP4, MOV, WEBM, or MKV." }, { status: 415 });
    if (file.size === 0 || file.size > MAX_BYTES) return NextResponse.json({ error: "File must be between 1 byte and 500 MB." }, { status: 413 });

    const id = randomUUID();
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_").slice(0, 120) || "video";
    const directory = path.resolve(process.env.CLIPPILOT_UPLOAD_DIR || "./uploads");
    await mkdir(directory, { recursive: true });
    await writeFile(path.join(directory, `${id}-${safeName}`), Buffer.from(await file.arrayBuffer()), { flag: "wx" });

    return NextResponse.json({ job: { id, name: file.name, size: file.size, status: "uploaded", createdAt: new Date().toISOString() } }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Upload could not be saved. Check server storage and try again." }, { status: 500 });
  }
}