# Interactive capabilities implementation

Updated 14 December 2026 with the owner's requested centered layout, free floating preview and text over the artwork. These corrections supersede the original mockup's left-aligned introduction, separate information footer and reserved movement lane.

## Scope and removed timeline

The homepage renders `InteractiveCapabilitiesSection` after Testimonials and before ExploreFurther. The separate, approved four-card Services section is retained.

Removed exclusive files are `components/sections/Process.tsx`, `components/ui/scroll-timeline.tsx`, `app/process-timeline.css` and `scripts/qa-timeline.mjs`. The exclusive `processMilestones` array and its type import are removed from `data/content.ts`. Existing FAQ content remains.

The pre-existing local timeline edits were preserved before replacement under `qa-output/interactive-capabilities/before/`, including the four original files and a Git patch. Pre-existing untracked `output/` and `public/images/process/` are not part of this change.

## Components and files

| File                                       | Role                                                                                             |
| ------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| `app/page.tsx`                             | Replace the one Process import and render                                                        |
| `data/interactive-capabilities.ts`         | Six canonical records, existing destinations, descriptive artwork metadata and image/video types |
| `InteractiveCapabilitiesSection.tsx`       | Server-rendered centered heading, introduction and Services action                               |
| `InteractiveCapabilitiesList.tsx`          | Desktop navigation, native touch disclosures, media warming and a body portal                    |
| `useCapabilityPreview.ts`                  | Pointer damping, short hover intent, keyboard position, input mode, visibility and cleanup       |
| `capability-preview-geometry.ts`           | Pure viewport bounds and target calculations                                                     |
| `CapabilityPreview.tsx`                    | Media lifecycle, stable outer preview, race-safe crossfade and overlay copy                      |
| `InteractiveCapabilities.module.css`       | Centered introduction, gradual row emphasis, artwork overlays and responsive styles              |
| `scripts/qa-interactive-capabilities.mjs`  | Geometry, actual motion, color transition, routing, mobile, fallback and accessibility checks    |
| `package.json`, `scripts/qa-search-ci.mjs` | Register the new interaction and centered-layout checks                                          |

Component paths above are under `components/sections/`. No package or animation dependency was installed.

## Artwork and real navigation

All supplied scenes are optimized WebP files under `public/images/capabilities/`.

| Capability       | Artwork                    | Main dimensions | Destination                   |
| ---------------- | -------------------------- | --------------- | ----------------------------- |
| Web Experiences  | `01-web-experiences.webp`  | 800 × 600       | `/web-development/`           |
| Growth Engine    | `02-growth-engine.webp`    | 800 × 600       | `/growth/`                    |
| Smart Systems    | `03-smart-systems.webp`    | 800 × 600       | `/services/#smart-systems`    |
| AI Conversations | `04-ai-conversations.webp` | 800 × 600       | `/services/#ai-conversations` |
| Dashboards       | `05-dashboards.webp`       | 444 × 333       | `/business-dashboards/`       |
| Landing Pages    | `06-landing-pages.webp`    | 528 × 396       | `/landing-page-development/`  |

The first four also provide 480px candidates. The floating preview caps at 440px. All informative inline images have descriptive concept-illustration alt text. Floating media is supplementary, inert and aria-hidden.

The caption identifies the artwork as an illustrative preview. No invented growth statistic, client outcome or fake image play button is shown.

## Floating layer and smooth emphasis

A single preview is portaled to `document.body` and uses fixed viewport coordinates. It can move over the page and above the list rather than remaining clipped to a reserved lane. Pointer events are disabled on the overlay, leaving the real service links usable. Its layer is below the navigation and dialogs.

The preview follows the pointer with a 32px horizontal offset. Bounds protect the viewport and navigation. Its requestAnimationFrame damping uses elapsed time with a 95ms response constant; it stops within 0.2px. Continuous motion uses refs instead of per-pixel React state.

A 48ms intent window filters brief crossings between rows. Returning to the original row or leaving cancels the pending switch. Text and both divider edges transition for 320ms without changing font size or weight. Pointer positioning and the inner reveal use separate transforms.

Media switches use a 200ms crossfade, at most two image layers, a revision guard against stale image loads, and a cancellable outgoing-layer timer. The same outer preview persists. The old separate footer is removed; caption, title and description sit over a controlled dark fade on the artwork. Touch copy and the distinct Explore action also sit inside the image card.

Scrolling updates the row underneath a stationary pointer. Leaving, blur, document hiding and an offscreen section dismiss the preview and stop active media. Resize and intersection observers update geometry. All listeners, observers, timers and animation frames clean up on unmount. Existing entrance motion is reused; reduced motion uses stable positioning and simple changes.

## Video, touch and keyboard

The initial six records use the supplied images. Future video records accept a source, poster, dimensions and alt description. Meaningful audio requires captions or a transcript in the TypeScript configuration.

Only an active, visible video mounts, muted and playsInline with preload="none". Silent short previews can loop. Inactivity, dismissal and offscreen visibility pause playback. Autoplay rejection preserves a poster; touch native controls permit manual playback. Reduced-motion desktop uses the poster, and inline video stays paused until played. Native controls have space below overlaid touch copy.

Touch, coarse input, narrow or short viewports use native `details`/`summary`, one open at a time, a controls relationship, synchronized expanded state and a separate Explore link. Hybrid input can switch modes. Keyboard navigation uses ordinary links with visible focus; Enter navigates and Escape dismisses without trapping focus.

Without JavaScript the native disclosures, descriptions and original service links remain available.

## Search, analytics and performance

No canonical, metadata, robots or service-route source is changed by the showcase. Person and Service schema remain connected. All six descriptions and real links are present in initial HTML. The original homepage hero, Work, four Services cards, Testimonials, contact flow and H monogram remain outside this revision.

Actual service navigation uses existing `service_pillar_click` attributes. Hover and pointer movement do not count as a service click or lead.

The server wrapper sends only six records to the client. Small posters warm when the section approaches the viewport, using matching srcset/sizes. No six-video preload or document-head artwork preload is introduced. Intrinsic dimensions and a stable card footprint avoid media-loading jumps. No field Core Web Vitals or universal 60fps result is claimed.

## Verification and screenshots

The browser test covers 320, 360, 375, 390, 430, 768, 820, 1024, 1280, 1440 and 1920px; enlarged text; keyboard; native touch; reduced motion; rapid switching; actual intermediate motion and text colors; original routes and browser back; missing media; and native no-JavaScript content.

Acceptance A–K is exercised by the same test: initial state, first hover, damped movement, rapid switching, leave, scroll, navigation, touch expansion, keyboard, reduced motion and missing-media fallback. The revised tests assert that copy overlays the image and the card can extend above its list.

The separate layout test verifies centered Growth mobile heroes, the contained background image, centered About headings, portrait-before-identity order, removal of the chess image, overflow and scoped WCAG A/AA checks at all target widths.

Local screenshots and logs are under `qa-output/centered-polish/`. The final production results are summarized in [the centered layout report](centered-polish.md).

Safari/WebKit, Firefox and physical iOS/Android devices have not been verified. Mobile tests use browser emulation. Future owner video files still need their own codec, duration, captions and poster checks. The two smaller source images retain their original detail.

The owner authorized committing and pushing the completed changes on 14 December 2026.
