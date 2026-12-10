# Image, search and AI discovery verification

10 December 2026 · itshamid.com

## Release sequence

The owner explicitly requested a repository push first, followed by verification and a second push for missing items. The previous 42-file search-engineering release was pushed to `main` as [319a63b](https://github.com/muhammad1hamid/hamidportfolio/commit/319a63be1adf67b908d46260ae939bc9fc6bf27d). Vercel reported success and the [Search quality workflow](https://github.com/muhammad1hamid/hamidportfolio/actions/runs/48595440997) passed for that exact commit. The image follow-up is recorded in [its separate file manifest](image-seo-changed-files.json); unrelated Process/timeline work is excluded.

## Image alternatives

The audit crawls all **69 canonical pages without JavaScript**, then opens all **20 project screenshot dialogs** in both device modes. It also checks the normal-motion corridor's current-project control and detailed story at phone and desktop widths. The resulting inventory contains **254 initial image uses** and **56 interactive image uses**. There are **129 distinct initial image sources**.

| Check                                                  | First pushed site                                   | Follow-up                                                                                                       |
| ------------------------------------------------------ | --------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| Initial informative / intentionally empty alternatives | 188 / 66                                            | **190 / 64**                                                                                                    |
| Missing screenshot subjects                            | Twelve projects had brand-only opening descriptions | Actual interface subjects required in the project data and shared by cards, archive, stories and device dialogs |
| Services hero sculpture                                | Unexplained empty alternative                       | Accurate description of the dark cube and illuminated orange asterisk                                           |
| Portrait alternatives                                  | Some abbreviated or redundant descriptions          | Muhammad Hamid's name and relevant developer role where informative                                             |
| Portrait responsive source descriptor                  | 1000w declared for a 1100px file                    | **1100w**                                                                                                       |
| ElevateX contact responsive source descriptor          | 1440w declared for a 1280px file                    | **1280w**, derived from its declared intrinsic width                                                            |
| Corridor story image dimensions                        | Several omitted                                     | Explicit intrinsic width and height; original layout and motion retained                                        |
| Image sitemap                                          | Absent                                              | **42 canonical pages / 125 distinct informative images**                                                        |

Descriptions identify what is actually visible: the project name, type of website and relevant interface details. No location/service keyword list is appended to unrelated artwork. Desktop, mobile and extended captures are described accurately; a scrolling preview is not called a complete website capture.

The **64 initial empty alternatives are intentional**: decorative illustrations, artwork hidden from assistive technology, named image groups and redundant images in already named controls. The returning corridor cover is also explicitly hidden during its transition. Adding promotional text to these alternatives would repeat information for screen-reader users. CSS background art and the decorative 3D canvas use their existing hidden semantics; the project archive, named controls and stories provide the accessible content. This follows the [W3C alt decision tree](https://www.w3.org/WAI/tutorials/images/decision-tree/) and [Google's image guidance](https://developers.google.com/search/docs/appearance/google-images).

The actual desktop/mobile project captures, detailed evidence captures and editorial/service artwork were visually reviewed against their descriptions. The images themselves and their stable filenames were retained. [The per-use inventory](image-alt-inventory.csv) records the alternative, purpose, nearby heading/caption, dimensions, loading, priority and responsive sources.

## Image delivery and discovery

The media check requests **436 distinct resources**, including original images, responsive variants, structured-data images, social previews, CSS artwork and all twenty 960px corridor textures. Each request must return 200, have an image content type, allow image indexing, expose valid dimensions and pass full pixel decoding. Every width-based source descriptor must match the file's actual pixel width. All 69 pages must have consistent Open Graph/Twitter images and descriptive preview alternatives; social images must be 1200 × 630.

The generated [image sitemap](https://itshamid.com/image-sitemap.xml) lists original informative body images under their actual canonical pages and is advertised by [robots.txt](https://itshamid.com/robots.txt). Decorative images are excluded. XML escaping, deduplication, real on-disk assets and noindex exclusions are checked. Private exports remove the XML and stale compressed copies. Separate image sitemaps are supported by [Google's image-sitemap documentation](https://developers.google.com/search/docs/crawling-indexing/sitemaps/image-sitemaps); discovery is not an indexing promise. No deprecated image-title/caption tags were added.

## Other technical SEO checks

The production search suite checks all 69 public routes, self canonicals, unique titles and descriptions, initial HTML, connected entity/schema references, linked assets, sitemap/robots consistency and page discoverability. It also verifies **350 internal fragment targets**, the shared answer content at **32 responsive combinations**, and **18 focused accessibility/keyboard groups**. The noindex automation studio stays outside public sitemaps. Preview/custom deployment targets retain the private search policy.

Growth Engine's 12 groups and About's 8 groups check the approved cards, responsive imagery, service scope toggles, metadata, FAQ behavior and 61 shared CTA routes. Contact regression checks use controlled provider/CAPTCHA fixtures; they do not send a real enquiry. The corridor regression checks the approved preview, detailed story and return experience after adding image dimensions and descriptions.

## AI visibility checks and limits

The site retains server-generated public content, factual Person/practice/agency relationships, contextual internal links, direct answers and clearly labelled demo evidence. Existing search-crawler access and separate training-crawler choices are preserved. There is no invented AI-specific schema, keyword stuffing or claim that a file can force a citation. Google's [AI search guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), [OpenAI's crawler documentation](https://developers.openai.com/api/docs/bots) and [Perplexity's crawler documentation](https://docs.perplexity.ai/docs/resources/perplexity-crawlers) inform the verification.

These checks demonstrate technical readiness. Search Console/Bing account reports, selected canonicals, indexed-image counts, real crawler/IP logs, actual AI citations and ranking changes require external observation; they were not available to certify here. Public HTTP checks do not prove how a real search crawler was treated by a firewall.

The earlier review also documented a **www hostname certificate mismatch** and weaker **normal-motion mobile Home/Work Lighthouse results**. The apex site works. Image alternatives do not repair TLS or remove the cost of the approved intro/3D scene; those findings remain in [the post-deployment checklist](post-deployment-checklist.md) and [performance report](performance-report.md).

## Reproduction and evidence

| Local check                                      | Result                                                                                                                               |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ |
| Production build and standalone TypeScript check | Passed                                                                                                                               |
| `test:search-ci`                                 | Passed: search-policy tests, sitemap tests, 69-page audits, 18 UX groups, answer readiness, Growth 12/12 and About 8/8               |
| Final `test:image-seo` with full pixel decoding  | Passed: 69 pages, 254 initial + 56 interactive uses, 436 decoded files, zero failures/warnings                                       |
| Controlled contact browser regression            | 15/15 groups; 13 viewport widths; no runtime errors                                                                                  |
| Corridor browser regression                      | 10 viewport widths, 20 full open/chapter/close cycles, touch, Back/Forward, fallbacks and six accessibility scans; no runtime errors |
| Targeted formatting and Git patch checks         | Passed                                                                                                                               |

The broader SEO audit retains its expected `/work/` initial/rendered-content warning because the gallery hydrates into an interactive experience. The normal-motion, reduced-motion, no-JavaScript and story checks above independently verified that route; the warning is not an image failure.

Run a production build, then `npm run test:search-ci`. The suite now includes the image-sitemap tests and `npm run test:image-seo`; CI retains `qa-output/image-seo/` as an artifact. For a standalone local audit, set `QA_BASE_URL` to the production preview before running `test:image-seo`. Set `IMAGE_SEO_WRITE_DOCS=true` to refresh the checked-in inventory. Live audits are read-only.

Local evidence is in the clean release's `qa-output/image-seo/release/`, `qa-output/image-seo/contact/`, `qa-output/image-seo/curve/` and existing search-suite reports. The baseline report is `portfolio/qa-output/image-seo/baseline-live/`. A passing result has zero image failures/warnings, all resources decoded, and complete canonical-image sitemap coverage. Full test outcomes and the follow-up deployment are recorded with the release commit and its CI checks.
