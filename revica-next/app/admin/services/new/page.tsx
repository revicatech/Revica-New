import PageHeader from "../../../../components/admin/ui/PageHeader";
import ServiceForm from "../../../../components/admin/forms/ServiceForm";

export const metadata = { title: "New Service — Revica Admin" };

export default function NewServicePage() {
  return (
    <div>
      <PageHeader title="New Service" />
      <ServiceForm />
    </div>
  );
}
