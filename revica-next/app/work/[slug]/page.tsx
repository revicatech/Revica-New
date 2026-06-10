export const dynamic = "force-dynamic";

import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Navbar from "@/components/sections/Navbar";
import WorkDetail from "@/components/sections/WorkDetail";
import CtaMarquee from "@/components/sections/CtaMarquee";
import Footer from "@/components/sections/Footer";
import { getProject, getProjects } from "@/lib/queries";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  try {
    const projects = await getProjects();
    return projects.map((p) => ({ slug: p.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) {
    return { title: "Project Not Found — Revica" };
  }
  return {
    title: `${project.title} — Revica`,
    description: project.description || `${project.title} by Revica — ${project.category}`,
    openGraph: {
      title: `${project.title} — Revica`,
      description: project.description || `${project.title} by Revica — ${project.category}`,
      images: [project.image],
      type: "website",
    },
  };
}

export default async function WorkDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) notFound();

  return (
    <div className="page-wrapper">
      <Navbar />
      <div className="main-wrapper">
        <WorkDetail project={project} />
        <CtaMarquee />
      </div>
      <Footer />
    </div>
  );
}
