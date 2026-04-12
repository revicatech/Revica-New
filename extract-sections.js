#!/usr/bin/env node
/**
 * extract-sections.js — Phase 2
 *
 * Splits revica-next/app/page.tsx into 11 "use client" section components
 * under revica-next/components/sections/, then rewrites page.tsx as a thin
 * composition shell.
 *
 * Section start lines (1-based) derived from grep on page.tsx:
 *   Navbar   : 10   (div.navbar.w-nav)
 *   Hero     : 44   (section#home.hero)
 *   HomeAbout: 136  (section#about.home-about)
 *   HomeWork : 332  (section#work.home-work)
 *   HomeServices: 470 (section#services.home-service)
 *   Process  : 713  (section.process)
 *   Reviews  : 814  (section.review)
 *   HomePricing: 1136 (section.home-pricing)
 *   HomeBlog : 1318 (section#blog.home-blog)
 *   CtaMarquee: 1440 (section.cta)
 *   Footer   : 1474 (section#contact.footer)
 *   (end)    : 1530 (closing </div> of page-wrapper)
 */

const fs   = require("fs");
const path = require("path");

const PAGE = path.join(__dirname, "revica-next", "app", "page.tsx");
const SECTIONS_DIR = path.join(__dirname, "revica-next", "components", "sections");

const raw   = fs.readFileSync(PAGE, "utf8");
const lines = raw.split(/\r?\n/);
const total = lines.length;

// ── Section boundaries (1-based start lines, 0-based in array = line - 1) ──
// Each entry: [componentName, startLine1based, refType]
// startLine = first line of the section's root element
// refType = React ref element type for the root element
const SECTIONS = [
  ["Navbar",       10,   1529, "HTMLDivElement"],     // div.navbar.w-nav
  ["Hero",         44,   1529, "HTMLElement"],         // section#home
  ["HomeAbout",   136,   1529, "HTMLElement"],         // section#about
  ["HomeWork",    332,   1529, "HTMLElement"],         // section#work
  ["HomeServices",470,   1529, "HTMLElement"],         // section#services
  ["Process",     713,   1529, "HTMLElement"],         // section.process
  ["Reviews",     814,   1529, "HTMLElement"],         // section.review
  ["HomePricing",1136,   1529, "HTMLElement"],         // section.home-pricing
  ["HomeBlog",   1318,   1529, "HTMLElement"],         // section#blog
  ["CtaMarquee", 1440,   1529, "HTMLElement"],         // section.cta
  ["Footer",     1474,   1529, "HTMLElement"],         // section#contact
];

// Resolve end lines: each section ends one line before the next section starts
for (let i = 0; i < SECTIONS.length - 1; i++) {
  SECTIONS[i][2] = SECTIONS[i + 1][1] - 1; // end = next start - 1
}
// Last section ends at line 1529 (last line before closing </div>)
SECTIONS[SECTIONS.length - 1][2] = 1529;

// ── Primitive imports ────────────────────────────────────────────────────
const PRIM_IMPORT = `import { SplitLetters, NavLink, FooterNavLink, ButtonWithIcon } from "@/components/primitives";\n`;

// ── Write each section component ────────────────────────────────────────
for (const [name, startLine, endLine] of SECTIONS) {
  // lines array is 0-based; startLine/endLine are 1-based
  const sectionLines = lines.slice(startLine - 1, endLine);
  const body = sectionLines.join("\n");

  // Determine ref type
  const refType = name === "Navbar" ? "HTMLDivElement" : "HTMLElement";

  const file = `// @ts-nocheck
"use client";
import { useRef } from "react";
${PRIM_IMPORT}
export default function ${name}() {
  // rootRef will be passed to useGSAP({ scope: rootRef }) in Phase 3+
  const rootRef = useRef<${refType}>(null);

  return (
${body}
  );
}
`;

  const outPath = path.join(SECTIONS_DIR, `${name}.tsx`);
  fs.writeFileSync(outPath, file, "utf8");
  console.log(`  ✓ ${name}.tsx  (lines ${startLine}–${endLine}, ${sectionLines.length} lines)`);
}

// ── Write thin page.tsx ──────────────────────────────────────────────────
const imports = SECTIONS.map(([name]) =>
  `import ${name} from "@/components/sections/${name}";`
).join("\n");

const newPage = `import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import HomeAbout from "@/components/sections/HomeAbout";
import HomeWork from "@/components/sections/HomeWork";
import HomeServices from "@/components/sections/HomeServices";
import Process from "@/components/sections/Process";
import Reviews from "@/components/sections/Reviews";
import HomePricing from "@/components/sections/HomePricing";
import HomeBlog from "@/components/sections/HomeBlog";
import CtaMarquee from "@/components/sections/CtaMarquee";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <div className="page-wrapper">
      <Navbar />
      <Hero />
      <HomeAbout />
      <HomeWork />
      <HomeServices />
      <Process />
      <Reviews />
      <HomePricing />
      <HomeBlog />
      <CtaMarquee />
      <Footer />
    </div>
  );
}
`;

fs.writeFileSync(PAGE, newPage, "utf8");
console.log("\n  ✓ app/page.tsx  (thin composition shell)");
console.log("\nDone. Run: npm run build");
