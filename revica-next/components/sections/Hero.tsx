// @ts-nocheck
"use client";
import { useRef } from "react";
import { SplitLetters, ButtonWithIcon } from "@/components/primitives";
import { gsap, useGSAP } from "@/lib/gsap";
import { animateButtonIcons } from "@/lib/sectionAnimations";

const WORDS = ["qualify.", "convert.", "follow up.", "report."];

const LOG = [
  { msg: "qualifying inbound lead", out: "done" },
  { msg: "packaging conversation", out: "done" },
  { msg: "handing off to sales", out: "routed" },
  { msg: "reporting outcome", out: "logged" },
];

// Glyph pool for the decode effect on the rotating word.
const GLYPHS = "abcdefghkmnopqrstuvwxz<>/*#+-";

export default function Hero() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const root = rootRef.current;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let intervalId = null;

    // ── Hero title letter clip reveal on load ──────────────────────────────
    const heroLetters = root.querySelectorAll(".hero-title h1 [class*='gsap_split_letter']");
    if (heroLetters.length && !reduceMotion) {
      gsap.fromTo(heroLetters,
        { yPercent: 100 },
        { yPercent: 0, duration: 0.9, ease: "power3.out", stagger: 0.04, delay: 0.35 }
      );
    }

    // ── Rotating word: scramble-decode cycle ───────────────────────────────
    // Random glyphs resolve left-to-right into the next word; the visible
    // length interpolates between the two words so the swap never jumps.
    const wordEl = root.querySelector(".hero-word");
    if (wordEl) {
      const scrambleTo = (word) => {
        const from = wordEl.textContent;
        const proxy = { p: 0 };
        gsap.to(proxy, {
          p: 1, duration: 0.5, ease: "power1.in",
          onUpdate: () => {
            const reveal = Math.floor(proxy.p * word.length);
            const len = Math.round(from.length + (word.length - from.length) * proxy.p);
            let out = word.slice(0, reveal);
            for (let i = reveal; i < Math.max(len, reveal); i++) {
              out += GLYPHS[(Math.random() * GLYPHS.length) | 0];
            }
            wordEl.textContent = out;
          },
        });
      };

      let active = 0;
      intervalId = setInterval(() => {
        active = (active + 1) % WORDS.length;
        if (reduceMotion) {
          wordEl.textContent = WORDS[active];
        } else {
          scrambleTo(WORDS[active]);
        }
      }, 2600);

      if (!reduceMotion) {
        gsap.fromTo(wordEl, { opacity: 0 }, { opacity: 1, duration: 0.6, delay: 0.5 });
      }
    }

    // ── Hero bottom block slide up on load ─────────────────────────────────
    const heroBottom = root.querySelector(".hero-bottom-block");
    if (heroBottom && !reduceMotion) {
      gsap.fromTo(heroBottom,
        { yPercent: 30, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.7 }
      );
    }

    // ── Terminal: type the pipeline log character by character ─────────────
    // Each line types like a real process: prompt appears, the message types
    // out, then the status (done / routed / logged) snaps in after a beat.
    const lines    = root.querySelectorAll(".term-line");
    const types    = root.querySelectorAll(".term-type");
    const statuses = root.querySelectorAll(".term-status");
    const doneLine = root.querySelector(".term-done");

    if (lines.length && !reduceMotion) {
      const reset = () => {
        types.forEach((el) => { el.textContent = ""; });
        gsap.set(statuses, { opacity: 0 });
        gsap.set(lines, { opacity: 0 });
      };

      // Tween a counter and slice the full string against it — cheap, and the
      // variable per-line duration falls out of the text length automatically.
      const typeText = (tl, el, speed = 0.028) => {
        const full = el.dataset.text;
        const proxy = { n: 0 };
        tl.to(proxy, {
          n: full.length,
          duration: full.length * speed,
          ease: "none",
          onUpdate: () => { el.textContent = full.slice(0, Math.round(proxy.n)); },
        });
      };

      reset();
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 1.6, delay: 1, onRepeat: reset });

      // $ command line
      tl.set(lines[0], { opacity: 1 });
      typeText(tl, types[0], 0.034);

      // pipeline log lines
      LOG.forEach((_, i) => {
        tl.set(lines[i + 1], { opacity: 1 }, "+=0.3");
        typeText(tl, types[i + 1]);
        tl.set(statuses[i], { opacity: 1 }, "+=0.35");
      });

      // ✓ pipeline complete
      tl.set(doneLine, { opacity: 1 }, "+=0.45");
      tl.to({}, { duration: 2.4 });
      tl.to(lines, { opacity: 0, duration: 0.35, ease: "power1.in" });
    }

    animateButtonIcons(root);

    return () => { if (intervalId) clearInterval(intervalId); };
  }, { scope: rootRef });

  return (
    <section id="home" className="hero" ref={rootRef}>
      <div className="hero-content-block">
        <div className="hero-content-wrapper">
          <div className="hero-top-block">
            <div className="hero-title-block">
              <div className="hero-title" aria-label="AI agents that qualify">
                <h1><SplitLetters text="AI agents that" /></h1>
                <div className="hero-title-changing-words-wrapper">
                  <div className="hero-title-changeing-word _01" aria-hidden="true">
                    <span className="italic-text hero-word">qualify.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="hero-bottom-block">
            <div className="hero-bottom-left-block">
              <div>We design and build productized AI agents that run the work end-to-end — engineered with the precision of a product team and built to scale.</div>
              <div className="hero-cta-block">
                <a href="/contact" className="button-tertiary hero-cta-lime w-inline-block">
                  <div className="button-text-wrapper">
                    <div className="button-text" aria-label="Start a project"><SplitLetters text="Start a project" /></div>
                    <div className="button-text" aria-label="Start a project"><SplitLetters text="Start a project" /></div>
                  </div>
                  <ButtonWithIcon src="/assets/images/arrow-black.svg" alt="arrow right" />
                </a>
              </div>
            </div>

            <div className="hero-bottom-right-block">
              <div className="hero-flow-eyebrow">// THE AGENT, RUNNING</div>
              <div className="term" aria-label="Revica agent pipeline">
                <div className="term-bar">
                  <span className="term-dots"><i /><i /><i className="lime" /></span>
                  <span className="term-title">agent@revica — pipeline</span>
                </div>
                <div className="term-body">
                  <div className="term-line">
                    <span className="term-prompt">$</span>
                    <span className="term-type" data-text="revica run agent --pipeline">revica run agent --pipeline</span>
                  </div>
                  {LOG.map((l) => (
                    <div className="term-line" key={l.msg}>
                      <span className="term-ok">●</span>
                      <span className="term-type" data-text={`${l.msg}… `}>{l.msg}… </span>
                      <span className="term-dim term-status">{l.out}</span>
                    </div>
                  ))}
                  <div className="term-line term-done">
                    <span className="term-check">✓</span>pipeline complete<span className="term-cursor">▋</span>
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
