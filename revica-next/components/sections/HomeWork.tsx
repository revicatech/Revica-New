// @ts-nocheck
"use client";
import { useRef } from "react";
import { SplitLetters, ButtonWithIcon } from "@/components/primitives";
import { gsap, useGSAP } from "@/lib/gsap";
import { animateCaptions, animateSectionTitles, animateTopBlock, animateButtonIcons, animateSpinners } from "@/lib/sectionAnimations";
import WorkCard from "./WorkCard";
import type { Project } from "@/lib/types";

export default function HomeWork({ projects = [] }: { projects?: Project[] }) {
  const rootRef = useRef<HTMLElement>(null);
  const items = projects.slice(0, 6);

  useGSAP(() => {
    const root = rootRef.current;
    animateCaptions(root);
    animateSectionTitles(root);
    animateTopBlock(root, ".home-work-top-block");
    animateButtonIcons(root);
    animateSpinners(root);

    // Block #10 — work cards stagger fade + slide
    const workCards = root.querySelectorAll(".home-work-card");
    if (workCards.length) {
      gsap.fromTo(
        workCards,
        { opacity: 0, y: 56, immediateRender: false },
        {
          opacity: 1, y: 0, duration: 0.75, ease: "power2.out", stagger: 0.12,
          scrollTrigger: {
            trigger: workCards[0].parentElement,
            start: "top 90%",
            toggleActions: "play none none none",
            once: true,
          },
        }
      );
    }

    // Work card image scale on hover
    root.querySelectorAll(".work-card").forEach((card) => {
      const img = card.querySelector(".work-card-image");
      if (!img) return;
      card.addEventListener("mouseenter", () => gsap.to(img, { scale: 1.07, duration: 0.55, ease: "power2.out" }));
      card.addEventListener("mouseleave", () => gsap.to(img, { scale: 1,    duration: 0.55, ease: "power2.out" }));
    });
  }, { scope: rootRef });

  return (
    <section id="work" className="home-work" ref={rootRef}>
      <div className="home-work-content-wrapper">
        <div className="home-work-top-block">
          <div className="caption">
            <img loading="lazy" src="assets/images/caption-icon.svg" alt="Caption Icon" className="caption-icon uf-spin" />
            <div className="paragraph-p2">Selected Works</div>
          </div>
          <div className="home-work-title-block section-title-animation" aria-label="Our Selected Works">
            <h2>
              <SplitLetters text="Our Selected" />{" "}
              <span className="italic-text">
                <SplitLetters text="Works" />
              </span>
            </h2>
          </div>
        </div>

        <div className="home-work-cards-block">
          {items.map((p, i) => (
            <WorkCard
              key={p._id}
              number={p.number || String(i + 1).padStart(2, "0")}
              image={p.image}
              alt={p.alt || p.title}
              title={p.title}
              category={p.category}
              href={`/work/${p.slug}`}
              imagePosition={i % 2 === 0 ? "left" : "right"}
            />
          ))}
        </div>

        <div className="home-work-cta-block">
          <a href="/work" className="button-tertiary w-inline-block">
            <div className="button-text-wrapper">
              <div className="button-text" aria-label="View All Works">
                <SplitLetters text="View All Works" />
              </div>
              <div className="button-text" aria-label="View All Works">
                <SplitLetters text="View All Works" />
              </div>
            </div>
            <ButtonWithIcon src="/assets/images/arrow-black.svg" alt="arrow right" />
          </a>
        </div>
      </div>
    </section>
  );
}
