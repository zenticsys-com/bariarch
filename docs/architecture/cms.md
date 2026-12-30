# CMS and lead management

Use Payload CMS integrated in the Next.js application. A fixed, approved front-end design consumes structured editable data; do not implement an unconstrained visual page builder. Exact collection schema, access policy, validation and localization to be developed incrementally in each owning phase. Public read access is limited to published, intended public records and fields.

## Collections (proposed)
| Collection | Key fields / purpose |
| --- | --- |
| Services | localizable title, slug, summary, detail, photo/alt, category references, order, featured, SEO, publication status |
| Service categories | title, order; many-to-many service links; Architecture, Interiors, Turnkey Solutions; duplicate navigation references point to single service |
| Projects | title, slug, category, description, approved facts, cover, gallery, matched comparison pairs, featured/order, SEO, published status |
| Project categories | label, slug, order |
| Articles | title, slug, excerpt, content, cover, category, verified author/date, related articles, SEO, publication status |
| Article categories | label, slug |
| Media | public asset file, alt, caption, rights/attribution as appropriate, image metadata |
| Team members | verified name, position, bio, approved photo, order, publishing |
| Leads | unified protected lead records from inquiry, estimator, consultation |
| Admin users | staff accounts and role/access policy; no public registration |
| Private attachments (conditional) | optional protected visitor files associated with lead, storage/access/retention isolated from public gallery |

## Globals (proposed)
Site/company/contact (phones, address, email, public logo, office hours, service area, social links), header/footer navigation (structured references, labels), homepage (section content and media, featured references, CTA labels, comparison pairs, process reference; fixed layout), turnkey process (ordered four stages with image/title/copy), estimator configuration, SEO defaults, legal/contact copy when approved. Avoid duplicate editable contact data across globals; use one source of truth. Review locale behavior for brand names, phone/address and canonical slugs. CMS preview and draft/publish workflow may be implemented with appropriate cache revalidation, never leaking drafts.

For S2-P1, give staff one optional profile URL field each for Facebook, Instagram and LinkedIn in the contact global. Validate each nonempty URL against the corresponding platform. Share URLs across locales and omit the corresponding footer link when cleared. Use the same office hours in the footer and on the contact page, formatted for each language.

## Development examples
Use the [bilingual sample records](../content/README.md) in S2-P4 and S2-P7. Keep them clearly marked as examples, unpublished and excluded from production, APIs for visitors, search and structured data. Authorized staff can edit, replace or delete each item without changing code. Never recreate deleted samples automatically. Check featured references, shared media and empty states after deletion. Require verified replacement facts and media before publication.

## Lead schema and workflow
- Source enum: start_project, project_estimate, consultation. ID/submittedAt, current status (New, Contacted, Follow-up, Converted, Closed / Lost); service selections, property type/location/size, scope and design requirements, budget/timeline, contact name/phone/email as needed, consent/notice version where agreed, optional protected attachment references, estimator inputs/output if applicable.
- Staff-only assignment and internal notes (with author/time when implemented). Separate public submission DTO from internal fields to prevent unauthorized writes to status, notes, owner or assignments. Normalize/validate inputs, and collect only the necessary data.
- Store successful requests before notifying staff. Trigger notification to info@bariarch.com after persistence, with safe minimal details and admin link; if email fails record failure and allow controlled retry without duplicating lead or falsely saying failure means lead lost. Customer-facing success and optional confirmation channel require approved copy. Use idempotency/deduplication strategy, server-side validation, abuse throttling and test failure scenarios.
- Admin lists filter by source and status, search permitted contact fields, show detail and authorized actions. Roles and staff responsibilities must be approved. No public lead list/read/update/delete or customer accounts. Protect access to customer uploads separately; do not ship unfinished upload functionality.
- Lead retention/deletion, exports, consent/privacy notice, notifications provider and actual addresses must be approved. Backups must account for confidential lead records. Do not log full input/contact/attachments.

## CMS acceptance
For each owning phase verify create/edit/publish/unpublish, localization, relationships, access control, ordering, required fields, preview/cache behavior where relevant, and public rendering. Test staff vs anonymous access, bad input, missing asset, empty state and error state. Use synthetic fixtures only, never copy private client details into Git.

## S1-P1 review findings for later verification

- **S1-P3 access checks.** Payload's [Local API](https://payloadcms.com/docs/local-api/overview) defaults to bypassing access control. For calls acting on behalf of visitors or staff, enforce access checks with `overrideAccess: false` and the appropriate caller context. Test server-rendered routes as well as exposed APIs, including nested relationships. Keep privileged operations narrowly scoped. In S2-P6.1 verify that direct collection writes cannot bypass the validated lead intake or set staff-only fields.
- **S1-P3 localization.** [Field fallback](https://payloadcms.com/docs/configuration/localization) is enabled by default. Check translation completeness with fallback disabled. Test a published English record with missing or draft Bangla content and the reverse. Verify the language switch, metadata, sitemap and alternate links against the approved publication policy.
- **Publishing and media.** Check unpublishing against cached pages, related records, global references and direct asset URLs. A public file URL can outlive its page. Keep unapproved files out of public storage and test removal from origin and cache. Keep private rights records out of public responses.
