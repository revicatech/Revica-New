// @ts-nocheck
"use client";
import { useRef, useState, useEffect } from "react";
import { SplitLetters, NavLink, FooterNavLink, ButtonWithIcon } from "@/components/primitives";
import { gsap, useGSAP } from "@/lib/gsap";

// Inline styles that force the mobile menu open.
// Using inline style with !important via setProperty is the only reliable way to
// beat the stylesheet's `display:none !important` on .w-nav-menu at ≤991px.
const MOBILE_OPEN_PROPS: Array<[string, string]> = [
  ["display",        "flex"],
  ["flex-direction", "column"],
  ["position",       "fixed"],
  ["top",            "82px"],
  ["left",           "0"],
  ["right",          "0"],
  ["bottom",         "0"],
  ["width",          "100%"],
  ["padding",        "0"],
  ["margin",         "0"],
  ["z-index",        "1000"],
  ["background",     "#0d0d0d"],
  ["overflow-y",     "auto"],
  ["opacity",        "1"],
  ["box-sizing",     "border-box"],
];

export default function Navbar() {
  const rootRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useGSAP(() => {
    const root = rootRef.current;

    // Block #1 — slide navbar down from top on load
    gsap.fromTo(
      root,
      { yPercent: -100, opacity: 0 },
      {
        yPercent: 0, opacity: 1, duration: 0.9, ease: "power3.out", delay: 0.1,
        onComplete: () => {
          // GSAP leaves an inline `transform` on .navbar after the animation.
          // Any non-`none` transform makes .navbar a containing block for its
          // position:fixed children — the mobile nav menu then anchors to the
          // navbar's ~82px-tall box instead of the viewport and collapses to 0.
          gsap.set(root, { clearProps: "transform,will-change" });
        },
      }
    );

    // Close mobile menu when a nav link is clicked
    root.querySelectorAll(".nav-link").forEach((link) => {
      link.addEventListener("click", () => {
        if (window.innerWidth <= 991) setMenuOpen(false);
      });
    });

    // Block #7 — per-letter two-row slide on nav link hover
    root.querySelectorAll(".nav-link").forEach((link) => {
      const rows = link.querySelectorAll(".nav-link-text");
      if (rows.length < 2) return;
      const l1 = rows[0].querySelectorAll(".gsap_split_letter");
      const l2 = rows[1].querySelectorAll(".gsap_split_letter");
      gsap.set(l1, { yPercent: 0 });
      gsap.set(l2, { yPercent: 100 });
      const tl = gsap.timeline({ paused: true });
      tl.to(l1, { yPercent: -100, duration: 0.4, ease: "power2.inOut", stagger: 0.025 }, 0)
        .to(l2, { yPercent: 0,    duration: 0.4, ease: "power2.inOut", stagger: 0.025 }, 0);
      link.addEventListener("mouseenter", () => tl.play());
      link.addEventListener("mouseleave", () => tl.reverse());
    });
  }, { scope: rootRef });

  // Drive mobile menu visibility with inline !important styles so we bypass
  // the stylesheet's `display:none !important` on .w-nav-menu at ≤991px.
  useEffect(() => {
    const menu = menuRef.current;
    const navbar = rootRef.current;
    if (!menu || !navbar) return;

    if (menuOpen) {
      // Clear any GSAP transform so position:fixed anchors to the viewport
      navbar.style.setProperty("transform", "none", "important");
      navbar.style.setProperty("will-change", "auto", "important");
      MOBILE_OPEN_PROPS.forEach(([prop, value]) => {
        menu.style.setProperty(prop, value, "important");
      });
    } else {
      navbar.style.removeProperty("transform");
      navbar.style.removeProperty("will-change");
      MOBILE_OPEN_PROPS.forEach(([prop]) => menu.style.removeProperty(prop));
    }
  }, [menuOpen]);

  return (
            <div ref={rootRef} data-w-id="5767c0fc-4438-4013-8202-4448d1b06c44" data-animation="default" data-collapse="medium"
                data-duration="400" data-easing="ease" data-easing2="ease" role="banner" className="navbar w-nav">
                <div className="nav-container">
                    <div className="nav-container-grid"><a id="w-node-_5767c0fc-4438-4013-8202-4448d1b06c47-d1b06c44"
                            href="#home" aria-current="page"
                            className="nav-brand w-nav-brand w--current" aria-label="home"><img src="assets/images/REVICA_logo.png" style={{height: '50px', width: 'auto', objectFit: 'contain'}} alt="" /></a>
                        <nav ref={menuRef} role="navigation" id="w-node-_5767c0fc-4438-4013-8202-4448d1b06c49-d1b06c44"
                            className={`nav-menu-block w-nav-menu${menuOpen ? " w--open" : ""}`}>
                            <div className="nav-menu-block-inner">
                                <div className="nav-link-wrapper">
                                    <div className="nav-links-col"><NavLink href="/" label="Home" current /><NavLink href="/about" label="About" /><NavLink href="/services" label="Services" /></div>
                                    <div className="nav-links-col"><NavLink href="/work" label="Work" /><NavLink href="/blog" label="Blog" /><NavLink href="/contact" label="Contact" /></div>
                                    <div className="nav-utility-page-link-block">
                                        <div className="heading-style-h6">Utility pages</div>
                                        <div className="nav-utility-page-link-wrapper"><NavLink href="#" label="Style Guide" className="utility-page" /><NavLink href="#" label="Licenses" className="utility-page" /><NavLink href="#" label="Changelog" className="utility-page" /></div>
                                    </div>
                                </div>
                            </div>
                        </nav>
                        <div className={`nav-menu-button w-nav-button${menuOpen ? " w--open" : ""}`}
                            onClick={() => setMenuOpen((o) => !o)}
                            aria-label="menu" role="button" tabIndex={0}
                            aria-controls="w-nav-overlay-0" aria-haspopup="menu"
                            aria-expanded={menuOpen}>
                            <div className="nav-menu-button-inner">
                              <div className="hamburger-icon">
                                <span></span>
                                <span></span>
                              </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="w-nav-overlay" data-wf-ignore="" id="w-nav-overlay-0"></div>
            </div>
  );
}
