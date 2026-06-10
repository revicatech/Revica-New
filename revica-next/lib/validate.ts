import { z } from "zod";
import { ApiError } from "./apiError";

export function parseSchema<T>(schema: z.ZodType<T>, data: unknown): T {
  const result = schema.safeParse(data);
  if (!result.success) {
    const msg = result.error.errors.map((e) => e.message).join(", ");
    throw new ApiError(400, `Validation failed: ${msg}`);
  }
  return result.data;
}

// ── Schemas ───────────────────────────────────────────────────────────────────

export const loginSchema = z.object({
  email: z.string().email("Valid email required"),
  password: z.string().min(1, "Password required"),
});

export const registerSchema = z.object({
  name: z.string().min(1, "Name required"),
  email: z.string().email("Valid email required"),
  password: z.string().min(8, "Password must be 8+ chars"),
});

export const projectCreateSchema = z.object({
  title: z.string().min(1, "Title required"),
  category: z.string().min(1, "Category required"),
  image: z.string().min(1, "Image required"),
});

export const serviceCreateSchema = z.object({
  title: z.string().min(1, "Title required"),
  description: z.string().min(1, "Description required"),
  image: z.string().min(1, "Image required"),
});

export const blogCreateSchema = z.object({
  title: z.string().min(1, "Title required"),
  category: z.enum(["Technology", "Development", "Design", "AI", "Other"]),
  image: z.string().min(1, "Image required"),
  excerpt: z.string().min(1, "Excerpt required"),
});

export const submissionSchema = z.object({
  name: z.string().min(1, "Name required"),
  email: z.string().email("Valid email required"),
  message: z.string().min(1, "Message required"),
  company: z.string().optional(),
  service: z.string().optional(),
});
