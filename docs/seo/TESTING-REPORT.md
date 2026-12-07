# Validation and release report

Baseline: cbc080b, 7 December 2026. Tests run against a clean source export, excluding pre-existing edits to app/process-timeline.css, components/sections/Process.tsx, components/ui/scroll-timeline.tsx, scripts/qa-timeline.mjs, output/ and public/images/process/. No source images, project classifications, route slugs, contact provider credentials or intro design are changed.

## Completed baseline

- Fresh foundation crawl: 69/69 canonical pages, 121 distinct linked same-site paths, unique titles/descriptions, one H1, no accidental noindex, two real missing-page 404s; no failures.
- Priority rendering: homepage, web, AI, Growth and Contact H1 unchanged through hydration; 390px fits. Original complete text is present without JavaScript.
- Eighteen lab navigations: three mobile and three desktop runs for each of homepage/web/AI, recorded in PERFORMANCE-BASELINE.md.
- Direct competitor review: two public 200 pages; three browser challenges recorded as limits. Search excerpts are contextual observations, not local rankings.

## Final gates

| Executed check | Actual result |
| --- | --- |
| Installed production lifecycle: seo-assets, social-assets, origin-assets, Next build --webpack, postbuild-seo | Pass: 75 generated routes, 69 canonical pages, 368 precompressed assets. Final Next build includes successful TypeScript checking. |
| Standalone tsc --noEmit | Pass. |
| Targeted Prettier checking | Pass for changed code/data. No repository lint task or ESLint configuration exists; this is a formatting check, not an ESLint pass. |
| qa-local-search.mjs | Pass: 11 service contexts, 66 responsive combinations (320/360/390/430/768/1440px), 11 scoped Axe scans, factual area/contact schema, metadata and source content. Invalid/private Web Vitals inputs are rejected; native consented events observed; canonical-origin GTM fixture verifies query cleaning and one tag across consent changes; denied/granted/revoked email/phone actions verified without addresses/messages. |
| qa-seo-foundation.mjs | Pass: 69 routes, 121 linked same-site destinations, matching H1 through hydration on five priority routes, no-JS content, unique metadata, canonical/indexing/404 checks. |
| qa-seo.mjs | Pass: 69 pages, 191 assets, zero failures. |
| qa-social-preview.mjs | Pass: 6/6 groups, 69 pages, 70 current images; robots access and crawler-style metadata requests. All 69 source banner hashes and robots.txt remain identical to the baseline. |
| node --test scripts/qa-enquiry-server.mjs | Pass: 12/12 groups for validation, same-origin checks, CAPTCHA, rate limits, idempotency, failure/retry and agency boundaries. |
| qa-conversation.mjs | Pass: 15/15 groups and 13 widths, zero runtime errors. Controlled provider/CAPTCHA fixtures cover contact acceptance, errors, duplicate prevention, draft retention, planner/agency paths and no-JS direct contact. |
| qa.mjs | Pass: 43/43 groups, zero runtime errors. Homepage at 11 widths, existing CTA/menu/FAQ/preview/planner functionality, archive and all twenty stories, consented action fields and intro/fallbacks. |
| qa-curve-floor.mjs | Pass: 320/390/768/1440px, exact return/focus, readable nearby card, keyboard chapter scrolling, four scoped accessibility scans, zero runtime errors. |

The main regression initially expected the older project-event payload without safe page_location/page_referrer fields. The assertion was updated to require these new, explicitly sanitized fields; the full rerun passed. A TypeScript duplicate-property error during the privacy change was corrected before the successful final build. The Contact suite builds its unavailable-provider fixture in a separate QA directory; that extra test route is absent from the deployable export.

Final lab measurements completed: eighteen DevTools navigations and six paired Lighthouse navigations. Mobile Lighthouse final scores are 91 / 100 / 99 for home / web / AI. Service-page CLS is zero in both final lab profiles; homepage Lighthouse LCP remains 3.454s. Full before/after values and limitations are recorded in PERFORMANCE-BASELINE.md. Build and test evidence is retained under the clean release’s qa-output/ directories; screenshots include representative service contexts and all thirteen Contact widths.

## Changed source files

| Files | Purpose |
| --- | --- |
| data/services.json; data/service-markets.json | Eleven accurate service metadata/H1 records and distinct local buying/price-factor/evidence content. |
| data/guides.json | Extend the existing cost guide, preserve its URL and publication date, record actual modification date. |
| components/seo/ServiceLocalContext.tsx; app/[service]/page.tsx; components/seo/GrowthEngine.tsx | Server-render the new context inside existing page layouts; preserve Growth hero design. |
| data/site.ts; data/seo.ts | Owner-confirmed meeting note, factual City service area and contact email using existing entity IDs. |
| app/about/page.tsx; app/services/page.tsx; components/contact/ContactSections.tsx; app/llms.txt/route.ts | Consistent visible market/meeting information and ordinary internal service links. |
| app/content.css; app/first-conversation.css | Small scoped reading/spacing rules using existing typography and colours. |
| app/globals.css; app/layout.tsx; scripts/seo-assets.mjs; public/fonts/ | Preload the exact existing Manrope font using one shared CSS/HTML URL, with its original license. |
| components/layout/PortfolioChrome.tsx | Use React’s supported preload API so the server emits one main-font resource hint; CSS and preload share one verified request. |
| components/hero/Hero.tsx; components/sections/HumanBehindWork.tsx; public/images/responsive/hamid-hero-warm-960.webp | Add an intermediate portrait candidate; no composition, face, layout or motion redesign. |
| components/seo/Analytics.tsx; data/google-analytics.ts; app/layout.tsx | One consented contact handler, safe default event context and clean initial tag context on public routes; existing tag IDs retained. |
| components/seo/WebVitals.tsx; data/web-vitals.ts | Lazy installed Next reporter, bounded numeric fields, sanitised public path and consent/deduplication gates. |
| app/privacy/page.tsx | Explain actual metric and intent collection. |
| scripts/qa-local-search.mjs; scripts/qa-seo-foundation.mjs; scripts/qa.mjs; package.json | Reusable regression gates and updated approved event contract. |
| README.md; CONTENT-PUBLISHING.md; docs/seo/ | Current inventory, publishing facts, strategy, keyword ownership, audit evidence, owner dependencies and review instructions. |

## Scope of evidence

Local consent and form-success fixtures are not provider acceptance or inbox verification. Emulated mobile is not a physical phone. Lab LCP/CLS/TBT are not field p75 or actual GA4 ingestion. No consumer AI recommendation, GBP verification, external listing or search ranking is claimed. Future dates in the editorial calendar represent work to do.

## Production release check

The main SEO implementation was pushed as `0c618be`; Vercel reported successful deployment. Direct production checks verified all 69 canonical HTTP responses, eleven service metadata/content/schema records, representative mobile layouts, unchanged crawler rules, private-studio noindex, a genuine missing-route 404 and the new asset responses. That check also detected two identical literal preload tags in rendered HTML. The follow-up uses React’s supported preload API and adds explicit checks for one hint and one font request; the local build, 11-service suite, all-page SEO and 43/43 regression rerun passed. Final host/commit verification is retained under `qa-output/seo-growth-dec07/live/` and the delivery chat.
