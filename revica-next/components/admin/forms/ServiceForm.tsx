"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createService, updateService } from "../../../lib/api";
import type { Service } from "../../../lib/types";
import Input from "../ui/Input";
import Textarea from "../ui/Textarea";
import Button from "../ui/Button";
import ImageUpload from "../ui/ImageUpload";

interface ServiceFormProps {
  initial?: Partial<Service>;
  id?: string;
}

export default function ServiceForm({ initial = {}, id }: ServiceFormProps) {
  const router = useRouter();
  const [fields, setFields] = useState({
    title: initial.title ?? "",
    number: initial.number ?? "",
    namePlain: initial.namePlain ?? "",
    nameItalic: initial.nameItalic ?? "",
    description: initial.description ?? "",
    longDescription: initial.longDescription ?? "",
    tags: (initial.tags ?? []).join(", "),
    capabilities: (initial.capabilities ?? []).join(", "),
    image: initial.image ?? "",
    alt: initial.alt ?? "",
    order: String(initial.order ?? 0),
  });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  function set(key: keyof typeof fields, value: string) {
    setFields((f) => ({ ...f, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const payload = {
        ...fields,
        order: Number(fields.order),
        tags: fields.tags.split(",").map((s) => s.trim()).filter(Boolean),
        capabilities: fields.capabilities.split(",").map((s) => s.trim()).filter(Boolean),
      };
      if (id) {
        await updateService(id, payload);
      } else {
        await createService(payload);
      }
      router.push("/admin/services");
      router.refresh();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "24px", maxWidth: "680px" }}>
      {error && (
        <div style={{ backgroundColor: "#fdf0ee", border: "1.5px solid #f42c15", borderRadius: "6px", padding: "12px 14px", fontFamily: "Instrument Sans, sans-serif", fontSize: "14px", color: "#c0392b" }}>
          {error}
        </div>
      )}

      <Input label="Title" value={fields.title} onChange={(e) => set("title", e.target.value)} required />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
        <Input label='Number (e.g. "01")' value={fields.number} onChange={(e) => set("number", e.target.value)} placeholder="01" />
        <Input label="Order" type="number" value={fields.order} onChange={(e) => set("order", e.target.value)} />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
        <Input label="Name (plain)" value={fields.namePlain} onChange={(e) => set("namePlain", e.target.value)} placeholder="Brand &" />
        <Input label="Name (italic)" value={fields.nameItalic} onChange={(e) => set("nameItalic", e.target.value)} placeholder="Identity" />
      </div>
      <Textarea label="Short description" value={fields.description} onChange={(e) => set("description", e.target.value)} required rows={3} />
      <Textarea label="Long description" value={fields.longDescription} onChange={(e) => set("longDescription", e.target.value)} rows={5} />
      <Input label="Tags (comma-separated)" value={fields.tags} onChange={(e) => set("tags", e.target.value)} placeholder="React / Next.js, Node.js, TypeScript" />
      <Input label="Capabilities (comma-separated)" value={fields.capabilities} onChange={(e) => set("capabilities", e.target.value)} placeholder="Logo design, Brand guidelines" />
      <ImageUpload label="Image" value={fields.image} onChange={(url) => set("image", url)} required />
      <Input label="Alt text" value={fields.alt} onChange={(e) => set("alt", e.target.value)} />

      <div style={{ display: "flex", gap: "12px" }}>
        <Button type="submit" disabled={loading}>{loading ? "Saving…" : id ? "Save changes" : "Create service"}</Button>
        <Button type="button" variant="secondary" onClick={() => router.push("/admin/services")}>Cancel</Button>
      </div>
    </form>
  );
}
