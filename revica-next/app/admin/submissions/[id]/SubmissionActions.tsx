"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { updateSubmissionStatus, deleteSubmission } from "../../../../lib/api";
import type { Submission } from "../../../../lib/types";
import Select from "../../../../components/admin/ui/Select";
import Button from "../../../../components/admin/ui/Button";

const STATUS_OPTIONS: { value: string; label: string }[] = [
  { value: "new", label: "New" },
  { value: "read", label: "Read" },
  { value: "archived", label: "Archived" },
];

interface Props {
  id: string;
  currentStatus: Submission["status"];
}

export default function SubmissionActions({ id, currentStatus }: Props) {
  const router = useRouter();
  const [status, setStatus] = useState<Submission["status"]>(currentStatus);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  async function handleStatusChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const next = e.target.value as Submission["status"];
    setStatus(next);
    setSaving(true);
    try {
      await updateSubmissionStatus(id, next);
      router.refresh();
    } catch (err) {
      alert((err as Error).message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!confirm("Delete this submission? This cannot be undone.")) return;
    setDeleting(true);
    try {
      await deleteSubmission(id);
      router.push("/admin/submissions");
      router.refresh();
    } catch (err) {
      alert((err as Error).message);
      setDeleting(false);
    }
  }

  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: "16px", flexWrap: "wrap" }}>
      <div style={{ flex: "0 0 200px" }}>
        <Select
          label="Status"
          value={status}
          onChange={handleStatusChange}
          options={STATUS_OPTIONS}
          disabled={saving}
        />
      </div>
      <Button variant="danger" disabled={deleting} onClick={handleDelete}>
        {deleting ? "Deleting…" : "Delete submission"}
      </Button>
    </div>
  );
}
