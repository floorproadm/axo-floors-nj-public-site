// Refinishing × city pages (City Stack level 3):
// /service-areas/new-jersey/{city}/hardwood-floor-refinishing
// Every published NJ city gets one. A page enters Google's index and the sitemap
// only when its slug is listed in REFINISHING_CITY_INDEXABLE, which the owner does
// once that city has a real AXO refinishing job (photos + client consent).
import { getPublishedLocations, type NJLocation } from "@/data/njLocations";

export const REFINISHING_SERVICE_SLUG = "hardwood-floor-refinishing";

/**
 * Cities whose refinishing page is indexable. Empty until a real local job exists.
 * When adding a slug, in the same PR also link the page from that city's page
 * (CityPageSSR), so it is reachable by navigation and not only through the sitemap.
 */
export const REFINISHING_CITY_INDEXABLE: ReadonlySet<string> = new Set<string>([]);

export const refinishingCityPath = (citySlug: string) =>
  `/service-areas/new-jersey/${citySlug}/${REFINISHING_SERVICE_SLUG}`;

export function getRefinishingCity(citySlug: string): NJLocation | undefined {
  return getPublishedLocations().find((l) => l.slug === citySlug);
}

export const isRefinishingCityIndexable = (citySlug: string) =>
  REFINISHING_CITY_INDEXABLE.has(citySlug);

/** Paths listed in the sitemap (indexable pages only). */
export const indexableRefinishingCityPaths = () =>
  getPublishedLocations()
    .filter((l) => isRefinishingCityIndexable(l.slug))
    .map((l) => refinishingCityPath(l.slug));
