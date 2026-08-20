/**
 * GSAP + ScrollTrigger + Lenis animation system.
 *
 * Principles (style guide §12): motion is restrained and never delays content.
 * - Hidden "from" states are applied by JS only, so content is fully visible when JS
 *   fails, is blocked, or the user prefers reduced motion.
 * - Every helper returns its ScrollTrigger so callers can kill it.
 * - initAnimations() wires Lenis -> ScrollTrigger, wraps everything in gsap.context()
 *   for one-call cleanup, and auto-binds declarative data attributes:
 *
 *     <h2 data-animate="fade-up">…</h2>
 *     <p  data-animate="fade-up" data-offset="20" data-delay="0.1">…</p>
 *     <div data-animate="mask">…</div>
 *     <figure data-animate="image"><img …></figure>
 *     <ul data-stagger=".card" data-stagger-gap="0.08">…</ul>
 *     <div data-parallax="8" class="parallax-media"><img …></div>
 */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { initLenis, prefersReducedMotion, getLenis } from "./lenis-init";

/* ------------------------------------------------------------------ */
/* Motion tokens                                                       */
/* ------------------------------------------------------------------ */
export const motion = {
  fast: 0.35,
  medium: 0.65,
  slow: 0.95,
  editorial: 1.15,
  easeStandard: "power3.out",
  easeSoft: "power2.out",
  easeInOut: "power2.inOut",
  headingOffset: 42,
  bodyOffset: 20,
  imageScaleStart: 1.055,
  imageScaleEnd: 1,
  /** Default viewport trigger point. */
  start: "top 85%",
} as const;

export interface AnimationOptions {
  duration?: number;
  delay?: number;
  /** Pixel offset for translate-based reveals. */
  offset?: number;
  ease?: string;
  /** ScrollTrigger start position, e.g. "top 80%". */
  start?: string;
  /** Play once (default true). Set false to replay on re-entry. */
  once?: boolean;
}

export interface StaggerOptions extends AnimationOptions {
  /** Seconds between each child. */
  stagger?: number;
}

type Target = Element | string;

function resolve(target: Target): Element | null {
  return typeof target === "string" ? document.querySelector(target) : target;
}

function triggerConfig(el: Element, opts: AnimationOptions): ScrollTrigger.Vars {
  const once = opts.once ?? true;
  return {
    trigger: el,
    start: opts.start ?? motion.start,
    toggleActions: once ? "play none none none" : "play none none reverse",
    once,
  };
}

/* ------------------------------------------------------------------ */
/* Reveal helpers                                                      */
/* ------------------------------------------------------------------ */

/** opacity 0→1 + translateY offset→0. Default offset = bodyOffset (20px). */
export function fadeUp(target: Target, opts: AnimationOptions = {}): ScrollTrigger | null {
  const el = resolve(target);
  if (!el || prefersReducedMotion()) return null;
  const tween = gsap.fromTo(
    el,
    { autoAlpha: 0, y: opts.offset ?? motion.bodyOffset },
    {
      autoAlpha: 1,
      y: 0,
      duration: opts.duration ?? motion.medium,
      delay: opts.delay ?? 0,
      ease: opts.ease ?? motion.easeStandard,
      clearProps: "transform",
      scrollTrigger: triggerConfig(el, opts),
    },
  );
  return tween.scrollTrigger ?? null;
}

/** fadeUp preset for headings — larger offset, slower, editorial feel. */
export function headingReveal(target: Target, opts: AnimationOptions = {}): ScrollTrigger | null {
  return fadeUp(target, {
    offset: motion.headingOffset,
    duration: motion.slow,
    ...opts,
  });
}

/** clip-path reveal from the bottom edge upward. */
export function maskReveal(target: Target, opts: AnimationOptions = {}): ScrollTrigger | null {
  const el = resolve(target);
  if (!el || prefersReducedMotion()) return null;
  const tween = gsap.fromTo(
    el,
    { clipPath: "inset(100% 0 0 0)", y: opts.offset ?? 0 },
    {
      clipPath: "inset(0% 0 0 0)",
      y: 0,
      duration: opts.duration ?? motion.slow,
      delay: opts.delay ?? 0,
      ease: opts.ease ?? motion.easeInOut,
      clearProps: "clipPath,transform",
      scrollTrigger: triggerConfig(el, opts),
    },
  );
  return tween.scrollTrigger ?? null;
}

/**
 * Scale + opacity reveal for images. Apply to the <figure>/wrapper; the inner
 * <img> (or first child) is scaled from imageScaleStart to imageScaleEnd while the
 * wrapper fades in. Wrapper should have overflow hidden.
 */
export function imageReveal(target: Target, opts: AnimationOptions = {}): ScrollTrigger | null {
  const el = resolve(target);
  if (!el || prefersReducedMotion()) return null;
  const img = el.querySelector("img, video, picture") ?? el.firstElementChild ?? el;
  const duration = opts.duration ?? motion.editorial;
  const tl = gsap.timeline({
    delay: opts.delay ?? 0,
    scrollTrigger: triggerConfig(el, opts),
  });
  tl.fromTo(
    el,
    { autoAlpha: 0 },
    { autoAlpha: 1, duration: duration * 0.6, ease: opts.ease ?? motion.easeSoft },
    0,
  ).fromTo(
    img,
    { scale: motion.imageScaleStart },
    {
      scale: motion.imageScaleEnd,
      duration,
      ease: opts.ease ?? motion.easeStandard,
      clearProps: "transform",
    },
    0,
  );
  return tl.scrollTrigger ?? null;
}

/** Staggered fadeUp across a parent's children (lists, grids, nav columns). */
export function staggerChildren(
  parent: Target,
  childSelector: string,
  opts: StaggerOptions = {},
): ScrollTrigger | null {
  const el = resolve(parent);
  if (!el || prefersReducedMotion()) return null;
  const children = el.querySelectorAll(childSelector);
  if (!children.length) return null;
  const tween = gsap.fromTo(
    children,
    { autoAlpha: 0, y: opts.offset ?? motion.bodyOffset },
    {
      autoAlpha: 1,
      y: 0,
      duration: opts.duration ?? motion.medium,
      delay: opts.delay ?? 0,
      ease: opts.ease ?? motion.easeStandard,
      stagger: opts.stagger ?? 0.08,
      clearProps: "transform",
      scrollTrigger: triggerConfig(el, opts),
    },
  );
  return tween.scrollTrigger ?? null;
}

/**
 * Subtle scrubbed parallax for full-bleed media. The inner <img> travels from
 * -amount% to +amount% of its own height while the wrapper crosses the viewport.
 * Pair with the `.parallax-media` class (oversized, absolutely positioned <img>).
 */
export function parallax(target: Target, amount: number = 8): ScrollTrigger | null {
  const el = resolve(target);
  if (!el || prefersReducedMotion()) return null;
  const img = el.querySelector("img, video") ?? el.firstElementChild ?? el;
  const tween = gsap.fromTo(
    img,
    { yPercent: -amount },
    {
      yPercent: amount,
      ease: "none",
      scrollTrigger: {
        trigger: el,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    },
  );
  return tween.scrollTrigger ?? null;
}

/* ------------------------------------------------------------------ */
/* Declarative binding                                                 */
/* ------------------------------------------------------------------ */

function num(value: string | undefined): number | undefined {
  if (value === undefined || value === "") return undefined;
  const n = Number(value);
  return Number.isFinite(n) ? n : undefined;
}

function optsFromDataset(el: HTMLElement): AnimationOptions {
  const d = el.dataset;
  return {
    duration: num(d.duration),
    delay: num(d.delay),
    offset: num(d.offset),
    ease: d.ease || undefined,
    start: d.start || undefined,
    once: d.once === undefined ? undefined : d.once !== "false",
  };
}

/** Binds all [data-animate], [data-parallax] and [data-stagger] elements inside root. */
export function bindDeclarative(root: ParentNode = document): ScrollTrigger[] {
  const triggers: ScrollTrigger[] = [];

  root.querySelectorAll<HTMLElement>("[data-animate]").forEach((el) => {
    const opts = optsFromDataset(el);
    let st: ScrollTrigger | null = null;
    switch (el.dataset.animate) {
      case "fade-up":
        st = fadeUp(el, opts);
        break;
      case "heading":
        st = headingReveal(el, opts);
        break;
      case "mask":
        st = maskReveal(el, opts);
        break;
      case "image":
        st = imageReveal(el, opts);
        break;
      default:
        st = fadeUp(el, opts);
    }
    if (st) triggers.push(st);
  });

  root.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
    const st = parallax(el, num(el.dataset.parallax) ?? 8);
    if (st) triggers.push(st);
  });

  root.querySelectorAll<HTMLElement>("[data-stagger]").forEach((el) => {
    const selector = el.dataset.stagger || ":scope > *";
    const st = staggerChildren(el, selector, {
      ...optsFromDataset(el),
      stagger: num(el.dataset.staggerGap),
    });
    if (st) triggers.push(st);
  });

  return triggers;
}

/* ------------------------------------------------------------------ */
/* Bootstrap                                                           */
/* ------------------------------------------------------------------ */

let ctx: gsap.Context | null = null;
let scrollHandler: (() => void) | null = null;

/**
 * Initialise the whole system. Safe to call once per page load.
 * Returns a cleanup function (kills all triggers/tweens created inside the context).
 */
export function initAnimations(): () => void {
  if (typeof window === "undefined") return () => {};

  // Reduced motion: no Lenis, no ScrollTrigger, nothing hidden. Content is simply there.
  if (prefersReducedMotion()) {
    document.documentElement.classList.add("reduced-motion");
    return () => {};
  }

  gsap.registerPlugin(ScrollTrigger);

  const lenis = initLenis();

  // Lenis drives ScrollTrigger: every Lenis scroll event refreshes trigger positions.
  if (lenis) {
    scrollHandler = () => ScrollTrigger.update();
    lenis.on("scroll", scrollHandler);
  }

  ScrollTrigger.defaults({ markers: false });

  ctx = gsap.context(() => {
    bindDeclarative(document);
  });

  document.documentElement.classList.add("js-ready");

  // Fonts and images can shift layout after first paint — refresh positions.
  const refresh = () => ScrollTrigger.refresh();
  if (document.fonts?.ready) document.fonts.ready.then(refresh).catch(() => {});
  window.addEventListener("load", refresh, { once: true });

  return () => {
    ctx?.revert();
    ctx = null;
    const l = getLenis();
    if (l && scrollHandler) l.off("scroll", scrollHandler);
    scrollHandler = null;
    ScrollTrigger.getAll().forEach((t) => t.kill());
  };
}

export { gsap, ScrollTrigger };
