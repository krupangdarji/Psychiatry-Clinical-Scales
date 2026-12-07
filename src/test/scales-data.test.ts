import { describe, expect, it } from "vitest";

import { DEFAULT_SCALES } from "@/scalesData";

// The scale list is what the OPD/Ward screen offers, so a scale that is missing or
// half-entered shows up here as a failed assertion.
describe("DEFAULT_SCALES", () => {
  it("offers MADRS-10 with ten items scored 0–6 and a maximum of 60", () => {
    const scale = DEFAULT_SCALES.find((s: any) => s.id === "madrs");
    expect(scale).toBeDefined();
    expect(scale.code).toBe("MADRS-10");
    expect(scale.maxScore).toBe(60);
    expect(scale.items).toHaveLength(10);
    for (const item of scale.items) {
      expect(item.options.map((o: any) => o.score)).toEqual([0, 1, 2, 3, 4, 5, 6]);
    }
  });

  it("offers HMSE-30 with eleven domains totaling 30 points", () => {
    const scale = DEFAULT_SCALES.find((s: any) => s.id === "hmse");
    expect(scale).toBeDefined();
    expect(scale.code).toBe("HMSE-30");
    expect(scale.maxScore).toBe(30);
    expect(scale.items).toHaveLength(11);
    const maxima = scale.items.map((item: any) => Math.max(...item.options.map((o: any) => o.score)));
    expect(maxima).toEqual([5, 5, 3, 5, 3, 2, 1, 3, 1, 1, 1]);
    expect(maxima.reduce((sum: number, n: number) => sum + n, 0)).toBe(30);
  });

  it.each([
    ["madrs", 0, "Normal / Symptom Absent (0–6)"],
    ["madrs", 6, "Normal / Symptom Absent (0–6)"],
    ["madrs", 7, "Mild Depression (7–19)"],
    ["madrs", 19, "Mild Depression (7–19)"],
    ["madrs", 20, "Moderate Depression (20–34)"],
    ["madrs", 34, "Moderate Depression (20–34)"],
    ["madrs", 35, "Severe Depression (>34)"],
    ["madrs", 60, "Severe Depression (>34)"],
    ["hmse", 0, "Severe Cognitive Impairment (<10)"],
    ["hmse", 9, "Severe Cognitive Impairment (<10)"],
    ["hmse", 10, "Moderate Cognitive Impairment (10–17)"],
    ["hmse", 17, "Moderate Cognitive Impairment (10–17)"],
    ["hmse", 18, "Mild Cognitive Impairment (≤23)"],
    ["hmse", 23, "Mild Cognitive Impairment (≤23)"],
    ["hmse", 24, "Normal Cognition (>23)"],
    ["hmse", 30, "Normal Cognition (>23)"],
  ])("interprets %s at %i using the supplied thresholds", (id, score, level) => {
    const scale = DEFAULT_SCALES.find((s: any) => s.id === id);
    const matches = scale.interpretations.filter((i: any) => score >= i.min && score <= i.max);
    expect(matches).toHaveLength(1);
    expect(matches[0].level).toBe(level);
  });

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

describe("NICHQ Vanderbilt scales", () => {
  it.each([["vanderbilt_parent", 55], ["vanderbilt_teacher", 43]])("offers %s with %i items", (id, n) => {
    const scale = DEFAULT_SCALES.find((s: any) => s.id === id);
    expect(scale).toBeDefined();
    expect(scale.items).toHaveLength(n);
  });
});

describe("Y-BOCS", () => {
  it("counts only items 1-5 and 6-10 toward a 40-point total", () => {
    const s = DEFAULT_SCALES.find((x: any) => x.id === "ybocs_full");
    expect(s.items).toHaveLength(21);
    const counted = s.items.filter((i: any) => !i.excludeFromTotal);
    expect(counted).toHaveLength(10);
    expect(counted.reduce((n: number, i: any) => n + Math.max(...i.options.map((o: any) => o.score)), 0)).toBe(40);
  });
});

describe("MMSE-30", () => {
  it("totals 30 points from its scored items", () => {
    const s = DEFAULT_SCALES.find((x: any) => x.id === "mmse");
    expect(s.maxScore).toBe(30);
    const total = s.items.filter((i: any) => !i.excludeFromTotal)
      .reduce((n: number, i: any) => n + Math.max(...i.options.map((o: any) => o.score)), 0);
    expect(total).toBe(30);
  });
});
