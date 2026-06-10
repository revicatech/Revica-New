// @ts-nocheck
"use client";
import { useRef } from "react";
import { SplitLetters } from "@/components/primitives";
import { gsap, useGSAP } from "@/lib/gsap";
import { animateSpinners } from "@/lib/sectionAnimations";

export default function ContactHero() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const root = rootRef.current;

    animateSpinners(root);

    // Caption fade-up
    const caption = root.querySelector(".caption");
    if (caption) {
      gsap.fromTo(caption, { opacity: 0, y: 20 }, {
        opacity: 1, y: 0, duration: 0.55, ease: "power3.out", delay: 0.2,
      });
    }

    // Hero heading letter clip reveal
    const heroLetters = root.querySelectorAll(".contact-hero-title [class*='gsap_split_letter']");
    if (heroLetters.length) {
      gsap.fromTo(heroLetters,
        { yPercent: 100 },
        { yPercent: 0, duration: 0.9, ease: "power3.out", stagger: 0.03, delay: 0.4 }
      );
    }

    // Bottom tagline fade-up
    const bottom = root.querySelector(".contact-hero-tagline");
    if (bottom) {
      gsap.fromTo(bottom,
        { yPercent: 30, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.8, ease: "power3.out", delay: 0.65 }
      );
    }

    // Parallax bg
    const bg = root.querySelector(".contact-hero-bg-wrapper");
    if (bg) {
      gsap.to(bg, {
        yPercent: 18, ease: "none",
        scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true },
      });
    }
  }, { scope: rootRef });

  return (
    <section
      className="contact-hero"
      ref={rootRef}
      style={{
        position: "relative",
        overflow: "hidden",
        minHeight: "75vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
      }}
    >
      {/* Background */}
      <div
        className="contact-hero-bg-wrapper"
        style={{ position: "absolute", inset: 0, zIndex: 0 }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to bottom, rgba(13,13,13,0.5) 0%, rgba(13,13,13,0.8) 100%)",
            zIndex: 1,
          }}
        />
        <img
          src="/assets/images/hero-bg-img-2.webp"
          alt="Revica contact background"
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        />
      </div>

      {/* Content */}
      <div
        className="container page-vertical-padding"
        style={{ position: "relative", zIndex: 2, paddingBottom: "6rem", paddingTop: "14rem" }}
      >
        <div className="caption" style={{ marginBottom: "2rem" }}>
          <img
            loading="lazy"
            src="/assets/images/caption-icon.svg"
            alt="Caption Icon"
            className="caption-icon uf-spin"
          />
          <div className="paragraph-p2" style={{ color: "#fffef5" }}>
            Get in Touch
          </div>
        </div>

        <div
          className="contact-hero-title"
          aria-label="Let's Work Together"
          style={{ overflow: "hidden", marginBottom: "2.5rem" }}
        >
          <h1 style={{ margin: 0, color: "#fffef5" }}>
            <SplitLetters text="Let's Work" />{" "}
            <span className="italic-text">
              <SplitLetters text="Together" />
            </span>
          </h1>
        </div>

        <p
          className="paragraph-p1 contact-hero-tagline"
          style={{ maxWidth: "52ch", color: "rgba(255,254,245,0.8)", margin: 0 }}
        >
          Have a project in mind? We'd love to hear about it. Tell us what you're building
          and we'll get back to you within one business day.
        </p>
      </div>
    </section>
  );
}
