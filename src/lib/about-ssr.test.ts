import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import About from "@/pages/About";
import { Route } from "@/routes/about";

describe("/about server render (Phase 0 PR 4a)", () => {
  it("renders the page content on the server with one H1", () => {
    const html = renderToString(
      createElement(MemoryRouter, { initialEntries: ["/about"] }, createElement(About)),
    );
    expect(html.match(/<h1[\s>]/g)).toHaveLength(1);
    expect(html).toContain("AXO Floors");
    expect(html).toContain("Our Values");
    expect(
      html
        .replace(/<[^>]+>/g, " ")
        .split(/\s+/)
        .filter(Boolean).length,
    ).toBeGreaterThan(300);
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
    expect(head.links).toEqual([{ rel: "canonical", href: "https://axofloorsnj.com/about" }]);
    expect(JSON.parse(head.scripts[0].children)["@type"]).toBe("AboutPage");
  });
});
