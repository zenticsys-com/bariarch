# Cross-cutting quality, SEO and launch checks

These apply from the first implementation phase, not only the final optimization stage.

## SEO and bilingual
- Provide indexable server-rendered/static content with semantic page headings: one meaningful primary heading, descriptive copy, real anchor links, no key service info hidden in client-only interactions.
- Each service, project and journal article has a dedicated localized page (unique canonical URL per language), title, meta description, social preview, descriptive slug and appropriate content. Use canonical and hreflang (English/Bangla, x-default if appropriate) according to the approved locale routing. Do not create duplicate pages simply because 3D Visualization is in both menu groups.
- Localization architecture from S1-P2/S1-P3; translation fields for content and UI, language switch keeps equivalent page, sensible fallback policy that does not index duplicate/untranslated content. Verify Bengali font and long labels. Test the English root destination and shared English slugs under both locale prefixes. Confirm who reviews translations.
- XML sitemap includes only published indexable canonical URLs, robots handling excludes admin and nonpublic/draft URLs (robots is not security). Filter/preview pages use explicit index policy. Correct 404, redirect, metadata, link and canonical behavior.
- Local SEO: use accurate company/contact/location data, Chattogram-focused service content, meaningful project locality only with permission; no fake reviews, location pages or claims. Appropriate factual Organization/LocalBusiness, BreadcrumbList and Article schema when applicable. Validate structured data. Verify domain in Search Console and submit sitemap; analytics if approved with privacy/consent as applicable.

## Accessibility, responsive and performance
Target WCAG 2.2 AA as practical acceptance, not a claim of certification. Semantic landmarks, skip link, sensible focus order, clear labels and errors, visible focus, contrast, meaningful alt text, keyboard and touch for sliders/menus/wizard, reduced-motion mode. No hover-only actions or scroll hijacking. Test screen reader basics and focus after dialogs/menus.
- Test representative phone (320/375/430px), tablet (~768px), laptop and wide desktop (~1024/1440px) layouts, both locales and long content, with no unexpected clipping or overflow. Actual viewport breakpoints to be defined in design system. Keep masks/collage captions readable and form content legible over backgrounds.
- Responsive image variants, lazy loading below fold, hero prioritization without loading all oversized originals, appropriate AVIF/WebP and dimensions to reduce layout shift. Keep animations light, avoid unnecessary JS. Monitor Core Web Vitals (LCP, INP, CLS) and use Lighthouse/real-device evidence; define realistic test budgets in S1-P4/S3-P3. No promise of specific ranking or scores.

## Tests and review
Use appropriate unit tests for estimations/validation, integration tests for CMS/API access, end-to-end checks for user journeys and browser rendering, visual screenshots for UI phases. Lint/types/build and tests relevant to the phase must pass or document blockers with actual output. Cover normal, invalid, empty, long localized, slow/failure and unauthorized states—not just happy path. Regression test previous interactions. Do not label tests run unless actually executed. At final QA, check browsers, mobile usability, forms persistence and notification failures, hidden admin/draft content, private media access, security headers/dependencies, accessibility, SEO and site speed.

## Production checklist
Owner-approved copy/logo/media, business contact info, verified localized content, estimator pricing/disclaimer, privacy/terms/retention, no fake data; approved host/terms/costs, environment secrets, DNS/SSL, media permissions, database and restore testing, email delivery, rate limits, redirects/canonical URLs, sitemap and monitoring; deployment and rollback documented, sign-off before public launch.
