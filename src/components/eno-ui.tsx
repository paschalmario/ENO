import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { Link } from "@tanstack/react-router";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  ImageIcon,
  Maximize2,
  Plus,
  X,
} from "lucide-react";
import {
  artworkFilters,
  artworks,
  bookingUrl,
  classCards,
  classLocations,
  classTypes,
  courseCertificate,
  courses,
  pastEvents,
  pricing,
  rateFor,
  faqs,
  instagramUrl,
  studentShowcase,
  syllabus,
  workshopFilters,
  workshopFormat,
  workshops,
  type NavPath,
  type Workshop,
} from "@/lib/eno-data";
import { onLightboxChange, openLightbox, type Zoomed } from "@/lib/lightbox";
import { lockScroll, reducedMotion, registerGsap } from "@/lib/motion";

const animate = () => {
  registerGsap();
  return !reducedMotion();
};

/* Runs `fn` whenever `deps` change, but not on the first render. */
function useUpdateEffect(fn: () => void, deps: unknown[]) {
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    fn();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

export function Placeholder({
  label,
  detail = "Original image placeholder",
  className = "",
  src,
  focus,
  zoom = true,
  ...rest
}: {
  label: string;
  detail?: string;
  /** Path to the real image under `public/`, e.g. "/media/class-01.jpg". While
   *  this is absent the labelled placeholder is shown instead, so supplying
   *  original media is the only thing needed to fill a slot. */
  src?: string;
  /** Where to favour the crop, as a CSS object-position, e.g. "50% 25%" to keep
   *  faces in frame on a tall panel. */
  focus?: string;
  /** Set false where the picture already sits inside a button, so we never nest
   *  one interactive element inside another. */
  zoom?: boolean;
} & HTMLAttributes<HTMLDivElement>) {
  if (src)
    return (
      <div className={`ph has-img ${className}`} {...rest}>
        <img
          src={src}
          alt={label}
          loading="lazy"
          decoding="async"
          {...(focus ? { style: { objectPosition: focus } } : {})}
        />
        {zoom && (
          <button
            type="button"
            className="ph-zoom"
            data-cursor="art"
            aria-label={`View ${label} full size`}
            onClick={() => openLightbox(src, label)}
          >
            <Maximize2 className="ic" aria-hidden="true" />
          </button>
        )}
      </div>
    );
  return (
    <div className={`ph ${className}`} role="img" aria-label={`${label} — placeholder`} {...rest}>
      <ImageIcon className="ic" aria-hidden="true" />
      <span>[{label}]</span>
      <small>{detail}</small>
    </div>
  );
}

/* ---------- the lightbox any picture on the site opens into ---------- */

export function Lightbox() {
  const [shown, setShown] = useState<Zoomed>(null);
  useEffect(() => onLightboxChange(setShown), []);
  return (
    <Modal
      open={!!shown}
      onClose={() => setShown(null)}
      label={shown ? `${shown.label}, full size` : "Image"}
      wide
    >
      {shown && (
        <figure className="zoomfig">
          <img src={shown.src} alt={shown.label} />
          <figcaption>{shown.label}</figcaption>
        </figure>
      )}
    </Modal>
  );
}

export function BookButton({ label = "Book a class" }: { label?: string }) {
  return (
    <a
      className="btn btn-mint mag"
      data-cursor="book"
      href={bookingUrl}
      target="_blank"
      rel="noopener noreferrer"
    >
      {label}
      <ArrowUpRight className="ic" aria-hidden="true" />
    </a>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  note,
  link,
  to,
}: {
  eyebrow: string;
  title: string;
  note?: string;
  link?: string;
  to?: NavPath;
}) {
  return (
    <div className="sh">
      <div>
        <span className="eb">{eyebrow}</span>
        <h2 data-wipe="">{title}</h2>
      </div>
      {note && <span className="hand">{note}</span>}
      {to && (
        <Link to={to} className="slink">
          {link}
          <ArrowUpRight className="ic" aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}

export function PageHead({
  eyebrow,
  lines,
  children,
}: {
  eyebrow: string;
  lines: string[];
  children: ReactNode;
}) {
  return (
    <div className="wrap phead">
      <span className="eb">{eyebrow}</span>
      <h1>
        {lines.map((line) => (
          <span className="mk" key={line}>
            <span className="mi">{line}</span>
          </span>
        ))}
      </h1>
      <p>{children}</p>
    </div>
  );
}

/* ---------- modal (rendered into <body> so pinned or tilted sections can't trap it) ---------- */

export function Modal({
  open,
  onClose,
  label,
  wide = false,
  children,
}: {
  open: boolean;
  onClose: () => void;
  label: string;
  wide?: boolean;
  children: ReactNode;
}) {
  const [mounted, setMounted] = useState(false);
  const overlay = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  useEffect(() => setMounted(true), []);
  useEffect(() => {
    if (!open) return;
    const lastFocus = document.activeElement as HTMLElement | null;
    lockScroll(true);
    close.current?.focus();
    if (animate()) {
      gsap.fromTo(overlay.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.25 });
      gsap.fromTo(
        panel.current,
        { y: 60, scale: 0.92, rotation: -2, autoAlpha: 0 },
        { y: 0, scale: 1, rotation: 0, autoAlpha: 1, duration: 0.65, ease: "back.out(1.6)" },
      );
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCloseRef.current();
      if (e.key !== "Tab" || !panel.current) return;
      const focusable = Array.from(
        panel.current.querySelectorAll<HTMLElement>("button, a[href], input, textarea"),
      ).filter((el) => el.offsetParent);
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) return;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      lockScroll(false);
      lastFocus?.focus?.();
    };
  }, [open]);
  if (!mounted || !open) return null;
  return createPortal(
    <div
      className="ov"
      ref={overlay}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`modal${wide ? " lb" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        ref={panel}
        data-lenis-prevent=""
      >
        <button className="mclose" type="button" ref={close} aria-label="Close" onClick={onClose}>
          <X className="ic" aria-hidden="true" />
        </button>
        {children}
      </div>
    </div>,
    document.body,
  );
}

/* ---------- syllabus ---------- */

export function Syllabus() {
  return (
    <div className="syl">
      {syllabus.map((s, i) => (
        <article className="syl-p" key={s.title}>
          <span className="tag">0{i + 1}</span>
          <Placeholder label={`${s.title} artwork`} />
          <div className="syl-c">
            <h3>{s.title.toUpperCase()}</h3>
            <p>{s.description}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

/* ---------- classes ---------- */

function Segmented({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: readonly string[];
  value: string;
  onChange: (v: string) => void;
}) {
  const root = useRef<HTMLDivElement>(null);
  const pill = useRef<HTMLElement>(null);
  const [ready, setReady] = useState(false);
  const place = useCallback((smooth: boolean) => {
    const button = root.current?.querySelector<HTMLElement>("button.on");
    if (!button || !pill.current || !button.offsetWidth) return;
    const to = { x: button.offsetLeft, width: button.offsetWidth };
    if (smooth && animate())
      gsap.to(pill.current, { ...to, duration: 0.45, ease: "back.out(1.6)" });
    else gsap.set(pill.current, to);
    setReady(true);
  }, []);
  useEffect(() => {
    place(false);
    const onResize = () => place(false);
    window.addEventListener("resize", onResize);
    document.fonts?.ready.then(onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [place]);
  useUpdateEffect(() => place(true), [value]);
  return (
    <div className={`seg${ready ? " pilled" : ""}`} role="group" aria-label={label} ref={root}>
      <i className="pill" ref={pill} aria-hidden="true" />
      {options.map((o) => (
        <button
          type="button"
          key={o}
          className={value === o ? "on" : ""}
          aria-pressed={value === o}
          onClick={() => onChange(o)}
        >
          {o}
        </button>
      ))}
    </div>
  );
}

export function ClassCards() {
  const [type, setType] = useState<string>(classTypes[0]);
  const [location, setLocation] = useState<string>(classLocations[0]);
  const grid = useRef<HTMLDivElement>(null);
  useUpdateEffect(() => {
    if (grid.current && animate())
      gsap.from(grid.current.children, {
        y: 26,
        rotation: 1.5,
        autoAlpha: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: "back.out(1.7)",
      });
  }, [type, location]);
  return (
    <>
      <div className="cls-ctrl">
        <Segmented label="Class size" options={classTypes} value={type} onChange={setType} />
        <Segmented
          label="Class location"
          options={classLocations}
          value={location}
          onChange={setLocation}
        />
      </div>
      <div className="cls-grid" ref={grid}>
        {classCards.map((card, i) => {
          const rate = rateFor(type, location);
          return (
            <div className="ccard" key={card.title} data-rv={i ? 2 : -2}>
              <span className="eb">
                {type} · {location === "Online" ? "Online" : "London"} · {card.tag}
              </span>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
              <ul>
                {card.topics.map((t) => (
                  <li key={t}>
                    <Check className="ic" aria-hidden="true" />
                    {t}
                  </li>
                ))}
              </ul>
              <div className="cmeta">
                <span>
                  <strong>{rate?.monthly}</strong>per month
                </span>
                <span>
                  {rate?.session} per session
                  <br />
                  {type === "Group" ? "Small group learning" : "Personal guidance"}
                </span>
              </div>
              <BookButton label="Book via form" />
            </div>
          );
        })}
      </div>
    </>
  );
}

/* ---------- filters ---------- */

function Filters({
  options,
  value,
  onChange,
  label,
}: {
  options: string[];
  value: string;
  onChange: (v: string) => void;
  label: string;
}) {
  return (
    <div className="filters" role="group" aria-label={label}>
      {options.map((o) => (
        <button
          type="button"
          key={o}
          className={value === o ? "on" : ""}
          aria-pressed={value === o}
          onClick={() => onChange(o)}
        >
          {o}
        </button>
      ))}
    </div>
  );
}

// Cards that arrive after a filter change pop in with a slight tilt.
function popIn(container: HTMLElement | null) {
  if (!container || !animate()) return;
  gsap.fromTo(
    container.children,
    { autoAlpha: 0, scale: 0.9, y: 30, rotation: (i: number) => (i % 2 ? 3 : -3) },
    {
      autoAlpha: 1,
      scale: 1,
      y: 0,
      rotation: 0,
      duration: 0.6,
      stagger: 0.07,
      ease: "back.out(1.5)",
    },
  );
  ScrollTrigger.refresh();
}

/* ---------- workshops ---------- */

export function Workshops({ grid = false }: { grid?: boolean }) {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState<Workshop | null>(null);
  const list = useRef<HTMLDivElement>(null);
  const items = workshops
    .map((w, i) => ({ w, i }))
    .filter(({ w }) => filter === "All" || w.category === filter);
  useUpdateEffect(() => popIn(list.current), [filter]);
  const step = (dir: number) => {
    const strip = list.current;
    const card = strip?.querySelector<HTMLElement>(".poster");
    if (strip && card)
      strip.scrollBy({
        left: dir * (card.offsetWidth + 22),
        behavior: reducedMotion() ? "auto" : "smooth",
      });
  };
  return (
    <>
      {grid && (
        <Filters
          label="Filter workshops"
          options={workshopFilters}
          value={filter}
          onChange={setFilter}
        />
      )}
      <div className={grid ? "ws-grid" : "ws-strip"} ref={list} aria-label="Workshops">
        {items.map(({ w, i }) => (
          <article className="poster" key={w.title} data-rv={i % 2 ? 5 : -5}>
            <Placeholder label={`${w.title} poster`} />
            <div className="pinfo">
              <span className="eb">
                {w.category} / 0{i + 1}
              </span>
              <h3>{w.title}</h3>
              <p>[Date placeholder] · [Venue placeholder]</p>
              <button className="btn" type="button" onClick={() => setSelected(w)}>
                Explore workshop
                <ArrowUpRight className="ic" aria-hidden="true" />
              </button>
            </div>
          </article>
        ))}
      </div>
      {!grid && (
        <div className="snav">
          <button
            className="btn ib"
            type="button"
            aria-label="Previous workshops"
            onClick={() => step(-1)}
          >
            <ChevronLeft className="ic" aria-hidden="true" />
          </button>
          <button
            className="btn ib"
            type="button"
            aria-label="Next workshops"
            onClick={() => step(1)}
          >
            <ChevronRight className="ic" aria-hidden="true" />
          </button>
        </div>
      )}
      <Modal
        open={!!selected}
        onClose={() => setSelected(null)}
        label={selected?.title ?? "Workshop"}
      >
        {selected && (
          <>
            <Placeholder label={`${selected.title} poster`} />
            <h2>{selected.title}</h2>
            <p>{selected.description}</p>
            <p className="mfacts">
              Date: [placeholder]
              <br />
              Venue: [placeholder]
              <br />
              Host society: [placeholder]
              <br />
              Format: {workshopFormat(selected)}
            </p>
            <BookButton label="Enquire via form" />
          </>
        )}
      </Modal>
    </>
  );
}

export function Partners() {
  return (
    <div className="partners">
      <p>Run with university anime &amp; manga societies across London.</p>
      <div className="pnames">
        <span>[PARTNER SOCIETY]</span>
        <span>[PARTNER SOCIETY]</span>
        <span>[PARTNER SOCIETY]</span>
      </div>
    </div>
  );
}

/* ---------- gallery ---------- */

export function Gallery({ grid = false }: { grid?: boolean }) {
  const [filter, setFilter] = useState("All");
  const [open, setOpen] = useState<number | null>(null);
  const list = useRef<HTMLDivElement>(null);
  const art = useRef<HTMLDivElement>(null);
  const items = artworks.filter((a) => filter === "All" || a.category === filter);
  const current = open === null ? undefined : items[open];
  const step = useCallback(
    (dir: number) => setOpen((v) => (v === null ? null : (v + dir + items.length) % items.length)),
    [items.length],
  );
  useUpdateEffect(() => popIn(list.current), [filter]);
  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, step]);
  const dir = useRef(1);
  useUpdateEffect(() => {
    if (open !== null && art.current && animate())
      gsap.fromTo(
        art.current,
        { x: dir.current * 60, autoAlpha: 0, rotation: dir.current * 2 },
        { x: 0, autoAlpha: 1, rotation: 0, duration: 0.5, ease: "expo.out" },
      );
  }, [open]);
  const go = (d: number) => {
    dir.current = d;
    step(d);
  };
  return (
    <>
      {grid && (
        <Filters
          label="Filter artwork"
          options={artworkFilters}
          value={filter}
          onChange={(v) => {
            setFilter(v);
            setOpen(null);
          }}
        />
      )}
      <div className={grid ? "art-grid" : "gal-strip"} ref={list}>
        {items.map((a, i) => (
          <button
            type="button"
            className="gi"
            key={a.title}
            data-cursor="art"
            {...(grid ? { "data-rv": i % 2 ? 3 : -3 } : {})}
            onClick={() => setOpen(i)}
          >
            <Placeholder label={a.title} src={a.src} zoom={false} />
            <span className="gcap">
              <span>{a.title}</span>
              <span>
                {a.medium}
                <ArrowUpRight className="ic" aria-hidden="true" />
              </span>
            </span>
          </button>
        ))}
      </div>
      <Modal
        open={!!current}
        onClose={() => setOpen(null)}
        label={current?.title ?? "Artwork"}
        wide
      >
        {current && (
          <>
            <div ref={art}>
              <Placeholder label={current.title} src={current.src} zoom={false} />
            </div>
            <div className="lbrow">
              <div>
                <h2>{current.title}</h2>
                <p>{current.medium}</p>
              </div>
              <div className="lbnav">
                <button
                  className="btn ib"
                  type="button"
                  aria-label="Previous artwork"
                  onClick={() => go(-1)}
                >
                  <ChevronLeft className="ic" aria-hidden="true" />
                </button>
                <button
                  className="btn ib"
                  type="button"
                  aria-label="Next artwork"
                  onClick={() => go(1)}
                >
                  <ChevronRight className="ic" aria-hidden="true" />
                </button>
              </div>
            </div>
          </>
        )}
      </Modal>
    </>
  );
}

/* ---------- five-minute drawings ---------- */

export function Students() {
  const [flipped, setFlipped] = useState<number[]>([]);
  return (
    <div className="stus">
      {studentShowcase.map((s, i) => {
        const on = flipped.includes(i);
        return (
          <div className={`stu${on ? " on" : ""}`} key={s.caption} data-rv={i % 2 ? -4 : 4}>
            <button
              type="button"
              className="stu-flip"
              aria-pressed={on}
              aria-label={`${s.caption}: flip between the drawing and the class it came from`}
              onClick={() => setFlipped((v) => (on ? v.filter((n) => n !== i) : [...v, i]))}
            >
              <span className="stu-in">
                <span className="stu-f">
                  <Placeholder
                    label={s.caption}
                    detail="Draw anything in 5 minutes"
                    src={s.drawing}
                    zoom={false}
                  />
                </span>
                <span className="stu-b">
                  <Placeholder
                    label="In the room"
                    detail="Where it was drawn"
                    src={s.moment}
                    zoom={false}
                  />
                </span>
              </span>
            </button>
            {/* The card flips on hover as well as on click, so this always opens the
                drawing rather than whichever face happens to be showing. */}
            <button
              type="button"
              className="stu-zoom"
              data-cursor="art"
              aria-label={`View the drawing ${s.caption} full size`}
              onClick={() => openLightbox(s.drawing, s.caption)}
            >
              <Maximize2 className="ic" aria-hidden="true" />
            </button>
          </div>
        );
      })}
    </div>
  );
}

/* ---------- courses, pricing and past events ---------- */

export function Courses() {
  return (
    <div className="courses">
      {courses.map((course, i) => (
        <article className="course" key={course.slug} data-rv={i % 2 ? 2 : -2}>
          <header className="course-top">
            <div>
              <span className="tag">{course.level}</span>
              <h3>{course.title}</h3>
              <p>{course.summary}</p>
            </div>
            <span className="course-len">{course.length}</span>
          </header>
          <ol className="course-months">
            {course.outline.map((m) => (
              <li key={m.month}>
                <span className="cm-no">
                  Month {m.month}
                  <em>{m.theme}</em>
                </span>
                <ul>
                  {m.topics.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
          <p className="course-cert">{courseCertificate}</p>
        </article>
      ))}
    </div>
  );
}

export function Pricing() {
  return (
    <div className="pricing">
      <p className="price-note">{pricing.note}</p>
      <div className="plans">
        {pricing.plans.map((plan) => (
          <div
            className={`plan${"featured" in plan && plan.featured ? " featured" : ""}`}
            key={plan.type}
            data-rv={0}
          >
            <h3>{plan.type}</h3>
            <p className="plan-blurb">{plan.blurb}</p>
            {plan.rates.map((rate) => (
              <div className="rate" key={rate.location}>
                <span className="rate-where">{rate.location}</span>
                <strong>
                  {rate.monthly}
                  <small>/ month</small>
                </strong>
                <span className="rate-session">{rate.session} per session</span>
              </div>
            ))}
          </div>
        ))}
      </div>
      <ul className="includes">
        {pricing.includes.map((item) => (
          <li key={item}>
            <Check className="ic" aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function PastEvents() {
  return (
    <div className="events">
      {pastEvents.map((event) => (
        <article className="event" key={event.title} data-rv={-2}>
          <div className="event-poster">
            <Placeholder label={`${event.title} poster`} className="contain" src={event.poster} />
          </div>
          <div className="event-body">
            <span className="tag">Past event</span>
            <h3>{event.title}</h3>
            <p className="event-with">with {event.partner}</p>
            <p>{event.description}</p>
            <dl className="event-meta">
              <div>
                <dt>Date</dt>
                <dd>{event.date}</dd>
              </div>
              <div>
                <dt>Time</dt>
                <dd>{event.time}</dd>
              </div>
              <div>
                <dt>Where</dt>
                <dd>{event.venue}</dd>
              </div>
              <div>
                <dt>Entry</dt>
                <dd>{event.price}</dd>
              </div>
            </dl>
          </div>
        </article>
      ))}
    </div>
  );
}

/* ---------- testimonials ---------- */

export function Testimonials() {
  const [slide, setSlide] = useState(0);
  const grid = useRef<HTMLDivElement>(null);
  const dir = useRef(1);
  useUpdateEffect(() => {
    if (grid.current && animate())
      gsap.from(grid.current.children, {
        x: dir.current * 40,
        autoAlpha: 0,
        duration: 0.5,
        stagger: 0.06,
        ease: "expo.out",
      });
  }, [slide]);
  const go = (d: number) => {
    dir.current = d;
    setSlide((v) => (v + d + 6) % 6);
  };
  return (
    <>
      <div className="quotes" ref={grid}>
        {[0, 1, 2].map((i) => (
          <blockquote className="quote" key={i} data-rv={0}>
            <div className="qm">“</div>
            <p>[Replace with a real student quote]</p>
            <small>[Student name placeholder] · 0{((slide + i) % 6) + 1}</small>
          </blockquote>
        ))}
      </div>
      <div className="qnav">
        <button
          className="btn ib"
          type="button"
          aria-label="Previous testimonials"
          onClick={() => go(-1)}
        >
          <ChevronLeft className="ic" aria-hidden="true" />
        </button>
        <button
          className="btn ib"
          type="button"
          aria-label="Next testimonials"
          onClick={() => go(1)}
        >
          <ChevronRight className="ic" aria-hidden="true" />
        </button>
      </div>
    </>
  );
}

/* ---------- FAQ ---------- */

function FaqItem({
  question,
  answer,
  open,
  onToggle,
}: {
  question: string;
  answer: string;
  open: boolean;
  onToggle: () => void;
}) {
  const body = useRef<HTMLDivElement>(null);
  const icon = useRef<SVGSVGElement>(null);
  useUpdateEffect(() => {
    if (!body.current) return;
    if (!animate()) {
      body.current.style.height = open ? "auto" : "0px";
      return;
    }
    gsap.to(body.current, {
      height: open ? "auto" : 0,
      duration: 0.45,
      ease: "power3.inOut",
      onComplete: () => ScrollTrigger.refresh(),
    });
    gsap.to(icon.current, { rotation: open ? 45 : 0, duration: 0.35, ease: "back.out(2)" });
  }, [open]);
  return (
    <div className="faq-i">
      <button type="button" className="faq-q" aria-expanded={open} onClick={onToggle}>
        {question}
        <Plus className="ic" aria-hidden="true" ref={icon} />
      </button>
      <div className="faq-a" ref={body}>
        <p>{answer}</p>
      </div>
    </div>
  );
}

export function FAQ() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="faq">
      <span className="eb">A little less mystery</span>
      <h2 data-wipe="">GOOD QUESTIONS.</h2>
      {faqs.map(([q, a], i) => (
        <FaqItem
          key={q}
          question={q}
          answer={a}
          open={open === i}
          onToggle={() => setOpen(open === i ? null : i)}
        />
      ))}
    </div>
  );
}

/* ---------- closing call to action ---------- */

export function FinalCTA() {
  return (
    <section className="cta wrap">
      <div className="burst" aria-hidden="true" />
      <span className="eb" style={{ position: "relative" }}>
        Your next chapter starts here
      </span>
      <div className="bubble">
        <h2>OPEN FOR INTAKE!</h2>
      </div>
      <div className="row">
        <BookButton />
        <a className="btn mag" href={instagramUrl} target="_blank" rel="noopener noreferrer">
          DM on Instagram
          <ArrowUpRight className="ic" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
