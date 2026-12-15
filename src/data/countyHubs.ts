// County hub data for the City Stack (Phase 1).
// Towns are listed by name; a town links to its city page only when that page
// is published in njLocations. Towns without a page are rendered as plain text.
import { getPublishedLocations } from "@/data/njLocations";

export interface CountyTownLink {
  name: string;
  href: string | null;
}

export const MONMOUTH_COUNTY_PATH = "/service-areas/new-jersey/monmouth-county";

/** Towns AXO serves in Monmouth County (owner list, 2026-12-15). */
export const MONMOUTH_TOWNS: readonly string[] = [
  "Asbury Park", "Atlantic Highlands", "Belmar", "Brielle", "Colts Neck", "Eatontown",
  "Fair Haven", "Freehold", "Hazlet", "Holmdel", "Howell", "Little Silver", "Long Branch",
  "Manalapan", "Manasquan", "Marlboro", "Matawan", "Middletown", "Monmouth Beach", "Neptune",
  "Oakhurst (Ocean Township)", "Oceanport", "Red Bank", "Rumson", "Sea Bright", "Sea Girt",
  "Shrewsbury", "Spring Lake", "Tinton Falls", "Wall Township", "West Long Branch",
];

/** Towns shown as cards at the top of the hub (each must have a published page). */
export const MONMOUTH_FEATURED_SLUGS: readonly string[] = ["long-branch", "fair-haven", "middletown"];

const cityPath = (slug: string) => `/service-areas/new-jersey/${slug}`;

/** Town labels whose page uses a different city name (label -> njLocations cityName). */
const TOWN_PAGE_ALIASES: Readonly<Record<string, string>> = {
  "Oakhurst (Ocean Township)": "Oakhurst",
};

export function monmouthTownLinks(): CountyTownLink[] {
  const pages = new Map(
    getPublishedLocations()
      .filter((l) => l.county === "Monmouth")
      .map((l) => [l.cityName.toLowerCase(), cityPath(l.slug)] as const),
  );
  return MONMOUTH_TOWNS.map((name) => ({
    name,
    href: pages.get((TOWN_PAGE_ALIASES[name] ?? name).toLowerCase()) ?? null,
  }));
}

export function monmouthFeaturedTowns(): { name: string; href: string }[] {
  const bySlug = new Map(getPublishedLocations().map((l) => [l.slug, l] as const));
  return MONMOUTH_FEATURED_SLUGS.flatMap((slug) => {
    const loc = bySlug.get(slug);
    return loc && loc.county === "Monmouth" ? [{ name: loc.cityName, href: cityPath(slug) }] : [];
  });
}
