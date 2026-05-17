import { ruleLane, summary, terraformModules, threatPosture, verification } from "./botShieldService";

function layout(title: string, activePath: string, body: string) {
  const nav = [
    { href: "/", label: "Overview" },
    { href: "/rule-lane", label: "Rule Lane" },
    { href: "/threat-posture", label: "Threat Posture" },
    { href: "/verification", label: "Verification" },
    { href: "/docs", label: "Docs" }
  ]
    .map((item) => {
      const active = item.href === activePath ? "nav-chip active" : "nav-chip";
      return `<a class="${active}" href="${item.href}">${item.label}</a>`;
    })
    .join("");

  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${title}</title>
    <style>
      :root {
        --bg: #0b111d;
        --panel: rgba(18, 24, 40, 0.94);
        --line: rgba(255, 154, 76, 0.15);
        --text: #f4f7fc;
        --muted: #a9b7d1;
        --accent: #ff9a4c;
        --accent-strong: #ff6262;
        --good: #39d98a;
        --watch: #f1bd55;
        --critical: #ff6d84;
      }
      * { box-sizing: border-box; }
      body {
        margin: 0;
        font-family: "Segoe UI", Inter, sans-serif;
        color: var(--text);
        background:
          radial-gradient(circle at top left, rgba(255, 154, 76, 0.18), transparent 28%),
          radial-gradient(circle at top right, rgba(255, 98, 98, 0.15), transparent 24%),
          linear-gradient(180deg, #09101a 0%, var(--bg) 100%);
      }
      a { color: inherit; text-decoration: none; }
      .shell { max-width: 1280px; margin: 0 auto; padding: 28px 28px 40px; }
      .topbar {
        display: flex; justify-content: space-between; align-items: center; gap: 20px;
        padding: 16px 18px; border: 1px solid var(--line);
        background: rgba(10, 15, 26, 0.9); border-radius: 24px;
      }
      .brand { display: flex; gap: 14px; align-items: center; }
      .brand-mark {
        width: 42px; height: 42px; display: grid; place-items: center;
        border-radius: 14px;
        background: linear-gradient(135deg, var(--accent) 0%, var(--accent-strong) 100%);
        font-weight: 800;
        color: #2a0f08;
      }
      .eyebrow {
        margin: 0 0 2px; font-size: 12px; letter-spacing: 0.22em;
        text-transform: uppercase; color: #ffc08f;
      }
      .brand-title { margin: 0; font-size: 24px; font-weight: 700; }
      .brand-subtitle { margin: 4px 0 0; color: var(--muted); font-size: 14px; }
      nav { display: flex; flex-wrap: wrap; gap: 10px; justify-content: flex-end; }
      .nav-chip {
        padding: 12px 16px; border-radius: 999px; border: 1px solid var(--line);
        background: rgba(18, 24, 40, 0.96); color: #f2f5fb; font-size: 13px;
        letter-spacing: 0.06em; text-transform: uppercase;
      }
      .nav-chip.active {
        background: linear-gradient(135deg, rgba(255, 154, 76, 0.97), rgba(255, 98, 98, 0.93));
        border-color: transparent; color: #260d08; box-shadow: 0 10px 24px rgba(255, 117, 79, 0.3);
      }
      .hero {
        margin-top: 24px; padding: 30px 30px 34px; border-radius: 30px;
        border: 1px solid var(--line);
        background: linear-gradient(180deg, rgba(17, 23, 37, 0.96), rgba(12, 17, 28, 0.95));
      }
      .hero h1 {
        margin: 8px 0 10px; max-width: 960px;
        font-size: clamp(38px, 4.4vw, 60px); line-height: 1; letter-spacing: -0.04em;
      }
      .hero p { max-width: 860px; margin: 0; font-size: 20px; line-height: 1.5; color: #ccd4e5; }
      .section { margin-top: 24px; display: grid; gap: 20px; }
      .metrics { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 16px; }
      .panel { padding: 22px; border-radius: 26px; border: 1px solid var(--line); background: var(--panel); }
      .metric-label { color: #ffc08f; letter-spacing: 0.18em; font-size: 12px; text-transform: uppercase; }
      .metric-value { margin-top: 14px; font-size: 44px; font-weight: 750; line-height: 1; }
      .metric-copy { margin-top: 12px; font-size: 14px; color: var(--muted); line-height: 1.5; }
      .cols-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
      .table { width: 100%; border-collapse: collapse; margin-top: 14px; }
      .table th, .table td {
        padding: 14px 10px; border-bottom: 1px solid rgba(255, 192, 143, 0.11);
        text-align: left; vertical-align: top;
      }
      .table th { color: #ffc08f; font-size: 12px; text-transform: uppercase; letter-spacing: 0.16em; }
      .table td { color: #eef3fb; font-size: 14px; line-height: 1.45; }
      .tag {
        display: inline-flex; align-items: center; padding: 6px 10px; border-radius: 999px;
        font-size: 12px; letter-spacing: 0.12em; text-transform: uppercase;
      }
      .healthy { background: rgba(57, 217, 138, 0.15); color: var(--good); }
      .watch { background: rgba(241, 189, 85, 0.15); color: var(--watch); }
      .critical { background: rgba(255, 109, 132, 0.15); color: var(--critical); }
      .section-title { margin: 0; font-size: 28px; line-height: 1.1; }
      .section-copy { margin: 10px 0 0; color: var(--muted); font-size: 16px; line-height: 1.55; }
      ul.clean { margin: 16px 0 0; padding-left: 18px; color: #e7ecf7; }
      ul.clean li { margin-top: 10px; line-height: 1.5; }
      code, pre {
        background: rgba(18, 24, 40, 0.96);
        border-radius: 14px;
      }
      code { padding: 2px 6px; }
      pre {
        margin: 14px 0 0;
        padding: 16px;
        overflow: auto;
        color: #f5d9c7;
        font-size: 13px;
        line-height: 1.5;
      }
      @media (max-width: 1100px) {
        .metrics, .cols-2 { grid-template-columns: 1fr; }
        nav { justify-content: flex-start; }
        .topbar { flex-direction: column; align-items: flex-start; }
      }
    </style>
  </head>
  <body>
    <main class="shell">
      <header class="topbar">
        <div class="brand">
          <div class="brand-mark">CF</div>
          <div>
            <p class="eyebrow">Traffic Integrity</p>
            <h1 class="brand-title">CF Bot Shield TF</h1>
            <p class="brand-subtitle">Terraform-managed Cloudflare rules, challenge posture, and bot-mitigation integrity in one operator view.</p>
          </div>
        </div>
        <nav>${nav}</nav>
      </header>
      ${body}
    </main>
  </body>
</html>`;
}

export function renderOverview() {
  const stats = summary();
  const modules = terraformModules()
    .map((module) => `<li><strong>${module.module}</strong> — ${module.explanation}</li>`)
    .join("");

  const body = `
    <section class="hero">
      <p class="eyebrow">Edge Protection Control Plane</p>
      <h1>Traffic integrity gets stronger when bot mitigation lives at the edge, not only after bad requests have already polluted analytics or operations.</h1>
      <p>Model Cloudflare WAF rules, rate limits, and Terraform modules so acquisition safety and abuse containment can be managed as repeatable infrastructure.</p>
    </section>
    <section class="section">
      <div class="metrics">
        <article class="panel">
          <div class="metric-label">Rules</div>
          <div class="metric-value">${stats.ruleCount}</div>
          <div class="metric-copy">Modeled WAF and rate-control rules across scraping, pricing, and form-abuse lanes.</div>
        </article>
        <article class="panel">
          <div class="metric-label">Healthy Rules</div>
          <div class="metric-value">${stats.healthyRules}</div>
          <div class="metric-copy">Rules currently aligned with the intended edge-protection posture.</div>
        </article>
        <article class="panel">
          <div class="metric-label">Critical Threats</div>
          <div class="metric-value">${stats.criticalThreats}</div>
          <div class="metric-copy">Threat lanes still exposing real traffic-integrity and ops-cost pressure.</div>
        </article>
        <article class="panel">
          <div class="metric-label">Blocked</div>
          <div class="metric-value">${stats.averageBlockedPct}%</div>
          <div class="metric-copy">Average blocked-request rate across the modeled threat lanes.</div>
        </article>
        <article class="panel">
          <div class="metric-label">Modules</div>
          <div class="metric-value">${stats.moduleCount}</div>
          <div class="metric-copy">Terraform modules carrying the reusable Cloudflare policy stack.</div>
        </article>
      </div>
      <div class="cols-2">
        <article class="panel">
          <p class="eyebrow">Recommendation</p>
          <h2 class="section-title">What to fix first</h2>
          <p class="section-copy">${stats.recommendation}</p>
        </article>
        <article class="panel">
          <p class="eyebrow">Terraform Modules</p>
          <h2 class="section-title">Where the edge shield is encoded</h2>
          <ul class="clean">${modules}</ul>
        </article>
      </div>
    </section>`;

  return layout("CF Bot Shield TF", "/", body);
}

export function renderRuleLane() {
  const rows = ruleLane()
    .map(
      (rule) => `
      <tr>
        <td>${rule.name}</td>
        <td>${rule.purpose}</td>
        <td><code>${rule.action}</code></td>
        <td>${rule.affectedLane}</td>
        <td><span class="tag ${rule.health}">${rule.health}</span></td>
        <td>${rule.explanation}</td>
      </tr>`
    )
    .join("");

  const body = `
    <section class="hero">
      <p class="eyebrow">Rule Lane</p>
      <h1>Edge rules should be understandable in business terms, not just as Cloudflare expressions hidden behind a dashboard.</h1>
      <p>This lane shows which rules challenge, throttle, or block abusive traffic and why those choices matter for pricing security, lead quality, and acquisition trust.</p>
    </section>
    <section class="section">
      <article class="panel">
        <p class="eyebrow">Rule Matrix</p>
        <h2 class="section-title">Purpose, action, and risk lane by rule.</h2>
        <table class="table">
          <thead>
            <tr>
              <th>Rule</th>
              <th>Purpose</th>
              <th>Action</th>
              <th>Affected Lane</th>
              <th>Health</th>
              <th>Explanation</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </article>
    </section>`;

  return layout("CF Bot Shield TF - Rule Lane", "/rule-lane", body);
}

export function renderThreatPosture() {
  const postureRows = threatPosture()
    .map(
      (signal) => `
      <tr>
        <td>${signal.lane}</td>
        <td>${signal.signal}</td>
        <td>${signal.mitigation}</td>
        <td>${signal.blockedRequestsPct}%</td>
        <td>${signal.falsePositiveRisk}</td>
        <td><span class="tag ${signal.health}">${signal.health}</span></td>
        <td>${signal.explanation}</td>
      </tr>`
    )
    .join("");

  const body = `
    <section class="hero">
      <p class="eyebrow">Threat Posture</p>
      <h1>Good bot protection blocks abusive traffic without punishing the acquisition and scanning flows you actually still need.</h1>
      <p>This surface compares blocked-request rate, mitigation type, and false-positive risk so the shield can be tuned for both resilience and demand safety.</p>
    </section>
    <section class="section">
      <article class="panel">
        <p class="eyebrow">Threat Matrix</p>
        <h2 class="section-title">Mitigation quality by abuse lane.</h2>
        <table class="table">
          <thead>
            <tr>
              <th>Lane</th>
              <th>Signal</th>
              <th>Mitigation</th>
              <th>Blocked</th>
              <th>False Positive Risk</th>
              <th>Health</th>
              <th>Explanation</th>
            </tr>
          </thead>
          <tbody>${postureRows}</tbody>
        </table>
      </article>
    </section>`;

  return layout("CF Bot Shield TF - Threat Posture", "/threat-posture", body);
}

export function renderVerification() {
  const moduleSnippet = `module "bot_shield" {
  source                = "./modules/bot_shield"
  zone_id               = var.zone_id
  managed_challenge_bot = true
  verified_bot_allow    = true
}`;

  const body = `
    <section class="hero">
      <p class="eyebrow">Verification</p>
      <h1>This build proves bot mitigation should be treated as reusable infrastructure, not just an emergency dashboard tweak.</h1>
      <p>The point is not merely to list Cloudflare features. The point is to connect rules, false-positive risk, and Terraform modules to real traffic-quality outcomes.</p>
    </section>
    <section class="section">
      <div class="cols-2">
        <article class="panel">
          <p class="eyebrow">Release Checks</p>
          <h2 class="section-title">What this repo validates</h2>
          <ul class="clean">
            ${verification().map((item) => `<li>${item}</li>`).join("")}
          </ul>
        </article>
        <article class="panel">
          <p class="eyebrow">Terraform Sketch</p>
          <h2 class="section-title">Representative module shape</h2>
          <pre>${moduleSnippet}</pre>
        </article>
      </div>
    </section>`;

  return layout("CF Bot Shield TF - Verification", "/verification", body);
}

export function renderDocs() {
  const body = `
    <section class="hero">
      <p class="eyebrow">Docs</p>
      <h1>Modeled as a Terraform-backed Cloudflare protection surface for traffic-integrity teams.</h1>
      <p>This repo combines rule intent, threat posture, and reusable modules so bot mitigation can be managed as infrastructure with business-aware guardrails.</p>
    </section>
    <section class="section">
      <div class="cols-2">
        <article class="panel">
          <p class="eyebrow">Routes</p>
          <h2 class="section-title">UI surface</h2>
          <ul class="clean">
            <li><code>/</code> overview and edge-protection posture</li>
            <li><code>/rule-lane</code> WAF and rate-limit rule matrix</li>
            <li><code>/threat-posture</code> abuse-lane mitigation and false-positive view</li>
            <li><code>/verification</code> release checks and Terraform proof</li>
          </ul>
        </article>
        <article class="panel">
          <p class="eyebrow">API</p>
          <h2 class="section-title">Machine-readable outputs</h2>
          <ul class="clean">
            <li><code>/api/dashboard/summary</code></li>
            <li><code>/api/rule-lane</code></li>
            <li><code>/api/threat-posture</code></li>
            <li><code>/api/terraform-modules</code></li>
            <li><code>/api/verification</code></li>
            <li><code>/api/sample</code></li>
          </ul>
        </article>
      </div>
    </section>`;

  return layout("CF Bot Shield TF - Docs", "/docs", body);
}
