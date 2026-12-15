import { Link } from "react-router-dom";
import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";
import ProjectProof from "@/components/county/ProjectProof";
import WhyAxo from "@/components/county/WhyAxo";
import { Eyebrow, ghostLight, primaryBtn } from "@/components/county/ui";
import ServicesShowcase from "@/components/county/ServicesShowcase";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ArrowRight, MapPin, Phone } from "lucide-react";
import heroImg from "@/assets/home-hero.jpg";
import { monmouthFeaturedTowns, monmouthTownLinks } from "@/data/countyHubs";

export const MONMOUTH_FAQS: [string, string][] = [
  [
    "Do you work in my town?",
    "If it is in Monmouth County, yes. Find your town above, or call (732) 351-8653.",
  ],
  [
    "How much does refinishing cost?",
    "Pricing depends on the floor area, condition, preparation, and finish system. We provide a written estimate based on your project.",
  ],
  [
    "How long does the process take?",
    "The timeline depends on the project size, stain selection, and finish products. We explain the expected schedule before work begins.",
  ],
  [
    "Can I stay in my home during refinishing?",
    "Sometimes. It depends on the work area, home layout, and products used. We'll discuss access and precautions before starting.",
  ],
  [
    "Can I change my floor color?",
    "In many cases, yes. We can review natural and stain options, including samples on your floor when appropriate.",
  ],
];

export default function MonmouthCountyHub() {
  const featured = monmouthFeaturedTowns();
  const towns = monmouthTownLinks();

  return (
    <div className="min-h-screen bg-background font-body text-navy">
      <Header />
      <main>
        {/* 01 HERO */}
        <section className="relative isolate overflow-hidden bg-navy-dark text-primary-foreground">
          <img
            src={heroImg}
            alt="Refinished hardwood floor in a New Jersey home by AXO Floors"
            className="absolute inset-0 -z-10 h-full w-full object-cover object-center"
          />
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-dark/95 via-navy-dark/70 to-navy-dark/20"
          />
          <div className="mx-auto max-w-7xl px-5 pb-16 pt-20 md:px-10 md:pb-24 md:pt-28">
            <div className="max-w-2xl">
              <h1 className="font-heading text-4xl font-bold leading-[1.08] md:text-6xl">
                Hardwood Floors Across <span className="text-gold">Monmouth County.</span>
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-primary-foreground/90">
                Installation, sanding and refinishing from Long Branch and Fair Haven to Manalapan,
                by a family-owned team that treats your home with respect.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link to="/get-started" className={primaryBtn}>
                  Get My Free Estimate <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
                <a href="#work" className={ghostLight}>
                  See Our Work
                </a>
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
            <h2 className="mt-5 font-heading text-3xl font-bold md:text-4xl">
              Towns We Serve in Monmouth County.
            </h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
              Start with your town. Towns with their own page show local projects and details.
            </p>
            <ul className="mt-10 grid gap-3 sm:grid-cols-3">
              {featured.map((t) => (
                <li key={t.href}>
                  <Link
                    to={t.href}
                    className="flex items-center justify-between gap-3 rounded-lg border border-border bg-card px-5 py-4 shadow-sm transition hover:border-gold"
                  >
                    <span className="flex items-center gap-2.5 font-heading font-semibold">
                      <MapPin className="h-5 w-5 text-gold-warm" aria-hidden />
                      {t.name}
                    </span>
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
            <ul
              className="mt-10 columns-2 gap-5 md:columns-4 md:gap-10"
              aria-label="Monmouth County towns we serve"
            >
              {towns.map((t) => (
                <li
                  key={t.name}
                  className="flex break-inside-avoid items-center gap-2 border-b border-border py-2 text-[15px]"
                >
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-gold-warm" aria-hidden />
                  {t.href ? (
                    <Link to={t.href} className="font-semibold underline-offset-2 hover:underline">
                      {t.name}, NJ
                    </Link>
                  ) : (
                    <span className="text-muted-foreground">{t.name}, NJ</span>
                  )}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[15px]">
              <Link
                to="/service-areas/new-jersey"
                className="font-semibold underline-offset-2 hover:underline"
              >
                See all New Jersey service areas →
              </Link>
            </p>
          </div>
        </section>

        {/* 03 SERVICES */}
        <ServicesShowcase title="What We Do in Monmouth County." />

        {/* 04 BEFORE & AFTER */}
        <ProjectProof />

        {/* 05 WHY AXO */}
        <WhyAxo />

        {/* 06 FAQ */}
        <section className="bg-secondary py-16 md:py-24">
          <div className="mx-auto max-w-3xl px-5 md:px-10">
            <div className="text-center">
              <p className="font-heading text-xs font-semibold uppercase tracking-[0.22em] text-gold-warm">
                <span aria-hidden className="mr-3 inline-block h-px w-8 align-middle bg-gold" />
                Good Questions. Clear Answers.
                <span aria-hidden className="ml-3 inline-block h-px w-8 align-middle bg-gold" />
              </p>
              <h2 className="mt-5 font-heading text-3xl font-bold md:text-4xl">
                Monmouth County Homeowners Ask.
              </h2>
            </div>
            <Accordion
              type="single"
              collapsible
              className="mt-10 rounded-lg bg-card px-5 shadow-sm md:px-8"
            >
              {MONMOUTH_FAQS.map(([q, a], i) => (
                <AccordionItem
                  key={q}
                  value={`q${i}`}
                  className="[&_[role=region][data-state=closed]]:hidden"
                >
                  <AccordionTrigger className="text-left font-heading text-base font-semibold">
                    {q}
                  </AccordionTrigger>
                  <AccordionContent forceMount className="leading-relaxed text-muted-foreground">
                    {a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* 07 FINAL CTA */}
        <section className="bg-navy-dark py-16 text-center text-primary-foreground md:py-24">
          <div className="mx-auto max-w-2xl px-5">
            <p className="font-heading text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              Let's Get Started
            </p>
            <h2 className="mt-5 font-heading text-3xl font-bold md:text-5xl">
              Planning Floors in <span className="text-gold">Monmouth County?</span>
            </h2>
            <p className="mt-6 leading-relaxed text-primary-foreground/80">
              Tell us about your project. We'll help you understand your options and plan the next
              step.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link to="/get-started" className={primaryBtn}>
                Get My Free Estimate <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <a href="tel:+17323518653" className={ghostLight}>
                <Phone className="h-4 w-4" aria-hidden /> Call (732) 351-8653
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
