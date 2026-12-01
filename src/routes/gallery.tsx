import { useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { usePageMotion } from "@/hooks/use-eno-motion";
import { pageHead } from "@/lib/eno-data";
import { FinalCTA, Gallery, PageHead } from "@/components/eno-ui";

export const Route = createFileRoute("/gallery")({
  head: () =>
    pageHead(
      "The sketchbook gallery",
      "Explore Eno Haro’s illustrations, student drawings and moments from ENO ART CLASS workshops.",
    ),
  component: GalleryPage,
});

function GalleryPage() {
  const root = useRef<HTMLDivElement>(null);
  usePageMotion(root);
  return (
    <div className="page" ref={root}>
      <PageHead eyebrow="From our sketchbooks" lines={["IMAGINATION,", "IN INK."]}>
        Eno’s illustrations. Your original characters. Little moments around the drawing table.
        Every page starts somewhere.
      </PageHead>
      <section className="sec" style={{ paddingTop: 20 }}>
        <div className="wrap">
          <Gallery grid />
        </div>
      </section>
      <FinalCTA />
    </div>
  );
}
