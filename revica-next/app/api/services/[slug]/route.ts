import { connectDB } from "@/lib/db";
import ServiceModel from "@/lib/models/Service";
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
    const service = await ServiceModel.findOne({ slug });
    if (!service) throw new ApiError(404, "Service not found");
    return Response.json(service);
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
    const service = await ServiceModel.findById(id);
    if (!service) throw new ApiError(404, "Service not found");
    Object.assign(service, body);
    const updated = await service.save();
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
    const service = await ServiceModel.findById(id);
    if (!service) throw new ApiError(404, "Service not found");
    await service.deleteOne();
    return Response.json({ message: "Service removed" });
  } catch (err) {
    return handleError(err);
  }
}
