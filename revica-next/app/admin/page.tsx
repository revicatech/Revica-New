import Link from "next/link";
import PageHeader from "../../components/admin/ui/PageHeader";
import Card from "../../components/admin/ui/Card";
import StatusBadge from "../../components/admin/ui/StatusBadge";
import Button from "../../components/admin/ui/Button";
import { DARK, ACCENT, CREAM, MUTED } from "../../components/admin/tokens";
import type { Submission } from "../../lib/types";
import { connectDB } from "../../lib/db";
import ProjectModel from "../../lib/models/Project";
import ServiceModel from "../../lib/models/Service";
import BlogPostModel from "../../lib/models/BlogPost";
import SubmissionModel from "../../lib/models/Submission";

export const dynamic = "force-dynamic";
export const metadata = { title: "Dashboard — Revica Admin" };

function serialize<T>(doc: unknown): T {
  return JSON.parse(JSON.stringify(doc)) as T;
}

export default async function DashboardPage() {
  await connectDB();

  const [projectCount, serviceCount, blogCount, allSubsDocs] = await Promise.all([
    ProjectModel.countDocuments(),
    ServiceModel.countDocuments(),
    BlogPostModel.countDocuments(),
    SubmissionModel.find().sort({ createdAt: -1 }).lean(),
  ]);

  const allSubs: Submission[] = serialize(allSubsDocs);
  const newCount = allSubs.filter((s) => s.status === "new").length;
  const recentSubs = allSubs.slice(0, 5);

  const stats = [
    { label: "Projects", value: projectCount, href: "/admin/projects" },
    { label: "Services", value: serviceCount, href: "/admin/services" },
    { label: "Blog Posts", value: blogCount, href: "/admin/blog" },
    { label: "New Submissions", value: newCount, href: "/admin/submissions", accent: true },
  ];

  return (
    <div>
      <PageHeader title="Dashboard" />

      {/* Stats */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "20px",
          marginBottom: "40px",
        }}
      >
        {stats.map((s) => (
          <Link key={s.label} href={s.href} style={{ textDecoration: "none" }}>
            <div
              style={{
                backgroundColor: s.accent ? ACCENT : DARK,
                borderRadius: "10px",
                padding: "24px",
                cursor: "pointer",
                transition: "opacity 0.15s",
              }}
            >
              <p
                style={{
                  fontFamily: "Instrument Sans, sans-serif",
                  fontSize: "11px",
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "rgba(255,254,245,0.6)",
                  margin: "0 0 10px",
                }}
              >
                {s.label}
              </p>
              <p
                style={{
                  fontFamily: "Instrument Sans, sans-serif",
                  fontSize: "44px",
                  fontWeight: 700,
                  color: CREAM,
                  margin: 0,
                  lineHeight: 1,
                  letterSpacing: "-0.04em",
                }}
              >
                {s.value}
              </p>
            </div>
          </Link>
        ))}
      </div>

      {/* Quick actions */}
      <div style={{ display: "flex", gap: "12px", marginBottom: "40px", flexWrap: "wrap" }}>
        <Link href="/admin/projects/new">
          <Button>+ New Project</Button>
        </Link>
        <Link href="/admin/services/new">
          <Button variant="secondary">+ New Service</Button>
        </Link>
        <Link href="/admin/blog/new">
          <Button variant="secondary">+ New Blog Post</Button>
        </Link>
      </div>

      {/* Recent submissions */}
      <Card>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "20px",
          }}
        >
          <h2
            style={{
              fontFamily: "Instrument Sans, sans-serif",
              fontSize: "16px",
              fontWeight: 700,
              color: DARK,
              margin: 0,
            }}
          >
            Recent Submissions
          </h2>
          <Link href="/admin/submissions" style={{ textDecoration: "none" }}>
            <span
              style={{
                fontFamily: "Instrument Sans, sans-serif",
                fontSize: "13px",
                color: ACCENT,
                fontWeight: 600,
              }}
            >
              View all →
            </span>
          </Link>
        </div>

        {recentSubs.length === 0 ? (
          <p
            style={{
              fontFamily: "Instrument Sans, sans-serif",
              fontSize: "14px",
              color: MUTED,
              margin: 0,
            }}
          >
            No submissions yet.
          </p>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {recentSubs.map((sub) => (
              <Link
                key={sub._id}
                href={`/admin/submissions/${sub._id}`}
                style={{ textDecoration: "none" }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "12px 0",
                    borderBottom: "1px solid #e8e7de",
                    gap: "16px",
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <p
                      style={{
                        fontFamily: "Instrument Sans, sans-serif",
                        fontSize: "14px",
                        fontWeight: 600,
                        color: DARK,
                        margin: "0 0 2px",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {sub.name}
                    </p>
                    <p
                      style={{
                        fontFamily: "Instrument Sans, sans-serif",
                        fontSize: "13px",
                        color: MUTED,
                        margin: 0,
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {sub.email}
                      {sub.service ? ` · ${sub.service}` : ""}
                    </p>
                  </div>
                  <StatusBadge status={sub.status} />
                </div>
              </Link>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
