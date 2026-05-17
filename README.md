# CF Bot Shield TF

TypeScript control plane for Terraform-managed Cloudflare bot protection, WAF policy, and traffic-integrity posture.

## Why this exists

Traffic quality gets compromised long before the dashboard says `bot problem`:
- scrapers hammer pricing and product pages before teams notice
- lead forms absorb synthetic traffic that still consumes ops time
- paid landing pages take low-trust traffic that pollutes attribution
- edge rules drift in the dashboard without a clean infrastructure history

`cf-bot-shield-tf` keeps those dynamics visible in one operator-facing surface so traffic integrity, RevOps, and web platform teams can reason about Cloudflare protection as code.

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

## Screenshots

![Overview](./screenshots/01-overview-proof.png)
![Rule lane](./screenshots/02-rule-lane-proof.png)
![Threat posture](./screenshots/03-threat-posture-proof.png)
![Verification](./screenshots/04-verification-proof.png)

## Local Development

```powershell
cd cf-bot-shield-tf
npm install
npm run dev
```

Open:
- [http://127.0.0.1:5334/](http://127.0.0.1:5334/)
- [http://127.0.0.1:5334/rule-lane](http://127.0.0.1:5334/rule-lane)
- [http://127.0.0.1:5334/threat-posture](http://127.0.0.1:5334/threat-posture)
- [http://127.0.0.1:5334/verification](http://127.0.0.1:5334/verification)
- [http://127.0.0.1:5334/docs](http://127.0.0.1:5334/docs)

## Validation

- `npm run build`
- `npm run test`
- `npm run demo`
- `npm run smoke`
- `npm run render:assets`

## Docs

- [Architecture](./docs/architecture.md)
- [Origin](./docs/ORIGIN.md)
- [Changelog](./CHANGELOG.md)
