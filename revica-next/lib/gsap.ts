/**
 * Central GSAP registration module.
 * Import gsap, ScrollTrigger, and useGSAP from here — never directly from
 * the gsap package — so plugins are guaranteed registered before first use.
 */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export { gsap, ScrollTrigger, useGSAP };
