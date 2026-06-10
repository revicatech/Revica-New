import { notFound } from "next/navigation";
import PageHeader from "../../../../components/admin/ui/PageHeader";
import ProjectForm from "../../../../components/admin/forms/ProjectForm";
import type { Project } from "../../../../lib/types";
import { connectDB } from "../../../../lib/db";
import ProjectModel from "../../../../lib/models/Project";

export const dynamic = "force-dynamic";
export const metadata = { title: "Edit Project — Revica Admin" };

export default async function EditProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await connectDB();
  const doc = await ProjectModel.findById(id).lean();
  if (!doc) notFound();
  const project: Project = JSON.parse(JSON.stringify(doc));

  return (
    <div>
      <PageHeader title={`Edit: ${project.title}`} />
      <ProjectForm initial={project} id={project._id} />
    </div>
  );
}
