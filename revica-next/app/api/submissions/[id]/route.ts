import { connectDB } from "@/lib/db";
import SubmissionModel from "@/lib/models/Submission";
import { requireAdmin } from "@/lib/auth";
import { handleError, ApiError } from "@/lib/apiError";

export const runtime = "nodejs";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdmin();
    const { id } = await params;
    await connectDB();
    const submission = await SubmissionModel.findById(id);
    if (!submission) throw new ApiError(404, "Submission not found");
    return Response.json(submission);
  } catch (err) {
    return handleError(err);
  }
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdmin();
    const { id } = await params;
    const body = await request.json();
    await connectDB();
    const submission = await SubmissionModel.findById(id);
    if (!submission) throw new ApiError(404, "Submission not found");
    if (body.status) submission.status = body.status;
    const updated = await submission.save();
    return Response.json(updated);
  } catch (err) {
    return handleError(err);
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdmin();
    const { id } = await params;
    await connectDB();
    const submission = await SubmissionModel.findById(id);
    if (!submission) throw new ApiError(404, "Submission not found");
    await submission.deleteOne();
    return Response.json({ message: "Submission removed" });
  } catch (err) {
    return handleError(err);
  }
}
