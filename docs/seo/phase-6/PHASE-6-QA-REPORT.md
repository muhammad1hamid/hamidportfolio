# Phase 6 validation

Dates: 7–8 December 2026. Baseline `0a66e6c`; final source is built in `D:/Hamid/hamid portfolio/phase-6-release`. The clean export excludes the pre-existing process/timeline edits and untracked process artwork. Ports 3013/3015 serve baseline/final exports; the CI runner starts its own local server at 3014.

## Executed checks

| Check                                         | Actual result                                                                                                                                                                                                                                                                                                   |
| --------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Full installed production lifecycle           | Pass: seo-assets, social-assets, origin-assets, Next build with webpack, postbuild-seo. 75 generated routes, 69 canonical pages, 369 precompressed assets. No temporary contact fixture route in the release.                                                                                                   |
| TypeScript                                    | Standalone `tsc --noEmit` passed. The final production build also completed TypeScript checking successfully.                                                                                                                                                                                                   |
| Formatting / lint                             | Targeted Prettier source/data checks passed; `git diff --check` passed. No repository lint task or ESLint configuration exists; this is not an ESLint pass.                                                                                                                                                     |
| `qa-search-ci.mjs`                            | Final local CI runner passed both suites and cleaned up its temporary server. The new GitHub workflow uses this same runner after a production build.                                                                                                                                                           |
| Existing `qa-seo.mjs`                         | 69 pages and 191 assets, zero failures. Covers HTTP/canonical/indexability, single H1, unique metadata, relevant schema, image alternatives/dimensions and existing responsive/accessibility checks.                                                                                                            |
| New `qa-answer-readiness.mjs`                 | 69 page graphs, 351 linked same-site fragments, 22 local buyer-answer targets, unique IDs, canonical breadcrumb identities and resolved page subjects. Zero failures or runtime errors.                                                                                                                         |
| Changed-route responsive/accessibility checks | Web, AI, Answers and About at 320/360/375/390/414/430/768/1440px: 32 combinations with no page overflow. Four scoped Axe scans passed. Both comparison regions scroll by keyboard; section links clear the header; direct FAQ links open after hydration.                                                       |
| `qa-local-search.mjs`                         | Final rerun passed all 11 services, 66 responsive combinations and 11 scoped Axe scans. Factual area/provider schema, native consented Web Vitals events, email/phone intent and canonical-origin GTM fixtures passed.                                                                                          |
| Existing `qa.mjs`                             | 43/43 groups passed: homepage at 11 widths, menu/focus, FAQ, tab keyboard controls, project previews/archive and stories, safe consented events, intro/reduced-motion/fallbacks and planner behaviour. Zero runtime errors.                                                                                     |
| Existing `qa-conversation.mjs`                | 15/15 controlled groups; 13 layout widths, 200% reflow, short viewport and keyboard checks. Required fields, CAPTCHA errors, accepted/rejected/lost provider responses, duplicate prevention, retained drafts, agency/planner boundaries and no-JS direct contact passed. These fixtures are not inbox receipt. |
| Baseline/final design comparison              | Home and Contact viewport captures at 390×960 and 1440×960: **0 changed pixels** for all four pairs under identical reduced-motion/seen-intro conditions. This establishes those sampled views, not every animation frame.                                                                                      |
| Published social assets / policy              | All 69 registered social images have matching source SHA-256 hashes before/after. Exported robots.txt is byte-identical.                                                                                                                                                                                        |

The final small table refinement was covered by a fresh production lifecycle, both CI suites, all-service checks and screenshot comparisons. The general/contact suites had already passed; their underlying features were not edited by that refinement.

## Investigation and corrections

The initial shell build attempts encountered automatic-approval timeouts and sandbox network/generated-folder permission errors. Direct sandbox child attempts were unsuccessful. A temporary dependency junction also caused third-party source to enter the isolated TypeScript glob when renamed; only that temporary junction was removed. No real dependency directory, framework chunk, compiler check or user source was deleted or bypassed. A complete local dependency copy and authorized CI-mode build with telemetry disabled completed the unchanged framework pipeline. No framework or application dependency upgrade was needed for this task.

The first full local-search test reached all eleven services but failed while disposing an in-flight canonical transport fixture. Waiting for active route handlers before closing its context fixed that test cleanup race; the complete rerun passed without weakening application assertions. The first mobile table capture also prompted a scoped minimum column width and visible scroll instruction; keyboard and overflow tests then passed again.

## Content extraction and live controls

The baseline live HTML and local source export were identical. Main H1 remained `Build. Grow. Automate.` before and after hydration. No-JS visible words were 978, versus SAGE's inconsistent 230/27 samples. Chrome accessible StaticText yielded 930 words without JS and 819 after FAQ enhancement; extraction details are in [PHASE-6-BASELINE.md](PHASE-6-BASELINE.md).

Fresh production baseline requests verified priority public pages, robots, sitemap and llms HTTP 200, private studio noindex headers and a genuine missing-path 404. The post-publish check and performance sample are recorded with the release evidence below.

## Production release and cross-platform follow-up

Implementation commit `01f8b8be7f311f51f2d3d7b8873fc512420b4aa5` was pushed to main and Vercel reported a successful deployment. Direct live verification passed all 69 canonical pages, their page-subject/breadcrumb relationships, new service/library anchors, unchanged robots policy, private studio noindex and a genuine 404. Five live routes fit 390px without runtime errors. Detailed output is in `qa-output/phase-6/live/results.json`; no form submission was performed.

The first actual GitHub Actions run completed dependency/browser installation, the Linux production build, TypeScript and the 69-page/191-asset SEO suite. Its hydrated Answers check then reported horizontal overflow at 320px on bundled Chromium 153. Local Chrome is version 158. The answer test now allows two animation frames after each viewport resize and retains exact overflow geometry plus a screenshot on failure; the overflow threshold is unchanged. A separate Linux follow-up was required rather than treating the local pass as cross-platform evidence.

The subsequent Linux [Search quality run](https://github.com/muhammad1hamid/hamidportfolio/actions/runs/47898611076) passed on commit `e511763`, including build, standalone TypeScript, 69-page/191-asset SEO and all 351 fragment/32 responsive answer checks. No application CSS was changed to suppress the reported overflow. A separate local keyboard timing failure was also investigated: three direct focus/key probes scrolled the table normally. The test now focuses and presses on the actual region, then waits for observed horizontal scrolling rather than assuming the browser completes it within a fixed 350ms; it still fails when scrolling does not occur. The attempted local Chromium 153 download timed out, so the actual Linux workflow is the evidence for that browser, not a claimed local reproduction.

## Paired mobile Lighthouse diagnostics

Lighthouse 13.6.0, mobile simulation, the same installed Chrome, reduced motion and external analytics/video blocked. The first six navigations alternate baseline/final order across the three routes. Each value below is an actual single sample; local host conditions and synthetic main-thread estimates vary. They are not field p75 or a causal estimate of the content changes.

| Route | Phase    | Performance | LCP (ms) | CLS | TBT (ms) |
| ----- | -------- | ----------: | -------: | --: | -------: |
| Home  | Baseline |          43 |    5,124 |   0 |    9,877 |
| Home  | Final    |          84 |    3,464 |   0 |      304 |
| Web   | Baseline |          90 |      911 |   0 |      405 |
| Web   | Final    |          84 |    2,796 |   0 |      461 |
| AI    | Baseline |          88 |      910 |   0 |      479 |
| AI    | Final    |          88 |    1,059 |   0 |      467 |

The initial web sample was slower, so it was investigated rather than omitted. LCP attribution remained the same unchanged hero introduction paragraph, the main font request was unchanged, and the shared compressed CSS increased by 92 bytes in the observed transfer. Three further paired web samples, alternating order, produced:

| Pair | Baseline score / LCP / TBT | Final score / LCP / TBT |
| ---- | -------------------------- | ----------------------- |
| 1    | 87 / 2,642ms / 399ms       | 90 / 1,061ms / 428ms    |
| 2    | 87 / 910ms / 498ms         | 88 / 1,066ms / 483ms    |
| 3    | 82 / 2,645ms / 587ms       | 85 / 2,768ms / 454ms    |

All repeat samples have CLS 0. Repeat medians are baseline 87 / 2,642ms / 498ms and final 88 / 1,066ms / 454ms. The two LCP ranges appear in both builds; no consistent new slowdown was reproduced. Do not claim the median difference proves an improvement. The first home run is an obvious long-task outlier and is retained. The final home sample still has LCP 3.464s, above the 2.5s good target; it remains a performance limitation, not a passed field-CWV result. Actual INP requires representative interactions/field evidence and is unmeasured here. No animation, polyfill or framework chunk was changed to improve a lab score.

Raw reports are in `qa-output/phase-6/lighthouse/` and `qa-output/phase-6/lighthouse-web-repeat/`.

## Evidence locations and limits

- Final build/test outputs: clean release `qa-output/seo-audit.json`, `qa-output/answer-readiness/results.json`, `qa-output/local-search/`, `qa-output/phase-6/contact/` and `qa-output/report.json`.
- Extraction, public search probe, design comparison and paired performance outputs: source repository `qa-output/phase-6/`.
- Service screenshots: `qa-output/answer-readiness/web-development-desktop-answers.png`, `ai-automation-desktop-answers.png` and both 390px table captures. Design captures are in source `qa-output/phase-6/design/`.

These are emulated Chrome tests, not physical-phone certification. Local structural JSON-LD checks are not external Rich Results Test approval. Provider/CAPTCHA and analytics transport fixtures do not prove Gmail receipt or GA4 ingestion. No field p75/INP, consumer AI recommendation, independent SAGE rescan, local ranking or newly acquired external authority is claimed.
