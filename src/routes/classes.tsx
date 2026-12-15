import { useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { usePageMotion } from "@/hooks/use-eno-motion";
import { pageHead } from "@/lib/eno-data";
import { syllabusFx } from "@/lib/motion";
import {
  ClassCards,
  Courses,
  FAQ,
  FinalCTA,
  PageHead,
  Pricing,
  SectionHeading,
  Syllabus,
} from "@/components/eno-ui";

export const Route = createFileRoute("/classes")({
  head: () =>
    pageHead(
      "Manga & illustration classes",
      "Explore 1-to-1 and small-group manga classes, online or in London, with Eno Haro.",
    ),
  component: Classes,
});

function Classes() {
  const root = useRef<HTMLDivElement>(null);
  usePageMotion(root, (scope, c) => syllabusFx(scope, c));
  return (
    <div className="page" ref={root}>
      <PageHead eyebrow="Your next chapter" lines={["MAKE YOUR MARK."]}>
        Manga &amp; illustration classes for your first sketch, your next character and everything
        in between. Personal guidance. Practical exercises. Space to find your own style.
      </PageHead>
      <section className="sec band-mint">
        <div className="wrap">
          <ClassCards />
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <SectionHeading
            eyebrow="01 / ENO ART CLASS"
            title="WHAT’S IN YOUR SKETCHBOOK?"
            note="A whole world of possibilities."
          />
          <Syllabus />
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <SectionHeading
            eyebrow="02 / ENO ART CLASS"
            title="THREE COURSES. SIX MONTHS EACH."
            note="Start anywhere — then keep going."
          />
          <Courses />
        </div>
      </section>
      <section className="sec band-lav">
        <div className="wrap">
          <SectionHeading
            eyebrow="03 / ENO ART CLASS"
            title="PRICING & CLASS OPTIONS."
            note="Ready to start drawing??"
          />
          <Pricing />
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
