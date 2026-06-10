// @ts-nocheck
"use client";
import { useRef } from "react";
import { SplitLetters } from "@/components/primitives";
import { gsap, useGSAP } from "@/lib/gsap";
import { animateSpinners } from "@/lib/sectionAnimations";

export default function BlogHero() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const root = rootRef.current;

    // Caption badge fade-up on load
    const caption = root.querySelector(".caption");
    if (caption) {
      gsap.fromTo(caption,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.55, ease: "power3.out", delay: 0.2 }
      );
    }

    // Per-letter clip reveal on the heading
    const heroLetters = root.querySelectorAll(".blog-hero-title [class*='gsap_split_letter']");
    if (heroLetters.length) {
      gsap.fromTo(heroLetters,
        { yPercent: 100 },
        { yPercent: 0, duration: 0.9, ease: "power3.out", stagger: 0.03, delay: 0.38 }
      );
    }

    // Bottom row fade + slide up
    const bottom = root.querySelector(".blog-hero-bottom-row");
    if (bottom) {
      gsap.fromTo(bottom,
        { opacity: 0, y: 36 },
        { opacity: 1, y: 0, duration: 0.85, ease: "power3.out", delay: 0.62 }
      );
    }

    // Divider line draw-in
    const divider = root.querySelector(".blog-hero-divider");
    if (divider) {
      gsap.fromTo(divider,
        { scaleX: 0, transformOrigin: "left center" },
        { scaleX: 1, duration: 0.9, ease: "power3.inOut", delay: 0.55 }
      );
    }

    // Parallax on bg
    const bg = root.querySelector(".blog-hero-bg-wrapper");
    if (bg) {
      gsap.to(bg, {
        yPercent: 18, ease: "none",
        scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true },
      });
    }

    animateSpinners(root);
  }, { scope: rootRef });

  return (
    <section
      className="blog-hero"
      ref={rootRef}
      style={{
        position: "relative",
        overflow: "hidden",
        minHeight: "85vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
      }}
    >
      {/* Background — uses hero-bg-img-3 so it differs from About & Work */}
      <div
        className="blog-hero-bg-wrapper"
        style={{ position: "absolute", inset: 0, zIndex: 0 }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(160deg, rgba(13,13,13,0.35) 0%, rgba(13,13,13,0.88) 100%)",
            zIndex: 1,
          }}
        />
        <img
          src="/assets/images/hero-bg-img-3.webp"
          alt="Revica blog background"
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        />
      </div>

      {/* Content */}
      <div
        className="container page-vertical-padding"
        style={{
          position: "relative",
          zIndex: 2,
          paddingTop: "14rem",
          paddingBottom: "5rem",
        }}
      >
        {/* Caption */}
        <div className="caption" style={{ marginBottom: "2rem" }}>
          <img
            loading="lazy"
            src="/assets/images/caption-icon.svg"
            alt="Caption Icon"
            className="caption-icon uf-spin"
          />
          <div className="paragraph-p2" style={{ color: "#fffef5" }}>Editorial</div>
        </div>

        {/* Heading */}
        <div
          className="blog-hero-title"
          aria-label="Insights & Articles"
          style={{ overflow: "hidden", marginBottom: "2.5rem" }}
        >
          <h1 style={{ margin: 0, color: "#fffef5" }}>
            <SplitLetters text="Insights" />{" "}
            <span className="italic-text">
              <SplitLetters text="& Articles" />
            </span>
          </h1>
        </div>

        {/* Divider */}
        <div
          className="blog-hero-divider"
          style={{
            height: "1px",
            background: "rgba(255,254,245,0.25)",
            marginBottom: "2rem",
          }}
        />

        {/* Bottom row — tagline + stats */}
        <div
          className="blog-hero-bottom-row"
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "2rem",
          }}
        >
          <p
            className="paragraph-p1"
            style={{ maxWidth: "46ch", color: "rgba(255,254,245,0.8)", margin: 0 }}
          >
            Deep dives, practical guides, and perspectives on digital product design, AI,
            and the craft of building for the web.
          </p>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-end",
              gap: "0.4rem",
            }}
          >
            <span
              style={{
                fontFamily: "'Instrument Serif', serif",
                fontStyle: "italic",
                fontSize: "clamp(3rem, 6vw, 5rem)",
                lineHeight: 1,
                color: "#fffef5",
              }}
            >
              06
            </span>
            <span className="paragraph-p3" style={{ color: "rgba(255,254,245,0.55)" }}>
              Articles Published
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
