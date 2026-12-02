# The Human Behind the Work

Implemented 2 December 2026 from the owner's locked section brief. This is a live HTML/CSS composition, not a flattened mockup. The supplied dark editorial direction was retained rather than replaced with a different design system.

## Composition and scope

The homepage's `#about` now uses `HumanBehindWork`. Its two-column desktop composition contains the exact supplied label, two-line heading, body copy, ivory “Behind the work” link and location line. The heading uses the existing Manrope and Instrument Serif families. The CTA opens `/about/`; the existing agency pathway and its analytics attributes remain present.

The right-hand composition combines a faint HAMID watermark, a solid angled orange panel, the existing monochrome portrait, an actual project capture, an illustrative SEO graphic, and original SVG/CSS process notes. Cards sit behind or below the protected facial area. The plan annotation remains compact; the two paper notes are omitted on mobile. At 1000px and below, the layout becomes copy → portrait composition → location.

The existing About detail page still uses `components/sections/About.tsx`. Its profile content, representative photograph, social links, portfolio links and contact actions are preserved. No new route or duplicate About page was introduced.

## Portrait and proof integrity

The portrait source is the pre-existing `public/images/hamid-hero-warm.webp`, 1100 × 1100 with alpha. Its existing responsive variants are reused. CSS applies grayscale and a restrained contrast adjustment. The file, facial features, pose, hair, beard, body proportions and crop source were not regenerated or retouched.

Source SHA-256: `cbfb844bb872e7811e0eecc2baa641706dbd0af01fd73f400fd5aef355f5411a`.

The separately generated editorial portrait in the local `output/` folder is not used by this implementation and is not included in this release. There were no new image-generation calls or stock-image downloads for this section.

The project mini-card reuses the real Bridal House capture from `data/projects.ts`, links to `/work/bridal-house/` and visibly retains “Self-directed demo.” It does not imply a commissioned client relationship or verified commercial result.

The requested `+68% Organic traffic` illustration is visibly labelled “Illustrative SEO concept” and “Sample data.” Its accessible description explicitly identifies the number as an example rather than a measured client result. No traffic evidence was supplied for a factual performance claim; none is added to schema or the surrounding copy.

The wireframe and checklist are original decorative SVG/CSS graphics with a paper treatment. They are hidden from assistive technology where redundant. They are not screenshots of a real client dashboard or completed project checklist.

## Motion, accessibility and delivery

The section reuses the existing scroll-reveal observer. Optional `data-reveal-delay` values are bounded to 0–240ms; elements without that attribute retain the previous timing. The portrait intro itself was not changed. Button and project hovers use small transforms, and reduced-motion preferences retain readable, visible content without perceptible transitions.

The primary CTA, agency link and project link are real keyboard-accessible anchors. The primary photo has a factual alt description. The section has one H2 linked to its landmark, and both heading lines remain readable without JavaScript. Image dimensions and the responsive collage stage reserve space before image decoding. There are no new runtime dependencies, canvas renderers, scroll engines or external embeds.

## Files

| File | Change |
| --- | --- |
| `components/sections/HumanBehindWork.tsx` | Server-rendered content, photo, truthful project preview, illustrative graph and process notes |
| `components/sections/HumanBehindWork.module.css` | Scoped editorial styling, layered collage, responsive simplification, focus/hover/reduced-motion states |
| `app/page.tsx` | Replaces the homepage's previous About component with the new section |
| `components/motion/scroll-experience.ts` | Adds an optional bounded reveal delay to the existing observer |
| `scripts/qa-human-behind-work.mjs` | Real browser checks for content, source image, layout, facial clearance, keyboard navigation, accessibility and motion |
| `scripts/qa-social-preview.mjs` | Recognizes the actual homepage cutout and the unchanged About-page representative image |
| `package.json` | Adds `npm run test:about` |
| This file | Source provenance, implementation scope, validation and limitations |

The pre-existing process-timeline changes, process artwork and local generated portrait deliverables were excluded from this release.

## Validation

- Production build passed, including TypeScript and generation of 49 canonical pages.
- `npm run test:about`: 18/18 checks passed against both the final development rendering and the final production export.
- Checked 320, 360, 375, 390, 414, 430, 768, 1024, 1280, 1440 and 1920 CSS pixels. The targeted checks verify the two-line heading, absence of page overflow, readable content, adequate link targets and separation of foreground notes from the original photograph's central facial features.
- Automated WCAG A/AA checks passed on the section at 390 and 1440px. This is not a complete manual screen-reader audit.
- Keyboard activation reached the original About page, Agency Partnerships page and Bridal House demo detail. Internal navigation did not replay the cinematic intro.
- Both JavaScript-disabled reading and reduced-motion behavior passed. Normal desktop scrolling revealed every layer, and the CTA hover remained restrained.
- Social preview suite: 6/6 passed across 49 pages and 50 images. Existing versioned social assets and metadata are preserved.
- Agency regression suite: 9/9 passed, including the retained homepage agency pathway.
- SEO suite: 49 pages and 103 assets checked with zero failures. Canonicals, indexability, structured data and internal navigation remain intact.
- Formatting checks passed for all edited implementation and test files.

Screenshots and raw logs are stored under ignored `qa-output/human-behind-work/`. The final review covered phone, tablet, laptop and wide desktop compositions. Small-phone and tablet graphics were repositioned after the facial-clearance checks, not accepted with a known overlap.

The current development server requires the existing Webpack mode because the repository's font URLs use Webpack resolution; the first Turbopack preview could not resolve that existing font URL. The production build already uses Webpack and passed. No unrelated font or framework migration was made.

## Release verification

Implementation commit `7c1154571cb28e907b90ad9d8e781ed40dd723d2` was pushed to `main`, and the connected Vercel deployment reported success. The public homepage returned HTTP 200 with the new section and its illustrative-data labels in its initial HTML. The public sitemap still lists 49 canonical pages.

The full section suite then passed **18/18 against https://itshamid.com/**, including all eleven screen widths, real destination navigation, keyboard operation, automated accessibility checks, JavaScript-disabled reading, reduced motion and normal desktop reveals. No browser runtime errors were recorded. The actual public portrait file returned HTTP 200 and the same SHA-256 listed above, confirming that the original image bytes are unchanged on the deployed site.

Public-site screenshots and raw results are retained in `qa-output/human-behind-work/live/`, with the separate initial-HTML/image/sitemap record in `qa-output/human-behind-work/live-assets.json`.

## Note placement follow-up — 2 December 2026

The owner reported that the wireframe note was hidden behind the analytics card at a 1083px laptop width, and requested a better position for the Plan annotation. The wireframe now sits higher on the left and in the foreground so its entire sketch can be read. The Plan list is inset within the composition and has clear vertical space above the project preview. The original photograph, text, colors and card content are preserved.

The section tests now include 1001px and the reported 1083px width. They explicitly verify space between the wireframe and analytics card, an inset Plan annotation and a clear gap above the project card, in addition to the existing facial-clearance and accessibility checks. The production build passed, and the expanded checks passed 20/20 against both development and production rendering. Mobile/tablet geometry at 390 and 768px was compared directly with the prior layout and remained unchanged. Follow-up evidence is stored in `qa-output/human-note-fix/`.
