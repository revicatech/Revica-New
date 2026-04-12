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
                                        <div className="paragraph-p2">Pricing Plans</div>
                                    </div>
                                    <div className="home-pricing-title-block section-title-animation"
                                        aria-label="Simple, Transparent Pricing">
                                        <h2>
                                            <SplitLetters text="Simple, Transparent" /> <span className="italic-text">
                                                <SplitLetters text="Pricing" />
                                            </span>
                                        </h2>
                                    </div>
                                    <div className="price-switch-button-block">
                                        <div data-w-id="dbe46e99-e91d-8d7c-8fac-38470c66c342"
                                            style={{color: 'rgb(7, 7, 7)', backgroundColor: 'rgb(255, 254, 245)'}}
                                            className="price-plan-monthly-text">
                                            <div>Monthly</div>
                                        </div>
                                        <div data-w-id="dbe46e99-e91d-8d7c-8fac-38470c66c345"
                                            style={{color: 'rgb(255, 255, 255)', backgroundColor: 'rgb(7, 7, 7)'}}
                                            className="price-plan-yearly-text">
                                            <div>Yearly</div>
                                        </div>
                                    </div>
                                </div>
                                <div className="pricing-cards-block">
                                    <div className="pricing-card">
                                        <div className="pricing-card-top-block">
                                            <div className="pricing-card-title-block">
                                                <div className="pricing-card-title">
                                                    <h3>Agency</h3>
                                                </div>
                                                <div className="pricing-card-price-block">
                                                    <div style={{display: 'none'}}
                                                        className="pricing-card-monthly-price italic-text">$2,900.00</div>
                                                    <div style={{display: 'block'}}
                                                        className="pricing-card-yearly-price italic-text">$3,900.00</div>
                                                    <div style={{display: 'none'}} className="pricing-card-price-label monthly">
                                                        <span className="brand-color">/ </span>Monthly</div>
                                                    <div style={{display: 'block'}} className="pricing-card-price-label yearly">
                                                        <span className="brand-color">/ </span>Yearly</div>
                                                </div>
                                            </div>
                                            <div className="pricing-card-description-block">
                                                <div>A dedicated digital team delivering high-performance web, mobile, and AI solutions scaled to your growth stage.</div>
                                            </div>
                                        </div>
                                        <div className="pricing-card-list-block">
                                            <div className="pricing-card-list-title-block">
                                                <div className="pricing-card-list-title">What Service Included?</div>
                                            </div>
                                            <div className="pricing-card-list-item-wrapper">
                                                <div className="pricing-card-list-item"><img
                                                        src="assets/images/pricing-checkmark-icon.svg"
                                                        loading="lazy" alt="Checkmark icon" className="icon-20px" />
                                                    <div>Custom web application or platform build.</div>
                                                </div>
                                                <div className="pricing-card-list-item"><img
                                                        src="assets/images/pricing-checkmark-icon.svg"
                                                        loading="lazy" alt="Checkmark icon" className="icon-20px" />
                                                    <div>Mobile app (iOS &amp; Android).</div>
                                                </div>
                                                <div className="pricing-card-list-item"><img
                                                        src="assets/images/pricing-checkmark-icon.svg"
                                                        loading="lazy" alt="Checkmark icon" className="icon-20px" />
                                                    <div>AI integration or automation pipeline.</div>
                                                </div>
                                                <div className="pricing-card-list-item"><img
                                                        src="assets/images/pricing-checkmark-icon.svg"
                                                        loading="lazy" alt="Checkmark icon" className="icon-20px" />
                                                    <div>UI/UX design system &amp; prototypes.</div>
                                                </div>
                                                <div className="pricing-card-list-item"><img
                                                        src="assets/images/pricing-checkmark-icon.svg"
                                                        loading="lazy" alt="Checkmark icon" className="icon-20px" />
                                                    <div>Quarterly technical strategy review.</div>
                                                </div>
                                                <div className="pricing-card-list-item"><img
                                                        src="assets/images/pricing-checkmark-icon.svg"
                                                        loading="lazy" alt="Checkmark icon" className="icon-20px" />
                                                    <div>30-day post-launch support.</div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="pricing-card-cta-block"><a
                                                href="#"
                                                className="button-primary w-inline-block">
                                                <div className="button-text-wrapper">
                                                    <div button-text="" className="button-text" aria-label="Get Started Now">
                                                        <SplitLetters text="Get Started Now" />
                                                    </div>
                                                    <div button-text="" className="button-text" aria-label="Get Started Now">
                                                        <SplitLetters text="Get Started Now" />
                                                    </div>
                                                </div>
                                                <ButtonWithIcon src="/assets/images/arrow-white.svg" alt="Arrow right" />
                                            </a></div>
                                    </div>
                                    <div className="pricing-card">
                                        <div className="pricing-card-top-block">
                                            <div className="pricing-card-title-block">
                                                <div className="pricing-card-title">
                                                    <h3>Custom</h3>
                                                </div>
                                                <div className="pricing-card-price-block">
                                                    <div style={{display: 'none'}}
                                                        className="pricing-card-monthly-price italic-text">$5,900.00</div>
                                                    <div style={{display: 'block'}}
                                                        className="pricing-card-yearly-price italic-text">$7,900.00</div>
                                                    <div style={{display: 'none'}} className="pricing-card-price-label monthly">
                                                        <span className="brand-color">/ </span>Monthly</div>
                                                    <div style={{display: 'block'}} className="pricing-card-price-label yearly">
                                                        <span className="brand-color">/ </span>Yearly</div>
                                                </div>
                                            </div>
                                            <div className="pricing-card-description-block">
                                                <div>A dedicated digital team delivering high-performance web, mobile, and AI solutions scaled to your growth stage.</div>
                                            </div>
                                        </div>
                                        <div className="pricing-card-list-block">
                                            <div className="pricing-card-list-title-block">
                                                <div className="pricing-card-list-title">What Service Included?</div>
                                            </div>
                                            <div className="pricing-card-list-item-wrapper">
                                                <div className="pricing-card-list-item"><img
                                                        src="assets/images/pricing-checkmark-icon.svg"
                                                        loading="lazy" alt="Checkmark icon" className="icon-20px" />
                                                    <div>Brand audit and competitive analysis.</div>
                                                </div>
                                                <div className="pricing-card-list-item"><img
                                                        src="assets/images/pricing-checkmark-icon.svg"
                                                        loading="lazy" alt="Checkmark icon" className="icon-20px" />
                                                    <div>Visual identity evolution.</div>
                                                </div>
                                                <div className="pricing-card-list-item"><img
                                                        src="assets/images/pricing-checkmark-icon.svg"
                                                        loading="lazy" alt="Checkmark icon" className="icon-20px" />
                                                    <div>Brand guardianship and design system.</div>
                                                </div>
                                                <div className="pricing-card-list-item"><img
                                                        src="assets/images/pricing-checkmark-icon.svg"
                                                        loading="lazy" alt="Checkmark icon" className="icon-20px" />
                                                    <div>UI/UX design system &amp; prototypes.</div>
                                                </div>
                                                <div className="pricing-card-list-item"><img
                                                        src="assets/images/pricing-checkmark-icon.svg"
                                                        loading="lazy" alt="Checkmark icon" className="icon-20px" />
                                                    <div>Quarterly strategic review sessions.</div>
                                                </div>
                                                <div className="pricing-card-list-item"><img
                                                        src="assets/images/pricing-checkmark-icon.svg"
                                                        loading="lazy" alt="Checkmark icon" className="icon-20px" />
                                                    <div>60-day optimization period.</div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="pricing-card-cta-block"><a
                                                href="#"
                                                className="button-secondary w-inline-block">
                                                <div className="button-text-wrapper">
                                                    <div className="button-text" aria-label="Get Started Now">
                                                        <SplitLetters text="Get Started Now" />
                                                    </div>
                                                    <div className="button-text" aria-label="Get Started Now">
                                                        <SplitLetters text="Get Started Now" />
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
