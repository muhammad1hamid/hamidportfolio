# Centered layout and hover polish

Requested 14 December 2026.

## Result

- The capability introduction and its Services action are centered. The cursor-follow card floats in a viewport layer, with copy over its image and gradual text/divider illumination.
- Growth's mobile hero keeps its original artwork inside the hero as a faded background, behind centered text and actions. It no longer adds a detached image after the buttons.
- About uses a centered introduction, portrait, then the three identity details. The decorative chess role image and its exclusive styles are removed. Section introductions, service headings and project headings are centered; “Build. Improve.” sits above “Support.”
- The persistent layout preference is documented in [layout preferences](layout-preferences.md).

The original routes, facts, analytics attributes, portrait, search metadata and shared conversion component remain in use. No visual assets or dependencies were generated or installed for these revisions.

## Verification

The clean production build and TypeScript check pass. The initial local layout check passed 22 route/width combinations and six WCAG A/AA scans with zero runtime errors. The full interaction check also passed all 11 widths locally.

Final production checks passed:

| Check                               | Result                                                                               |
| ----------------------------------- | ------------------------------------------------------------------------------------ |
| Production build                    | Pass, 75 canonical pages                                                             |
| TypeScript                          | Pass                                                                                 |
| Required search CI                  | Pass, including original SEO, Growth, About, image and fragment checks               |
| Chrome capability interaction suite | 10 groups, all 11 widths, zero runtime errors                                        |
| Edge capability interaction suite   | 10 groups, all 11 widths, zero runtime errors                                        |
| Centered layout suite               | 22 route/width combinations, six scoped WCAG A/AA scans, zero runtime errors         |
| Existing browser regression suite   | 43/43 checks                                                                         |
| Discovery                           | Seven groups and 20 demo cases                                                       |
| Prettier and Git whitespace checks  | Pass                                                                                 |
| Read-only UI review                 | Zero errors or warnings; informational palette suggestions retain the existing brand |

The hover test measured intermediate text colors before the final active shade and confirmed the font dimensions remain stable. Routing is tested through real unforced clicks after scrolling the list into view following browser back.

The image audit recorded 282 rendered image uses and 132 informative sitemap images, with zero image failures or warnings. The removed About chess image is absent from the rendered page.

The owner authorized committing and pushing these changes to `origin/main`. The final response records the delivered commit.

## Local review artifacts

Production screenshots and results are under `qa-output/centered-polish/`. The test suite captures centered Growth heroes and complete About pages, loading their lazy artwork before capture.

Chrome and Edge both passed the final interaction checks. Safari/WebKit, Firefox and physical devices are not verified.

The existing nested-lockfile build warning is outside this scoped change. Search audits also retain the previously documented Work archive opening-text warning from its animated interface; that source is unchanged.
