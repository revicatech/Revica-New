# Revica Next — Project Structure

## Root

```
revica-next/
├── app/                        # Next.js App Router pages
├── components/                 # React components
├── lib/                        # Shared utilities (GSAP, animations)
├── public/                     # Static assets
├── CLAUDE.md → AGENTS.md       # AI instructions
└── structure.md                # This file
```

---

## Pages (`app/`)

| Route       | File                    | Sections (top → bottom)                                                        |
|-------------|-------------------------|--------------------------------------------------------------------------------|
| `/`         | `app/page.tsx`          | Hero · HomeAbout · HomeWork · HomeServices · Process · Reviews · HomePricing · HomeBlog · CtaMarquee |
| `/about`    | `app/about/page.tsx`    | AboutHero · AboutStory · AboutValues · AboutTeam · Process · Reviews · CtaMarquee |
| `/services` | `app/services/page.tsx` | ServicesHero · ServicesDetail · ServicesApproach · Reviews · CtaMarquee       |

All pages share: `Navbar` (top) + `Footer` (bottom), wrapped in `.page-wrapper > .main-wrapper`.

---

## Components (`components/`)

### Primitives (`components/primitives.tsx`)

| Export           | Purpose                                                                                   |
|------------------|-------------------------------------------------------------------------------------------|
| `SplitLetters`   | Splits text into `.gsap_split_word > .gsap_split_letter` divs for per-letter GSAP animation |
| `NavLink`        | Nav anchor with two `.nav-link-text` rows for GSAP hover slide                           |
| `FooterNavLink`  | Footer anchor with two `.footer-nav-link-text` rows for GSAP hover slide                 |
| `ButtonWithIcon` | Button icon wrapper with two `.button-icon` imgs for GSAP 45° rotate on hover           |

### Sections (`components/sections/`)

**Shared / reused across pages**

| File              | Description                                                      |
|-------------------|------------------------------------------------------------------|
| `Navbar.tsx`      | Sticky top nav; custom mobile toggle (no Webflow JS); GSAP letter-hover on links |
| `Footer.tsx`      | Site footer with nav links, socials, copyright                   |
| `Process.tsx`     | Pinned horizontal scroll on desktop, stacked fade-up on mobile; 3 process cards |
| `Reviews.tsx`     | Testimonials / social proof section                              |
| `CtaMarquee.tsx`  | Infinite horizontal marquee "Let's Start Project" with spinning icon |

**Home page only**

| File                | Description                                                   |
|---------------------|---------------------------------------------------------------|
| `Hero.tsx`          | Full-screen hero with parallax bg, letter-reveal heading, scroll CTA |
| `HomeAbout.tsx`     | About teaser: two-column stat cards + paragraph               |
| `HomeWork.tsx`      | Work portfolio grid / showcase                                |
| `HomeServices.tsx`  | 4 sticky-scroll service cards with image parallax + hover zoom; links to `/services` |
| `HomePricing.tsx`   | Pricing tiers section                                         |
| `HomeBlog.tsx`      | Blog post preview cards                                       |

**About page only**

| File              | Description                                                       |
|-------------------|-------------------------------------------------------------------|
| `AboutHero.tsx`   | Dark full-screen hero (`hero-bg-img-2.webp`); heading "We Are *Revica*" |
| `AboutStory.tsx`  | Two-column story + slot-machine stat counters                     |
| `AboutValues.tsx` | Dark bg; 4-column values grid (Craft · Clarity · Ownership · Velocity) |
| `AboutTeam.tsx`   | Team member cards                                                 |

**Services page only**

| File                  | Description                                                         |
|-----------------------|---------------------------------------------------------------------|
| `ServicesHero.tsx`    | Dark full-screen hero (`hero-bg-img-3.webp`); heading "Crafting Digital *Experiences*" |
| `ServicesDetail.tsx`  | Cream bg; 4 editorial service rows — number + giant italic name + description + capability tags; hairline draws on scroll |
| `ServicesApproach.tsx`| Dark bg; 3-column engagement model (Diagnose · Design · Deliver); dividers draw on scroll |

**Other**

| File                | Description                                     |
|---------------------|-------------------------------------------------|
| `GlobalEffects.tsx` | Global GSAP effects / cursor or page-level setup |
| `WorkCard.tsx`      | Individual work/project card component           |

---

## Lib (`lib/`)

| File                    | Exports / Purpose                                                                 |
|-------------------------|-----------------------------------------------------------------------------------|
| `lib/gsap.ts`           | Re-exports `gsap`, `ScrollTrigger`, `useGSAP` — import GSAP from here, never directly |
| `lib/sectionAnimations.ts` | Shared animation helpers called from `useGSAP` in section components:         |
|                         | `animateCaptions` — caption badge fade + slide on scroll                         |
|                         | `animateSectionTitles` — `.section-title-animation` per-letter clip reveal        |
|                         | `animateTopBlock(root, selector)` — generic top-block fade-up                    |
|                         | `animateButtonIcons` — 45° rotate on `.button-icon` hover                        |
|                         | `animateSpinners` — continuous 360° spin on `.uf-spin` elements                  |

---

## Public Assets (`public/assets/`)

```
images/
  caption-icon.svg          # Spinning badge icon used in every section caption
  arrow-white.svg           # Button arrow (white, for dark buttons)
  arrow-black.svg           # Button arrow (black, for light buttons)
  arrow-left-*.svg          # Left-pointing arrows
  hero-bg-image.webp        # Home hero background
  hero-bg-img-2.webp        # About hero background
  hero-bg-img-3.webp        # Services hero background
  service-img-01..04.webp   # Service card images (Brand, UI/UX, Web Dev, Content)
  work-img-01..05.webp      # Work section project images
  work-trigger-01..05.webp  # Work hover-trigger images
  blog-img-01..03.webp      # Blog preview images
  review-portrait-01..03.png
  REVICA_logo.png           # Navbar logo
  nav-logo.svg
  pricing-checkmark-icon.svg
  service-card-checkmark.svg
  rating-star-icon.svg
  comma-icon.svg
  cta-bg-image.webp
  awards-bg-image.webp
  og-preview.png            # OpenGraph share image

fonts/
  InstrumentSans-latin.woff2
  InstrumentSans-latin-ext.woff2
  InstrumentSerif-Italic.ttf  # Used for .italic-text class

js/
  gsap.min.js               # Bundled locally (not CDN)
  ScrollTrigger.min.js

video/
  review-video-3.mp4 / .webm
  testimonial-2.mp4 / .webm
```

---

## Key Design Tokens

| Token / Class       | Value                        | Usage                                        |
|---------------------|------------------------------|----------------------------------------------|
| `--brand-color`     | `#c8ff00` (lime green)       | Accent on numbers, active states             |
| `#0d0d0d`           | Near-black                   | Dark section backgrounds, body text          |
| `#fffef5`           | Warm off-white/cream         | Light section backgrounds, text on dark      |
| `.italic-text`      | Instrument Serif Italic      | Decorative italic spans inside headings      |
| `.caption`          | Badge row (icon + label)     | Section label above every section title      |
| `.uf-spin`          | Continuous 360° GSAP spin    | Applied to caption icons                     |
| `.page-vertical-padding` | Section top/bottom padding | Applied inside every section's `.container` |
| `.section-title-animation` | Marks headings for letter-reveal | Queried by `animateSectionTitles`    |
| `.gsap_split_letter` | Individual letter div        | Targeted by all letter animation tweens      |

---

## Adding a New Page (checklist)

1. Create `app/<route>/page.tsx` — export `metadata` + default page component
2. Add section components to `components/sections/` — follow the `// @ts-nocheck / "use client"` pattern
3. Use `useGSAP({ scope: rootRef })` for all animations; call helpers from `lib/sectionAnimations`
4. Update `Navbar.tsx` nav links if the page should appear in the nav
5. Wrap page in `<div className="page-wrapper"><Navbar /><div className="main-wrapper">…</div><Footer /></div>`
