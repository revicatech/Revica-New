import { redirect } from "next/navigation";
import AdminShell from "../../components/admin/AdminShell";
import { requireAdmin } from "../../lib/auth";
import { connectDB } from "../../lib/db";
import SubmissionModel from "../../lib/models/Submission";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  let user;
  try {
    user = await requireAdmin();
  } catch {
    redirect("/admin/login");
  }

  let newCount = 0;
  try {
    await connectDB();
    newCount = await SubmissionModel.countDocuments({ status: "new" });
  } catch {}

  return (
    <AdminShell userName={user.name} newSubmissionsCount={newCount}>
      {children}
    </AdminShell>
  );
}
