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

Do not pin package versions now; S1-P2 must verify compatible current stable Next.js/Payload, Node LTS, Mongo adapter, storage and tooling versions against docs, then commit lockfile. Package manager recommendation pnpm subject to confirmation. Payload's Node runtime integration and DB access must be proven locally before a deployment decision.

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
- Environment variables for app URL, database URI, Payload secret, R2 endpoint/bucket and credentials, media host, email config; documented .env.example with placeholders only. Secrets are managed outside Git; no real tokens in public repo.
- Separate app hosting from database and media. Plan persistent R2 object URLs/CDN domain and avoid relying on ephemeral local storage. Keep source and adapter interfaces provider-neutral.
- Provide reproducible Node runtime/local development commands, production build/start, and Docker deployment support after validation. Prefer explicit runtime configuration. Avoid hard-coded hosted URLs.
- When warranted, deploy app to DigitalOcean Droplet behind TLS/reverse proxy; retain MongoDB Atlas, R2 and Cloudflare unless a separate migration is approved. Verify restore, environment, health, background jobs, email, DNS and rollback before switching traffic.
- Enforce optimized image variants and quotas/alerts where available; limit upload sizes and storage, rate limit public submission endpoints, review costs and backup/restore approach before launch. Do not commit to subscriptions or provision infrastructure without authorization.
- GitHub Actions/CI can be proposed for lint/types/tests/build; use a staging/preview strategy appropriate to approved provider. Production uses verified release process.

## Data and security requirements
Admin uses authentication and least privilege. Secure session/cookie/CSRF protections according to Payload and deployment docs. Validate fields/request size on the server, rate-limit and add spam mitigation. No public lead reads. Separate public portfolio media from optional private customer attachments with controlled access. Never serve private upload via public bucket/custom domain. Restrict MIME/type/size, scan or safely isolate files as feasible; avoid leaking customer PII into logs, analytics, Git or email. Document retention/deletion policy, backups, restores and incident procedures before launch. Legal text and final policy require owner review.

## S1-P1 recovery risk

[Atlas Free limitations](https://www.mongodb.com/docs/atlas/reference/free-shared-limitations/) describe managed backups as a private preview. Do not assume availability for this project. In S1-P3 verify actual eligibility and identify a recovery option within approved costs. Include protected copies of lead records, media objects and their database references. Before launch, test an isolated restore, verify permissions and record recovery time and data loss against owner-approved targets.
