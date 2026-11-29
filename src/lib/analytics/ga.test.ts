import { describe, expect, it } from "vitest";
import { gaPageLocation, gaProps } from "./ga";

describe("gaProps", () => {
  it("keeps only the allowed properties", () => {
    expect(
      gaProps({ source: "diagnostic", sessionId: "abc", href: "/report/abc", cta: "hero", full: true, rows: 12, step: "context", error_type: "network" }),
    ).toEqual({ source: "diagnostic", cta: "hero", full: true, step: "context" });
  });
  it("keeps the text before the colon in context", () => {
    expect(gaProps({ context: "benchmark:repeat_rate" })).toEqual({ context: "benchmark" });
    expect(gaProps({ context: "bottleneck:acquisition" })).toEqual({ context: "bottleneck" });
    expect(gaProps({ context: "recommendation" })).toEqual({ context: "recommendation" });
  });
  it("drops empty values and keeps false and 0", () => {
    expect(gaProps({ full: false, pages: 0, kind: undefined, metrics: null })).toEqual({ full: false, pages: 0 });
  });
});

describe("gaPageLocation", () => {
  it("replaces report IDs and drops report queries", () => {
    expect(gaPageLocation("https://growxera.com/report/9f3a-11?token=secret")).toBe("https://growxera.com/report/:id");
    expect(gaPageLocation("https://growxera.com/account/reports/9f3a-11")).toBe("https://growxera.com/account/reports/:id");
  });
  it("drops ID-like parameters elsewhere and keeps campaign parameters", () => {
    expect(gaPageLocation("https://growxera.com/advisor?report=abc123&utm_source=x#book")).toBe("https://growxera.com/advisor?utm_source=x");
    expect(gaPageLocation("https://growxera.com/diagnostic")).toBe("https://growxera.com/diagnostic");
  });
  it("does not throw on a bad address", () => {
    expect(gaPageLocation("/report/abc?x=1")).toBe("/report/abc");
  });
});
