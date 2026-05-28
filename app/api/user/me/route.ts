import { auth } from "@clerk/nextjs/server";
import { clerk } from "@/lib/clerk";
import { preflight, json } from "@/lib/cors";

export function OPTIONS() { return preflight(); }

/**
 * GET /api/user/me
 *
 * Protected — requires a valid Clerk session.
 * Frontend must send:  Authorization: Bearer <session_token>
 *
 * Returns the current user's profile.
 */
export async function GET() {
  const { userId } = await auth();

  if (!userId) {
    return json({ error: "Unauthorized" }, 401);
  }

  const user = await clerk.users.getUser(userId);

  return json({
    id:        user.id,
    email:     user.emailAddresses[0]?.emailAddress ?? null,
    firstName: user.firstName,
    lastName:  user.lastName,
    imageUrl:  user.imageUrl,
  });
}
