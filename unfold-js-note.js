/**
 * UNFOLD - Webflow JS Stack
 * 
 * The MHTML snapshot captured the fully-rendered DOM after JavaScript executed.
 * The JS files themselves were not embedded in the snapshot (loaded from CDN at runtime).
 * 
 * Webflow typically loads these scripts (add to <body> end to restore behavior):
 *
 *   <!-- jQuery (Webflow dependency) -->
 *   <script src="https://d3e54v103j8qbb.cloudfront.net/js/jquery-3.5.1.min.dc5e7f18c8.js" 
 *           integrity="sha256-9/aliU8dGd2tb6OSsuzixeV4y/faTqgFtohetphbbj0=" 
 *           crossorigin="anonymous"></script>
 *
 *   <!-- Webflow core JS -->
 *   <script src="https://cdn.prod.website-files.com/69919c1d4864a258bc8e901e/js/unfold-agency.webflow.shared.HASH.js" 
 *           type="text/javascript"></script>
 *
 * Additional libraries used (visible in HTML class names and data attributes):
 *   - GSAP (GreenSock) + ScrollTrigger  → handles scroll animations, letter splits
 *   - Webflow Interactions (ix2)        → data-w-id, data-animation-type attrs
 *   - Finsweet CMS Filter (optional)    → for CMS list filtering
 *
 * GSAP classes visible in DOM:
 *   .gsap_split_word, .gsap_split_letter — text split animations
 *   [style*="translate3d"] — GSAP-transformed elements
 *
 * To restore full interactivity, load Webflow's published JS from:
 *   https://unfold-agency.webflow.io/ (view source for exact hashed filenames)
 *
 * Or use Webflow's standard CDN pattern:
 *   https://cdn.prod.website-files.com/[SITE_ID]/js/[FILENAME].js
 *   Site ID: 69919c1d4864a258bc8e901e
 */
