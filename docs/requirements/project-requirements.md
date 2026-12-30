# Project requirements — BariArch
Baseline: 2026-12-30. Read [decisions](../decisions.md) for approval status. This is the website + CMS scope, not a custom business operations platform.

## Business goals and audiences
BariArch — Architecture & Interiors is a Chattogram-based practice focused on turnkey design and execution, with separate architecture, interiors, furniture, renovation and visualization services. Visitors should quickly understand what we do, explore relevant work, plan a project within their needs and budget, and contact the team. Brand experience should be premium yet approachable, useful, understandable, accessible and SEO-friendly. The site should provide a staff-editable source of content and a lightweight lead management system without paid CRM at launch.

## Identity and public business details
- Brand: BariArch; tagline: ARCHITECTURE & INTERIORS.
- Primary: deep forest green; secondary: warm ivory; accent: muted gold/bronze. Exact approved logo files, fonts and color values are to be supplied/verified before implementation.
- Website: www.bariarch.com; email: info@bariarch.com.
- Office: +880 1629-403202 and +880 1629-403203 (from saved business-card reference; verify in S1-P1 before publishing).
- Address: 4th Floor, 260/267, 2 No. Gate, Cosmopolitan, Bayezid Bostami Road, East Nasirabad, Chattogram.
- Bangla office address: ৪র্থ তলা, ২৬০/২৬৭, ২ নং গেইট, কসমোপলিটন, বায়েজিদ বোস্তামী রোড, পূর্ব নাসিরাবাদ, চট্টগ্রাম।
- English and Bangla. Confirm exact translations, default locale, social profiles and contact preferences before launch.

## Official services (six unique services)
| Service | Bangla label / approved positioning | Proposed stable slug |
| --- | --- | --- |
| Turnkey Design & Execution | পরিকল্পনা থেকে সম্পূর্ণ বাস্তবায়ন | turnkey-design-execution |
| Architectural Design & Planning | স্থাপত্য নকশা ও পরিকল্পনা | architectural-design-planning |
| Interior Design & Space Planning | ইন্টেরিয়র ডিজাইন ও স্পেস প্ল্যানিং | interior-design-space-planning |
| Custom Furniture & Fit-Out | কাস্টম ফার্নিচার ও ফিট-আউট | custom-furniture-fit-out |
| Renovation & Remodeling | সংস্কার ও পুনর্নির্মাণ | renovation-remodeling |
| 3D Visualization & Design Consultation | থ্রিডি ভিজ্যুয়ালাইজেশন ও ডিজাইন পরামর্শ | 3d-visualization-design-consultation |

Turnkey is the primary offering. Navigation grouping: **Architecture** (Architectural Design & Planning; 3D Visualization & Design Consultation); **Interiors** (Interior Design & Space Planning; Custom Furniture & Fit-Out; Renovation & Remodeling; 3D Visualization & Design Consultation); **Turnkey Solutions** (Turnkey Design & Execution). Group labels organize navigation; separate category pages are not required initially. 3D visualization appears in BOTH groups but links to the same canonical page in each locale. All six appear exactly once in the homepage services showcase.

## Proposed information architecture
Final locale URL design to be confirmed in S1-P1/S1-P2. Logical pages (locale prefix omitted): home /; /services and /services/[slug]; /projects and /projects/[slug]; /our-process; /about; /journal and /journal/[slug]; /contact; /start-a-project; estimator entry point on homepage and optionally /project-estimate; privacy policy and terms. Category filters are useful UI and need SEO rules. Admin at /admin is staff-only. Dedicated service/project/article detail pages have descriptive metadata, editorial content, meaningful related links and CTA. The public site is not customer-account based.

## Homepage section order (approved visual reference)
1. Responsive header/navigation and primary Start a Project CTA.
2. Hero “SPACES MADE FOR YOU.” with SEO-relevant location/offer copy, primary Start a Project and secondary Explore our work, and three independent comparison sliders in an overlapping collage.
3. Short forest-green statement “From concept to completion.”
4. Services: “Design. Build. Live.”, six shape-masked photos and titles; every card links to its service.
5. Selected Projects: asymmetrical gallery, project captions, View all projects.
6. Turnkey process: “From first sketch to final handover.”, four interlocking chevron photo stages (Consultation, Design & Planning, Execution, Handover), readable copy below.
7. Project estimate: image-backed high-contrast form section.
8. Why BariArch: standalone editorial photo plus approved differentiators.
9. Design Journal: standalone editorial article previews.
10. Consultation CTA “Let's build your space.”
11. Expanded multi-tier footer: contact, categorized navigation, oversized brand/architectural artwork, legal/social bottom bar.
See [design specification](../design/homepage.md).

## Functional requirements
### Header/footer
Services dropdown/mega menu shows labeled categories; on smaller screens use keyboard/touch-friendly accordions. Services are linked, not hover-only. Provide clearly named language switcher and active states. Footer includes both office numbers, full business address, email, website, categorized service and company links, approved social links, privacy and terms. Provide click-to-call and email links.

### Projects and editorial content
Staff can manage featured ordering, categories, detail pages, images, alt text, captions and before/after pairs; only published content is public. Filterable portfolio. Individual detail pages show client-approved project facts, not made-up photos, location or outcomes. Journal has article index, detail, related articles, author/date when verified, SEO fields and publish workflow.

### Start a Project (primary conversion)
Recommended adaptive multi-step inquiry flow:
1. Select one or more services (or Not sure yet).
2. Property: type, general location and approximate size.
3. Relevant requirements, desired scope, design preferences, condition.
4. Budget range, timeline and preferred starting date.
5. Name, phone/email as appropriate, consent/notice and optional floor plan/reference images if approved.
Show progress, back/next, server validation, accessible errors and success confirmation. Adaptive questions by selected services must be confirmed; preserve entered data across steps in session without storing it insecurely. No customer signup or payment required. Allow submission only when required fields valid; prevent duplicate requests. Staff reviews and follows up.

### Project estimate (secondary conversion)
Simpler project type, size in sq ft and budget/finish preferences on homepage; determine exact fields, pricing bands, calculation logic and whether contact is collected before/after showing result in S1-P1/S2-P6. If approved, use CMS-managed rules, server-side calculation and clearly state ranges are indicative and subject to survey/scope/materials. Never publish arbitrary prices or claim guaranteed estimates. If pricing rules are unavailable, do not mislabel an inquiry as an automatic estimate; agree a clearly labeled quote-request fallback. Save submissions to Leads with source Project Estimate and optional estimate inputs/results. No payment.

### Consultation / contact
CTA may route to the inquiry wizard or a shorter consultation form; confirm final routing and booking model (no calendar scheduling unless requested). Contact displays public business details, CTAs and map link if verified. Staff gets leads in CMS and email.

### Unified lead management
A protected Payload Leads collection stores successful Start a Project, Estimate and Consultation submissions. View by source and status; statuses New, Contacted, Follow-up, Converted, Closed / Lost; authorized staff can assign and add internal notes. Notify info@bariarch.com after persistence; confirmation to customer according to approved contact/notification channel. Avoid duplicated intake and handle notification failures without losing leads. No public read/list/update/delete access. See [CMS](../architecture/cms.md).

## Nonfunctional scope and release boundaries
- Fast mobile and desktop, keyboard-accessible native interactions, bilingual layout and typography, semantic SEO-friendly content, no scroll hijacking or excessive motion.
- CMS-owned content and media; fixed/controlled design, not an arbitrary drag-and-drop site builder.
- Free-first commercially eligible infrastructure with portable migration path. No paid commitments without approval.
- Initial release excludes client portals, authentication for customers, payment/checkout, live project tracking, full CRM integrations and complex scheduling. Future items may be planned after launch.
- All owner-supplied photos and logo must be approved for publication; mockup names, images and article copy are examples only.
