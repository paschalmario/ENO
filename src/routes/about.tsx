import { useRef } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { usePageMotion } from "@/hooks/use-eno-motion";
import { classMoments, enoInstagramUrl, pageHead } from "@/lib/eno-data";
import { FinalCTA, PageHead, Placeholder } from "@/components/eno-ui";

export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "Meet Eno Haro",
      "Meet the London-based artist and teacher behind ENO ART CLASS and discover his manga and illustration teaching approach.",
    ),
  component: About,
});

function About() {
  const root = useRef<HTMLDivElement>(null);
  usePageMotion(root);
  return (
    <div className="page" ref={root}>
      <PageHead eyebrow="The artist behind the class" lines={["HEY, I’M ENO."]}>
        Artist. Teacher. Manga enthusiast. Bringing imagination to the page, and people to the
        drawing table.
      </PageHead>
      <section className="sec" style={{ paddingTop: 20 }}>
        <div className="wrap">
          <div className="story">
            <Placeholder
              label="The Eno Art Class mascot"
              detail="A portrait of Eno is still to come"
              src="/images/brand/mascot-avatar.webp"
              data-float=""
            />
            <div>
              <span className="eb">Imagine • Challenge • Draw</span>
              <h2 data-wipe="">
                A LITTLE IMAGINATION.
                <br />A LOT OF POSSIBILITY.
              </h2>
              <p>
                Eno Haro runs ENO ART CLASS, a manga and illustration school based in London. He
                teaches online and in person, through 1-to-1 sessions, small classes and workshops
                with anime and manga societies.
              </p>
              <p>[Eno’s personal story and artist biography placeholder]</p>
              <a className="slink" href={enoInstagramUrl} target="_blank" rel="noopener noreferrer">
                Eno’s personal artwork @enoharo
                <ArrowUpRight className="ic" aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="story rev mt">
            <div>
              <h2 data-wipe="">
                YOUR STYLE.
                <br />
                YOUR PACE.
              </h2>
              <p>
                Build your skills through practical drawing exercises. Explore traditional tools —
                pencil and fineliners — or draw digitally with an iPad and Clip Studio Paint.
              </p>
              <p>
                Workshops include live demos from an overhead camera, with space to experiment and
                bring your own ideas to life.
              </p>
              <Link className="btn btn-mint mag" to="/classes">
                Find your class
                <ArrowUpRight className="ic" aria-hidden="true" />
              </Link>
            </div>
            <Placeholder
              label="Eno teaching a live demo, projected on the big screen"
              src="/images/class-photos/live-demo-projected.webp"
              data-float=""
            />
          </div>
          <div className="photos">
            {classMoments.map((m, i) => (
              <Placeholder key={m.src} label={m.label} src={m.src} data-rv={[-4, 3, -2][i] ?? 0} />
            ))}
          </div>
        </div>
      </section>
      <FinalCTA />
    </div>
  );
}
