import { useRef, useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import gsap from "gsap";
import { ArrowUpRight } from "lucide-react";
import { usePageMotion } from "@/hooks/use-eno-motion";
import { enquirySchema, instagramUrl, pageHead } from "@/lib/eno-data";
import { submitEnquiry } from "@/lib/enquiries.functions";
import { reducedMotion } from "@/lib/motion";
import { PageHead, Placeholder } from "@/components/eno-ui";

export const Route = createFileRoute("/collaborate")({
  head: () =>
    pageHead(
      "Collaborate with Eno",
      "Bring a manga workshop to your university society, school, café, bar or brand. Send a collaboration enquiry to ENO ART CLASS.",
    ),
  component: Collaborate,
});

function Collaborate() {
  const root = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const [sent, setSent] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  usePageMotion(root);

  const shake = () => {
    if (box.current && !reducedMotion())
      gsap.fromTo(box.current, { x: -8 }, { x: 0, duration: 0.5, ease: "elastic.out(1,.3)" });
  };

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const parsed = enquirySchema.safeParse(Object.fromEntries(new FormData(e.currentTarget)));
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please check your details.");
      shake();
      return;
    }
    setPending(true);
    try {
      await submitEnquiry({ data: parsed.data });
      setSent(true);
      requestAnimationFrame(() => {
        if (box.current && !reducedMotion())
          gsap.from(box.current.querySelectorAll(".fdone > *"), {
            y: 24,
            autoAlpha: 0,
            stagger: 0.08,
            duration: 0.6,
            ease: "back.out(1.6)",
          });
      });
    } catch {
      setError("Your enquiry could not be saved. Please try again or DM Eno on Instagram.");
      shake();
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="page" ref={root}>
      <PageHead eyebrow="Let’s make something happen" lines={["GOOD IDEAS.", "GREAT COMPANY."]}>
        Bring a manga workshop to your community. A university society, school, café, bar or brand —
        let’s make a drawing session that feels right for your people.
      </PageHead>
      <section className="sec band-lav">
        <div className="wrap enq">
          <div>
            <span className="eb">A workshop with a manga soul</span>
            <h2 data-wipe="">WHAT’S ON THE TABLE?</h2>
            <p>
              Character design. Expressions and poses. Confident line art. Original characters and
              plenty of practical drawing time.
            </p>
            <ul>
              <li>Live demonstrations and friendly guidance</li>
              <li>Traditional and digital drawing</li>
              <li>Beginner-friendly exercises</li>
              <li>In person in London, online on Discord, or a social sketch night</li>
            </ul>
            <p>Dates, venue, group size and workshop details are arranged with Eno.</p>
            <a
              className="slink"
              style={{ marginTop: 24 }}
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              DM for enquiry / collaboration
              <ArrowUpRight className="ic" aria-hidden="true" />
            </a>
          </div>
          <div className="form" ref={box} data-rv={2}>
            {sent ? (
              <div className="fdone">
                <h2>IDEA RECEIVED!</h2>
                <p>
                  Your collaboration enquiry has been saved for Eno. Thanks for sharing a little
                  imagination.
                </p>
                <Placeholder
                  label="The Eno Art Class mascot"
                  className="contain"
                  src="/images/brand/mascot-sticker.webp"
                />
                <button
                  className="btn mag"
                  type="button"
                  style={{ marginTop: 22 }}
                  onClick={() => setSent(false)}
                >
                  Send another idea
                  <ArrowUpRight className="ic" aria-hidden="true" />
                </button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate>
                <h2>LET’S COLLABORATE.</h2>
                <label htmlFor="name">Your name</label>
                <input id="name" name="name" required maxLength={100} autoComplete="name" />
                <label htmlFor="organisation">Organisation</label>
                <input
                  id="organisation"
                  name="organisation"
                  required
                  maxLength={160}
                  autoComplete="organization"
                />
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  maxLength={255}
                  autoComplete="email"
                />
                <label htmlFor="idea">What’s your idea?</label>
                <textarea id="idea" name="idea" required maxLength={2000} />
                <div hidden>
                  <label htmlFor="website">Website</label>
                  <input id="website" name="website" tabIndex={-1} autoComplete="off" />
                </div>
                {error && (
                  <p role="alert" className="ferr">
                    {error}
                  </p>
                )}
                <button className="btn btn-mint mag" type="submit" disabled={pending}>
                  {pending ? "Sending your idea…" : "Send your idea"}
                  <ArrowUpRight className="ic" aria-hidden="true" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
