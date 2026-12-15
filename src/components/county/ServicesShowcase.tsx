import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import serviceSandingImg from "@/assets/service-sanding-crew-cropped.jpg";
import serviceInstallAsset from "@/assets/axo-vinyl-plank-install.jpg.asset.json";
import stairsRailingsImg from "@/assets/stairs-railings.jpg.asset.json";

// Shared services block for City Stack pages. Copy and photos mirror the
// home page service cards; each page passes only its own title.
const services = [
  {
    title: "Sanding & Refinishing",
    description: "Restore worn hardwood with professional sanding, dust-control measures, and carefully selected finishes.",
    href: "/refinishing",
    features: ["Dust-controlled sanding", "Custom stain options", "Premium finish"],
    cta: "Explore Refinishing",
    image: serviceSandingImg,
    alt: "AXO Floors crew sanding a hardwood floor",
    imagePosition: "object-center",
    featured: true,
  },
  {
    title: "Flooring Installation",
    description: "From hardwood to luxury vinyl plank, we focus on proper preparation, precise installation, and clean finishing details.",
    href: "/installation",
    features: ["Solid, Engineered Hardwood and LVP", "Straight • Diagonal • Herringbone • Chevron", "Custom transitions & details"],
    cta: "Explore Flooring",
    image: serviceInstallAsset.url,
    alt: "AXO Floors installing new flooring planks",
    imagePosition: "object-[60%_50%]",
    featured: false,
  },
  {
    title: "Stairs & Railings",
    description: "Restore existing stairs or update your staircase with new treads, handrails, and balusters.",
    href: "/stairs",
    features: ["S&F or Stair Refinish", "Treads & Risers", "Railings & Balusters"],
    cta: "Explore Stair Services",
    image: stairsRailingsImg.url,
    alt: "Hardwood staircase with railings and balusters by AXO Floors",
    imagePosition: "object-[55%_45%]",
    featured: false,
  },
] as const;

interface ServicesShowcaseProps {
  title: string;
}

const ServicesShowcase = ({ title }: ServicesShowcaseProps) => (
  <section className="bg-navy py-16 text-primary-foreground md:py-24">
    <div className="mx-auto max-w-7xl px-5 md:px-10">
      <p className="font-heading text-xs font-semibold uppercase tracking-[0.22em] text-gold">
        <span aria-hidden className="mr-3 inline-block h-px w-8 align-middle bg-gold" />
        Our Services
      </p>
      <h2 className="mt-5 font-heading text-3xl font-bold md:text-4xl">{title}</h2>
      <p className="mt-4 max-w-2xl leading-relaxed text-primary-foreground/80">
        Every service is delivered with the precision and care your project deserves.
      </p>
      <ul className="mt-10 grid gap-6 md:grid-cols-3">
        {services.map((s) => (
          <li
            key={s.title}
            className={`flex flex-col overflow-hidden rounded-2xl shadow-xl ${s.featured ? "bg-gold" : "bg-card"}`}
          >
            <img src={s.image} alt={s.alt} loading="lazy" className={`aspect-[16/10] w-full object-cover ${s.imagePosition}`} />
            <div className="flex flex-1 flex-col gap-3 p-6 md:p-7">
              <h3 className="font-heading text-xl font-bold text-navy">{s.title}</h3>
              <p className={`text-[15px] leading-relaxed ${s.featured ? "text-navy" : "text-muted-foreground"}`}>{s.description}</p>
              <ul className="mt-1 space-y-2">
                {s.features.map((f) => (
                  <li key={f} className={`flex items-start gap-2.5 text-sm ${s.featured ? "text-navy" : "text-muted-foreground"}`}>
                    <Check className={`mt-0.5 h-4 w-4 shrink-0 ${s.featured ? "text-navy" : "text-gold-warm"}`} aria-hidden />
                    {f}
                  </li>
                ))}
              </ul>
              <Link to={s.href} className="mt-auto inline-flex items-center gap-2 pt-2 font-heading text-sm font-bold text-navy">
                {s.cta} <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-8 text-center text-[15px] text-primary-foreground/80">
        Choosing a color or sheen?{" "}
        <Link to="/finishes" className="font-bold text-gold">Explore Colors &amp; Finishes →</Link>
      </p>
    </div>
  </section>
);

export default ServicesShowcase;
