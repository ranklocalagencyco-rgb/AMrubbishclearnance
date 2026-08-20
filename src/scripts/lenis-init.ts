/**
 * Lenis smooth-scroll initialisation.
 *
 * - lerp 0.1: responsive, not floaty.
 * - smoothWheel only: touch scrolling stays native (syncTouch is false by default),
 *   which keeps mobile feeling like the platform the user expects.
 * - Driven by GSAP's ticker so Lenis and ScrollTrigger share one frame loop.
 * - Skipped entirely when the user prefers reduced motion.
 *
 * Exposes the instance on window.__lenis so animations.ts (and any page script)
 * can attach ScrollTrigger without importing a second Lenis.
 */
import Lenis from "@studio-freight/lenis";
import { gsap } from "gsap";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

export const prefersReducedMotion = (): boolean =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let tickerCallback: ((time: number) => void) | null = null;

export function initLenis(): Lenis | null {
  if (typeof window === "undefined") return null;
  if (prefersReducedMotion()) return null;
  if (window.__lenis) return window.__lenis;

  const lenis = new Lenis({
    lerp: 0.1,
    smoothWheel: true,
    syncTouch: false, // native-feeling touch scrolling
    wheelMultiplier: 1,
    touchMultiplier: 1.5,
    orientation: "vertical",
    gestureOrientation: "vertical",
  });

  // Lenis's CSS scroll-behavior conflicts with html { scroll-behavior: smooth }.
  document.documentElement.classList.add("lenis-active");

  // Integrate with the GSAP ticker — one rAF loop for scroll + animation.
  tickerCallback = (time: number) => lenis.raf(time * 1000);
  gsap.ticker.add(tickerCallback);
  gsap.ticker.lagSmoothing(0);

  window.__lenis = lenis;
  return lenis;
}

export function destroyLenis(): void {
  if (typeof window === "undefined" || !window.__lenis) return;
  if (tickerCallback) gsap.ticker.remove(tickerCallback);
  tickerCallback = null;
  window.__lenis.destroy();
  document.documentElement.classList.remove("lenis-active");
  delete window.__lenis;
}

export function getLenis(): Lenis | undefined {
  return typeof window !== "undefined" ? window.__lenis : undefined;
}
