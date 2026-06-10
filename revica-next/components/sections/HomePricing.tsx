// @ts-nocheck
"use client";
import { useRef } from "react";
import { SplitLetters, NavLink, FooterNavLink, ButtonWithIcon } from "@/components/primitives";
import { gsap, useGSAP } from "@/lib/gsap";
import { animateCaptions, animateSectionTitles, animateTopBlock, animateButtonIcons, animateSpinners } from "@/lib/sectionAnimations";

export default function HomePricing() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const root = rootRef.current;
    animateCaptions(root);
    animateSectionTitles(root);
    animateTopBlock(root, ".home-pricing-top-block");
    animateButtonIcons(root);
    animateSpinners(root);

    // Block #14 — pricing cards stagger scale-up
    const cards = root.querySelectorAll(".pricing-card");
    if (cards.length) {
      gsap.fromTo(cards, { opacity: 0, y: 60, scale: 0.96 }, {
        opacity: 1, y: 0, scale: 1, duration: 0.75, ease: "power3.out", stagger: 0.15,
        scrollTrigger: { trigger: cards[0].parentElement, start: "top 85%", toggleActions: "play none none none" },
      });
    }
  }, { scope: rootRef });

  return (
                <section className="home-pricing" ref={rootRef}>
                    <div className="container">
                        <div className="page-vertical-padding">
                            <div className="home-pricing-content-wrapper">
                                <div className="home-pricing-top-block">
                                    <div className="caption"><img loading="lazy"
                                            src="assets/images/caption-icon.svg"
                                            alt="Caption Icon" className="caption-icon uf-spin" />
                                        <div className="paragraph-p2">Pricing</div>
                                    </div>
                                    <div className="home-pricing-title-block section-title-animation"
                                        aria-label="Pick a starting point. We'll scope the rest.">
                                        <h2>
                                            <SplitLetters text="Pick a starting point." /> <span className="italic-text">
                                                <SplitLetters text="We'll scope the rest." />
                                            </span>
                                        </h2>
                                    </div>
                                </div>
                                <div className="pricing-cards-block">
                                    <div className="pricing-card">
                                        <div className="pricing-card-top-block">
                                            <div className="pricing-card-title-block">
                                                <div className="pricing-card-title">
                                                    <h3>Agent Sprint</h3>
                                                </div>
                                                <div className="pricing-card-price-block">
                                                    <div className="pricing-card-yearly-price italic-text">From $4,800</div>
                                                    <div className="pricing-card-price-label yearly">
                                                        <span className="brand-color">/ </span>one-time</div>
                                                </div>
                                            </div>
                                            <div className="pricing-card-description-block">
                                                <div>One agent, one workflow, shipped in three weeks. The fastest way to put AI to work on a specific problem.</div>
                                            </div>
                                        </div>
                                        <div className="pricing-card-list-block">
                                            <div className="pricing-card-list-title-block">
                                                <div className="pricing-card-list-title">What's included</div>
                                            </div>
                                            <div className="pricing-card-list-item-wrapper">
                                                <div className="pricing-card-list-item"><img
                                                        src="assets/images/pricing-checkmark-icon.svg"
                                                        loading="lazy" alt="Checkmark icon" className="icon-20px" />
                                                    <div>One focused agent — qualify, follow up, or route.</div>
                                                </div>
                                                <div className="pricing-card-list-item"><img
                                                        src="assets/images/pricing-checkmark-icon.svg"
                                                        loading="lazy" alt="Checkmark icon" className="icon-20px" />
                                                    <div>Integration with one platform (CRM, inbox, or Slack).</div>
                                                </div>
                                                <div className="pricing-card-list-item"><img
                                                        src="assets/images/pricing-checkmark-icon.svg"
                                                        loading="lazy" alt="Checkmark icon" className="icon-20px" />
                                                    <div>Prompt engineering and testing on real data.</div>
                                                </div>
                                                <div className="pricing-card-list-item"><img
                                                        src="assets/images/pricing-checkmark-icon.svg"
                                                        loading="lazy" alt="Checkmark icon" className="icon-20px" />
                                                    <div>Workflow map and handoff documentation.</div>
                                                </div>
                                                <div className="pricing-card-list-item"><img
                                                        src="assets/images/pricing-checkmark-icon.svg"
                                                        loading="lazy" alt="Checkmark icon" className="icon-20px" />
                                                    <div>30-day support window post-launch.</div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="pricing-card-cta-block"><a
                                                href="/contact"
                                                className="button-primary w-inline-block">
                                                <div className="button-text-wrapper">
                                                    <div className="button-text" aria-label="Start a Sprint">
                                                        <SplitLetters text="Start a Sprint" />
                                                    </div>
                                                    <div className="button-text" aria-label="Start a Sprint">
                                                        <SplitLetters text="Start a Sprint" />
                                                    </div>
                                                </div>
                                                <ButtonWithIcon src="/assets/images/arrow-white.svg" alt="Arrow right" />
                                            </a></div>
                                    </div>
                                    <div className="pricing-card">
                                        <div className="pricing-card-top-block">
                                            <div className="pricing-card-title-block">
                                                <div className="pricing-card-title">
                                                    <h3>Full Pipeline</h3>
                                                </div>
                                                <div className="pricing-card-price-block">
                                                    <div className="pricing-card-yearly-price italic-text">Custom</div>
                                                    <div className="pricing-card-price-label yearly">
                                                        <span className="brand-color">/ </span>scoped per build</div>
                                                </div>
                                            </div>
                                            <div className="pricing-card-description-block">
                                                <div>The complete qualify → package → hand-off → report stack, connected end-to-end across your existing systems.</div>
                                            </div>
                                        </div>
                                        <div className="pricing-card-list-block">
                                            <div className="pricing-card-list-title-block">
                                                <div className="pricing-card-list-title">What's included</div>
                                            </div>
                                            <div className="pricing-card-list-item-wrapper">
                                                <div className="pricing-card-list-item"><img
                                                        src="assets/images/pricing-checkmark-icon.svg"
                                                        loading="lazy" alt="Checkmark icon" className="icon-20px" />
                                                    <div>All four pipeline stages built and connected.</div>
                                                </div>
                                                <div className="pricing-card-list-item"><img
                                                        src="assets/images/pricing-checkmark-icon.svg"
                                                        loading="lazy" alt="Checkmark icon" className="icon-20px" />
                                                    <div>Multi-platform integrations (CRM, inbox, Slack, and more).</div>
                                                </div>
                                                <div className="pricing-card-list-item"><img
                                                        src="assets/images/pricing-checkmark-icon.svg"
                                                        loading="lazy" alt="Checkmark icon" className="icon-20px" />
                                                    <div>Custom memory, context management, and escalation logic.</div>
                                                </div>
                                                <div className="pricing-card-list-item"><img
                                                        src="assets/images/pricing-checkmark-icon.svg"
                                                        loading="lazy" alt="Checkmark icon" className="icon-20px" />
                                                    <div>Live monitoring and edge-case refinement post-launch.</div>
                                                </div>
                                                <div className="pricing-card-list-item"><img
                                                        src="assets/images/pricing-checkmark-icon.svg"
                                                        loading="lazy" alt="Checkmark icon" className="icon-20px" />
                                                    <div>60-day optimization period with monthly reviews.</div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="pricing-card-cta-block"><a
                                                href="/contact"
                                                className="button-secondary w-inline-block">
                                                <div className="button-text-wrapper">
                                                    <div className="button-text" aria-label="Let's Scope It">
                                                        <SplitLetters text="Let's Scope It" />
                                                    </div>
                                                    <div className="button-text" aria-label="Let's Scope It">
                                                        <SplitLetters text="Let's Scope It" />
                                                    </div>
                                                </div>
                                                <ButtonWithIcon src="/assets/images/arrow-black.svg" alt="arrow right" />
                                            </a></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
  );
}
