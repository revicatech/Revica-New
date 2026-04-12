// @ts-nocheck
"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { animateCaptions, animateSpinners } from "@/lib/sectionAnimations";

const maskStyle = { position: "relative" as const, display: "block" as const, overflow: "hidden" as const };
const innerStyle = { position: "relative" as const, display: "block" as const };

export default function AboutStory() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const root = rootRef.current;
    animateCaptions(root);
    animateSpinners(root);

    // Title lines reveal
    const titleBlock = root.querySelector(".about-story-title-block");
    if (titleBlock) {
      const lines = titleBlock.querySelectorAll("[class*='gsap_split_line']:not([class*='-mask'])");
      if (lines.length) {
        gsap.fromTo(lines, { opacity: 0, yPercent: 100 }, {
          opacity: 1, yPercent: 0, duration: 0.85, ease: "power3.out", stagger: 0.12,
          scrollTrigger: { trigger: titleBlock, start: "top 85%", toggleActions: "play none none none" },
        });
      }
    }

    // Paragraphs stagger fade-up
    const paragraphs = root.querySelectorAll(".about-story-para");
    if (paragraphs.length) {
      gsap.fromTo(paragraphs, { opacity: 0, y: 28 }, {
        opacity: 1, y: 0, duration: 0.7, ease: "power3.out", stagger: 0.15,
        scrollTrigger: { trigger: paragraphs[0], start: "top 88%", toggleActions: "play none none none" },
      });
    }

    // Stat cards stagger + counter slot machine
    const statCards = root.querySelectorAll(".about-stat-card");
    if (statCards.length) {
      gsap.fromTo(statCards, { opacity: 0, y: 50 }, {
        opacity: 1, y: 0, duration: 0.7, ease: "power3.out", stagger: 0.14,
        scrollTrigger: {
          trigger: statCards[0].parentElement,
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
    <section className="about-story" ref={rootRef}>
      <div className="container">
        <div className="page-vertical-padding">
          {/* Top: caption + title left, paragraphs right */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "start", marginBottom: "5rem" }}
               className="about-story-grid">
            <div>
              <div className="caption" style={{ marginBottom: "2rem" }}>
                <img loading="lazy" src="/assets/images/caption-icon.svg" alt="Caption Icon" className="caption-icon uf-spin" />
                <div className="paragraph-p2">Our Story</div>
              </div>
              <div className="about-story-title-block"
                aria-label="Built from ambition, refined by craft.">
                <div className="gsap_split_line gsap_split_line1-mask" aria-hidden="true" style={maskStyle}>
                  <div className="gsap_split_line gsap_split_line1" aria-hidden="true" style={innerStyle}>
                    <div className="heading-style-h3">Built from <span className="italic-text">ambition,</span></div>
                  </div>
                </div>
                <div className="gsap_split_line gsap_split_line2-mask" aria-hidden="true" style={maskStyle}>
                  <div className="gsap_split_line gsap_split_line2" aria-hidden="true" style={innerStyle}>
                    <div className="heading-style-h3">refined by <span className="italic-text">craft.</span></div>
                  </div>
                </div>
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem", paddingTop: "4rem" }}>
              <p className="paragraph-p1 about-story-para">
                Revica was founded with a singular conviction: that great digital products are not accidents — they are the result of deep thinking, rigorous execution, and an obsessive commitment to quality. We started as a small team of engineers and designers who believed the gap between vision and reality should be as small as possible.
              </p>
              <p className="paragraph-p1 about-story-para">
                Over the years we've grown into a global, remote-first agency working across time zones with clients who demand more than deliverables — they demand results. From early-stage startups carving out their first digital presence to established enterprises reimagining how they serve their customers, we bring the same rigour to every engagement.
              </p>
              <p className="paragraph-p1 about-story-para">
                Our work spans custom web platforms, native mobile applications, AI-powered systems, and refined UI/UX design. The thread that connects it all is an unwavering focus on the end user — and on building products that feel as good as they perform.
              </p>
            </div>
          </div>

          {/* Stats row */}
          <div className="home-about-expertise-cards-block">
            <div className="home-about-expertise-card about-stat-card">
              <div>Projects Completed</div>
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
                  <div className="counter-number-text">+</div>
                </div>
              </div>
            </div>

            <div className="home-about-expertise-card about-stat-card">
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

            <div className="home-about-expertise-card about-stat-card">
              <div>Years of Experience</div>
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

            <div className="home-about-expertise-card about-stat-card">
              <div>Countries Served</div>
              <div className="exprience-counter-box">
                <div className="number-counter-block">
                  <div className="counter-number-reverse-block">
                    <div className="counter-number-text">1</div>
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
                  <div className="counter-number-block">
                    <div className="counter-number-text">8</div>
                    <div className="counter-number-text">1</div>
                    <div className="counter-number-text">2</div>
                    <div className="counter-number-text">3</div>
                    <div className="counter-number-text">4</div>
                    <div className="counter-number-text">5</div>
                    <div className="counter-number-text">6</div>
                    <div className="counter-number-text">7</div>
                    <div className="counter-number-text">8</div>
                  </div>
                  <div className="counter-number-text">+</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
