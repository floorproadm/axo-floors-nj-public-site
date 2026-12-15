import { Link } from "react-router-dom";
import { ArrowRight, ChevronDown, MapPin, Phone } from "lucide-react";
import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";
import ServicesShowcase from "@/components/county/ServicesShowcase";
import ProjectProof from "@/components/county/ProjectProof";
import { Eyebrow, ghostLight, primaryBtn } from "@/components/county/ui";
import {
  REFINISH_FAQS,
  RefinishFinish,
  RefinishProblem,
  RefinishProcess,
} from "@/components/refinishing/sections";
import heroBg from "@/assets/axo-refinish-hero.jpg.asset.json";
import { njLocations, type NJLocation } from "@/data/njLocations";
import { MONMOUTH_COUNTY_PATH } from "@/data/countyHubs";
import { refinishingCityPath } from "@/data/refinishingCityPages";

/** FAQ shown on the refinishing city pages: the owner-approved /refinishing answers (model "3 · Serviço × cidade"). */
const FAQ_QUESTIONS = [
  "How much does refinishing cost?",
  "How long does the process take?",
  "Can I stay in my home during refinishing?",
  "Can I change my floor color?",
  "When can I walk on my floors again?",
  "Will refinishing remove all damage?",
];

export function refinishingCityFaqs(city: string): [string, string][] {
  return FAQ_QUESTIONS.map((q) => {
    const a = REFINISH_FAQS.find(([fq]) => fq === q)?.[1] ?? "";
    const question =
      q === "How much does refinishing cost?" ? `How much does refinishing cost in ${city}?` : q;
    return [question, a];
  });
}

/**
 * City Stack level 3: Hardwood Floor Refinishing in <City>, NJ.
 * hero → problem → process → finish → See the Difference (#work) → services → FAQ → nearby → CTA.
 * The local-job block of the model stays out until the city has a real job with client consent.
 */
export default function RefinishingCityPage({ location }: { location: NJLocation }) {
  const city = location.cityName;
  const faqs = refinishingCityFaqs(city);
  const nearby = location.nearbyCitySlugs
    .map((slug) => njLocations.find((l) => l.slug === slug))
    .filter((l): l is NJLocation => !!l && l.published);

  return (
    <div className="min-h-screen bg-background font-body text-navy">
      <Header />
      <main>
        {/* 01 HERO */}
        <section className="relative isolate overflow-hidden bg-navy-dark text-primary-foreground">
          <img
            src={heroBg.url}
            alt="Herringbone hardwood floor, half refinished in a warm honey tone and half sanded to bare wood"
            fetchPriority="high"
            className="absolute inset-0 -z-10 h-full w-full -scale-x-100 object-cover object-center"
          />
          <div aria-hidden className="absolute inset-0 -z-10 bg-navy-dark/30 md:bg-navy-dark/15" />
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-dark/90 via-navy-dark/50 to-navy-dark/10 md:to-navy-dark/5"
          />
          <div className="mx-auto max-w-7xl px-5 pb-16 pt-20 md:px-10 md:pb-24 md:pt-28">
            <div className="max-w-2xl">
              <h1 className="font-heading text-4xl font-bold leading-[1.08] md:text-6xl [text-wrap:balance]">
                Hardwood Floor Refinishing <br className="hidden md:inline" />
                <span className="text-gold">
                  in {city}, {location.stateCode}.
                </span>
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-primary-foreground/90">
                Scratches, worn finish, or an outdated color? Your {city} floors may not need to be
                replaced.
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

        {/* 02 PROBLEM */}
        <RefinishProblem />

        {/* 03 PROCESS */}
        <RefinishProcess />

        {/* 04 FINISH */}
        <RefinishFinish />

        {/* 05 BEFORE & AFTER (#work) */}
        <ProjectProof />

        {/* 06 SERVICES */}
        <ServicesShowcase title={`Our Services in ${city}.`} />

        {/* 07 FAQ — native <details> so the answers are in the server HTML */}
        <section className="bg-secondary py-16 md:py-24">
          <div className="mx-auto max-w-3xl px-5 md:px-10">
            <Eyebrow center>Good Questions. Clear Answers.</Eyebrow>
            <h2 className="mt-5 text-center font-heading text-3xl font-bold md:text-4xl">
              {city} Homeowners Ask.
            </h2>
            <div className="mt-10 rounded-lg bg-card px-5 shadow-sm md:px-8">
              {faqs.map(([q, a]) => (
                <details key={q} className="group border-b border-border last:border-b-0">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-left font-heading text-base font-semibold [&::-webkit-details-marker]:hidden">
                    <span>{q}</span>
                    <ChevronDown
                      className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
                      aria-hidden
                    />
                  </summary>
                  <div className="pb-4 text-sm leading-relaxed text-muted-foreground">{a}</div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 08 NEARBY + MORE IN THIS CITY */}
        <section className="bg-background py-16 md:py-24">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 md:grid-cols-2 md:gap-16 md:px-10">
            <div>
              <Eyebrow>Service Area</Eyebrow>
              <h2 className="mt-5 font-heading text-3xl font-bold md:text-4xl">
                Refinishing Near {city}.
              </h2>
              <ul className="mt-8 columns-1 gap-8 sm:columns-2">
                {nearby.map((c) => (
                  <li
                    key={c.slug}
                    className="flex break-inside-avoid items-center gap-2 border-b border-border py-2 text-[15px]"
                  >
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-gold-warm" aria-hidden />
                    <Link
                      to={refinishingCityPath(c.slug)}
                      className="font-semibold underline-offset-2 hover:underline"
                    >
                      Refinishing in {c.cityName}, {c.stateCode}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <Eyebrow>Also in {city}</Eyebrow>
              <h2 className="mt-5 font-heading text-3xl font-bold md:text-4xl">
                More for Your Home.
              </h2>
              <ul className="mt-8 divide-y divide-border border-y border-border text-[15px]">
                {[
                  [`/service-areas/new-jersey/${location.slug}`, `${city} town page`],
                  ["/installation", "Floor Installation"],
                  ["/stairs", "Stairs"],
                  ["/stain-gallery", "Colors & Finishes"],
                  location.county === "Monmouth"
                    ? [MONMOUTH_COUNTY_PATH, "All Monmouth County towns"]
                    : ["/service-areas/new-jersey", "All New Jersey service areas"],
                ].map(([href, label]) => (
                  <li key={href}>
                    <Link
                      to={href}
                      className="flex items-center justify-between gap-3 py-3 font-semibold hover:text-gold-warm"
                    >
                      {label} <ArrowRight className="h-4 w-4" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 09 FINAL CTA */}
        <section className="bg-navy-dark py-16 text-center text-primary-foreground md:py-24">
          <div className="mx-auto max-w-2xl px-5">
            <p className="font-heading text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              Let's Get Started
            </p>
            <h2 className="mt-5 font-heading text-3xl font-bold md:text-5xl">
              Your Floors Deserve a <span className="text-gold">Second Look.</span>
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
