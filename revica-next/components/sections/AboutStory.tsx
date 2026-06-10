// @ts-nocheck
"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { animateCaptions, animateSpinners } from "@/lib/sectionAnimations";

const maskStyle = { position: "relative" as const, display: "block" as const, overflow: "hidden" as const };
const innerStyle = { position: "relative" as const, display: "block" as const };

export default function AboutStory() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const root = rootRef.current;
    animateCaptions(root);
    animateSpinners(root);

    // Title lines reveal
    const titleBlock = root.querySelector(".about-story-title-block");
    if (titleBlock) {
      const lines = titleBlock.querySelectorAll("[class*='gsap_split_line']:not([class*='-mask'])");
      if (lines.length) {
        gsap.fromTo(lines, { opacity: 0, yPercent: 100 }, {
          opacity: 1, yPercent: 0, duration: 0.85, ease: "power3.out", stagger: 0.12,
          scrollTrigger: { trigger: titleBlock, start: "top 85%", toggleActions: "play none none none" },
        });
      }
    }

    // Paragraphs stagger fade-up
    const paragraphs = root.querySelectorAll(".about-story-para");
    if (paragraphs.length) {
      gsap.fromTo(paragraphs, { opacity: 0, y: 28 }, {
        opacity: 1, y: 0, duration: 0.7, ease: "power3.out", stagger: 0.15,
        scrollTrigger: { trigger: paragraphs[0], start: "top 88%", toggleActions: "play none none none" },
      });
    }
  }, { scope: rootRef });

  return (
    <section className="about-story" ref={rootRef}>
      <div className="container">
        <div className="page-vertical-padding">
          {/* Top: caption + title left, paragraphs right */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "start", marginBottom: "5rem" }}
               className="about-story-grid">
            <div>
              <div className="caption" style={{ marginBottom: "2rem" }}>
                <img loading="lazy" src="/assets/images/caption-icon.svg" alt="Caption Icon" className="caption-icon uf-spin" />
                <div className="paragraph-p2">Our Story</div>
              </div>
              <div className="about-story-title-block"
                aria-label="Built from ambition, refined by craft.">
                <div className="gsap_split_line gsap_split_line1-mask" aria-hidden="true" style={maskStyle}>
                  <div className="gsap_split_line gsap_split_line1" aria-hidden="true" style={innerStyle}>
                    <div className="heading-style-h3">Built from <span className="italic-text">ambition,</span></div>
                  </div>
                </div>
                <div className="gsap_split_line gsap_split_line2-mask" aria-hidden="true" style={maskStyle}>
                  <div className="gsap_split_line gsap_split_line2" aria-hidden="true" style={innerStyle}>
                    <div className="heading-style-h3">refined by <span className="italic-text">craft.</span></div>
                  </div>
                </div>
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem", paddingTop: "4rem" }}>
              <p className="paragraph-p1 about-story-para">
                Revica started with a frustration: AI everywhere, yet most businesses still run their most repetitive workflows by hand. The demos were impressive. The deployed systems were rare. We set out to close that gap — to build agents that don't just answer questions, but own a job.
              </p>
              <p className="paragraph-p1 about-story-para">
                So we productized the work. Every agent we ship runs a defined pipeline — qualify the lead, package the conversation, hand off to the team, report the outcome — wired into the tools our clients already use. No research projects, no endless pilots. Scoped, built, deployed.
              </p>
              <p className="paragraph-p1 about-story-para">
                Around the agents, we build the rest: the web platforms they live in, the integrations they speak through, the interfaces that make them legible. We work remote-first, move like a focused studio, and hold everything we ship to a product team's standard.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
