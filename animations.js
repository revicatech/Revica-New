/*!
 * animations.js — Full GSAP animation layer for Unfold Agency
 *
 * Covers every section: hero, about, work, services, process,
 * testimonials, pricing, blog, CTA, footer.
 * Also adds: custom cursor, smooth-scroll, parallax, hover effects.
 *
 * Requires GSAP ≥ 3.12 + ScrollTrigger (injected in unfold.html).
 */

(function () {
  "use strict";

  if (typeof gsap === "undefined") {
    console.warn("[animations.js] GSAP not found — skipping animations.");
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  /* ─────────────────────────────────────────────────────────────────────────
   * FIX: whitespace-gap between inline-block split letters
   *
   * Every .gsap_split_letter has display:inline-block via inline style.
   * Whitespace (newlines + indentation) in the HTML source renders as a
   * ~0.25em space between each letter, making titles look over-spaced.
   * Stripping those whitespace text nodes eliminates the gap entirely.
   * Must run before any GSAP animation so positions are correct.
   * ───────────────────────────────────────────────────────────────────────── */
  document.querySelectorAll('[class*="gsap_split_word"]').forEach(function (word) {
    Array.from(word.childNodes).forEach(function (node) {
      if (node.nodeType === Node.TEXT_NODE) {
        node.remove();
      }
    });
  });

  /* ─────────────────────────────────────────────────────────────────────────
   * HELPERS
   * ───────────────────────────────────────────────────────────────────────── */

  /** Strip Webflow's frozen inline transforms so GSAP starts clean */
  function clear(el) {
    el.style.transform  = "";
    el.style.translate  = "";
    el.style.rotate     = "";
    el.style.scale      = "";
    el.style.opacity    = "";
    el.style.willChange = "";
  }

  function clearAll(els) { els.forEach(clear); }

  /** Shared scroll-trigger factory */
  function st(trigger, start) {
    return { trigger: trigger, start: start || "top 88%", toggleActions: "play none none none" };
  }

  /** Fade + slide-up entrance — used throughout */
  function fadeUp(els, options) {
    var opts = options || {};
    var trigger = opts.trigger || (Array.isArray(els) ? els[0] : els);
    clearAll(Array.isArray(els) ? els : [els]);
    gsap.fromTo(
      els,
      { opacity: 0, y: opts.y !== undefined ? opts.y : 48 },
      {
        opacity: 1, y: 0,
        duration: opts.duration || 0.75,
        ease: opts.ease || "power3.out",
        stagger: opts.stagger || 0,
        delay: opts.delay || 0,
        scrollTrigger: st(trigger, opts.start),
      }
    );
  }

  /** Letter clip reveal (yPercent 100 → 0) */
  function letterReveal(container, trigger, options) {
    var opts = options || {};
    var letters = container.querySelectorAll(
      "[class*='gsap_split_letter']:not([class*='-mask'])"
    );
    if (!letters.length) return;
    clearAll(Array.from(letters));
    gsap.fromTo(
      letters,
      { yPercent: 100 },
      {
        yPercent: 0,
        duration: opts.duration || 0.7,
        ease: "power3.out",
        stagger: opts.stagger || 0.03,
        scrollTrigger: st(trigger || container, opts.start),
      }
    );
  }

  /* ─────────────────────────────────────────────────────────────────────────
   * SMOOTH SCROLL
   * NOTE: CSS scroll-behavior:smooth conflicts with GSAP ScrollTrigger scrub
   * (reported scroll position lags behind the visual position, causing the
   * hero parallax to be in the wrong state on scroll-back). Nav anchor clicks
   * are handled below with gsap.to() instead.
   * ───────────────────────────────────────────────────────────────────────── */
  // document.documentElement.style.scrollBehavior = "smooth"; // removed — breaks ScrollTrigger scrub

  // Smooth-scroll anchor links via plain JS so ScrollTrigger stays in sync
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener("click", function (e) {
      var id = this.getAttribute("href").slice(1);
      var target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  /* ─────────────────────────────────────────────────────────────────────────
   * CUSTOM CURSOR
   * ───────────────────────────────────────────────────────────────────────── */
  var cursorEl = document.createElement("div");
  cursorEl.id = "uf-cursor";
  cursorEl.style.cssText = [
    "position:fixed", "top:0", "left:0", "width:12px", "height:12px",
    "border-radius:50%", "background:var(--brand-color,#000)",
    "pointer-events:none", "z-index:99999",
    "transform:translate(-50%,-50%)",
    "transition:width .25s,height .25s,opacity .25s",
    "mix-blend-mode:difference",
  ].join(";");
  document.body.appendChild(cursorEl);

  var cursorRing = document.createElement("div");
  cursorRing.id = "uf-cursor-ring";
  cursorRing.style.cssText = [
    "position:fixed", "top:0", "left:0", "width:40px", "height:40px",
    "border-radius:50%", "border:1.5px solid var(--brand-color,#000)",
    "pointer-events:none", "z-index:99998",
    "transform:translate(-50%,-50%)",
    "transition:width .35s,height .35s,opacity .35s",
    "mix-blend-mode:difference", "opacity:.5",
  ].join(";");
  document.body.appendChild(cursorRing);

  var mx = 0, my = 0, rx = 0, ry = 0;

  document.addEventListener("mousemove", function (e) {
    mx = e.clientX; my = e.clientY;
    gsap.set(cursorEl, { x: mx, y: my });
  });

  // Ring lags behind
  gsap.ticker.add(function () {
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    gsap.set(cursorRing, { x: rx, y: ry });
  });

  // Grow on hoverable elements
  var hoverables = "a, button, [button], .work-card, .service-card, .blog-card, .pricing-card, .nav-link";
  document.querySelectorAll(hoverables).forEach(function (el) {
    el.addEventListener("mouseenter", function () {
      gsap.to(cursorEl,   { width: 48, height: 48, opacity: 0.2, duration: 0.3 });
      gsap.to(cursorRing, { width: 80, height: 80, opacity: 0,   duration: 0.3 });
    });
    el.addEventListener("mouseleave", function () {
      gsap.to(cursorEl,   { width: 12, height: 12, opacity: 1,   duration: 0.3 });
      gsap.to(cursorRing, { width: 40, height: 40, opacity: 0.5, duration: 0.3 });
    });
  });

  /* ─────────────────────────────────────────────────────────────────────────
   * 1. NAVBAR — slide down from top on page load
   * ───────────────────────────────────────────────────────────────────────── */
  var navbar = document.querySelector(".navbar");
  if (navbar) {
    gsap.fromTo(
      navbar,
      { yPercent: -100, opacity: 0 },
      {
        yPercent: 0, opacity: 1, duration: 0.9, ease: "power3.out", delay: 0.1,
        onComplete: function () {
          // Clear the inline transform so .navbar no longer acts as a containing
          // block for position:fixed children (the mobile nav menu).
          gsap.set(navbar, { clearProps: "transform,will-change" });
        }
      }
    );
  }

  /* ─────────────────────────────────────────────────────────────────────────
   * 2. HERO TITLE — clipped letter reveal on load
   * ───────────────────────────────────────────────────────────────────────── */
  var heroTitle = document.querySelector(".hero-title");
  if (heroTitle) {
    var heroLetters = heroTitle.querySelectorAll(
      "[class*='gsap_split_letter']:not([class*='-mask'])"
    );
    clearAll(Array.from(heroLetters));
    gsap.fromTo(
      heroLetters,
      { yPercent: 100 },
      { yPercent: 0, duration: 0.9, ease: "power3.out", stagger: 0.04, delay: 0.35 }
    );
  }

  /* ─────────────────────────────────────────────────────────────────────────
   * 3. HERO CHANGING WORDS — staggered letter cycle
   * ───────────────────────────────────────────────────────────────────────── */
  var changingWords = document.querySelectorAll(".hero-title-changeing-word");
  if (changingWords.length > 0) {
    changingWords.forEach(function (word) {
      word.querySelectorAll(".gsap_split_letter").forEach(clear);
      gsap.set(word, { opacity: 1 });
    });

    var LD = 0.55, LS = 0.045, CI = 3200;

    function enterWord(word) {
      gsap.fromTo(
        word.querySelectorAll(".gsap_split_letter"),
        { yPercent: 100 },
        { yPercent: 0, duration: LD, ease: "power3.out", stagger: LS }
      );
    }
    function exitWord(word) {
      gsap.to(word.querySelectorAll(".gsap_split_letter"), {
        yPercent: -200, duration: LD, ease: "power3.in", stagger: LS,
      });
    }

    changingWords.forEach(function (w) {
      gsap.set(w.querySelectorAll(".gsap_split_letter"), { yPercent: 100 });
    });
    enterWord(changingWords[0]);

    var active = 0;
    setInterval(function () {
      exitWord(changingWords[active]);
      active = (active + 1) % changingWords.length;
      enterWord(changingWords[active]);
    }, CI);
  }

  /* ─────────────────────────────────────────────────────────────────────────
   * 4. HERO BOTTOM BLOCK — slide up on load
   * ───────────────────────────────────────────────────────────────────────── */
  var heroBottom = document.querySelector(".hero-bottom-block");
  if (heroBottom) {
    clear(heroBottom);
    gsap.fromTo(
      heroBottom,
      { yPercent: 60, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.75 }
    );
  }

  /* ─────────────────────────────────────────────────────────────────────────
   * 5. HERO BG IMAGE — subtle parallax on scroll
   * ───────────────────────────────────────────────────────────────────────── */
  var heroBg = document.querySelector(".hero-bg-image-wrapper");
  if (heroBg) {
    gsap.to(heroBg, {
      yPercent: 20,
      ease: "none",
      scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });
  }

  /* ─────────────────────────────────────────────────────────────────────────
   * 6. HERO BOTTOM IMAGES — cycle through 3 images with progress bars
   * ───────────────────────────────────────────────────────────────────────── */
  var heroImgBlock = document.querySelector(".hero-bottom-images-block");
  var heroSmallImages = heroImgBlock ? heroImgBlock.querySelectorAll(".hero-image") : [];
  var heroBgBlock = document.querySelector(".hero-bg-image-wrapper");
  var heroBgImages = heroBgBlock ? heroBgBlock.querySelectorAll(".hero-image") : [];
  var heroBars = document.querySelectorAll(".hero-bottom-progress-bar-inner");

  if (heroSmallImages.length === 3 && heroBars.length === 3) {
    var IMG_DURATION = 3.2;
    var FADE = 0.5;
    var n = heroSmallImages.length;

    // Clear Webflow's frozen inline transforms/opacity before GSAP takes over
    Array.from(heroSmallImages).concat(Array.from(heroBgImages)).forEach(function (img) {
      img.style.opacity = "";
      img.style.willChange = "";
    });
    Array.from(heroBars).forEach(function (bar) {
      bar.style.transform = "";
      bar.style.transformStyle = "";
      bar.style.willChange = "";
    });

    // Set initial state: only slide 0 visible, all bars empty
    gsap.set(heroSmallImages, { opacity: 0 });
    gsap.set(heroSmallImages[0], { opacity: 1 });
    gsap.set(heroBgImages, { opacity: 0 });
    gsap.set(heroBgImages[0], { opacity: 1 });
    gsap.set(heroBars, { scaleX: 0, transformOrigin: "left center" });

    // Build a master timeline that sequences each slide one after another, then repeats
    var masterTl = gsap.timeline({ repeat: -1 });
    for (var i = 0; i < n; i++) {
      (function (cur) {
        var next = (cur + 1) % n;
        // Fill bar for current slide
        masterTl.to(heroBars[cur], { scaleX: 1, duration: IMG_DURATION, ease: "none" });
        // Crossfade images at the end of the fill
        masterTl.to(heroSmallImages[cur], { opacity: 0, duration: FADE, ease: "power2.inOut" }, "-=" + FADE);
        masterTl.to(heroSmallImages[next], { opacity: 1, duration: FADE, ease: "power2.inOut" }, "<");
        masterTl.to(heroBgImages[cur],    { opacity: 0, duration: FADE, ease: "power2.inOut" }, "<");
        masterTl.to(heroBgImages[next],   { opacity: 1, duration: FADE, ease: "power2.inOut" }, "<");
        // Reset bar after crossfade
        masterTl.set(heroBars[cur], { scaleX: 0 });
      }(i));
    }
  }

  /* ─────────────────────────────────────────────────────────────────────────
   * 7. NAV LINK HOVER — per-letter two-row slide
   * ───────────────────────────────────────────────────────────────────────── */
  document.querySelectorAll(".nav-link").forEach(function (link) {
    var rows = link.querySelectorAll(".nav-link-text");
    if (rows.length < 2) return;
    var l1 = rows[0].querySelectorAll(".gsap_split_letter");
    var l2 = rows[1].querySelectorAll(".gsap_split_letter");
    clearAll(Array.from(l1)); clearAll(Array.from(l2));
    gsap.set(l1, { yPercent: 0 });
    gsap.set(l2, { yPercent: 100 });
    var tl = gsap.timeline({ paused: true });
    tl.to(l1, { yPercent: -100, duration: 0.4, ease: "power2.inOut", stagger: 0.025 }, 0)
      .to(l2, { yPercent: 0,    duration: 0.4, ease: "power2.inOut", stagger: 0.025 }, 0);
    link.addEventListener("mouseenter", function () { tl.play(); });
    link.addEventListener("mouseleave", function () { tl.reverse(); });
  });

  /* ─────────────────────────────────────────────────────────────────────────
   * 8. SECTION TITLES — scroll-triggered letter reveal (all sections)
   * ───────────────────────────────────────────────────────────────────────── */
  document.querySelectorAll(".section-title-animation").forEach(function (el) {
    letterReveal(el, el);
  });

  /* ─────────────────────────────────────────────────────────────────────────
   * 8. CAPTION BADGES — fade + slide on scroll
   * ───────────────────────────────────────────────────────────────────────── */
  document.querySelectorAll(".caption").forEach(function (el) {
    fadeUp(el, { y: 20, duration: 0.55, start: "top 90%" });
  });

  /* ─────────────────────────────────────────────────────────────────────────
   * 9. HOME ABOUT — split-line title reveal + description + expertise cards
   * ───────────────────────────────────────────────────────────────────────── */

  // Title uses .gsap_split_line (not .gsap_split_letter) — reveal each line
  var aboutTitleBlock = document.querySelector(".home-about-content-title-block");
  if (aboutTitleBlock) {
    // The inner movable divs are [class*="gsap_split_line"]:not([class*="-mask"])
    var splitLines = aboutTitleBlock.querySelectorAll(
      "[class*='gsap_split_line']:not([class*='-mask'])"
    );
    if (splitLines.length) {
      splitLines.forEach(function (line) {
        line.style.transform = "";
        line.style.opacity   = "";
      });
      gsap.fromTo(
        splitLines,
        { opacity: 0, yPercent: 100 },
        {
          opacity: 1, yPercent: 0,
          duration: 0.85, ease: "power3.out", stagger: 0.12,
          scrollTrigger: st(aboutTitleBlock, "top 85%"),
        }
      );
    }
  }

  // Description paragraph — fade + slide up after title
  var aboutDesc = document.querySelector(".home-about-description");
  if (aboutDesc) {
    gsap.to(aboutDesc, {
      opacity: 1, y: 0,
      duration: 0.75, ease: "power3.out", delay: 0.2,
      scrollTrigger: st(aboutDesc, "top 88%"),
    });
  }

  // CTA buttons — fade up after description
  var aboutCta = document.querySelector(".home-about-cta-block");
  if (aboutCta) {
    gsap.fromTo(
      aboutCta,
      { opacity: 0, y: 24 },
      {
        opacity: 1, y: 0, duration: 0.65, ease: "power3.out", delay: 0.15,
        scrollTrigger: st(aboutCta, "top 90%"),
      }
    );
  }

  // Expertise / stat cards — staggered slide-up + counter slot animation
  var expertiseCards = document.querySelectorAll(".home-about-expertise-card");
  if (expertiseCards.length) {
    clearAll(Array.from(expertiseCards));
    gsap.fromTo(
      expertiseCards,
      { opacity: 0, y: 60 },
      {
        opacity: 1, y: 0, duration: 0.7, ease: "power3.out", stagger: 0.14,
        scrollTrigger: {
          trigger: expertiseCards[0].parentElement,
          start: "top 85%",
          toggleActions: "play none none none",
          onEnter: function () { animateCounters(); },
        },
      }
    );
  }

  // Counter slot-machine: animate each column to its final position
  function animateCounters() {
    document.querySelectorAll(".number-counter-block").forEach(function (block) {
      // .counter-number-reverse-block scrolls UP (negative yPercent = moves column up)
      block.querySelectorAll(".counter-number-reverse-block").forEach(function (col) {
        var digits = col.querySelectorAll(".counter-number-text");
        // last digit is the target — translate so it's visible
        var targetPercent = -((digits.length - 1) * 100);
        col.style.transform = "";
        gsap.fromTo(
          col,
          { yPercent: 0 },
          { yPercent: targetPercent, duration: 1.6, ease: "power4.out", delay: 0.3 }
        );
      });
      // .counter-number-block scrolls DOWN into view (starts above, slides down)
      block.querySelectorAll(".counter-number-block").forEach(function (col) {
        var digits = col.querySelectorAll(".counter-number-text");
        var targetPercent = -((digits.length - 1) * 100);
        col.style.transform = "";
        gsap.fromTo(
          col,
          { yPercent: 0 },
          { yPercent: targetPercent, duration: 1.6, ease: "power4.out", delay: 0.5 }
        );
      });
    });
  }

  /* ─────────────────────────────────────────────────────────────────────────
   * 10. WORK CARDS — staggered fade + slide
   * ───────────────────────────────────────────────────────────────────────── */
  var workCards = document.querySelectorAll(".home-work-card");
  if (workCards.length) {
    clearAll(Array.from(workCards));
    gsap.fromTo(
      workCards,
      { opacity: 0, y: 56 },
      {
        opacity: 1, y: 0, duration: 0.75, ease: "power2.out", stagger: 0.12,
        scrollTrigger: st(workCards[0].parentElement, "top 82%"),
      }
    );
  }

  // Work card image scale on hover
  document.querySelectorAll(".work-card").forEach(function (card) {
    var img = card.querySelector(".work-card-image");
    if (!img) return;
    card.addEventListener("mouseenter", function () {
      gsap.to(img, { scale: 1.07, duration: 0.55, ease: "power2.out" });
    });
    card.addEventListener("mouseleave", function () {
      gsap.to(img, { scale: 1, duration: 0.55, ease: "power2.out" });
    });
  });

  /* ─────────────────────────────────────────────────────────────────────────
   * 11. SERVICE CARDS — sticky jam scroll
   * Cards stack via CSS sticky + z-index; GSAP scrubs scale-back on covered cards
   * ───────────────────────────────────────────────────────────────────────── */
  var serviceItems = document.querySelectorAll(".service-collection-item");
  if (serviceItems.length) {
    Array.from(serviceItems).forEach(function (item, i) {
      var card = item.querySelector(".service-card");
      var img  = card ? card.querySelector(".service-card-image") : null;

      // Scale card down as the next card slides over it
      if (card && i < serviceItems.length - 1) {
        gsap.to(card, {
          scale: 0.95,
          ease: "none",
          scrollTrigger: {
            trigger: serviceItems[i + 1],
            start: "top bottom",
            end: "top top+=80",
            scrub: true,
          },
        });
      }

      // Image parallax while card is scrolling into the sticky position
      if (img) {
        gsap.to(img, {
          yPercent: -8, ease: "none",
          scrollTrigger: { trigger: item, start: "top bottom", end: "top top+=80", scrub: true },
        });
      }

      // Hover zoom on image
      if (card && img) {
        card.addEventListener("mouseenter", function () {
          gsap.to(img, { scale: 1.06, duration: 0.5, ease: "power2.out" });
        });
        card.addEventListener("mouseleave", function () {
          gsap.to(img, { scale: 1,    duration: 0.5, ease: "power2.out" });
        });
      }
    });
  }

  /* ─────────────────────────────────────────────────────────────────────────
   * 12. PROCESS CARDS — pinned horizontal scroll
   *
   * Pin the SECTION so GSAP's spacer is a direct sibling of it in the DOM —
   * the only placement that reliably pushes the next section down without
   * fighting flex/block ancestor containers.
   * ───────────────────────────────────────────────────────────────────────── */
  var processSection     = document.querySelector("section.process");
  var processStickyBlock = document.querySelector(".process-cards-sticky-block");
  var processTrack       = document.querySelector(".process-track");
  var processCards       = document.querySelectorAll(".process-card");

  if (processSection && processStickyBlock && processTrack && processCards.length) {
    Array.from(processCards).forEach(function (card) {
      card.style.transform      = "";
      card.style.transformStyle = "";
      card.style.willChange     = "";
    });

    // On mobile the cards are a stacked single-column grid — fade-up each card individually.
    if (window.matchMedia("(max-width: 767px)").matches) {
      processTrack.style.transform = "";
      processTrack.style.width     = "";
      processTrack.style.display   = "";

      Array.from(processCards).forEach(function (card) {
        card.style.transform  = "";
        card.style.willChange = "";
        gsap.fromTo(
          card,
          { opacity: 0, y: 40 },
          {
            opacity: 1, y: 0,
            duration: 0.65,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 88%",
              toggleActions: "play none none none",
            },
          }
        );
      });
    } else {
      // Use each card's real rendered width + explicit gap value for a reliable distance.
      var getDistance = function () {
        var cardWidth = processCards[0].offsetWidth;
        var gap       = parseInt(getComputedStyle(processTrack).columnGap) || 24;
        var total     = processCards.length * cardWidth + (processCards.length - 1) * gap;
        return Math.max(0, total - processStickyBlock.offsetWidth);
      };

      gsap.fromTo(
        processTrack,
        { x: 0 },
        {
          x: function () { return -getDistance(); },
          ease: "none",
          scrollTrigger: {
            trigger:             processSection,
            pin:                 processSection,
            scrub:               1,
            start:               "top top",
            end:                 function () { return "+=" + getDistance(); },
            invalidateOnRefresh: true,
          },
        }
      );
    }
  }

  /* ─────────────────────────────────────────────────────────────────────────
   * 13. REVIEW / TESTIMONIAL CARDS — auto-advance slider + entrance
   * ───────────────────────────────────────────────────────────────────────── */
  var reviewSlider = document.querySelector(".review-card-slider");
  if (reviewSlider) {
    var slides   = reviewSlider.querySelectorAll(".w-slide");
    var dotsWrap = reviewSlider.querySelector(".w-slider-nav");
    var activeSl = 0;

    function goTo(idx) {
      gsap.to(slides[activeSl], { opacity: 0, x: -28, duration: 0.4, ease: "power2.in" });
      activeSl = idx;
      gsap.fromTo(
        slides[activeSl],
        { opacity: 0, x: 28 },
        { opacity: 1, x: 0,  duration: 0.45, ease: "power2.out" }
      );
      if (dotsWrap) {
        dotsWrap.querySelectorAll(".w-slider-dot").forEach(function (d, i) {
          d.classList.toggle("w-active", i === activeSl);
        });
      }
    }

    gsap.set(slides, { opacity: 0 });
    gsap.set(slides[0], { opacity: 1 });
    setInterval(function () { goTo((activeSl + 1) % slides.length); }, 4000);
  }

  // Review section entrance
  var reviewWrap = document.querySelector(".review-content-wrapper");
  if (reviewWrap) {
    fadeUp(reviewWrap, { y: 40, duration: 0.75, start: "top 85%" });
  }

  /* ─────────────────────────────────────────────────────────────────────────
   * 14. PRICING CARDS — stagger scale-up
   * ───────────────────────────────────────────────────────────────────────── */
  var pricingCards = document.querySelectorAll(".pricing-card");
  if (pricingCards.length) {
    clearAll(Array.from(pricingCards));
    gsap.fromTo(
      pricingCards,
      { opacity: 0, y: 60, scale: 0.96 },
      {
        opacity: 1, y: 0, scale: 1, duration: 0.75, ease: "power3.out", stagger: 0.15,
        scrollTrigger: st(pricingCards[0].parentElement, "top 85%"),
      }
    );
  }

  /* ─────────────────────────────────────────────────────────────────────────
   * 15. BLOG CARDS — stagger fade + slide
   * ───────────────────────────────────────────────────────────────────────── */
  var blogCards = document.querySelectorAll(".blog-card");
  if (blogCards.length) {
    clearAll(Array.from(blogCards));
    gsap.fromTo(
      blogCards,
      { opacity: 0, y: 50 },
      {
        opacity: 1, y: 0, duration: 0.7, ease: "power3.out", stagger: 0.13,
        scrollTrigger: st(blogCards[0].closest(".blog-cards-block") || blogCards[0], "top 86%"),
      }
    );

    // Blog card image zoom on hover
    blogCards.forEach(function (card) {
      var img = card.querySelector(".blog-card-image");
      if (!img) return;
      card.addEventListener("mouseenter", function () {
        gsap.to(img, { scale: 1.07, duration: 0.5, ease: "power2.out" });
      });
      card.addEventListener("mouseleave", function () {
        gsap.to(img, { scale: 1, duration: 0.5, ease: "power2.out" });
      });
    });
  }

  /* ─────────────────────────────────────────────────────────────────────────
   * 16. CTA MARQUEE — infinite horizontal scroll
   *
   * Multiple .cta-marquee-wrapper rows each contain text + icon.
   * We tween xPercent so all rows scroll in sync.
   * ───────────────────────────────────────────────────────────────────────── */
  var ctaWrappers = document.querySelectorAll(".cta-marquee-wrapper");
  ctaWrappers.forEach(function (wrapper) {
    clear(wrapper);
    gsap.to(wrapper, { xPercent: -50, duration: 18, ease: "none", repeat: -1 });
  });

  /* ─────────────────────────────────────────────────────────────────────────
   * 17. GENERIC MARQUEE TRACKS (logo strips, other tickers)
   * ───────────────────────────────────────────────────────────────────────── */
  document.querySelectorAll(
    "[class*='marquee-track'],[class*='logo-track'],[class*='ticker-track'],[class*='scroll-track']"
  ).forEach(function (track) {
    clear(track);
    gsap.to(track, { xPercent: -50, duration: 22, ease: "none", repeat: -1 });
  });

  /* ─────────────────────────────────────────────────────────────────────────
   * 18. FOOTER NAV LINK HOVER — two-layer slide
   * ───────────────────────────────────────────────────────────────────────── */
  document.querySelectorAll(".footer-nav-link").forEach(function (link) {
    var texts = link.querySelectorAll(".footer-nav-link-text");
    if (texts.length < 2) return;
    clearAll(Array.from(texts));
    gsap.set(texts[0], { yPercent: 0 });
    gsap.set(texts[1], { yPercent: 100 });
    var tl = gsap.timeline({ paused: true });
    tl.to(texts[0], { yPercent: -100, duration: 0.35, ease: "power2.inOut" }, 0)
      .to(texts[1], { yPercent: 0,    duration: 0.35, ease: "power2.inOut" }, 0);
    link.addEventListener("mouseenter", function () { tl.play(); });
    link.addEventListener("mouseleave", function () { tl.reverse(); });
  });

  /* ─────────────────────────────────────────────────────────────────────────
   * 19. FOOTER BRAND LOGO — scroll-triggered letter reveal
   * ───────────────────────────────────────────────────────────────────────── */
  var footerLogo = document.querySelector(".footer-brand-logo-block");
  if (footerLogo) {
    var logoLetters = footerLogo.querySelectorAll(
      "[class*='gsap_split_letter']:not([class*='-mask'])"
    );
    if (logoLetters.length) {
      clearAll(Array.from(logoLetters));
      gsap.fromTo(
        logoLetters,
        { opacity: 0, yPercent: 60 },
        {
          opacity: 1, yPercent: 0, duration: 0.65, ease: "power3.out", stagger: 0.07,
          scrollTrigger: st(footerLogo, "top 92%"),
        }
      );
    }
  }

  /* ─────────────────────────────────────────────────────────────────────────
   * 20. FOOTER CONTENT BLOCKS — stagger fade
   * ───────────────────────────────────────────────────────────────────────── */
  var footerBlocks = document.querySelectorAll(".footer-content-block, .footer-nav-col, .footer-copyright-block");
  if (footerBlocks.length) {
    clearAll(Array.from(footerBlocks));
    gsap.fromTo(
      footerBlocks,
      { opacity: 0, y: 30 },
      {
        opacity: 1, y: 0, duration: 0.65, ease: "power2.out", stagger: 0.1,
        scrollTrigger: st(document.querySelector(".footer") || footerBlocks[0], "top 90%"),
      }
    );
  }

  /* ─────────────────────────────────────────────────────────────────────────
   * 21. BUTTON ICON — rotate 45° on hover
   * ───────────────────────────────────────────────────────────────────────── */
  document.querySelectorAll(".button-icon").forEach(function (icon) {
    var btn = icon.closest("a, button") || icon.parentElement;
    btn.addEventListener("mouseenter", function () {
      gsap.to(icon, { rotation: 45, duration: 0.3, ease: "power2.out" });
    });
    btn.addEventListener("mouseleave", function () {
      gsap.to(icon, { rotation: 0,  duration: 0.3, ease: "power2.out" });
    });
  });

  /* ─────────────────────────────────────────────────────────────────────────
   * 22. DECORATIVE SPINNING ELEMENTS — continuous rotation
   * ───────────────────────────────────────────────────────────────────────── */
  document.querySelectorAll("[style*='rotateZ(156']").forEach(function (el) {
    clear(el);
    gsap.to(el, { rotation: "+=360", duration: 8, ease: "none", repeat: -1 });
  });

  /* ─────────────────────────────────────────────────────────────────────────
   * 23. SCROLL PROGRESS BAR
   * ───────────────────────────────────────────────────────────────────────── */
  var progressBar = document.createElement("div");
  progressBar.style.cssText = [
    "position:fixed", "top:0", "left:0", "height:2px", "width:0%",
    "background:var(--brand-color,#000)", "z-index:99997",
    "transform-origin:left center", "pointer-events:none",
  ].join(";");
  document.body.appendChild(progressBar);

  gsap.to(progressBar, {
    width: "100%",
    ease: "none",
    scrollTrigger: {
      trigger: document.documentElement,
      start: "top top",
      end: "bottom bottom",
      scrub: 0,
      onUpdate: function (self) {
        progressBar.style.width = (self.progress * 100) + "%";
      },
    },
  });

  /* ─────────────────────────────────────────────────────────────────────────
   * 24. SECTION ENTRANCE — generic fade-up for any remaining wrapper blocks
   *     (catches home-work-top-block, home-service-content-wrapper, etc.)
   * ───────────────────────────────────────────────────────────────────────── */
  [
    ".home-work-top-block",
    ".home-service-content-wrapper > .service-top-block",
    ".process-top-block",
    ".home-pricing-top-block",
    ".home-blog-top-block",
  ].forEach(function (sel) {
    var el = document.querySelector(sel);
    if (el && !el.dataset.ufAnimated) {
      el.dataset.ufAnimated = "1";
      fadeUp(el, { y: 36, duration: 0.65, start: "top 88%" });
    }
  });

  // Refresh all ScrollTrigger positions after fonts/images finish loading so
  // the hero parallax trigger is calculated against the final layout, not
  // the partially-rendered layout present when the script first runs.
  window.addEventListener("load", function () {
    ScrollTrigger.refresh();
  });

})();
