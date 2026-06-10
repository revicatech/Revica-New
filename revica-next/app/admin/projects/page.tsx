import Link from "next/link";
import PageHeader from "../../../components/admin/ui/PageHeader";
import Button from "../../../components/admin/ui/Button";
import ProjectsTable from "./ProjectsTable";
import { connectDB } from "../../../lib/db";
import ProjectModel from "../../../lib/models/Project";
import type { Project } from "../../../lib/types";

export const dynamic = "force-dynamic";
export const metadata = { title: "Projects — Revica Admin" };

export default async function ProjectsPage() {
  await connectDB();
  const docs = await ProjectModel.find().sort({ order: 1, createdAt: -1 }).lean();
  const projects: Project[] = JSON.parse(JSON.stringify(docs));

  return (
    <div>
      <PageHeader
        title="Projects"
        action={
          <Link href="/admin/projects/new">
            <Button>+ New Project</Button>
          </Link>
        }
      />
      <ProjectsTable projects={projects} />
    </div>
  );
}
