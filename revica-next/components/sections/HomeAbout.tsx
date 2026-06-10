// @ts-nocheck
"use client";
import { useRef } from "react";
import { SplitLetters, ButtonWithIcon } from "@/components/primitives";
import { gsap, useGSAP } from "@/lib/gsap";
import { animateCaptions, animateButtonIcons, animateSpinners } from "@/lib/sectionAnimations";

const maskStyle = { position: "relative" as const, display: "block" as const, textAlign: "start" as const, overflow: "hidden" as const };
const innerStyle = { position: "relative" as const, display: "block" as const, textAlign: "start" as const };

export default function HomeAbout() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const root = rootRef.current;
    animateCaptions(root);
    animateButtonIcons(root);
    animateSpinners(root);

    // Block #9a — split-line title reveal (each masked line slides up)
    const aboutTitleBlock = root.querySelector(".home-about-content-title-block");
    if (aboutTitleBlock) {
      const splitLines = aboutTitleBlock.querySelectorAll("[class*='gsap_split_line']:not([class*='-mask'])");
      if (splitLines.length) {
        gsap.fromTo(splitLines, { opacity: 0, yPercent: 100 }, {
          opacity: 1, yPercent: 0, duration: 0.85, ease: "power3.out", stagger: 0.12,
          scrollTrigger: { trigger: aboutTitleBlock, start: "top 85%", toggleActions: "play none none none" },
        });
      }
    }

    // Block #9b — description fade + slide
    const aboutDesc = root.querySelector(".home-about-description");
    if (aboutDesc) {
      gsap.fromTo(aboutDesc, { opacity: 0, y: 30 }, {
        opacity: 1, y: 0, duration: 0.75, ease: "power3.out",
        scrollTrigger: { trigger: aboutDesc, start: "top 88%", toggleActions: "play none none none" },
      });
    }

    // Block #9c — CTA buttons fade-up
    const aboutCta = root.querySelector(".home-about-cta-block");
    if (aboutCta) {
      gsap.fromTo(aboutCta, { opacity: 0, y: 24 }, {
        opacity: 1, y: 0, duration: 0.65, ease: "power3.out",
        scrollTrigger: { trigger: aboutCta, start: "top 90%", toggleActions: "play none none none" },
      });
    }
  }, { scope: rootRef });

  return (
    <section id="about" className="home-about" ref={rootRef}>
      <div className="container">
        <div className="page-vertical-padding">
          <div className="home-about-content-wrapper">
            <div className="home-about-top-block">
              <div className="caption">
                <img loading="lazy" src="assets/images/caption-icon.svg" alt="Caption Icon" className="caption-icon uf-spin" />
                <div className="paragraph-p2">Who We Are</div>
              </div>
              <div className="home-about-content-block">
                <div className="home-about-content-title-block" aria-label="We build AI agents that run your entire customer workflow — qualify, package, hand off, and report. Automatically.">
                  <div className="gsap_split_line gsap_split_line1-mask" aria-hidden="true" style={maskStyle}>
                    <div className="gsap_split_line gsap_split_line1" aria-hidden="true" style={innerStyle}>
                      <div className="heading-style-h3">We build AI agents that run your</div>
                    </div>
                  </div>
                  <div className="gsap_split_line gsap_split_line2-mask" aria-hidden="true" style={maskStyle}>
                    <div className="gsap_split_line gsap_split_line2" aria-hidden="true" style={innerStyle}>
                      <div className="heading-style-h3"><span className="italic-text">entire customer workflow</span> — qualify,</div>
                    </div>
                  </div>
                  <div className="gsap_split_line gsap_split_line3-mask" aria-hidden="true" style={maskStyle}>
                    <div className="gsap_split_line gsap_split_line3" aria-hidden="true" style={innerStyle}>
                      <div className="heading-style-h3">package, hand off, and report. <span className="italic-text">Automatically.</span></div>
                    </div>
                  </div>
                </div>
                <div className="home-about-description" style={{ marginTop: "2rem", marginBottom: "2.5rem", maxWidth: "52ch" }}>
                  <p className="paragraph-p1">Revica designs and ships productized AI agents — not experiments, not prototypes. Each agent is engineered to run a specific slice of your operations: qualifying inbound leads, packaging conversations for sales, routing handoffs, and feeding outcomes back into your systems. Built with the precision of a product team, deployed at the speed of a focused studio.</p>
                </div>
                <div className="home-about-cta-block">
                  <a href="/about" className="button-primary w-inline-block">
                    <div className="button-text-wrapper">
                      <div className="button-text" aria-label="More About Us">
                        <SplitLetters text="More About Us" />
                      </div>
                      <div className="button-text" aria-label="More About Us">
                        <SplitLetters text="More About Us" />
                      </div>
                    </div>
                    <ButtonWithIcon src="/assets/images/arrow-white.svg" alt="Arrow right" />
                  </a>
                  <a href="/contact" className="button-secondary w-inline-block">
                    <div className="button-text-wrapper">
                      <div className="button-text" aria-label="Contact Us">
                        <SplitLetters text="Contact Us" />
                      </div>
                      <div className="button-text" aria-label="Contact Us">
                        <SplitLetters text="Contact Us" />
                      </div>
                    </div>
                    <ButtonWithIcon src="/assets/images/arrow-black.svg" alt="arrow right" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
