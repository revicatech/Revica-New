import PageHeader from "../../../../components/admin/ui/PageHeader";
import ProjectForm from "../../../../components/admin/forms/ProjectForm";

export const metadata = { title: "New Project — Revica Admin" };

export default function NewProjectPage() {
  return (
    <div>
      <PageHeader title="New Project" />
      <ProjectForm />
    </div>
  );
}
