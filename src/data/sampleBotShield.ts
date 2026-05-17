export type Health = "healthy" | "watch" | "critical";

export interface WafRule {
  name: string;
  purpose: string;
  expression: string;
  action: string;
  affectedLane: string;
  health: Health;
  explanation: string;
}

export interface ThreatSignal {
  lane: string;
  signal: string;
  mitigation: string;
  blockedRequestsPct: number;
  falsePositiveRisk: string;
  health: Health;
  explanation: string;
}

export interface TerraformModule {
  module: string;
  resources: string[];
  focus: string;
  health: Health;
  explanation: string;
}

export const wafRules: WafRule[] = [
  {
    name: "Known automation fingerprint challenge",
    purpose: "Challenge suspicious automation before analytics or form handlers ever see it.",
    expression: "(cf.client.bot and not cf.bot_management.verified_bot)",
    action: "managed_challenge",
    affectedLane: "Bot scraping",
    health: "healthy",
    explanation:
      "Verified bots stay intact while commodity automation gets challenged at the edge instead of leaking into revenue systems."
  },
  {
    name: "Aggressive pricing page rate limit",
    purpose: "Throttle repetitive pricing hits that often indicate scraping or competitor reconnaissance.",
    expression: "(http.request.uri.path contains \"/pricing\")",
    action: "rate_limit",
    affectedLane: "Pricing reconnaissance",
    health: "healthy",
    explanation:
      "High-frequency pricing traffic is contained before it consumes analytics budget or leaks commercial detail."
  },
  {
    name: "Suspicious ASN blocklist",
    purpose: "Block abusive infrastructure known for synthetic traffic and credential abuse.",
    expression: "(ip.geoip.asnum in {12389 16509 8075} and not cf.bot_management.verified_bot)",
    action: "block",
    affectedLane: "Synthetic sessions",
    health: "watch",
    explanation:
      "This catches noisy infrastructure, but the allowlist discipline has to stay sharp to avoid clipping legitimate scanners."
  },
  {
    name: "Form abuse challenge",
    purpose: "Challenge bursty POST activity against lead-capture endpoints.",
    expression: "(http.request.method eq \"POST\" and http.request.uri.path contains \"/api/forms\")",
    action: "js_challenge",
    affectedLane: "Lead form abuse",
    health: "critical",
    explanation:
      "The rule exists, but it is still too reactive because thresholds are not segmented by campaign or endpoint sensitivity."
  }
];

export const threatSignalsData: ThreatSignal[] = [
  {
    lane: "Bot scraping",
    signal: "Unverified bot traffic with repeated page traversal and high-frequency route hits",
    mitigation: "Managed challenge + bot score threshold",
    blockedRequestsPct: 94,
    falsePositiveRisk: "Low",
    health: "healthy",
    explanation:
      "This lane is stable because bot scores and verified-bot allowances are both present in the policy logic."
  },
  {
    lane: "Paid traffic pollution",
    signal: "Burst clicks from low-trust infrastructure entering ad landing pages",
    mitigation: "Challenge on suspicious headers + rate limit on campaign routes",
    blockedRequestsPct: 79,
    falsePositiveRisk: "Medium",
    health: "watch",
    explanation:
      "The shield helps, but paid landing flows still need tighter separation between trusted and low-trust request patterns."
  },
  {
    lane: "Lead form abuse",
    signal: "Rapid-fire POST bursts against intake routes",
    mitigation: "JS challenge + endpoint rate limit",
    blockedRequestsPct: 61,
    falsePositiveRisk: "High",
    health: "critical",
    explanation:
      "Form abuse is the weakest lane because thresholds are too broad and can still let synthetic submissions consume ops time."
  }
];

export const terraformModulesData: TerraformModule[] = [
  {
    module: "modules/bot_shield",
    resources: ["cloudflare_ruleset", "cloudflare_bot_management"],
    focus: "Bot score and managed challenge posture",
    health: "healthy",
    explanation: "Encodes the first line of defense for bot scoring, challenge posture, and verified-bot carve-outs."
  },
  {
    module: "modules/rate_limits",
    resources: ["cloudflare_ruleset", "cloudflare_list"],
    focus: "Route-specific throttle and block posture",
    health: "watch",
    explanation: "Strong for pricing and content routes, but still needs finer-grained segmentation around form endpoints."
  },
  {
    module: "modules/logpush",
    resources: ["cloudflare_logpush_job"],
    focus: "Traffic-integrity telemetry export",
    health: "healthy",
    explanation: "Ships edge events downstream so fraud and attribution systems can compare blocked, challenged, and passed requests."
  }
];
