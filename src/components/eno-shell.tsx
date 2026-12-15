import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { Link, useLocation, useRouter } from "@tanstack/react-router";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { BookButton, Lightbox } from "./eno-ui";
import { enoInstagramUrl, instagramUrl, nav } from "@/lib/eno-data";
import {
  INTRO_HOLD,
  INTRO_TEMPO,
  fontsSettled,
  lockScroll,
  markIntroReady,
  motionState,
  reducedMotion,
  registerGsap,
} from "@/lib/motion";

// useLayoutEffect warns during server rendering; use it only in the browser.
const useBrowserLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

export function Wordmark() {
  return (
    <span className="wm">
      <img className="wm-mark" src="/images/brand/mascot-avatar.webp" alt="" aria-hidden="true" />
      <span className="wm-main">ENO</span>
      <span className="wm-side">
        ART
        <br />
        CLASS
      </span>
    </span>
  );
}

export function SiteShell({ children }: { children: ReactNode }) {
  const location = useLocation();
  const router = useRouter();
  const [menu, setMenu] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [preloaderDone, setPreloaderDone] = useState(false);
  const pre = useRef<HTMLDivElement>(null);
  const wipe = useRef<HTMLDivElement>(null);
  const cursor = useRef<HTMLDivElement>(null);
  const mobileNav = useRef<HTMLElement>(null);
  const firstPath = useRef(true);
  const menuRef = useRef(menu);
  menuRef.current = menu;

  /* one-time setup: smooth scroll, header, preloader, cursor, magnetic buttons */
  useEffect(() => {
    registerGsap();
    const reduced = reducedMotion();
    const cleanups: Array<() => void> = [];

    if (!reduced) {
      const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
      motionState.lenis = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      const raf = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
      cleanups.push(() => {
        gsap.ticker.remove(raf);
        lenis.destroy();
        motionState.lenis = null;
      });
    }

    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > lastY && y > 160 && !menuRef.current);
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    cleanups.push(() => window.removeEventListener("scroll", onScroll));

    // Preloader: shown once per browser session (an inline script in the
    // document head hides it straight away for return visits).
    //
    // Hands the page over to the hero intro. Called part-way through the panel
    // lifting, so the hero is already in motion as it is uncovered instead of
    // appearing first and then starting.
    const reveal = () => {
      try {
        sessionStorage.setItem("eno-visited", "1");
      } catch {
        /* storage can be unavailable; the preloader just shows again */
      }
      motionState.firstLoad = false;
      markIntroReady();
    };
    const preEl = pre.current;
    if (preEl && !reduced && getComputedStyle(preEl).display !== "none") {
      // Nothing may scroll behind the panel: a reload keeps the browser's old
      // scroll position, which would otherwise start the intro half way down
      // the page with its scroll-linked parts already past.
      const restoration = history.scrollRestoration;
      history.scrollRestoration = "manual";
      window.scrollTo(0, 0);
      lockScroll(true);

      const exit = gsap
        .timeline({
          paused: true,
          onComplete: () => {
            // The panel is fully clipped away by now and no longer hit-tests, so
            // the node can be dropped whenever the browser has a spare frame.
            // React's commit then never competes with the hero intro.
            const drop = () => setPreloaderDone(true);
            if (typeof requestIdleCallback === "function")
              requestIdleCallback(drop, { timeout: 3000 });
            else gsap.delayedCall(2.5, drop);
          },
        })
        .to(preEl, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.7, ease: "power4.inOut" })
        // The panel collapses upwards, so the headline is the last thing it
        // uncovers. Hand over just before it clears: the hero intro's opening
        // tick happens under the panel and the headline starts dropping the
        // moment it is visible, with no beat of still page in between.
        .add(() => {
          lockScroll(false);
          reveal();
        }, 0.58);
      exit.timeScale(INTRO_TEMPO);

      // The rays turn for as long as the panel is up. Kept off the timeline so
      // the length of the spin never decides when the page opens.
      const rays = gsap.to(preEl.querySelector(".prays"), {
        rotation: 34,
        duration: 3.6 / INTRO_TEMPO,
        ease: "none",
      });

      const enter = gsap
        .timeline({
          // Hold the panel until the display fonts have settled, so the headline
          // never re-flows underneath the animation.
          onComplete: () => void fontsSettled().then(() => exit.play()),
        })
        .from(preEl.querySelectorAll(".mi"), {
          yPercent: 110,
          rotation: 6,
          stagger: 0.14,
          duration: 0.8,
          ease: "back.out(1.9)",
        })
        .from(preEl.querySelector("p"), { autoAlpha: 0, y: 12, duration: 0.45 }, "-=.28")
        // An empty tween: the stacked wordmark sits for a beat before the wipe.
        .to({}, { duration: INTRO_HOLD });
      enter.timeScale(INTRO_TEMPO);

      cleanups.push(() => {
        history.scrollRestoration = restoration;
        rays.kill();
        enter.kill();
        exit.kill();
        lockScroll(false);
      });
    } else {
      reveal();
      setPreloaderDone(true);
    }

    // Custom cursor and magnetic buttons on mouse-driven screens.
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const cur = cursor.current;
    if (fine && !reduced && cur) {
      cur.hidden = false;
      document.documentElement.classList.add("has-cur");
      const qx = gsap.quickTo(cur, "x", { duration: 0.25, ease: "power3" });
      const qy = gsap.quickTo(cur, "y", { duration: 0.25, ease: "power3" });
      let kind = "";
      let magnet: HTMLElement | null = null;
      const move = (e: PointerEvent) => {
        qx(e.clientX);
        qy(e.clientY);
        const target = e.target instanceof Element ? e.target : null;
        const k = target?.closest<HTMLElement>("[data-cursor]")?.dataset["cursor"] ?? "";
        if (k !== kind) {
          kind = k;
          cur.className = `cur${k ? " on" : ""}`;
          cur.textContent = k === "art" ? "View" : k === "book" ? "Book!" : "";
        }
        const btn = target?.closest<HTMLElement>(".mag") ?? null;
        if (btn !== magnet) {
          if (magnet) gsap.to(magnet, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1,.4)" });
          magnet = btn;
        }
        if (btn && window.innerWidth > 900) {
          const r = btn.getBoundingClientRect();
          gsap.to(btn, {
            x: (e.clientX - r.left - r.width / 2) * 0.25,
            y: (e.clientY - r.top - r.height / 2) * 0.35,
            duration: 0.3,
            ease: "power3.out",
          });
        }
      };
      window.addEventListener("pointermove", move, { passive: true });
      cleanups.push(() => {
        window.removeEventListener("pointermove", move);
        document.documentElement.classList.remove("has-cur");
      });
    }

    // Page-turn: internal links sweep the ink panel across first, then navigate.
    const onClick = (e: MouseEvent) => {
      if (reducedMotion() || e.defaultPrevented || e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target instanceof Element ? e.target.closest("a") : null;
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname === window.location.pathname)
        return;
      const w = wipe.current;
      if (!w) return;
      e.preventDefault();
      e.stopPropagation();
      motionState.wipeActive = true;
      gsap
        .timeline({ onComplete: () => router.history.push(url.pathname + url.search + url.hash) })
        .set(w, { autoAlpha: 1 })
        .fromTo(
          w.querySelectorAll("i"),
          { xPercent: -130 },
          { xPercent: 0, duration: 0.5, stagger: 0.08, ease: "power3.in" },
        )
        .from(
          w.querySelector("span"),
          { scale: 0.6, autoAlpha: 0, duration: 0.3, ease: "back.out(2)" },
          "-=.15",
        );
    };
    document.addEventListener("click", onClick, true);
    cleanups.push(() => document.removeEventListener("click", onClick, true));

    return () => cleanups.forEach((fn) => fn());
    // Runs once for the life of the app.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* after each navigation: close the menu, jump to the top, sweep the ink away */
  useBrowserLayoutEffect(() => {
    if (firstPath.current) {
      firstPath.current = false;
      return;
    }
    setMenu(false);
    setHidden(false);
    motionState.lenis?.scrollTo(0, { immediate: true });
    window.scrollTo(0, 0);
    const w = wipe.current;
    if (!w || reducedMotion()) {
      motionState.wipeActive = false;
      return;
    }
    const panels = w.querySelectorAll("i");
    if (!motionState.wipeActive) {
      // Back/forward buttons: cover instantly, then reveal.
      motionState.wipeActive = true;
      gsap.set(w, { autoAlpha: 1 });
      gsap.set(panels, { xPercent: 0 });
    }
    const tl = gsap
      .timeline({
        delay: 0.1,
        onComplete: () => {
          motionState.wipeActive = false;
        },
      })
      .to(panels, { xPercent: 130, duration: 0.6, stagger: -0.08, ease: "power3.out" })
      .set(w, { autoAlpha: 0 });
    return () => {
      tl.progress(1);
    };
  }, [location.pathname]);

  /* mobile menu */
  useEffect(() => {
    if (!menu) return;
    lockScroll(true);
    if (!reducedMotion() && mobileNav.current)
      gsap.from(mobileNav.current.querySelectorAll("a"), {
        x: 50,
        autoAlpha: 0,
        stagger: 0.05,
        duration: 0.5,
        ease: "expo.out",
      });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenu(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      lockScroll(false);
    };
  }, [menu]);

  return (
    <>
      {!preloaderDone && (
        <div className="pre" ref={pre} aria-hidden="true">
          <div className="prays" />
          <h2>
            {["ENO", "ART", "CLASS"].map((w) => (
              <span className="mk" key={w}>
                <span className="mi">{w}</span>
              </span>
            ))}
          </h2>
          <p>Imagine • Challenge • Draw</p>
        </div>
      )}

      <header className={`hdr${hidden && !menu ? " hide" : ""}`}>
        <div className="wrap nav">
          <Link to="/" aria-label="ENO ART CLASS home">
            <Wordmark />
          </Link>
          <nav className="links" aria-label="Main navigation">
            {nav.map((n) => (
              <Link key={n.to} to={n.to} activeProps={{ "aria-current": "page" }}>
                {n.name}
              </Link>
            ))}
          </nav>
          <div className="nav-book">
            <BookButton />
          </div>
          <button
            type="button"
            className="btn ib menu-btn"
            aria-label={menu ? "Close menu" : "Open menu"}
            aria-expanded={menu}
            aria-controls="mnav"
            onClick={() => setMenu(!menu)}
          >
            {menu ? (
              <X className="ic" aria-hidden="true" />
            ) : (
              <Menu className="ic" aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      {menu && (
        <nav className="mnav" id="mnav" aria-label="Mobile navigation" ref={mobileNav}>
          <Link to="/">
            Home
            <ArrowUpRight className="ic" aria-hidden="true" />
          </Link>
          {nav.map((n) => (
            <Link key={n.to} to={n.to}>
              {n.name}
              <ArrowUpRight className="ic" aria-hidden="true" />
            </Link>
          ))}
          <div>
            <BookButton />
          </div>
        </nav>
      )}

      <main>{children}</main>

      <footer className="foot">
        <div className="wrap">
          <div className="ftop">
            <div>
              <div className="fbig" id="fbig">
                ENO ART CLASS
              </div>
              <span className="eb" style={{ marginTop: 14 }}>
                Imagine • Challenge • Draw
              </span>
            </div>
            <div className="flinks">
              <a href={instagramUrl} target="_blank" rel="noopener noreferrer">
                Instagram @enoartclass
                <ArrowUpRight className="ic" style={{ width: 14, height: 14 }} aria-hidden="true" />
              </a>
              <a href={enoInstagramUrl} target="_blank" rel="noopener noreferrer">
                Eno’s own art @enoharo
                <ArrowUpRight className="ic" style={{ width: 14, height: 14 }} aria-hidden="true" />
              </a>
              <span>[Email placeholder]</span>
              <span>London, UK</span>
            </div>
          </div>
          <div className="fbot">
            <span>© {new Date().getFullYear()} ENO ART CLASS</span>
            <span>A little imagination. A lot of possibility.</span>
          </div>
        </div>
      </footer>

      <div className="wipe" ref={wipe} aria-hidden="true">
        <i className="w1" />
        <i className="w2">
          <span>ENO</span>
        </i>
      </div>
      <div className="cur" ref={cursor} hidden aria-hidden="true" />
      <Lightbox />
    </>
  );
}
