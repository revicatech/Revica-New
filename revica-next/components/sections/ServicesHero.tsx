// @ts-nocheck
"use client";
import { useRef } from "react";
import { SplitLetters, ButtonWithIcon } from "@/components/primitives";
import { gsap, useGSAP } from "@/lib/gsap";
import { animateButtonIcons } from "@/lib/sectionAnimations";

export default function ServicesHero() {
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
    const heroLetters = root.querySelectorAll(".services-hero-title [class*='gsap_split_letter']");
    if (heroLetters.length) {
      gsap.fromTo(heroLetters,
        { yPercent: 100 },
        { yPercent: 0, duration: 0.9, ease: "power3.out", stagger: 0.035, delay: 0.4 }
      );
    }

    // Tagline + CTA fade up
    const bottom = root.querySelector(".services-hero-bottom-block");
    if (bottom) {
      gsap.fromTo(bottom,
        { yPercent: 40, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.85, ease: "power3.out", delay: 0.65 }
      );
    }

    // Parallax on bg image
    const bg = root.querySelector(".services-hero-bg-wrapper");
    if (bg) {
      gsap.to(bg, {
        yPercent: 18, ease: "none",
        scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true },
      });
    }

    animateButtonIcons(root);
  }, { scope: rootRef });

  return (
    <section className="services-hero" ref={rootRef}
      style={{ position: "relative", overflow: "hidden", minHeight: "85vh",
               display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
      {/* Background */}
      <div className="services-hero-bg-wrapper"
        style={{ position: "absolute", inset: 0, zIndex: 0 }}>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(13,13,13,0.50) 0%, rgba(13,13,13,0.80) 100%)", zIndex: 1 }} />
        <img
          src="/assets/images/hero-bg-img-3.webp"
          alt="Revica services background"
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        />
      </div>

      {/* Content */}
      <div className="container page-vertical-padding" style={{ position: "relative", zIndex: 2, paddingBottom: "6rem", paddingTop: "14rem" }}>
        <div className="caption" style={{ marginBottom: "2rem", paddingTop: "3rem" }}>
          <img loading="lazy" src="/assets/images/caption-icon-lime.svg" alt="Caption Icon" className="caption-icon uf-spin" />
          <div className="paragraph-p2" style={{ color: "#fffef5" }}>What We Do</div>
        </div>

        <div className="services-hero-title"
          aria-label="AI Agents and Digital Products"
          style={{ overflow: "hidden", marginBottom: "3rem" }}>
          <h1 style={{ margin: 0, color: "#fffef5" }}>
            <SplitLetters text="AI Agents &" />{" "}
            <span className="italic-text"><SplitLetters text="Digital Products" /></span>
          </h1>
        </div>

        <div className="services-hero-bottom-block"
          style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between",
                   flexWrap: "wrap", gap: "2rem" }}>
          <p className="paragraph-p1"
            style={{ maxWidth: "52ch", color: "rgba(255,254,245,0.8)", margin: 0 }}>
            From productized AI agents to the platforms they live in — we build
            systems that qualify, convert, and report, end to end, inside the
            tools you already run.
          </p>
          <a href="#services" className="button-primary w-inline-block">
            <div className="button-text-wrapper">
              <div className="button-text" aria-label="Explore Services">
                <SplitLetters text="Explore Services" />
              </div>
              <div className="button-text" aria-label="Explore Services">
                <SplitLetters text="Explore Services" />
              </div>
            </div>
            <ButtonWithIcon src="/assets/images/arrow-white.svg" alt="Arrow right" />
          </a>
        </div>
      </div>
    </section>
  );
}
