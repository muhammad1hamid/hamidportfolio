# Public access and discovery

## Read-only evidence

All 75 sitemap destinations returned 200 on the apex and on both local exports. Each local candidate page has a self-canonical on https://itshamid.com and HTML with its main content. The target is in the sitemap once. No crawl-depth orphans or unintended noindex flags were observed. The build includes a separate image sitemap with 49 pages and 131 distinct informative images. The video sitemap remains withheld pending verified thumbnails and dates.

| Public request | Observed response | Decision |
|---|---|---|
| /web-development/ | 200, HTML, index and follow, no restrictive response header | Keep the single canonical |
| /web-development and /web-development/index.html | 308 to /web-development/ | No extra redirect |
| /web-development/?qa=canonical | 200 | Preserve attribution. Local campaign variant checked against the clean canonical |
| HTTP apex service URL | 308 to HTTPS apex | Keep |
| HTTPS www service URL | TLS name validation failed | Owner must check DNS binding and TLS, then retest before asserting redirect parity |
| /portfolio/ | 308 to /work/ | Old alias remains |
| Unknown path, unknown project, unknown Insight | 404 | Keep missing-page status. Local error has noindex |
| /labs/automation-architect/studio/ | 200, X-Robots-Tag noindex, nofollow, noarchive, nosnippet and no-store | Excluded from sitemap. Use access control wherever data is private |
| /robots.txt, /sitemap.xml, /llms.txt | 200 | Preserve discovery resources. llms.txt is optional and has no assumed ranking effect |

## Bot groups and rendering

The wildcard and named groups in the generated robots file each allow / and exclude /api/, /admin/, /auth/, /login/, /dashboard/ and /internal/. The named group covers Googlebot, Bingbot, OAI-SearchBot, PerplexityBot, Claude-SearchBot, Claude-User, ClaudeBot and GPTBot. Explicit groups must retain their own restrictions under [robots matching rules](https://developers.google.com/search/docs/crawling-indexing/robots/robots_txt). The release suite checks the generated public rules and private build policy.

The baseline homepage probes recorded in [before-state.json](before-state.json) and follow-up requests to /web-development/ using Googlebot, bingbot, OAI-SearchBot and PerplexityBot returned 200 without an X-Robots-Tag block. All four received the expected canonical at the apex and on the local candidate. Both image sitemap responses returned 200 with a URL set. The separate checks are in `qa-output/islamabad/bot-checks.json`. User agent strings only exercise the HTTP path. Authenticated crawler logs, bot IP verification, WAF actions, actual indexing, snippet selection and AI citations remain unverified.

[OpenAI crawler roles](https://developers.openai.com/api/docs/bots) distinguish OAI-SearchBot retrieval, GPTBot training and ChatGPT-User actions. The wildcard policy remains in place for unnamed clients. [Perplexity’s crawler documentation](https://docs.perplexity.ai/guides/bots) also distinguishes automated search retrieval and user requests. No training permissions were changed. Do not rely on robots for confidentiality or globally disable firewall checks. Review legitimate traffic against current published IPs and inspect edge responses for 403, 429 or challenges before changing access.

The service page, question headings, answers, evidence, crawlable links and project contact action were checked with JavaScript disabled. Normal and reduced-motion checks covered the hydrated interface. Linux production served /work/__next.work.__PAGE__.txt with 200. Local Windows initially exported the segment in a nested folder and the browser requested the dotted path. The Windows-only postbuild alias now serves it alongside the original file without modifying live routing. Compare [the lab report](performance-report.md) and [route ledger](route-inventory.csv).

The existing sitemap contains the canonical pages only. Route aliases, parameters, error pages and the studio remain outside it. The revised cost guide uses its actual edit date. Keep last modification dates tied to substantive changes under [Google’s sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap).
