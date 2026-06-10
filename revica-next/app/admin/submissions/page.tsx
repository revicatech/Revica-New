import Link from "next/link";
import PageHeader from "../../../components/admin/ui/PageHeader";
import StatusBadge from "../../../components/admin/ui/StatusBadge";
import SubmissionsFilter from "./SubmissionsFilter";
import type { Submission } from "../../../lib/types";
import { DARK, MUTED } from "../../../components/admin/tokens";
import { connectDB } from "../../../lib/db";
import SubmissionModel from "../../../lib/models/Submission";

export const dynamic = "force-dynamic";
export const metadata = { title: "Submissions — Revica Admin" };

export default async function SubmissionsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { status } = await searchParams;
  await connectDB();

  const filter: Record<string, string> = {};
  if (status && status !== "all") filter.status = status;

  const docs = await SubmissionModel.find(filter).sort({ createdAt: -1 }).lean();
  const submissions: Submission[] = JSON.parse(JSON.stringify(docs));

  return (
    <div>
      <PageHeader title="Submissions" />
      <SubmissionsFilter current={status ?? "all"} />

      <div style={{ marginTop: "24px" }}>
        {submissions.length === 0 ? (
          <p style={{ fontFamily: "Instrument Sans, sans-serif", fontSize: "15px", color: MUTED }}>
            No submissions found.
          </p>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
            {submissions.map((sub) => (
              <Link
                key={sub._id}
                href={`/admin/submissions/${sub._id}`}
                style={{ textDecoration: "none" }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "16px",
                    padding: "16px 0",
                    borderBottom: "1px solid #e8e7de",
                    cursor: "pointer",
                  }}
                >
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontFamily: "Instrument Sans, sans-serif", fontSize: "15px", fontWeight: 600, color: DARK, margin: "0 0 2px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {sub.name}
                    </p>
                    <p style={{ fontFamily: "Instrument Sans, sans-serif", fontSize: "13px", color: MUTED, margin: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {sub.email}{sub.service ? ` · ${sub.service}` : ""}
                    </p>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "16px", flexShrink: 0 }}>
                    <span style={{ fontFamily: "Instrument Sans, sans-serif", fontSize: "13px", color: MUTED }}>
                      {new Date(sub.createdAt).toLocaleDateString()}
                    </span>
                    <StatusBadge status={sub.status} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
