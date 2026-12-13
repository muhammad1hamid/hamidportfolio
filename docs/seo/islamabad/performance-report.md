# Performance observations

These are single lab samples on the same Windows host with headless Chrome, local static HTTP, fresh browser contexts, unthrottled CPU/network, 1× scale, motion enabled and third-party requests stubbed. The observation window ends 2.2 seconds after load. No scrolling before sampling. Mobile uses 390×844 and touch emulation, desktop uses 1440×900. Browser and build contention can move a single timing considerably.

Each pair shows the clean baseline followed by the local candidate. CLS is the sum of unexpected layout shifts in the short window. Long tasks count only time above 50 ms per task. KB is resource transfer excluding the document. These are diagnostic samples, with no real-user INP measurement.

| Path | Width | LCP ms | Shift sum | Long task excess ms | KB | Candidate LCP | HTTP errors before → after |
|---|---:|---:|---:|---:|---:|---|---:|
| / | 1440 | 2628 → 2240 | 0.0018 → 0.0018 | 220 → 383 | 1041 → 990 | hamid-hero-warm-640.webp | 6 → 0 |
| /web-development/ | 1440 | 216 → 228 | 0.0000 → 0.0000 | 20 → 16 | 775 → 841 | H1 | 6 → 0 |
| /about/ | 1440 | 304 → 316 | 0.0000 → 0.0000 | 17 → 19 | 1168 → 1055 | role-chess-king.webp | 8 → 0 |
| /services/ | 1440 | 176 → 220 | 0.0000 → 0.0000 | 4 → 15 | 850 → 787 | H2 | 6 → 0 |
| /work/ | 1440 | 300 → 368 | 0.0001 → 0.0001 | 633 → 1000 | 1321 → 1146 | H1 | 6 → 0 |
| /work/realnet-property/ | 1440 | 140 → 216 | 0.0000 → 0.0000 | 0 → 15 | 908 → 819 | realnet-property-960.webp | 7 → 0 |
| /growth/ | 1440 | 176 → 236 | 0.0001 → 0.0001 | 2 → 17 | 911 → 842 | H2 | 6 → 0 |
| /insights/measure-ai-search-visibility/ | 1440 | 124 → 192 | 0.0000 → 0.0000 | 0 → 37 | 738 → 684 | measure-ai-search-visibility.webp | 6 → 0 |
| /contact/ | 1440 | 276 → 396 | 0.0002 → 0.0002 | 4 → 43 | 853 → 726 | EM | 8 → 0 |
| /plan/ | 1440 | 172 → 336 | 0.0000 → 0.0000 | 22 → 158 | 750 → 693 | H1 | 6 → 0 |
| / | 390 | 240 → 272 | 0.0000 → 0.0000 | 77 → 12 | 588 → 563 | hamid-hero-warm-480.webp | 1 → 0 |
| /web-development/ | 390 | 184 → 248 | 0.0000 → 0.0000 | 0 → 36 | 485 → 515 | P | 3 → 0 |
| /about/ | 390 | 136 → 2752 | 0.0000 → 0.0000 | 0 → 223 | 416 → 391 | SPAN | 1 → 0 |
| /services/ | 390 | 172 → 320 | 0.0000 → 0.0000 | 19 → 42 | 420 → 395 | H2 | 1 → 0 |
| /work/ | 390 | 272 → 368 | 0.0000 → 0.0000 | 281 → 465 | 891 → 854 | H1 | 1 → 0 |
| /work/realnet-property/ | 390 | 152 → 212 | 0.0000 → 0.0000 | 0 → 49 | 546 → 561 | P | 3 → 0 |
| /growth/ | 390 | 156 → 268 | 0.0000 → 0.0000 | 2 → 25 | 495 → 440 | H2 | 2 → 0 |
| /insights/measure-ai-search-visibility/ | 390 | 248 → 188 | 0.0000 → 0.0000 | 95 → 39 | 457 → 362 | P | 3 → 0 |
| /contact/ | 390 | 348 → 300 | 0.0000 → 0.0000 | 148 → 63 | 387 → 350 | P | 1 → 0 |
| /plan/ | 390 | 220 → 204 | 0.0000 → 0.0000 | 73 → 29 | 374 → 338 | P | 1 → 0 |

## Interpretation

The first load includes the approved intro. Inspect the separate hero and evidence screenshots after dismissing it. The service heading remains discoverable in HTML. Four responsive screenshots below it have explicit dimensions and lazy loading. No new font, third-party library or global preload. The Windows baseline missed prefetched route segments, so candidate bytes include real navigation responses that previously returned errors. A direct probe of the Linux-hosted production Work segment returned 200. No new overflow or browser errors across the 20 candidate observations.

The first mobile About observation reached 2,752 ms. Three extra local observations per page showed variability. The medians in milliseconds were as follows.

| Route | 390px | 1440px |
|---|---:|---:|
| Home | 492 | 316 |
| About | 348 | 320 |
| Web development | 260 | 240 |

All 18 repeat visits completed without browser errors or horizontal overflow. The slow About observation did not recur above 2.5 seconds. This is still a short local sample. Recheck About on a physical phone. Compare the portrait request, intro and CPU load in a trace before changing fetch priorities. Inspect real-device form latency, responsive media, font timing and long tasks with field evidence after release. Review [Core Web Vitals](https://web.dev/articles/vitals) at the 75th percentile separately for mobile and desktop. Targets are LCP ≤ 2.5 s, INP ≤ 200 ms and CLS ≤ 0.1. Field status and Lighthouse scores remain unverified.
