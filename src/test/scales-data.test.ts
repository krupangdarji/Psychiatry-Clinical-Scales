import { describe, expect, it } from "vitest";

import { DEFAULT_SCALES } from "@/scalesData";

// The scale list is what the OPD/Ward screen offers, so a scale that is missing or
// half-entered shows up here as a failed assertion.
describe("DEFAULT_SCALES", () => {
  it("offers PANSS-30 with all 30 items rated 1-7", () => {
    const panss = DEFAULT_SCALES.find((s: any) => s.id === "panss");

    expect(panss).toBeDefined();
    expect(panss.code).toBe("PANSS-30");
    expect(panss.maxScore).toBe(210);
    expect(panss.items).toHaveLength(30);
    expect(panss.items.every((i: any) => i.options.length === 7)).toBe(true);
    expect(panss.items.flatMap((i: any) => i.options).every((o: any) => o.score >= 1 && o.score <= 7)).toBe(
      true,
    );
  });

  it("splits PANSS-30 into Positive, Negative and General Psychopathology", () => {
    const panss = DEFAULT_SCALES.find((s: any) => s.id === "panss");

    expect(panss.subscaleConfig).toHaveLength(3);
    expect(panss.subscaleConfig.map((s: any) => s.max)).toEqual([49, 49, 112]);
    expect(panss.subscaleConfig.at(-1)).toMatchObject({ start: 14, end: 29 });
  });
});
