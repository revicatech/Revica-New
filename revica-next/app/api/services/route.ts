import { connectDB } from "@/lib/db";
import ServiceModel from "@/lib/models/Service";
import { requireAdmin } from "@/lib/auth";
import { handleError } from "@/lib/apiError";
import { parseSchema, serviceCreateSchema } from "@/lib/validate";

export const runtime = "nodejs";

export async function GET() {
  try {
    await connectDB();
    const services = await ServiceModel.find().sort({ order: 1, createdAt: 1 });
    return Response.json(services);
  } catch (err) {
    return handleError(err);
  }
}

export async function POST(request: Request) {
  try {
    await requireAdmin();
    const body = await request.json();
    parseSchema(serviceCreateSchema, body);
    await connectDB();
    const service = await ServiceModel.create(body);
    return Response.json(service, { status: 201 });
  } catch (err) {
    return handleError(err);
  }
}
