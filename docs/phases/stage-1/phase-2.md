# S1-P2 — Phase 2: Project Initialization

**Stage 1:** Planning & Foundation

**Status:** READY FOR REVIEW

## Objective
Deliver only this phase's scope as a reviewable increment. See [roadmap](../README.md), [requirements](../../requirements/project-requirements.md), [design](../../design/homepage.md), [decisions](../../decisions.md), [quality](../../quality.md), and [agent instructions](../../../AGENTS.md).

## Prerequisites
S1-P1 owner approval.

## Scope and tasks
- [x] Verify compatible versions; agree Node LTS and package manager, initialize Next.js App Router + TypeScript + Tailwind + Payload scaffold only.
- [x] Plan localized routing/default, environment variables and repo layout; add example config, lockfile, lint/type/build scripts and minimal CI if approved.
- [x] Include minimal local setup instructions and health check; no customer-facing page implementation.

## Out of scope
Full CMS models, visual pages, deployed product.

## Acceptance criteria
- [x] Fresh clone installs successfully using lockfile and documented versions.
- [x] Dev/build/lint/type checks succeed as configured; environment template contains no secrets.
- [x] Locale architecture is documented.
- [ ] Owner approves foundation before next phase.

## Testing / verification
- [x] Run installation, dev smoke test, production build/type/lint, secret scan and clone/setup verification.

## Review and completion record
- Owner sign-off: Pending.
- Verified commit `b74d634` from a clean local clone on macOS arm64 with Node 24.24.0 and pnpm 10.34.10. Frozen install with strict peers, lint, route type generation, TypeScript, production build and dependency audit passed. No known advisories reported. Git remained clean.
- Six tests passed against each of the dev and production servers. Covered the root redirect, both language tags and noindex metadata, missing routes, liveness and rejected POST, missing CMS environment variables and adapter configuration without database access.
- Checked tracked text for common secret patterns, verified ignore rules and empty example values. No customer-facing UI exists for responsive or keyboard testing. CI requires separate approval.
- Remaining issues / decisions: Review runtime and package manager pins. Live DB, staff access and storage checks belong to S1-P3.
- Next phase: Only begin after separate authorization.
