import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { buildLlmsTxt, PUBLIC_PHONE } from "./llms-txt";
import { njLocations } from "@/data/njLocations";

const txt = buildLlmsTxt();
const links = [...txt.matchAll(/\]\(https:\/\/axofloorsnj\.com([^)]*)\)/g)].map((m) => m[1]);

// The static paths the sitemap lists: the string literals inside its `paths` array only.
const sitemapSource = readFileSync(new URL("../routes/sitemap[.]xml.ts", import.meta.url), "utf8");
const pathsBlock = sitemapSource.match(/const paths = \[([\s\S]*?)\];/)?.[1] ?? "";
const sitemapStatic = [...pathsBlock.matchAll(/"(\/[^"]*)"/g)].map((m) => m[1]);
const indexableCities = njLocations
  .filter((l) => l.published && l.indexable)
  .map((l) => `/service-areas/new-jersey/${l.slug}`);

describe("/llms.txt", () => {
  it("follows the llmstxt.org shape", () => {
    const lines = txt.split("\n");
    expect(lines[0]).toBe("# AXO Floors");
    expect(lines[1]).toBe("");
    expect(lines[2].startsWith("> ")).toBe(true);
    expect(txt.match(/^# /gm)).toHaveLength(1);
    const h2 = lines.filter((l) => l.startsWith("## "));
    expect(h2.at(-1)).toBe("## Optional");
    const firstH2 = lines.findIndex((l) => l.startsWith("## "));
    for (const l of lines.slice(firstH2).filter((l) => l && !l.startsWith("## "))) {
      expect(l, l).toMatch(/^- \[[^\]]+\]\(https:\/\/[^)]+\)(: .+)?$/);
    }
  });

  it("links only to pages the sitemap lists, and to every indexable city", () => {
    expect(sitemapStatic.length).toBeGreaterThan(10);
    expect(links.length).toBeGreaterThan(10);
    for (const p of links) {
      expect(sitemapStatic.includes(p) || indexableCities.includes(p), p).toBe(true);
    }
    for (const c of indexableCities) expect(links).toContain(c);
  });

  it("leaves out retired, private and hidden pages", () => {
    for (const p of ["/quiz", "/hub", "/review-request", "/vinyl-plank-flooring", "/portal", "/estimate", "/invoice", "/m"]) {
      expect(links.some((l) => l === p || l.startsWith(`${p}/`)), p).toBe(false);
    }
  });

  it("makes no claim the owner has not confirmed yet (audit Q2–Q4)", () => {
    for (const claim of [
      /dust/i,
      /licen[cs]ed/i,
      /insured/i,
      /certified|bonded/i,
      /warrant/i,
      /guarantee/i,
      /\byears?\b/i,
      /decade/i,
      /since \d{4}/i,
      /experience/i,
      /\d+\+/,
      /satisfaction/i,
      /vinyl|\bLVP\b/i,
    ]) {
      expect(txt, String(claim)).not.toMatch(claim);
    }
  });

  it("gives one phone number and no email address", () => {
    const phones = txt.match(/\+?1?[\s.-]?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}/g) ?? [];
    expect(phones.map((p) => p.trim())).toEqual([PUBLIC_PHONE]);
    expect(txt).not.toMatch(/@/);
  });
});
