# Decisions and open questions
Updated 2026-12-30. Record owner decisions here and update relevant phase docs; do not treat a suggestion as a locked business rule.

## Locked / agreed direction
- Latest generated homepage reference is locked: [approved image](design/references/homepage-approved.png). Editorial aesthetic and overall section order; implement responsive accessible layout, not bitmap copy.
- Six official services, with turnkey primary; 3D Visualization & Design Consultation appears in both Architecture and Interiors menu groups but shares one service page per locale.
- Homepage has three independent before/after sliders; varied geometric photographs, interlocking turnkey process, image-backed estimator, dedicated Why/Journal sections, expanded multi-tier footer with architectural art.
- Next.js + Payload CMS, MongoDB Atlas, Cloudflare R2, free-first infrastructure, future hosting portability to DigitalOcean.
- Use a documentation-first staged build: stage-local phase numbering; unique Sx-Py references; each phase delivered/verified independently, stop for owner review.
- Start a Project primary conversion; project estimate simplified; leads available in Payload admin, notification to info@bariarch.com. Discussed lead statuses and staff assignments/internal notes; detailed schema and workflow to be approved before implementation.
- English and Bangla support; no initial user account/payments.

## Open / must resolve in appropriate prerequisite phase
| Topic | Question / decision needed | Owner phase |
| --- | --- | --- |
| Assets and brand | Supply approved logo SVGs, exact colors/fonts, authorized project images and three aligned comparison pairs; final service copy and social links | S1-P1/S1-P4 |
| Site details | Confirm both office phone numbers and English address spelling, office hours if desired, final navigation, published team information | S1-P1 |
| Locale | Default language, locale URL paths, slug/fallback strategy and translation workflow | S1-P1/S1-P2 |
| Hosting | Verify actual commercial-use eligibility, runtime/adapter compatibility, capacity, cost, backups and production plan; exact provider not chosen | S1-P3/S3-P4 |
| Versions | Choose compatible framework/CMS/runtime/package manager versions and development setup after verification | S1-P2 |
| CMS roles | Staff/admin/editor/lead access roles, review workflow, permissions and notifications | S1-P3 |
| Estimates | Is estimator instant range or quotation request? Approve types, units, BDT pricing bands, finishes, logic, contact requirements, disclaimer and inquiry fallback | S1-P1/S2-P6 |
| Inquiry wizard | Confirm adaptive questions by service, multi-select, required contact fields, optional attachment types/limits and consent | S1-P1/S2-P7 |
| Consultation | Confirm direct inquiry vs short form vs scheduling (no scheduling by default), routing and confirmation | S1-P1/S2-P7 |
| Email | Select free-first permitted sender, verified domain, notification retries and confirmation channel | S1-P3/S2-P6 |
| Privacy/legal | Approve privacy notice, consent, data retention, optional private uploads, legal copy and analytics policy | S1-P1/S2-P6/S3-P4 |
| SEO | Prioritized keywords, service areas, metadata/content ownership; verify business details and actual schema | S3-P2 |
| Assets/copy | Replace all illustrative project names/images and sample articles with real authorized content before launch | S2-P4/S2-P8/S3-P4 |

## Decision change record
For each change record date, issue, options, agreed decision, impact on scope/phases and owner approval. Do not silently revise locked design or publish unapproved price/claim.
