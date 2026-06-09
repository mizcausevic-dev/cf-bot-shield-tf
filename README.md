# CF Bot Shield TF

Board-ready Kinetic Gain surface for Terraform-managed Cloudflare bot protection, WAF policy, and traffic-integrity posture before synthetic traffic distorts conversion and ops time.

## Why this matters

Traffic quality failures usually show up as noisy attribution, polluted forms, and wasted review time long before anyone calls them an edge-security problem. `cf-bot-shield-tf` keeps rule logic, threat posture, and Terraform module coverage visible in one operator surface so Growth, RevOps, and platform teams can tune protection without flying blind on commercial impact.

## What this product does

CF Bot Shield TF is a traffic-integrity proof surface for teams that need Cloudflare bot protection to serve revenue operations, security, and platform engineering at the same time.

- **SaaS GTM analyst view:** protects funnel signal by separating legitimate demand from synthetic sessions before noisy clicks, pricing visits, trials, and forms enter reporting systems.
- **SaaS value architect view:** ties bot pressure to wasted spend, manual review load, false-positive risk, and the control changes most likely to improve acquisition quality.
- **Technical buyer view:** makes Cloudflare rules, Terraform modules, affected lanes, and verification claims inspectable instead of hiding policy logic inside a dashboard.
- **Executive narrative:** explains why traffic quality is a board-readable operating risk: inaccurate attribution, polluted lead queues, inflated demand signals, and avoidable cleanup cost.

## What these repos have in common

This repo follows the broader Kinetic Gain pattern: turn invisible operating drag into reusable decision evidence. Each surface names the risk, maps the owner and control plane, exposes JSON and static proof, and gives commercial leaders and technical reviewers a shared way to inspect the same system.

## Routes

- `/`
- `/rule-lane`
- `/threat-posture`
- `/verification`
- `/docs`

## API

- `/api/dashboard/summary`
- `/api/rule-lane`
- `/api/threat-posture`
- `/api/terraform-modules`
- `/api/verification`
- `/api/sample`

## Local run

```powershell
cd cf-bot-shield-tf
npm install
npm run verify
npm run render:assets
```

## Docs

- [Architecture](./docs/architecture.md)
- [Origin](./docs/ORIGIN.md)
- [Changelog](./CHANGELOG.md)

## Screenshots

![Overview](./screenshots/01-overview-proof.png)
![Rule lane](./screenshots/02-rule-lane-proof.png)
![Threat posture](./screenshots/03-threat-posture-proof.png)
![Verification](./screenshots/04-verification-proof.png)
