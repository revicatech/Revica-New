"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { deleteBlogPost } from "../../../lib/api";
import type { BlogPost } from "../../../lib/types";
import ResourceTable, { type Column } from "../../../components/admin/ResourceTable";
import Button from "../../../components/admin/ui/Button";
import { ACCENT, MUTED } from "../../../components/admin/tokens";

export default function BlogTable({ posts }: { posts: BlogPost[] }) {
  const router = useRouter();
  const [deleting, setDeleting] = useState<string | null>(null);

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

  const columns: Column<BlogPost>[] = [
    { header: "Title", key: "title", render: (r) => <span style={{ fontWeight: 600 }}>{r.title}</span> },
    { header: "Category", key: "category" },
    { header: "Read time", key: "readTime", width: "100px" },
    { header: "Published", key: "published", width: "100px", render: (r) => (
      <span style={{ color: r.published ? ACCENT : MUTED, fontWeight: 600 }}>
        {r.published ? "Yes" : "No"}
      </span>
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
