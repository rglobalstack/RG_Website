import { read } from "@/lib/store";

export const dynamic = "force-dynamic";

/** Used by the deploy workflow and Docker to confirm the app is serving. */
export async function GET() {
  await read();
  return Response.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
}
