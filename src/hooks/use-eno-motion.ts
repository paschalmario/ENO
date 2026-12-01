import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  QUERIES,
  ctaFx,
  floatsFx,
  footerFx,
  pageHeadFx,
  registerGsap,
  revealsFx,
  wipeHeadingsFx,
  type Builder,
  type Cleanup,
  type Conditions,
} from "@/lib/motion";

// Page-level motion. Call once in each route's page component with a ref to the
// page's root element. Everything is built inside gsap.matchMedia, so it is rebuilt
// when the screen crosses a breakpoint and fully reverted when the page unmounts.
// Visitors who prefer reduced motion get the static page.
export function usePageMotion(ref: RefObject<HTMLElement | null>, build?: Builder) {
  useEffect(() => {
    registerGsap();
    const scope = ref.current;
    if (!scope) return;
    const mm = gsap.matchMedia();
    mm.add(
      QUERIES,
      (ctx) => {
        const c = ctx.conditions as Conditions;
        const off: Cleanup[] = [];
        if (c.rm) return;
        pageHeadFx(scope);
        build?.(scope, c, off);
        wipeHeadingsFx(scope);
        revealsFx(scope);
        floatsFx(scope);
        ctaFx(scope);
        footerFx();
        return () => off.forEach((fn) => fn());
      },
      scope,
    );
    const frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    let alive = true;
    document.fonts?.ready.then(() => alive && ScrollTrigger.refresh());
    return () => {
      alive = false;
      cancelAnimationFrame(frame);
      mm.revert();
    };
    // Built once per page mount; `build` only reads refs.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
