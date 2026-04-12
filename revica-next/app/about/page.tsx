import type { Metadata } from "next";
import Navbar from "@/components/sections/Navbar";
import AboutHero from "@/components/sections/AboutHero";
import AboutStory from "@/components/sections/AboutStory";
import AboutValues from "@/components/sections/AboutValues";
import AboutTeam from "@/components/sections/AboutTeam";
import Process from "@/components/sections/Process";
import Reviews from "@/components/sections/Reviews";
import CtaMarquee from "@/components/sections/CtaMarquee";
import Footer from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "About — Revica | Global Digital Agency",
  description:
    "Learn about Revica — our story, values, and the team behind the digital products we build for ambitious brands worldwide.",
  openGraph: {
    title: "About — Revica | Global Digital Agency",
    description:
      "Learn about Revica — our story, values, and the team behind the digital products we build for ambitious brands worldwide.",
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
        <AboutTeam />
        <Process />
        <Reviews />
        <CtaMarquee />
      </div>
      <Footer />
    </div>
  );
}
