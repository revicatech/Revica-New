// @ts-nocheck
"use client";
import { useRef } from "react";
import { SplitLetters, ButtonWithIcon } from "@/components/primitives";
import { gsap, useGSAP } from "@/lib/gsap";
import type { Project } from "@/lib/types";

export default function WorkGrid({ projects = [] }: { projects?: Project[] }) {
  const rootRef = useRef<HTMLElement>(null);
  const FEATURED = projects.filter((p) => p.featured);
  const MORE = projects.filter((p) => !p.featured);

  useGSAP(() => {
    const root = rootRef.current;

    // Featured cards: stagger slide up
    const featured = root.querySelectorAll(".work-page-card");
    if (featured.length) {
      gsap.fromTo(
        featured,
        { opacity: 0, y: 60, immediateRender: false },
        {
          opacity: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.14,
          scrollTrigger: {
            trigger: featured[0].parentElement,
            start: "top 88%",
            toggleActions: "play none none none",
            once: true,
          },
        }
      );
    }

    // Featured image scale on hover
    featured.forEach((card) => {
      const img = card.querySelector(".work-page-card-image");
      if (!img) return;
      card.addEventListener("mouseenter", () => gsap.to(img, { scale: 1.04, duration: 0.6, ease: "power2.out" }));
      card.addEventListener("mouseleave", () => gsap.to(img, { scale: 1,    duration: 0.6, ease: "power2.out" }));
    });

    // "More Work" title reveal
    const moreTitle = root.querySelector(".more-work-title-block");
    if (moreTitle) {
      gsap.fromTo(moreTitle,
        { opacity: 0, y: 32 },
        {
          opacity: 1, y: 0, duration: 0.7, ease: "power3.out",
          scrollTrigger: { trigger: moreTitle, start: "top 88%", toggleActions: "play none none none" },
        }
      );
    }

    // More work cards: stagger fade
    const moreCards = root.querySelectorAll(".more-work-card");
    if (moreCards.length) {
      gsap.fromTo(
        moreCards,
        { opacity: 0, y: 40, immediateRender: false },
        {
          opacity: 1, y: 0, duration: 0.7, ease: "power3.out", stagger: 0.1,
          scrollTrigger: {
            trigger: moreCards[0].parentElement,
            start: "top 88%",
            toggleActions: "play none none none",
            once: true,
          },
        }
      );
    }

    // More work image scale on hover
    moreCards.forEach((card) => {
      const img = card.querySelector(".more-work-card-image");
      if (!img) return;
      card.addEventListener("mouseenter", () => gsap.to(img, { scale: 1.05, duration: 0.55, ease: "power2.out" }));
      card.addEventListener("mouseleave", () => gsap.to(img, { scale: 1,    duration: 0.55, ease: "power2.out" }));
    });
  }, { scope: rootRef });

  return (
    <section className="work" ref={rootRef}>
      <div className="container page-vertical-padding">

        {/* ── Featured works ── */}
        <div className="work-page-collection-list">
          {FEATURED.map((p) => (
            <a key={p._id} href={`/work/${p.slug}`} className="work-page-card w-inline-block">
              <div className="work-page-card-image-block" style={{ height: "clamp(260px, 42vw, 560px)" }}>
                <img
                  src={p.image}
                  alt={p.alt}
                  loading="lazy"
                  className="work-page-card-image"
                  style={{ objectFit: "cover", width: "100%", height: "100%" }}
                />
              </div>
              <div className="work-page-card-details-block">
                <div className="work-page-card-title-block">
                  <span className="paragraph-p3" style={{ color: "var(--text-colors--text-color-03)" }}>
                    {p.number}&nbsp;—&nbsp;
                  </span>
                  <span className="heading-style-h5">{p.title}</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                  <span className="paragraph-p3" style={{ color: "var(--text-colors--text-color-03)" }}>{p.year}</span>
                  <div className="work-page-card-category-block">
                    <span className="paragraph-p4">{p.category}</span>
                  </div>
                  <span style={{ fontSize: "20px", color: "var(--text-colors--text-color-02)" }}>↗</span>
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* ── More Work ── */}
        <div style={{ marginTop: "var(--_spacing---spacing--spacing-13xl)" }}>
          <div className="more-work-title-block" style={{ marginBottom: "var(--_spacing---spacing--spacing-7xl)" }}>
            <div className="caption">
              <img loading="lazy" src="/assets/images/caption-icon.svg" alt="Caption Icon" className="caption-icon uf-spin" />
              <div className="paragraph-p2">More Projects</div>
            </div>
            <h2 className="heading-style-h3">
              Additional <span className="italic-text">Work</span>
            </h2>
          </div>

          <div className="more-work-collection-list">
            {MORE.map((p) => (
              <a key={p._id} href={`/work/${p.slug}`} className="more-work-card w-inline-block">
                <div className="more-work-card-image-block" style={{ height: "clamp(200px, 32vw, 480px)" }}>
                  <img
                    src={p.image}
                    alt={p.alt}
                    loading="lazy"
                    className="more-work-card-image"
                    style={{ objectFit: "cover", width: "100%", height: "100%" }}
                  />
                </div>
                <div className="more-work-card-details-block">
                  <div className="more-work-card-title-block">
                    <span className="heading-style-h6">{p.title}</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <div className="more-work-card-category-block">
                      <span className="paragraph-p4">{p.category}</span>
                    </div>
                    <span style={{ fontSize: "18px", color: "var(--text-colors--text-color-02)" }}>↗</span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
