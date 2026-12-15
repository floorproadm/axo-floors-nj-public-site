import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import RefinishingCityPage, { refinishingCityFaqs } from "@/pages/RefinishingCityPage";
import { Route } from "@/routes/service-areas.new-jersey.$slug_.hardwood-floor-refinishing";
import { getPublishedLocations } from "@/data/njLocations";
import { MONMOUTH_COUNTY_PATH } from "@/data/countyHubs";
import { REFINISH_FAQS } from "@/components/refinishing/sections";
import {
  REFINISHING_CITY_INDEXABLE,
  indexableRefinishingCityPaths,
  isRefinishingCityIndexable,
  refinishingCityPath,
} from "@/data/refinishingCityPages";

const read = (p: string) => readFileSync(new URL(p, import.meta.url), "utf8");
const routeSource = read(
  "../routes/service-areas.new-jersey.$slug_.hardwood-floor-refinishing.tsx",
);
const sitemapSource = read("../routes/sitemap[.]xml.ts");
const render = (slug: string) => {
  const loc = getPublishedLocations().find((l) => l.slug === slug)!;
  return renderToString(
    createElement(
      MemoryRouter,
      { initialEntries: [refinishingCityPath(slug)] },
      createElement(RefinishingCityPage, { location: loc }),
    ),
  );
};
const decode = (s: string) =>
  s
    .replace(/<!--.*?-->/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"');

describe("Refinishing × city pages (City Stack level 3)", () => {
  const locations = getPublishedLocations();

  it("uses the URL pattern /service-areas/new-jersey/{city}/hardwood-floor-refinishing", () => {
    expect(refinishingCityPath("fair-haven")).toBe(
      "/service-areas/new-jersey/fair-haven/hardwood-floor-refinishing",
    );
  });

  it.each(locations.map((l) => [l.slug, l] as const))(
    "%s renders the model sections with approved copy",
    (slug, loc) => {
      const html = render(slug);
      const h1 = decode(html.match(/<h1[^>]*>(.*?)<\/h1>/s)?.[1] ?? "").replace(/<[^>]+>/g, "");
      expect(html.match(/<h1[\s>]/g)).toHaveLength(1);
      expect(h1).toBe(`Hardwood Floor Refinishing in ${loc.cityName}, ${loc.stateCode}.`);
      const text = decode(html)
        .replace(/<[^>]+>/g, " ")
        .replace(/\s+/g, " ");
      for (const heading of [
        "Worn Floors Don't Always Need Replacing.",
        "The Refinishing Process.",
        "The Right Finish Makes the Difference.",
        "See the Difference.",
        `Our Services in ${loc.cityName}.`,
        `${loc.cityName} Homeowners Ask.`,
        `Refinishing Near ${loc.cityName}.`,
        "More for Your Home.",
      ]) {
        expect(text).toContain(heading);
      }
      for (const [, a] of refinishingCityFaqs(loc.cityName)) expect(text).toContain(a);
      expect(html).toContain('id="work"');
      expect(html).toContain(`href="/service-areas/new-jersey/${slug}"`);
      for (const n of loc.nearbyCitySlugs.filter((s) => locations.some((l) => l.slug === s))) {
        expect(html).toContain(`href="${refinishingCityPath(n)}"`);
      }
      const hub = `href="${MONMOUTH_COUNTY_PATH}"`;
      if (loc.county === "Monmouth") expect(html).toContain(hub);
      else expect(html).not.toContain(hub);
      expect(html.toLowerCase()).not.toContain("dustless");
    },
  );

  it("FAQ answers are the approved /refinishing answers, word for word", () => {
    const approved = REFINISH_FAQS.map(([, a]) => a);
    for (const [, a] of refinishingCityFaqs("Rumson")) expect(approved).toContain(a);
  });

  it("stays out of Google until the owner lists the city (noindex + not in sitemap; update when a city is listed)", () => {
    expect(REFINISHING_CITY_INDEXABLE.size).toBe(0);
    expect(locations.every((l) => !isRefinishingCityIndexable(l.slug))).toBe(true);
    expect(indexableRefinishingCityPaths()).toEqual([]);
    expect(routeSource).toMatch(
      /isRefinishingCityIndexable\(loc\.slug\) \? "index, follow" : "noindex, follow"/,
    );
    expect(sitemapSource).toContain("...indexableRefinishingCityPaths()");
  });

  it("head() emits noindex, a self canonical and a FAQPage equal to the visible FAQ; unknown slugs 404", () => {
    const loc = locations.find((l) => l.slug === "little-silver")!;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const opts = Route.options as any;
    const head = opts.head({ loaderData: { loc } });
    expect(head.meta).toContainEqual({ name: "robots", content: "noindex, follow" });
    expect(head.links).toEqual([
      { rel: "canonical", href: `https://axofloorsnj.com${refinishingCityPath("little-silver")}` },
    ]);
    const faqLd = head.scripts
      .map((sc: { children: string }) => JSON.parse(sc.children))
      .find((d: { "@type": string }) => d["@type"] === "FAQPage");
    expect(
      faqLd.mainEntity.map((q: { name: string; acceptedAnswer: { text: string } }) => [
        q.name,
        q.acceptedAnswer.text,
      ]),
    ).toEqual(refinishingCityFaqs("Little Silver"));
    expect(opts.loader({ params: { slug: "little-silver" } }).loc.slug).toBe("little-silver");
    expect(() => opts.loader({ params: { slug: "nowhere" } })).toThrow();
  });

  it("server-renders with the mobile estimate bar and a full-page-load router", () => {
    expect(routeSource).toMatch(/<StickyEstimateBar[^>]*fullPageNavigation/);
    expect(routeSource).toMatch(/<Router location=\{path\}/);
    expect(routeSource).toContain("ssr: true");
  });
});
