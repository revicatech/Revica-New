export const dynamic = "force-dynamic";

import type { Metadata } from "next";
import Navbar from "@/components/sections/Navbar";
import ServicesHero from "@/components/sections/ServicesHero";
import ServicesDetail from "@/components/sections/ServicesDetail";
import ServicesApproach from "@/components/sections/ServicesApproach";
import CtaMarquee from "@/components/sections/CtaMarquee";
import Footer from "@/components/sections/Footer";
import { getServices } from "@/lib/queries";

export const metadata: Metadata = {
  title: "Services — Revica | AI Agents & Digital Products",
  description:
    "AI agents, AI integration & automation, web development, and product design — four disciplines, one system. Built to qualify, convert, and report inside the tools you already run.",
  openGraph: {
    title: "Services — Revica | AI Agents & Digital Products",
    description:
      "AI agents, AI integration & automation, web development, and product design — four disciplines, one system. Built to qualify, convert, and report inside the tools you already run.",
    images: ["/assets/images/og-preview.png"],
    type: "website",
  },
};

export default async function ServicesPage() {
  const services = await getServices();
  return (
    <div className="page-wrapper">
      <Navbar />
      <div className="main-wrapper">
        <ServicesHero />
        <ServicesDetail services={services} />
        <ServicesApproach />
        <CtaMarquee />
      </div>
      <Footer />
    </div>
  );
}
