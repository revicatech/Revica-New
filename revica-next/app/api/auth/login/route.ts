import { connectDB } from "@/lib/db";
import UserModel from "@/lib/models/User";
import { setAuthCookie } from "@/lib/auth";
import { handleError } from "@/lib/apiError";
import { parseSchema, loginSchema } from "@/lib/validate";
import { rateLimit } from "@/lib/rateLimit";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    await rateLimit("login", 10, 15 * 60 * 1000);
    const body = await request.json();
    const { email, password } = parseSchema(loginSchema, body);

    await connectDB();
    const user = await UserModel.findOne({ email }).select("+password");
    if (!user || !(await user.matchPassword(password))) {
      return Response.json({ message: "Invalid email or password" }, { status: 401 });
    }

    const token = await setAuthCookie(String(user._id));
    return Response.json({
      token,
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
    });
  } catch (err) {
    return handleError(err);
  }
}
