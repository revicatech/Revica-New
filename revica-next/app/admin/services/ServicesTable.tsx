"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { deleteService, updateService } from "../../../lib/api";
import type { Service } from "../../../lib/types";
import ResourceTable, { type Column } from "../../../components/admin/ResourceTable";
import Button from "../../../components/admin/ui/Button";

export default function ServicesTable({ services }: { services: Service[] }) {
  const router = useRouter();
  const [deleting, setDeleting] = useState<string | null>(null);
  const [toggling, setToggling] = useState<string | null>(null);

  async function handleDelete(id: string, title: string) {
    if (!confirm(`Delete "${title}"? This cannot be undone.`)) return;
    setDeleting(id);
    try {
      await deleteService(id);
      router.refresh();
    } catch (err) {
      alert((err as Error).message);
    } finally {
      setDeleting(null);
    }
  }

  async function handleToggleVisible(r: Service) {
    setToggling(r._id);
    try {
      await updateService(r._id, { visible: !r.visible });
      router.refresh();
    } catch (err) {
      alert((err as Error).message);
    } finally {
      setToggling(null);
    }
  }

  const columns: Column<Service>[] = [
    { header: "Title", key: "title", render: (r) => <span style={{ fontWeight: 600 }}>{r.title}</span> },
    { header: "#", key: "number", width: "50px" },
    { header: "Tags", key: "tags", render: (r) => r.tags?.slice(0, 2).join(", ") || "—" },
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
        <Link href={`/admin/services/${r._id}`}><Button size="sm" variant="secondary">Edit</Button></Link>
        <Button size="sm" variant="danger" disabled={deleting === r._id} onClick={() => handleDelete(r._id, r.title)}>
          {deleting === r._id ? "…" : "Delete"}
        </Button>
      </div>
    )},
  ];

  return (
    <ResourceTable columns={columns} rows={services} keyField="_id" emptyMessage="No services yet." />
  );
}
