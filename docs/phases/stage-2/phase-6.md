# S2-P6 — Phase 6: Project Estimator & Lead Foundation

**Stage 2:** Website Development

**Status:** NOT STARTED

## Objective
Deliver only this phase's scope as a reviewable increment. See [roadmap](../README.md), [requirements](../../requirements/project-requirements.md), [design](../../design/homepage.md), [decisions](../../decisions.md), [quality](../../quality.md), and [agent instructions](../../../AGENTS.md).

## Prerequisites
S1-P3, S2-P5; pricing and privacy decisions before estimator release.

## Scope and tasks
- [ ] Sub-phase 6.1: create protected Leads collection and shared server submission/validation, source/status, assignment/notes access, rate limiting, idempotency and notification contract; confirm retention, consent, staff and private attachment decision.
- [ ] Sub-phase 6.2: confirm business pricing/range logic and required fields, implement CMS-managed estimator configuration and validated calculation or clearly labeled quote-request flow if approved.
- [ ] Sub-phase 6.3: image-backed homepage estimate UX, submission feedback, accessible form, persistence and email delivery/retry tests.

## Out of scope
Payment, guaranteed price, account creation, complex CRM, unapproved attachment exposure.

## Acceptance criteria
- [ ] No arbitrary pricing; estimate range/disclaimer verified by owner or explicitly approved request-only alternative.
- [ ] Valid submissions persist source, inputs and approved result once, and authorized staff can manage; public reads prohibited.
- [ ] High-contrast form over photo works keyboard/mobile, shows errors and confirmation; email failure does not lose lead.

## Testing / verification
- [ ] Calculation boundaries/unit tests or request-only behavior; invalid inputs, repeat submits, spam/rate limits, unauthenticated CRUD attempts, notifications failure, large text/photo contrast.

## Review and completion record
- Owner sign-off: Pending.
- Implementation/verification evidence: Not yet recorded.
- Remaining issues / decisions: Refer to the decision log and update during work.
- Next phase: Only begin after separate authorization.
