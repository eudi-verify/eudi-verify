import { readFileSync } from "node:fs";
import { join } from "node:path";
import { NextResponse } from "next/server";

const sharedDir = join(process.cwd(), "../shared");

// Exact names only: Next decodes %2F in params, so a prefix check would allow
// path traversal.
const sharedScripts = new Set(["demo-inspect.js", "demo-audit-log.js"]);

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ filename: string }> },
) {
  const { filename } = await params;

  if (!sharedScripts.has(filename)) {
    return new NextResponse("Not Found", { status: 404 });
  }

  return new NextResponse(readFileSync(join(sharedDir, filename), "utf-8"), {
    headers: { "Content-Type": "application/javascript" },
  });
}
