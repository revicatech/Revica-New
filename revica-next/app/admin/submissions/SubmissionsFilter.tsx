"use client";

import Link from "next/link";
import { ACCENT, DARK, BORDER } from "../../../components/admin/tokens";

const FILTERS = [
  { label: "All", value: "all" },
  { label: "New", value: "new" },
  { label: "Read", value: "read" },
  { label: "Archived", value: "archived" },
];

export default function SubmissionsFilter({ current }: { current: string }) {
  return (
    <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
      {FILTERS.map((f) => {
        const active = current === f.value;
        return (
          <Link
            key={f.value}
            href={f.value === "all" ? "/admin/submissions" : `/admin/submissions?status=${f.value}`}
            style={{
              fontFamily: "Instrument Sans, sans-serif",
              fontSize: "13px",
              fontWeight: active ? 700 : 500,
              padding: "6px 16px",
              borderRadius: "999px",
              border: `1.5px solid ${active ? ACCENT : BORDER}`,
              backgroundColor: active ? ACCENT : "transparent",
              color: active ? "#fffef5" : DARK,
              textDecoration: "none",
              transition: "all 0.15s",
            }}
          >
            {f.label}
          </Link>
        );
      })}
    </div>
  );
}
