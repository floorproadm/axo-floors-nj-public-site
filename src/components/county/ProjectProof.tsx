import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import ProjectStrip from "@/components/shared/ProjectStrip";
import { Eyebrow, primaryBtn } from "./ui";
import beforeAfter from "@/assets/before-after-kitchen-refinish.png.asset.json";
import photo1 from "@/assets/refinish-project-1-2.png.asset.json";
import photo4 from "@/assets/refinish-project-4-2.png.asset.json";
import photo5 from "@/assets/refinish-project-5.png.asset.json";
import photo8 from "@/assets/refinish-project-8.png.asset.json";
import photo9 from "@/assets/refinish-project-9.png.asset.json";
import photo11 from "@/assets/refinish-project-11.png.asset.json";
import photo12 from "@/assets/refinish-project-12.png.asset.json";
import photo13 from "@/assets/refinish-project-13.png.asset.json";
import photo14 from "@/assets/refinish-project-14.png.asset.json";

export const PROJECT_PHOTOS = [
  {
    src: beforeAfter.url,
    alt: "Before and after of an AXO Floors kitchen hardwood refinishing project",
  },
  { src: photo1.url, alt: "Before and after of hardwood flooring beside a curved staircase" },
  { src: photo4.url, alt: "Before and after of worn hardwood flooring beside kitchen cabinets" },
  { src: photo5.url, alt: "Before and after of hardwood flooring in a room with large windows" },
  { src: photo8.url, alt: "Before and after of hardwood flooring through adjoining rooms" },
  { src: photo9.url, alt: "Before and after of hardwood flooring beside a carpeted staircase" },
  {
    src: photo11.url,
    alt: "Before and after of worn hardwood flooring in a room with baseboard heating",
  },
  {
    src: photo12.url,
    alt: "Before and after of hardwood flooring beside white doors and a kitchen island",
  },
  {
    src: photo13.url,
    alt: "Before and after of hardwood flooring in a living room with a fireplace",
  },
  {
    src: photo14.url,
    alt: "Before and after of hardwood flooring in an empty room with light green walls and windows",
  },
];

/** "See the Difference." before-and-after strip (same photos as /refinishing). Anchor: #work. */
export default function ProjectProof() {
  return (
    <section id="work" className="scroll-mt-24 bg-secondary py-16 md:py-24">
      <div className="mx-auto max-w-4xl px-5 md:max-w-7xl md:px-10">
        <Eyebrow>Real Work. Real Results.</Eyebrow>
        <h2 className="mt-5 font-heading text-3xl font-bold md:text-4xl">See the Difference.</h2>
        <p className="mt-6 leading-relaxed text-muted-foreground">
          A professional refinish can change the look and feel of an entire room.
        </p>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          Explore AXO Floors projects, from worn hardwood to renewed surfaces and custom finishes.
        </p>
        <ProjectStrip photos={PROJECT_PHOTOS} />
        <p className="mt-4 -mx-3 text-center text-[11px] leading-snug text-muted-foreground sm:mx-0">
          Results depend on the wood's condition, species, and selected finish.
        </p>
        <div className="mt-6 flex justify-center">
          <Link to="/gallery" className={primaryBtn}>
            Explore Our Projects <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
