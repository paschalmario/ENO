import { useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { usePageMotion } from "@/hooks/use-eno-motion";
import { pageHead } from "@/lib/eno-data";
import {
  FinalCTA,
  PageHead,
  Partners,
  PastEvents,
  SectionHeading,
  Workshops,
} from "@/components/eno-ui";

export const Route = createFileRoute("/workshops")({
  head: () =>
    pageHead(
      "Workshops & events",
      "Discover beginner-friendly manga workshops, Discord drawing sessions and Manga Sip & Sketch with Eno Haro.",
    ),
  component: WorkshopPage,
});

function WorkshopPage() {
  const root = useRef<HTMLDivElement>(null);
  usePageMotion(root);
  return (
    <div className="page" ref={root}>
      <PageHead eyebrow="Pencils out. People together." lines={["DRAW TOGETHER."]}>
        Character design, expressive faces and your own original characters. Friendly groups, live
        demonstrations and plenty of time to draw. Traditional or digital — there’s a place for you.
      </PageHead>
      <section className="sec" style={{ paddingTop: 20 }}>
        <div className="wrap">
          <h2 style={{ fontSize: 34, marginBottom: 10 }}>WHAT WE RUN</h2>
          <p style={{ color: "var(--mute)", marginBottom: 26, fontSize: 14 }}>
            Get in touch for upcoming dates.
          </p>
          <Workshops grid />
          <Partners />
        </div>
      </section>
      <section className="sec band-mint">
        <div className="wrap">
          <SectionHeading eyebrow="Already happened" title="RECENTLY, AT A SOCIETY NEAR YOU." />
          <PastEvents />
        </div>
      </section>
      <FinalCTA />
    </div>
  );
}
