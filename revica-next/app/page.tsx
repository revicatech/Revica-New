import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import HomeAbout from "@/components/sections/HomeAbout";
import HomeWork from "@/components/sections/HomeWork";
import HomeServices from "@/components/sections/HomeServices";
import Process from "@/components/sections/Process";
import Reviews from "@/components/sections/Reviews";
import HomePricing from "@/components/sections/HomePricing";
import HomeBlog from "@/components/sections/HomeBlog";
import CtaMarquee from "@/components/sections/CtaMarquee";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <div className="page-wrapper">
      <Navbar />
      <div className="main-wrapper">
        <Hero />
        <HomeAbout />
        <HomeWork />
        <HomeServices />
        <Process />
        {/* <Reviews /> */}
        <HomePricing />
        <HomeBlog />
        <CtaMarquee />
      </div>
      <Footer />
    </div>
  );
}
