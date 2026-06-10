"use client";

import { CREAM, DARK, BORDER } from "../tokens";

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: { value: string; label: string }[];
}

export default function Select({ label, error, id, options, style, ...props }: SelectProps) {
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
      <select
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
          cursor: "pointer",
          ...style,
        }}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      {error && (
        <span style={{ fontSize: "12px", color: "#c0392b", fontFamily: "Instrument Sans, sans-serif" }}>
          {error}
        </span>
      )}
    </div>
  );
}
