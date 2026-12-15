import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import CityPageSSR from "@/components/locations/ssr/CityPageSSR";
import { getPublishedLocations } from "@/data/njLocations";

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

describe("City page template (new visual)", () => {
  const locations = getPublishedLocations();

  it.each(locations.map((l) => [l.slug, l] as const))(
    "%s keeps its own H1 and local copy in the server HTML",
    (_slug, loc) => {
      const html = renderToString(createElement(CityPageSSR, { location: loc }));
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

  it("shows the mobile estimate bar on every city page", () => {
    expect(routeSource).toMatch(/<StickyEstimateBar[^>]*fullPageNavigation/);
  });

  it("never uses the word dustless", () => {
    const tpl = readFileSync(
      new URL("../components/locations/ssr/CityPageSSR.tsx", import.meta.url),
      "utf8",
    );
    expect(tpl.toLowerCase()).not.toContain("dustless");
  });
});
