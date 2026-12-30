# Technology and infrastructure

## Agreed baseline
| Layer | Direction |
| --- | --- |
| App | Next.js App Router, TypeScript, Tailwind CSS |
| CMS | Payload CMS integrated into Next.js, staff admin /admin |
| Database | MongoDB Atlas via official @payloadcms/db-mongodb adapter |
| Media | Cloudflare R2 (S3-compatible API; not AWS S3), approved compatible Payload adapter |
| DNS/CDN | Cloudflare |
| Source | GitHub zenticsys-com/bariarch |
| Hosting | **Unresolved**: commercially eligible free-first deployment with compatible Node.js runtime |
| Future hosting | Standard DigitalOcean Droplet / Node.js + Docker path |
| Notifications | Email to info@bariarch.com; sending provider and verified domain configuration TBD |

## S1-P2 local foundation

The [Node LTS line](https://nodejs.org/en/about/previous-releases), [Payload installation requirements](https://payloadcms.com/docs/getting-started/installation) and published package peer ranges informed the pins in `package.json`, `.node-version` and `pnpm-lock.yaml`. Use Node 24.24.0, pnpm 10.34.10, Next 16.5.3, React 19.3.1, Payload and Mongo adapter 3.97.0, TypeScript 6.0.3 and Tailwind 4.3.5. Use the Next ESLint plugin directly with ESLint 10 and typescript-eslint. Review the two audit overrides in `pnpm-workspace.yaml` on upgrades.

- `next.config.mjs` wraps Next with Payload. Only the root redirects to English. Public paths use trailing slashes. `src/app/[locale]` sets the document language, loads Tailwind and permits only English and Bangla. Keep shared English slugs. Invalid locales return 404. Replace the empty route and remove its temporary noindex policy when publishing real pages. Confirm how to handle a valid locale with missing content before integrating localized records.
- `src/app/api/health/route.ts` reports liveness only. Keep API and future admin routes outside locale handling.
- `src/payload.config.ts` defines the Mongo adapter. Only loading this configuration requires `DATABASE_URI` and `PAYLOAD_SECRET`. The tests use ephemeral values without connecting. S1-P3 requires owner-approved test infrastructure before mounting CMS routes or verifying staff access, R2 compatibility and live connections. Recheck storage adapter compatibility then.

## Free-first constraints
Initial goal is no recurring subscription where a compliant free tier can support actual commercial use; do not claim zero costs will always be possible. Free quota observations as of planning: MongoDB Atlas Free tier advertises 512 MB; R2 Standard storage advertises 10 GB-month, 1 million class A and 10 million class B operations/month and free Internet egress. Atlas Free is intended for learning/exploration, verify operational suitability, terms, backups and production risks; R2 usage beyond allowances may be billable. Recheck current terms, limits, backup policy, region, billing requirements and notification thresholds before provisioning. Vercel Hobby officially restricts commercial use; do not deploy the commercial production site on it. Hosting candidates (including any Cloudflare Workers/Node compatibility option) need an actual compatibility and terms evaluation; do not assume Payload/MongoDB fully run in an edge runtime. Free local development is acceptable while hosting is unresolved.

Reference docs:
- https://payloadcms.com/docs/database/mongodb
- https://payloadcms.com/docs/upload/storage-adapters
- https://developers.cloudflare.com/r2/pricing/
- https://www.mongodb.com/pricing
- https://www.mongodb.com/docs/atlas/reference/free-shared-limitations/
- https://vercel.com/legal/terms

## System design (proposed)
Browser -> Cloudflare DNS/CDN -> Next.js public routes + Payload admin/API -> MongoDB Atlas (content/lead records) and R2 (media files) -> verified email provider for asynchronous notifications. Public routes are rendered server-side or statically with invalidation after publish; client components only for interactive behavior. Payload collections/globals for content and access control. Do not expose database credentials to the browser. Use standard APIs and controlled CMS field types. Avoid provider-specific filesystem or queue assumptions. No need for a separate Django/NestJS service at launch.

## Portability and cost controls
- Environment variables for app URL, database URI, Payload secret, R2 endpoint/bucket and credentials, media host, email config; documented .env.example with empty values only. Secrets are managed outside Git; no real tokens in public repo.
- Separate app hosting from database and media. Plan persistent R2 object URLs/CDN domain and avoid relying on ephemeral local storage. Keep source and adapter interfaces provider-neutral.
- Provide reproducible Node runtime/local development commands, production build/start, and Docker deployment support after validation. Prefer explicit runtime configuration. Avoid hard-coded hosted URLs.
- When warranted, deploy app to DigitalOcean Droplet behind TLS/reverse proxy; retain MongoDB Atlas, R2 and Cloudflare unless a separate migration is approved. Verify restore, environment, health, background jobs, email, DNS and rollback before switching traffic.
- Enforce optimized image variants and quotas/alerts where available; limit upload sizes and storage, rate limit public submission endpoints, review costs and backup/restore approach before launch. Do not commit to subscriptions or provision infrastructure without authorization.
- GitHub Actions/CI can be proposed for lint/types/tests/build; use a staging/preview strategy appropriate to approved provider. Production uses verified release process.

## Data and security requirements
Admin uses authentication and least privilege. Secure session/cookie/CSRF protections according to Payload and deployment docs. Validate fields/request size on the server, rate-limit and add spam mitigation. No public lead reads. Separate public portfolio media from optional private customer attachments with controlled access. Never serve private upload via public bucket/custom domain. Restrict MIME/type/size, scan or safely isolate files as feasible; avoid leaking customer PII into logs, analytics, Git or email. Document retention/deletion policy, backups, restores and incident procedures before launch. Legal text and final policy require owner review.

## S1-P1 recovery risk

[Atlas Free limitations](https://www.mongodb.com/docs/atlas/reference/free-shared-limitations/) describe managed backups as a private preview. Do not assume availability for this project. In S1-P3 verify actual eligibility and identify a recovery option within approved costs. Include protected copies of lead records, media objects and their database references. Before launch, test an isolated restore, verify permissions and record recovery time and data loss against owner-approved targets.
