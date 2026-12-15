import { Link } from "react-router-dom";
import { ArrowRight, ChevronDown, MapPin, Phone } from "lucide-react";
import HeaderSSR from "./HeaderSSR";
import FooterSSR from "./FooterSSR";
import ServicesShowcase from "@/components/county/ServicesShowcase";
import ProjectProof from "@/components/county/ProjectProof";
import WhyAxo from "@/components/county/WhyAxo";
import { Eyebrow, ghostLight, primaryBtn } from "@/components/county/ui";
import { AXO_PHONE_DISPLAY, AXO_PHONE_TEL } from "@/lib/constants";
import { njLocations, type NJLocation } from "@/data/njLocations";
import { MONMOUTH_COUNTY_PATH } from "@/data/countyHubs";
import homeHeroImg from "@/assets/home-hero.jpg";

interface Props {
  location: NJLocation;
}

/**
 * Server-rendered template for every /service-areas/new-jersey/$slug page,
 * in the City Stack layout (owner-approved model "2 · Cidade — estilo B"):
 * hero → services → See the Difference → Why AXO → local notes → FAQ → nearby → CTA.
 * It shares ServicesShowcase, ProjectProof and WhyAxo with the county hub.
 * Must be rendered inside a react-router <Router> (the route provides one
 * whose navigator does full page loads). Metadata and JSON-LD live in the
 * route's head(). The FAQ uses native <details> so every answer is in the
 * server HTML. The legacy CityServiceAreaPage keeps the old design; do not re-sync.
 */

const buildFaq = (cityName: string, custom?: { q: string; a: string }[]) => {
  if (custom && custom.length > 0) return custom;
  return [
    {
      q: `Do you provide hardwood floor estimates in ${cityName}, NJ?`,
      a: `Yes. AXO Floors provides free, no-pressure in-home estimates in ${cityName}. You can request one online or call ${AXO_PHONE_DISPLAY}.`,
    },
    {
      q: "Can my floors be refinished or do they need replacement?",
      a: "It depends on remaining board thickness, the existing finish, and damage. During the estimate we evaluate each room and explain whether refinishing, isolated repair, or replacement is the most appropriate option.",
    },
    {
      q: "Is sanding completely dust-free?",
      a: "No process is 100% dust-free, but we use dust-contained sanding equipment that captures the large majority of dust at the source, keeping your home cleaner during the work.",
    },
    {
      q: "Can engineered hardwood be refinished?",
      a: "Often yes, depending on wear-layer thickness. Thicker wear layers can typically be sanded once or twice; very thin layers may be better suited to a recoat rather than a full sand.",
    },
    {
      q: "Can damaged or pet-stained boards be repaired?",
      a: "Yes. We weave in replacement boards and blend the new pieces with the surrounding floor during sanding and finishing. Severely stained areas are evaluated for repair versus replacement on-site.",
    },
    {
      q: "How long does a typical hardwood project take?",
      a: "Project duration depends on square footage, repairs, stain selection, finish system, and drying and curing requirements. We share a realistic timeline after the on-site assessment.",
    },
    {
      q: "Can I stay in the home during the project?",
      a: "Many homeowners stay in part of the home during the work, but it depends on layout, finish system, and curing time. We discuss living arrangements during the estimate.",
    },
    {
      q: "What is the difference between water-based and oil-based finishes?",
      a: "Water-based finishes tend to be lower-odor and faster to cure, while oil-based finishes have a warmer amber tone and a different cure profile. The right choice depends on wood species, desired appearance, and household use.",
    },
    {
      q: "When can furniture be returned to the room?",
      a: "Light foot traffic is typically possible well before furniture return. Heavy furniture and rugs require longer cure times that depend on the finish system used. We provide specific guidance after final coat.",
    },
    {
      q: "Do you refinish stairs and railings?",
      a: "Yes. We refinish existing stair treads and risers, convert carpeted stairs to hardwood, and work on handrail systems — matched to first-floor stain where appropriate.",
    },
  ];
};

const CityPageSSR = ({ location }: Props) => {
  const faq = buildFaq(location.cityName, location.localFaqs);
  const city = location.cityName;

  const publishedNearby = location.nearbyCitySlugs
    .map((slug) => njLocations.find((l) => l.slug === slug))
    .filter((l): l is NJLocation => !!l && l.published);

  const heroDescription = location.heroDescription ?? location.introduction;
  const heroSrc = location.heroImage ?? homeHeroImg;
  const localTitle = location.localOverviewTitle ?? `Local Flooring Notes for ${city}`;
  const localBody = location.localOverview ?? location.localFlooringInformation;

  // The H1 stays word for word; only the trailing "in <City>, NJ" is shown in gold.
  const cityTail = ` in ${city}, ${location.stateCode}`;
  const splitH1 = location.h1.endsWith(cityTail);
  const h1Lead = splitH1 ? location.h1.slice(0, -cityTail.length) : location.h1;

  return (
    <>
      <HeaderSSR />

      <main className="bg-background font-body text-navy">
        {/* 01 HERO */}
        <section className="relative isolate overflow-hidden bg-navy-dark text-primary-foreground">
          <img
            src={heroSrc}
            alt="Refinished hardwood floor in a New Jersey home by AXO Floors"
            fetchPriority="high"
            className="absolute inset-0 -z-10 h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-dark/95 via-navy-dark/70 to-navy-dark/20"
          />
          <div className="mx-auto max-w-7xl px-5 pb-16 pt-20 md:px-10 md:pb-24 md:pt-28">
            <div className="max-w-2xl">
              <h1 className="font-heading text-4xl font-bold leading-[1.08] md:text-6xl [text-wrap:balance]">
                {h1Lead}
                {splitH1 && (
                  <>
                    {" "}
                    <br className="hidden md:inline" />
                    <span className="text-gold">{cityTail.trim()}</span>
                  </>
                )}
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-primary-foreground/90">
                {heroDescription}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link to="/get-started" className={primaryBtn}>
                  Get My Free Estimate <ArrowRight className="h-4 w-4" aria-hidden="true" />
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

        {/* 02 SERVICES */}
        <ServicesShowcase title={`What We Do in ${city}.`} />

        {/* 03 BEFORE & AFTER (#work) */}
        <ProjectProof />

        {/* 04 WHY AXO */}
        <WhyAxo />

        {/* 05 LOCAL NOTES — the city's own copy */}
        <section className="bg-secondary py-16 md:py-24">
          <div className="mx-auto grid max-w-7xl items-start gap-12 px-5 md:px-10 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <Eyebrow>
                {city}, {location.stateCode}
              </Eyebrow>
              <h2 className="mt-5 font-heading text-3xl font-bold leading-tight md:text-4xl [text-wrap:balance]">
                {localTitle}
              </h2>
              <p className="mt-5 leading-relaxed text-muted-foreground">{localBody}</p>
              {location.coastalNote && (
                <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground/90">
                  {location.coastalNote}
                </p>
              )}
            </div>
            <aside className="flex flex-col gap-6 rounded-xl border border-border bg-card p-7">
              {location.neighborhoods.length > 0 && (
                <div>
                  <h3 className="font-heading text-lg font-bold">Areas Served</h3>
                  <ul className="mt-2.5">
                    {location.neighborhoods.map((n) => (
                      <li key={n} className="flex items-center gap-2 py-1.5 text-[15px]">
                        <MapPin
                          className="h-3.5 w-3.5 shrink-0 text-gold-warm"
                          aria-hidden="true"
                        />
                        {n}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {location.zipCodes.length > 0 && (
                <div>
                  <h3 className="font-heading text-lg font-bold">ZIP Codes</h3>
                  <ul className="mt-2.5 flex flex-wrap gap-2">
                    {location.zipCodes.map((z) => (
                      <li
                        key={z}
                        className="rounded-full border border-border bg-secondary px-3 py-1.5 text-sm font-semibold"
                      >
                        {z}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </aside>
          </div>
        </section>

        {/* 06 FAQ — native <details> so the answers are in the server HTML */}
        <section className="bg-background py-16 md:py-24">
          <div className="mx-auto max-w-3xl px-5 md:px-10">
            <Eyebrow center>Good Questions. Clear Answers.</Eyebrow>
            <h2 className="mt-5 text-center font-heading text-3xl font-bold md:text-4xl">
              {city} Homeowners Ask.
            </h2>
            <div className="mt-10 rounded-lg bg-card px-5 shadow-lg md:px-8">
              {faq.map((item, i) => (
                <details key={i} className="group border-b border-border last:border-b-0">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-left font-heading text-base font-semibold [&::-webkit-details-marker]:hidden">
                    <span>{item.q}</span>
                    <ChevronDown
                      className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <div className="pb-4 text-sm leading-relaxed text-muted-foreground">{item.a}</div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 07 NEARBY */}
        <section className="bg-secondary py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-5 md:px-10">
            <Eyebrow>Service Area</Eyebrow>
            <h2 className="mt-5 font-heading text-3xl font-bold md:text-4xl">Near {city}.</h2>
            {publishedNearby.length > 0 && (
              <ul className="mt-8 columns-2 gap-5 md:columns-4 md:gap-10">
                {publishedNearby.map((c) => (
                  <li
                    key={c.slug}
                    className="flex break-inside-avoid items-center gap-2 border-b border-border py-2 text-[15px]"
                  >
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-gold-warm" aria-hidden="true" />
                    <Link
                      to={`/service-areas/new-jersey/${c.slug}`}
                      className="font-semibold underline-offset-2 hover:underline"
                    >
                      {c.cityName}, {c.stateCode}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
            <p className="mt-6 text-[15px]">
              {location.county === "Monmouth" ? (
                <Link
                  to={MONMOUTH_COUNTY_PATH}
                  className="font-semibold underline-offset-2 hover:underline"
                >
                  All Monmouth County towns →
                </Link>
              ) : (
                <Link
                  to="/service-areas/new-jersey"
                  className="font-semibold underline-offset-2 hover:underline"
                >
                  See all New Jersey service areas →
                </Link>
              )}
            </p>
          </div>
        </section>

        {/* 08 FINAL CTA */}
        <section className="bg-navy-dark py-16 text-center text-primary-foreground md:py-24">
          <div className="mx-auto max-w-2xl px-5">
            <p className="font-heading text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              Let's Get Started
            </p>
            <h2 className="mt-5 font-heading text-3xl font-bold md:text-5xl">
              Planning Floors <span className="text-gold">in {city}?</span>
            </h2>
            <p className="mt-6 leading-relaxed text-primary-foreground/80">
              Tell us about your project. We'll help you understand your options and plan the next
              step.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link to="/get-started" className={primaryBtn}>
                Get My Free Estimate <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a href={`tel:${AXO_PHONE_TEL}`} className={ghostLight}>
                <Phone className="h-4 w-4" aria-hidden="true" /> Call {AXO_PHONE_DISPLAY}
              </a>
            </div>
          </div>
        </section>
      </main>

      <FooterSSR />
    </>
  );
};

export default CityPageSSR;
