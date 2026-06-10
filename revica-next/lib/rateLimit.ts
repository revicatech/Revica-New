import { headers } from "next/headers";
import { ApiError } from "./apiError";

type Window = { count: number; resetAt: number };
const store = new Map<string, Window>();

export async function rateLimit(
  tag: string,
  max: number,
  windowMs: number
): Promise<void> {
  const hdrs = await headers();
  const ip =
    hdrs.get("x-forwarded-for")?.split(",")[0].trim() ??
    hdrs.get("x-real-ip") ??
    "unknown";

  const key = `${tag}:${ip}`;
  const now = Date.now();
  const win = store.get(key);

  if (!win || now > win.resetAt) {
    store.set(key, { count: 1, resetAt: now + windowMs });
    return;
  }

  win.count += 1;
  if (win.count > max) {
    throw new ApiError(429, "Too many requests, please try again later");
  }
}
