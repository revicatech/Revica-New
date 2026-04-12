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

    // Block #9d — expertise cards stagger + counter slot-machine on enter
    const expertiseCards = root.querySelectorAll(".home-about-expertise-card");
    if (expertiseCards.length) {
      gsap.fromTo(expertiseCards, { opacity: 0, y: 60 }, {
        opacity: 1, y: 0, duration: 0.7, ease: "power3.out", stagger: 0.14,
        scrollTrigger: {
          trigger: expertiseCards[0].parentElement,
          start: "top 85%",
          toggleActions: "play none none none",
          onEnter: () => {
            root.querySelectorAll(".number-counter-block").forEach((block) => {
              block.querySelectorAll(".counter-number-reverse-block").forEach((col) => {
                const digits = col.querySelectorAll(".counter-number-text");
                gsap.fromTo(col, { yPercent: 0 }, { yPercent: -((digits.length - 1) * 100), duration: 1.6, ease: "power4.out", delay: 0.3 });
              });
              block.querySelectorAll(".counter-number-block").forEach((col) => {
                const digits = col.querySelectorAll(".counter-number-text");
                gsap.fromTo(col, { yPercent: 0 }, { yPercent: -((digits.length - 1) * 100), duration: 1.6, ease: "power4.out", delay: 0.5 });
              });
            });
          },
        },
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
                <div className="home-about-content-title-block" aria-label="We turn ideas into the meaningful digital experiences that inspire and engage.">
                  <div className="gsap_split_line gsap_split_line1-mask" aria-hidden="true" style={maskStyle}>
                    <div className="gsap_split_line gsap_split_line1" aria-hidden="true" style={innerStyle}>
                      <div className="heading-style-h3">We turn ideas into the meaningful <span className="italic-text">digital experiences</span> that inspire and</div>
                    </div>
                  </div>
                  <div className="gsap_split_line gsap_split_line2-mask" aria-hidden="true" style={maskStyle}>
                    <div className="gsap_split_line gsap_split_line2" aria-hidden="true" style={innerStyle}>
                      <div className="heading-style-h3">web, mobile, and AI. Combining <span className="italic-text">technical depth</span> with <span className="italic-text">design craft</span> we build</div>
                    </div>
                  </div>
                  <div className="gsap_split_line gsap_split_line3-mask" aria-hidden="true" style={maskStyle}>
                    <div className="gsap_split_line gsap_split_line3" aria-hidden="true" style={innerStyle}>
                      <div className="heading-style-h3">digital products that feel <span className="italic-text">seamless</span> and <span className="italic-text">powerful.</span></div>
                    </div>
                  </div>
                </div>
                <div className="home-about-description" style={{ marginTop: "2rem", marginBottom: "2.5rem", maxWidth: "52ch" }}>
                  <p className="paragraph-p1">We are a global digital agency partnering with ambitious companies to build powerful digital products. From custom web platforms and native mobile apps to AI-driven systems and refined UI/UX design, we deliver end-to-end solutions with international reach and remote-first precision.</p>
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
                  <a href="#" className="button-secondary w-inline-block">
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
            <div className="home-about-expertise-cards-block">
              <div className="home-about-expertise-card">
                <div>Project Completed</div>
                <div className="exprience-counter-box">
                  <div className="number-counter-block">
                    <div className="counter-number-reverse-block">
                      <div className="counter-number-text">5</div>
                      <div className="counter-number-text">1</div>
                      <div className="counter-number-text">2</div>
                      <div className="counter-number-text">3</div>
                      <div className="counter-number-text">4</div>
                      <div className="counter-number-text">5</div>
                      <div className="counter-number-text">6</div>
                      <div className="counter-number-text">7</div>
                      <div className="counter-number-text">8</div>
                      <div className="counter-number-text">9</div>
                      <div className="counter-number-text">7</div>
                    </div>
                    <div className="counter-number-block">
                      <div className="counter-number-text">9</div>
                      <div className="counter-number-text">1</div>
                      <div className="counter-number-text">2</div>
                      <div className="counter-number-text">3</div>
                      <div className="counter-number-text">4</div>
                      <div className="counter-number-text">5</div>
                      <div className="counter-number-text">6</div>
                      <div className="counter-number-text">7</div>
                      <div className="counter-number-text">8</div>
                      <div className="counter-number-text">9</div>
                      <div className="counter-number-text">2</div>
                    </div>
                    <div className="counter-number-reverse-block">
                      <div className="counter-number-text">5</div>
                      <div className="counter-number-text">1</div>
                      <div className="counter-number-text">2</div>
                      <div className="counter-number-text">3</div>
                      <div className="counter-number-text">4</div>
                      <div className="counter-number-text">5</div>
                      <div className="counter-number-text">6</div>
                      <div className="counter-number-text">7</div>
                      <div className="counter-number-text">8</div>
                      <div className="counter-number-text">9</div>
                      <div className="counter-number-text">7</div>
                    </div>
                    <div className="counter-number-text">%</div>
                  </div>
                </div>
              </div>
              <div className="home-about-expertise-card">
                <div>Client Satisfaction</div>
                <div className="exprience-counter-box">
                  <div className="number-counter-block">
                    <div className="counter-number-reverse-block">
                      <div className="counter-number-text">9</div>
                      <div className="counter-number-text">1</div>
                      <div className="counter-number-text">2</div>
                      <div className="counter-number-text">3</div>
                      <div className="counter-number-text">4</div>
                      <div className="counter-number-text">5</div>
                      <div className="counter-number-text">6</div>
                      <div className="counter-number-text">7</div>
                      <div className="counter-number-text">8</div>
                      <div className="counter-number-text">9</div>
                      <div className="counter-number-text">7</div>
                    </div>
                    <div className="counter-number-block">
                      <div className="counter-number-text">9</div>
                      <div className="counter-number-text">1</div>
                      <div className="counter-number-text">2</div>
                      <div className="counter-number-text">3</div>
                      <div className="counter-number-text">4</div>
                      <div className="counter-number-text">5</div>
                      <div className="counter-number-text">6</div>
                      <div className="counter-number-text">7</div>
                      <div className="counter-number-text">8</div>
                      <div className="counter-number-text">9</div>
                      <div className="counter-number-text">9</div>
                    </div>
                    <div className="counter-number-text">%</div>
                  </div>
                </div>
              </div>
              <div className="home-about-expertise-card">
                <div>Year&#39;s Of Experience</div>
                <div className="exprience-counter-box">
                  <div className="number-counter-block">
                    <div className="counter-number-reverse-block">
                      <div className="counter-number-text">2</div>
                      <div className="counter-number-text">1</div>
                      <div className="counter-number-text">2</div>
                      <div className="counter-number-text">3</div>
                      <div className="counter-number-text">4</div>
                      <div className="counter-number-text">5</div>
                      <div className="counter-number-text">6</div>
                      <div className="counter-number-text">7</div>
                      <div className="counter-number-text">8</div>
                      <div className="counter-number-text">9</div>
                      <div className="counter-number-text">7</div>
                    </div>
                    <div className="counter-number-block">
                      <div className="counter-number-text">5</div>
                      <div className="counter-number-text">1</div>
                      <div className="counter-number-text">2</div>
                      <div className="counter-number-text">3</div>
                      <div className="counter-number-text">4</div>
                      <div className="counter-number-text">5</div>
                      <div className="counter-number-text">6</div>
                      <div className="counter-number-text">7</div>
                      <div className="counter-number-text">8</div>
                      <div className="counter-number-text">9</div>
                      <div className="counter-number-text">5</div>
                    </div>
                    <div className="counter-number-text">+</div>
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
