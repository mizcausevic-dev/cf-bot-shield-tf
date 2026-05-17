import { describe, expect, it } from "vitest";

import { payload, ruleLane, summary, terraformModules, threatPosture } from "./services/botShieldService";

describe("cf-bot-shield-tf", () => {
  it("summary exposes edge-protection posture", () => {
    const result = summary();

    expect(result.ruleCount).toBeGreaterThan(0);
    expect(result.averageBlockedPct).toBeGreaterThan(0);
    expect(result.recommendation).toContain("form-abuse");
  });

  it("rules and threat posture stay commercially legible", () => {
    expect(ruleLane().length).toBeGreaterThan(1);
    expect(threatPosture().some((signal) => signal.mitigation.toLowerCase().includes("challenge"))).toBe(true);
    expect(terraformModules().some((module) => module.resources.some((resource) => resource.includes("cloudflare")))).toBe(true);
  });

  it("payload bundles the full protection surface", () => {
    const result = payload();

    expect(result.dashboard.ruleCount).toBe(result.ruleLane.length);
    expect(result.threatPosture.length).toBeGreaterThan(0);
    expect(result.terraformModules.length).toBeGreaterThan(0);
    expect(result.verification.length).toBe(3);
  });
});
