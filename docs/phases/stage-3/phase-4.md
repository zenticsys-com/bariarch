# S3-P4 — Phase 4: Production Deployment

**Stage 3:** Optimization & Launch

**Status:** NOT STARTED

## Objective
Deliver only this phase's scope as a reviewable increment. See [roadmap](../README.md), [requirements](../../requirements/project-requirements.md), [design](../../design/homepage.md), [decisions](../../decisions.md), [quality](../../quality.md), and [agent instructions](../../../AGENTS.md).

## Prerequisites
S3-P3 and explicit launch/provider approval.

## Scope and tasks
- [ ] Finalize commercial hosting terms/runtime proof, cost/quotas, environment secret management, database/restore, media permissions and verified email provider; document Docker/portable deployment.
- [ ] Verify approved domain DNS/TLS, release process, rollback, smoke test, cache, monitoring, SEO and lead notifications on production candidate; publish only after owner approval.
- [ ] Document operations, backups, upgrades and future DigitalOcean migration; handoff admin instructions.

## Out of scope
Unapproved deployment/payment, automatic DigitalOcean migration without trigger.

## Acceptance criteria
- [ ] Owner signs off public release, pricing/legal/copy/assets verified, commercial hosting compliant and no unapproved recurring charge.
- [ ] Production smoke tests pass, secure admin/lead data, actual notification test, backup/restore and rollback documented.
- [ ] Verified domain, sitemap, monitoring and maintenance/deployment docs; no mock project/customer data.

## Testing / verification
- [ ] Deployment dry run/staging, SSL/DNS, cold starts, failover/rollback, backups restore, real test submission without confidential data, mobile/cross-browser smoke.

## Review and completion record
- Owner sign-off: Pending.
- Implementation/verification evidence: Not yet recorded.
- Remaining issues / decisions: Refer to the decision log and update during work.
- Next phase: Only begin after separate authorization.
