// @ts-nocheck
"use client";
import { useRef } from "react";
import { SplitLetters, ButtonWithIcon } from "@/components/primitives";
import { gsap, useGSAP } from "@/lib/gsap";
import { animateCaptions, animateSectionTitles, animateButtonIcons, animateSpinners } from "@/lib/sectionAnimations";

const PILLARS = [
  {
    number: "01",
    label: "Diagnose First",
    body: "Before a single wireframe is drawn or a line written, we invest time understanding your business — its constraints, its audiences, and what success actually looks like. Solutions built on assumptions fail fast.",
  },
  {
    number: "02",
    label: "Design with Intent",
    body: "Every visual and structural decision is justified by a reason, not a preference. We bring your team into the process early so there are no surprises at handoff and no rework after launch.",
  },
  {
    number: "03",
    label: "Deliver & Iterate",
    body: "We ship in stages, not silence. You see real work in real environments from week one. After launch, we stay close — monitoring, optimising, and iterating based on how real users actually behave.",
  },
];

export default function ServicesApproach() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const root = rootRef.current;
    animateCaptions(root);
    animateSectionTitles(root);
    animateSpinners(root);
    animateButtonIcons(root);

    // Pillar cards stagger in
    const cards = root.querySelectorAll(".sa-pillar");
    if (cards.length) {
      gsap.fromTo(cards, { opacity: 0, y: 48 }, {
        opacity: 1, y: 0, duration: 0.75, ease: "power3.out", stagger: 0.18,
        scrollTrigger: { trigger: cards[0].parentElement, start: "top 82%", toggleActions: "play none none none" },
      });
    }

    // Divider lines draw in
    root.querySelectorAll(".sa-divider").forEach((line) => {
      gsap.fromTo(line, { scaleX: 0 }, {
        scaleX: 1, duration: 0.7, ease: "power3.inOut", transformOrigin: "left",
        scrollTrigger: { trigger: line, start: "top 88%", toggleActions: "play none none none" },
      });
    });
  }, { scope: rootRef });

  return (
    <section className="services-approach" ref={rootRef}
      style={{ background: "#0d0d0d" }}>
      <div className="container">
        <div className="page-vertical-padding">
          <div className="section-padding-large">

            {/* ── Top block ───────────────────────────────── */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end",
                          flexWrap: "wrap", gap: "2rem", marginBottom: "5rem" }}>
              <div>
                <div className="caption" style={{ marginBottom: "2rem" }}>
                  <img loading="lazy" src="/assets/images/caption-icon-lime.svg" alt="Caption Icon"
                    className="caption-icon uf-spin" />
                  <div className="paragraph-p2" style={{ color: "#fffef5" }}>How We Work</div>
                </div>
                <div className="section-title-animation"
                  aria-label="Our Engagement Model"
                  style={{ overflow: "hidden" }}>
                  <h2 style={{ color: "#fffef5", margin: 0 }}>
                    <SplitLetters text="Our Engagement" />{" "}
                    <span className="italic-text"><SplitLetters text="Model" /></span>
                  </h2>
                </div>
              </div>

              <a href="/about#process" className="button-primary w-inline-block">
                <div className="button-text-wrapper">
                  <div className="button-text" aria-label="See Full Process">
                    <SplitLetters text="See Full Process" />
                  </div>
                  <div className="button-text" aria-label="See Full Process">
                    <SplitLetters text="See Full Process" />
                  </div>
                </div>
                <ButtonWithIcon src="/assets/images/arrow-white.svg" alt="Arrow right" />
              </a>
            </div>

            {/* ── Pillars ─────────────────────────────────── */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "0" }}>
              {PILLARS.map((p, i) => (
                <div key={p.number} className="sa-pillar"
                  style={{ padding: "2.5rem 2.5rem 2.5rem 0",
                            borderRight: i < PILLARS.length - 1
                              ? "1px solid rgba(255,254,245,0.1)"
                              : "none",
                            paddingLeft: i > 0 ? "2.5rem" : 0 }}>

                  <div className="sa-divider"
                    style={{ height: "1px", background: "rgba(255,254,245,0.2)",
                              marginBottom: "2rem", transformOrigin: "left" }} />

                  <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1.75rem" }}>
                    <span style={{ fontSize: "0.75rem", letterSpacing: "0.14em",
                                    color: "var(--brand-color, #c8ff00)",
                                    fontFamily: "var(--font-mono, monospace)" }}>
                      {p.number}
                    </span>
                    <h3 className="italic-text"
                      style={{ color: "#fffef5", margin: 0,
                                fontSize: "clamp(1.35rem, 2.2vw, 1.75rem)", fontWeight: 400 }}>
                      {p.label}
                    </h3>
                  </div>

                  <p className="paragraph-p1"
                    style={{ color: "rgba(255,254,245,0.6)", margin: 0 }}>
                    {p.body}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
