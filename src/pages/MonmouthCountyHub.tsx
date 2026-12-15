import { Link } from "react-router-dom";
import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";
import ProjectStrip from "@/components/shared/ProjectStrip";
import ServicesShowcase from "@/components/county/ServicesShowcase";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ArrowRight, Check, MapPin, MessageSquare, Phone, ShieldCheck } from "lucide-react";
import heroImg from "@/assets/home-hero.jpg";
import whyCrewPhoto from "@/assets/why-axo-crew-install.jpg.asset.json";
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
import { monmouthFeaturedTowns, monmouthTownLinks } from "@/data/countyHubs";

export const MONMOUTH_FAQS: [string, string][] = [
  ["Do you work in my town?", "If it is in Monmouth County, yes. Find your town above, or call (732) 351-8653."],
  ["How much does refinishing cost?", "Pricing depends on the floor area, condition, preparation, and finish system. We provide a written estimate based on your project."],
  ["How long does the process take?", "The timeline depends on the project size, stain selection, and finish products. We explain the expected schedule before work begins."],
  ["Can I stay in my home during refinishing?", "Sometimes. It depends on the work area, home layout, and products used. We'll discuss access and precautions before starting."],
  ["Can I change my floor color?", "In many cases, yes. We can review natural and stain options, including samples on your floor when appropriate."],
];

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

const primaryBtn =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-gold px-6 py-3 font-heading text-sm font-bold text-navy transition hover:bg-gold-warm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 motion-reduce:transition-none";
const ghostLight =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-primary-foreground/40 px-6 py-3 font-heading text-sm font-semibold text-primary-foreground transition hover:border-gold hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold motion-reduce:transition-none";

const Eyebrow = ({ children, light }: { children: React.ReactNode; light?: boolean }) => (
  <p className={`font-heading text-xs font-semibold uppercase tracking-[0.22em] ${light ? "text-gold" : "text-gold-warm"}`}>
    <span aria-hidden className="mr-3 inline-block h-px w-8 align-middle bg-gold" />
    {children}
  </p>
);

export default function MonmouthCountyHub() {
  const featured = monmouthFeaturedTowns();
  const towns = monmouthTownLinks();

  return (
    <div className="min-h-screen bg-background font-body text-navy">
      <Header />
      <main>
        {/* 01 HERO */}
        <section className="relative isolate overflow-hidden bg-navy-dark text-primary-foreground">
          <img src={heroImg} alt="Refinished hardwood floor in a New Jersey home by AXO Floors" className="absolute inset-0 -z-10 h-full w-full object-cover object-center" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-dark/95 via-navy-dark/70 to-navy-dark/20" />
          <div className="mx-auto max-w-7xl px-5 pb-16 pt-20 md:px-10 md:pb-24 md:pt-28">
            <div className="max-w-2xl">
              <h1 className="font-heading text-4xl font-bold leading-[1.08] md:text-6xl">
                Hardwood Floors Across <span className="text-gold">Monmouth County.</span>
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-primary-foreground/90">
                Installation, sanding and refinishing from Long Branch and Fair Haven to Manalapan, by a family-owned team that treats your home with respect.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link to="/get-started" className={primaryBtn}>Get My Free Estimate <ArrowRight className="h-4 w-4" aria-hidden /></Link>
                <a href="#work" className={ghostLight}>See Our Work</a>
              </div>
              <p className="mt-8 text-center font-heading text-xs uppercase tracking-[0.18em] text-primary-foreground/95 drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)] md:text-left">
                Professional craftsmanship. Clear communication. Respect for your home.
              </p>
            </div>
          </div>
        </section>

        {/* 02 TOWNS */}
        <section className="bg-background py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-5 md:px-10">
            <Eyebrow>Service Area</Eyebrow>
            <h2 className="mt-5 font-heading text-3xl font-bold md:text-4xl">Towns We Serve in Monmouth County.</h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">Start with your town. Towns with their own page show local projects and details.</p>
            <ul className="mt-10 grid gap-3 sm:grid-cols-3">
              {featured.map((t) => (
                <li key={t.href}>
                  <Link to={t.href} className="flex items-center justify-between gap-3 rounded-lg border border-border bg-card px-5 py-4 shadow-sm transition hover:border-gold">
                    <span className="flex items-center gap-2.5 font-heading font-semibold"><MapPin className="h-5 w-5 text-gold-warm" aria-hidden />{t.name}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="mt-10 columns-2 gap-5 md:columns-4 md:gap-10" aria-label="Monmouth County towns we serve">
              {towns.map((t) => (
                <li key={t.name} className="flex break-inside-avoid items-center gap-2 border-b border-border py-2 text-[15px]">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-gold-warm" aria-hidden />
                  {t.href ? (
                    <Link to={t.href} className="font-semibold underline-offset-2 hover:underline">{t.name}, NJ</Link>
                  ) : (
                    <span className="text-muted-foreground">{t.name}, NJ</span>
                  )}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[15px]">
              <Link to="/service-areas/new-jersey" className="font-semibold underline-offset-2 hover:underline">See all New Jersey service areas →</Link>
            </p>
          </div>
        </section>

        {/* 03 SERVICES */}
        <ServicesShowcase title="What We Do in Monmouth County." />

        {/* 04 BEFORE & AFTER */}
        <section id="work" className="scroll-mt-24 bg-secondary py-16 md:py-24">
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

        {/* 05 WHY AXO */}
        <section className="bg-background py-16 md:py-24">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 md:grid-cols-2 md:gap-16 md:px-10">
            <figure className="overflow-hidden rounded-lg shadow-lg">
              <img src={whyCrewPhoto.url} alt="AXO Floors crew member installing wood-look flooring planks in a home" loading="lazy" className="aspect-[4/3] w-full object-cover object-bottom" />
            </figure>
            <div>
              <Eyebrow>Why AXO Floors</Eyebrow>
              <h2 className="mt-5 font-heading text-3xl font-bold md:text-4xl">Your Home Deserves Respect.</h2>
              <p className="mt-5 leading-relaxed text-muted-foreground">Good work starts with listening. It continues with careful preparation and attention to every detail.</p>
              <ul className="mt-7 divide-y divide-border">
                {([[Check, "Professional craftsmanship"], [MessageSquare, "Clear communication"], [ShieldCheck, "Respect for your home"]] as const).map(([I, title]) => (
                  <li key={title} className="flex items-center gap-3 py-4 font-heading text-sm font-semibold"><I aria-hidden="true" className="h-5 w-5 text-gold-warm" />{title}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 06 FAQ */}
        <section className="bg-secondary py-16 md:py-24">
          <div className="mx-auto max-w-3xl px-5 md:px-10">
            <div className="text-center">
              <p className="font-heading text-xs font-semibold uppercase tracking-[0.22em] text-gold-warm"><span aria-hidden className="mr-3 inline-block h-px w-8 align-middle bg-gold" />Good Questions. Clear Answers.<span aria-hidden className="ml-3 inline-block h-px w-8 align-middle bg-gold" /></p>
              <h2 className="mt-5 font-heading text-3xl font-bold md:text-4xl">Monmouth County Homeowners Ask.</h2>
            </div>
            <Accordion type="single" collapsible className="mt-10 rounded-lg bg-card px-5 shadow-sm md:px-8">
              {MONMOUTH_FAQS.map(([q, a], i) => (
                <AccordionItem key={q} value={`q${i}`} className="[&_[role=region][data-state=closed]]:hidden">
                  <AccordionTrigger className="text-left font-heading text-base font-semibold">{q}</AccordionTrigger>
                  <AccordionContent forceMount className="leading-relaxed text-muted-foreground">{a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* 07 FINAL CTA */}
        <section className="bg-navy-dark py-16 text-center text-primary-foreground md:py-24">
          <div className="mx-auto max-w-2xl px-5">
            <p className="font-heading text-xs font-semibold uppercase tracking-[0.22em] text-gold">Let's Get Started</p>
            <h2 className="mt-5 font-heading text-3xl font-bold md:text-5xl">Planning Floors in <span className="text-gold">Monmouth County?</span></h2>
            <p className="mt-6 leading-relaxed text-primary-foreground/80">Tell us about your project. We'll help you understand your options and plan the next step.</p>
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
