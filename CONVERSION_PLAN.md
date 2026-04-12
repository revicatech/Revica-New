# Revica → Next.js (App Router) + GSAP Conversion Plan

## Target assumptions
- **Framework:** Next.js App Router
- **Animations:** GSAP + ScrollTrigger, via `@gsap/react` (`useGSAP`)
- **Markup:** Keep Webflow class names (`w-nav`, `page-wrapper`, `gsap_split_letter`, etc.), componentize the structure
- **Scope:** Preserve all 24 animation blocks from [animations.js](animations.js)

---

## 1. Component breakdown

Mapping the sections in [index.html](index.html) to a Next.js tree. Everything with interactivity is a **client component** (`"use client"`); purely structural wrappers can stay as server components.

### Layout shell (server)
- `app/layout.tsx` — `<html>`, `<body>`, `<div class="page-wrapper">`, global CSS imports
- `app/page.tsx` — composes the home sections in order
- **Font loading:** Move Instrument Sans (weights 300–700) from `@font-face` in [unfold.css](unfold.css) to `next/font/local` to avoid FOUT and the ScrollTrigger-refresh race

### Client components (each owns its own GSAP timeline)
| # | Component | Source section | Lines in index.html |
|---|---|---|---|
| 1 | `<Navbar>` | `.navbar.w-nav` + mobile toggle | ~70–600 |
| 2 | `<Hero>` | `section#home.hero` (title, changing words, bottom block, bg parallax, slideshow) | 614–807 |
| 3 | `<HomeAbout>` | `section#about.home-about` (split-line title, description, CTA, expertise cards + counters) | 809–1166 |
| 4 | `<HomeWork>` | `section#work.home-work` (work cards grid) | 1167–1431 |
| 5 | `<HomeServices>` | `section#services.home-service` (sticky jam scroll) | 1432–2775 |
| 6 | `<Process>` | `section.process` (pinned horizontal scroll) | 2776–3013 |
| 7 | `<Reviews>` | `section.review` (slider) | 3014–3400 |
| 8 | `<HomePricing>` | `section.home-pricing` (stagger scale-up) | 3401–3870 |
| 9 | `<HomeBlog>` | `section#blog.home-blog` (cards + hover zoom) | 3871–4172 |
| 10 | `<CtaMarquee>` | `section.cta` (marquee rows) | 4173–4206 |
| 11 | `<Footer>` | `section#contact.footer` (logo reveal, nav hover, blocks) | 4207–end |

### Shared / global client widgets (mounted once in a `<GlobalEffects>` island in `layout.tsx`)
- Custom cursor (`#uf-cursor` + `#uf-cursor-ring`) — currently appended to `document.body` in JS
- Scroll progress bar
- Smooth-scroll anchor click handler
- `ScrollTrigger.refresh()` on window `load`

These 4 are **cross-cutting** — don't stuff them into any section component, or they'll re-mount on fast-refresh and leak listeners.

### Small primitives (no GSAP logic, just markup)
- `<SplitLetters text="...">` — reproduces the `.gsap_split_word` / `.gsap_split_letter` structure Webflow generates (mask + duplicate row for hover). Needed by Hero, nav links, section titles, footer logo. **This is the single most reused primitive — build it first.**
- `<ButtonWithIcon>` — wraps `.button-icon` so the hover-rotate is attached once
- `<NavLink>` — two `.nav-link-text` rows for the per-letter hover (and the mobile CSS override)

---

## 2. Animation porting strategy

### Core pattern: one `useGSAP` per component, scoped to its root
Every section component gets:
```
const root = useRef(null);
useGSAP(() => { /* timelines for this section */ }, { scope: root });
return <section ref={root}> … </section>;
```
Benefits:
- `useGSAP` automatically reverts tweens and kills ScrollTriggers on unmount → fixes fast-refresh leaks
- `scope` means `gsap.to(".work-card", ...)` only touches children of this component, so two sections can't clobber each other

### Block-by-block porting table
24 animation blocks from [animations.js](animations.js). "Easy" = lift-and-shift into a `useGSAP` with almost no changes; "Care" = needs structural work.

| # | Block | Target component | Effort | Notes |
|---|---|---|---|---|
| — | Whitespace strip for `.gsap_split_word` (lines 30–36) | `<SplitLetters>` | **Care** | Do this at **render time in JSX**, not post-mount. Generate `<div class="gsap_split_letter">` with no whitespace between siblings. Eliminates the problem entirely instead of patching it. |
| — | `clear()` / `clearAll()` helpers (42–52) | — | **Drop** | These strip Webflow's frozen inline `transform`/`opacity`. In React, you control the markup — don't emit those inline styles in the first place. |
| Smooth scroll | anchor click handler (108–117) | `<GlobalEffects>` | Easy | Use `next/navigation` `usePathname` + same listener. |
| Custom cursor | 119–171 | `<GlobalEffects>` | Easy | Render the two divs as JSX instead of `document.createElement`. Use a portal to `document.body` if you want them outside `<main>`. |
| 1. Navbar slide-in | 176–183 | `<Navbar>` | Easy | One-shot on mount. |
| 2. Hero title | 188–199 | `<Hero>` | Easy | Uses `<SplitLetters>`. |
| 3. Hero changing words | 204–237 | `<Hero>` | **Care** | Uses `setInterval` — must `clearInterval` in `useGSAP` cleanup or intervals accumulate across fast-refresh. |
| 4. Hero bottom block | 242–250 | `<Hero>` | Easy |
| 5. Hero bg parallax | 255–267 | `<Hero>` | Easy | ScrollTrigger scrub. |
| 6. Hero slideshow + bars | 272–317 | `<Hero>` | **Care** | Master timeline with `repeat: -1`. Clean up via `useGSAP` scope. Requires exactly 3 images + 3 bars — guard. |
| 7. Nav link hover | 322–335 | `<NavLink>` | Easy | One timeline per link, already paused-and-reversed. |
| 8a. Section titles | 340–342 | Each section via `<SplitLetters variant="scroll">` | Easy | Every `.section-title-animation` — consider making this a prop on `<SplitLetters>`. |
| 8b. Caption badges | 347–349 | Each section | Easy | Generic fadeUp. |
| 9. Home about (title + desc + CTA + cards + counters) | 356–448 | `<HomeAbout>` | **Care** | Counter slot-machine relies on digit-column height in px — assert the counter column HTML structure is preserved exactly. |
| 10. Work cards | 453–476 | `<HomeWork>` | Easy |
| 11. Service sticky jam | 482–520 | `<HomeServices>` | **Care** | Depends on CSS `position: sticky` ancestors. When you componentize, verify no new wrapper breaks the sticky chain — adding a `<div>` with `overflow: hidden` anywhere up the tree silently kills sticky. |
| 12. Process pinned horizontal scroll | 529–591 | `<Process>` | **HIGH CARE** | See §3 issues. |
| 13. Review slider | 596–620 | `<Reviews>` | **Care** | Uses Webflow's `.w-slide` / `.w-slider-dot` / `.w-active` markup. If you drop Webflow's slider JS (you already have), the dots don't navigate — only `setInterval` advances. Decide: keep auto-only, or add click handlers now. |
| 14. Pricing cards | 631–642 | `<HomePricing>` | Easy |
| 15. Blog cards + hover | 647–670 | `<HomeBlog>` | Easy |
| 16. CTA marquee | 678–682 | `<CtaMarquee>` | Easy | Requires duplicated content inside wrapper for the `-50%` wrap — confirm the source HTML already duplicates it. |
| 17. Generic marquee tracks | 687–692 | Wherever used (logo strips) | Easy | Selector is attribute-wildcard; either keep the wildcard query or convert to a `<Marquee>` primitive. |
| 18. Footer nav hover | 697–708 | `<Footer>` / `<FooterNavLink>` | Easy |
| 19. Footer logo letters | 713–729 | `<Footer>` | Easy |
| 20. Footer blocks stagger | 734–745 | `<Footer>` | Easy |
| 21. Button icon rotate | 750–758 | `<ButtonWithIcon>` | Easy | Currently does a global `querySelectorAll`; instead bind per component via the primitive. |
| 22. Decorative spinning elements | 763–766 | Wherever present | **Care** | Selector is `[style*='rotateZ(156']` — matches Webflow's frozen inline style. Once you stop emitting those inline styles, this selector matches nothing. Tag these elements with a class like `.uf-spin` when you build the JSX. |
| 23. Scroll progress bar | 771–791 | `<GlobalEffects>` | Easy |
| 24. Generic section entrance | 797–809 | Distributed into each section | Easy | The `data-ufAnimated` dedupe flag is no longer needed once components own their own timelines. |

### GSAP plugin registration
Register **once** in a top-level client module (e.g. `lib/gsap.ts`):
```
gsap.registerPlugin(useGSAP, ScrollTrigger);
```
Every component imports from this module, not from `gsap` directly. This avoids the "plugin not registered yet" race on fast-refresh.

### SSR pitfalls for GSAP
- GSAP reads `window` at import time for some features → mark every component that uses it `"use client"`
- `ScrollTrigger` positions must be recalculated after layout settles — keep the `window.addEventListener("load", ScrollTrigger.refresh)` and also call `ScrollTrigger.refresh()` in a `useEffect` after `document.fonts.ready` resolves

---

## 3. Potential issues (ranked by risk)

### HIGH: Process section pinned horizontal scroll (block #12)
- `pin: processSection` creates a **spacer div** in the DOM; React's reconciler doesn't know about it. On route change or fast-refresh, if the ScrollTrigger isn't killed cleanly, you'll get orphaned spacers. `useGSAP` scope handles this — **verify it does** with a hard refresh + soft navigation test.
- `getDistance()` reads `offsetWidth` — in Next.js this returns 0 during SSR / first paint. Guard with `invalidateOnRefresh: true` (already present) and ensure `ScrollTrigger.refresh()` runs after fonts load.
- The mobile breakpoint check (`matchMedia("(max-width: 767px)")`) is evaluated once — if the user resizes across the breakpoint, the wrong animation is active. Consider `gsap.matchMedia()` instead when porting.

### HIGH: CSS specificity/ordering already called out in CLAUDE.md
- The second `@media (max-width: 991px)` at line ~1909 of [unfold.css](unfold.css) only wins because it comes **later** in the file. If you split CSS into CSS Modules or Tailwind, you **lose this ordering guarantee**. Recommendation: keep [unfold.css](unfold.css) as a single global stylesheet imported from `layout.tsx` — don't fragment it.
- `webflow-shared.css` is currently loaded via separate `<link>` — check whether it's bundled with the export. If it isn't, the navbar resets break. Either vendor it into the project or re-`<link>` it from layout.

### HIGH: Webflow runtime attributes
- `data-w-id`, `data-animation`, `data-duration`, `data-easing` are **noise** — no Webflow JS consumes them anymore. Strip during conversion to reduce HTML weight, but only after you've verified `animations.js` doesn't read any of them (it doesn't — verified in lines 1–818).
- Frozen inline styles like `style="translate: none; rotate: none; scale: none; opacity: 1; transform: translate3d(...)"` (seen in Hero changing-words markup) exist because `clear()` strips them at runtime. Once you move to JSX, **just don't emit them**. Block #22's selector `[style*='rotateZ(156']` will break — retag with a class.

### MEDIUM: Custom cursor + portals
- `document.body.appendChild` in a React app leaks on fast-refresh. Use a `createPortal` into `document.body` from inside a `"use client"` component that mounts once in `layout.tsx`.
- `mix-blend-mode: difference` requires no ancestor to create a stacking context above it — safe now because it's appended to `body`. Keep it that way via the portal.

### MEDIUM: Mobile navbar (already a custom JS block in index.html ~line 4382)
- CLAUDE.md already catalogs the z-index and padding traps. Port the toggle into `<Navbar>` as a `useState` open/closed flag; apply `.w--open` via `className` conditional. **Do not keep the inline `<script>` block** — Next.js will run it once and it'll fight React's rendering.
- Keep the keyframes at the top level of [unfold.css](unfold.css) (CLAUDE.md already warns: keyframes inside `@media` are unreliable).

### MEDIUM: Review slider has no click navigation
- The `.w-slider-dot` classes come from Webflow's slider JS which is absent. Current animations.js only does auto-advance. Options: (a) accept that dots are decorative, (b) wire click handlers in `<Reviews>` while you're there. Decide before porting block #13.

### LOW: Hero slideshow assumes exactly 3 images
- `heroSmallImages.length === 3 && heroBars.length === 3` — strict equality. Future-proof with a loop over `n` images (the rest of the block already uses `n` — the guard is the only rigid part).

### LOW: Font loading + ScrollTrigger calibration
- Already handled: `window.addEventListener("load", ScrollTrigger.refresh)`. Also call after `document.fonts.ready` for good measure — Instrument Sans is custom and will shift layout on paint.

### LOW: `setInterval` leakage
- Blocks #3 (changing words) and #13 (review slider) use raw `setInterval`. Must `clearInterval` in `useGSAP` cleanup or intervals accumulate on fast-refresh and eventually multiply animations.

---

## 4. Order of execution

This order is optimized so each step leaves a working, deployable site — you can stop and ship after any step.

### Phase 0 — Scaffold (no animations yet)
1. `create-next-app` with App Router, TypeScript, no Tailwind (keep global CSS)
2. Copy [unfold.css](unfold.css) to `app/globals.css`, import in `layout.tsx`
3. Copy `webflow-shared.css` if present; `<link>` it or inline it
4. Set up fonts via `next/font/local` for Instrument Sans, remove matching `@font-face` from globals.css
5. Install `gsap` + `@gsap/react`, create `lib/gsap.ts` with plugin registration
6. Copy [index.html](index.html) contents into `app/page.tsx` as one giant JSX blob — just enough conversion to compile (`class` → `className`, self-closing tags, `style` object syntax). **Goal: static page renders identically to current site, zero animations.**

### Phase 1 — Primitives
7. Build `<SplitLetters>` with the whitespace-free JSX generation (replaces lines 30–36 of animations.js)
8. Build `<NavLink>`, `<FooterNavLink>`, `<ButtonWithIcon>`
9. Replace inline letter divs in the JSX blob with `<SplitLetters>` usages — verify visual parity

### Phase 2 — Section extraction (still no animations)
10. Carve the page.tsx blob into the 11 section components listed in §1. Each is a client component with a `ref`. Page.tsx becomes a thin composition. **Checkpoint: site still looks identical, still no JS.**

### Phase 3 — Global effects island
11. Build `<GlobalEffects>` with the 4 cross-cutting pieces: cursor, progress bar, smooth-scroll, load-refresh
12. Mount it in `layout.tsx` — first moving piece

### Phase 4 — Easy sections first (builds confidence, exposes tooling issues)
13. `<Navbar>` (block #1 + mobile toggle + `<NavLink>` hovers #7)
14. `<Footer>` (blocks #18, #19, #20)
15. `<HomeWork>` (#10), `<HomePricing>` (#14), `<HomeBlog>` (#15)
16. `<CtaMarquee>` (#16), marquee tracks (#17)

### Phase 5 — Hero (lots of interacting timelines)
17. `<Hero>` — blocks #2, #3, #4, #5, #6 in that order, testing each in isolation before combining
18. Pay attention to the slideshow + bg crossfade sync (block #6) — it's the most fragile and non-obvious timeline

### Phase 6 — The tricky ones
19. `<HomeAbout>` — title/desc/CTA/cards/counters (#9). Verify counter slot-machine column math against rendered HTML.
20. `<HomeServices>` — sticky jam (#11). Test sticky chain hasn't been broken by componentization **before** attaching GSAP.
21. `<Reviews>` — slider (#13). Decide about click dots here.
22. `<Process>` — **last, alone, and carefully**. Horizontal pinned scroll (#12). Test on multiple viewport sizes, test soft navigation away and back, test fast-refresh. Use `gsap.matchMedia()` to make mobile/desktop switches clean.

### Phase 7 — Polish & verify
23. Section titles + captions + generic section entrances (#8a/#8b/#24) — mostly already done as you built each section; this step is just verifying no `.section-title-animation` got skipped
24. Decorative spinning elements (#22) — retag with `.uf-spin` class in the appropriate JSX files
25. Final pass: `ScrollTrigger.refresh()` after `document.fonts.ready`, verify no console warnings
26. Test matrix: hard refresh, soft navigate in/out, fast-refresh during dev, resize across 767px and 991px breakpoints, Lighthouse pass

---

## Summary of the five things most likely to bite you
1. **Process section horizontal pin** — spacer div + React reconciler + offsetWidth=0 on SSR
2. **CSS ordering in unfold.css line ~1909** — don't fragment the stylesheet
3. **The `[style*='rotateZ(156']` selector (block #22)** — silently dies when you stop emitting Webflow inline styles
4. **`setInterval` in blocks #3 and #13** — must cleanup in `useGSAP` or leak on fast-refresh
5. **Service sticky jam** — any new wrapper `<div>` with the wrong `overflow` breaks sticky without error
