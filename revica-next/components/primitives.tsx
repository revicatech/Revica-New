import { Fragment } from "react";

/* ─────────────────────────────────────────────────────────────────────────
 * SplitLetters
 *
 * Generates the .gsap_split_word > .gsap_split_letter structure used by
 * GSAP for per-letter animations. Replaces the inline divs Webflow emitted
 * in the static export.
 *
 * Key differences from the Webflow export:
 *  - No frozen inline transform/translate/rotate/scale/opacity styles on
 *    letter divs — those were Webflow runtime state, GSAP strips them
 *    anyway. We start clean.
 *  - No whitespace text nodes between letter divs — React doesn't insert
 *    them, so the animations.js whitespace-strip pass (lines 30–36) is
 *    a no-op and can be dropped.
 *
 * Usage:
 *   <SplitLetters text="Hello World" />
 *   <SplitLetters text="Agency" wordOffset={2} />   ← second row of nav link
 * ───────────────────────────────────────────────────────────────────────── */
interface SplitLettersProps {
  /** The full text to split. Spaces become word boundaries. */
  text: string;
  /**
   * Starting index for gsap_split_word class numbers.
   * Use 1 for the first (default) row, 2 for the hover-duplicate row.
   * Defaults to 1.
   */
  wordOffset?: number;
}

export function SplitLetters({ text, wordOffset = 1 }: SplitLettersProps) {
  const words = text.split(" ");
  let letterCount = 0;

  return (
    <>
      {words.map((word, wi) => {
        const wordIndex = wi + wordOffset;
        return (
          <Fragment key={wi}>
            <div
              className={`gsap_split_word gsap_split_word${wordIndex}`}
              aria-hidden="true"
              style={{ position: "relative", display: "inline-block" }}
            >
              {word.split("").map((char) => {
                letterCount++;
                const lc = letterCount;
                return (
                  // No gap between letter divs — intentionally no newlines/spaces
                  <div
                    key={lc}
                    className={`gsap_split_letter gsap_split_letter${lc}`}
                    aria-hidden="true"
                    style={{ position: "relative", display: "inline-block" }}
                  >{char}</div>
                );
              })}
            </div>
            {wi < words.length - 1 && " "}
          </Fragment>
        );
      })}
    </>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
 * NavLink
 *
 * Renders a .nav-link anchor with two .nav-link-text rows (the GSAP
 * per-letter hover slide needs exactly two rows).
 *
 * Row 1 = default visible state (yPercent: 0)
 * Row 2 = hover-state duplicate (yPercent: 100, slides in on hover)
 *
 * CLAUDE.md note: on mobile the second row is hidden via:
 *   .nav-link-text + .nav-link-text { display: none }
 * ───────────────────────────────────────────────────────────────────────── */
interface NavLinkProps {
  href: string;
  label: string;
  current?: boolean;
  className?: string;
}

export function NavLink({ href, label, current = false, className }: NavLinkProps) {
  const baseClass = "nav-link w-inline-block";
  const cls = [baseClass, current && "w--current", className]
    .filter(Boolean)
    .join(" ");

  return (
    <a
      href={href}
      className={cls}
      aria-label={label}
      aria-current={current ? "page" : undefined}
    >
      {/* Row 1 — default position */}
      <div className="nav-link-text">
        <SplitLetters text={label} wordOffset={1} />
      </div>
      {/* Row 2 — hover duplicate, starts at yPercent:100 */}
      <div className="nav-link-text">
        <SplitLetters text={label} wordOffset={2} />
      </div>
    </a>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
 * FooterNavLink
 *
 * Renders a .footer-nav-link anchor with two .footer-nav-link-text divs
 * for the GSAP two-layer slide hover (block #18 in animations.js).
 *
 * Row 1 = default (yPercent: 0)
 * Row 2 = hover duplicate (yPercent: 100)
 * ───────────────────────────────────────────────────────────────────────── */
interface FooterNavLinkProps {
  href: string;
  label: string;
  current?: boolean;
  target?: string;
  rel?: string;
}

export function FooterNavLink({
  href,
  label,
  current = false,
  target,
  rel,
}: FooterNavLinkProps) {
  const cls = ["footer-nav-link w-inline-block", current && "w--current"]
    .filter(Boolean)
    .join(" ");

  return (
    <a
      href={href}
      className={cls}
      aria-current={current ? "page" : undefined}
      // Non-current links use a muted gray (carried over from Webflow)
      style={current ? undefined : { color: "rgb(103, 103, 103)" }}
      target={target}
      rel={rel}
    >
      <div className="footer-nav-link-text">{label}</div>
      <div className="footer-nav-link-text">{label}</div>
    </a>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
 * ButtonWithIcon
 *
 * The Webflow export places two identical <img class="button-icon"> inside
 * a .button-icon-wrapper. The GSAP hover animation (block #21) rotates
 * each icon 45° on button mouseenter and back to 0 on mouseleave.
 *
 * Both images use the same src — the second is the CSS/GSAP-duplicated
 * enter-from-below element.
 * ───────────────────────────────────────────────────────────────────────── */
interface ButtonWithIconProps {
  src?: string;
  alt?: string;
}

export function ButtonWithIcon({
  src = "/assets/images/arrow-black.svg",
  alt = "arrow right",
}: ButtonWithIconProps) {
  return (
    <div className="button-icon-wrapper">
      <img loading="lazy" src={src} alt={alt} className="button-icon" />
      <img loading="lazy" src={src} alt={alt} className="button-icon" />
    </div>
  );
}
