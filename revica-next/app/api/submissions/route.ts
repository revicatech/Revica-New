import { connectDB } from "@/lib/db";
import SubmissionModel from "@/lib/models/Submission";
import { requireAdmin } from "@/lib/auth";
import { handleError } from "@/lib/apiError";
import { parseSchema, submissionSchema } from "@/lib/validate";
import { rateLimit } from "@/lib/rateLimit";
import type { NextRequest } from "next/server";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    await rateLimit("submissions", 20, 15 * 60 * 1000);
    const body = await request.json();
    const data = parseSchema(submissionSchema, body);
    await connectDB();
    const submission = await SubmissionModel.create(data);
    return Response.json(
      { message: "Submission received", id: submission._id },
      { status: 201 }
    );
  } catch (err) {
    return handleError(err);
  }
}

export async function GET(request: NextRequest) {
  try {
    await requireAdmin();
    await connectDB();
    const status = request.nextUrl.searchParams.get("status");
    const filter: Record<string, unknown> = {};
    if (status) filter.status = status;
    const submissions = await SubmissionModel.find(filter).sort({ createdAt: -1 });
    return Response.json(submissions);
  } catch (err) {
    return handleError(err);
  }
}
