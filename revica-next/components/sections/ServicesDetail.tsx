// @ts-nocheck
"use client";
import { useRef } from "react";
import { SplitLetters, ButtonWithIcon } from "@/components/primitives";
import { gsap, useGSAP } from "@/lib/gsap";
import { animateCaptions, animateSectionTitles, animateSpinners } from "@/lib/sectionAnimations";

const SERVICES = [
  {
    number: "01",
    name: "Brand & Identity",
    nameItalic: "Identity",
    namePlain: "Brand &",
    description:
      "A brand is not a logo — it is the feeling a company leaves behind. We develop complete identity systems rooted in strategy: naming, mark-making, colour, typography, and the visual logic that holds everything together across every touchpoint.",
    capabilities: [
      "Logo & Mark Design",
      "Brand Strategy",
      "Visual Identity System",
      "Typography & Colour",
      "Brand Guidelines",
      "Messaging & Voice",
    ],
    image: "/assets/images/service-img-01.webp",
  },
  {
    number: "02",
    name: "UI/UX Design",
    nameItalic: "Design",
    namePlain: "UI/UX",
    description:
      "Great interfaces are invisible — they guide users without friction, delight without distraction, and convert without pressure. Our design process starts with deep user research and ends with pixel-precise handoff, with rigorous prototyping in between.",
    capabilities: [
      "UX Research",
      "User Journey Mapping",
      "Wireframing",
      "Interactive Prototypes",
      "Design Systems",
      "Usability Testing",
    ],
    image: "/assets/images/service-img-02.webp",
  },
  {
    number: "03",
    name: "Web Development",
    nameItalic: "Development",
    namePlain: "Web",
    description:
      "We build digital products that perform. Our engineering team works across the full stack — from architecting back-end APIs to crafting front-end experiences that load fast, animate smoothly, and scale confidently under production load.",
    capabilities: [
      "React / Next.js",
      "Node.js & APIs",
      "E-Commerce",
      "CMS Integration",
      "Performance Optimisation",
      "Accessibility (WCAG)",
    ],
    image: "/assets/images/service-img-03.webp",
  },
  {
    number: "04",
    name: "Content Creation",
    nameItalic: "Creation",
    namePlain: "Content",
    description:
      "Content without strategy is noise. We produce purposeful material — written, visual, and video — that is audience-first and brand-coherent. From editorial calendars to campaign assets, every piece is built to earn attention and drive action.",
    capabilities: [
      "Copywriting & Editing",
      "Art Direction",
      "Photography & Video",
      "Social Media Assets",
      "SEO Content Strategy",
      "Campaign Production",
    ],
    image: "/assets/images/service-img-04.webp",
  },
];

export default function ServicesDetail() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const root = rootRef.current;
    animateCaptions(root);
    animateSpinners(root);

    // Intro title line reveal
    const introTitle = root.querySelector(".sd-intro-title");
    if (introTitle) {
      const lines = introTitle.querySelectorAll("[class*='gsap_split_line']:not([class*='-mask'])");
      if (lines.length) {
        gsap.fromTo(lines, { yPercent: 100 }, {
          yPercent: 0, duration: 0.85, ease: "power3.out", stagger: 0.12,
          scrollTrigger: { trigger: introTitle, start: "top 85%", toggleActions: "play none none none" },
        });
      }
    }

    // Each service row: border line draws left-to-right, then content fades up
    root.querySelectorAll(".sd-row").forEach((row, i) => {
      const line = row.querySelector(".sd-row-line");
      const number = row.querySelector(".sd-row-number");
      const heading = row.querySelector(".sd-row-heading");
      const right = row.querySelector(".sd-row-right");

      const tl = gsap.timeline({
        scrollTrigger: { trigger: row, start: "top 82%", toggleActions: "play none none none" },
      });

      if (line) tl.fromTo(line, { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: "power3.inOut", transformOrigin: "left" }, 0);
      if (number) tl.fromTo(number, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }, 0.1);
      if (heading) tl.fromTo(heading, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.65, ease: "power3.out" }, 0.2);
      if (right) tl.fromTo(right, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.65, ease: "power3.out" }, 0.35);
    });

    // Capability tags stagger inside each row
    root.querySelectorAll(".sd-tags").forEach((tagsBlock) => {
      const tags = tagsBlock.querySelectorAll(".sd-tag");
      if (!tags.length) return;
      gsap.fromTo(tags, { opacity: 0, y: 10 }, {
        opacity: 1, y: 0, duration: 0.4, ease: "power2.out", stagger: 0.06,
        scrollTrigger: { trigger: tagsBlock, start: "top 88%", toggleActions: "play none none none" },
      });
    });
  }, { scope: rootRef });

  const maskStyle = { position: "relative" as const, display: "block" as const, overflow: "hidden" as const };
  const innerStyle = { position: "relative" as const, display: "block" as const };

  return (
    <section className="services-detail" ref={rootRef}
      style={{ background: "#fffef5" }}>
      <div className="container">
        <div className="page-vertical-padding">

          {/* ── Intro block ─────────────────────────────── */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start",
                        flexWrap: "wrap", gap: "3rem", marginBottom: "6rem" }}>
            <div style={{ flex: "0 0 auto" }}>
              <div className="caption">
                <img loading="lazy" src="/assets/images/caption-icon.svg" alt="Caption Icon"
                  className="caption-icon uf-spin" />
                <div className="paragraph-p2">Our Services</div>
              </div>
            </div>

            <div className="sd-intro-title" style={{ flex: "1 1 500px", maxWidth: "700px" }}
              aria-label="Four disciplines. One vision.">
              <div className="gsap_split_line gsap_split_line1-mask" aria-hidden="true" style={maskStyle}>
                <div className="gsap_split_line gsap_split_line1" aria-hidden="true" style={innerStyle}>
                  <h2 style={{ margin: 0 }}>Four disciplines.</h2>
                </div>
              </div>
              <div className="gsap_split_line gsap_split_line2-mask" aria-hidden="true" style={maskStyle}>
                <div className="gsap_split_line gsap_split_line2" aria-hidden="true" style={innerStyle}>
                  <h2 style={{ margin: 0 }}>One <span className="italic-text">vision.</span></h2>
                </div>
              </div>
            </div>
          </div>

          {/* ── Service rows ────────────────────────────── */}
          <div style={{ display: "flex", flexDirection: "column" }}>
            {SERVICES.map((svc) => (
              <div key={svc.number} className="sd-row"
                style={{ paddingBottom: "4rem", marginBottom: "4rem" }}>

                {/* Hairline */}
                <div className="sd-row-line"
                  style={{ height: "1px", background: "rgba(13,13,13,0.15)",
                            marginBottom: "2.5rem", transformOrigin: "left" }} />

                {/* Row header: number + service name */}
                <div style={{ display: "flex", alignItems: "baseline", gap: "1.5rem", marginBottom: "2.5rem",
                              flexWrap: "wrap" }}>
                  <span className="sd-row-number"
                    style={{ fontFamily: "var(--font-mono, monospace)", fontSize: "0.8rem",
                              letterSpacing: "0.12em", color: "var(--brand-color, #c8ff00)",
                              flexShrink: 0, paddingTop: "0.3rem" }}>
                    {svc.number}
                  </span>
                  <h2 className="sd-row-heading italic-text"
                    style={{ margin: 0, lineHeight: 1.05,
                              fontSize: "clamp(2.8rem, 6vw, 5.5rem)", fontWeight: 400 }}>
                    {svc.name}
                  </h2>
                </div>

                {/* Row body: description left, capabilities right */}
                <div className="sd-row-right"
                  style={{ display: "grid", gridTemplateColumns: "1fr 1fr",
                            gap: "4rem", alignItems: "start" }}>
                  <p className="paragraph-p1"
                    style={{ margin: 0, color: "rgba(13,13,13,0.72)", maxWidth: "52ch" }}>
                    {svc.description}
                  </p>

                  <div>
                    <div style={{ fontSize: "0.7rem", letterSpacing: "0.14em", textTransform: "uppercase",
                                  color: "rgba(13,13,13,0.4)", marginBottom: "1rem" }}>
                      What's Included
                    </div>
                    <div className="sd-tags"
                      style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                      {svc.capabilities.map((cap) => (
                        <span key={cap} className="sd-tag"
                          style={{ display: "inline-block", padding: "0.35rem 0.85rem",
                                    border: "1px solid rgba(13,13,13,0.2)", borderRadius: "100px",
                                    fontSize: "0.82rem", letterSpacing: "0.02em",
                                    color: "rgba(13,13,13,0.8)", background: "transparent" }}>
                          {cap}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
