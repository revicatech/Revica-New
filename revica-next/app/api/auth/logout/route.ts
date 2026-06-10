import { clearAuthCookie } from "@/lib/auth";
import { handleError } from "@/lib/apiError";

export const runtime = "nodejs";

export async function POST() {
  try {
    await clearAuthCookie();
    return Response.json({ message: "Logged out" });
  } catch (err) {
    return handleError(err);
  }
}
