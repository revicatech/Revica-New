// @ts-nocheck
"use client";
import { useRef } from "react";
import { SplitLetters, NavLink, FooterNavLink, ButtonWithIcon } from "@/components/primitives";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { animateCaptions, animateSectionTitles, animateTopBlock, animateSpinners } from "@/lib/sectionAnimations";

export default function Process() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const root = rootRef.current;
    animateCaptions(root);
    animateSectionTitles(root);
    animateTopBlock(root, ".process-top-block");
    animateSpinners(root);

    // Block #12 — pinned horizontal scroll (desktop) / stacked fade-up (mobile)
    const processStickyBlock = root.querySelector(".process-cards-sticky-block");
    const processTrack       = root.querySelector(".process-track");
    const processCards       = root.querySelectorAll(".process-card");

    if (!processStickyBlock || !processTrack || !processCards.length) return;

    const mm = gsap.matchMedia();

    // Mobile: stacked single-column fade-up
    mm.add("(max-width: 767px)", () => {
      Array.from(processCards).forEach((card) => {
        gsap.fromTo(card, { opacity: 0, y: 40 }, {
          opacity: 1, y: 0, duration: 0.65, ease: "power3.out",
          scrollTrigger: { trigger: card, start: "top 88%", toggleActions: "play none none none" },
        });
      });
    });

    // Desktop: pinned horizontal scroll
    mm.add("(min-width: 768px)", () => {
      const getDistance = () => {
        const cardWidth = processCards[0].offsetWidth;
        const gap = parseInt(getComputedStyle(processTrack).columnGap) || 24;
        const total = processCards.length * cardWidth + (processCards.length - 1) * gap;
        return Math.max(0, total - processStickyBlock.offsetWidth);
      };

      gsap.fromTo(processTrack, { x: 0 }, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: root,
          pin: root,
          scrub: 1,
          start: "top top",
          end: () => "+=" + getDistance(),
          invalidateOnRefresh: true,
        },
      });
    });

    return () => mm.revert();
  }, { scope: rootRef });

  return (
                <section className="process" ref={rootRef}>
                    <div className="container">
                        <div className="page-vertical-padding">
                            <div className="section-padding-large">
                                <div className="process-content-wrapper">
                                    <div className="process-top-block">
                                        <div className="caption"><img loading="lazy"
                                                src="assets/images/caption-icon.svg"
                                                alt="Caption Icon" className="caption-icon uf-spin"
                                                 />
                                            <div className="paragraph-p2">Process</div>
                                        </div>
                                        <div className="process-title-block section-title-animation"
                                            aria-label="How We Build Agents That Actually Work">
                                            <h2>
                                                <SplitLetters text="How We Build Agents" /> <span className="italic-text">
                                                    <SplitLetters text="That Actually Work" />
                                                </span>
                                            </h2>
                                        </div>
                                    </div>
                                    <div className="process-cards-block">
                                        <div className="process-cards-sticky-block">
                                            <div className="process-track">
                                            <div className="process-card">
                                                <div className="process-card-top-block">
                                                    <div className="process-card-number-block">
                                                        <div className="process-card-number">01</div>
                                                    </div>
                                                    <div className="process-card-number-line-block">
                                                        <div className="process-card-number-line brand-color">/</div>
                                                        <div className="process-card-number-line">/</div>
                                                        <div className="process-card-number-line">/</div>
                                                        <div className="process-card-number-line">/</div>
                                                    </div>
                                                </div>
                                                <div className="process-content-block">
                                                    <div className="process-card-title-block">
                                                        <h3 className="italic-text">Map</h3>
                                                    </div>
                                                    <div className="process-card-description-block">
                                                        <div>We audit the workflow you want to automate — every input, decision point, and handoff. The output is a precise spec: what the agent owns, where it hands off, and how you know it's working.</div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="process-card">
                                                <div className="process-card-top-block">
                                                    <div className="process-card-number-block">
                                                        <div className="process-card-number">02</div>
                                                    </div>
                                                    <div className="process-card-number-line-block">
                                                        <div className="process-card-number-line brand-color">/</div>
                                                        <div className="process-card-number-line brand-color">/</div>
                                                        <div className="process-card-number-line">/</div>
                                                        <div className="process-card-number-line">/</div>
                                                    </div>
                                                </div>
                                                <div className="process-content-block">
                                                    <div className="process-card-title-block">
                                                        <h3 className="italic-text">Engineer</h3>
                                                    </div>
                                                    <div className="process-card-description-block">
                                                        <div>We build the agent: model selection, prompt architecture, tool integrations, memory, and the pipeline connecting them. Every component is tested against real data before it ships.</div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="process-card">
                                                <div className="process-card-top-block">
                                                    <div className="process-card-number-block">
                                                        <div className="process-card-number">03</div>
                                                    </div>
                                                    <div className="process-card-number-line-block">
                                                        <div className="process-card-number-line brand-color">/</div>
                                                        <div className="process-card-number-line brand-color">/</div>
                                                        <div className="process-card-number-line brand-color">/</div>
                                                        <div className="process-card-number-line">/</div>
                                                    </div>
                                                </div>
                                                <div className="process-content-block">
                                                    <div className="process-card-title-block">
                                                        <h3 className="italic-text">Deploy</h3>
                                                    </div>
                                                    <div className="process-card-description-block">
                                                        <div>The agent goes live into your stack — CRM, inbox, Slack, whatever you run. We monitor the first interactions, refine the edge cases, and hand you a system that runs without you.</div>
                                                    </div>
                                                </div>
                                            </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
  );
}
