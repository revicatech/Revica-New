"use client";

import { ACCENT, DARK } from "../tokens";

interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export default function Checkbox({ label, id, ...props }: CheckboxProps) {
  const inputId = id ?? label.toLowerCase().replace(/\s+/g, "-");
  return (
    <label
      htmlFor={inputId}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "10px",
        cursor: "pointer",
        fontFamily: "Instrument Sans, sans-serif",
        fontSize: "15px",
        color: DARK,
        userSelect: "none",
      }}
    >
      <input
        type="checkbox"
        id={inputId}
        {...props}
        style={{
          width: "18px",
          height: "18px",
          accentColor: ACCENT,
          cursor: "pointer",
        }}
      />
      {label}
    </label>
  );
}
