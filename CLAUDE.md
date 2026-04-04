# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a **static website for "Revica"** (rebranded from the Webflow "Unfold Agency" template, `unfold-agency.webflow.io`). The active files are:

- [index.html](index.html) — The full pre-rendered HTML document (4,600+ lines). **This is the live file, not `unfold.html`.**
- [unfold.css](unfold.css) — Combined CSS including embedded fonts, Webflow reset, and all component styles
- [animations.js](animations.js) — Custom GSAP animations and the mobile nav toggle logic
- [unfold-js-note.js](unfold-js-note.js) — Documentation only (not executable); lists CDN scripts needed

## Development

There is no build process. Preview locally using VSCode Live Server on port **5501** (configured in [.vscode/settings.json](.vscode/settings.json)).

To restore full interactivity (animations, nav, filters), the following CDN scripts must be loaded at runtime — they are documented in `unfold-js-note.js` but stripped from the export:
- jQuery
- Webflow core JS
- GSAP + ScrollTrigger
- Finsweet CMS Filter (if CMS filtering is needed)

## Architecture

### HTML (`index.html`)
- Webflow site ID: `69919c1d4864a258bc8e901e` — embedded in CDN asset URLs
- Interactions use `data-w-id`, `data-animation`, `data-duration`, `data-easing` attributes processed by Webflow's runtime JS
- Text animations target `.gsap_split_word` and `.gsap_split_letter` classes via GSAP
- **Every nav link duplicates its text into individual letter `<div>`s** (for GSAP hover animation) — each `.nav-link` contains two `.nav-link-text` children, the second being a hover-state duplicate. On mobile, hide the second with `.nav-link-text + .nav-link-text { display: none }`.
- Navigation uses Webflow's `w-nav` component system
- The root layout container is `.page-wrapper`

### CSS (`unfold.css`)
- Includes `@font-face` declarations for Instrument Sans (weights 300–700) and the Webflow icon font
- Follows Webflow's class naming: utility classes prefixed with `w-`, interaction state classes `w-mod-js` / `w-mod-ix`
- No preprocessor — plain CSS only
- **Media query layout:** Webflow injects its own `@media (max-width: 991px)` block around line 1667 and `@media (max-width: 767px)` around line 1766. Custom overrides live in a second `@media (max-width: 991px)` block around line 1909 which comes later in the file and wins on equal specificity.

### CSS specificity traps to know before editing
- **`.nav-menu-block` and `.w-nav-menu` are the same DOM element** (`<nav class="nav-menu-block w-nav-menu">`). Never write `.w-nav-menu.w--open .nav-menu-block` expecting a child — it matches nothing.
- **Webflow's 991px block (line ~1742) injects `padding: 80px 30px 40px` and `position: fixed; inset: 0% 0% auto`** on `.nav-menu-block`. Any mobile nav override must explicitly cancel these with `padding: 0 !important` and explicit `top/left/right/bottom` values.
- **`.w-nav` (the navbar) has `z-index: 1000`** from `webflow-shared.css`, creating a stacking context. Child z-indexes (nav links, hamburger, menu overlay) are all relative to this context, not the global page.
- **`webflow-shared.css`** (loaded separately via `<link>`) sets base Webflow resets including `.w-nav-button { display: none }` and `.w-nav[data-collapse="medium"] .w-nav-menu { display: none }` at 991px. Overrides in `unfold.css` must come after or use `!important`.
- **`@keyframes` inside `@media` blocks are unreliable** — if a keyframe name can't be resolved at the moment an element transitions from `display:none` to visible, `animation-fill-mode: both/backwards` will lock the element at `opacity: 0`. Always define `@keyframes` at the top level, outside any `@media` query. Also always set `opacity: 1 !important` directly on the animated element as a fallback.

### Mobile navbar (current implementation)
The Webflow JS is absent, so a custom toggle lives at the bottom of `index.html` (around line 4382). It toggles `.w--open` on both the menu element and the hamburger button.

- **Hamburger button:** `.nav-menu-button.w-nav-button` — a 48×48 pill. Contains a CSS-only `.hamburger-icon` (two `<span>` bars that rotate into an X via CSS transition).
- **Menu open state:** `.w-nav-menu.w--open` becomes `position: fixed; top: 82px; left: 0; right: 0; bottom: 0` with `background: #0d0d0d`. Starting at `top: 82px` keeps the cream navbar bar and logo visible above the overlay.
- **Utility pages section** (`.nav-utility-page-link-block`) is hidden on mobile with `display: none !important` — it's irrelevant for the mobile menu.

### JavaScript (`animations.js`)
- ~819 lines of vanilla JS + GSAP
- Runs on `DOMContentLoaded`
- Key sections: navbar slide-in, hero parallax, counter animations, work card hover, slider, nav link hover (per-letter GSAP slide)

### Limitations of the export
Since this is a static export from Webflow, CMS-driven content, form submissions, and dynamic interactions will not function without the original Webflow CDN scripts or re-hosting on Webflow.
