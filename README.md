# CF Bot Shield TF

Board-ready Kinetic Gain surface for Terraform-managed Cloudflare bot protection, WAF policy, and traffic-integrity posture before synthetic traffic distorts conversion and ops time.

## Why this matters

Traffic quality failures usually show up as noisy attribution, polluted forms, and wasted review time long before anyone calls them an edge-security problem. `cf-bot-shield-tf` keeps rule logic, threat posture, and Terraform module coverage visible in one operator surface so Growth, RevOps, and platform teams can tune protection without flying blind on commercial impact.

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
