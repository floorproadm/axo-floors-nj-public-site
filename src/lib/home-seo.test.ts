// @ts-nocheck -- vitest is run via bunx, matching existing project tests.
import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { HOME_DESCRIPTION, HOME_KEYWORDS, HOME_TITLE, HOME_URL, homeHead } from "./home-seo";

const routeSource = readFileSync(new URL("../routes/index.tsx", import.meta.url), "utf8");
const pageSource = readFileSync(new URL("../pages/Index.tsx", import.meta.url), "utf8");

describe("home page metadata and SSR", () => {
  it("server-renders the home route instead of a client-only App shell", () => {
    expect(routeSource).toMatch(/ssr:\s*true/);
    expect(routeSource).not.toMatch(/ClientOnly/);
    expect(routeSource).toMatch(/head:\s*homeHead/);
  });

  it("gives the SSR head one title, description and canonical", () => {
    const head = homeHead();
    expect(head.meta.filter((m) => "title" in m)).toEqual([{ title: HOME_TITLE }]);
    expect(head.meta).toContainEqual({ name: "description", content: HOME_DESCRIPTION });
    expect(head.meta).toContainEqual({ name: "keywords", content: HOME_KEYWORDS });
    expect(HOME_DESCRIPTION.length).toBeLessThanOrEqual(155);
    expect(head.links).toEqual([{ rel: "canonical", href: HOME_URL }]);
    expect(HOME_URL).toBe("https://axofloorsnj.com/");
  });

  it("keeps the page's SEOHead on the same values as the SSR head", () => {
    expect(pageSource).toMatch(/<SEOHead title=\{HOME_TITLE\} description=\{HOME_DESCRIPTION\} keywords=\{HOME_KEYWORDS\} canonical=\{HOME_URL\} \/>/);
  });

  it("states the NJ, NY and PA service area without unprovable ranking claims", () => {
    expect(HOME_TITLE).toContain("NJ, NY & PA");
    expect(`${HOME_TITLE} ${HOME_DESCRIPTION} ${HOME_KEYWORDS}`).not.toMatch(/#1|Newark|Jersey City/);
  });
});
