import { Check, MessageSquare, ShieldCheck } from "lucide-react";
import whyCrewPhoto from "@/assets/why-axo-crew-install.jpg.asset.json";
import { Eyebrow } from "./ui";

/** "Your Home Deserves Respect." section shared by the City Stack pages. */
export default function WhyAxo() {
  return (
    <section className="bg-background py-16 md:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 md:grid-cols-2 md:gap-16 md:px-10">
        <figure className="overflow-hidden rounded-lg shadow-lg">
          <img
            src={whyCrewPhoto.url}
            alt="AXO Floors crew member installing wood-look flooring planks in a home"
            loading="lazy"
            className="aspect-[4/3] w-full object-cover object-bottom"
          />
        </figure>
        <div>
          <Eyebrow>Why AXO Floors</Eyebrow>
          <h2 className="mt-5 font-heading text-3xl font-bold md:text-4xl">
            Your Home Deserves Respect.
          </h2>
          <p className="mt-5 leading-relaxed text-muted-foreground">
            Good work starts with listening. It continues with careful preparation and attention to
            every detail.
          </p>
          <ul className="mt-7 divide-y divide-border">
            {(
              [
                [Check, "Professional craftsmanship"],
                [MessageSquare, "Clear communication"],
                [ShieldCheck, "Respect for your home"],
              ] as const
            ).map(([I, title]) => (
              <li
                key={title}
                className="flex items-center gap-3 py-4 font-heading text-sm font-semibold"
              >
                <I aria-hidden="true" className="h-5 w-5 text-gold-warm" />
                {title}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
