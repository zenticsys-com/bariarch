# S1-P1 — Phase 1: Project Documentation & Review

**Stage 1:** Planning & Foundation

**Status:** ACCEPTED

## Objective
Deliver only this phase's scope as a reviewable increment. See [roadmap](../README.md), [requirements](../../requirements/project-requirements.md), [design](../../design/homepage.md), [decisions](../../decisions.md), [quality](../../quality.md), and [agent instructions](../../../AGENTS.md).

## Prerequisites
None. Planning review completed.

## Scope and tasks
- [x] Review the documentation baseline, sitemap, locked reference and product scope.
- [x] Resolve planning questions and assign deferred items to later phases.
- [x] Confirm six service labels, navigation grouping, company contact information and planned content/assets.
- [x] Confirm office hours, service area, CMS-managed social platforms and omission of WhatsApp and Google Maps for now.
- [x] Record approved locale policy, shared wizard and timing of estimator research.
- [x] Record confirmed and unresolved decisions with owner and phase responsible; approve roadmap and phase boundaries.

## Out of scope
Installing dependencies, generating app code, creating paid services.

## Acceptance criteria
- [x] Owner has reviewed the approved visual file and requirements, and accepted or recorded changes.
- [x] Open decisions are identified and no implementation or infrastructure provisioning has started.
- [x] The next phase is authorized separately.

## Testing / verification
- [x] Check requirements, design, architecture and roadmap for consistency and record discrepancies.
- [x] Verify internal links, baseline dates and phase statuses.
- [x] Reconcile outstanding discrepancies after owner review.

## Review and completion record
- Owner reviewed the requirements and authorized S1-P2 on completion of planning.
- Review evidence: Checked 28 Markdown files, 162 internal links and all 16 phase IDs and statuses against the roadmap. `git diff --check` passed. No application or build scripts existed at review.
- Remaining issues and decisions are tracked in the [decision log](../../decisions.md).
- Next phase: Only begin after separate authorization.

## S1-P1 review findings • 2026-12-30

Reviewed the [technical plan](../../architecture/technology.md), [CMS model](../../architecture/cms.md), linked baseline, all 16 phase briefs and [approved image](../../design/references/homepage-approved.png). The image matches the eleven-section sequence, three hero comparisons, six showcase cards and four process stages. The 29 December design lock precedes the 30 December planning baseline. The mockup year, figures, portfolio and article examples are illustrative.

### Owner review outcomes

- **Service navigation.** The owner confirmed the documented six bilingual services and the same Architecture, Interiors and Turnkey Solutions groups in both menus. This resolves the mockup discrepancy.
- **Routing.** English is the default. `/` opens `/en/`. English and Bangla use `/en/` and `/bn/` with shared English slugs. List and index only published translations. Confirm direct visits to missing translations and the translation reviewer. Keep admin and API routes outside public locale redirects. Decide whether Our Process opens the proposed page or the S2-P5 anchor, and defer the estimator route to S2-P6. Confirm the hero work link and statement arrow destination before S2-P2.
- **Content.** Business name, tagline, domain, email, phones and both addresses confirmed. Fonts and palette supplied. Review the [concept imagery, demo records and journal drafts](../../content/README.md). All three SVG originals verified. Client and staff content still requires verification before publication.
- **Conversions.** Start a Project and Consultation share one adaptive wizard with distinct lead sources. Allow multiple services or “Not sure yet”. Require name and phone, with optional email. No visitor uploads or scheduling at launch. Research and discuss the estimator in S2-P6 before implementation.
- **Roadmap.** Review the handoffs below. Acceptance of planning and permission to initialize are separate decisions.

### Proposed handoffs for owner review

| Phase | Gap and verification needed |
| --- | --- |
| S1-P2 → S1-P3 | A fresh clone must pass the agreed smoke test before test infrastructure is assumed. Document any local database prerequisite for the scaffold and how to run it without production credentials. Verify versions only at initialization. |
| S1-P3 → S3-P4 | Prove staff bootstrap, recovery and role revocation. Check hosting against database connectivity, media processing, request limits and retry jobs. Agree maximum data loss and recovery time, then rehearse restoring records and matching media before launch. |
| S1-P4 → S2-P2 | Test the three comparison controls with a single tap or click without dragging, keyboard and touch scrolling. Check long Bangla labels, visible focus, missing images and the cost of six hero images on mobile. |
| S2-P1 → S2-P3 | Navigation precedes service records. Track temporary targets, then bind to published service references and verify both menus after slug changes. Select one source for group membership and featured ordering. |
| S2-P4 / S2-P8 | The concept shows three projects and two articles. Agree what appears with fewer approved entries, including after unpublishing a featured item in one language. Check rights, localized alt text and captions. |
| S2-P6.1 | Privacy and terms appear in the sitemap and footer without a page delivery task. Propose localized CMS-backed pages here, with owner-approved notice available before collecting personal data. Verify footer and form links in both languages. |
| S2-P6 → S2-P7 | Define units, validation limits, rounding and rule versions only for a calculated range. For either path test repeated submits, saved lead with failed email, and retry after restart. Verify back navigation and changed service selections discard irrelevant answers without losing shared fields. |
| S3-P1 → S3-P4 | Audit localized routes, filter indexing, old slugs and redirects, withdrawal of published content, legal links, and end-to-end submissions. Verify rollback and restore on a production candidate before public release. |
