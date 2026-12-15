import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { isLegacyAppPath } from "./legacy-app-routes";
import { safeAnalyticsPage } from "./analytics";

const read = (p: string) => readFileSync(new URL(p, import.meta.url), "utf8");
const sitemap = read("../routes/sitemap[.]xml.ts");
const robots = read("../../public/robots.txt");
const appSource = read("../App.tsx");

describe("Phase 0 PR 3: sitemap, robots and /wow-pack removed", () => {
  it("sitemap follows decision D3", () => {
    for (const p of [
      "/finishes",
      "/privacy-policy",
      "/referral-program",
      "/schedule-estimate",
      "/hub",
      "/builders",
      "/realtors",
      "/partner-program",
    ]) {
      expect(sitemap).toContain(`"${p}"`);
    }
    expect(sitemap).not.toContain('"/wow-pack"');
    expect(sitemap).not.toContain('"/quiz"');
  });

  it("/wow-pack is deleted: no page, no App route, a real 404, not tracked", () => {
    expect(existsSync(new URL("../pages/WowPack.tsx", import.meta.url))).toBe(false);
    expect(appSource).not.toContain("wow-pack");
    expect(isLegacyAppPath("/wow-pack")).toBe(false);
    expect(safeAnalyticsPage("https://axofloorsnj.com/wow-pack")).toBeNull();
  });

  it("robots.txt names no missing or redirected paths and has no crawl delay", () => {
    for (const gone of [
      "/staircase",
      "/admin",
      "/hardwood-flooring",
      "/sanding-and-refinish",
      "Crawl-delay",
    ]) {
      expect(robots).not.toContain(gone);
    }
    expect(robots).toContain("Sitemap: https://axofloorsnj.com/sitemap.xml");
    for (const line of robots.split("\n").filter((l) => l.startsWith("Disallow: "))) {
      expect(isLegacyAppPath(line.slice("Disallow: ".length))).toBe(true);
    }
  });
});
