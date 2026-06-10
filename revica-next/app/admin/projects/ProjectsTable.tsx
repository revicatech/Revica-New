"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { deleteProject } from "../../../lib/api";
import type { Project } from "../../../lib/types";
import ResourceTable, { type Column } from "../../../components/admin/ResourceTable";
import Button from "../../../components/admin/ui/Button";
import { ACCENT } from "../../../components/admin/tokens";

export default function ProjectsTable({ projects }: { projects: Project[] }) {
  const router = useRouter();
  const [deleting, setDeleting] = useState<string | null>(null);

  async function handleDelete(id: string, title: string) {
    if (!confirm(`Delete "${title}"? This cannot be undone.`)) return;
    setDeleting(id);
    try {
      await deleteProject(id);
      router.refresh();
    } catch (err) {
      alert((err as Error).message);
    } finally {
      setDeleting(null);
    }
  }

  const columns: Column<Project>[] = [
    { header: "Title", key: "title", render: (r) => (
      <span style={{ fontWeight: 600 }}>{r.title}</span>
    )},
    { header: "Category", key: "category" },
    { header: "Year", key: "year", width: "80px" },
    { header: "Featured", key: "featured", width: "90px", render: (r) => (
      <span style={{ color: r.featured ? ACCENT : "#aaa", fontWeight: 600 }}>
        {r.featured ? "Yes" : "No"}
      </span>
    )},
    { header: "Order", key: "order", width: "70px" },
    { header: "Actions", key: "actions", width: "140px", render: (r) => (
      <div style={{ display: "flex", gap: "8px" }}>
        <Link href={`/admin/projects/${r._id}`}>
          <Button size="sm" variant="secondary">Edit</Button>
        </Link>
        <Button
          size="sm"
          variant="danger"
          disabled={deleting === r._id}
          onClick={() => handleDelete(r._id, r.title)}
        >
          {deleting === r._id ? "…" : "Delete"}
        </Button>
      </div>
    )},
  ];

  return (
    <ResourceTable
      columns={columns}
      rows={projects}
      keyField="_id"
      emptyMessage="No projects yet. Create your first one."
    />
  );
}
