// @ts-nocheck
"use client";
import { useRef } from "react";
import { SplitLetters } from "@/components/primitives";
import { gsap, useGSAP } from "@/lib/gsap";
import { animateCaptions, animateSectionTitles, animateSpinners } from "@/lib/sectionAnimations";

const VALUES = [
  {
    number: "01",
    title: "Craft",
    description:
      "We treat every pixel, every function, and every interaction as worth getting right. Quality is not a milestone — it is the default standard we hold ourselves to from the first line of code to the final deploy.",
  },
  {
    number: "02",
    title: "Clarity",
    description:
      "Complexity is the enemy of progress. We simplify wherever possible — in our communication with clients, in our architecture decisions, and in the products we ship. Clear thinking leads to clear outcomes.",
  },
  {
    number: "03",
    title: "Ownership",
    description:
      "We treat client problems as our own. That means proactive communication, honest timelines, and the kind of accountability you rarely find at an agency. When something needs fixing, we fix it without being asked.",
  },
  {
    number: "04",
    title: "Velocity",
    description:
      "We move with intention and urgency. Remote-first and globally distributed, our team operates across time zones to keep projects moving — delivering iteratively so clients see real progress, not just promises.",
  },
];

export default function AboutValues() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const root = rootRef.current;
    animateCaptions(root);
    animateSectionTitles(root);
    animateSpinners(root);

    const cards = root.querySelectorAll(".about-value-card");
    if (cards.length) {
      gsap.fromTo(cards, { opacity: 0, y: 50 }, {
        opacity: 1, y: 0, duration: 0.7, ease: "power3.out", stagger: 0.14,
        scrollTrigger: { trigger: cards[0].parentElement, start: "top 85%", toggleActions: "play none none none" },
      });
    }
  }, { scope: rootRef });

  return (
    <section className="about-values" ref={rootRef}
      style={{ background: "#0d0d0d" }}>
      <div className="container">
        <div className="page-vertical-padding">
          <div className="section-padding-large">
            {/* Top block */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end",
                          flexWrap: "wrap", gap: "2rem", marginBottom: "4rem" }}>
              <div className="caption">
                <img loading="lazy" src="/assets/images/caption-icon-lime.svg" alt="Caption Icon"
                  className="caption-icon uf-spin" />
                <div className="paragraph-p2" style={{ color: "#fffef5" }}>What We Stand For</div>
              </div>
              <div className="section-title-animation"
                aria-label="Our Core Values"
                style={{ overflow: "hidden" }}>
                <h2 style={{ color: "#fffef5", margin: 0 }}>
                  <SplitLetters text="Our Core" />{" "}
                  <span className="italic-text"><SplitLetters text="Values" /></span>
                </h2>
              </div>
            </div>

            {/* Value cards */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1px",
                          border: "1px solid rgba(255,254,245,0.12)", borderRadius: "2px" }}>
              {VALUES.map((v) => (
                <div key={v.number} className="about-value-card"
                  style={{ padding: "2.5rem 2rem", borderRight: "1px solid rgba(255,254,245,0.12)" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1.5rem" }}>
                    <div style={{ fontSize: "0.75rem", letterSpacing: "0.12em", color: "var(--brand-color, #c8ff00)",
                                  fontFamily: "var(--font-mono, monospace)" }}>{v.number}</div>
                    <div style={{ flex: 1, height: "1px", background: "rgba(255,254,245,0.15)" }} />
                  </div>
                  <h3 className="italic-text"
                    style={{ color: "#fffef5", marginBottom: "1rem", fontSize: "clamp(1.5rem, 3vw, 2.25rem)" }}>
                    {v.title}
                  </h3>
                  <p className="paragraph-p1" style={{ color: "rgba(255,254,245,0.65)", margin: 0 }}>
                    {v.description}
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
