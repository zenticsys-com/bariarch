# S1-P3 — Phase 3: Infrastructure & CMS Foundation

**Stage 1:** Planning & Foundation

**Status:** NOT STARTED

## Objective
Deliver only this phase's scope as a reviewable increment. See [roadmap](../README.md), [requirements](../../requirements/project-requirements.md), [design](../../design/homepage.md), [decisions](../../decisions.md), [quality](../../quality.md), and [agent instructions](../../../AGENTS.md).

## Prerequisites
S1-P2; owner-approved access to test infrastructure.

## Scope and tasks
- [ ] Prove Payload/MongoDB integration and staff auth; configure environment and test dev database, public R2 media adapter, access control and localization scaffolding.
- [ ] Assess commercially eligible free hosting and actual runtime compatibility, limits, billing, backup/restore, email sender; document decision/blockers. Keep local dev workable and avoid paid provisioning without approval.
- [ ] Agree staff access roles, base public media schema, drafts and payload secret handling. Plan isolated private attachments but do not expose them.

## Out of scope
All domain collections at once, paid host, public lead access.

## Acceptance criteria
- [ ] Admin login, anonymous denial and basic media create/read permissions tested locally.
- [ ] Database connectivity and R2 adapter behavior verified with non-sensitive fixtures; no secrets in source.
- [ ] Hosting/deployment options and risks documented; no unapproved subscriptions or claims of compatibility.

## Testing / verification
- [ ] Auth and role negative tests; upload size/type, public versus private access, DB failure, environment and smoke tests.

## Review and completion record
- Owner sign-off: Pending.
- Implementation/verification evidence: Not yet recorded.
- Remaining issues / decisions: Refer to the decision log and update during work.
- Next phase: Only begin after separate authorization.
