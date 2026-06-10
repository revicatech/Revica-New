import { requireAdmin } from "@/lib/auth";
import { handleError, ApiError } from "@/lib/apiError";
import { uploadBuffer } from "@/lib/cloudinary";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    await requireAdmin();
    const formData = await request.formData();
    const file = formData.get("image");

    if (!file || typeof file === "string") {
      throw new ApiError(400, "No file provided");
    }

    if (!file.type.startsWith("image/")) {
      throw new ApiError(400, "Only image files are allowed");
    }

    if (file.size > 10 * 1024 * 1024) {
      throw new ApiError(400, "File too large (max 10 MB)");
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const result = await uploadBuffer(buffer);
    return Response.json({ url: result.secure_url, public_id: result.public_id });
  } catch (err) {
    return handleError(err);
  }
}
