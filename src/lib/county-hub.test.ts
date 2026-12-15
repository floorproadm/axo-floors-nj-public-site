// @ts-nocheck -- vitest is run via bunx, matching existing project tests.
import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { getPublishedLocations } from "@/data/njLocations";
import {
  MONMOUTH_COUNTY_PATH,
  MONMOUTH_FEATURED_SLUGS,
  MONMOUTH_TOWNS,
  monmouthFeaturedTowns,
  monmouthTownLinks,
} from "@/data/countyHubs";
import { MONMOUTH_FAQS } from "@/pages/MonmouthCountyHub";
import { REFINISH_FAQS } from "@/components/refinishing/sections";

const read = (p: string) => readFileSync(new URL(p, import.meta.url), "utf8");
const routeSource = read("../routes/service-areas.new-jersey.monmouth-county.tsx");
const pageSource = read("../pages/MonmouthCountyHub.tsx");
const sitemapSource = read("../routes/sitemap[.]xml.ts");

const publishedPaths = new Set(getPublishedLocations().map((l) => `/service-areas/new-jersey/${l.slug}`));

describe("Monmouth County hub", () => {
  it("lives at the county URL and is listed in the sitemap", () => {
    expect(MONMOUTH_COUNTY_PATH).toBe("/service-areas/new-jersey/monmouth-county");
    expect(routeSource).toContain('createFileRoute("/service-areas/new-jersey/monmouth-county")');
    expect(sitemapSource).toContain('"/service-areas/new-jersey/monmouth-county"');
  });

  it("server-renders through the marketing-page pattern, not a client-only shell", () => {
    expect(routeSource).not.toMatch(/ssr:\s*false|ClientOnly/);
    expect(routeSource).toMatch(/<Router location=\{MONMOUTH_COUNTY_PATH\}/);
    expect(routeSource).toContain("StickyEstimateBar");
    expect(routeSource).toMatch(/rel: "canonical"/);
  });

  it("links a town only when its city page is published", () => {
    const links = monmouthTownLinks();
    expect(links).toHaveLength(MONMOUTH_TOWNS.length);
    for (const t of links) {
      if (t.href) expect(publishedPaths.has(t.href)).toBe(true);
    }
    expect(links.find((t) => t.name === "Oakhurst (Ocean Township)")?.href).toBe("/service-areas/new-jersey/oakhurst");
    // Towns without a page stay plain text (no invented URLs).
    expect(links.find((t) => t.name === "Manalapan")?.href).toBeNull();
    expect(links.find((t) => t.name === "Fair Haven")?.href).toBe("/service-areas/new-jersey/fair-haven");
  });

  it("features only published Monmouth towns", () => {
    const featured = monmouthFeaturedTowns();
    expect(featured).toHaveLength(MONMOUTH_FEATURED_SLUGS.length);
    for (const t of featured) expect(publishedPaths.has(t.href)).toBe(true);
  });

  it("reuses the approved /refinishing FAQ answers word for word", () => {
    const answers = MONMOUTH_FAQS.filter(([q]) => /^(How much|How long|Can I stay|Can I change)/.test(q)).map(([, a]) => a);
    expect(answers).toHaveLength(4);
    const approved = REFINISH_FAQS.map(([, a]) => a);
    for (const a of answers) expect(approved).toContain(a);
  });

  it("links every published Monmouth County city page", () => {
    const linked = new Set(monmouthTownLinks().flatMap((t) => (t.href ? [t.href] : [])));
    const monmouthPages = getPublishedLocations()
      .filter((l) => l.county === "Monmouth")
      .map((l) => `/service-areas/new-jersey/${l.slug}`);
    for (const path of monmouthPages) expect(linked.has(path)).toBe(true);
  });

  it("server-renders the FAQ answers that the FAQPage schema lists", () => {
    expect(pageSource).toMatch(/<AccordionContent forceMount/);
  });

  it("never uses the word dustless", () => {
    const sources = [pageSource, routeSource, read("../components/county/ServicesShowcase.tsx"), read("../data/countyHubs.ts")];
    expect(sources.join("").toLowerCase()).not.toContain("dustless");
  });
});
