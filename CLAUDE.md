# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a **Webflow-exported static website** for "Unfold Agency" (`unfold-agency.webflow.io`). The site was exported as a static snapshot and consists of three files:

- [unfold.html](unfold.html) — The full pre-rendered HTML document (4,600+ lines)
- [unfold.css](unfold.css) — Combined CSS including embedded fonts, Webflow reset, and all component styles
- [unfold-js-note.js](unfold-js-note.js) — Documentation only (not executable); lists CDN scripts needed to restore interactivity

## Development

There is no build process. Preview locally using VSCode Live Server on port **5501** (configured in [.vscode/settings.json](.vscode/settings.json)).

To restore full interactivity (animations, nav, filters), the following CDN scripts must be loaded at runtime — they are documented in `unfold-js-note.js` but stripped from the export:
- jQuery
- Webflow core JS
- GSAP + ScrollTrigger
- Finsweet CMS Filter (if CMS filtering is needed)

## Architecture

### HTML (`unfold.html`)
- Webflow site ID: `69919c1d4864a258bc8e901e` — embedded in CDN asset URLs
- Interactions use `data-w-id`, `data-animation`, `data-duration`, `data-easing` attributes processed by Webflow's runtime JS
- Text animations target `.gsap_split_word` and `.gsap_split_letter` classes via GSAP
- Navigation uses Webflow's `w-nav` component system
- The root layout container is `.page-wrapper`

### CSS (`unfold.css`)
- Includes `@font-face` declarations for Instrument Sans (weights 300–700) and the Webflow icon font
- Follows Webflow's class naming: utility classes prefixed with `w-`, interaction state classes `w-mod-js` / `w-mod-ix`
- No preprocessor — plain CSS only

### Limitations of the export
Since this is a static export from Webflow, CMS-driven content, form submissions, and dynamic interactions will not function without the original Webflow CDN scripts or re-hosting on Webflow.
