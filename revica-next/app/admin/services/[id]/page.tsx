import { notFound } from "next/navigation";
import PageHeader from "../../../../components/admin/ui/PageHeader";
import ServiceForm from "../../../../components/admin/forms/ServiceForm";
import type { Service } from "../../../../lib/types";
import { connectDB } from "../../../../lib/db";
import ServiceModel from "../../../../lib/models/Service";

export const dynamic = "force-dynamic";
export const metadata = { title: "Edit Service — Revica Admin" };

export default async function EditServicePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await connectDB();
  const doc = await ServiceModel.findById(id).lean();
  if (!doc) notFound();
  const service: Service = JSON.parse(JSON.stringify(doc));

  return (
    <div>
      <PageHeader title={`Edit: ${service.title}`} />
      <ServiceForm initial={service} id={service._id} />
    </div>
  );
}
