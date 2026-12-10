# Performance measurements — 10 December 2026

Baseline `cd706f1a5bcacf7e78361e3540e8a9f0429b7c3d` served from the clean prior export on port 3018; final task-only production export on port 3019. Both exclude the owner's unrelated process/timeline edits. No production deployment occurred. No dependency, artwork, typography, image quality or approved intro/corridor sequence was replaced to improve a score.

## Repeated DevTools lab profile

Six routes × two profiles × three cold contexts in each phase: **72 completed navigations**. Chrome mobile emulation: 390×844, device scale 1, 4× CPU, 150 ms latency, 200000 bytes/s. Desktop: 1440×960, 1× CPU, 40 ms, 1250000 bytes/s. Reduced motion, third-party requests blocked. LCP is the sample median; CLS is the largest observed session-window value in the three runs. Fresh browser contexts do not make the host CPU/cache perfectly reproducible. Some verification activity overlapped samples; differences in timing are observations, not isolated causal speed gains.

| Route                                   | Profile | LCP before → after ms | Maximum CLS before → after |
| --------------------------------------- | ------- | --------------------: | -------------------------: |
| `/`                                     | Mobile  |           1484 → 1940 |          0.00169 → 0.00169 |
| `/`                                     | Desktop |             428 → 456 |          0.03335 → 0.03165 |
| `/web-development/`                     | Mobile  |           1052 → 1220 |                      0 → 0 |
| `/web-development/`                     | Desktop |             288 → 280 |                      0 → 0 |
| `/work/`                                | Mobile  |           1076 → 1280 |      **0.25573 → 0.02382** |
| `/work/`                                | Desktop |             292 → 300 |      **0.15139 → 0.00065** |
| `/work/realnet-property/`               | Mobile  |           1064 → 1228 |                      0 → 0 |
| `/work/realnet-property/`               | Desktop |             324 → 304 |                0.01289 → 0 |
| `/insights/measure-whatsapp-enquiries/` | Mobile  |           1216 → 1368 |                      0 → 0 |
| `/insights/measure-whatsapp-enquiries/` | Desktop |             340 → 336 |                      0 → 0 |
| `/contact/`                             | Mobile  |           1452 → 1672 |          0.00317 → 0.00317 |
| `/contact/`                             | Desktop |             420 → 344 |          0.00021 → 0.00021 |

Source trace: Work inserted its gallery-control row after hydration, moving the existing archive by roughly 170 px, then changing its heading padding. The final HTML reserves that row and keeps the button disabled until the client is ready. The native list, keyboard dialog, reduced-motion fallback and normal 3D experience remain. The new geometry test confirms the same heading bounds before/after hydration at 390 and 1440 px; it does not merely ignore layout-shift entries.

JS transfer stays essentially unchanged (for example Work mobile 300666 → 300661 bytes; homepage mobile 200052 → 200170). This release does not claim a bundle-size or overall loading-speed improvement. All final repeated-profile LCP medians are below 2.5 seconds, but these are **local lab samples**, not field CWV acceptance.

Raw data: `qa-output/engineering-{baseline,final}/performance.json`; comparison `qa-output/seo-engineering/performance-comparison.json`. Reproduce with `scripts/qa-authority-performance.mjs`, the recorded `QA_ROUTES`, `QA_RUNS=3`, separate `QA_LABEL` and explicit `QA_BASE_URL`.

## Lighthouse diagnostic with normal motion

Lighthouse **13.6.0**, existing cached installation, one mobile/desktop run per route per phase, default simulated profiles, normal motion, blocked external analytics/CAPTCHA/video, 45-second load limit. These **24** samples are separate from the reduced-motion batch above. No package was added. Configuration and full reports are under `qa-output/engineering-{baseline,final}/lighthouse/`; `scripts/qa-search-lighthouse.mjs` takes `LIGHTHOUSE_ENTRY` for an already installed tool.

| Route                                   | Mobile performance before → after | Desktop performance before → after |
| --------------------------------------- | --------------------------------: | ---------------------------------: |
| `/`                                     |                           61 → 56 |                           98 → 100 |
| `/web-development/`                     |                          99 → 100 |                          100 → 100 |
| `/work/`                                |                           58 → 55 |                            97 → 97 |
| `/work/realnet-property/`               |                         100 → 100 |                          100 → 100 |
| `/insights/measure-whatsapp-enquiries/` |                           97 → 97 |                          100 → 100 |
| `/contact/`                             |                           91 → 91 |                          100 → 100 |

All twelve final samples score 100 for Lighthouse SEO and automated accessibility. Homepage desktop accessibility changes 95 → 100 after accessible labels include visible project/testimonial text. These scores are not a full manual WCAG audit or a prediction of rankings. All samples report best practices 96: the local server misses a Next segment-prefetch URL for query-bearing Contact links. A direct **live** probe of `/contact/__next.contact.__PAGE__.txt?source=home` returns 200 while the local server returns 404. This is recorded as a local diagnostic limitation, not misreported as a production navigation defect; regular Contact HTML and tested actions work.

**The 90+ mobile performance goal remains unmet on Home and normal-motion Work.** Their original first-visit intro and 3D initialization dominate simulated main-thread/rendering costs; final mobile Lighthouse LCP is approximately 4.06 s / 4.54 s respectively. Timings/TBT vary substantially in headless runs. The measured reduced-motion layout bug is fixed, but these normal-motion costs are not claimed fixed or hidden by removing animations from a benchmark. Next step: profile on representative physical phones and inspect real field traffic, then optimize canvas/scene work in a separately reviewed motion change that preserves the sequence.

## Existing loading paths retained and checked

The actual hero portrait is eager/high priority with responsive WebP candidates. Main font preload and CSS share one request. Meaningful media reserve dimensions and carry appropriate alt attributes; decorative artwork can keep empty alt. Lower media remain lazy. Hashed Next assets and versioned share images retain immutable caching; regular imagery revalidates; Brotli/gzip export and production responses exist. The optional native Web Vitals hook loads after consent and sends bounded, query-clean parameters. No extra preload/third-party tag or broad image rename was added.

Field LCP ≤2.5 s, INP ≤200 ms and CLS ≤0.1 should be assessed at p75 for real visits/device groups when sufficient data exists; [web.dev](https://web.dev/articles/vitals) distinguishes field and lab measurement. Real-user p75, field INP, physical-device results, GSC/CrUX data and hosting cache-hit/TTFB distributions are **unavailable** here. TBT is not INP. No field pass, business lift or stable score gain is invented.
