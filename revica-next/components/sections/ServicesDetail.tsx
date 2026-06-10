// @ts-nocheck
"use client";
import { useRef } from "react";
import { SplitLetters, ButtonWithIcon } from "@/components/primitives";
import { gsap, useGSAP } from "@/lib/gsap";
import { animateCaptions, animateSectionTitles, animateSpinners } from "@/lib/sectionAnimations";
import type { Service } from "@/lib/types";

// Static fallback: the page must show Revica's real services even when the
// database is unreachable (queries fail soft and return []). CMS entries,
// when present, take precedence.
const FALLBACK_SERVICES = [
  {
    _id: "fb-agents",
    number: "01",
    title: "AI Agents",
    description:
      "Productized agents that own a complete workflow — qualifying inbound leads, following up, routing handoffs to your team, and reporting every outcome. Not chatbots: systems with a job description.",
    capabilities: ["Lead Qualification", "Automated Follow-up", "Smart Hand-off", "Outcome Reporting"],
  },
  {
    _id: "fb-integration",
    number: "02",
    title: "AI Integration & Automation",
    description:
      "Intelligence wired into the stack you already run — retrieval over your documents, vision over your media, automation across your pipelines. Your tools, made smarter.",
    capabilities: ["RAG Pipelines", "Vision & OCR", "Workflow Automation", "API Orchestration"],
  },
  {
    _id: "fb-web",
    number: "03",
    title: "Web Development",
    description:
      "Marketing sites and web platforms engineered like products: fast, measurable, and built to convert — held to the same standard we hold our own.",
    capabilities: ["Next.js Platforms", "Marketing Sites", "Performance", "SEO Foundations"],
  },
  {
    _id: "fb-design",
    number: "04",
    title: "Product & UX Design",
    description:
      "Interfaces with a high bar — type-forward, motion-aware, and ruthless about clarity. Design that makes the engineering legible.",
    capabilities: ["UI/UX Design", "Design Systems", "Prototyping", "Motion Design"],
  },
];

export default function ServicesDetail({ services = [] }: { services?: Service[] }) {
  const rootRef = useRef<HTMLElement>(null);
  const rows = services.length ? services : FALLBACK_SERVICES;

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
              aria-label="Four disciplines. One system.">
              <div className="gsap_split_line gsap_split_line1-mask" aria-hidden="true" style={maskStyle}>
                <div className="gsap_split_line gsap_split_line1" aria-hidden="true" style={innerStyle}>
                  <h2 style={{ margin: 0 }}>Four disciplines.</h2>
                </div>
              </div>
              <div className="gsap_split_line gsap_split_line2-mask" aria-hidden="true" style={maskStyle}>
                <div className="gsap_split_line gsap_split_line2" aria-hidden="true" style={innerStyle}>
                  <h2 style={{ margin: 0 }}>One <span className="italic-text">system.</span></h2>
                </div>
              </div>
            </div>
          </div>

          {/* ── Service rows ────────────────────────────── */}
          <div style={{ display: "flex", flexDirection: "column" }}>
            {rows.map((svc) => (
              <div key={svc._id} className="sd-row"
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
                              letterSpacing: "0.12em", color: "#070707",
                              flexShrink: 0, paddingTop: "0.3rem" }}>
                    {svc.number}
                  </span>
                  <h2 className="sd-row-heading italic-text"
                    style={{ margin: 0, lineHeight: 1.05,
                              fontSize: "clamp(2.8rem, 6vw, 5.5rem)", fontWeight: 400 }}>
                    {svc.title}
                  </h2>
                </div>

                {/* Row body: description left, capabilities right */}
                <div className="sd-row-right"
                  style={{ display: "grid", gridTemplateColumns: "1fr 1fr",
                            gap: "4rem", alignItems: "start" }}>
                  <p className="paragraph-p1"
                    style={{ margin: 0, color: "rgba(13,13,13,0.72)", maxWidth: "52ch" }}>
                    {svc.longDescription || svc.description}
                  </p>

                  <div>
                    <div style={{ fontSize: "0.7rem", letterSpacing: "0.14em", textTransform: "uppercase",
                                  color: "rgba(13,13,13,0.4)", marginBottom: "1rem" }}>
                      What's Included
                    </div>
                    <div className="sd-tags"
                      style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                      {(svc.capabilities || []).map((cap) => (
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
