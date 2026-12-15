import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import StainGallery from "@/pages/StainGallery";
import { Route } from "@/routes/stain-gallery";

describe("/stain-gallery server render (Phase 0 PR 4d)", () => {
  it("renders the page on the server with one H1 and the stain swatches", () => {
    const html = renderToString(
      createElement(
        MemoryRouter,
        { initialEntries: ["/stain-gallery"] },
        createElement(StainGallery),
      ),
    );
    expect(html.match(/<h1[\s>]/g)).toHaveLength(1);
    expect(html).toContain("WHITE OAK");
    expect(html).toContain("RED OAK");
    expect((html.match(/<img /g) ?? []).length).toBeGreaterThan(20);
  });

  it("route mounts the Toaster (the page uses useToast) and the mobile estimate bar", () => {
    const routeSource = readFileSync(new URL("../routes/stain-gallery.tsx", import.meta.url), "utf8");
    expect(routeSource).toMatch(/<Router location="\/stain-gallery" navigator=\{navigator\}>/);
    expect(routeSource).toContain("<Toaster />");
    expect(routeSource).toMatch(/<StickyEstimateBar pathname="\/stain-gallery" fullPageNavigation \/>/);
  });

  it("head() owns one title, description, canonical and JSON-LD", () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const opts = Route.options as any;
    const head = opts.head();
    expect(opts.ssr).toBe(true);
    expect(head.meta.filter((m: { title?: string }) => m.title)).toHaveLength(1);
    expect(
      head.meta.find((m: { name?: string }) => m.name === "description").content.length,
    ).toBeLessThanOrEqual(160);
    expect(head.links).toEqual([
      { rel: "canonical", href: "https://axofloorsnj.com/stain-gallery" },
    ]);
    expect(JSON.parse(head.scripts[0].children)["@type"]).toBe("CollectionPage");
  });
});
