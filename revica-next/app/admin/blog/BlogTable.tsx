"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { deleteBlogPost, updateBlogPost } from "../../../lib/api";
import type { BlogPost } from "../../../lib/types";
import ResourceTable, { type Column } from "../../../components/admin/ResourceTable";
import Button from "../../../components/admin/ui/Button";

export default function BlogTable({ posts }: { posts: BlogPost[] }) {
  const router = useRouter();
  const [deleting, setDeleting] = useState<string | null>(null);
  const [toggling, setToggling] = useState<string | null>(null);

  async function handleDelete(id: string, title: string) {
    if (!confirm(`Delete "${title}"? This cannot be undone.`)) return;
    setDeleting(id);
    try {
      await deleteBlogPost(id);
      router.refresh();
    } catch (err) {
      alert((err as Error).message);
    } finally {
      setDeleting(null);
    }
  }

  async function handleTogglePublished(r: BlogPost) {
    setToggling(r._id);
    try {
      await updateBlogPost(r._id, { published: !r.published });
      router.refresh();
    } catch (err) {
      alert((err as Error).message);
    } finally {
      setToggling(null);
    }
  }

  const columns: Column<BlogPost>[] = [
    { header: "Title", key: "title", render: (r) => <span style={{ fontWeight: 600 }}>{r.title}</span> },
    { header: "Category", key: "category" },
    { header: "Read time", key: "readTime", width: "100px" },
    { header: "Published", key: "published", width: "110px", render: (r) => (
      <button
        onClick={() => handleTogglePublished(r)}
        disabled={toggling === r._id}
        style={{
          padding: "3px 10px",
          borderRadius: "12px",
          border: "none",
          cursor: toggling === r._id ? "default" : "pointer",
          fontWeight: 600,
          fontSize: "12px",
          background: r.published ? "#e6f4ea" : "#f5f5f5",
          color: r.published ? "#1a7a36" : "#888",
          opacity: toggling === r._id ? 0.5 : 1,
          transition: "opacity 0.15s",
        }}
      >
        {toggling === r._id ? "…" : r.published ? "Published" : "Hidden"}
      </button>
    )},
    { header: "Date", key: "date", width: "110px", render: (r) => new Date(r.date).toLocaleDateString() },
    { header: "Actions", key: "actions", width: "140px", render: (r) => (
      <div style={{ display: "flex", gap: "8px" }}>
        <Link href={`/admin/blog/${r._id}`}><Button size="sm" variant="secondary">Edit</Button></Link>
        <Button size="sm" variant="danger" disabled={deleting === r._id} onClick={() => handleDelete(r._id, r.title)}>
          {deleting === r._id ? "…" : "Delete"}
        </Button>
      </div>
    )},
  ];

  return (
    <ResourceTable columns={columns} rows={posts} keyField="_id" emptyMessage="No blog posts yet." />
  );
}
