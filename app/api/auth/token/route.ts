import { NextRequest } from "next/server";
import { verifyToken } from "@clerk/backend";
import { preflight, json } from "@/lib/cors";

export function OPTIONS() { return preflight(); }

/**
 * POST /api/auth/token
 *
 * Your Plesk frontend sends its Clerk session token here.
 * This verifies it with the Secret Key on the server.
 *
 * Body:   { "token": "<session token from Clerk frontend>" }
 * Returns: { valid, userId, sessionId }
 */
export async function POST(req: NextRequest) {
  try {
    const { token } = await req.json();

    if (!token) {
      return json({ valid: false, error: "token is required" }, 400);
    }

    // verifyToken is a standalone function in @clerk/backend v1+
    const payload = await verifyToken(token, {
      secretKey: process.env.CLERK_SECRET_KEY!,
    });

    return json({ valid: true, userId: payload.sub, sessionId: payload.sid });
  } catch {
    return json({ valid: false, error: "Invalid or expired token" }, 401);
  }
}
