import { useEffect, useRef, useState, type MutableRefObject } from "react";
import { Link } from "@tanstack/react-router";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { usePageMotion } from "@/hooks/use-eno-motion";
import { drawingStages, posterStrip, syllabus } from "@/lib/eno-data";
import {
  INTRO_TEMPO,
  introReady,
  pageIsCovered,
  reducedMotion,
  scrollToElement,
  scrollToY,
  syllabusFx,
  type Builder,
} from "@/lib/motion";
import {
  BookButton,
  ClassCards,
  FAQ,
  FinalCTA,
  Gallery,
  Partners,
  Placeholder,
  SectionHeading,
  Students,
  Syllabus,
  Testimonials,
  Workshops,
} from "./eno-ui";

/* ---------- drawing process: a sphere study that inks itself stage by stage ---------- */

type ProcessControl = {
  setStage: (i: number) => void;
  setAnimated: (on: boolean) => void;
  go: (i: number) => void;
};

const hatch = Array.from({ length: 22 }, (_, k) => 120 + k * 11);

function Process({ control }: { control: MutableRefObject<ProcessControl> }) {
  const [stage, setStage] = useState(0);
  const [animated, setAnimated] = useState(false);
  const text = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  control.current.setStage = setStage;
  control.current.setAnimated = setAnimated;
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (!text.current || reducedMotion()) return;
    gsap.fromTo(
      text.current.querySelectorAll(".pnum, .pstage, .ptxt"),
      { y: 18, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, duration: 0.45, stagger: 0.05, ease: "power3.out", overwrite: true },
    );
  }, [stage]);
  const current = drawingStages[stage] ?? drawingStages[0]!;
  return (
    <div>
      <div className="proc" id="proc">
        <div className={`pvis${animated ? "" : " static"}`} data-stage={stage}>
          <span className="chip">
            <span>[Artwork — {current.name}]</span>
            <small>Eno’s original process art to come</small>
          </span>
          <svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
            <defs>
              <pattern id="dots" width="7" height="7" patternUnits="userSpaceOnUse">
                <circle cx="3.5" cy="3.5" r="1.5" style={{ fill: "var(--ink)" }} />
              </pattern>
              <clipPath id="ball">
                <circle cx="200" cy="190" r="120" />
              </clipPath>
            </defs>
            <g className="L3">
              <circle cx="200" cy="190" r="150" style={{ fill: "var(--mint)" }} opacity=".55" />
              <ellipse
                cx="245"
                cy="333"
                rx="98"
                ry="17"
                style={{ fill: "var(--ink)" }}
                opacity=".85"
              />
              <circle cx="200" cy="190" r="120" style={{ fill: "var(--paper)" }} />
              <path
                d="M285 105C300 190 220 285 115 275A120 120 0 0 0 285 105Z"
                style={{ fill: "var(--lav)" }}
              />
              <path
                d="M285 105C300 190 220 285 115 275A120 120 0 0 0 285 105Z"
                fill="url(#dots)"
                opacity=".55"
              />
              <ellipse
                cx="152"
                cy="135"
                rx="28"
                ry="15"
                transform="rotate(-38 152 135)"
                fill="#fff"
              />
              <path
                className="spark"
                d="M0-16 3-3 16 0 3 3 0 16-3 3-16 0-3-3Z"
                transform="translate(88 70)"
                style={{ fill: "var(--ink)" }}
              />
              <path
                className="spark"
                d="M0-10 2-2 10 0 2 2 0 10-2 2-10 0-2-2Z"
                transform="translate(330 80)"
                style={{ fill: "var(--ink)" }}
              />
              <path
                className="spark"
                d="M0-8 2-2 8 0 2 2 0 8-2 2-8 0-2-2Z"
                transform="translate(60 260)"
                style={{ fill: "var(--ink)" }}
              />
            </g>
            <g className="L0">
              <path
                className="dw"
                pathLength={1}
                d="M80 190a120 120 0 1 0 240 0a120 120 0 1 0-240 0"
              />
              <path
                className="dw"
                pathLength={1}
                d="M80 190a120 38 0 1 0 240 0a120 38 0 1 0-240 0"
              />
              <path
                className="dw"
                pathLength={1}
                d="M200 70a40 120 0 1 0 0 240a40 120 0 1 0 0-240"
              />
              <path className="dw" pathLength={1} d="M56 190H344" />
              <path className="dw" pathLength={1} d="M200 46V334" />
              <path
                className="dw"
                pathLength={1}
                d="M110 334a135 22 0 1 0 270 0a135 22 0 1 0-270 0"
              />
              <path className="dw" pathLength={1} d="M34 34 104 96M104 96l-22-3M104 96l-6-21" />
            </g>
            <g className="L1">
              <path
                className="dw"
                pathLength={1}
                d="M84 186a118 121 0 1 0 236 4a118 121 0 1 0-236-4"
              />
              <path
                className="dw"
                pathLength={1}
                d="M78 194a122 117 0 1 0 244-6a122 117 0 1 0-244 6"
              />
              <g className="hatch" clipPath="url(#ball)">
                {hatch.map((x) => (
                  <line key={x} x1={x} y1="330" x2={x + 110} y2="150" />
                ))}
              </g>
            </g>
            <g className="L2">
              <path
                className="dw"
                pathLength={1}
                d="M80 190a120 120 0 1 0 240 0a120 120 0 1 0-240 0"
              />
              <path className="dw thin" pathLength={1} d="M285 105C300 190 220 285 115 275" />
              <path
                className="dw thin"
                pathLength={1}
                d="M150 333a95 16 0 1 0 190 0a95 16 0 1 0-190 0"
              />
            </g>
          </svg>
          <span className="plabel">One line at a time ↗</span>
        </div>
        <div className="ptext" ref={text}>
          <span className="eb">From an idea to an illustration</span>
          <h2>
            EVERY DRAWING
            <br />
            HAS A STORY.
          </h2>
          <div className="pnum">0{stage + 1}</div>
          <h3 className="pstage">{current.name.toUpperCase()}</h3>
          <p className="ptxt">{current.text}</p>
          <div className="stages" role="group" aria-label="Drawing stage">
            {drawingStages.map((s, i) => (
              <button
                type="button"
                key={s.name}
                aria-pressed={stage === i}
                onClick={() => control.current.go(i)}
              >
                {s.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- home ---------- */

const headline = ["IMAGINE.", "CHALLENGE.", "DRAW."];

export function Home() {
  const root = useRef<HTMLDivElement>(null);
  const process = useRef<ProcessControl>({
    setStage: () => {},
    setAnimated: () => {},
    go: (i) => process.current.setStage(i),
  });

  const build: Builder = (scope, c, off) => {
    const $ = <T extends Element = HTMLElement>(s: string) => scope.querySelector<T>(s);
    const $$ = <T extends Element = HTMLElement>(s: string) =>
      Array.from(scope.querySelectorAll<T>(s));

    /* hero intro: letters drop in, the brush stroke draws, panels slam down */
    const intro = gsap.timeline({ paused: true, defaults: { ease: "expo.out" } });
    intro
      .from(".rays", { autoAlpha: 0, scale: 1.5, duration: 1.6 }, 0)
      .from(".topline", { y: 16, autoAlpha: 0, duration: 0.6 }, 0)
      .from(
        ".hh .ch",
        {
          yPercent: 120,
          rotation: 12,
          autoAlpha: 0,
          duration: 0.75,
          stagger: 0.028,
          ease: "back.out(1.8)",
        },
        0.1,
      )
      .fromTo(
        ".brush path",
        { strokeDashoffset: 1 },
        { strokeDashoffset: 0, duration: 0.6, ease: "power2.inOut" },
        "-=.35",
      )
      .from(
        [".hdesc", ".hbtns", ".hnote"],
        { y: 24, autoAlpha: 0, duration: 0.7, stagger: 0.08, ease: "power3.out" },
        "-=.4",
      )
      .from(
        ".hp",
        {
          y: 160,
          rotation: "+=22",
          scale: 0.8,
          autoAlpha: 0,
          duration: 1,
          stagger: 0.12,
          ease: "back.out(1.3)",
        },
        0.35,
      )
      .from(".hcall", { scale: 0, rotation: -30, duration: 0.6, ease: "back.out(3)" }, "-=.5")
      .from(
        ".sfx span",
        { scale: 3, rotation: -30, autoAlpha: 0, duration: 0.5, ease: "expo.out" },
        "-=.3",
      )
      .to(".sfx span", { x: 4, duration: 0.05, repeat: 5, yoyo: true, ease: "none" })
      .from(".hbot", { autoAlpha: 0, duration: 0.6 }, "-=.4");
    // Scaled by the same tempo as the preloader, so the two stay in step and the
    // whole opening retunes from one place.
    intro.timeScale(INTRO_TEMPO);

    /* the speech bubble and the SFX keep breathing once the intro has landed */
    const idle = () => {
      gsap.to(".hcall", { y: -9, duration: 1.8, ease: "sine.inOut", yoyo: true, repeat: -1 });
      gsap.to(".sfx span", {
        rotation: "+=4",
        duration: 0.9,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });
    };
    intro.eventCallback("onComplete", idle);
    if (pageIsCovered()) {
      introReady.then(() => intro.play());
    } else {
      // No preloader to wait for: show the hero settled and start the idle loops,
      // since progress(1) does not fire the timeline's onComplete.
      intro.progress(1);
      idle();
    }

    /* hero scroll-out: panels drift apart at different speeds */
    gsap
      .timeline({
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 },
      })
      .to(".hp1", { yPercent: -28 }, 0)
      .to(".hp2", { yPercent: -10 }, 0)
      .to(".hp3", { yPercent: -55 }, 0)
      .to(".sfx", { yPercent: -120, scale: 1.3 }, 0)
      .to(".rays", { rotation: 45 }, 0)
      .to(".hcopy", { y: 80 }, 0);

    /* panels follow the mouse a little, each at its own depth */
    const hero = $(".hero");
    if (c.desk && hero && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      const layers = (
        [
          [".hp1 .hp-in", 26],
          [".hp2 .hp-in", -20],
          [".hp3 .hp-in", 40],
        ] as const
      ).map(([sel, depth]) => ({
        x: gsap.quickTo(sel, "x", { duration: 0.8, ease: "power3" }),
        y: gsap.quickTo(sel, "y", { duration: 0.8, ease: "power3" }),
        depth,
      }));
      const move = (e: PointerEvent) => {
        const r = hero.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        layers.forEach((l) => {
          l.x(nx * l.depth);
          l.y(ny * l.depth);
        });
      };
      hero.addEventListener("pointermove", move);
      off.push(() => hero.removeEventListener("pointermove", move));
    }

    /* tickers speed up, reverse and lean with scroll speed */
    const tracks = $$(".tk-track");
    const loops = tracks.map((t) => {
      const reverse = t.dataset["dir"] === "-1";
      const tween = gsap.fromTo(
        t,
        { xPercent: reverse ? -50 : 0 },
        {
          xPercent: reverse ? 0 : -50,
          duration: Number(t.dataset["dur"]) || 30,
          ease: "none",
          repeat: -1,
        },
      );
      tween.totalTime(tween.duration() * 500);
      return tween;
    });
    const skews = tracks.map((t) => gsap.quickTo(t, "skewX", { duration: 0.4, ease: "power3" }));
    let boost = 0;
    let direction = 1;
    // Skewing a track is a repaint of a very wide element, so only write when the
    // value actually moves. Between scrolls this costs nothing at all.
    let lastScale = 1;
    let lastSkew = 0;
    const tick = () => {
      boost = boost < 0.002 ? 0 : boost * 0.93;
      const scale = direction * (1 + boost);
      if (scale !== lastScale) {
        lastScale = scale;
        loops.forEach((l) => l.timeScale(scale));
      }
      const skew = -direction * Math.min(boost * 3, 12);
      if (skew !== lastSkew) {
        lastSkew = skew;
        skews.forEach((s) => s(skew));
      }
    };
    gsap.ticker.add(tick);
    off.push(() => gsap.ticker.remove(tick));
    ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (s) => {
        direction = s.direction;
        boost = Math.min(Math.abs(s.getVelocity()) / 350, 5);
      },
    });

    syllabusFx(scope, c);

    /* drawing process */
    const vis = $(".pvis");
    if (vis) {
      process.current.setAnimated(true);
      const tl = gsap.timeline({ defaults: { ease: "none" } });
      tl.set(vis.querySelector(".L3"), { autoAlpha: 0 })
        .set(vis, { backgroundColor: "oklch(.89 .006 85)" })
        .fromTo(
          vis.querySelectorAll(".L0 .dw"),
          { strokeDashoffset: 1 },
          { strokeDashoffset: 0, duration: 0.6, stagger: { amount: 0.4 } },
          0,
        )
        .fromTo(vis.querySelector(".L1"), { autoAlpha: 0 }, { autoAlpha: 0.75, duration: 0.15 }, 1)
        .fromTo(
          vis.querySelectorAll(".L1 .dw"),
          { strokeDashoffset: 1 },
          { strokeDashoffset: 0, duration: 0.5, stagger: { amount: 0.2 } },
          1,
        )
        .fromTo(
          vis.querySelectorAll(".hatch line"),
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: 0.1, stagger: { amount: 0.5 } },
          1.3,
        )
        .to(vis.querySelector(".L0"), { autoAlpha: 0.2, duration: 0.4 }, 2)
        .to(vis.querySelector(".L1"), { autoAlpha: 0.25, duration: 0.4 }, 2.2)
        .fromTo(
          vis.querySelectorAll(".L2 .dw"),
          { strokeDashoffset: 1 },
          { strokeDashoffset: 0, duration: 0.6, stagger: { amount: 0.4 } },
          2,
        )
        .to(vis.querySelector(".L3"), { autoAlpha: 1, duration: 0.4 }, 3)
        .to(vis.querySelector(".L0"), { autoAlpha: 0, duration: 0.3 }, 3)
        .to(vis, { backgroundColor: "oklch(.861 .082 164)", duration: 0.5 }, 3)
        .from(
          vis.querySelectorAll(".spark"),
          {
            scale: 0,
            rotation: -90,
            transformOrigin: "50% 50%",
            duration: 0.4,
            stagger: 0.12,
            ease: "back.out(3)",
          },
          3.4,
        );
      if (c.desk && c.tall) {
        // Pinned: scrolling draws the sphere; the buttons jump to each stage.
        const st = ScrollTrigger.create({
          trigger: "#proc",
          start: "center center",
          end: "+=1600",
          pin: true,
          scrub: 0.7,
          animation: tl,
          onUpdate: (s) => process.current.setStage(Math.min(3, Math.floor(s.progress * 4))),
        });
        process.current.go = (i) =>
          scrollToY(st.start + (st.end - st.start) * ((i + 1) / 4 - 0.03));
      } else {
        // Phones: the buttons play each stage in place.
        tl.pause().progress(0.25);
        process.current.go = (i) => {
          process.current.setStage(i);
          tl.tweenTo(i + 1, { duration: 0.9, ease: "power2.inOut" });
        };
      }
      off.push(() => {
        process.current.setAnimated(false);
        process.current.go = (i) => process.current.setStage(i);
      });
    }

    /* gallery: scrolls sideways while the section is pinned */
    const gallery = $(".gal");
    const strip = $(".gal-strip");
    if (gallery && strip) {
      if (c.desk && c.tall) {
        gallery.classList.add("pinx");
        const distance = () =>
          Math.max(0, strip.scrollWidth - (strip.parentElement?.clientWidth ?? 0));
        const slide = gsap.to(strip, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: gallery,
            start: "top top",
            end: () => "+=" + distance(),
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });
        Array.from(strip.children).forEach((item, i) =>
          gsap.from(item, {
            rotation: i % 2 ? 6 : -6,
            scale: 0.86,
            y: i % 2 ? 40 : -30,
            ease: "none",
            scrollTrigger: {
              trigger: item,
              containerAnimation: slide,
              start: "left right",
              end: "center 60%",
              scrub: true,
            },
          }),
        );
        off.push(() => gallery.classList.remove("pinx"));
      } else {
        gsap.from(strip.children, {
          y: 50,
          autoAlpha: 0,
          stagger: 0.1,
          duration: 0.8,
          ease: "expo.out",
          scrollTrigger: { trigger: strip, start: "top 85%", once: true },
        });
      }
    }

    gsap.from(".stats > div", {
      y: 30,
      autoAlpha: 0,
      stagger: 0.1,
      duration: 0.6,
      ease: "back.out(2)",
      scrollTrigger: { trigger: ".stats", start: "top 90%", once: true },
    });
  };

  usePageMotion(root, build);

  const tickerSet = syllabus.map((s) => (
    <span key={s.title}>
      {s.title.toUpperCase()} <b>✦</b>
    </span>
  ));

  return (
    <div className="page" ref={root}>
      <section className="hero">
        <div className="rays" aria-hidden="true" />
        <div className="wrap">
          <div className="topline">
            <span className="dot" />
            Manga &amp; illustration · London &amp; online
          </div>
          <div className="hgrid">
            <div className="hcopy">
              <h1 className="hh" aria-label="Imagine. Challenge. Draw.">
                {headline.map((word) => (
                  <span
                    className={`ln${word === "DRAW." ? " draw" : ""}`}
                    key={word}
                    aria-hidden="true"
                  >
                    {Array.from(word).map((ch, i) => (
                      <span className="ch" key={i}>
                        {ch}
                      </span>
                    ))}
                    {word === "DRAW." && (
                      <svg
                        className="brush"
                        viewBox="0 0 240 20"
                        preserveAspectRatio="none"
                        aria-hidden="true"
                      >
                        <path pathLength={1} d="M4 13C60 5 140 18 236 8" />
                      </svg>
                    )}
                  </span>
                ))}
              </h1>
              <p className="hdesc">
                Manga &amp; illustration classes in London and online.
                <br />
                1-to-1 or in a group, from your first sketch to your own original character.
              </p>
              <div className="row hbtns">
                <BookButton />
                <Link className="btn mag" to="/workshops">
                  See workshops
                  <ArrowUpRight className="ic" aria-hidden="true" />
                </Link>
              </div>
              <div className="hnote">
                You don’t have to be good to begin.
                <ArrowRight
                  className="ic"
                  style={{ width: 26, height: 26, strokeWidth: 1.4 }}
                  aria-hidden="true"
                />
              </div>
            </div>
            <div className="hart">
              <div className="hcall">Your story. Your style.</div>
              <div className="hp hp1">
                <div className="hp-in">
                  <span className="pidx">01 / ENO’S WORLD</span>
                  <Placeholder
                    label="Tea Party, an illustration by Eno"
                    src="/images/artwork/tea-party.webp"
                  />
                </div>
              </div>
              <div className="hp hp2">
                <div className="hp-in">
                  <span className="pidx">02 / A LITTLE IMAGINATION</span>
                  <Placeholder
                    label="Knight and Horse, an illustration by Eno"
                    src="/images/artwork/knight-and-horse.webp"
                    focus="50% 22%"
                  />
                </div>
              </div>
              <div className="sfx" aria-hidden="true">
                <span>LET’S DRAW!</span>
              </div>
              <div className="hp hp3">
                <div className="hp-in">
                  <Placeholder
                    label="The Eno Art Class mascot"
                    src="/images/brand/mascot-avatar.webp"
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="hbot">
            <button
              type="button"
              onClick={() => {
                const target = document.getElementById("chapter-one");
                if (target) scrollToElement(target);
              }}
            >
              <ArrowDown className="ic" aria-hidden="true" />
              Scroll to your next chapter
            </button>
            <span className="chap">Chapter 01 — The beginning</span>
          </div>
        </div>
      </section>

      <div className="tk" aria-label="Class syllabus">
        <div className="tk-track" data-dur="34">
          {[0, 1, 2, 3].map((n) => (
            <span key={n}>{tickerSet}</span>
          ))}
        </div>
      </div>
      <div className="ptk" aria-label="Workshop posters">
        <div className="tk-track" data-dur="60" data-dir="-1">
          {[0, 1, 2, 3].flatMap((n) =>
            posterStrip.map((p) => (
              <div className="pmini" key={`${n}-${p.label}`}>
                <Placeholder label={p.label} src={p.src} />
              </div>
            )),
          )}
        </div>
      </div>

      <section className="sec" id="chapter-one">
        <div className="wrap">
          <SectionHeading
            eyebrow="01 / ENO ART CLASS"
            title="A NEW PAGE. EIGHT POSSIBILITIES."
            note="Read it right to left ↙"
          />
          <Syllabus />
        </div>
      </section>

      <section className="sec band-mint">
        <div className="wrap">
          <SectionHeading
            eyebrow="02 / ENO ART CLASS"
            title="FIND YOUR CLASS."
            link="All class details"
            to="/classes"
          />
          <ClassCards />
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Process control={process} />
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <SectionHeading
            eyebrow="03 / ENO ART CLASS"
            title="DRAW TOGETHER."
            link="All workshops"
            to="/workshops"
          />
          <Workshops />
          <Partners />
        </div>
      </section>

      <div>
        <section className="sec gal">
          <div className="wrap">
            <SectionHeading
              eyebrow="04 / ENO ART CLASS"
              title="INSIDE ENO’S WORLD."
              link="Explore the gallery"
              to="/gallery"
            />
            <Gallery />
          </div>
        </section>
      </div>

      <section className="sec">
        <div className="wrap">
          <SectionHeading
            eyebrow="05 / ENO ART CLASS"
            title="FIVE MINUTES. ENDLESS IDEAS."
            note="Draw anything in 5 minutes!"
          />
          <Students />
        </div>
      </section>

      <section className="sec">
        <div className="wrap meet">
          <div className="portrait" data-float="">
            <Placeholder
              label="The Eno Art Class mascot"
              detail="A portrait of Eno is still to come"
              src="/images/brand/mascot-avatar.webp"
            />
          </div>
          <div>
            <span className="eb">06 / The artist behind the class</span>
            <h2 data-wipe="">HEY, I’M ENO.</h2>
            <span className="hand" style={{ display: "inline-block", marginTop: 12 }}>
              Artist. Teacher. Manga enthusiast.
            </span>
            <p>
              Eno Haro is the artist behind ENO ART CLASS, a London-based manga and illustration
              school. His classes bring people together to imagine, experiment and draw.
              <br />
              <br />
              [Eno’s personal story placeholder]
            </p>
            <div className="stats">
              {["Workshops run", "Students taught", "Partner societies"].map((s) => (
                <div key={s}>
                  <strong>[XX]</strong>
                  <span>{s}</span>
                </div>
              ))}
            </div>
            <Link className="slink" to="/about">
              Meet Eno
              <ArrowUpRight className="ic" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <SectionHeading eyebrow="07 / ENO ART CLASS" title="FROM THE SKETCHBOOKS." />
          <Testimonials />
        </div>
      </section>

      <section className="sec band-lav">
        <div className="wrap collab">
          <div>
            <span className="eb">08 / Let’s make something happen</span>
            <h2 data-wipe="">BRING A MANGA WORKSHOP TO YOUR COMMUNITY.</h2>
            <p>
              University societies, schools, cafés, bars and brands. A shared table, some fresh
              ideas and a workshop made for your people.
            </p>
          </div>
          <Link className="btn btn-ink mag" to="/collaborate">
            Let’s collaborate
            <ArrowUpRight className="ic" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <FAQ />
        </div>
      </section>
      <FinalCTA />
    </div>
  );
}
