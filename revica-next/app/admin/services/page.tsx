import Link from "next/link";
import PageHeader from "../../../components/admin/ui/PageHeader";
import Button from "../../../components/admin/ui/Button";
import ServicesTable from "./ServicesTable";
import { connectDB } from "../../../lib/db";
import ServiceModel from "../../../lib/models/Service";
import type { Service } from "../../../lib/types";

export const dynamic = "force-dynamic";
export const metadata = { title: "Services — Revica Admin" };

export default async function ServicesPage() {
  await connectDB();
  const docs = await ServiceModel.find().sort({ order: 1, createdAt: 1 }).lean();
  const services: Service[] = JSON.parse(JSON.stringify(docs));

  return (
    <div>
      <PageHeader
        title="Services"
        action={
          <Link href="/admin/services/new">
            <Button>+ New Service</Button>
          </Link>
        }
      />
      <ServicesTable services={services} />
    </div>
  );
}
