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
                                            aria-label="Our Process is Clear, Focused &amp; Flexible">
                                            <h2>
                                                <SplitLetters text="Our Process is Clear," /> <span className="italic-text">
                                                    <SplitLetters text="Focused & Flexible" />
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
                                                        <h3 className="italic-text">Discovery</h3>
                                                    </div>
                                                    <div className="process-card-description-block">
                                                        <div>Deeply understand the client's world, audience, and market
                                                            before any creative work begins. Document serving as the single
                                                            source of truth for all creative work.</div>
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
                                                        <h3 className="italic-text">Ideation</h3>
                                                    </div>
                                                    <div className="process-card-description-block">
                                                        <div>Ideation is where possibilities are born. We move beyond to
                                                            theobvious through structured brainstorming, sketching, andrapid
                                                            concept exploration uncover.</div>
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
                                                        <h3 className="italic-text">Design</h3>
                                                    </div>
                                                    <div className="process-card-description-block">
                                                        <div>Designing and developing the website and key to the digital
                                                            products. Translating the brand into physical spaces and in the
                                                            experiences.<br /></div>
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
