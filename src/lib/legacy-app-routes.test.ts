import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import {
  LEGACY_APP_ROUTES,
  PRIVATE_APP_ROUTES,
  isLegacyAppPath,
  isPrivateAppPath,
} from "./legacy-app-routes";
import { Route as CatchAll } from "@/routes/$";

const appSource = readFileSync(new URL("../App.tsx", import.meta.url), "utf8");
const catchAllSource = readFileSync(new URL("../routes/$.tsx", import.meta.url), "utf8");
const appPaths = [
  ...appSource.matchAll(/<Route\s+path=(?:"([^"]+)"|'([^']+)'|\{["'`]([^"'`]+)["'`]\})/g),
]
  .map((m) => m[1] ?? m[2] ?? m[3])
  .filter((p) => p !== "*");

describe("legacy App routes list (real 404 in the catch-all)", () => {
  it("every <Route> in src/App.tsx is a plain string path the list can mirror", () => {
    expect((appSource.match(/<Route\s/g) ?? []).length).toBe(appPaths.length + 1); // + the "*" fallback
  });

  it("matches the <Route path> entries of src/App.tsx exactly", () => {
    expect(appPaths.length).toBeGreaterThan(20);
    expect([...LEGACY_APP_ROUTES].sort()).toEqual([...new Set(appPaths)].sort());
  });

  it.each([
    "/about",
    "/About",
    "/about/",
    "/gallery",
    "/get-started",
    "/proposal/abc123",
    "/proposal/abc123/invoice",
    "/portal/abc123",
    "/shared/xyz",
    "/share/before-after/xyz",
    "/service-areas/new-jersey/rumson",
  ])("lets %s through to the App", (path) => {
    expect(isLegacyAppPath(path)).toBe(true);
  });

  it.each([
    "/pagina-que-nao-existe-123",
    "/admin",
    "/proposal",
    "/proposal/abc/extra/segments",
    "/shared/",
    "/service-areas/new-jersey/rumson/other",
    "/about-us",
    "/wow-pack",
    "/aboutx",
    "/hub.html",
  ])("answers 404 for %s", (path) => {
    expect(isLegacyAppPath(path)).toBe(false);
  });

  it("/staircase (named in the old robots.txt) redirects 301 to /stairs", async () => {
    const { Route } = await import("@/routes/staircase");
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const res = (Route.options as any).server.handlers.GET();
    expect(res.status).toBe(301);
    expect(res.headers.get("Location")).toBe("/stairs");
  });

  it("the catch-all route checks the list on the server and otherwise renders the App", () => {
    expect(catchAllSource).toMatch(/ANY: async \(\{ request, next \}\) =>/);
    expect(catchAllSource).toMatch(/if \(!isLegacyAppPath\(path\)\) return notFoundResponse\(\);/);
    expect(catchAllSource).toMatch(/const result = await next\(\);/);
  });

  it.each([
    "/shared/abc",
    "/share/before-after/abc",
    "/proposal/abc",
    "/proposal/abc/invoice",
    "/portal/abc",
    "/auth",
    "/referral/auth",
    "/reset-password",
    "/Portal/ABC/",
  ])("marks %s as private (noindex)", (path) => {
    expect(isPrivateAppPath(path)).toBe(true);
  });

  it.each([
    "/",
    "/about",
    "/gallery",
    "/get-started",
    "/referral-program",
    "/service-areas/new-jersey/rumson",
    "/proposal",
  ])("keeps %s public", (path) => {
    expect(isPrivateAppPath(path)).toBe(false);
  });

  it("every private route the App serves is also in the App route list", () => {
    const servedByApp = PRIVATE_APP_ROUTES.filter(
      (r) => !["/invoice/:token", "/estimate/:token", "/m/:token"].includes(r),
    );
    for (const r of servedByApp) expect(LEGACY_APP_ROUTES as readonly string[]).toContain(r);
  });

  it.each([
    ["/portal/abc", "noindex, nofollow", 200],
    ["/shared/abc", "noindex, nofollow", 200],
    ["/auth", "noindex, nofollow", 200],
    ["/about", null, 200],
    ["/get-started", null, 200],
    ["/nope", "noindex", 404],
  ])("catch-all handler: %s -> X-Robots-Tag %s", async (path, header, status) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const handler = (CatchAll.options as any).server.handlers.ANY;
    const ctx = { response: new Response("app shell", { status: 200 }) };
    const result = await handler({
      request: new Request(`https://axofloorsnj.com${path}`),
      next: async () => ctx,
    });
    const response = result instanceof Response ? result : result.response;
    expect(response.status).toBe(status);
    expect(response.headers.get("X-Robots-Tag")).toBe(header);
  });
});
