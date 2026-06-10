// @ts-nocheck
"use client";
import { useRef } from "react";
import { SplitLetters, NavLink, FooterNavLink, ButtonWithIcon } from "@/components/primitives";
import { gsap, useGSAP } from "@/lib/gsap";
import { animateSpinners } from "@/lib/sectionAnimations";

export default function CtaMarquee() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const root = rootRef.current;
    animateSpinners(root);

    // Block #16 — infinite horizontal marquee scroll
    root.querySelectorAll(".cta-marquee-wrapper").forEach((wrapper) => {
      gsap.to(wrapper, { xPercent: -50, duration: 18, ease: "none", repeat: -1 });
    });
  }, { scope: rootRef });

  return (
                <section className="cta" ref={rootRef}>
                    <div className="cta-content-wrapper"><a href="#"
                            className="cta-marquee-block w-inline-block">
                            <div className="cta-marquee-wrapper"
                >
                                <div className="cta-marquee-text">Let’s start a project</div><img loading="lazy"
                                    src="assets/images/cta-marquee-icon.svg"
                                    alt="Caption Icon" className="cta-marquee-icon caption-icon uf-spin"
                                     />
                            </div>
                            <div className="cta-marquee-wrapper"
                >
                                <div className="cta-marquee-text">Let’s start a project</div><img loading="lazy"
                                    src="assets/images/cta-marquee-icon.svg"
                                    alt="Caption Icon" className="cta-marquee-icon caption-icon uf-spin"
                                     />
                            </div>
                            <div className="cta-marquee-wrapper"
                >
                                <div className="cta-marquee-text">Let’s start a project</div><img loading="lazy"
                                    src="assets/images/cta-marquee-icon.svg"
                                    alt="Caption Icon" className="cta-marquee-icon caption-icon uf-spin"
                                     />
                            </div>
                            <div className="cta-marquee-wrapper"
                >
                                <div className="cta-marquee-text">Let’s start a project</div><img loading="lazy"
                                    src="assets/images/cta-marquee-icon.svg"
                                    alt="Caption Icon" className="cta-marquee-icon caption-icon uf-spin"
                                     />
                            </div>
                        </a></div>
                </section>
  );
}
