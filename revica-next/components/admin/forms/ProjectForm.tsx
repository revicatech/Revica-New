"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createProject, updateProject } from "../../../lib/api";
import type { Project } from "../../../lib/types";
import Input from "../ui/Input";
import Textarea from "../ui/Textarea";
import Checkbox from "../ui/Checkbox";
import Button from "../ui/Button";
import ImageUpload from "../ui/ImageUpload";
import GalleryUpload from "../ui/GalleryUpload";

interface ProjectFormProps {
  initial?: Partial<Project>;
  id?: string;
}

export default function ProjectForm({ initial = {}, id }: ProjectFormProps) {
  const router = useRouter();

  const [fields, setFields] = useState({
    title: initial.title ?? "",
    category: initial.category ?? "",
    year: initial.year ?? "",
    image: initial.image ?? "",
    alt: initial.alt ?? "",
    number: initial.number ?? "",
    featured: initial.featured ?? false,
    description: initial.description ?? "",
    order: String(initial.order ?? 0),
    // Detail fields
    client: initial.client ?? "",
    role: initial.role ?? "",
    link: initial.link ?? "",
    overview: initial.overview ?? "",
    challenge: initial.challenge ?? "",
    solution: initial.solution ?? "",
    deliverables: (initial.deliverables ?? []).join(", "),
  });

  const [gallery, setGallery] = useState<string[]>(initial.gallery ?? []);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  function set(key: keyof typeof fields, value: string | boolean) {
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
        deliverables: fields.deliverables
          ? fields.deliverables.split(",").map((s) => s.trim()).filter(Boolean)
          : [],
        gallery,
      };
      if (id) {
        await updateProject(id, payload);
      } else {
        await createProject(payload);
      }
      router.push("/admin/projects");
      router.refresh();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "24px", maxWidth: "720px" }}>
      {error && (
        <div style={{ backgroundColor: "#fdf0ee", border: "1.5px solid #f42c15", borderRadius: "6px", padding: "12px 14px", fontFamily: "Instrument Sans, sans-serif", fontSize: "14px", color: "#c0392b" }}>
          {error}
        </div>
      )}

      {/* ── Core fields ─────────────────────────────────────── */}
      <Input label="Title" value={fields.title} onChange={(e) => set("title", e.target.value)} required />

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
        <Input label="Category" value={fields.category} onChange={(e) => set("category", e.target.value)} required placeholder="e.g. Branding" />
        <Input label="Year" value={fields.year} onChange={(e) => set("year", e.target.value)} placeholder="2025" />
      </div>

      <ImageUpload label="Cover Image" value={fields.image} onChange={(url) => set("image", url)} required />
      <Input label="Cover image alt text" value={fields.alt} onChange={(e) => set("alt", e.target.value)} />

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
        <Input label='Number (e.g. "01")' value={fields.number} onChange={(e) => set("number", e.target.value)} placeholder="01" />
        <Input label="Order" type="number" value={fields.order} onChange={(e) => set("order", e.target.value)} />
      </div>

      <Checkbox label="Featured" checked={fields.featured} onChange={(e) => set("featured", e.target.checked)} />
      <Textarea label="Short description" value={fields.description} onChange={(e) => set("description", e.target.value)} rows={3} placeholder="One or two sentences shown on the work grid and hero overlay" />

      {/* ── Detail page ─────────────────────────────────────── */}
      <div style={{ height: "1px", background: "rgba(13,13,13,0.12)", margin: "4px 0" }} />
      <div style={{ fontSize: "12px", fontWeight: 600, color: "rgba(13,13,13,0.45)", letterSpacing: "0.1em", textTransform: "uppercase" }}>
        Detail Page
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
        <Input label="Client" value={fields.client} onChange={(e) => set("client", e.target.value)} placeholder="e.g. Acme Corp" />
        <Input label="Role" value={fields.role} onChange={(e) => set("role", e.target.value)} placeholder="e.g. Strategy & Design" />
      </div>

      <Input label="Live site URL" value={fields.link} onChange={(e) => set("link", e.target.value)} placeholder="https://..." />

      <Textarea label="Overview" value={fields.overview} onChange={(e) => set("overview", e.target.value)} rows={4} placeholder="Full project overview shown on the detail page" />

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
        <Textarea label="Challenge" value={fields.challenge} onChange={(e) => set("challenge", e.target.value)} rows={5} placeholder="What problem were we solving?" />
        <Textarea label="Solution" value={fields.solution} onChange={(e) => set("solution", e.target.value)} rows={5} placeholder="How did we solve it?" />
      </div>

      <Input
        label="Deliverables (comma-separated)"
        value={fields.deliverables}
        onChange={(e) => set("deliverables", e.target.value)}
        placeholder="Branding, Web Design, Motion"
      />

      <GalleryUpload value={gallery} onChange={setGallery} />

      {/* ── Actions ─────────────────────────────────────────── */}
      <div style={{ display: "flex", gap: "12px", paddingTop: "4px" }}>
        <Button type="submit" disabled={loading}>{loading ? "Saving…" : id ? "Save changes" : "Create project"}</Button>
        <Button type="button" variant="secondary" onClick={() => router.push("/admin/projects")}>Cancel</Button>
      </div>
    </form>
  );
}
