import { connectDB } from "@/lib/db";
import UserModel from "@/lib/models/User";
import { setAuthCookie } from "@/lib/auth";
import { handleError } from "@/lib/apiError";
import { parseSchema, registerSchema } from "@/lib/validate";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, password } = parseSchema(registerSchema, body);

    await connectDB();
    const exists = await UserModel.findOne({ email });
    if (exists) {
      return Response.json({ message: "User already exists" }, { status: 400 });
    }

    const user = await UserModel.create({ name, email, password });
    const token = await setAuthCookie(String(user._id));
    return Response.json(
      { token, user: { id: user._id, name: user.name, email: user.email, role: user.role } },
      { status: 201 }
    );
  } catch (err) {
    return handleError(err);
  }
}
