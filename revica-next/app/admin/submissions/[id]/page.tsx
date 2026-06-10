import { notFound } from "next/navigation";
import PageHeader from "../../../../components/admin/ui/PageHeader";
import Card from "../../../../components/admin/ui/Card";
import StatusBadge from "../../../../components/admin/ui/StatusBadge";
import SubmissionActions from "./SubmissionActions";
import type { Submission } from "../../../../lib/types";
import { DARK, MUTED } from "../../../../components/admin/tokens";
import { connectDB } from "../../../../lib/db";
import SubmissionModel from "../../../../lib/models/Submission";

export const dynamic = "force-dynamic";
export const metadata = { title: "Submission — Revica Admin" };

export default async function SubmissionDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await connectDB();
  const doc = await SubmissionModel.findById(id).lean();
  if (!doc) notFound();
  const sub: Submission = JSON.parse(JSON.stringify(doc));

  return (
    <div>
      <PageHeader
        title={`From ${sub.name}`}
        action={<StatusBadge status={sub.status} />}
      />

      <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "680px" }}>
        <Card>
          <dl style={{ display: "grid", gridTemplateColumns: "120px 1fr", gap: "14px 20px", margin: 0 }}>
            {[
              ["Name", sub.name],
              ["Email", sub.email],
              ...(sub.company ? [["Company", sub.company]] : []),
              ...(sub.service ? [["Service", sub.service]] : []),
              ["Received", new Date(sub.createdAt).toLocaleString()],
            ].map(([label, value]) => (
              <>
                <dt key={`dt-${label}`} style={{ fontFamily: "Instrument Sans, sans-serif", fontSize: "12px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", color: MUTED, margin: 0 }}>
                  {label}
                </dt>
                <dd key={`dd-${label}`} style={{ fontFamily: "Instrument Sans, sans-serif", fontSize: "15px", color: DARK, margin: 0 }}>
                  {value}
                </dd>
              </>
            ))}
          </dl>
        </Card>

        <Card>
          <p style={{ fontFamily: "Instrument Sans, sans-serif", fontSize: "12px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", color: MUTED, margin: "0 0 12px" }}>
            Message
          </p>
          <p style={{ fontFamily: "Instrument Sans, sans-serif", fontSize: "15px", color: DARK, margin: 0, whiteSpace: "pre-wrap", lineHeight: 1.6 }}>
            {sub.message}
          </p>
        </Card>

        <SubmissionActions id={sub._id} currentStatus={sub.status} />
      </div>
    </div>
  );
}
