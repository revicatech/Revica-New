import Link from "next/link";
import PageHeader from "../../../components/admin/ui/PageHeader";
import Button from "../../../components/admin/ui/Button";
import BlogTable from "./BlogTable";
import { connectDB } from "../../../lib/db";
import BlogPostModel from "../../../lib/models/BlogPost";
import type { BlogPost } from "../../../lib/types";

export const dynamic = "force-dynamic";
export const metadata = { title: "Blog Posts — Revica Admin" };

export default async function BlogPage() {
  await connectDB();
  const docs = await BlogPostModel.find().sort({ date: -1 }).lean();
  const posts: BlogPost[] = JSON.parse(JSON.stringify(docs));

  return (
    <div>
      <PageHeader
        title="Blog Posts"
        action={
          <Link href="/admin/blog/new">
            <Button>+ New Post</Button>
          </Link>
        }
      />
      <BlogTable posts={posts} />
    </div>
  );
}
