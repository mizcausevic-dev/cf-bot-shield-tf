import { terraformModulesData, threatSignalsData, wafRules } from "../data/sampleBotShield";

export function summary() {
  const healthyRules = wafRules.filter((rule) => rule.health === "healthy").length;
  const criticalThreats = threatSignalsData.filter((signal) => signal.health === "critical").length;
  const averageBlockedPct = Math.round(
    threatSignalsData.reduce((total, signal) => total + signal.blockedRequestsPct, 0) / threatSignalsData.length
  );

  return {
    ruleCount: wafRules.length,
    healthyRules,
    criticalThreats,
    averageBlockedPct,
    moduleCount: terraformModulesData.length,
    recommendation:
      "Tighten the form-abuse thresholds first, because that lane still turns synthetic traffic into real operational cost."
  };
}

export function ruleLane() {
  return wafRules;
}

export function threatPosture() {
  return threatSignalsData;
}

export function terraformModules() {
  return terraformModulesData;
}

export function verification() {
  return [
    "Cloudflare WAF rules are modeled with rule intent, action, and commercial risk instead of being treated as raw edge syntax alone.",
    "Threat posture connects blocked-request rates and false-positive risk so the shield can be tuned for both protection and acquisition safety.",
    "Terraform modules make the bot-defense stack legible as reusable infrastructure instead of one-off dashboard policy drift."
  ];
}

export function payload() {
  return {
    dashboard: summary(),
    ruleLane: ruleLane(),
    threatPosture: threatPosture(),
    terraformModules: terraformModules(),
    verification: verification()
  };
}
