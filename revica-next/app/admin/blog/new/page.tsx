import PageHeader from "../../../../components/admin/ui/PageHeader";
import BlogForm from "../../../../components/admin/forms/BlogForm";

export const metadata = { title: "New Blog Post — Revica Admin" };

export default function NewBlogPage() {
  return (
    <div>
      <PageHeader title="New Blog Post" />
      <BlogForm />
    </div>
  );
}
