import { useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { usePageMotion } from "@/hooks/use-eno-motion";
import { pageHead } from "@/lib/eno-data";
import { FinalCTA, PageHead, Partners, Workshops } from "@/components/eno-ui";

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
          <h2 style={{ fontSize: 34, marginBottom: 10 }}>UPCOMING &amp; PAST WORKSHOPS</h2>
          <p style={{ color: "var(--mute)", marginBottom: 26, fontSize: 14 }}>
            [Workshop dates and upcoming / past status placeholders]
          </p>
          <Workshops grid />
          <Partners />
        </div>
      </section>
      <FinalCTA />
    </div>
  );
}
