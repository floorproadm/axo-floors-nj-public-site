import { useEffect } from "react";
import { Link } from "react-router-dom";
import { trackEvent as trackMetaEvent } from "@/lib/metaTracking";
import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";
import ProjectStrip from "@/components/shared/ProjectStrip";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ArrowRight, Phone, ShieldCheck } from "lucide-react";
import heroBg from "@/assets/axo-refinish-hero.jpg.asset.json";
import crewImg from "@/assets/service-sanding-crew-cropped.jpg";
import { Button } from "@/components/ui/button";
import { REFINISH_FAQS, RefinishFinish, RefinishProblem, RefinishProcess } from "@/components/refinishing/sections";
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

const Eyebrow = ({ children, light }: { children: React.ReactNode; light?: boolean }) => (
  <p className={`font-heading text-xs font-semibold uppercase tracking-[0.22em] ${light ? "text-gold" : "text-gold-warm"}`}>
    <span aria-hidden className="mr-3 inline-block h-px w-8 align-middle bg-gold" />
    {children}
  </p>
);

const primaryBtn =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-gold px-6 py-3 font-heading text-sm font-bold text-navy transition hover:bg-gold-warm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 motion-reduce:transition-none";
const ghostLight =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-primary-foreground/40 px-6 py-3 font-heading text-sm font-semibold text-primary-foreground transition hover:border-gold hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold motion-reduce:transition-none";

const projectPhotos = [
  { src: beforeAfter.url, alt: "Before and after of an AXO Floors kitchen hardwood refinishing project" },
  { src: photo1.url, alt: "Before and after of hardwood flooring beside a curved staircase" },
  { src: photo4.url, alt: "Before and after of worn hardwood flooring beside kitchen cabinets" },
  { src: photo5.url, alt: "Before and after of hardwood flooring in a room with large windows" },
  { src: photo8.url, alt: "Before and after of hardwood flooring through adjoining rooms" },
  { src: photo9.url, alt: "Before and after of hardwood flooring beside a carpeted staircase" },
  { src: photo11.url, alt: "Before and after of worn hardwood flooring in a room with baseboard heating" },
  { src: photo12.url, alt: "Before and after of hardwood flooring beside white doors and a kitchen island" },
  { src: photo13.url, alt: "Before and after of hardwood flooring in a living room with a fireplace" },
  { src: photo14.url, alt: "Before and after of hardwood flooring in an empty room with light green walls and windows" },
];




export default function Refinishing() {
  useEffect(() => {
    trackMetaEvent("ViewContent", { content_name: "refinishing", content_category: "service" });
  }, []);

  return (
    <div className="min-h-screen bg-background font-body text-navy">
      <Header />
      <main>
        {/* 01 HERO */}
        <section className="relative isolate overflow-hidden bg-navy-dark text-primary-foreground">
          <img src={heroBg.url} alt="Herringbone hardwood floor, half refinished in a warm honey tone and half sanded to bare wood" className="absolute inset-0 -z-10 h-full w-full -scale-x-100 object-cover object-center" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-navy-dark/30 md:bg-navy-dark/15" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-dark/90 via-navy-dark/50 to-navy-dark/10 md:to-navy-dark/5" />
          <div className="mx-auto max-w-7xl px-5 pb-16 pt-20 md:px-10 md:pb-24 md:pt-28">
            <div className="max-w-2xl">
              <h1 className="font-heading text-4xl font-bold leading-[1.08] md:text-6xl">
                Bring Your Hardwood Floors <span className="text-gold">Back to Life.</span>
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-primary-foreground/90">
                Scratches, worn finish, or an outdated color? Your hardwood floors may not need to be replaced.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link to="/get-started" className={primaryBtn}>Get My Free Estimate <ArrowRight className="h-4 w-4" aria-hidden /></Link>
                <Link to="/gallery" className={ghostLight}>See Our Work</Link>
              </div>
              <p className="mt-8 text-center font-heading text-xs uppercase tracking-[0.18em] text-primary-foreground/95 drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)] md:text-left">
                Professional craftsmanship. Clear communication. Respect for your home.
              </p>
            </div>
          </div>
        </section>

        {/* 02 IS REFINISHING RIGHT */}
        <RefinishProblem />

        {/* 03 BEFORE & AFTER */}
        <section className="bg-secondary py-16 md:py-24">
          <div className="mx-auto max-w-4xl px-5 md:max-w-7xl md:px-10">
            <Eyebrow>Real Work. Real Results.</Eyebrow>
            <h2 className="mt-5 font-heading text-3xl font-bold md:text-4xl">See the Difference.</h2>
            <p className="mt-6 leading-relaxed text-muted-foreground">A professional refinish can change the look and feel of an entire room.</p>
            <p className="mt-3 leading-relaxed text-muted-foreground">Explore AXO Floors projects, from worn hardwood to renewed surfaces and custom finishes.</p>
            <ProjectStrip photos={projectPhotos} />
            <p className="mt-4 -mx-3 text-center text-[11px] leading-snug text-muted-foreground sm:mx-0">Results depend on the wood's condition, species, and selected finish.</p>
            <div className="mt-6 flex justify-center">
              <Link to="/gallery" className={primaryBtn}>Explore Our Projects <ArrowRight className="h-4 w-4" aria-hidden /></Link>
            </div>
          </div>
        </section>

        {/* 04 PROCESS */}
        <RefinishProcess />

        {/* 05 PROTECTION */}
        <section className="bg-background pb-10 pt-16 md:pb-24 md:pt-24">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:grid-cols-2 md:px-10">
            <div className="order-2 md:order-1">
              <Eyebrow>Your Home Matters</Eyebrow>
              <h2 className="mt-5 font-heading text-3xl font-bold md:text-4xl">Your Home Deserves Respect.</h2>
              <div className="mt-6 space-y-3 leading-relaxed text-muted-foreground">
                <p>A flooring project should improve your home, not create unnecessary stress.</p>
                <p>We prepare the work area, protect nearby surfaces, and use professional dust-collection equipment.</p>
                <p>We also pay close attention to edges, corners, and finishing details.</p>
              </div>
              <p className="mt-6 flex gap-3 rounded-lg border-l-4 border-gold bg-secondary p-5 text-sm leading-relaxed">
                <ShieldCheck className="h-5 w-5 shrink-0 text-gold-warm" aria-hidden />
                No sanding process is completely dust-free, but careful preparation helps keep the work area clean and organized.
              </p>
              <p className="mt-8 text-center font-heading text-sm font-semibold md:text-left">Clean Work Areas. Careful Workmanship. Clear Communication.</p>
            </div>
            <figure className="order-1 overflow-hidden rounded-lg shadow-lg md:order-2">
              <img src={crewImg} alt="AXO Floors team sanding hardwood with professional equipment" loading="lazy" className="aspect-[4/3] w-full object-cover" />
            </figure>
          </div>
        </section>

        {/* 07 COLOR & FINISH */}
        <RefinishFinish />

        {/* 08 FAQ */}
        <section className="bg-secondary py-16 md:py-24">
          <div className="mx-auto max-w-3xl px-5 md:px-10">
            <div className="text-center">
              <p className="font-heading text-xs font-semibold uppercase tracking-[0.22em] text-gold-warm"><span aria-hidden className="mr-3 inline-block h-px w-8 align-middle bg-gold" />Good Questions. Clear Answers.<span aria-hidden className="ml-3 inline-block h-px w-8 align-middle bg-gold" /></p>
              <h2 className="mt-5 font-heading text-3xl font-bold md:text-4xl">What Homeowners Want to Know.</h2>
            </div>
            <Accordion type="single" collapsible className="mt-10 rounded-lg bg-card px-5 shadow-sm md:px-8">
              {REFINISH_FAQS.map(([q, a], i) => (
                <AccordionItem key={q} value={`q${i}`}>
                  <AccordionTrigger className="text-left font-heading text-base font-semibold">{q}</AccordionTrigger>
                  <AccordionContent className="leading-relaxed text-muted-foreground">{a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* 09 FINAL CTA */}
        <section className="bg-navy-dark py-16 text-center text-primary-foreground md:py-24">
          <div className="mx-auto max-w-2xl px-5">
            <p className="font-heading text-xs font-semibold uppercase tracking-[0.22em] text-gold">Let's Get Started</p>
            <h2 className="mt-5 font-heading text-3xl font-bold md:text-5xl">Your Floors Deserve a <span className="text-gold">Second Look.</span></h2>
            <div className="mt-6 space-y-2 leading-relaxed text-primary-foreground/80">
              <p>{"\n"}</p>
              <p className="font-heading font-semibold text-primary-foreground">{"\n"}</p>
              <p>Tell us about your project. We'll help you understand your options and plan the next step.</p>
            </div>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link to="/get-started" className={primaryBtn}>Get My Free Estimate <ArrowRight className="h-4 w-4" aria-hidden /></Link>
              <a href="tel:+17323518653" className={ghostLight}><Phone className="h-4 w-4" aria-hidden /> Call (732) 351-8653</a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
