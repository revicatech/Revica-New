import { connectDB } from "@/lib/db";
import ProjectModel from "@/lib/models/Project";
import { requireAdmin } from "@/lib/auth";
import { handleError } from "@/lib/apiError";
import { parseSchema, projectCreateSchema } from "@/lib/validate";
import type { NextRequest } from "next/server";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  try {
    await connectDB();
    const featured = request.nextUrl.searchParams.get("featured");
    const filter: Record<string, unknown> = {};
    if (featured !== null) filter.featured = featured === "true";
    const projects = await ProjectModel.find(filter).sort({ order: 1, createdAt: -1 });
    return Response.json(projects);
  } catch (err) {
    return handleError(err);
  }
}

export async function POST(request: Request) {
  try {
    await requireAdmin();
    const body = await request.json();
    parseSchema(projectCreateSchema, body);
    await connectDB();
    const project = await ProjectModel.create(body);
    return Response.json(project, { status: 201 });
  } catch (err) {
    return handleError(err);
  }
}
