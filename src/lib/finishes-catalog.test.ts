import { describe, expect, it } from "vitest";
import { CATALOG } from "./finishesCatalog";

describe("finishes catalog", () => {
  it("rates LOBA Life at stress level 4", () => {
    const life = CATALOG.flatMap((c) => c.brands.flatMap((b) => b.products)).find((p) => p.name === "Life");
    expect(life?.stress).toBe(4);
  });
});
