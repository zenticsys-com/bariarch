# BariArch — Architecture & Interiors

Documentation-first project for the BariArch public website and content management system.

**Status (2026-12-30):** Homepage visual direction approved by the owner. Planning reviewed and S1-P2 authorized.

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
code .
```

The repository is intentionally documentation-only until the approved implementation phase. No dependencies, application code, credentials, production services or customer records are included.

## Documentation

- [Project requirements and information architecture](docs/requirements/project-requirements.md)
- [Approved homepage mockup and design system direction](docs/design/homepage.md)
- [Technical architecture and portability](docs/architecture/technology.md)
- [CMS and data design](docs/architecture/cms.md)
- [SEO, localization, accessibility and QA](docs/quality.md)
- [Decisions and open questions](docs/decisions.md)
- [Phase roadmap and progress](docs/phases/README.md)
