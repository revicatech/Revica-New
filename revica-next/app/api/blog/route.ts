import { connectDB } from "@/lib/db";
import BlogPostModel from "@/lib/models/BlogPost";
import { requireAdmin } from "@/lib/auth";
import { handleError } from "@/lib/apiError";
import { parseSchema, blogCreateSchema } from "@/lib/validate";
import type { NextRequest } from "next/server";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  try {
    await connectDB();
    const category = request.nextUrl.searchParams.get("category");
    const filter: Record<string, unknown> = { published: true };
    if (category && category !== "All") filter.category = category;
    const posts = await BlogPostModel.find(filter).sort({ date: -1 });
    return Response.json(posts);
  } catch (err) {
    return handleError(err);
  }
}

export async function POST(request: Request) {
  try {
    await requireAdmin();
    const body = await request.json();
    parseSchema(blogCreateSchema, body);
    await connectDB();
    const post = await BlogPostModel.create(body);
    return Response.json(post, { status: 201 });
  } catch (err) {
    return handleError(err);
  }
}
