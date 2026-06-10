export const dynamic = "force-dynamic";

import type { Metadata } from "next";
import Navbar from "@/components/sections/Navbar";
import WorkHero from "@/components/sections/WorkHero";
import WorkGrid from "@/components/sections/WorkGrid";
import CtaMarquee from "@/components/sections/CtaMarquee";
import Footer from "@/components/sections/Footer";
import { getProjects } from "@/lib/queries";

export const metadata: Metadata = {
  title: "Work — Revica | AI Agents & Digital Products",
  description:
    "Explore Revica's work — AI agents in production, web platforms, and digital products built for ambitious businesses.",
  openGraph: {
    title: "Work — Revica | AI Agents & Digital Products",
    description:
      "Explore Revica's work — AI agents in production, web platforms, and digital products built for ambitious businesses.",
    images: ["/assets/images/og-preview.png"],
    type: "website",
  },
};

export default async function WorkPage() {
  const projects = await getProjects();
  return (
    <div className="page-wrapper">
      <Navbar />
      <div className="main-wrapper">
        <WorkHero />
        <WorkGrid projects={projects} />
        <CtaMarquee />
      </div>
      <Footer />
    </div>
  );
}
