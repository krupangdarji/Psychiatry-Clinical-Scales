import { describe, expect, it } from "vitest";
import { DEFAULT_SCALES } from "@/scalesData";

describe("Supplied Hamilton scales", () => {
  it.each([
    ["hamd17", "HAM-D 17", [4, 4, 4, 2, 2, 2, 4, 4, 4, 4, 4, 2, 2, 2, 4, 2, 2], 52],
    ["hama", "HAM-A", Array(14).fill(4), 56],
  ])("keeps %s complete with the supplied per-item scores", (id, code, maxima, maxScore) => {
    const scale = DEFAULT_SCALES.find((s: any) => s.id === id);
    expect(scale).toBeDefined();
    expect(scale.code).toBe(code);
    expect(scale.maxScore).toBe(maxScore);
    expect(scale.items).toHaveLength(maxima.length);
    scale.items.forEach((item: any, index: number) => {
      expect(item.options.map((o: any) => o.score)).toEqual(
        Array.from({ length: (maxima[index] ?? 0) + 1 }, (_, n) => n),
      );
    });
    expect(maxima.reduce((sum: number, n: number) => sum + n, 0)).toBe(maxScore);
  });

  it.each([
    ["hamd17", 0, "Normal / Clinical Remission"],
    ["hamd17", 7, "Normal / Clinical Remission"],
    ["hamd17", 8, "Mild Depression"],
    ["hamd17", 13, "Mild Depression"],
    ["hamd17", 14, "Moderate Depression"],
    ["hamd17", 18, "Moderate Depression"],
    ["hamd17", 19, "Severe Depression"],
    ["hamd17", 22, "Severe Depression"],
    ["hamd17", 23, "Very Severe Depression"],
    ["hamd17", 52, "Very Severe Depression"],
    ["hama", 0, "Mild Severity (<17)"],
    ["hama", 17, "Mild Severity (<17)"],
    ["hama", 18, "Mild to Moderate Severity (18–24)"],
    ["hama", 24, "Mild to Moderate Severity (18–24)"],
    ["hama", 25, "Moderate to Severe (25–30)"],
    ["hama", 30, "Moderate to Severe (25–30)"],
    ["hama", 31, "Very Severe Anxiety (>30)"],
    ["hama", 56, "Very Severe Anxiety (>30)"],
  ])("interprets %s at %i using the uploaded ranges", (id, score, level) => {
    const scale = DEFAULT_SCALES.find((s: any) => s.id === id);
    const matches = scale.interpretations.filter((i: any) => score >= i.min && score <= i.max);
    expect(matches).toHaveLength(1);
    expect(matches[0].level).toBe(level);
  });
});