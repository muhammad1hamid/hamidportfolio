# Three AI design tools — editorial and release record

Canonical article: [3 AI Design Tools You Need to Know](https://itshamid.com/insights/ai-web-design-toolkit/).

## Brief and publication scope

- Audience: readers arriving from Hamid’s Instagram DESIGN comment resource, and developers improving AI-assisted website design.
- Reader question: what do Taste Skill, UI UX Pro Max and 21st.dev each do, and how can a coding agent set them up and use them on a real page?
- Intent: practical tool education, distinct from the existing business-website brief and mobile launch checklist. No new service or location page.
- Owner: Muhammad Hamid. The owner explicitly requested the article, practical examples, complete copyable prompt and publication. No separate human copy review is recorded.
- Source reel: owner-supplied `P2 - 3 Design Tools - v7 FHD.mp4`, 95.17 seconds, 1080 × 1920. Sparse frames across the selected clip, visible captions and its local editing storyboard were reviewed. Audio transcription was not available; the article is an explanatory adaptation, not a verbatim transcript.
- The reel introduces Taste Skill, UI UX Pro Max, then 21st.dev; its closing lesson concerns the business brief, audience and references. Solaire is a fictional perfume demonstration. Added prompts extend that fictional example and do not claim a commissioned project or measured result.
- The installation prompt is owner-supplied resource text, published in full with Markdown links preserved. It is content for readers to copy, not an instruction to install tools on the publishing machine.
- The referenced PDF supplies a social content workflow rather than a detailed article specification. The existing `CONTENT-PUBLISHING.md` and `authority-editorial.md` supply the article requirements. The PDF and private account information are not publication material.

## Evidence checked on 18 December 2026

- [Taste Skill official repository](https://github.com/Leonxlnx/taste-skill): `design-taste-frontend` and the documented `npx skills add` route.
- [UI UX Pro Max official repository](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill): current package `ui-ux-pro-max-cli`, `uipro` command, agent targets and Python prerequisite. Older `uipro-cli` is explicitly identified as stale in the current README.
- [21st.dev MCP setup](https://21st.dev/mcp): current `@21st-dev/cli`, browser login and client-specific MCP integration. The article uses official links rather than embedding credentials or assuming an account plan.
- Code examples describe documented installation paths. Cross-platform installation was not executed or independently certified for this article.
- [21st Code Block reference](https://21st.dev/@kvnkld/components/code-block): header and copy interaction reviewed through the connected MCP. The implementation uses the portfolio’s own tokens, no new UI dependency, a semantic preformatted block, internal scrolling, clipboard success/error handling and a manual selection fallback. The first 21st code review returned no errors or warnings; token suggestions were applied.

## Article and implementation

- Answer-first introduction, nine semantic sections, a three-tool comparison, per-tool setup and usage prompts, a fill-in brief, a five-step workflow, complete installation prompt, verification questions and next action.
- Links to Hamid’s Instagram and author page, official repositories, relevant existing guides and web development services. External resource links open in a new tab with `noopener noreferrer`.
- `ArticleCodeBlock` provides a bounded scroll region with a persistent header outside the scrolling text. Copy writes the full source string and only reports success after the clipboard operation succeeds. If permission is denied, it selects the full text and explains manual copying.
- Article body and all prompt text are present in the static HTML. JavaScript enables copying; the text remains readable and selectable without it.
- New article uses the existing canonical metadata, author/entity graph, BlogPosting schema, insight index, related reading, contextual WhatsApp draft, sitemap and social preview pipeline.

## Artwork

Original AI-assisted conceptual illustration made for this guide: three tactile workstations representing typography and layout, a palette/type system and modular browser components. Charcoal studio, warm ivory objects and orange accents; no third-party logos or claimed product interface.

The generated artwork was inspected and exported as `public/images/insights/ai-web-design-toolkit.webp`, 1200 × 675. The build generates 480/768-pixel variants and a separate 1200 × 630 social preview. The caption identifies it as an illustration; alt text describes its actual contents.

## Validation and follow-up

- Production build passed with 76 canonical pages. The article is generated through the existing insight route; the image sitemap includes its actual informative artwork.
- Focused browser checks passed at 320, 390, 768 and 1440 pixels. All nine copy controls wrote their complete source text through the real Chromium clipboard. Windows CRLF normalization is accounted for when comparing clipboard contents.
- Wheel and keyboard scrolling stay inside the full prompt; reaching the scroll edge does not move the page. A denied clipboard operation selects the complete text and announces manual copying. Main-content axe checks and browser error checks passed. Full article/prompt reading also passed with JavaScript disabled.
- All six social preview checks passed across 76 pages and 77 image URLs. All five official source URLs responded with HTTP 200 during this review.
- All-page HTML/metadata checks passed for 76 canonical routes and 235 assets. The search audit initially found a missing intent assignment for the new article; its entry and qualitative keyword map were added, then the audit passed. Its existing Work-gallery rendered-opening warning reflects interactive content and did not fail the audit.
- The image audit passed with 285 image uses, including 209 informative and 76 intentionally empty alternatives, and checked 470 image resources. Image sitemap: 50 pages and 133 distinct informative images; no image failures or warnings.
- Search UX checks passed in 18 groups. Answer-readiness checks passed across 76 pages, 414 linked fragments and 32 responsive observations, with no runtime errors.
- Public deployment verification follows the authorized push. A passing local check does not establish indexing, search rankings or AI citations.

Refresh this guide when any official installation package, skill name or supported agent integration changes. Review reader feedback and available page engagement after 30 days; private account measurement remains outside this publication task.
