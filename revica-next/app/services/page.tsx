import type { Metadata } from "next";
import Navbar from "@/components/sections/Navbar";
import ServicesHero from "@/components/sections/ServicesHero";
import ServicesDetail from "@/components/sections/ServicesDetail";
import ServicesApproach from "@/components/sections/ServicesApproach";
import Reviews from "@/components/sections/Reviews";
import CtaMarquee from "@/components/sections/CtaMarquee";
import Footer from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "Services — Revica | Global Digital Agency",
  description:
    "From brand identity and UI/UX design to web development and content creation — explore the full suite of digital services Revica offers for ambitious brands.",
  openGraph: {
    title: "Services — Revica | Global Digital Agency",
    description:
      "From brand identity and UI/UX design to web development and content creation — explore the full suite of digital services Revica offers for ambitious brands.",
    images: ["/assets/images/og-preview.png"],
    type: "website",
  },
};

export default function ServicesPage() {
  return (
    <div className="page-wrapper">
      <Navbar />
      <div className="main-wrapper">
        <ServicesHero />
        <ServicesDetail />
        <ServicesApproach />
        <Reviews />
        <CtaMarquee />
      </div>
      <Footer />
    </div>
  );
}
