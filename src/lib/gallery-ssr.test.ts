import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { Route } from "@/routes/gallery";

const gallerySource = readFileSync(new URL("../pages/Gallery.tsx", import.meta.url), "utf8");
const routeSource = readFileSync(new URL("../routes/gallery.tsx", import.meta.url), "utf8");

describe("/gallery server render (Phase 0 PR 4c)", () => {
  it("loads the Supabase client on demand (it touches localStorage at import)", () => {
    expect(gallerySource).not.toMatch(/^import .*integrations\/supabase\/client/m);
    expect(gallerySource).toMatch(/import\("@\/integrations\/supabase\/client"\)/);
    expect((gallerySource.match(/const supabase = await loadSupabase\(\);/g) ?? []).length).toBe(2);
  });

  it("route follows the marketing-page pattern with a Toaster for the page's error toast", () => {
    expect(routeSource).toMatch(/<Router location="\/gallery" navigator=\{navigator\}>/);
    expect(routeSource).toContain("<Toaster />");
    expect(routeSource).toMatch(/<StickyEstimateBar pathname="\/gallery" fullPageNavigation \/>/);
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
    expect(head.links).toEqual([{ rel: "canonical", href: "https://axofloorsnj.com/gallery" }]);
    expect(JSON.parse(head.scripts[0].children)["@type"]).toBe("CollectionPage");
  });
});
