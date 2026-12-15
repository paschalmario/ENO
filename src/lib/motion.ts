import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type Lenis from "lenis";

// Shared motion state for the whole site. Everything here runs in the browser only;
// call registerGsap() from an effect before using ScrollTrigger.

let registered = false;
export function registerGsap() {
  if (registered || typeof window === "undefined") return;
  gsap.registerPlugin(ScrollTrigger);
  registered = true;
}

export const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const motionState: {
  lenis: Lenis | null;
  firstLoad: boolean;
  wipeActive: boolean;
} = { lenis: null, firstLoad: true, wipeActive: false };

// Playback speed of the opening sequence: the preloader and the hero intro that
// follows it. 1 is a brisk pace, lower is slower. Both halves are scaled by this
// one number, so every beat stretches together and the choreography is preserved
// — retune the whole opening here rather than by editing individual durations.
export const INTRO_TEMPO = 0.78;

// How long the wordmark holds, fully stacked, before the panel opens the page.
export const INTRO_HOLD = 0.55;

// Resolves when the preloader hands the page over (or straight away when there is
// none), so the hero intro never plays behind it.
let resolveIntro: () => void = () => {};
export const introReady = new Promise<void>((resolve) => {
  resolveIntro = resolve;
});
export const markIntroReady = () => resolveIntro();

// Resolves once the webfonts have settled, capped so a slow font host can never
// hold the page. Anton and Gochi Hand re-lay-out the display type when they swap
// in, so entrance animations wait for this rather than jumping mid-flight.
export function fontsSettled(cap = 1500): Promise<void> {
  if (typeof document === "undefined" || !document.fonts) return Promise.resolve();
  if (document.fonts.status === "loaded") return Promise.resolve();
  return Promise.race([
    document.fonts.ready.then(() => undefined),
    new Promise<void>((resolve) => window.setTimeout(resolve, cap)),
  ]);
}

// True when something covers the page as it mounts (the preloader on first load,
// or the page-turn wipe on navigation), so entrance animations can play unseen
// and nothing flashes.
export function pageIsCovered() {
  if (motionState.wipeActive) return true;
  if (!motionState.firstLoad || reducedMotion()) return false;
  return !document.documentElement.classList.contains("no-pre");
}

export function scrollToY(y: number, instant = false) {
  const lenis = motionState.lenis;
  if (lenis) lenis.scrollTo(y, { immediate: instant, duration: 1.2 });
  else window.scrollTo({ top: y, behavior: instant || reducedMotion() ? "auto" : "smooth" });
}

export function scrollToElement(el: Element) {
  scrollToY(el.getBoundingClientRect().top + window.scrollY - 70);
}

export function lockScroll(on: boolean) {
  const lenis = motionState.lenis;
  if (on) {
    lenis?.stop();
    document.documentElement.classList.add("lock");
  } else {
    lenis?.start();
    document.documentElement.classList.remove("lock");
  }
}

export const QUERIES = {
  desk: "(min-width: 900px)",
  mob: "(max-width: 899.98px)",
  tall: "(min-height: 660px)",
  wide: "(min-width: 1100px)",
  rm: "(prefers-reduced-motion: reduce)",
};
export type Conditions = Record<keyof typeof QUERIES, boolean>;
export type Cleanup = () => void;
export type Builder = (scope: HTMLElement, c: Conditions, off: Cleanup[]) => void;

const all = <T extends Element = HTMLElement>(sel: string, scope: ParentNode) =>
  Array.from(scope.querySelectorAll<T>(sel));

/* ---------- effects shared by every page ---------- */

export function pageHeadFx(scope: HTMLElement) {
  const head = scope.querySelector<HTMLElement>(".phead");
  if (!head) return;
  const tl = gsap.timeline({ paused: true });
  tl.from(all(".mi", head), {
    yPercent: 110,
    rotation: 3,
    duration: 1,
    stagger: 0.12,
    ease: "expo.out",
  }).from(
    [head.querySelector(".eb"), head.querySelector("p")],
    { y: 20, autoAlpha: 0, duration: 0.6, stagger: 0.08, ease: "power3.out" },
    0.2,
  );
  if (pageIsCovered()) introReady.then(() => tl.play());
  else tl.progress(1);
}

// Big headings ink in from left to right as they arrive.
export function wipeHeadingsFx(scope: HTMLElement) {
  all("[data-wipe]", scope).forEach((h) =>
    gsap.fromTo(
      h,
      { clipPath: "inset(-10% 100% -10% 0%)" },
      {
        clipPath: "inset(-10% 0% -10% 0%)",
        duration: 1,
        ease: "power3.inOut",
        scrollTrigger: { trigger: h, start: "top 88%", once: true },
      },
    ),
  );
}

// Cards rise into place, each starting from the tilt in its data-rv attribute.
export function revealsFx(scope: HTMLElement) {
  const els = all("[data-rv]", scope);
  if (!els.length) return;
  gsap.set(els, {
    autoAlpha: 0,
    y: 60,
    rotation: (_i: number, el: HTMLElement) => Number(el.dataset["rv"]) || 0,
  });
  ScrollTrigger.batch(els, {
    start: "top 92%",
    once: true,
    onEnter: (batch) =>
      gsap.to(batch, {
        autoAlpha: 1,
        y: 0,
        rotation: 0,
        stagger: 0.09,
        duration: 0.9,
        ease: "expo.out",
        overwrite: true,
      }),
  });
}

// Portrait panels drift and straighten as you scroll past.
export function floatsFx(scope: HTMLElement) {
  all("[data-float]", scope).forEach((el) =>
    gsap.fromTo(
      el,
      { y: 60, rotation: "+=6" },
      {
        y: -40,
        rotation: "-=6",
        ease: "none",
        scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 1 },
      },
    ),
  );
}

export function ctaFx(scope: HTMLElement) {
  const cta = scope.querySelector<HTMLElement>(".cta");
  if (!cta) return;
  gsap
    .timeline({ scrollTrigger: { trigger: cta, start: "top 78%", once: true } })
    .from(cta.querySelector(".bubble"), {
      scale: 0.3,
      rotation: -22,
      autoAlpha: 0,
      duration: 0.9,
      ease: "back.out(2.2)",
    })
    .from(
      cta.querySelector(".burst"),
      { scale: 0.4, autoAlpha: 0, duration: 1, ease: "expo.out" },
      0,
    )
    .from(
      cta.querySelector(".row"),
      { y: 30, autoAlpha: 0, duration: 0.6, ease: "power3.out" },
      "-=.5",
    );
  gsap.to(cta.querySelector(".burst"), { rotation: 360, duration: 40, ease: "none", repeat: -1 });
}

export function footerFx() {
  const big = document.getElementById("fbig");
  const foot = document.querySelector(".foot");
  if (!big || !foot) return;
  gsap.fromTo(
    big,
    { yPercent: 60, letterSpacing: "0.08em" },
    {
      yPercent: 0,
      letterSpacing: "0em",
      ease: "none",
      scrollTrigger: { trigger: foot, start: "top bottom", end: "bottom bottom", scrub: 1 },
    },
  );
}

// The eight syllabus panels ink in right to left, like reading a manga page.
// On large screens the grid pins while you scroll through it.
export function syllabusFx(scope: HTMLElement, c: Conditions) {
  const grid = scope.querySelector<HTMLElement>(".syl");
  if (!grid) return;
  const panels = all(".syl-p", grid);
  if (c.wide && c.tall) {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: grid,
        start: "center center",
        end: () => "+=" + panels.length * 170,
        pin: true,
        scrub: 0.6,
        invalidateOnRefresh: true,
      },
    });
    panels.forEach((panel, i) => {
      const at = i * 0.8;
      tl.fromTo(
        panel,
        { clipPath: "inset(0% 0% 100% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 1, ease: "power2.out" },
        at,
      )
        .from(panel.querySelector(".ph"), { scale: 1.3, duration: 1, ease: "power2.out" }, at)
        .from(
          panel.querySelector(".tag"),
          { scale: 0, rotation: -40, duration: 0.5, ease: "back.out(3)" },
          at + 0.5,
        );
    });
  } else {
    gsap.set(panels, { clipPath: "inset(0% 0% 100% 0%)" });
    ScrollTrigger.batch(panels, {
      start: "top 90%",
      once: true,
      onEnter: (batch) =>
        gsap.to(batch, {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
        }),
    });
  }
}
