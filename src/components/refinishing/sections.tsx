import { Link } from "react-router-dom";
import { ArrowRight, Droplets, Layers, Palette, ScanLine, SunMedium } from "lucide-react";
import stainImg from "@/assets/stain-process-work.jpg";
import { Eyebrow, primaryBtn } from "@/components/county/ui";

// Refinishing sections shared by /refinishing and the refinishing city pages
// (/service-areas/new-jersey/$slug/hardwood-floor-refinishing). Owner-approved copy:
// edit it here and both pages change.

export const REFINISH_STEPS = [
  [
    "Jobsite Protection",
    "We protect nearby surfaces and prepare the work area with professional dust-control measures.",
  ],
  ["Rough Sanding", "We remove the old finish and surface wear to prepare the wood."],
  ["Edging & Detail Work", "We carefully sand edges, corners, and hard-to-reach areas."],
  [
    "Surface Refinement",
    "When suitable, we use advanced equipment such as the Lägler TRIO or Bona Power Drive to refine the surface.",
  ],
  ["Final Preparation", "We complete detailed sanding and clean the floor before finishing."],
  [
    "Stain or Natural Finish",
    "We help you select a natural look or approve stain samples on the floor.",
  ],
  [
    "Professional Finish",
    "We apply the selected finish system using the appropriate preparation and drying procedures.",
  ],
  [
    "Final Inspection",
    "We inspect the result and explain the recommended care and curing precautions.",
  ],
];

export const REFINISH_FAQS = [
  [
    "Can my hardwood floors be refinished?",
    "Many hardwood floors can be refinished, but it depends on the type, thickness, and condition of the wood. We inspect your floors and explain your options.",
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
    "Is the sanding process dust-free?",
    "No sanding process is completely dust-free. We use professional dust-collection equipment and work-area protection to reduce dust.",
  ],
  [
    "Can I stay in my home during refinishing?",
    "Sometimes. It depends on the work area, home layout, and products used. We'll discuss access and precautions before starting.",
  ],
  [
    "Can I change my floor color?",
    "In many cases, yes. We can review natural and stain options, including samples on your floor when appropriate.",
  ],
  [
    "When can I walk on my floors again?",
    "It depends on the finish and curing conditions. We provide care instructions for foot traffic, furniture, and rugs.",
  ],
  [
    "Will refinishing remove all damage?",
    "Refinishing removes many surface marks. Deep stains, dents, or damaged boards may need additional repairs.",
  ],
];

/** "Worn Floors Don't Always Need Replacing." */
export function RefinishProblem() {
  return (
    <section className="bg-background py-16 md:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:grid-cols-12 md:px-10">
        <div className="md:col-span-5">
          <Eyebrow>Restore What You Already Have</Eyebrow>
          <h2 className="mt-5 font-heading text-3xl font-bold leading-tight md:text-4xl">
            Worn Floors Don't Always Need Replacing.
          </h2>
          <p className="mt-6 leading-relaxed text-muted-foreground">
            Scratches, dull spots, and worn finish can make good hardwood look old.
          </p>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            We restore existing hardwood with professional sanding, dust-control measures, and
            carefully selected finishes.
          </p>
        </div>
        <div className="md:col-span-7">
          <ul className="grid gap-4 sm:grid-cols-3">
            {[
              [ScanLine, "Surface Scratches & Wear", "Remove worn finish and many surface marks."],
              [
                Palette,
                "Outdated Floor Color",
                "Explore a new stain or restore a natural wood look.",
              ],
              [
                SunMedium,
                "Dull & Uneven Finish",
                "Renew the surface for a more consistent appearance.",
              ],
            ].map(([Icon, t, d]) => {
              const I = Icon as typeof ScanLine;
              return (
                <li
                  key={t as string}
                  className="rounded-lg border border-border bg-card p-6 shadow-sm"
                >
                  <I className="h-6 w-6 text-gold-warm" aria-hidden />
                  <h3 className="mt-4 font-heading text-base font-bold">{t as string}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {d as string}
                  </p>
                </li>
              );
            })}
          </ul>
          <div className="mt-8 flex justify-center sm:justify-start">
            <Link to="/get-started" className={primaryBtn}>
              Find Out What Your Floors Need <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/** "The Refinishing Process." (8 steps, navy). */
export function RefinishProcess() {
  return (
    <section className="bg-navy py-16 text-primary-foreground md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="max-w-2xl">
          <Eyebrow light>How We Work</Eyebrow>
          <h2 className="mt-5 font-heading text-3xl font-bold md:text-4xl">
            The Refinishing Process.
          </h2>
          <p className="mt-3 font-heading text-lg text-gold">Where the Final Result Begins.</p>
          <p className="mt-6 leading-relaxed text-primary-foreground/80">
            A beautiful finish starts with proper preparation.
          </p>
          <p className="mt-2 leading-relaxed text-primary-foreground/80">
            Our process focuses on the details that make a difference.
          </p>
        </div>
        <ol className="mt-14 grid gap-px overflow-hidden rounded-lg bg-primary-foreground/10 sm:grid-cols-2 lg:grid-cols-4">
          {REFINISH_STEPS.map(([t, d], i) => (
            <li key={t} className="bg-navy p-6 md:p-8">
              <span className="font-heading text-3xl font-bold text-gold">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 font-heading text-base font-bold">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-primary-foreground/75">{d}</p>
            </li>
          ))}
        </ol>
        <p className="mt-12 text-center font-heading text-sm font-semibold uppercase tracking-[0.18em] text-gold">
          Precision in Every Step. Quality in Every Detail.
        </p>
      </div>
    </section>
  );
}

/** "The Right Finish Makes the Difference." */
export function RefinishFinish() {
  return (
    <section className="bg-background pb-16 pt-10 md:pb-24 md:pt-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:grid-cols-12 md:px-10">
        <figure className="overflow-hidden rounded-lg shadow-lg md:col-span-5">
          <img
            src={stainImg}
            alt="Stain being applied to a sanded hardwood floor by AXO Floors"
            loading="lazy"
            className="h-full min-h-72 w-full object-cover"
          />
        </figure>
        <div className="md:col-span-7">
          <Eyebrow>Find Your Look</Eyebrow>
          <h2 className="mt-5 font-heading text-3xl font-bold md:text-4xl">
            The Right Finish Makes the Difference.
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            The color and sheen of your hardwood can change the feel of your entire home.
          </p>
          <ul className="mt-8 divide-y divide-border border-y border-border">
            {[
              [Layers, "Natural Hardwood", "Bring out the wood's original color and grain."],
              [
                Palette,
                "Custom Stain Colors",
                "Explore different tones and review on-floor samples when staining is selected.",
              ],
              [
                Droplets,
                "Finish Sheen",
                "Choose from the sheen options available for your finishing system.",
              ],
            ].map(([Icon, t, d]) => {
              const I = Icon as typeof Layers;
              return (
                <li key={t as string} className="flex gap-4 py-5">
                  <I className="mt-1 h-5 w-5 shrink-0 text-gold-warm" aria-hidden />
                  <div>
                    <h3 className="font-heading font-bold">{t as string}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{d as string}</p>
                  </div>
                </li>
              );
            })}
          </ul>
          <p className="mt-6 text-sm leading-relaxed">
            We work with professional products from LOBA and Bona to help you achieve the look you
            want.
          </p>
          <div className="mt-6 flex justify-center sm:justify-start">
            <Link to="/stain-gallery" className={primaryBtn}>
              Explore Colors & Finishes <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
