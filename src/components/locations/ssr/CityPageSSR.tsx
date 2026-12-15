import {
  Phone,
  Calendar,
  MapPin,
  ArrowRight,
  ChevronDown,
  Wind,
  Hammer,
  Users,
  ClipboardCheck,
  Home as HomeIcon,
  Sparkles,
  Wrench,
  Layers,
  Palette,
  Search,
  Shield,
  PaintBucket,
  CheckCircle2,
  Check,
  Star,
} from "lucide-react";
import SafeLink from "./SafeLink";
import HeaderSSR from "./HeaderSSR";
import FooterSSR from "./FooterSSR";
import ImageLightbox from "./ImageLightbox";
import { AXO_PHONE_DISPLAY, AXO_PHONE_TEL } from "@/lib/constants";
import { njLocations, type NJLocation } from "@/data/njLocations";
import defaultHeroAsset from "@/assets/axo-hardwood-foyer-staircase.jpg.asset.json";
const defaultHeroImage = defaultHeroAsset.url;
import teamPhoto from "@/assets/team-photo.jpg";
import ba1 from "@/assets/before-after/before-after-1.png";
import ba2 from "@/assets/before-after/before-after-2.png";
import ba3 from "@/assets/before-after/before-after-3.png";
import ba4 from "@/assets/before-after/before-after-4.png";
import ba5 from "@/assets/before-after/before-after-5.png";
import ba6 from "@/assets/before-after/before-after-6.png";

interface Props {
  location: NJLocation;
}

/**
 * Server-rendered template for every /service-areas/new-jersey/$slug page.
 * Uses the site's current visual system (dark photo hero, navy/gold accents),
 * shared with the home, the service pages and the county hub. The legacy
 * CityServiceAreaPage still has the previous design; do not re-sync the two.
 *   - Uses SafeLink (<a href>) instead of react-router-dom <Link>.
 *   - Uses HeaderSSR / FooterSSR (no router context).
 *   - Does NOT mount SEOHead or LocationStructuredData — metadata,
 *     canonical, robots and BreadcrumbList + Service JSON-LD are emitted
 *     by the TanStack route's head().
 *   - FAQ uses native <details> so the full content is in the server HTML
 *     and remains accessible without JS.
 */

const transformationImages = [
  { src: ba1, alt: "AXO Floors hardwood refinishing transformation — before and after" },
  { src: ba2, alt: "Restored red oak hardwood floor by AXO Floors" },
  { src: ba3, alt: "Sand-and-refinish project completed by AXO Floors" },
  { src: ba4, alt: "Hardwood floor restoration — AXO Floors craftsmanship" },
  { src: ba5, alt: "Refinished hardwood with modern stain by AXO Floors" },
  { src: ba6, alt: "Wide-plank hardwood installation by AXO Floors" },
];

const verifiedTestimonials = [
  {
    name: "Michelle Allen",
    text: "Outstanding experience overall! The workmanship was superb, we highly recommend AXO Floors to everyone!",
    location: "Ocean County, NJ",
  },
  {
    name: "Richard Davis",
    text: "We hired AXO Floors and they did amazing work! It was done fast, we had all the work completed. We would highly recommend to anyone! Thank you once again!",
    location: "Monmouth County, NJ",
  },
  {
    name: "David Nakano",
    text: "Professional and quality work! They transformed our home and we couldn't be happier with the results.",
    location: "Middlesex County, NJ",
  },
];

const trustItems = [
  { icon: Users, label: "Family-built craftsmanship" },
  { icon: Hammer, label: "Hands-on project leadership" },
  { icon: Wind, label: "Dust-contained sanding" },
  { icon: ClipboardCheck, label: "Free in-home estimates" },
  { icon: HomeIcon, label: "Installation & refinishing expertise" },
];

const customerProblems = [
  "Worn or dull finish that no longer reflects light evenly",
  "Visible scratches across high-traffic areas",
  "Dark stains, water marks, or pet damage",
  "Damaged or missing boards in isolated sections",
  "Inconsistent flooring between rooms after a renovation",
  "Carpeted stairs that no longer match the hardwood",
  "An outdated stain color you've lived with for years",
  "Floors that need a professional opinion before replacement",
];

const decisionCards = [
  {
    icon: Sparkles,
    title: "Maintenance Recoat",
    bestFor: [
      "Surface wear",
      "Light scratches",
      "Finish that looks dull",
      "Floors without exposed raw wood or deep damage",
    ],
    note: "Eligibility is confirmed during the on-site estimate.",
    href: "/refinishing",
  },
  {
    icon: Layers,
    title: "Full Sanding & Refinishing",
    bestFor: [
      "Widespread scratches",
      "Worn finish",
      "Outdated stain color",
      "Uneven appearance",
      "Floors requiring a complete finish reset",
    ],
    href: "/refinishing",
  },
  {
    icon: Wrench,
    title: "Repairs & Refinishing",
    bestFor: [
      "Damaged boards",
      "Pet-stained sections",
      "Removed walls or altered room layouts",
      "Missing flooring",
      "Areas needing weave-in repair",
    ],
    href: "/refinishing",
  },
  {
    icon: HomeIcon,
    title: "New Hardwood Installation",
    bestFor: [
      "Additions and new rooms",
      "Carpet replacement",
      "Significant floor replacement",
      "Solid or engineered hardwood selection",
    ],
    href: "/installation",
  },
];

const processSteps = [
  {
    icon: Calendar,
    title: "In-home evaluation",
    desc: "We schedule a visit at a time that works for your home.",
  },
  {
    icon: Search,
    title: "Floor & project assessment",
    desc: "Existing finish, board thickness, repairs, transitions, and subfloor are reviewed.",
  },
  {
    icon: Shield,
    title: "Preparation & protection",
    desc: "Work area is contained and protected before any sanding or installation begins.",
  },
  {
    icon: Hammer,
    title: "Repairs, sanding, or installation",
    desc: "Our crew performs the core work using dust-contained equipment.",
  },
  {
    icon: PaintBucket,
    title: "Stain & finish application",
    desc: "Stain samples and finish coats are applied with attention to drying and curing.",
  },
  {
    icon: CheckCircle2,
    title: "Final walkthrough & care guidance",
    desc: "We walk the floor with you and explain how to care for it long-term.",
  },
];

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

// Visual system shared with the home, the service pages and the county hub.
const primaryBtn =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-gold px-6 py-3 font-heading text-sm font-bold text-navy transition hover:bg-gold-warm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 motion-reduce:transition-none";
const ghostLight =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-primary-foreground/40 px-6 py-3 font-heading text-sm font-semibold text-primary-foreground transition hover:border-gold hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold motion-reduce:transition-none";
const sectionInner = "mx-auto max-w-7xl px-5 md:px-10";
const h2Class = "font-heading text-3xl font-bold leading-tight text-navy md:text-4xl";
const leadClass = "mt-4 max-w-2xl leading-relaxed text-muted-foreground";
const cardClass = "flex flex-col gap-3 rounded-xl border border-border bg-card p-6 shadow-sm";
const iconTile = "inline-flex h-11 w-11 items-center justify-center rounded-lg bg-navy text-gold";

const CityPageSSR = ({ location }: Props) => {
  const faq = buildFaq(location.cityName, location.localFaqs);

  const publishedNearby = location.nearbyCitySlugs
    .map((slug) => njLocations.find((l) => l.slug === slug))
    .filter((l): l is NJLocation => !!l && l.published);

  const heroDescription = location.heroDescription ?? location.introduction;
  const heroSrc = location.heroImage ?? defaultHeroImage;
  const localTitle = location.localOverviewTitle ?? `Local Flooring Notes for ${location.cityName}`;
  const localBody = location.localOverview ?? location.localFlooringInformation;

  // The H1 stays word for word; only the trailing "in <City>, NJ" is shown in gold.
  const cityTail = ` in ${location.cityName}, ${location.stateCode}`;
  const h1Lead = location.h1.endsWith(cityTail)
    ? location.h1.slice(0, -cityTail.length)
    : location.h1;
  const h1Gold = location.h1.endsWith(cityTail) ? cityTail.trim() : null;

  return (
    <>
      <HeaderSSR />

      <main className="bg-background font-body text-navy">
        {/* Visible breadcrumb removed for cleaner UI; BreadcrumbList JSON-LD remains for SEO */}

        {/* Hero */}
        <section className="relative isolate overflow-hidden bg-navy-dark text-primary-foreground">
          <img
            src={heroSrc}
            alt="Refinished red oak hardwood foyer by AXO Floors NJ"
            width={1200}
            height={900}
            fetchPriority="high"
            className="absolute inset-0 -z-10 h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-dark/95 via-navy-dark/75 to-navy-dark/25"
          />
          <div className="mx-auto max-w-7xl px-5 pb-16 pt-20 md:px-10 md:pb-24 md:pt-28">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 font-heading text-xs font-semibold uppercase tracking-[0.22em] text-gold">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                {location.cityName}, {location.stateCode} · {location.county} County
              </p>
              <h1 className="mt-6 font-heading text-4xl font-bold leading-[1.08] md:text-6xl [text-wrap:balance]">
                {h1Lead}
                {h1Gold && (
                  <>
                    {" "}
                    <br className="hidden md:inline" />
                    <span className="text-gold">{h1Gold}</span>
                  </>
                )}
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-primary-foreground/90">
                {heroDescription}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href="/schedule-estimate" className={primaryBtn}>
                  <Calendar className="h-4 w-4" aria-hidden="true" /> Schedule a Free Estimate
                </a>
                <a href={`tel:${AXO_PHONE_TEL}`} className={ghostLight}>
                  <Phone className="h-4 w-4" aria-hidden="true" /> {AXO_PHONE_DISPLAY}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Trust strip */}
        <section className="bg-navy text-primary-foreground">
          <div className={`${sectionInner} py-6 md:py-7`}>
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
              {trustItems.map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  className="flex items-center gap-3 font-heading text-sm font-semibold"
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gold/15 text-gold">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span>{label}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Customer problems */}
        <section className="bg-background py-16 md:py-24">
          <div className={sectionInner}>
            <h2 className={h2Class}>When Your Floors Stop Matching the Rest of Your Home</h2>
            <p className={leadClass}>
              Hardwood is one of the most visible surfaces in your home. When it stops looking
              right, the whole room feels older than it is. These are the situations homeowners
              typically describe when they call us:
            </p>
            <ul className="mt-8 md:columns-2 md:gap-12">
              {customerProblems.map((p) => (
                <li
                  key={p}
                  className="flex break-inside-avoid items-start gap-3 border-b border-border py-4 leading-snug"
                >
                  <Check
                    className="mt-0.5 h-[18px] w-[18px] shrink-0 text-gold-warm"
                    aria-hidden="true"
                  />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Decision guide */}
        <section className="bg-secondary py-16 md:py-24">
          <div className={sectionInner}>
            <h2 className={h2Class}>What Does Your Floor Need?</h2>
            <p className={leadClass}>
              Most projects fall into one of four categories. The right path is confirmed in person
              — but here is how to think about it.
            </p>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {decisionCards.map((card) => {
                const Icon = card.icon;
                return (
                  <div key={card.title} className={cardClass}>
                    <span className={iconTile}>
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="font-heading text-lg font-bold leading-snug">{card.title}</h3>
                    <p className="font-heading text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-warm">
                      Best for
                    </p>
                    <ul className="flex flex-col gap-1.5 text-sm text-muted-foreground">
                      {card.bestFor.map((b) => (
                        <li key={b} className="flex items-start gap-2">
                          <Check
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-warm"
                            aria-hidden="true"
                          />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                    {card.note && (
                      <p className="text-[13px] italic text-muted-foreground">{card.note}</p>
                    )}
                    <SafeLink
                      to={card.href}
                      className="mt-auto inline-flex items-center gap-1.5 pt-2 font-heading text-sm font-bold text-navy hover:text-gold-warm"
                    >
                      Learn more <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </SafeLink>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Project proof */}
        <section className="bg-background py-16 md:py-24">
          <div className={sectionInner}>
            <h2 className={h2Class}>Recent AXO Floors Transformations</h2>
            <p className={leadClass}>
              A selection of real refinishing and installation projects completed by AXO Floors.
              Browse the full set in our gallery.
            </p>
            <div className="mt-10">
              <ImageLightbox
                images={transformationImages}
                gridClassName="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
                itemClassName="relative aspect-square cursor-zoom-in overflow-hidden rounded-xl bg-grey-light shadow-md"
              />
            </div>
            <div className="mt-8 flex justify-center">
              <SafeLink to="/gallery" className={primaryBtn}>
                View full gallery <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </SafeLink>
            </div>
          </div>
        </section>

        {/* Family / craftsmanship */}
        <section className="bg-navy-dark py-16 text-primary-foreground md:py-24">
          <div className={`${sectionInner} grid items-center gap-12 md:grid-cols-2 md:gap-14`}>
            <img
              src={teamPhoto}
              alt="Ademir and Eduardo — AXO Floors family team"
              loading="lazy"
              width={800}
              height={1000}
              className="aspect-[4/5] w-full max-w-md rounded-2xl object-cover shadow-2xl"
            />
            <div>
              <h2 className="font-heading text-3xl font-bold leading-tight md:text-4xl [text-wrap:balance]">
                A Flooring Company Built from the <span className="text-gold">Jobsite Up</span>
              </h2>
              <p className="mt-5 leading-relaxed text-primary-foreground/85">
                AXO Floors is led by Ademir and his son Eduardo — a father-and-son team that built
                the company hands-on, one floor at a time. Ademir leads with more than 15 years of
                sanding, refinishing, and installation experience. Eduardo guides homeowners through
                stain colors, finish systems, and project decisions so the result lines up with what
                they actually want.
              </p>
              <p className="mt-4 leading-relaxed text-primary-foreground/85">
                Because the owners are on the work, decisions about preparation, repair, stain, and
                finish are made by people who do the work — not handed off. That is the difference
                our clients describe most often.
              </p>
              <a href="/about" className={`${ghostLight} mt-7`}>
                Read the full AXO Floors story
              </a>
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="bg-background py-16 md:py-24">
          <div className={sectionInner}>
            <h2 className={h2Class}>What to Expect from Your Flooring Project</h2>
            <p className={leadClass}>
              Every project moves through the same six phases. Exact steps and timelines depend on
              square footage, floor condition, repairs, installation requirements, stain selection,
              finish system, and drying and curing requirements.
            </p>
            <ol className="mt-10 grid gap-x-6 sm:grid-cols-2 lg:grid-cols-3">
              {processSteps.map((s, i) => {
                const Icon = s.icon;
                return (
                  <li
                    key={s.title}
                    className="flex flex-col gap-2.5 border-t border-border px-1 py-7"
                  >
                    <div className="flex items-center justify-between">
                      <Icon className="h-6 w-6 text-gold-warm" aria-hidden="true" />
                      <span className="font-heading text-3xl font-bold text-gold">0{i + 1}</span>
                    </div>
                    <h3 className="font-heading text-lg font-bold leading-snug">{s.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        {/* Finish guidance */}
        <section className="bg-secondary py-16 md:py-24">
          <div className={sectionInner}>
            <h2 className={h2Class}>Choosing the Right Color, Sheen, and Finish</h2>
            <p className={leadClass}>
              There is no single best finish for every home. The right combination depends on wood
              species, existing coatings, desired appearance, household use, project conditions, and
              curing expectations. We review options with you during the estimate.
            </p>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {[
                {
                  icon: Palette,
                  title: "Color: natural vs. stained",
                  body: "Natural floors highlight the wood's own tone. Stains shift the color — warmer, deeper, lighter, or grey — and the species of wood affects how stain takes.",
                },
                {
                  icon: Sparkles,
                  title: "Sheen: matte to higher gloss",
                  body: "Matte and satin finishes hide minor wear and feel modern. Higher-sheen options show more light and depth but also more imperfection.",
                },
                {
                  icon: Shield,
                  title: "Water-based vs. oil-based",
                  body: "Water-based systems cure faster and have lower odor. Oil-based systems offer a warmer amber tone and a different cure profile. Either may be appropriate depending on the project.",
                },
              ].map((c) => {
                const Icon = c.icon;
                return (
                  <div key={c.title} className={cardClass}>
                    <span className={iconTile}>
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="font-heading text-lg font-bold leading-snug">{c.title}</h3>
                    <p className="text-[15px] leading-relaxed text-muted-foreground">{c.body}</p>
                  </div>
                );
              })}
            </div>
            <p className="mt-7 rounded-r-xl border-l-[3px] border-gold bg-card px-5 py-4 text-[15px] leading-relaxed">
              We recommend evaluating physical stain and finish samples on your floor before
              committing. Lighting, surrounding rooms, and existing trim all change how the final
              color reads.
            </p>
          </div>
        </section>

        {/* Local section */}
        <section className="bg-background py-16 md:py-24">
          <div className={`${sectionInner} grid items-start gap-12 lg:grid-cols-3`}>
            <div className="lg:col-span-2">
              <h2 className={`${h2Class} [text-wrap:balance]`}>{localTitle}</h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">{localBody}</p>
              {location.coastalNote && (
                <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground/90">
                  {location.coastalNote}
                </p>
              )}
            </div>
            <aside className="flex flex-col gap-6 rounded-xl border border-border bg-secondary p-7">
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
                        className="rounded-full border border-border bg-card px-3 py-1.5 text-sm font-semibold"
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

        {/* Testimonials */}
        <section className="bg-secondary py-16 md:py-24">
          <div className={sectionInner}>
            <h2 className={h2Class}>What Homeowners Say About AXO Floors</h2>
            <p className={leadClass}>
              A few of the reviews from the AXO Floors site. Locations are shown exactly as
              published.
            </p>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {verifiedTestimonials.map((t) => (
                <figure
                  key={t.name}
                  className="flex flex-col gap-3.5 rounded-xl bg-card p-7 shadow-lg"
                >
                  <div className="flex gap-0.5 text-gold" role="img" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                  <blockquote className="leading-relaxed">"{t.text}"</blockquote>
                  <figcaption className="mt-auto">
                    <p className="font-heading text-[15px] font-bold">{t.name}</p>
                    <p className="text-[13px] text-muted-foreground">{t.location}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* Nearby */}
        {publishedNearby.length > 0 && (
          <section className="bg-background py-16 md:py-24">
            <div className={sectionInner}>
              <h2 className={h2Class}>Nearby Areas We Serve</h2>
              <ul className="mt-6 flex flex-wrap gap-2.5">
                {publishedNearby.map((c) => (
                  <li key={c.slug}>
                    <SafeLink
                      to={`/service-areas/new-jersey/${c.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2.5 text-sm font-medium text-navy transition hover:border-gold"
                    >
                      <MapPin className="h-3.5 w-3.5 text-gold-warm" aria-hidden="true" />
                      {c.cityName}, {c.stateCode}
                    </SafeLink>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {/* FAQ — native <details> so the answers are in the server HTML */}
        <section className="bg-secondary py-16 md:py-24">
          <div className="mx-auto max-w-3xl px-5 md:px-10">
            <h2 className={`${h2Class} text-center`}>Frequently Asked Questions</h2>
            <div className="mt-10 rounded-xl bg-card shadow-lg">
              {faq.map((item, i) => (
                <details
                  key={i}
                  className="group border-b border-border px-6 py-[18px] last:border-b-0"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading font-semibold [&::-webkit-details-marker]:hidden">
                    <span>{item.q}</span>
                    <ChevronDown
                      className="h-[18px] w-[18px] shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <div className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
                    {item.a}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="bg-navy-dark py-16 text-center text-primary-foreground md:py-24">
          <div className="mx-auto max-w-3xl px-5">
            <h2 className="font-heading text-3xl font-bold leading-tight md:text-[40px] [text-wrap:balance]">
              Ready to See What Your Floors <span className="text-gold">Can Become?</span>
            </h2>
            <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-primary-foreground/85">
              Schedule an in-home estimate so AXO Floors can review your floor condition, discuss
              your goals, and recommend the right next step.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <a href="/schedule-estimate" className={primaryBtn}>
                <Calendar className="h-4 w-4" aria-hidden="true" /> Schedule a Free Estimate
              </a>
              <a href={`tel:${AXO_PHONE_TEL}`} className={ghostLight}>
                <Phone className="h-4 w-4" aria-hidden="true" /> {AXO_PHONE_DISPLAY}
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
