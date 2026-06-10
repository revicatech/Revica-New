"use client";

import { useRef, useState } from "react";
import { uploadImage } from "../../../lib/api";

interface ImageUploadProps {
  value: string;
  onChange: (url: string) => void;
  required?: boolean;
  label?: string;
}

export default function ImageUpload({
  value,
  onChange,
  required,
  label = "Image",
}: ImageUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError(null);
    try {
      const url = await uploadImage(file);
      onChange(url);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "8px", fontFamily: "Instrument Sans, sans-serif" }}>
      <label style={{ fontSize: "13px", fontWeight: 500, color: "#070707", letterSpacing: "0.02em" }}>
        {label}{required && <span style={{ color: "#f42c15", marginLeft: "2px" }}>*</span>}
      </label>

      <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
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
          {uploading ? "Uploading…" : "Choose image"}
        </button>

        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required={required}
          placeholder="Or paste a URL"
          style={{
            flex: 1,
            padding: "8px 12px",
            border: "1.5px solid #c8c5b8",
            borderRadius: "6px",
            fontSize: "14px",
            color: "#070707",
            background: "#fffef5",
            outline: "none",
            fontFamily: "Instrument Sans, sans-serif",
          }}
        />

        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          style={{ display: "none" }}
          onChange={handleFile}
        />
      </div>

      {error && (
        <span style={{ fontSize: "12px", color: "#f42c15" }}>{error}</span>
      )}

      {value && !uploading && (
        <div style={{ position: "relative", width: "100%", maxWidth: "320px" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={value}
            alt="Preview"
            style={{
              width: "100%",
              height: "160px",
              objectFit: "cover",
              borderRadius: "6px",
              border: "1.5px solid #c8c5b8",
              display: "block",
            }}
            onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }}
          />
          <button
            type="button"
            onClick={() => onChange("")}
            style={{
              position: "absolute",
              top: "6px",
              right: "6px",
              width: "24px",
              height: "24px",
              borderRadius: "50%",
              border: "none",
              background: "rgba(7,7,7,0.7)",
              color: "#fff",
              fontSize: "14px",
              lineHeight: 1,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
            aria-label="Remove image"
          >
            ×
          </button>
        </div>
      )}
    </div>
  );
}
