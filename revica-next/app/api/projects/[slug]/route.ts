import { connectDB } from "@/lib/db";
import ProjectModel from "@/lib/models/Project";
import { requireAdmin } from "@/lib/auth";
import { handleError, ApiError } from "@/lib/apiError";

export const runtime = "nodejs";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    await connectDB();
    const project = await ProjectModel.findOne({ slug });
    if (!project) throw new ApiError(404, "Project not found");
    return Response.json(project);
  } catch (err) {
    return handleError(err);
  }
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    await requireAdmin();
    const { slug: id } = await params;
    const body = await request.json();
    await connectDB();
    const project = await ProjectModel.findById(id);
    if (!project) throw new ApiError(404, "Project not found");
    Object.assign(project, body);
    const updated = await project.save();
    return Response.json(updated);
  } catch (err) {
    return handleError(err);
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    await requireAdmin();
    const { slug: id } = await params;
    await connectDB();
    const project = await ProjectModel.findById(id);
    if (!project) throw new ApiError(404, "Project not found");
    await project.deleteOne();
    return Response.json({ message: "Project removed" });
  } catch (err) {
    return handleError(err);
  }
}
