import type { Metadata } from "next";
import Navbar from "@/components/sections/Navbar";
import WorkHero from "@/components/sections/WorkHero";
import WorkGrid from "@/components/sections/WorkGrid";
import CtaMarquee from "@/components/sections/CtaMarquee";
import Footer from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "Work — Revica | Global Digital Agency",
  description:
    "Explore Revica's portfolio of digital products, brand identities, and web experiences crafted for ambitious businesses worldwide.",
  openGraph: {
    title: "Work — Revica | Global Digital Agency",
    description:
      "Explore Revica's portfolio of digital products, brand identities, and web experiences crafted for ambitious businesses worldwide.",
    images: ["/assets/images/og-preview.png"],
    type: "website",
  },
};

export default function WorkPage() {
  return (
    <div className="page-wrapper">
      <Navbar />
      <div className="main-wrapper">
        <WorkHero />
        <WorkGrid />
        <CtaMarquee />
      </div>
      <Footer />
    </div>
  );
}
