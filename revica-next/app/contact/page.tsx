import type { Metadata } from "next";
import Navbar from "@/components/sections/Navbar";
import ContactHero from "@/components/sections/ContactHero";
import ContactSection from "@/components/sections/ContactSection";
import CtaMarquee from "@/components/sections/CtaMarquee";
import Footer from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "Contact — Revica | AI Agents & Digital Products",
  description:
    "Get in touch with Revica. Tell us about your project and we'll get back to you within one business day.",
  openGraph: {
    title: "Contact — Revica | AI Agents & Digital Products",
    description:
      "Get in touch with Revica. Tell us about your project and we'll get back to you within one business day.",
    images: ["/assets/images/og-preview.png"],
    type: "website",
  },
};

export default function ContactPage() {
  return (
    <div className="page-wrapper">
      <Navbar />
      <div className="main-wrapper">
        <ContactHero />
        <ContactSection />
        <CtaMarquee />
      </div>
      <Footer />
    </div>
  );
}
