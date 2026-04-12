// @ts-nocheck
"use client";
import { useRef, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { gsap, ScrollTrigger } from "@/lib/gsap";

/**
 * GlobalEffects — mounts once in layout.tsx.
 * Owns the four cross-cutting pieces that must never live inside a section:
 *   1. Custom cursor  (#uf-cursor + #uf-cursor-ring)
 *   2. Scroll progress bar
 *   3. Smooth-scroll anchor handler
 *   4. ScrollTrigger.refresh() after load + fonts
 *
 * All three DOM nodes are portalled into document.body so mix-blend-mode:difference
 * is not blocked by an ancestor stacking context.
 */
export default function GlobalEffects() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const ringRef   = useRef<HTMLDivElement>(null);
  const barRef    = useRef<HTMLDivElement>(null);

  // Portal needs document — guard for SSR
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (!mounted) return;
    if (!cursorRef.current || !ringRef.current || !barRef.current) return;

    const cursor = cursorRef.current;
    const ring   = ringRef.current;
    const bar    = barRef.current;

    // ── 1. Cursor tracking ──────────────────────────────────────────────────
    let mx = 0, my = 0, rx = 0, ry = 0;

    const onMouseMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      gsap.set(cursor, { x: mx, y: my });
    };
    document.addEventListener("mousemove", onMouseMove);

    // Ring lags behind using the ticker
    const tickerFn = () => {
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;
      gsap.set(ring, { x: rx, y: ry });
    };
    gsap.ticker.add(tickerFn);

    // Grow cursor on hoverable elements — event delegation avoids re-querying
    const HOVERABLES =
      "a, button, [button], .work-card, .service-card, .blog-card, .pricing-card, .nav-link";

    const onMouseOver = (e: MouseEvent) => {
      if (!(e.target as Element).closest(HOVERABLES)) return;
      gsap.to(cursor, { width: 48, height: 48, opacity: 0.2, duration: 0.3 });
      gsap.to(ring,   { width: 80, height: 80, opacity: 0,   duration: 0.3 });
    };
    const onMouseOut = (e: MouseEvent) => {
      if (!(e.target as Element).closest(HOVERABLES)) return;
      gsap.to(cursor, { width: 12, height: 12, opacity: 1,   duration: 0.3 });
      gsap.to(ring,   { width: 40, height: 40, opacity: 0.5, duration: 0.3 });
    };
    document.addEventListener("mouseover", onMouseOver);
    document.addEventListener("mouseout",  onMouseOut);

    // ── 2. Scroll progress bar ──────────────────────────────────────────────
    const progressST = ScrollTrigger.create({
      trigger: document.documentElement,
      start: "top top",
      end: "bottom bottom",
      scrub: 0,
      onUpdate: (self) => {
        bar.style.width = self.progress * 100 + "%";
      },
    });

    // ── 3. Smooth-scroll anchor clicks ──────────────────────────────────────
    const onAnchorClick = (e: MouseEvent) => {
      const anchor = (e.target as Element).closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const id = anchor.getAttribute("href")!.slice(1);
      if (!id) return;
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    document.addEventListener("click", onAnchorClick);

    // ── 4. ScrollTrigger.refresh after layout settles ───────────────────────
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    document.fonts.ready.then(() => ScrollTrigger.refresh());

    return () => {
      document.removeEventListener("mousemove",  onMouseMove);
      gsap.ticker.remove(tickerFn);
      document.removeEventListener("mouseover",  onMouseOver);
      document.removeEventListener("mouseout",   onMouseOut);
      document.removeEventListener("click",      onAnchorClick);
      window.removeEventListener("load",         onLoad);
      progressST.kill();
    };
  }, [mounted]);

  if (!mounted) return null;

  return createPortal(
    <>
      {/* Cursor dot */}
      <div
        ref={cursorRef}
        id="uf-cursor"
        style={{
          position:       "fixed",
          top:            0,
          left:           0,
          width:          12,
          height:         12,
          borderRadius:   "50%",
          background:     "var(--brand-color, #000)",
          pointerEvents:  "none",
          zIndex:         99999,
          transform:      "translate(-50%, -50%)",
          mixBlendMode:   "difference",
        }}
      />

      {/* Cursor ring */}
      <div
        ref={ringRef}
        id="uf-cursor-ring"
        style={{
          position:       "fixed",
          top:            0,
          left:           0,
          width:          40,
          height:         40,
          borderRadius:   "50%",
          border:         "1.5px solid var(--brand-color, #000)",
          pointerEvents:  "none",
          zIndex:         99998,
          transform:      "translate(-50%, -50%)",
          mixBlendMode:   "difference",
          opacity:        0.5,
        }}
      />

      {/* Scroll progress bar */}
      <div
        ref={barRef}
        style={{
          position:        "fixed",
          top:             0,
          left:            0,
          height:          2,
          width:           "0%",
          background:      "var(--brand-color, #000)",
          zIndex:          99997,
          transformOrigin: "left center",
          pointerEvents:   "none",
        }}
      />
    </>,
    document.body
  );
}
