/**
 * Shared GSAP animation helpers for section components.
 *
 * Every function accepts a `root` element so callers don't need to rely on
 * string-selector scoping — they query explicitly within their own DOM tree.
 * Call these from inside a useGSAP callback; GSAP context tracks the tweens
 * for automatic cleanup on unmount.
 */
import { gsap, ScrollTrigger } from "./gsap";

function st(trigger: Element, start = "top 88%") {
  return { trigger, start, toggleActions: "play none none none" as const };
}

/** Block #8b — caption badge fade + slide on scroll */
export function animateCaptions(root: Element) {
  root.querySelectorAll<Element>(".caption").forEach((el) => {
    gsap.fromTo(el, { opacity: 0, y: 20 }, {
      opacity: 1, y: 0, duration: 0.55, ease: "power3.out",
      scrollTrigger: st(el, "top 90%"),
    });
  });
}

/** Block #8a — section title per-letter clip reveal on scroll */
export function animateSectionTitles(root: Element) {
  root.querySelectorAll<Element>(".section-title-animation").forEach((el) => {
    const letters = el.querySelectorAll<Element>("[class*='gsap_split_letter']");
    if (!letters.length) return;
    gsap.fromTo(letters, { yPercent: 100 }, {
      yPercent: 0, duration: 0.7, ease: "power3.out", stagger: 0.03,
      scrollTrigger: st(el),
    });
  });
}

/** Block #24 — top/header block generic fade-up */
export function animateTopBlock(root: Element, selector: string) {
  const block = root.querySelector<Element>(selector);
  if (!block) return;
  gsap.fromTo(block, { opacity: 0, y: 36 }, {
    opacity: 1, y: 0, duration: 0.65, ease: "power3.out",
    scrollTrigger: st(block),
  });
}

/** Block #21 — button icon 45° rotate on hover */
export function animateButtonIcons(root: Element) {
  root.querySelectorAll<Element>(".button-icon-wrapper").forEach((wrapper) => {
    const icons = wrapper.querySelectorAll<Element>(".button-icon");
    const btn = (wrapper.closest("a, button") || wrapper.parentElement) as Element | null;
    if (!btn || !icons.length) return;
    btn.addEventListener("mouseenter", () =>
      gsap.to(icons, { rotation: 45, duration: 0.3, ease: "power2.out" })
    );
    btn.addEventListener("mouseleave", () =>
      gsap.to(icons, { rotation: 0, duration: 0.3, ease: "power2.out" })
    );
  });
}

/** Block #22 — continuous 360° rotation on elements tagged .uf-spin */
export function animateSpinners(root: Element) {
  root.querySelectorAll<Element>(".uf-spin").forEach((el) => {
    gsap.to(el, { rotation: "+=360", duration: 8, ease: "none", repeat: -1 });
  });
}
