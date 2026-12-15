// @ts-nocheck -- vitest is run via bunx, matching existing project tests.
import { readFileSync, readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  MARKETING_HOSTS, OPERATIONAL_ORIGIN, TOKEN_SHAPES, assertOperationalOrigin, operationalMethodNotAllowed, operationalRedirect,
} from "./operational-redirect";

const EST = "a".repeat(48);
const INV = "b".repeat(32);
const INV_UUID = "11111111-2222-4333-8444-555555555555";
const MEAS = "c".repeat(48);

describe("operational token redirects (TB-040 W1, DEC-059)", () => {
  it("R1 /estimate, /invoice and /m answer 302 to the same path on FloorPRO", () => {
    for (const [route, tok] of [["estimate", EST], ["invoice", INV], ["invoice", INV_UUID], ["m", MEAS]] as const) {
      const r = operationalRedirect(route, tok);
      expect(r.status).toBe(302);
      expect(r.headers.get("Location")).toBe(`https://floorpro.app/${route}/${tok}`);
    }
  });

  it("R2 no-store, no-referrer and noindex on redirects and on 404", () => {
    for (const r of [operationalRedirect("estimate", EST), operationalRedirect("estimate", "bad")]) {
      expect(r.headers.get("Cache-Control")).toBe("no-store");
      expect(r.headers.get("Referrer-Policy")).toBe("no-referrer");
      expect(r.headers.get("X-Robots-Tag")).toBe("noindex");
    }
  });

  it("R3 a token outside the verified shapes is 404 with no Location", () => {
    for (const bad of ["", "short", EST.toUpperCase(), `${EST}x`, "../admin", `${EST}/../x`, "%2e%2e", undefined, 42]) {
      const r = operationalRedirect("estimate", bad as any);
      expect(r.status).toBe(404);
      expect(r.headers.get("Location")).toBeNull();
    }
    expect(operationalRedirect("m", INV).status).toBe(404);
    expect(operationalRedirect("estimate", INV_UUID).status).toBe(404);
  });

  it("R4 no body, no Supabase call", async () => {
    const r = operationalRedirect("estimate", EST);
    expect(await r.text()).toBe("");
    const code = readFileSync(new URL("./operational-redirect.ts", import.meta.url), "utf8")
      .replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "");
    expect(code).not.toMatch(/supabase|fetch\(|console\./i);
  });

  it("R9 the destination can never be a marketing host (no loop)", () => {
    expect(new URL(OPERATIONAL_ORIGIN).hostname).not.toBe("axofloorsnj.com");
    for (const h of MARKETING_HOSTS) expect(() => assertOperationalOrigin(`https://${h}`)).toThrow(/marketing/);
    expect(() => assertOperationalOrigin("https://axofloorsnj.com.")).toThrow();
    expect(() => assertOperationalOrigin("https://WWW.axofloorsnj.com")).toThrow();
    expect(() => assertOperationalOrigin("http://floorpro.app")).toThrow();
    expect(() => assertOperationalOrigin("https://floorpro.app/x")).toThrow();
    expect(assertOperationalOrigin("https://portal.axofloorsnj.com")).toBe("https://portal.axofloorsnj.com");
  });

  it("R10 the destination never comes from the request", () => {
    const code = readFileSync(new URL("./operational-redirect.ts", import.meta.url), "utf8")
      .replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "");
    expect(code).not.toMatch(/\brequest\b|\.headers\.get\(|process\.env/);
  });

  it("R11 the route files only forward params.token to the helper; /portal is not redirected (G1)", () => {
    const dir = new URL("../routes/", import.meta.url);
    const files = readdirSync(dir);
    for (const [file, route] of [["estimate.$token.tsx", "estimate"], ["invoice.$token.tsx", "invoice"], ["m.$token.tsx", "m"]]) {
      const src = readFileSync(new URL(file, dir), "utf8");
      expect(src).toContain(`createFileRoute("/${route}/$token")`);
      expect(src).toContain(`operationalRedirect("${route}", params.token)`);
      expect(src).toContain("ANY: () => operationalMethodNotAllowed()");
    }
    expect(files).not.toContain("portal.$token.tsx");
  });

  it("R12 other methods (POST…) get 405 with no page and the same headers", async () => {
    const r = operationalMethodNotAllowed();
    expect(r.status).toBe(405);
    expect(r.headers.get("Allow")).toBe("GET, HEAD");
    expect(r.headers.get("Location")).toBeNull();
    expect(r.headers.get("Cache-Control")).toBe("no-store");
    expect(r.headers.get("X-Robots-Tag")).toBe("noindex");
    expect(await r.text()).toBe("");
  });

  it("R13 a bad destination never throws at module load (it would take every SSR page down)", () => {
    const code = readFileSync(new URL("./operational-redirect.ts", import.meta.url), "utf8")
      .replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "");
    expect(code).not.toMatch(/^assertOperationalOrigin\(/m);
    expect(code).toMatch(/destinationIsSafe\(\)/);
  });

  it("verified shapes are the ones recorded", () => {
    expect(Object.keys(TOKEN_SHAPES).sort()).toEqual(["estimate", "invoice", "m"]);
  });
});
