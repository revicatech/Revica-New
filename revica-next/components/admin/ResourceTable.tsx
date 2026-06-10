"use client";

import { CREAM, DARK, BORDER, MUTED } from "./tokens";

export type Column<T> = {
  header: string;
  key: keyof T | "actions";
  render?: (row: T) => React.ReactNode;
  width?: string;
};

interface ResourceTableProps<T> {
  columns: Column<T>[];
  rows: T[];
  keyField: keyof T;
  emptyMessage?: string;
}

export default function ResourceTable<T>({
  columns,
  rows,
  keyField,
  emptyMessage = "No items found.",
}: ResourceTableProps<T>) {
  return (
    <div style={{ overflowX: "auto" }}>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ borderBottom: `2px solid ${BORDER}` }}>
            {columns.map((col) => (
              <th
                key={String(col.key)}
                style={{
                  fontFamily: "Instrument Sans, sans-serif",
                  fontSize: "12px",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                  color: MUTED,
                  textAlign: "left",
                  padding: "10px 16px",
                  width: col.width,
                  whiteSpace: "nowrap",
                }}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length}
                style={{
                  padding: "40px 16px",
                  textAlign: "center",
                  fontFamily: "Instrument Sans, sans-serif",
                  fontSize: "15px",
                  color: MUTED,
                }}
              >
                {emptyMessage}
              </td>
            </tr>
          ) : (
            rows.map((row) => (
              <tr
                key={String(row[keyField])}
                style={{ borderBottom: `1px solid ${BORDER}` }}
              >
                {columns.map((col) => (
                  <td
                    key={String(col.key)}
                    style={{
                      padding: "14px 16px",
                      fontFamily: "Instrument Sans, sans-serif",
                      fontSize: "14px",
                      color: DARK,
                      backgroundColor: CREAM,
                      verticalAlign: "middle",
                    }}
                  >
                    {col.render
                      ? col.render(row)
                      : col.key !== "actions"
                      ? String(row[col.key] ?? "—")
                      : null}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
