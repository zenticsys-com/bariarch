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
Site/company/contact (phones, address, email, public logo, social links), header/footer navigation (structured references, labels), homepage (section content and media, featured references, CTA labels, comparison pairs, process reference; fixed layout), turnkey process (ordered four stages with image/title/copy), estimator configuration, SEO defaults, legal/contact copy when approved. Avoid duplicate editable contact data across globals; use one source of truth. Review locale behavior for brand names, phone/address and canonical slugs. CMS preview and draft/publish workflow may be implemented with appropriate cache revalidation, never leaking drafts.

## Lead schema and workflow
- Source enum: start_project, project_estimate, consultation. ID/submittedAt, current status (New, Contacted, Follow-up, Converted, Closed / Lost); service selections, property type/location/size, scope and design requirements, budget/timeline, contact name/phone/email as needed, consent/notice version where agreed, optional protected attachment references, estimator inputs/output if applicable.
- Staff-only assignment and internal notes (with author/time when implemented). Separate public submission DTO from internal fields to prevent unauthorized writes to status, notes, owner or assignments. Normalize/validate inputs, and collect only the necessary data.
- Store successful requests before notifying staff. Trigger notification to info@bariarch.com after persistence, with safe minimal details and admin link; if email fails record failure and allow controlled retry without duplicating lead or falsely saying failure means lead lost. Customer-facing success and optional confirmation channel require approved copy. Use idempotency/deduplication strategy, server-side validation, abuse throttling and test failure scenarios.
- Admin lists filter by source and status, search permitted contact fields, show detail and authorized actions. Roles and staff responsibilities must be approved. No public lead list/read/update/delete or customer accounts. Protect access to customer uploads separately; do not ship unfinished upload functionality.
- Lead retention/deletion, exports, consent/privacy notice, notifications provider and actual addresses must be approved. Backups must account for confidential lead records. Do not log full input/contact/attachments.

## CMS acceptance
For each owning phase verify create/edit/publish/unpublish, localization, relationships, access control, ordering, required fields, preview/cache behavior where relevant, and public rendering. Test staff vs anonymous access, bad input, missing asset, empty state and error state. Use synthetic fixtures only, never copy private client details into Git.
