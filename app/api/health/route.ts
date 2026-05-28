import { preflight, json } from "@/lib/cors";

export function OPTIONS() { return preflight(); }

export function GET() {
  return json({ ok: true, timestamp: new Date().toISOString() });
}
