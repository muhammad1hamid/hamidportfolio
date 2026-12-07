# Implementation tracker

7 December 2026. Detailed validation lives in TESTING-REPORT.md. “Account pending” means no authorized provider evidence is available, not a scanner failure.

| Task | Priority / expected impact | State | Dependency | Files | Validation / result | Remaining action |
| --- | --- | --- | --- | --- | --- | --- |
| Crawl/render baseline | P1 / protect public discovery | Completed | Local production export | scripts/qa-seo-foundation.mjs | 69 pages, 121 destinations, five rendering comparisons pass | Compare live after authorized deployment. |
| Islamabad service relevance | P1 / clarify buyer fit | Implemented | Owner confirmed market and meetings | data/services.json, data/service-markets.json, ServiceLocalContext.tsx, service/Growth templates | Build and browser gates in testing report | Review real query/lead response. |
| Local identity | P1 / factual entity understanding | Implemented | No public address/hours supplied | data/site.ts, data/seo.ts, About/Services/Contact/overview | Service area and contact/schema checks | GBP eligibility/account verification. |
| Quote comparison guide | P1 / support purchase decisions | Implemented | Existing guide and proof | data/guides.json | Existing URL, date and links tested | Use real owner-approved briefs later. |
| Email/phone click measurement | P1 / measure intent consistently | Implemented | Existing analytics consent | Analytics.tsx | Denied/granted/revoked browser checks | GA4 property ingestion check. |
| Prospective CWV reporting | P2 / find field bottlenecks | Implemented | Consented supported visits | WebVitals.tsx, data/web-vitals.ts, google-analytics.ts | Sanitisation, native metrics, lazy path | Register metrics; gather real field sample. |
| Privacy disclosure | P1 / explain collection | Implemented | Actual event contract | app/privacy/page.tsx | Public text and transport tests | Review provider settings in account. |
| Robots/training/security | P1 / preserve controls | Verified, retained | Existing policy | No robots changes | Original rules and private studio checks | Provider crawl logs require owner access. |
| Commercial keyword mapping | P1 / one intent owner | Completed | Verified scopes/public sample | KEYWORD-MAP.md | Eleven services mapped; unsupported offers excluded | Query-volume/rank data pending. |
| Competitor review | P2 / contextual gaps | Completed with limits | Public pages | COMPETITOR-ANALYSIS.md | Two direct 200s, three browser challenges recorded | No geolocated ranks, Maps/backlinks unmeasured. |
| GBP and citations | P2 / local evidence | Account pending | Accurate eligibility/address/model | LOCAL-SEO-PLAN.md, BACKLINK-OPPORTUNITIES.md | No account mutation | Owner verification/approval. |
| Search and lead baseline | P1 / decision-quality data | Account pending | GSC/GA4/inbox | ANALYTICS-SETUP.md, PERFORMANCE-BASELINE.md | Technical baseline only; no invented zeros | Capture comparable real windows. |
| 90-day review/editorial | P2 / original topical evidence | Planned | Account data and evidence gates | CONTENT-CALENDAR.md | Dates/scopes reviewed | Execute agreed future reviews, no automation created. |
| Build, tests and release | P1 / prevent regression | Main release published; resource-hint cleanup verified locally | Clean scoped release | TESTING-REPORT.md | Build/TS, 69-page SEO, 43/43 regression, 15 contact and 12 backend groups pass; Vercel success for 0c618be | Final follow-up host checks are recorded with the release commit and delivery chat. |
