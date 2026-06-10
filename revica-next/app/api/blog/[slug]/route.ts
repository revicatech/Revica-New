import { connectDB } from "@/lib/db";
import BlogPostModel from "@/lib/models/BlogPost";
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
    const post = await BlogPostModel.findOne({ slug });
    if (!post) throw new ApiError(404, "Post not found");
    return Response.json(post);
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
    const post = await BlogPostModel.findById(id);
    if (!post) throw new ApiError(404, "Post not found");
    Object.assign(post, body);
    const updated = await post.save();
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
    const post = await BlogPostModel.findById(id);
    if (!post) throw new ApiError(404, "Post not found");
    await post.deleteOne();
    return Response.json({ message: "Post removed" });
  } catch (err) {
    return handleError(err);
  }
}
