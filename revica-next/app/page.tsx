export const dynamic = "force-dynamic";

import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import HomeAbout from "@/components/sections/HomeAbout";
import HomeWork from "@/components/sections/HomeWork";
import HomeServices from "@/components/sections/HomeServices";
import Process from "@/components/sections/Process";
import Blueprint from "@/components/sections/Blueprint";
import HomePricing from "@/components/sections/HomePricing";
import HomeBlog from "@/components/sections/HomeBlog";
import CtaMarquee from "@/components/sections/CtaMarquee";
import Footer from "@/components/sections/Footer";
import { getProjects, getServices, getBlogPosts } from "@/lib/queries";

export default async function Home() {
  const [projects, services, articles] = await Promise.all([
    getProjects(),
    getServices(),
    getBlogPosts(),
  ]);

  return (
    <div className="page-wrapper">
      <Navbar />
      <div className="main-wrapper">
        <Hero />
        <HomeAbout />
        <HomeWork projects={projects} />
        <HomeServices services={services} />
        <Process />
        <Blueprint />
        <HomePricing />
        <HomeBlog articles={articles} />
        <CtaMarquee />
      </div>
      <Footer />
    </div>
  );
}
