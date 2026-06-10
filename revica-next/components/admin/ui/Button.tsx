"use client";

import { CREAM, DARK, ACCENT, BORDER } from "../tokens";

type Variant = "primary" | "secondary" | "danger";
type Size = "sm" | "md";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

const styles: Record<Variant, React.CSSProperties> = {
  primary: {
    backgroundColor: ACCENT,
    color: CREAM,
    border: "none",
  },
  secondary: {
    backgroundColor: "transparent",
    color: DARK,
    border: `1.5px solid ${BORDER}`,
  },
  danger: {
    backgroundColor: "#c0392b",
    color: CREAM,
    border: "none",
  },
};

const sizes: Record<Size, React.CSSProperties> = {
  sm: { padding: "6px 14px", fontSize: "13px" },
  md: { padding: "10px 22px", fontSize: "14px" },
};

export default function Button({
  variant = "primary",
  size = "md",
  children,
  style,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      style={{
        fontFamily: "Instrument Sans, sans-serif",
        fontWeight: 600,
        borderRadius: "6px",
        cursor: "pointer",
        letterSpacing: "0.02em",
        transition: "opacity 0.15s",
        display: "inline-flex",
        alignItems: "center",
        gap: "6px",
        ...styles[variant],
        ...sizes[size],
        ...(props.disabled ? { opacity: 0.5, cursor: "not-allowed" } : {}),
        ...style,
      }}
    >
      {children}
    </button>
  );
}
