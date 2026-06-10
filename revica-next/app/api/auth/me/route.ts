import { getCurrentUser } from "@/lib/auth";
import { handleError, ApiError } from "@/lib/apiError";

export const runtime = "nodejs";

export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user) throw new ApiError(401, "Not authorized");
    return Response.json({
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
    });
  } catch (err) {
    return handleError(err);
  }
}
