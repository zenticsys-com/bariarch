# BariArch — Architecture & Interiors

Documentation-first project for the BariArch public website and content management system.

**Status (2026-12-30):** Homepage visual direction approved by the owner. S1-P1 accepted. S1-P2 initialization ready for owner review. S1-P3 has not started.

## Start here

1. Read [AGENTS.md](AGENTS.md) before asking Codex to implement anything.
2. Read the [project requirements](docs/requirements/project-requirements.md), [approved homepage design specification](docs/design/homepage.md), and [technology and infrastructure plan](docs/architecture/technology.md).
3. Review the [roadmap](docs/phases/README.md) and [decision log](docs/decisions.md).
4. Work only on the phase authorized by the owner.

## Approved direction

- Creative editorial architecture website, accessible and optimized for search and mobile.
- Next.js App Router + TypeScript + Tailwind CSS, with Payload CMS.
- MongoDB Atlas for structured content; Cloudflare R2 for media.
- Free-first, commercially eligible infrastructure; hosting provider and deployment compatibility still to be verified. Portable to DigitalOcean later.
- English is the default. `/` opens `/en/`. English and Bangla use `/en/` and `/bn/` with shared English slugs. List and index only published translations.
- Lead submissions through Payload CMS, with email notifications; no customer signup or payment in the initial release.

## Local workflow

```bash
git clone https://github.com/zenticsys-com/bariarch.git
cd bariarch
# With fnm, select the Node version in .node-version
fnm install 24.24.0
fnm use 24.24.0
corepack pnpm install --frozen-lockfile --strict-peer-dependencies
corepack pnpm dev --hostname 127.0.0.1
```

Use Node 24.24.0 and pnpm 10.34.10. A matching standalone pnpm also works. No credentials, environment file, MongoDB or storage service are needed for initialization.

Open [the health endpoint](http://127.0.0.1:3000/api/health/) for `{"status":"ok"}`. The root redirects to `/en/`. Both `/en/` and `/bn/` intentionally render empty, noindex documents until public pages are authorized. CMS endpoints including `/admin/` are unavailable.

Run `corepack pnpm test` in a second terminal with the same Node version while the local server runs. For a custom port, pass the same `PORT` to the server and tests. Stop the dev server before building.

```bash
corepack pnpm lint
corepack pnpm typecheck
corepack pnpm audit
corepack pnpm build
corepack pnpm start --hostname 127.0.0.1
```

Repeat the tests against the production server. See [technology and route boundaries](docs/architecture/technology.md) for the CMS handoff.

## Documentation

- [Project requirements and information architecture](docs/requirements/project-requirements.md)
- [Approved homepage mockup and design system direction](docs/design/homepage.md)
- [Technical architecture and portability](docs/architecture/technology.md)
- [CMS and data design](docs/architecture/cms.md)
- [SEO, localization, accessibility and QA](docs/quality.md)
- [Decisions and open questions](docs/decisions.md)
- [Phase roadmap and progress](docs/phases/README.md)
