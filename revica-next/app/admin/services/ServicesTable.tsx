"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { deleteService } from "../../../lib/api";
import type { Service } from "../../../lib/types";
import ResourceTable, { type Column } from "../../../components/admin/ResourceTable";
import Button from "../../../components/admin/ui/Button";

export default function ServicesTable({ services }: { services: Service[] }) {
  const router = useRouter();
  const [deleting, setDeleting] = useState<string | null>(null);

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

  const columns: Column<Service>[] = [
    { header: "Title", key: "title", render: (r) => <span style={{ fontWeight: 600 }}>{r.title}</span> },
    { header: "#", key: "number", width: "50px" },
    { header: "Tags", key: "tags", render: (r) => r.tags?.slice(0, 2).join(", ") || "—" },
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
