// @ts-nocheck
"use client";
import { useRef } from "react";
import { SplitLetters } from "@/components/primitives";
import { gsap, useGSAP } from "@/lib/gsap";
import { animateCaptions, animateSectionTitles, animateSpinners } from "@/lib/sectionAnimations";

/**
 * Blueprint — a self-drawing schematic of a Revica agent.
 * As the visitor scrolls, the architecture diagram draws itself like a pen on
 * a technical blueprint: wires sketch in, nodes light up, mono annotations
 * appear beside them. Desktop pins the section and scrubs the drawing against
 * scroll (the visitor controls the pen); mobile plays it once on enter.
 *
 * Every drawable stroke carries pathLength={1}, so a single
 * strokeDasharray/strokeDashoffset 1→0 tween draws any shape regardless of
 * its real length. Dashed wires fade instead (dasharray is taken by the style).
 * Elements are grouped into ordered steps via data-bp="n".
 */
const STEP_COUNT = 10;

export default function Blueprint() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const root = rootRef.current;
    const svg = root.querySelector(".bp-svg");
    if (!svg) return;

    const allDraws = svg.querySelectorAll(".bp-draw");
    const allFades = svg.querySelectorAll(".bp-fade");
    const allDots  = svg.querySelectorAll(".bp-dot");
    const grid     = svg.querySelector(".bp-grid");

    const buildTimeline = (vars) => {
      const tl = gsap.timeline(vars);
      tl.to(grid, { opacity: 1, duration: 0.6, ease: "none" }, 0);

      for (let s = 1; s < STEP_COUNT; s++) {
        const els   = Array.from(svg.querySelectorAll(`[data-bp="${s}"]`));
        const draws = els.filter((e) => e.classList.contains("bp-draw"));
        const fades = els.filter((e) => e.classList.contains("bp-fade"));
        const dots  = els.filter((e) => e.classList.contains("bp-dot"));

        const pos = s === 1 ? 0.3 : ">-0.2";
        if (draws.length) {
          tl.to(draws, { strokeDashoffset: 0, duration: 0.9, ease: "power1.inOut", stagger: 0.25 }, pos);
        }
        if (fades.length) {
          tl.to(fades, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out", stagger: 0.12 },
            draws.length ? ">-0.45" : pos);
        }
        if (dots.length) {
          tl.to(dots, { scale: 1, duration: 0.35, ease: "back.out(2.5)" }, ">-0.25");
        }
      }
      return tl;
    };

    const hide = () => {
      gsap.set(allDraws, { strokeDasharray: 1, strokeDashoffset: 1 });
      gsap.set(allFades, { opacity: 0, y: 8 });
      gsap.set(allDots,  { scale: 0, transformOrigin: "center" });
      gsap.set(grid,     { opacity: 0 });
    };

    const mm = gsap.matchMedia();

    // Desktop: pin the section and let scroll drive the pen.
    mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      hide();
      buildTimeline({
        scrollTrigger: {
          trigger: root,
          pin: root,
          scrub: 1,
          start: "top top",
          end: "+=2200",
          anticipatePin: 1,
        },
      });
    });

    // Mobile: play the drawing once when the diagram enters the viewport.
    mm.add("(max-width: 767px) and (prefers-reduced-motion: no-preference)", () => {
      hide();
      buildTimeline({
        scrollTrigger: {
          trigger: svg,
          start: "top 78%",
          toggleActions: "play none none none",
        },
      }).timeScale(1.5);
    });

    // Reduced motion: show the finished schematic, no drawing.
    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.set(allDraws, { strokeDasharray: "none", strokeDashoffset: 0 });
      gsap.set(allFades, { opacity: 1, y: 0 });
      gsap.set(allDots,  { scale: 1 });
      gsap.set(grid,     { opacity: 1 });
    });

    animateCaptions(root);
    animateSectionTitles(root);
    animateSpinners(root);

    return () => mm.revert();
  }, { scope: rootRef });

  return (
    <section className="blueprint" ref={rootRef}>
      <div className="container">
        <div className="page-vertical-padding">
          <div className="section-padding-large">

            {/* Top block */}
            <div className="blueprint-top-block">
              <div className="caption">
                <img loading="lazy" src="/assets/images/caption-icon-lime.svg" alt="Caption Icon"
                  className="caption-icon uf-spin" />
                <div className="paragraph-p2" style={{ color: "#fffef5" }}>The Blueprint</div>
              </div>
              <div className="section-title-animation" aria-label="We draw the machine before we build it"
                style={{ overflow: "hidden" }}>
                <h2 style={{ color: "#fffef5", margin: 0 }}>
                  <SplitLetters text="We draw the machine" />{" "}
                  <span className="italic-text"><SplitLetters text="before we build it" /></span>
                </h2>
              </div>
            </div>

            {/* Self-drawing schematic */}
            <div className="bp-svg-wrap">
              <svg className="bp-svg" viewBox="0 0 1040 620" xmlns="http://www.w3.org/2000/svg"
                role="img" aria-label="Architecture schematic of a Revica agent: an inbound lead flows through qualify, package, hand-off and report stages, supported by a memory module and tool integrations, with outcomes feeding back into memory.">

                <defs>
                  <pattern id="bp-grid-pat" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,254,245,0.05)" strokeWidth="1" />
                  </pattern>
                </defs>

                {/* Step 0 — grid backdrop */}
                <rect className="bp-grid" x="0" y="0" width="1040" height="620" fill="url(#bp-grid-pat)" />

                {/* Step 1 — input */}
                <rect data-bp="1" className="bp-draw bp-box" pathLength={1} x="40" y="272" width="156" height="56" rx="6" />
                <text data-bp="1" className="bp-fade bp-label" x="118" y="305" textAnchor="middle">INBOUND LEAD</text>
                <text data-bp="1" className="bp-fade bp-sub" x="118" y="352" textAnchor="middle">email · chat · form</text>

                {/* Step 2 — qualify */}
                <line data-bp="2" className="bp-draw bp-wire" pathLength={1} x1="196" y1="300" x2="235" y2="300" />
                <rect data-bp="2" className="bp-draw bp-box" pathLength={1} x="235" y="272" width="130" height="56" rx="6" />
                <text data-bp="2" className="bp-fade bp-label" x="300" y="305" textAnchor="middle">QUALIFY</text>
                <circle data-bp="2" className="bp-dot" cx="353" cy="264" r="4" />
                <text data-bp="2" className="bp-fade bp-anno" x="300" y="372" textAnchor="middle">// scores intent in seconds</text>

                {/* Step 3 — package */}
                <line data-bp="3" className="bp-draw bp-wire" pathLength={1} x1="365" y1="300" x2="435" y2="300" />
                <rect data-bp="3" className="bp-draw bp-box" pathLength={1} x="435" y="272" width="130" height="56" rx="6" />
                <text data-bp="3" className="bp-fade bp-label" x="500" y="305" textAnchor="middle">PACKAGE</text>
                <circle data-bp="3" className="bp-dot" cx="553" cy="264" r="4" />

                {/* Step 4 — hand-off */}
                <line data-bp="4" className="bp-draw bp-wire" pathLength={1} x1="565" y1="300" x2="635" y2="300" />
                <rect data-bp="4" className="bp-draw bp-box" pathLength={1} x="635" y="272" width="130" height="56" rx="6" />
                <text data-bp="4" className="bp-fade bp-label" x="700" y="305" textAnchor="middle">HAND-OFF</text>
                <circle data-bp="4" className="bp-dot" cx="753" cy="264" r="4" />

                {/* Step 5 — report */}
                <line data-bp="5" className="bp-draw bp-wire" pathLength={1} x1="765" y1="300" x2="835" y2="300" />
                <rect data-bp="5" className="bp-draw bp-box" pathLength={1} x="835" y="272" width="130" height="56" rx="6" />
                <text data-bp="5" className="bp-fade bp-label" x="900" y="305" textAnchor="middle">REPORT</text>
                <circle data-bp="5" className="bp-dot" cx="953" cy="264" r="4" />

                {/* Step 6 — memory module */}
                <rect data-bp="6" className="bp-draw bp-box" pathLength={1} x="330" y="96" width="140" height="50" rx="6" />
                <text data-bp="6" className="bp-fade bp-label" x="400" y="126" textAnchor="middle">MEMORY</text>
                <line data-bp="6" className="bp-fade bp-dashed" x1="370" y1="146" x2="300" y2="272" />
                <line data-bp="6" className="bp-fade bp-dashed" x1="430" y1="146" x2="500" y2="272" />
                <text data-bp="6" className="bp-fade bp-anno" x="486" y="126" textAnchor="start">// context persists across runs</text>

                {/* Step 7 — tool integrations */}
                <rect data-bp="7" className="bp-draw bp-box" pathLength={1} x="560" y="452" width="280" height="54" rx="6" />
                <text data-bp="7" className="bp-fade bp-label" x="700" y="485" textAnchor="middle">CRM · INBOX · SLACK</text>
                <line data-bp="7" className="bp-fade bp-dashed" x1="700" y1="328" x2="700" y2="452" />
                <text data-bp="7" className="bp-fade bp-anno" x="700" y="542" textAnchor="middle">// plugs into your existing stack</text>

                {/* Step 8 — feedback loop */}
                <path data-bp="8" className="bp-draw bp-lime-wire" pathLength={1}
                  d="M 900 272 C 900 70, 400 44, 400 96" />
                <text data-bp="8" className="bp-fade bp-anno" x="652" y="58" textAnchor="middle">// outcomes feed back into memory</text>

                {/* Step 9 — stamp */}
                <text data-bp="9" className="bp-fade bp-stamp" x="40" y="580" textAnchor="start">✓ SYSTEM ONLINE</text>
                <line data-bp="9" className="bp-draw bp-lime-wire" pathLength={1} x1="40" y1="594" x2="216" y2="594" />
              </svg>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
