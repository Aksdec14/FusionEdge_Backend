import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

// These routes are open — no login needed
const isPublic = createRouteMatcher([
  "/api/health",
  "/api/auth/token",
]);

export default clerkMiddleware(async (auth, req) => {
  // Handle CORS preflight
  if (req.method === "OPTIONS") {
    return new NextResponse(null, { status: 204 });
  }
  // Lock down everything else
  if (!isPublic(req)) {
    await auth.protect();
  }
});

export const config = {
  matcher: ["/api/:path*"],
};
