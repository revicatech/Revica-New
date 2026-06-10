"use client";

import { CREAM, DARK, BORDER, MUTED } from "../tokens";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export default function Input({ label, error, id, style, ...props }: InputProps) {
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
      <input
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
