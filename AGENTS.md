# BariArch — repository instructions for agents

## Read first
- [README](README.md), [requirements](docs/requirements/project-requirements.md), [locked design](docs/design/homepage.md), [technical architecture](docs/architecture/technology.md), [CMS](docs/architecture/cms.md), [quality](docs/quality.md), [decisions](docs/decisions.md), [roadmap](docs/phases/README.md).
- Read the exact phase file requested by the owner. Phase IDs use S<stage>-P<phase>; numbering restarts inside each stage. Sub-phases use S2-P6.1 etc.

## Strict scope and workflow
1. Inspect current repository state and existing work. State the target phase, dependencies, planned changes, and acceptance criteria. If the owner's phase is ambiguous, ask; never start all phases.
2. Close prerequisite blockers with the owner or explicitly document them; do not silently choose product rules, branding, prices, providers, locale default, or legal commitments.
3. Implement only the authorized phase/sub-phase. Preserve the locked homepage direction and existing approved behavior. Avoid unrelated refactoring or unnecessary dependencies.
4. Run the relevant tests, lint/type checks and build when configured; test responsive and keyboard states and edge/failure cases. Fix defects attributable to the phase. For UI, inspect actual rendering at relevant viewport sizes.
5. Report changes, tests run and results, remaining limitations, and decisions needed. Update the phase status and decision log when applicable. Do not mark a phase accepted until owner review or explicit acceptance. Stop and wait before beginning the next phase.
6. Prefer small reviewable commits; use phase IDs in branch names, commit descriptions and task references. Do not force-push, rewrite history, or deploy/provision paid services without explicit approval. Follow the repo's actual workflow/branch protection; propose a branch when needed.

## Product and design constraints
- The reference image at docs/design/references/homepage-approved.png is the approved concept, not a production image or a literal pixel-perfect responsive spec. Use the companion requirements and design document.
- Define the [approved palette and bilingual fonts](docs/design/homepage.md#visual-direction-and-tokens) once as centralized design tokens in S1-P4. Use semantic tokens in components, never hardcode component colors. Test WCAG 2.2 AA contrast in both languages across states.
- Before writing website content, research local search intent and factual sources. Draft original SEO-ready English and Bangla copy and localized metadata in each owning phase. Preserve sources for owner review.
- Maintain original BariArch visual identity; no exact copies of unrelated brands' sites. Use approved company logo and real, authorized photos before launch. Do not claim placeholder project photos, article titles or mockup figures as real work.
- Six official services; turnkey prominently positioned. One canonical service page per service per language; category navigation may repeat links.
- English and Bangla, accessible controls, useful metadata, mobile-first performance and server-renderable indexable content are cross-cutting requirements from the start.
- Staff CMS is the source of truth for branded content and leads. Do not build a full custom CRM/page builder or customer accounts/payments in the initial release.

## Technical and security constraints
- Next.js (App Router), TypeScript, Tailwind, Payload CMS, MongoDB Atlas, Cloudflare R2. Use supported compatible versions; lock exact versions at initialization. Hosting is not locked. Choose free-first commercially permitted compatible service when possible; do not use a noncommercial-only plan for public commercial deployment. Make migration to a standard Node.js/Docker host possible.
- Keep secrets out of code, logs, docs, commits, screenshots, and front-end bundles. Use .env.example with names only when initializing. Public repo: no actual inquiries, client addresses, private project files, credentials, or personal data in Git. Public business contact details are allowed.
- Protect admin endpoints and lead records, validate on server, handle spam and failures, and isolate inquiry uploads from public portfolio media. No customer PII in analytics or notification logs.
- No made-up prices, case studies, reviews, guarantees, warranties, or company statistics. Business estimator rules and published claims require owner sign-off.

## Initial status
S1-P1 planning baseline is drafted and ready for owner review. All implementation is NOT STARTED. Do not initialize Next.js or install dependencies until the owner authorizes S1-P2.
