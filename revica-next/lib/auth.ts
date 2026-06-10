import jwt from "jsonwebtoken";
import { cookies, headers } from "next/headers";
import { connectDB } from "./db";
import UserModel from "./models/User";
import { ApiError } from "./apiError";

const IS_PROD = process.env.NODE_ENV === "production";

const COOKIE_OPTS = {
  httpOnly: true,
  secure: IS_PROD,
  sameSite: (IS_PROD ? "strict" : "lax") as "strict" | "lax",
  maxAge: 7 * 24 * 60 * 60,
};

function generateToken(id: string): string {
  return jwt.sign({ id }, process.env.JWT_SECRET as string, {
    expiresIn: (process.env.JWT_EXPIRES_IN as jwt.SignOptions["expiresIn"]) || "7d",
  });
}

export async function setAuthCookie(userId: string): Promise<string> {
  const token = generateToken(userId);
  const jar = await cookies();
  jar.set("token", token, COOKIE_OPTS);
  return token;
}

export async function clearAuthCookie(): Promise<void> {
  const jar = await cookies();
  jar.set("token", "", { ...COOKIE_OPTS, maxAge: 0 });
}

export async function getCurrentUser() {
  await connectDB();

  let token: string | undefined;

  try {
    const jar = await cookies();
    token = jar.get("token")?.value;
  } catch {
    // cookies() may throw outside a request context
  }

  if (!token) {
    try {
      const hdrs = await headers();
      const auth = hdrs.get("authorization") ?? "";
      if (auth.startsWith("Bearer ")) token = auth.split(" ")[1];
    } catch {
      /* ignore */
    }
  }

  if (!token) return null;

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as { id: string };
    const user = await UserModel.findById(decoded.id);
    return user ?? null;
  } catch {
    return null;
  }
}

export async function requireAdmin() {
  const user = await getCurrentUser();
  if (!user) throw new ApiError(401, "Not authorized, no token");
  if (user.role !== "admin") throw new ApiError(403, "Admin access only");
  return user;
}
