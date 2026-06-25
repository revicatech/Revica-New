"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { deleteProject, updateProject } from "../../../lib/api";
import type { Project } from "../../../lib/types";
import ResourceTable, { type Column } from "../../../components/admin/ResourceTable";
import Button from "../../../components/admin/ui/Button";
import { ACCENT } from "../../../components/admin/tokens";

export default function ProjectsTable({ projects }: { projects: Project[] }) {
  const router = useRouter();
  const [deleting, setDeleting] = useState<string | null>(null);
  const [toggling, setToggling] = useState<string | null>(null);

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

  async function handleToggleVisible(r: Project) {
    setToggling(r._id);
    try {
      await updateProject(r._id, { visible: !r.visible });
      router.refresh();
    } catch (err) {
      alert((err as Error).message);
    } finally {
      setToggling(null);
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
    { header: "Visible", key: "visible", width: "100px", render: (r) => (
      <button
        onClick={() => handleToggleVisible(r)}
        disabled={toggling === r._id}
        style={{
          padding: "3px 10px",
          borderRadius: "12px",
          border: "none",
          cursor: toggling === r._id ? "default" : "pointer",
          fontWeight: 600,
          fontSize: "12px",
          background: r.visible !== false ? "#e6f4ea" : "#f5f5f5",
          color: r.visible !== false ? "#1a7a36" : "#888",
          opacity: toggling === r._id ? 0.5 : 1,
          transition: "opacity 0.15s",
        }}
      >
        {toggling === r._id ? "…" : r.visible !== false ? "Visible" : "Hidden"}
      </button>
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
