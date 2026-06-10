import type { Metadata } from "next";
import Navbar from "@/components/sections/Navbar";
import AboutHero from "@/components/sections/AboutHero";
import AboutStory from "@/components/sections/AboutStory";
import AboutValues from "@/components/sections/AboutValues";
import Process from "@/components/sections/Process";
import CtaMarquee from "@/components/sections/CtaMarquee";
import Footer from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "About — Revica | AI Agents & Digital Products",
  description:
    "Why Revica exists: AI everywhere, yet real work still done by hand. We build productized agents that own a job — qualify, package, hand off, report — and the digital products around them.",
  openGraph: {
    title: "About — Revica | AI Agents & Digital Products",
    description:
      "Why Revica exists: AI everywhere, yet real work still done by hand. We build productized agents that own a job — qualify, package, hand off, report — and the digital products around them.",
    images: ["/assets/images/og-preview.png"],
    type: "website",
  },
};

export default function AboutPage() {
  return (
    <div className="page-wrapper">
      <Navbar />
      <div className="main-wrapper">
        <AboutHero />
        <AboutStory />
        <AboutValues />
        <Process />
        <CtaMarquee />
      </div>
      <Footer />
    </div>
  );
}
