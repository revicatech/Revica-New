// @ts-nocheck
"use client";
import { useRef } from "react";
import { SplitLetters } from "@/components/primitives";
import { gsap, useGSAP } from "@/lib/gsap";

export default function WorkHero() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const root = rootRef.current;

    // Caption badge fade-up
    const caption = root.querySelector(".caption");
    if (caption) {
      gsap.fromTo(caption, { opacity: 0, y: 20 }, {
        opacity: 1, y: 0, duration: 0.55, ease: "power3.out", delay: 0.2,
      });
    }

    // Large heading letter clip reveal
    const heroLetters = root.querySelectorAll(".work-hero-title [class*='gsap_split_letter']");
    if (heroLetters.length) {
      gsap.fromTo(heroLetters,
        { yPercent: 100 },
        { yPercent: 0, duration: 0.9, ease: "power3.out", stagger: 0.035, delay: 0.4 }
      );
    }

    // Tagline fade up
    const tagline = root.querySelector(".work-hero-tagline");
    if (tagline) {
      gsap.fromTo(tagline,
        { yPercent: 40, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.85, ease: "power3.out", delay: 0.65 }
      );
    }

    // Parallax on bg image
    const bg = root.querySelector(".work-hero-bg-wrapper");
    if (bg) {
      gsap.to(bg, {
        yPercent: 18, ease: "none",
        scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true },
      });
    }
  }, { scope: rootRef });

  return (
    <section className="work-hero" ref={rootRef}
      style={{ position: "relative", overflow: "hidden", minHeight: "85vh",
               display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
      {/* Background */}
      <div className="work-hero-bg-wrapper"
        style={{ position: "absolute", inset: 0, zIndex: 0 }}>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(13,13,13,0.45) 0%, rgba(13,13,13,0.82) 100%)", zIndex: 1 }} />
        <img
          src="/assets/images/hero-bg-img-2.webp"
          alt="Revica work background"
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        />
      </div>

      {/* Content */}
      <div className="container" style={{ position: "relative", zIndex: 2, paddingBottom: "6rem", paddingTop: "14rem" }}>
        <div className="caption" style={{ marginBottom: "2rem", paddingTop: "3rem" }}>
          <img loading="lazy" src="/assets/images/caption-icon.svg" alt="Caption Icon" className="caption-icon uf-spin" />
          <div className="paragraph-p2" style={{ color: "#fffef5" }}>Portfolio</div>
        </div>

        <div className="work-hero-title"
          aria-label="Our Selected Works"
          style={{ overflow: "hidden", marginBottom: "3rem" }}>
          <h1 style={{ margin: 0, color: "#fffef5" }}>
            <SplitLetters text="Our Selected" />{" "}
            <span className="italic-text"><SplitLetters text="Works" /></span>
          </h1>
        </div>

        <p className="work-hero-tagline paragraph-p1"
          style={{ maxWidth: "52ch", color: "rgba(255,254,245,0.8)", margin: 0 }}>
          A showcase of the digital products, brand identities, and experiences we've
          crafted for ambitious businesses around the world.
        </p>
      </div>
    </section>
  );
}
