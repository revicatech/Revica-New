"use client";

import { CREAM, DARK, BORDER } from "../tokens";

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export default function Textarea({ label, error, id, style, ...props }: TextareaProps) {
  const inputId = id ?? label?.toLowerCase().replace(/\s+/g, "-");
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
      {label && (
        <label
          htmlFor={inputId}
          style={{
            fontFamily: "Instrument Sans, sans-serif",
            fontSize: "13px",
            fontWeight: 600,
            color: DARK,
            letterSpacing: "0.04em",
            textTransform: "uppercase",
          }}
        >
          {label}
        </label>
      )}
      <textarea
        id={inputId}
        {...props}
        style={{
          fontFamily: "Instrument Sans, sans-serif",
          fontSize: "15px",
          color: DARK,
          backgroundColor: CREAM,
          border: `1.5px solid ${error ? "#c0392b" : BORDER}`,
          borderRadius: "6px",
          padding: "10px 14px",
          outline: "none",
          width: "100%",
          boxSizing: "border-box",
          resize: "vertical",
          minHeight: "120px",
          ...style,
        }}
      />
      {error && (
        <span style={{ fontSize: "12px", color: "#c0392b", fontFamily: "Instrument Sans, sans-serif" }}>
          {error}
        </span>
      )}
    </div>
  );
}
