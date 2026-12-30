# Decisions and open questions
Updated 2026-12-30. Record owner decisions here and update relevant phase docs; do not treat a suggestion as a locked business rule.

## Locked / agreed direction
- Latest generated homepage reference is locked: [approved image](design/references/homepage-approved.png). Editorial aesthetic and overall section order; implement responsive accessible layout, not bitmap copy.
- Six official services, with turnkey primary; 3D Visualization & Design Consultation appears in both Architecture and Interiors menu groups but shares one service page per locale.
- Homepage has three independent before/after sliders; varied geometric photographs, interlocking turnkey process, image-backed estimator, dedicated Why/Journal sections, expanded multi-tier footer with architectural art.
- Next.js + Payload CMS, MongoDB Atlas, Cloudflare R2, free-first infrastructure, future hosting portability to DigitalOcean.
- Use a documentation-first staged build: stage-local phase numbering; unique Sx-Py references; each phase delivered/verified independently, stop for owner review.
- Start a Project primary conversion; project estimate simplified; leads available in Payload admin, notification to info@bariarch.com. Discussed lead statuses and staff assignments/internal notes; detailed schema and workflow to be approved before implementation.
- English is the default. `/` opens `/en/`. English and Bangla use `/en/` and `/bn/` with shared English slugs. List and index only published translations.
- Start a Project and Consultation share one adaptive wizard with distinct lead sources. Allow multiple services or “Not sure yet”. Require name and phone, with optional email. No visitor uploads or scheduling at launch. No customer accounts or payments.

## Open / must resolve in appropriate prerequisite phase
| Topic | Question / decision needed | Owner phase |
| --- | --- | --- |
| Assets and brand | Review font files, generated comparison pairs and imagery | S1-P4 |
| Site details | Verify actual company history, team and differentiators before publishing | S2-P7 |
| Locale | Missing translation behavior on direct visits and translation workflow | S1-P3 |
| Hosting | Verify actual commercial-use eligibility, runtime/adapter compatibility, capacity, cost, backups and production plan; exact provider not chosen | S1-P3/S3-P4 |
| CMS roles | Staff/admin/editor/lead access roles, review workflow, permissions and notifications | S1-P3 |
| Estimates | Research current Bangladeshi estimators and discuss with owner before any implementation. Agree model, inputs, contact timing, lead creation and applicable pricing rules | S2-P6 |
| Inquiry wizard | Confirm service-specific questions, validation and consent | S2-P7 |
| Consultation | Confirm CTA wording and confirmation message for shared wizard | S2-P7 |
| Email | Select free-first permitted sender, verified domain, notification retries and confirmation channel | S1-P3/S2-P6 |
| Privacy/legal | Approve privacy notice, consent, data retention, legal copy and analytics policy | S2-P6/S3-P4 |
| SEO | Research keywords and metadata per page, then verify business details and schema | S2-P1 onward, S3-P2 audit |
| Assets/copy | Replace all illustrative project names/images and sample articles with real authorized content before launch | S2-P4/S2-P8/S3-P4 |
| Social profiles | Owner supplies public Facebook, Instagram and LinkedIn URLs through the CMS when available | S2-P1 onward |

## Decision change record
For each change record date, issue, options, agreed decision, impact on scope/phases and owner approval. Do not silently revise locked design or publish unapproved price/claim.

### 2026-12-30 • S1-P1 documentation review

The [review findings and proposed handoffs](phases/stage-1/phase-1.md#proposed-handoffs-for-owner-review) record discrepancies and proposed resolutions. The follow-up below records decisions since that review. The owner decides business scope, brand, publication, access, costs and launch. The implementation team verifies feasibility and records evidence in the applicable phase above.

| Additional open decision | Responsible party and timing |
| --- | --- |
| Process page versus anchor and CTA targets | Owner before S2-P1 |
| Translation reviewer | Owner before S2-P1 |
| Phase responsible for localized privacy and terms pages, plus content approval | Owner before S2-P6, proposed S2-P6.1 delivery |
| Recovery targets and feasible backup plan for both records and files | Owner sets targets, technical review in S1-P3, restore evidence by S3-P4 |
| Homepage behavior with too few published projects or articles in either language | Owner before S2-P4 and S2-P8 |

### 2026-12-30 • S1-P1 owner follow-up

- Approved English default, locale prefixes, shared English slugs and published translations only. Apply in S1-P2/S1-P3.
- Approved the shared wizard described above for S2-P7, retaining separate lead sources in S2-P6.1.
- Deferred estimator selection to [S2-P6](phases/stage-2/phase-6.md). Research current Bangladeshi offerings and discuss BariArch’s approach with the owner before implementation. No quote-only fallback or prices approved.
- Service grouping and public details were pending at this point. No phase acceptance or implementation authorization.

### 2026-12-30 • S1-P1 additional contact details approved

- Show office hours Sunday–Thursday, 9 AM–5 PM Bangladesh time. Omit WhatsApp and Google Maps for now.
- S2-P1 footer links for Facebook, Instagram and LinkedIn are individually configurable in the CMS. Actual profile URLs remain pending.
- S2-P7 contact and inquiry content and S3-P2 local SEO should reflect the Chattogram base and availability for projects throughout Bangladesh on a project-by-project basis.

### 2026-12-30 • S1-P1 navigation, identity and content

- Owner confirmed all six bilingual service labels and the same three groups in header and footer. This supersedes the illustrative footer grouping. Company links stay separate.
- Owner confirmed the company name, tagline, domain, email, both office numbers and both address versions in the requirements. Use the seven supplied colors and two fonts as centralized design tokens with AA contrast.
- Codex researches and drafts bilingual SEO content in each owning phase. Generated or appropriately licensed illustrations are allowed. Use editable, deletable demonstration content for projects, history, team and differentiators in development. Replace or remove before public release.

### 2026-12-30 • S1-P1 closeout

The owner reviewed the requirements and authorized S1-P2 once planning was complete. Remaining decisions are assigned above. Verified the three vector originals in `docs/design/assets/logos/`. Preserve them. The ivory export uses #F5F2EB and the UI token uses #F7F4EC. Review production fill, accessible naming and small-size tagline legibility in S1-P4.

### 2026-12-30 • S1-P2 initialization for review

Selected Node 24.24.0 LTS and pnpm 10.34.10 for the verified dependency set. Details are in the [technical plan](architecture/technology.md#s1-p2-local-foundation). The owner-approved URL policy is scaffolded with temporary empty pages. No CI workflow, hosting, infrastructure, credentials or CMS access enabled. Owner review and separate S1-P3 authorization remain pending.
