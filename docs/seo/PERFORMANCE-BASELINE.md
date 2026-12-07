# Performance and business baseline

Recorded 7 December 2026 before this task’s implementation. Local production export from cbc080b on port 3012; three fresh Chrome contexts per page/profile, external requests blocked, reduced motion, device scale 1. Mobile: 390×844, 4× CPU, 150ms latency, 200000 bytes/s. Desktop: 1440×960, 1× CPU, 40ms latency, 1250000 bytes/s. Values are lab observations, not field percentiles or a Lighthouse score.

| Route | Profile | LCP median ms | Max observed CLS | JS transfer median bytes |
| --- | --- | ---: | ---: | ---: |
| / | mobile | 1232 | 0.041878905577330545 | 197004 |
| /web-development/ | mobile | 864 | 0.0027602656872455465 | 145366 |
| /ai-automation/ | mobile | 884 | 0.0024076161399129424 | 145366 |
| / | desktop | 428 | 0.03319421166941953 | 197004 |
| /web-development/ | desktop | 292 | 0.003236703127009388 | 201359 |
| /ai-automation/ | desktop | 284 | 0.003144321520142104 | 201359 |

Raw evidence: ../case-studies-release/qa-output/seo-growth-before/performance.json from the repository root. Final comparison below uses the same script/profile against the clean release. The visual identity and above-fold loading path are preserved; performance work adds no dependency and lazy-loads prospective RUM only after opt-in. New below-fold text is not described as a speed improvement without measurement.

## Unavailable business/field baseline

GSC impressions, clicks, non-branded query rows, indexed-priority URLs, rank buckets, referring domains, GA4 sessions and accepted/qualified leads, GBP views/actions and consumer AI mentions/citations: not measured. No connected accounts or private exports were available. Field LCP/INP/CLS p75 and physical-phone results are also unavailable.

Targets for the field review remain LCP ≤2500ms, INP ≤200ms and CLS ≤0.1 at p75, evaluated by device and sufficient traffic. See [Web Vitals](https://web.dev/articles/vitals). Lab total blocking time is not INP. A 90+ mobile Lighthouse score is a diagnostic goal, not an achieved result until a real report is recorded.

## Final before/after comparison

These recorded performance runs correspond to the main SEO release `0c618be`. Its subsequent resource-hint cleanup removes duplicated preload markup using React’s supported API. It has a separate successful single-hint/single-request regression; the numeric lab results below are not represented as new measurements of that cleanup.

Three cold navigations per route/device were recorded for the final release on port 3013. These separate batches are sensitive to host load and cache conditions; differences are observations, not a causal or field-speed claim. The preloaded font and portrait candidate preserve the actual design. All values below are local.

| Route | Profile | Before LCP median ms | After LCP median ms | Before max CLS | After max CLS | Before / after median JS bytes |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| / | mobile | 1232 | 1444 | 0.04188 | 0.00169 | 197004 / 198782 |
| /web-development/ | mobile | 864 | 968 | 0.00276 | 0.00000 | 145366 / 147016 |
| /ai-automation/ | mobile | 884 | 960 | 0.00241 | 0.00000 | 145366 / 147016 |
| / | desktop | 428 | 584 | 0.03319 | 0.00172 | 197004 / 198782 |
| /web-development/ | desktop | 292 | 288 | 0.00324 | 0.00000 | 201359 / 203111 |
| /ai-automation/ | desktop | 284 | 276 | 0.00314 | 0.00000 | 201359 / 203111 |

## Lighthouse mobile diagnostic

Lighthouse 13.6.0, one simulated mobile navigation per route/phase with alternating before/after order. Reduced-motion headless Chrome, third-party analytics/video blocked, same nine-second load limit and short quiet windows as the prior diagnostic. Results can vary; the three-run DevTools sample above uses different network/device conditions and must not be merged with these estimates.

| Route | Before score | Final score | Before / after LCP ms | Before / after CLS | Before / after TBT ms |
| --- | ---: | ---: | ---: | ---: | ---: |
| / | 63 | 91 | 3961 / 3454 | 0.04287 / 0.00194 | 1250 / 80 |
| /web-development/ | 97 | 100 | 911 / 906 | 0.01684 / 0.00000 | 184 / 78 |
| /ai-automation/ | 100 | 99 | 907 / 909 | 0.01559 / 0.00000 | 91 / 107 |

The main font is now preloaded from the same URL used by CSS, and service-page shifts fell to zero in these observations. The 960px portrait candidate is 46,014 bytes versus the 71,992-byte 1100px asset; the browser still chooses the appropriate size for its viewport/DPR. This preserves face and composition. The final Lighthouse homepage LCP is 3.454s, above the 2.5s goal, despite its 91 performance score. The baseline homepage diagnostic also showed large run-dependent main-thread delays; this single pair does not prove a stable 28-point gain. The remaining homepage render delay should be investigated with real field data and consented traffic before changing the approved motion/design.

Raw final lab evidence: ../seo-growth-release/qa-output/seo-growth-after/performance.json. Lighthouse raw reports and summary: qa-output/seo-growth-dec07/lighthouse/. No INP value is invented from TBT; field p75 and real-user interaction outcomes remain unmeasured. The prospective opt-in reporter supplies the data path for future review.
