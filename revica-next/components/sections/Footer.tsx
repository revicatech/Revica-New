// @ts-nocheck
"use client";
import { useRef } from "react";
import { SplitLetters, NavLink, FooterNavLink, ButtonWithIcon } from "@/components/primitives";
import { gsap, useGSAP } from "@/lib/gsap";
import { animateButtonIcons } from "@/lib/sectionAnimations";

export default function Footer() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const root = rootRef.current;

    // Block #18 — footer nav link two-layer slide hover
    root.querySelectorAll(".footer-nav-link").forEach((link) => {
      const texts = link.querySelectorAll(".footer-nav-link-text");
      if (texts.length < 2) return;
      gsap.set(texts[0], { yPercent: 0 });
      gsap.set(texts[1], { yPercent: 100 });
      const tl = gsap.timeline({ paused: true });
      tl.to(texts[0], { yPercent: -100, duration: 0.35, ease: "power2.inOut" }, 0)
        .to(texts[1], { yPercent: 0,    duration: 0.35, ease: "power2.inOut" }, 0);
      link.addEventListener("mouseenter", () => tl.play());
      link.addEventListener("mouseleave", () => tl.reverse());
    });

    // Block #19 — footer brand logo letter reveal on scroll
    const footerLogo = root.querySelector(".footer-brand-logo-block");
    if (footerLogo) {
      const logoLetters = footerLogo.querySelectorAll("[class*='gsap_split_letter']");
      if (logoLetters.length) {
        gsap.fromTo(logoLetters, { opacity: 0, yPercent: 60 }, {
          opacity: 1, yPercent: 0, duration: 0.65, ease: "power3.out", stagger: 0.07,
          scrollTrigger: { trigger: footerLogo, start: "top 92%", toggleActions: "play none none none" },
        });
      }
    }

    // Block #20 — footer content blocks stagger fade
    const footerBlocks = root.querySelectorAll(".footer-content-block, .footer-nav-col, .footer-copyright-block");
    if (footerBlocks.length) {
      gsap.fromTo(footerBlocks, { opacity: 0, y: 30 }, {
        opacity: 1, y: 0, duration: 0.65, ease: "power2.out", stagger: 0.1,
        scrollTrigger: { trigger: root, start: "top 90%", toggleActions: "play none none none" },
      });
    }

    // Block #21 — button icon hover rotate
    animateButtonIcons(root);
  }, { scope: rootRef });

  return (
            <section id="contact" className="footer" ref={rootRef}>
                <div className="container">
                    <div className="page-vertical-padding">
                        <div className="footer-content-wrapper">
                            <div className="footer-top-block">
                                <div className="footer-content-block">
                                    <div className="footer-description-block"><a href="#"
                                            aria-current="page" className="footer-title-block w-inline-block w--current">
                                            <div className="heading-style-h5">Revica<span className="brand-color">.</span></div>
                                        </a>
                                        <div>Revica — Global Digital Solutions</div>
                                    </div>
                                    <div className="footer-address-block">
                                        <div className="footer-address-title-block">
                                            <div className="heading-style-h6">Contact Us</div>
                                        </div>
                                        <div className="footer-address-link-wrapper"><a href="tel:+447916621606" className="footer-address-link">London: +44 7916621606</a><div className="footer-address-link">Based Internationally | Remote-First</div></div>
                                    </div>
                                </div>
                                <div className="footer-nav-links-block">
                                    <div className="footer-nav-links-column">
                                        <div className="footer-nav-link-title">Main Page</div>
                                        <div className="footer-nav-link-wrapper"><FooterNavLink href="#" label="Home" current /><FooterNavLink href="#" label="About" /><FooterNavLink href="#" label="Service" /><FooterNavLink href="#" label="Works" /><FooterNavLink href="#" label="Contact" /></div>
                                    </div>
                                    <div className="footer-nav-links-column">
                                        <div className="footer-nav-link-title">Single Page</div>
                                        <div className="footer-nav-link-wrapper"><FooterNavLink href="#" label="Service Details" /><FooterNavLink href="#" label="Works Details" /><FooterNavLink href="#" label="Blog Details" /></div>
                                    </div>
                                    <div className="footer-nav-links-column">
                                        <div className="footer-nav-link-title">Utility Page</div>
                                        <div className="footer-nav-link-wrapper"><FooterNavLink href="https://unfold-276041.webflow.io/404" label="404" /><FooterNavLink href="#" label="Style Guide" /><FooterNavLink href="#" label="Licenses" /><FooterNavLink href="#" label="Changelog" /></div>
                                    </div>
                                </div>
                            </div>
                            <div className="footer-bottom-block">
                                <div className="footer-social-link-block"><a href="https://www.instagram.com/grabuilibrary/"
                                        target="_blank" className="footer-social-link">Instagram</a>
                                    <div>-</div><a href="https://www.linkedin.com/company/whiteframecreative/"
                                        target="_blank" className="footer-social-link">LinkedIn</a>
                                    <div>-</div><a href="https://x.com/GrabuiLibrary" target="_blank"
                                        className="footer-social-link">Twitter</a>
                                </div>
                                <div className="footer-brand-logo-block link-block" aria-label="Revica">
    <div className="heading-style-h1">
    <SplitLetters text="REVICA" />
    </div>
    </div>
                                <div id="w-node-_20d0eb7d-9bfd-c2c9-7589-5e6565a011db-65a0116c"
                                    className="footer-copyright-block">
                                    <div>© 2025 Revica Ltd. All rights reserved.</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
  );
}
