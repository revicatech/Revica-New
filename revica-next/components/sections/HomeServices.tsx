// @ts-nocheck
"use client";
import { useRef } from "react";
import { SplitLetters, NavLink, FooterNavLink, ButtonWithIcon } from "@/components/primitives";
import { gsap, useGSAP } from "@/lib/gsap";
import { animateCaptions, animateSectionTitles, animateTopBlock, animateButtonIcons, animateSpinners } from "@/lib/sectionAnimations";

export default function HomeServices() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const root = rootRef.current;
    animateCaptions(root);
    animateSectionTitles(root);
    animateTopBlock(root, ".home-service-content-wrapper > .service-top-block");
    animateButtonIcons(root);
    animateSpinners(root);

    // Block #11 — service sticky jam: scale-back covered cards + image parallax + hover
    const serviceItems = root.querySelectorAll(".service-collection-item");
    if (serviceItems.length) {
      Array.from(serviceItems).forEach((item, i) => {
        const card = item.querySelector(".service-card");
        const img  = card ? card.querySelector(".service-card-image") : null;

        // Scale card down as the next card slides over it
        if (card && i < serviceItems.length - 1) {
          gsap.to(card, {
            scale: 0.95, ease: "none",
            scrollTrigger: {
              trigger: serviceItems[i + 1],
              start: "top bottom", end: "top top+=80", scrub: true,
            },
          });
        }

        // Image parallax while card scrolls into sticky position
        if (img) {
          gsap.to(img, {
            yPercent: -8, ease: "none",
            scrollTrigger: { trigger: item, start: "top bottom", end: "top top+=80", scrub: true },
          });
        }

        // Hover zoom on image
        if (card && img) {
          card.addEventListener("mouseenter", () => gsap.to(img, { scale: 1.06, duration: 0.5, ease: "power2.out" }));
          card.addEventListener("mouseleave", () => gsap.to(img, { scale: 1,    duration: 0.5, ease: "power2.out" }));
        }
      });
    }
  }, { scope: rootRef });

  return (
                <section id="services" className="home-service" ref={rootRef}>
                    <div className="container">
                        <div className="page-vertical-padding">
                            <div className="home-service-content-wrapper">
                                <div className="service-top-block">
                                    <div className="service-title-block">
                                        <div className="caption"><img loading="lazy"
                                                src="assets/images/caption-icon.svg"
                                                alt="Caption Icon" className="caption-icon uf-spin"
                                                 />
                                            <div className="paragraph-p2">Services</div>
                                        </div>
                                        <h2 className="section-title-animation" aria-label="Explore Our Services">
                                            <SplitLetters text="Explore Our" /> <span className="italic-text">
                                                <SplitLetters text="Services" />
                                            </span>
                                        </h2>
                                    </div>
                                    <div className="service-cta-block"><a
                                            href="/services"
                                            className="button-primary w-inline-block">
                                            <div className="button-text-wrapper">
                                                <div button-text="" className="button-text" aria-label="View All Services">
                                                    <SplitLetters text="View All Services" />
                                                </div>
                                                <div button-text="" className="button-text" aria-label="View All Services">
                                                    <SplitLetters text="View All Services" />
                                                </div>
                                            </div>
                                            <ButtonWithIcon src="/assets/images/arrow-white.svg" alt="Arrow right" />
                                        </a></div>
                                </div>
                                <div className="service-cards-block">
                                    <div className="service-collection-list-wrapper w-dyn-list">
                                        <div role="list" className="service-collection-list w-dyn-items">
                                            <div role="listitem" className="service-collection-item w-dyn-item">
                                                <div className="service-card">
                                                    <div className="service-card-image-block"><img
                                                            src="assets/images/service-img-01.webp"
                                                            loading="lazy" alt="web development"
                                                            className="service-card-image"
                                                            style={{opacity: 1, transform: 'translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)', transformStyle: 'preserve-3d'}}
                                                            width="560" height="420" /></div>
                                                    <div className="service-card-content-block">
                                                        <div className="service-card-title-block section-title-animation"
                                                            aria-label="AI Systems">
                                                            <h2 className="heading-style-h3">
                                                                <SplitLetters text="Brand & Identity" />
                                                            </h2>
                                                        </div>
                                                        <div className="service-card-short-description-block">
                                                            <div>Where business strategy meets creative expression.&nbsp;We
                                                                craft logos, systems, and visual narratives that don't just
                                                                you they embody your purpose.</div>
                                                        </div>
                                                        <div className="service-card-tags-block">
                                                            <div className="service-card-tag w-richtext">
                                                                <ul role="list">
                                                                    <li>React / Next.js</li>
                                                                    <li>Node.js</li>
                                                                    <li>Full-Stack</li>
                                                                    <li>E-Commerce</li>
                                                                    <li>CMS</li>
                                                                    <li>API Integration</li>
                                                                </ul>
                                                            </div>
                                                        </div>
                                                        <div className="service-card-cta-block"><a
                                                                href="#"
                                                                className="button-secondary w-inline-block">
                                                                <div className="button-text-wrapper">
                                                                    <div className="button-text"
                                                                        aria-label="View Service Details">
                                                                        <SplitLetters text="View Service Details" />
                                                                    </div>
                                                                    <div className="button-text"
                                                                        aria-label="View Service Details">
                                                                        <SplitLetters text="View Service Details" />
                                                                    </div>
                                                                </div>
                                                                <ButtonWithIcon src="/assets/images/arrow-black.svg" alt="arrow right" />
                                                            </a></div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div role="listitem" className="service-collection-item w-dyn-item">
                                                <div className="service-card">
                                                    <div className="service-card-image-block"><img
                                                            src="assets/images/service-img-02.webp"
                                                            loading="lazy" alt="ux ui design on two phone"
                                                            className="service-card-image"
                                                            style={{opacity: 1, transform: 'translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)', transformStyle: 'preserve-3d'}}
                                                            width="560" height="420" /></div>
                                                    <div className="service-card-content-block">
                                                        <div className="service-card-title-block section-title-animation"
                                                            aria-label="Mobile Applications">
                                                            <h2 className="heading-style-h3">
                                                                <SplitLetters text="UI/UX Design" />
                                                            </h2>
                                                        </div>
                                                        <div className="service-card-short-description-block">
                                                            <div>We believe a brand's digital presence should feel like
                                                                an&nbsp;immersive extension of it's identity. Our process
                                                                merges&nbsp;strategic&nbsp;with&nbsp;human cantered design.
                                                            </div>
                                                        </div>
                                                        <div className="service-card-tags-block">
                                                            <div className="service-card-tag w-richtext">
                                                                <ul role="list">
                                                                    <li>UI Design</li>
                                                                    <li>Design System</li>
                                                                    <li>Prototype</li>
                                                                    <li>Wireframe</li>
                                                                    <li>User Journey Map</li>
                                                                    <li>UX Design</li>
                                                                </ul>
                                                            </div>
                                                        </div>
                                                        <div className="service-card-cta-block"><a
                                                                href="#"
                                                                className="button-secondary w-inline-block">
                                                                <div className="button-text-wrapper">
                                                                    <div className="button-text"
                                                                        aria-label="View Service Details">
                                                                        <SplitLetters text="View Service Details" />
                                                                    </div>
                                                                    <div className="button-text"
                                                                        aria-label="View Service Details">
                                                                        <SplitLetters text="View Service Details" />
                                                                    </div>
                                                                </div>
                                                                <ButtonWithIcon src="/assets/images/arrow-black.svg" alt="arrow right" />
                                                            </a></div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div role="listitem" className="service-collection-item w-dyn-item">
                                                <div className="service-card">
                                                    <div className="service-card-image-block"><img
                                                            src="assets/images/service-img-03.webp"
                                                            loading="lazy" alt="a laptop that showing web development"
                                                            className="service-card-image"
                                                            style={{opacity: 1, transform: 'translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)', transformStyle: 'preserve-3d'}}
                                                            width="560" height="420" /></div>
                                                    <div className="service-card-content-block">
                                                        <div className="service-card-title-block section-title-animation"
                                                            aria-label="AI Systems">
                                                            <h2 className="heading-style-h3">
                                                                <SplitLetters text="Web Development" />
                                                            </h2>
                                                        </div>
                                                        <div className="service-card-short-description-block">
                                                            <div>Our development transforms your brand visual identity and
                                                                UX strategy into fast, functional, and flawlessly that
                                                                perform executed.</div>
                                                        </div>
                                                        <div className="service-card-tags-block">
                                                            <div className="service-card-tag w-richtext">
                                                                <ul role="list">
                                                                    <li>Website</li>
                                                                    <li>Development</li>
                                                                    <li>Coding</li>
                                                                    <li>Optimized</li>
                                                                    <li>Accessibility</li>
                                                                    <li>Performance</li>
                                                                </ul>
                                                            </div>
                                                        </div>
                                                        <div className="service-card-cta-block"><a
                                                                href="#"
                                                                className="button-secondary w-inline-block">
                                                                <div className="button-text-wrapper">
                                                                    <div className="button-text"
                                                                        aria-label="View Service Details">
                                                                        <SplitLetters text="View Service Details" />
                                                                    </div>
                                                                    <div className="button-text"
                                                                        aria-label="View Service Details">
                                                                        <SplitLetters text="View Service Details" />
                                                                    </div>
                                                                </div>
                                                                <ButtonWithIcon src="/assets/images/arrow-black.svg" alt="arrow right" />
                                                            </a></div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div role="listitem" className="service-collection-item w-dyn-item">
                                                <div className="service-card">
                                                    <div className="service-card-image-block"><img
                                                            src="assets/images/service-img-04.webp"
                                                            loading="lazy" alt="mockup that shows content creation"
                                                            className="service-card-image"
                                                            style={{opacity: 1, transform: 'translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)', transformStyle: 'preserve-3d'}}
                                                            width="560" height="420" /></div>
                                                    <div className="service-card-content-block">
                                                        <div className="service-card-title-block section-title-animation"
                                                            aria-label="Mobile Applications">
                                                            <h2 className="heading-style-h3">
                                                                <SplitLetters text="Content Creation" />
                                                            </h2>
                                                        </div>
                                                        <div className="service-card-short-description-block">
                                                            <div>The strategic art developing purposeful, audience-focused
                                                                material across digital and traditional mediums to educate,
                                                                engage, and inspire action.</div>
                                                        </div>
                                                        <div className="service-card-tags-block">
                                                            <div className="service-card-tag w-richtext">
                                                                <ul role="list">
                                                                    <li>Strategic</li>
                                                                    <li>Audience</li>
                                                                    <li>Brand</li>
                                                                    <li>Optimized</li>
                                                                    <li>Storytelling</li>
                                                                    <li>Creativity</li>
                                                                </ul>
                                                            </div>
                                                        </div>
                                                        <div className="service-card-cta-block"><a
                                                                href="#"
                                                                className="button-secondary w-inline-block">
                                                                <div className="button-text-wrapper">
                                                                    <div className="button-text"
                                                                        aria-label="View Service Details">
                                                                        <SplitLetters text="View Service Details" />
                                                                    </div>
                                                                    <div className="button-text"
                                                                        aria-label="View Service Details">
                                                                        <SplitLetters text="View Service Details" />
                                                                    </div>
                                                                </div>
                                                                <ButtonWithIcon src="/assets/images/arrow-black.svg" alt="arrow right" />
                                                            </a></div>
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
