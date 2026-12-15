import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import Contact from "@/pages/Contact";
import { Route } from "@/routes/contact";

const contactSource = readFileSync(new URL("../pages/Contact.tsx", import.meta.url), "utf8");
const routeSource = readFileSync(new URL("../routes/contact.tsx", import.meta.url), "utf8");

describe("/contact server render (Phase 0 PR 4b)", () => {
  it("renders the page and the form on the server with one H1", () => {
    const html = renderToString(
      createElement(MemoryRouter, { initialEntries: ["/contact"] }, createElement(Contact)),
    );
    expect(html.match(/<h1[\s>]/g)).toHaveLength(1);
    expect(html).toContain("Have A Question?");
    expect(html).toContain("<form");
    expect(html).toContain("Walkthrough and Proposal");
  });

  it("loads the Supabase client only in the browser (it touches localStorage at import)", () => {
    expect(contactSource).not.toMatch(/^import .*integrations\/supabase\/client/m);
    expect(contactSource).toMatch(/import\("@\/integrations\/supabase\/client"\)/);
    expect(contactSource).toMatch(/useEffect\(\(\) => \{ void loadSupabaseClient\(\)/);
    expect(contactSource).toContain("submitPublicLead(supabase,");
  });

  it("mounts the Toaster so form messages still show outside the legacy App", () => {
    expect(routeSource).toContain("<Toaster />");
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
    expect(head.links).toEqual([{ rel: "canonical", href: "https://axofloorsnj.com/contact" }]);
    expect(JSON.parse(head.scripts[0].children)["@type"]).toBe("ContactPage");
  });

  it("asks for an email or phone before sending (the lead RPC rejects a lead with neither)", () => {
    expect(contactSource).toMatch(/if \(!formData\.email\.trim\(\) && !formData\.phone\.trim\(\)\) \{/);
    expect(contactSource).toContain("Please add your email or phone so we can reply");
    const html = renderToString(createElement(MemoryRouter, { initialEntries: ["/contact"] }, createElement(Contact)));
    expect(html).toContain("one is required");
    // the check runs before the Supabase client is loaded
    expect(contactSource.indexOf("Please add your email or phone")).toBeLessThan(contactSource.indexOf("await loadSupabaseClient()"));
  });
});
