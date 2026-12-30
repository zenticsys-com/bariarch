# Locked homepage — design specification

**Status:** Owner-approved visual direction; latest full-page image locked on 29 December 2026. It supersedes earlier homepage images. Preserve the visual identity and section order; adapt spacing/typography to actual viewport requirements.

![Approved BariArch homepage reference](references/homepage-approved.png)

[Open full-resolution reference](references/homepage-approved.png)

This generated image is a concept, not a screenshot of a running site. It contains illustrative photographs, project names and article headlines, placeholder copy and possible text artifacts. Do not publish the bitmap as the website, claim its project examples as actual work, or transcribe placeholder data as fact. Recreate the layout using semantic web content, authored photography and accessible interactions. Use final approved logo assets rather than redrawing the mockup's wordmark. The reference may be more compressed than production; allow substantial breathing room and comfortable body text.

## Visual direction and tokens
- Architecture editorial, contemporary, restrained, artistic and approachable. Use asymmetrical layout, layered images, angular but varied geometry, thin architectural drawings and hairline separators. Avoid generic card grids and excessive decorative UI.
- Warm ivory canvas, deep forest green, muted gold/bronze; suggested visual approximations from concept: #F7F4EC, #12382C, #AB8A54 (not final brand values).
- Bold modern readable sans-serif display type (“SPACES MADE FOR YOU.”); legible body text. Select approved accessible Latin and Bangla fonts and spacing. Gold accents must not compromise contrast.
- Consistent grid/margins, generous whitespace and different rhythms between sections. Images/photo masks may use CSS clip-path where appropriate, but captions remain unmasked/readable and focus rings visible.
- Architectural line art behind selected sections, tasteful and low contrast. Decorative art must not obstruct text or controls and should be ignored by assistive tech.
- Realistic photography of interiors, exteriors, craftsmanship and execution with consistent art direction and optimized responsive variants. Use paired aligned images for comparison sliders.

## Section-by-section implementation
| Section | Visual specification and interaction |
| --- | --- |
| Header | Ivory background, logo/tagline, navigation, Services mega menu, compact EN/বাংলা, CTA. Mobile accordion/hamburger; no overflow. |
| Hero | Huge dark-green headline on left, plain-language location/offer text and two CTAs; three separate layered images on right (lounge, staircase, joinery). Each has an independent before/after split, vertical divider and draggable handle. Each image pair represents the same geometry/view, with sketch or original state on one side, finished state on the other. |
| Statement band | Forest-green slim band, ivory slogan and gold line. Only meaningful link/action if destination is established. |
| Services | Six photographic right-leaning/chamfered cards in two rows of three on desktop, clearly separate captions below, subtle line art. Prioritize turnkey. |
| Selected projects | Opposite-direction sloping shapes or distinctive non-repetitive asymmetry: dominant wide item with two offset smaller items. Do not repeat the services grid. |
| Turnkey process | Four interlocking broad chevrons across desktop, visible in sequence. Consultation, Design & Planning, Execution, Handover. Photo masks carry the imagery; labels and short copy BELOW shapes. Mobile shows steps in a logical vertical stack/sequence. |
| Estimate | Full-width interior photo, deep-green translucent gradient/scrim. High-contrast labels, inputs and CTA integrated on image, not opaque white box. Accessible focus, errors and readability at all widths. |
| Why BariArch | A separate spacious editorial split with one large architectural image and smaller overlapping detail, concise approved differentiators and subtle line art. |
| Design Journal | Standalone magazine-like layout with generous photo/article area and clean text below images. No compressed strip. |
| Consultation | Distinct CTA with tasteful imagery/artwork and concise invitation. |
| Footer | Multi-tier spacious contact row (call/email/visit), grouped service/company link area, oversized brand wordmark and subtle elevation illustration, then legal/copyright/social bottom bar. Deep green, ivory and restrained gold. Not a condensed single horizontal block. |

## Interaction, responsive and asset requirements
- Slider controls use accessible range semantics and usable handles; pointer, touch and keyboard (including arrow keys), visible focus, separate label/value announcements, no page-scroll trap, no animation dependency. Default comparison position proposed at 50%; confirm in phase. Independent state. Provide accessible descriptions/fallback when image fails.
- Layered hero and distinctive masks scale by breakpoint; prioritize text/CTA and legible captions before decorative overlap. On narrow viewports reduce overlap and use stacked/grid presentation without clipping. A mobile mockup may be proposed separately in S1-P4/S2-P2.
- Services and projects are real links; forms have labels, errors and feedback, not visual inputs only. Restore focus after menu close. Honor reduced motion.
- Use CSS and layout primitives for geometric masks; meaningful imagery is a real responsive image, not background-only. Background photography is decorative where accompanying content is sufficient.
- Approved assets needed: original logo variants/SVG with tagline, exact font/palette, complete before/after pairs, service photo collection, confirmed project visuals/captions, process stage photos, estimator photo, Why/Journal imagery, line-art assets, verified footer details. Maintain captions/alt text and permission metadata. Avoid generic stock misrepresented as completed work.

## Visual acceptance
Compare against the approved reference at desktop and adapt at phone/tablet/desktop widths. Test independent sliders, keyboard menus, image masks, long Bangla titles, readable estimate form, undistorted logo, and noncongested multi-row footer. Inspect screenshots at full width, including all sections, without unexpected overflow, overlaps or clipping. Design changes affecting the approved composition require owner review.
