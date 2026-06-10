// @ts-nocheck
"use client";
import { useRef } from "react";
import { SplitLetters } from "@/components/primitives";
import { gsap, useGSAP } from "@/lib/gsap";
import type { Project } from "@/lib/types";

export default function WorkDetail({ project }: { project: Project }) {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const root = rootRef.current;
    if (!root) return;

    // ── Hero entrance timeline ─────────────────────────────────
    const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });

    const backLink = root.querySelector(".wd-back-link");
    const heroMeta = root.querySelector(".wd-hero-meta");
    const heroLetters = root.querySelectorAll(".wd-hero-title [class*='gsap_split_letter']");
    const heroDesc   = root.querySelector(".wd-hero-desc");
    const scrollCue  = root.querySelector(".wd-scroll-cue");

    if (backLink) heroTl.fromTo(backLink, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.55 }, 0.1);
    if (heroMeta) heroTl.fromTo(heroMeta.children, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.55, stagger: 0.08 }, 0.25);
    if (heroLetters.length) {
      heroTl.fromTo(heroLetters, { yPercent: 100 }, { yPercent: 0, duration: 0.9, stagger: 0.028 }, 0.4);
    }
    if (heroDesc)  heroTl.fromTo(heroDesc, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7 }, 0.85);
    if (scrollCue) heroTl.fromTo(scrollCue, { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: 0.6 }, 1.1);

    // ── Scroll cue bounce ──────────────────────────────────────
    if (scrollCue) {
      gsap.to(scrollCue.querySelector(".wd-scroll-cue-dot"), {
        y: 10, duration: 1.2, ease: "sine.inOut", yoyo: true, repeat: -1,
      });
    }

    // ── Hero image parallax + zoom out ─────────────────────────
    const heroBg = root.querySelector(".wd-hero-bg");
    if (heroBg) {
      gsap.to(heroBg, {
        yPercent: 18, scale: 1.08, ease: "none",
        scrollTrigger: { trigger: root.querySelector(".wd-hero"), start: "top top", end: "bottom top", scrub: true },
      });
    }

    // ── Info panel slide-in ────────────────────────────────────
    const infoItems = root.querySelectorAll(".wd-info-item");
    if (infoItems.length) {
      gsap.fromTo(infoItems,
        { opacity: 0, x: 20 },
        {
          opacity: 1, x: 0, duration: 0.65, ease: "power3.out", stagger: 0.08,
          scrollTrigger: { trigger: root.querySelector(".wd-info-panel"), start: "top 85%", toggleActions: "play none none none" },
        }
      );
    }

    // ── Body blocks: divider draw + text fade ──────────────────
    root.querySelectorAll(".wd-body-block").forEach((block) => {
      const label   = block.querySelector(".wd-section-label");
      const divider = block.querySelector(".wd-divider");
      const text    = block.querySelector(".wd-body-text");

      const tl = gsap.timeline({
        scrollTrigger: { trigger: block, start: "top 85%", toggleActions: "play none none none" },
      });
      if (label)   tl.fromTo(label,   { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.5,  ease: "power3.out" }, 0);
      if (divider) tl.fromTo(divider, { scaleX: 0 },         { scaleX: 1,        duration: 0.65, ease: "power3.inOut", transformOrigin: "left" }, 0.15);
      if (text)    tl.fromTo(text,    { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8,  ease: "power3.out" }, 0.3);
    });

    // ── Gallery caption fade ───────────────────────────────────
    const galleryLabel = root.querySelector(".wd-gallery-label");
    if (galleryLabel) {
      gsap.fromTo(galleryLabel,
        { opacity: 0, y: 20 },
        {
          opacity: 1, y: 0, duration: 0.6, ease: "power3.out",
          scrollTrigger: { trigger: galleryLabel, start: "top 88%", toggleActions: "play none none none" },
        }
      );
    }

    // ── Gallery image reveal (clip-path mask) ─────────────────
    const galleryFrames = root.querySelectorAll(".wd-gallery-frame");
    galleryFrames.forEach((frame) => {
      const img = frame.querySelector(".wd-gallery-img");
      const tl = gsap.timeline({
        scrollTrigger: { trigger: frame, start: "top 85%", toggleActions: "play none none none" },
      });
      tl.fromTo(frame,
        { clipPath: "inset(100% 0% 0% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 1.0, ease: "power3.out" }, 0
      );
      if (img) tl.fromTo(img, { scale: 1.2 }, { scale: 1, duration: 1.2, ease: "power3.out" }, 0);
    });

    // Gallery hover zoom
    galleryFrames.forEach((frame) => {
      const img = frame.querySelector(".wd-gallery-img");
      if (!img) return;
      frame.addEventListener("mouseenter", () => gsap.to(img, { scale: 1.05, duration: 0.6, ease: "power2.out" }));
      frame.addEventListener("mouseleave", () => gsap.to(img, { scale: 1,    duration: 0.6, ease: "power2.out" }));
    });

    // ── Next-project nav reveal ───────────────────────────────
    const nextNav = root.querySelector(".wd-next-nav");
    if (nextNav) {
      gsap.fromTo(nextNav.children,
        { opacity: 0, y: 22 },
        {
          opacity: 1, y: 0, duration: 0.7, ease: "power3.out", stagger: 0.12,
          scrollTrigger: { trigger: nextNav, start: "top 90%", toggleActions: "play none none none" },
        }
      );
    }
  }, { scope: rootRef });

  const hasTwoCol    = project.challenge || project.solution;
  const gallery      = project.gallery || [];
  const deliverables = project.deliverables || [];

  return (
    <article className="work-detail" ref={rootRef}>
      {/* Responsive + animation styles scoped to .work-detail */}
      <style>{styles}</style>

      {/* ── Hero ──────────────────────────────────────────────── */}
      <section className="wd-hero">
        <div className="wd-hero-bg">
          <div className="wd-hero-overlay" />
          <img src={project.image} alt={project.alt || project.title} />
        </div>

        <div className="container wd-hero-content">
          <a href="/work" className="wd-back-link">
            <span aria-hidden="true">←</span> All Work
          </a>

          <div className="wd-hero-meta">
            <span className="wd-category-pill">{project.category}</span>
            {project.year && <span className="wd-year">{project.year}</span>}
          </div>

          <h1 className="wd-hero-title" aria-label={project.title}>
            <SplitLetters text={project.title} />
          </h1>

          {project.description && (
            <p className="wd-hero-desc">{project.description}</p>
          )}
        </div>

        <div className="wd-scroll-cue" aria-hidden="true">
          <span>Scroll</span>
          <div className="wd-scroll-cue-line">
            <div className="wd-scroll-cue-dot" />
          </div>
        </div>
      </section>

      {/* ── Main content ──────────────────────────────────────── */}
      <div className="wd-main">
        <div className="container">
          <div className="wd-layout">

            {/* Info panel */}
            <aside className="wd-info-panel">
              {project.client && (
                <div className="wd-info-item">
                  <div className="wd-info-label">Client</div>
                  <div className="wd-info-value">{project.client}</div>
                </div>
              )}
              {project.role && (
                <div className="wd-info-item">
                  <div className="wd-info-label">Role</div>
                  <div className="wd-info-value">{project.role}</div>
                </div>
              )}
              {project.year && (
                <div className="wd-info-item">
                  <div className="wd-info-label">Year</div>
                  <div className="wd-info-value">{project.year}</div>
                </div>
              )}
              {project.category && (
                <div className="wd-info-item">
                  <div className="wd-info-label">Category</div>
                  <div className="wd-info-value">{project.category}</div>
                </div>
              )}
              {deliverables.length > 0 && (
                <div className="wd-info-item">
                  <div className="wd-info-label">Deliverables</div>
                  <div className="wd-info-tags">
                    {deliverables.map((d) => (
                      <span key={d} className="wd-info-tag">{d}</span>
                    ))}
                  </div>
                </div>
              )}
              {project.link && (
                <a href={project.link} target="_blank" rel="noopener noreferrer" className="wd-info-item wd-info-link">
                  View Live Site <span aria-hidden="true">↗</span>
                </a>
              )}
            </aside>

            {/* Content area */}
            <div className="wd-content">
              {project.overview && (
                <div className="wd-body-block">
                  <div className="wd-section-label">Overview</div>
                  <div className="wd-divider" />
                  <p className="wd-body-text">{project.overview}</p>
                </div>
              )}

              {hasTwoCol && (
                <div className="wd-two-col">
                  {project.challenge && (
                    <div className="wd-body-block">
                      <div className="wd-section-label">Challenge</div>
                      <div className="wd-divider" />
                      <p className="wd-body-text">{project.challenge}</p>
                    </div>
                  )}
                  {project.solution && (
                    <div className="wd-body-block">
                      <div className="wd-section-label">Solution</div>
                      <div className="wd-divider" />
                      <p className="wd-body-text">{project.solution}</p>
                    </div>
                  )}
                </div>
              )}

              {!project.overview && !hasTwoCol && project.description && (
                <div className="wd-body-block">
                  <div className="wd-section-label">About the Project</div>
                  <div className="wd-divider" />
                  <p className="wd-body-text">{project.description}</p>
                </div>
              )}
            </div>
          </div>

          {/* ── Gallery ──────────────────────────────── */}
          {gallery.length > 0 && (
            <div className="wd-gallery">
              <div className="wd-gallery-label">
                <div className="caption">
                  <img loading="lazy" src="/assets/images/caption-icon.svg" alt="" className="caption-icon uf-spin" />
                  <div className="paragraph-p2">Gallery</div>
                </div>
              </div>

              {gallery[0] && (
                <div className="wd-gallery-frame wd-gallery-frame-lg">
                  <img
                    className="wd-gallery-img"
                    src={gallery[0]}
                    alt={`${project.title} — 1`}
                    loading="lazy"
                  />
                </div>
              )}

              {gallery.length > 1 && (
                <div className="wd-gallery-grid">
                  {gallery.slice(1).map((src, i) => (
                    <div key={i} className="wd-gallery-frame wd-gallery-frame-sm">
                      <img
                        className="wd-gallery-img"
                        src={src}
                        alt={`${project.title} — ${i + 2}`}
                        loading="lazy"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

        </div>
      </div>

      {/* ── Next project nav ──────────────────────────────────── */}
      <div className="wd-next">
        <div className="container wd-next-nav">
          <a href="/work" className="wd-next-back">
            <span aria-hidden="true">←</span> Back to All Work
          </a>
          <a href="/work" className="wd-next-cta">
            View All Projects <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </article>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Scoped styles. All rules prefixed with .work-detail so nothing leaks.
// Breakpoints match the project's existing conventions (991px, 767px).
// ─────────────────────────────────────────────────────────────────────────────
const styles = `
.work-detail { display: block; }

/* Hero */
.work-detail .wd-hero {
  position: relative; overflow: hidden; min-height: 92vh;
  display: flex; flex-direction: column; justify-content: flex-end;
  background: #0d0d0d;
}
.work-detail .wd-hero-bg { position: absolute; inset: 0; z-index: 0; will-change: transform; }
.work-detail .wd-hero-bg img { width: 100%; height: 100%; object-fit: cover; display: block; }
.work-detail .wd-hero-overlay {
  position: absolute; inset: 0; z-index: 1;
  background: linear-gradient(to bottom, rgba(13,13,13,0.3) 0%, rgba(13,13,13,0.78) 100%);
}
/* .container has no side padding of its own (template quirk) — give every
   container on this page the standard 40px gutter so content never touches
   the viewport edge on mobile. */
.work-detail .container {
  padding-left: var(--_spacing---section-padding--page-vertical-padding);
  padding-right: var(--_spacing---section-padding--page-vertical-padding);
}

.work-detail .wd-hero-content {
  position: relative; z-index: 2;
  padding-top: 14rem; padding-bottom: 6rem;
}

/* Back link */
.work-detail .wd-back-link {
  display: inline-flex; align-items: center; gap: 0.5rem;
  color: rgba(255,254,245,0.65); font-size: 0.82rem; letter-spacing: 0.1em;
  text-transform: uppercase; text-decoration: none; margin-bottom: 3rem;
  transition: color 0.3s ease;
}
.work-detail .wd-back-link:hover { color: #fffef5; }
.work-detail .wd-back-link span { font-size: 1rem; transition: transform 0.3s ease; display: inline-block; }
.work-detail .wd-back-link:hover span { transform: translateX(-4px); }

/* Meta row */
.work-detail .wd-hero-meta {
  display: flex; align-items: center; gap: 1rem; margin-bottom: 1.5rem; flex-wrap: wrap;
}
.work-detail .wd-category-pill {
  display: inline-block; padding: 0.35rem 0.95rem;
  border: 1px solid rgba(255,254,245,0.35); border-radius: 100px;
  font-size: 0.78rem; letter-spacing: 0.1em; text-transform: uppercase;
  color: rgba(255,254,245,0.88);
}
.work-detail .wd-year { font-size: 0.82rem; color: rgba(255,254,245,0.55); letter-spacing: 0.05em; }

/* Hero title */
.work-detail .wd-hero-title {
  margin: 0 0 2rem; color: #fffef5; font-weight: 400; line-height: 1.0;
  font-size: clamp(2.5rem, 7vw, 7rem);
  overflow: hidden;
}
.work-detail .wd-hero-title [class*='gsap_split_word'] { display: inline-block; }

/* Hero description */
.work-detail .wd-hero-desc {
  max-width: 55ch; color: rgba(255,254,245,0.75);
  font-size: clamp(1rem, 1.5vw, 1.2rem); line-height: 1.65; margin: 0;
}

/* Scroll cue */
.work-detail .wd-scroll-cue {
  position: absolute; right: 2rem; bottom: 2rem; z-index: 3;
  display: flex; flex-direction: column; align-items: center; gap: 0.6rem;
}
.work-detail .wd-scroll-cue span {
  font-size: 0.7rem; letter-spacing: 0.2em; text-transform: uppercase;
  color: rgba(255,254,245,0.55); writing-mode: vertical-rl;
}
.work-detail .wd-scroll-cue-line {
  position: relative; width: 1px; height: 60px; background: rgba(255,254,245,0.22); overflow: hidden;
}
.work-detail .wd-scroll-cue-dot {
  position: absolute; top: 0; left: -1px; width: 3px; height: 16px; background: #fffef5;
}

/* Main content wrapper */
.work-detail .wd-main { background: #fffef5; }
.work-detail .wd-main .container { padding-top: 6rem; padding-bottom: 7rem; }

/* Layout grid: info + content */
.work-detail .wd-layout {
  display: grid; grid-template-columns: 1fr 2.5fr;
  gap: 6rem; align-items: start; margin-bottom: 6rem;
}

/* Info panel */
.work-detail .wd-info-panel {
  position: sticky; top: 100px;
  display: flex; flex-direction: column; gap: 2rem;
}
.work-detail .wd-info-label {
  font-size: 0.7rem; letter-spacing: 0.14em; text-transform: uppercase;
  color: rgba(13,13,13,0.4); margin-bottom: 0.4rem;
}
.work-detail .wd-info-value {
  font-size: 0.95rem; color: rgba(13,13,13,0.85); font-weight: 500;
}
.work-detail .wd-info-tags { display: flex; flex-wrap: wrap; gap: 0.4rem; margin-top: 0.5rem; }
.work-detail .wd-info-tag {
  display: inline-block; padding: 0.25rem 0.75rem;
  border: 1px solid rgba(13,13,13,0.2); border-radius: 100px;
  font-size: 0.78rem; color: rgba(13,13,13,0.75);
  transition: background 0.3s ease, color 0.3s ease, border-color 0.3s ease;
}
.work-detail .wd-info-tag:hover {
  background: #0d0d0d; color: #fffef5; border-color: #0d0d0d;
}
.work-detail .wd-info-link {
  display: inline-flex; align-items: center; gap: 0.45rem;
  font-size: 0.88rem; color: #0d0d0d; font-weight: 500;
  text-decoration: none; border-bottom: 1px solid #0d0d0d;
  padding-bottom: 0.2rem; width: fit-content;
  transition: opacity 0.3s ease, transform 0.3s ease;
}
.work-detail .wd-info-link:hover { opacity: 0.7; transform: translateX(4px); }

/* Body content */
.work-detail .wd-section-label {
  font-size: 0.7rem; letter-spacing: 0.14em; text-transform: uppercase;
  color: rgba(13,13,13,0.4); margin-bottom: 1rem;
}
.work-detail .wd-divider {
  height: 1px; background: rgba(13,13,13,0.15);
  margin-bottom: 1.5rem; transform-origin: left;
}
.work-detail .wd-body-text {
  font-size: clamp(1rem, 1.4vw, 1.18rem); line-height: 1.7;
  color: rgba(13,13,13,0.75); margin: 0; white-space: pre-line;
}
.work-detail .wd-body-block { margin-bottom: 4rem; }
.work-detail .wd-body-block:last-child { margin-bottom: 0; }

.work-detail .wd-two-col {
  display: grid; grid-template-columns: 1fr 1fr; gap: 3rem;
}

/* Gallery */
.work-detail .wd-gallery { margin-top: 4rem; }
.work-detail .wd-gallery-label { margin-bottom: 3rem; display: flex; align-items: center; gap: 1rem; }
.work-detail .wd-gallery-frame {
  position: relative; overflow: hidden; border-radius: 4px;
  margin-bottom: 1rem; will-change: clip-path;
}
.work-detail .wd-gallery-frame-lg { height: clamp(280px, 55vw, 780px); }
.work-detail .wd-gallery-frame-sm { height: clamp(200px, 30vw, 500px); margin-bottom: 0; }
.work-detail .wd-gallery-img {
  width: 100%; height: 100%; object-fit: cover; display: block;
  transform-origin: center; will-change: transform;
}
.work-detail .wd-gallery-grid {
  display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;
}

/* Next nav */
.work-detail .wd-next { background: #0d0d0d; padding: 5rem 0; }
.work-detail .wd-next-nav {
  display: flex; align-items: center; justify-content: space-between;
  flex-wrap: wrap; gap: 2rem;
}
.work-detail .wd-next-back {
  color: rgba(255,254,245,0.55); font-size: 0.82rem; letter-spacing: 0.1em;
  text-transform: uppercase; text-decoration: none;
  display: inline-flex; align-items: center; gap: 0.5rem;
  transition: color 0.3s ease;
}
.work-detail .wd-next-back:hover { color: #fffef5; }
.work-detail .wd-next-back span { transition: transform 0.3s ease; display: inline-block; }
.work-detail .wd-next-back:hover span { transform: translateX(-4px); }
.work-detail .wd-next-cta {
  display: inline-flex; align-items: center; gap: 0.75rem;
  color: #fffef5; font-size: clamp(1rem, 1.6vw, 1.2rem);
  font-weight: 400; text-decoration: none;
  transition: opacity 0.3s ease;
}
.work-detail .wd-next-cta span { font-size: 1.4rem; transition: transform 0.3s ease; display: inline-block; }
.work-detail .wd-next-cta:hover span { transform: translate(4px, -4px); }

/* ── Tablet (≤ 991px) ─────────────────────────────────────────── */
@media (max-width: 991px) {
  .work-detail .wd-hero { min-height: 78vh; }
  .work-detail .wd-hero-content { padding-top: 10rem; padding-bottom: 4rem; }
  .work-detail .wd-back-link { margin-bottom: 2rem; }
  .work-detail .wd-scroll-cue { display: none; }

  .work-detail .wd-main .container { padding-top: 4rem; padding-bottom: 5rem; }
  .work-detail .wd-layout {
    grid-template-columns: 1fr;
    gap: 3.5rem;
    margin-bottom: 4rem;
  }
  .work-detail .wd-info-panel {
    position: static;
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1.75rem 2rem;
    padding-bottom: 2.5rem;
    border-bottom: 1px solid rgba(13,13,13,0.12);
  }
  .work-detail .wd-info-link { grid-column: 1 / -1; margin-top: 0.25rem; }

  .work-detail .wd-two-col { grid-template-columns: 1fr; gap: 2.5rem; }
  .work-detail .wd-body-block { margin-bottom: 2.5rem; }

  .work-detail .wd-gallery { margin-top: 2.5rem; }
  .work-detail .wd-gallery-label { margin-bottom: 2rem; }

  .work-detail .wd-next { padding: 3.5rem 0; }
}

/* ── Mobile (≤ 767px) ─────────────────────────────────────────── */
@media (max-width: 767px) {
  .work-detail .wd-hero { min-height: 70vh; }
  .work-detail .wd-hero-content { padding-top: 8rem; padding-bottom: 3rem; }
  .work-detail .wd-hero-title { font-size: clamp(2.2rem, 10vw, 3.5rem); margin-bottom: 1.5rem; }
  .work-detail .wd-hero-desc { font-size: 1rem; }

  .work-detail .wd-main .container { padding-top: 3rem; padding-bottom: 3.5rem; }
  .work-detail .wd-layout { gap: 2.5rem; margin-bottom: 3rem; }
  .work-detail .wd-info-panel {
    grid-template-columns: 1fr 1fr;
    gap: 1.25rem 1.5rem;
    padding-bottom: 2rem;
  }
  .work-detail .wd-info-label { font-size: 0.65rem; }
  .work-detail .wd-info-value { font-size: 0.9rem; }

  .work-detail .wd-body-text { font-size: 1rem; line-height: 1.65; }
  .work-detail .wd-body-block { margin-bottom: 2rem; }

  .work-detail .wd-gallery-grid { grid-template-columns: 1fr; gap: 1rem; }
  .work-detail .wd-gallery-frame-lg { height: clamp(240px, 60vw, 420px); }
  .work-detail .wd-gallery-frame-sm { height: clamp(220px, 55vw, 360px); }

  .work-detail .wd-next { padding: 2.5rem 0; }
  .work-detail .wd-next-nav { flex-direction: column; align-items: flex-start; gap: 1.25rem; }
}

/* Respect reduced motion */
@media (prefers-reduced-motion: reduce) {
  .work-detail .wd-hero-bg,
  .work-detail .wd-gallery-img,
  .work-detail .wd-scroll-cue-dot {
    animation: none !important;
    transform: none !important;
  }
  .work-detail .wd-gallery-frame { clip-path: none !important; }
}
`;
