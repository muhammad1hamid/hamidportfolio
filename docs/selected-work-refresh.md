# Homepage Selected Work refresh

Completed 6 December 2026. The homepage now shows six uniformly sized projects in two equal desktop columns and a single mobile column. The asymmetric full-width first and last cards were removed. Existing Manrope typography, orange accents, dark surfaces, project classifications and working preview dialogs are reused.

The selection is Bridal House, RealNet Property, Ink Grail Tattoos, Qadeer Jewellers, Dylan Seedin Photography and Classic Detailers. RealNet replaces Editing Julian in the featured selection; Editing Julian remains in the 19-project archive and its story URL remains available. Qadeer and Classic Detailers extend the featured set to six.

## Interaction

Each homepage card uses a real 1440 × 2880 capture of its supplied live website, captured on 6 December 2026. On a fine pointer with normal motion preferences, hovering the image moves it from the opening through the following page sections over six seconds. Moving away restores the opening over 850ms. Keyboard focus provides the same preview. Hover is a bounded CSS transform; there are no live website iframes, repeated loops or JavaScript animation handlers.

Reduced motion retains the static opening. Coarse-pointer phones use the screenshot button: tapping opens the existing dialog with the actual mobile screenshot, and Desktop/Mobile controls remain available. Dialogs, archive thumbnails and project stories continue to use their original static captures. All project information and actions are centered below the image below 768px.

The 640px and 960px variants are generated during `prebuild`; declared capture dimensions are checked against the actual file. Six 640px images total 311,846 bytes. Images are lazy-loaded, with explicit dimensions and a fixed viewport to reserve their layout space. Larger screens and pixel densities select the appropriate source through `srcset`.

## Files

| File                                    | Change                                                                                                          |
| --------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `data/projects.ts`                      | Six featured ranks, separate scrolling-capture references, two concise homepage descriptions                    |
| `components/projects/Work.tsx`          | Shared six-card layout content, scoped hover-preview option, one introduction link                              |
| `components/projects/ProjectVisual.tsx` | Optional long capture, accurate source dimensions, responsive source set and bounded travel                     |
| `app/projects.css`                      | Uniform selected grid, compact card typography, equal spacing, centered mobile copy, hover/focus motion         |
| `scripts/seo-assets.mjs`                | Validate and generate scrolling-image variants without replacing archive/story captures                         |
| `public/images/projects/scroll/`        | Six actual page captures and twelve generated variants                                                          |
| `public/images/projects/README.md`      | Capture provenance and refresh instructions                                                                     |
| `scripts/selected-work-captures.mjs`    | Repeatable browser capture of the six public source websites                                                    |
| `scripts/qa-selected-work.mjs`          | Layout, real hover movement, bottom alignment, reset, reduced motion, touch, dialogs and static fallback checks |
| `scripts/qa.mjs`                        | Featured count comes from the actual inventory                                                                  |
| `scripts/qa-realnet.mjs`                | RealNet homepage link assertion follows its new featured card                                                   |

## Verified results

- `npm run build`: production compile, TypeScript and all 62 exported routes passed. Postbuild prepared 56 canonical pages.
- `qa-selected-work.mjs`: 320, 360, 375, 390, 414, 430, 768, 1024, 1440 and 1920px passed. Every card has the same width within its layout; mobile text/actions are centered; no horizontal overflow.
- All six actual hover previews move. A completed hover ends flush with the image viewport without a blank gap. Mouse leave restores the start. Keyboard preview, runtime reduced motion and touch opening passed.
- All six cards open the correct dialog at 1440px and 390px, with the correct source URL, desktop/mobile screenshot and focus restoration: 12 successful dialog journeys.
- Three scoped WCAG A/AA scans passed. JavaScript-disabled mobile retains six cards and real source links; the archive retains all 19 projects including Editing Julian.
- `qa.mjs`: 43 checks passed, zero failures and zero runtime errors. This includes homepage/ archive accessibility, responsive layout, project dialogs/stories, consent-aware project events, contact links/planner, navigation, FAQ and intro behavior.

The initial test fixture used an exact natural-image ratio, which needed a one-pixel tolerance for browser source-density rounding. Its session-storage setup was scoped to the first-party origin after third-party sandboxed frames rejected access. Final runs recorded no runtime errors. The first capture attempt was also rejected by the new build guard because the browser cropped the image to its viewport; all final source captures were recaptured with full-page clipping and verified at 1440 × 2880.

Screenshots and structured results are stored under `../selected-work-release/qa-output/selected-work/final/`. Section-only screenshots hide the fixed navigation and WhatsApp control during capture so they do not repeat halfway down the long section; the live page retains those controls. Actual browser tests use Windows Chrome and touch emulation, not physical Safari/iPhone testing.

## Visual review

The existing HAMID direction was retained. 21st references were consulted for portfolio image hierarchy; no component, animation engine or dependency was added. The idea is to let six actual websites share a consistent viewing window, with their page depth revealed on inspection.

ROUND 2 — the opening communicates six selected websites; two equal columns make comparison easier; title size, description length and row spacing are consistent. The mobile composition has a single image followed by centered project information. The main refinement after the first render was shortening the two longest homepage descriptions so they no longer create an uneven first row. Real source images and truthful project labels remain visible.

Internal review: design 7.5, usability 8, creativity 7, content 8 (7.6 overall; a subjective review, not an external award). Existing brand conventions, browser chrome and image-view controls were retained deliberately. The long page captures show an excerpt, not an interactive embedded website; the actual website is reached through Live preview.
