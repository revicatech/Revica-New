"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createBlogPost, updateBlogPost } from "../../../lib/api";
import type { BlogPost } from "../../../lib/types";
import Input from "../ui/Input";
import Textarea from "../ui/Textarea";
import Select from "../ui/Select";
import Checkbox from "../ui/Checkbox";
import Button from "../ui/Button";
import ImageUpload from "../ui/ImageUpload";

const CATEGORIES = ["Technology", "Development", "Design", "AI", "Other"] as const;

interface BlogFormProps {
  initial?: Partial<BlogPost>;
  id?: string;
}

export default function BlogForm({ initial = {}, id }: BlogFormProps) {
  const router = useRouter();
  const [fields, setFields] = useState({
    title: initial.title ?? "",
    category: initial.category ?? "Technology",
    image: initial.image ?? "",
    alt: initial.alt ?? "",
    excerpt: initial.excerpt ?? "",
    content: initial.content ?? "",
    readTime: initial.readTime ?? "",
    date: initial.date ? initial.date.slice(0, 10) : new Date().toISOString().slice(0, 10),
    published: initial.published ?? true,
  });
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
      if (id) {
        await updateBlogPost(id, fields);
      } else {
        await createBlogPost(fields);
      }
      router.push("/admin/blog");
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
        <Select
          label="Category"
          value={fields.category}
          onChange={(e) => set("category", e.target.value)}
          options={CATEGORIES.map((c) => ({ value: c, label: c }))}
        />
        <Input label="Read time" value={fields.readTime} onChange={(e) => set("readTime", e.target.value)} placeholder="6 min read" />
      </div>
      <ImageUpload label="Image" value={fields.image} onChange={(url) => set("image", url)} required />
      <Input label="Alt text" value={fields.alt} onChange={(e) => set("alt", e.target.value)} />
      <Textarea label="Excerpt" value={fields.excerpt} onChange={(e) => set("excerpt", e.target.value)} required rows={3} />
      <Textarea label="Content (markdown / HTML)" value={fields.content} onChange={(e) => set("content", e.target.value)} rows={12} />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", alignItems: "end" }}>
        <Input label="Date" type="date" value={fields.date} onChange={(e) => set("date", e.target.value)} />
        <Checkbox label="Published" checked={fields.published} onChange={(e) => set("published", e.target.checked)} />
      </div>

      <div style={{ display: "flex", gap: "12px" }}>
        <Button type="submit" disabled={loading}>{loading ? "Saving…" : id ? "Save changes" : "Create post"}</Button>
        <Button type="button" variant="secondary" onClick={() => router.push("/admin/blog")}>Cancel</Button>
      </div>
    </form>
  );
}
