import type { Submission } from "../../../lib/types";
import { CREAM, ACCENT, DARK } from "../tokens";

const config: Record<Submission["status"], { bg: string; color: string; label: string }> = {
  new: { bg: ACCENT, color: CREAM, label: "New" },
  read: { bg: "#e8e7de", color: DARK, label: "Read" },
  archived: { bg: DARK, color: CREAM, label: "Archived" },
};

export default function StatusBadge({ status }: { status: Submission["status"] }) {
  const c = config[status];
  return (
    <span
      style={{
        display: "inline-block",
        padding: "3px 10px",
        borderRadius: "999px",
        fontSize: "12px",
        fontWeight: 600,
        fontFamily: "Instrument Sans, sans-serif",
        letterSpacing: "0.04em",
        backgroundColor: c.bg,
        color: c.color,
        textTransform: "uppercase",
      }}
    >
      {c.label}
    </span>
  );
}
