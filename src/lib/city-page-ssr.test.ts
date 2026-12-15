import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import CityPageSSR from "@/components/locations/ssr/CityPageSSR";
import { getPublishedLocations } from "@/data/njLocations";
import { MONMOUTH_COUNTY_PATH } from "@/data/countyHubs";

const routeSource = readFileSync(
  new URL("../routes/service-areas.new-jersey.$slug.tsx", import.meta.url),
  "utf8",
);

// Strip tags and decode the few entities React emits, so text checks ignore markup.
const text = (html: string) =>
  html
    .replace(/<!--.*?-->/g, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, " ");

describe("City page template (City Stack layout)", () => {
  const locations = getPublishedLocations();

  it.each(locations.map((l) => [l.slug, l] as const))(
    "%s keeps its own H1 and local copy in the server HTML",
    (_slug, loc) => {
      const html = renderToString(
        createElement(
          MemoryRouter,
          { initialEntries: [`/service-areas/new-jersey/${loc.slug}`] },
          createElement(CityPageSSR, { location: loc }),
        ),
      );
      const body = text(html);
      expect(html.match(/<h1[\s>]/g)).toHaveLength(1);
      // Exact H1 text, tags stripped without adding spaces, so a broken split shows up.
      const h1 = (html.match(/<h1[^>]*>(.*?)<\/h1>/s)?.[1] ?? "")
        .replace(/<!--.*?-->/g, "")
        .replace(/<[^>]+>/g, "")
        .replace(/&amp;/g, "&");
      expect(h1).toBe(loc.h1);
      expect(body).toContain(loc.localOverview ?? loc.localFlooringInformation);
      for (const f of loc.localFaqs ?? []) {
        expect(body).toContain(f.q);
        expect(body).toContain(f.a);
      }
    },
  );

  it.each(locations.map((l) => [l.slug, l] as const))(
    "%s has the City Stack sections and links",
    (_slug, loc) => {
      const html = renderToString(
        createElement(
          MemoryRouter,
          { initialEntries: [`/service-areas/new-jersey/${loc.slug}`] },
          createElement(CityPageSSR, { location: loc }),
        ),
      );
      const body = text(html);
      for (const heading of [
        `What We Do in ${loc.cityName}.`,
        "See the Difference.",
        "Your Home Deserves Respect.",
        `${loc.cityName} Homeowners Ask.`,
        `Near ${loc.cityName}.`,
      ]) {
        expect(body).toContain(heading);
      }
      expect(html).toContain('id="work"');
      expect(html).toContain('href="/get-started"');
      const hubLink = `href="${MONMOUTH_COUNTY_PATH}"`;
      if (loc.county === "Monmouth") expect(html).toContain(hubLink);
      else expect(html).not.toContain(hubLink);
    },
  );

  it("shows the mobile estimate bar on every city page", () => {
    expect(routeSource).toMatch(/<StickyEstimateBar[^>]*fullPageNavigation/);
    expect(routeSource).toMatch(/<Router location=\{path\}/);
  });

  it("never uses the word dustless (rendered pages and shared county components)", () => {
    for (const loc of locations) {
      const html = renderToString(
        createElement(
          MemoryRouter,
          { initialEntries: [`/service-areas/new-jersey/${loc.slug}`] },
          createElement(CityPageSSR, { location: loc }),
        ),
      );
      expect(html.toLowerCase()).not.toContain("dustless");
    }
    for (const f of ["ProjectProof.tsx", "WhyAxo.tsx", "ui.tsx", "ServicesShowcase.tsx"]) {
      const src = readFileSync(new URL(`../components/county/${f}`, import.meta.url), "utf8");
      expect(src.toLowerCase()).not.toContain("dustless");
    }
  });
});
