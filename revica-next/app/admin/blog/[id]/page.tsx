import { notFound } from "next/navigation";
import PageHeader from "../../../../components/admin/ui/PageHeader";
import BlogForm from "../../../../components/admin/forms/BlogForm";
import type { BlogPost } from "../../../../lib/types";
import { connectDB } from "../../../../lib/db";
import BlogPostModel from "../../../../lib/models/BlogPost";

export const dynamic = "force-dynamic";
export const metadata = { title: "Edit Blog Post — Revica Admin" };

export default async function EditBlogPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await connectDB();
  const doc = await BlogPostModel.findById(id).lean();
  if (!doc) notFound();
  const post: BlogPost = JSON.parse(JSON.stringify(doc));

  return (
    <div>
      <PageHeader title={`Edit: ${post.title}`} />
      <BlogForm initial={post} id={post._id} />
    </div>
  );
}
