# Search engineering baseline — 10 December 2026

Audit precedes application edits. Baseline commit: `cd706f1a5bcacf7e78361e3540e8a9f0429b7c3d`. Production: https://itshamid.com/. Controlled production export: `../growth-2-release`, port 3018. The four existing process/timeline modifications and untracked process artwork/output are excluded from this work.

## Verified architecture

Next.js 16.5.0 / React 19.2, TypeScript, npm lockfile, App Router, `output: export`, trailing slashes. All public pages are generated at build time; React supplies interactions. A Vercel enquiry function supports the planner/agency flow. Contact uses the existing Web3Forms/hCaptcha integration. There is no runtime CMS or database to migrate. Content lives in the versioned service/article/insight/project/experience records.

The live sitemap lists 69 canonical pages: home; nine experience/resource routes; nine core routes; eleven service routes; twenty project stories; six blog guides; thirteen insights. The linked local planning studio is a separately audited public utility, deliberately noindex and outside the sitemap. `/portfolio/` is a redirect alias; missing project/article paths return real 404 responses. Discovery uses `data/seo.ts`, all `app/**/page.tsx` route templates, dynamic content registries and actual internal anchors, rather than assuming sitemap membership alone establishes coverage.

## HTTP, rendering, metadata and links

The read-only live crawl checked all 69 initial HTML documents against JavaScript-rendered titles, H1s and canonicals. All 69 return 200, have one primary heading, English language, unique titles/descriptions, self canonicals on the production origin, robots allowing indexing and complete sharing metadata. There are no detected broken internal routes/fragments or orphan pages. Every canonical page has a main-content incoming link; maximum home-to-page link depth is two. Work's enhanced controls change its opening text after hydration; its project list and actual story anchors already exist in initial HTML.

Permanent redirects exist for filename/trailing-slash aliases; production uses 308, the local equivalent uses 301. `/portfolio` currently traverses `/portfolio/` before `/work/`; this is a bounded two-hop alias, not a loop. Campaign parameters survive the slash redirect and are excluded from canonical metadata. Root, work and insight missing-route probes return 404. The studio supplies meta noindex and the appropriate response header.

Machine evidence is `qa-output/seo-engineering/live-baseline/audit.json` and its browser checkpoint. Committed CSV inventories accompany this report. Transient DNS/connect timeouts interrupted the asset phase; checkpointed retries avoid recrawling pages. Consult the final report for the completed asset count and subsequent local comparison. Synthetic crawler UAs are HTTP probes only: they cannot establish authenticated Google/Bing/OpenAI/Perplexity WAF access.

## Schema, identity and proof

Existing JSON-LD parses and connects stable Person, independent-practice Organization, separate ElevateX Organization, WebSite and page-specific entities. Breadcrumbs match existing visible trails. Service, BlogPosting, project CreativeWork and tool markup already exist. JSON serialization escapes `<`. No invented office, rating, job, price or video publication metadata is present. Eighteen projects are owner-confirmed self-directed demos, one is interface commentary and ElevateX is the owner's official agency. The graph already names ElevateX's founder; an explicit Person-to-agency affiliation is a justified small enhancement, preserving existing identities and provider relationships.

The existing search-crawler policy permits public discovery and currently permits GPTBot/ClaudeBot training crawls. That owner policy will not change in this task. No new FAQPage, fabricated SearchAction or speculative AI schema is required.

## Performance before changes

`qa-output/engineering-baseline/performance.json`: six representative routes × mobile/desktop × three cold contexts = 36 completed local samples. Mobile uses 390×844, 4× CPU and 150 ms/200000 bytes per second; desktop uses 1440×960, 1× CPU and 40 ms/1250000 bytes per second. Reduced motion; third parties blocked. Median mobile LCP ranges 1052–1484 ms. Work has maximum observed CLS 0.25573 mobile / 0.15139 desktop. A source trace identifies the post-hydration gallery-control insertion and related heading padding as the dominant shift. Other sampled pages are substantially more stable. These are lab observations, not real-user p75 or measured INP.

The hero portrait is eagerly loaded with high priority and responsive candidates; the main font has one preload/request. Existing WebP sizes, lazy loading, route splitting, immutable hashed assets, compression and opt-in Web Vitals reporting are retained. No evidence justifies changing approved imagery or removing the corridor/intro animations.

## Forms, analytics, security and tooling

GA4 `G-BXP2WE495G` is supplied through one existing GTM container `GTM-KF5WH37L` after consent. Clarity/Ahrefs are existing integrations. The studio excludes marketing trackers. Events use bounded source/service labels and clean page paths; `generate_lead` follows accepted delivery, with failure/duplicate/consent fixtures already available. Inbox receipt and GA4 ingestion require owner-account evidence. No test enquiry will be sent to a real recipient.

GSC/Bing public verification tokens and optional IndexNow are environment-configured; no credentials need adding. The existing IndexNow command is a dry run by default and verifies live content/key before submission. Its full-HTML change digest is sensitive to Next build IDs, making content-only deduplication a useful improvement. Vercel already protects preview/outdated deployment responses with noindex; source metadata and exported sitemap currently depend only on an explicit `SEO_NOINDEX` flag. A shared defensive build policy can keep those layers consistent for Vercel preview/custom environments without changing live infrastructure. Private studio contents are local-only; noindex is not authentication.

Existing CI runs production build, type checking, all-page SEO/accessibility, answer/fragment checks and Growth/About regression checks. There is no configured linter; Prettier and syntax/type checks are available. New checks should reuse these tools, run without external accounts and clearly distinguish errors from advisories.

## Priorities and implementation plan

| Priority | Evidence                                                                | Action                                                                                                               |
| -------- | ----------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| P0       | No live rendering/indexability/canonical/HTTP/link failure detected     | Preserve and regression-test foundations; do not invent a critical defect                                            |
| P1       | Work lab CLS exceeds 0.1; traced to inserted controls                   | Reserve the final control layout in initial HTML, keep no-JS browsing and approved final composition                 |
| P2       | Source preview policy is manual-only                                    | Share a preview/staging guard across metadata, sitemap, postbuild and IndexNow; production remains indexable         |
| P2       | Existing founder relation is one-way                                    | Add factual Person affiliation to the existing official ElevateX identity; centralize verified role/expertise fields |
| P2       | IndexNow hashes volatile build markup                                   | Fingerprint meaningful exported content; retain exact-byte live-deployment verification, opt-in and dry-run default  |
| P2       | Requested repeatable all-page inventory/reporting is not an npm command | Add `seo:audit`, inventory exports and network-free CI regression coverage                                           |
| P2       | Measurement/editorial account evidence unavailable                      | Supply route intent map, evidence-gated 90-day roadmap, 40-query AI tracker, event plan and owner checklist          |
| P3       | Sitemap emits synthetic priorities ignored by Google                    | Remove priority fields, retain canonical URLs and only genuine modification dates                                    |

No redesign, new dependency, URL migration, automatic publication, DNS or external-account mutation is planned. The supplied brief explicitly says not to deploy automatically; this release will remain reviewable locally.
