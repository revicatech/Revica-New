export const dynamic = "force-dynamic";

import type { Metadata } from "next";
import Navbar from "@/components/sections/Navbar";
import BlogHero from "@/components/sections/BlogHero";
import BlogGrid from "@/components/sections/BlogGrid";
import CtaMarquee from "@/components/sections/CtaMarquee";
import Footer from "@/components/sections/Footer";
import { getBlogPosts } from "@/lib/queries";

export const metadata: Metadata = {
  title: "Blog — Revica | Insights & Articles",
  description:
    "Deep dives, practical guides, and perspectives on digital product design, AI, and the craft of building for the web — from the team at Revica.",
  openGraph: {
    title: "Blog — Revica | Insights & Articles",
    description:
      "Deep dives, practical guides, and perspectives on digital product design, AI, and the craft of building for the web — from the team at Revica.",
    images: ["/assets/images/og-preview.png"],
    type: "website",
  },
};

export default async function BlogPage() {
  const articles = await getBlogPosts();
  return (
    <div className="page-wrapper">
      <Navbar />
      <div className="main-wrapper">
        <BlogHero />
        <BlogGrid articles={articles} />
        <CtaMarquee />
      </div>
      <Footer />
    </div>
  );
}
