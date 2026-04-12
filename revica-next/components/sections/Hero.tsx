// @ts-nocheck
"use client";
import { useRef } from "react";
import { SplitLetters, NavLink, FooterNavLink, ButtonWithIcon } from "@/components/primitives";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { animateButtonIcons } from "@/lib/sectionAnimations";

export default function Hero() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const root = rootRef.current;
    let intervalId = null;

    // Block #2 — hero title letter clip reveal on load
    const heroLetters = root.querySelectorAll(".hero-title [class*='gsap_split_letter']");
    if (heroLetters.length) {
      gsap.fromTo(heroLetters,
        { yPercent: 100 },
        { yPercent: 0, duration: 0.9, ease: "power3.out", stagger: 0.04, delay: 0.35 }
      );
    }

    // Block #3 — changing words staggered letter cycle
    const changingWords = root.querySelectorAll(".hero-title-changeing-word");
    if (changingWords.length > 0) {
      const LD = 0.55, LS = 0.045;
      const enterWord = (word) => gsap.fromTo(
        word.querySelectorAll(".gsap_split_letter"),
        { yPercent: 100 },
        { yPercent: 0, duration: LD, ease: "power3.out", stagger: LS }
      );
      const exitWord = (word) => gsap.to(
        word.querySelectorAll(".gsap_split_letter"),
        { yPercent: -200, duration: LD, ease: "power3.in", stagger: LS }
      );
      changingWords.forEach((w) => gsap.set(w.querySelectorAll(".gsap_split_letter"), { yPercent: 100 }));
      enterWord(changingWords[0]);
      let active = 0;
      intervalId = setInterval(() => {
        exitWord(changingWords[active]);
        active = (active + 1) % changingWords.length;
        enterWord(changingWords[active]);
      }, 3200);
    }

    // Block #4 — hero bottom block slide up on load
    const heroBottom = root.querySelector(".hero-bottom-block");
    if (heroBottom) {
      gsap.fromTo(heroBottom,
        { yPercent: 60, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.75 }
      );
    }

    // Block #5 — bg image subtle parallax on scroll
    const heroBg = root.querySelector(".hero-bg-image-wrapper");
    if (heroBg) {
      gsap.to(heroBg, {
        yPercent: 20, ease: "none",
        scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true },
      });
    }

    // Block #6 — small image + bg crossfade slideshow with progress bars
    const heroSmallImages = root.querySelectorAll(".hero-bottom-images-block .hero-image");
    const heroBgImages    = root.querySelectorAll(".hero-bg-image-wrapper .hero-image");
    const heroBars        = root.querySelectorAll(".hero-bottom-progress-bar-inner");
    if (heroSmallImages.length === 3 && heroBars.length === 3) {
      const IMG_DURATION = 3.2, FADE = 0.5, n = heroSmallImages.length;
      gsap.set(heroSmallImages, { opacity: 0 });
      gsap.set(heroSmallImages[0], { opacity: 1 });
      gsap.set(heroBgImages,    { opacity: 0 });
      gsap.set(heroBgImages[0], { opacity: 1 });
      gsap.set(heroBars, { scaleX: 0, transformOrigin: "left center" });
      const masterTl = gsap.timeline({ repeat: -1 });
      for (let i = 0; i < n; i++) {
        const cur = i, next = (i + 1) % n;
        masterTl.to(heroBars[cur],         { scaleX: 1, duration: IMG_DURATION, ease: "none" });
        masterTl.to(heroSmallImages[cur],  { opacity: 0, duration: FADE, ease: "power2.inOut" }, "-=" + FADE);
        masterTl.to(heroSmallImages[next], { opacity: 1, duration: FADE, ease: "power2.inOut" }, "<");
        masterTl.to(heroBgImages[cur],     { opacity: 0, duration: FADE, ease: "power2.inOut" }, "<");
        masterTl.to(heroBgImages[next],    { opacity: 1, duration: FADE, ease: "power2.inOut" }, "<");
        masterTl.set(heroBars[cur],        { scaleX: 0 });
      }
    }

    // Block #21 — button icon hover rotate
    animateButtonIcons(root);

    return () => { if (intervalId) clearInterval(intervalId); };
  }, { scope: rootRef });

  return (
                <section id="home" className="hero" ref={rootRef}>
                    <div className="hero-content-block">
                        <div className="hero-content-wrapper">
                            <div className="hero-top-block">
                                <div className="hero-title-block">
                                    <div className="hero-title" aria-label="We're Digital">
    <h1>
    <SplitLetters text="We're Digital" />
    </h1>
                                    <div className="hero-title-changing-words-wrapper">
    <div className="hero-title-changeing-word _01" aria-label="Global">
    <SplitLetters text="Global" />
    </div>
    <div className="hero-title-changeing-word _02" aria-label="Agency">
    <SplitLetters text="Agency" />
    </div>
    </div>
                                    </div>
    </div>
    </div>
    <div className="hero-bottom-block">
                                <div className="hero-bottom-left-block">
                                    <div>We engineer digital solutions with precision and purpose — built to scale globally,
                                        perform flawlessly, and move your business decisively forward.</div>
                                    <div className="hero-cta-block"><a href="#"
                                            className="button-tertiary w-inline-block">
                                            <div className="button-text-wrapper">
                                                <div className="button-text" aria-label="Start Your Project">
                                                    <SplitLetters text="Start Your Project" />
                                                </div>
                                                <div className="button-text" aria-label="Start Your Project">
                                                    <SplitLetters text="Start Your Project" />
                                                </div>
                                            </div>
                                            <ButtonWithIcon src="/assets/images/arrow-black.svg" alt="arrow right" />
                                        </a></div>
                                </div>
                                <div className="hero-bottom-right-block">
                                    <div className="text-block">// Built to lead forward.</div>
                                    <div className="hero-bottom-images-block"><img
                                            src="assets/images/hero-bg-image.webp"
                                            loading="lazy"
                                            alt="Side profile of a woman in an orange coat with motion blur in a busy urban street setting."
                                            className="hero-image _01" width="236" height="136" /><img
                                            src="assets/images/hero-bg-img-2.webp"
                                            loading="lazy"
                                            alt="Blurred silhouette of a person with a red glow on one side of the face and the number 2999 glowing over the eyes."
                                            className="hero-image _02" width="236" height="136" /><img
                                            src="assets/images/hero-bg-img-3.webp"
                                            loading="lazy"
                                            alt="Silhouettes of people walking on a subway platform with a brightly lit orange train in motion behind them."
                                            className="hero-image _03" /></div>
                                    <div className="hero-bottom-progress-bar-wrapper">
                                        <div className="hero-bottom-progress-bar">
                                            <div className="hero-bottom-progress-bar-inner _01"></div>
                                            <div className="hero-bottom-progress-bar-bg"></div>
                                        </div>
                                        <div className="hero-bottom-progress-bar">
                                            <div className="hero-bottom-progress-bar-inner _02"></div>
                                            <div className="hero-bottom-progress-bar-bg"></div>
                                        </div>
                                        <div className="hero-bottom-progress-bar">
                                            <div className="hero-bottom-progress-bar-inner _03"></div>
                                            <div className="hero-bottom-progress-bar-bg"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="hero-bg-image-block">
                            <div className="hero-bg-gradient-block"></div>
                            <div className="hero-bg-image-wrapper"><img className="hero-image _01"
                                    src="assets/images/hero-bg-image.webp"
                                    alt="Side profile of a woman in an orange coat with motion blur in a busy urban street setting."
                                    data-w-id="41b773b8-ac45-bdbb-4683-1ac2a57fd963" loading="lazy" width="1441"
                                    height="626" /><img
                                    src="assets/images/hero-bg-img-2.webp"
                                    loading="lazy"
                                    alt="Blurred silhouette of a person with a red glow on one side of the face and the number 2999 glowing over the eyes."
                                    className="hero-image _02" width="1441" height="626" /><img
                                    src="assets/images/hero-bg-img-3.webp"
                                    loading="lazy"
                                    alt="Silhouettes of people walking on a subway platform with a brightly lit orange train in motion behind them."
                                    className="hero-image _03" /></div>
                        </div>
                    </div>
                </section>
  );
}
