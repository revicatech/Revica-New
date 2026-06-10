"use client";

import { useRef, useState } from "react";
import { uploadImage } from "../../../lib/api";

interface GalleryUploadProps {
  value: string[];
  onChange: (urls: string[]) => void;
  label?: string;
}

export default function GalleryUpload({
  value,
  onChange,
  label = "Gallery Images",
}: GalleryUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [urlInput, setUrlInput] = useState("");

  async function handleFiles(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    if (!files.length) return;
    setUploading(true);
    setError(null);
    try {
      const urls = await Promise.all(files.map((f) => uploadImage(f)));
      onChange([...value, ...urls]);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  function addUrl() {
    const trimmed = urlInput.trim();
    if (!trimmed) return;
    onChange([...value, trimmed]);
    setUrlInput("");
  }

  function remove(index: number) {
    onChange(value.filter((_, i) => i !== index));
  }

  function moveUp(index: number) {
    if (index === 0) return;
    const next = [...value];
    [next[index - 1], next[index]] = [next[index], next[index - 1]];
    onChange(next);
  }

  function moveDown(index: number) {
    if (index === value.length - 1) return;
    const next = [...value];
    [next[index], next[index + 1]] = [next[index + 1], next[index]];
    onChange(next);
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontFamily: "Instrument Sans, sans-serif" }}>
      <label style={{ fontSize: "13px", fontWeight: 500, color: "#070707", letterSpacing: "0.02em" }}>
        {label}
      </label>

      {/* Actions row */}
      <div style={{ display: "flex", gap: "8px", alignItems: "center", flexWrap: "wrap" }}>
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          style={{
            padding: "8px 16px",
            background: uploading ? "#e5e3da" : "#fffef5",
            border: "1.5px solid #c8c5b8",
            borderRadius: "6px",
            fontSize: "13px",
            fontWeight: 500,
            color: uploading ? "#888" : "#070707",
            cursor: uploading ? "not-allowed" : "pointer",
            whiteSpace: "nowrap",
            flexShrink: 0,
          }}
        >
          {uploading ? "Uploading…" : "+ Upload images"}
        </button>

        <input
          type="text"
          value={urlInput}
          onChange={(e) => setUrlInput(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addUrl(); } }}
          placeholder="Or paste a URL and press Enter"
          style={{
            flex: 1,
            minWidth: "200px",
            padding: "8px 12px",
            border: "1.5px solid #c8c5b8",
            borderRadius: "6px",
            fontSize: "13px",
            color: "#070707",
            background: "#fffef5",
            outline: "none",
            fontFamily: "Instrument Sans, sans-serif",
          }}
        />
        <button
          type="button"
          onClick={addUrl}
          style={{
            padding: "8px 14px",
            background: "#070707",
            border: "none",
            borderRadius: "6px",
            fontSize: "13px",
            fontWeight: 500,
            color: "#fffef5",
            cursor: "pointer",
            flexShrink: 0,
          }}
        >
          Add
        </button>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        style={{ display: "none" }}
        onChange={handleFiles}
      />

      {error && <span style={{ fontSize: "12px", color: "#f42c15" }}>{error}</span>}

      {/* Preview grid */}
      {value.length > 0 && (
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
          gap: "10px",
          marginTop: "4px",
        }}>
          {value.map((url, i) => (
            <div key={i} style={{ position: "relative", borderRadius: "6px", overflow: "hidden", border: "1.5px solid #c8c5b8" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={url}
                alt={`Gallery ${i + 1}`}
                style={{ width: "100%", height: "120px", objectFit: "cover", display: "block" }}
                onError={(e) => { (e.currentTarget as HTMLImageElement).style.opacity = "0.3"; }}
              />

              {/* Index badge */}
              <div style={{
                position: "absolute", top: "6px", left: "6px",
                background: "rgba(7,7,7,0.65)", color: "#fff",
                fontSize: "11px", fontWeight: 600,
                padding: "2px 7px", borderRadius: "4px",
                pointerEvents: "none",
              }}>
                {i + 1}
              </div>

              {/* Controls overlay */}
              <div style={{
                position: "absolute", top: "6px", right: "6px",
                display: "flex", flexDirection: "column", gap: "4px",
              }}>
                <button
                  type="button"
                  onClick={() => moveUp(i)}
                  disabled={i === 0}
                  title="Move up"
                  style={ctrlBtn(i === 0)}
                >
                  ↑
                </button>
                <button
                  type="button"
                  onClick={() => moveDown(i)}
                  disabled={i === value.length - 1}
                  title="Move down"
                  style={ctrlBtn(i === value.length - 1)}
                >
                  ↓
                </button>
                <button
                  type="button"
                  onClick={() => remove(i)}
                  title="Remove"
                  style={ctrlBtn(false, true)}
                >
                  ×
                </button>
              </div>

              {/* URL tooltip on hover via title */}
              <div style={{
                padding: "4px 6px",
                fontSize: "10px",
                color: "#666",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
                background: "#f5f4ee",
                borderTop: "1px solid #c8c5b8",
              }} title={url}>
                {url.split("/").pop()}
              </div>
            </div>
          ))}
        </div>
      )}

      {value.length === 0 && (
        <div style={{
          padding: "20px",
          border: "1.5px dashed #c8c5b8",
          borderRadius: "6px",
          textAlign: "center",
          fontSize: "13px",
          color: "#999",
        }}>
          No gallery images yet
        </div>
      )}
    </div>
  );
}

function ctrlBtn(disabled: boolean, danger = false): React.CSSProperties {
  return {
    width: "22px",
    height: "22px",
    borderRadius: "4px",
    border: "none",
    background: danger ? "rgba(244,44,21,0.85)" : "rgba(7,7,7,0.65)",
    color: "#fff",
    fontSize: "13px",
    lineHeight: 1,
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.35 : 1,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: 0,
  };
}
