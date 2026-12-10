# Internal linking and discovery

10 December 2026: live baseline and final local export each cover **69 canonical pages**, plus the separately recorded noindex studio. All canonical pages are reachable from home in at most **two anchor-link steps**. Every canonical page has an incoming link from page content; there are **zero detected orphan pages, broken registered routes or unresolved linked fragments**. The final existing answer-readiness suite resolves **350 linked fragments**. Asset checks include 206 distinct images/sharing/evidence/crawler resources, all returning 200 in the completed crawls.

Evidence: `qa-output/seo-engineering/live-baseline/audit.json`, `qa-output/seo-engineering/final/audit.json`, isolated release `qa-output/answer-readiness/`. The [route inventory](route-inventory.csv) records incoming page sets, main-content incoming sets, depth, CTA destinations and assigned intent for every URL. The utility has its own noindex/sitemap-exclusion row; it is not incorrectly flagged as a missing canonical page.

## Existing useful graph preserved

Home and Services lead to real service scopes; service pages link to appropriate project/interface evidence and reading. Work and Case Studies link to the existing twenty project stories. Blog and Insights connect their nineteen articles through related reading, services and author identity. The answer library links to actual service question fragments. About identifies real project examples and ElevateX's separate official site. Commercial pages retain the global ivory dartboard CTA and their known enquiry source/service context.

No blanket keyword footer, duplicate city page, artificial topic page or unnecessary schema-only link is added. The crawl did not establish an internal-linking gap that justified changing the approved layout. Future content should add a genuinely contextual service link, one evidence link and useful next reading while respecting [intent ownership](keyword-intent-map.md).

## Route/redirect observations

- The live primary HTTP host redirects permanently to HTTPS. Working slash and `index.html` aliases use permanent 308 redirects; the local static equivalent uses 301.
- `/portfolio` currently takes two bounded hops through `/portfolio/` to `/work/`; other checked filename/work aliases reach the correct destination. No loop was observed. Do not remove the useful old alias.
- Campaign queries survive the slash redirect but do not contaminate canonical metadata. Direct fragment links remain usable after hydration and clear the header in existing tests.
- Unknown root, work and insight paths return true 404s rather than the homepage.
- **Outstanding hosting issue:** HTTPS on `www.itshamid.com` fails hostname certificate validation (`ERR_TLS_CERT_ALTNAME_INVALID`) in direct Node probes. The apex canonical host works. This needs the owner to review the www domain/certificate/redirect configuration in the actual hosting account. A repository meta tag cannot repair TLS; no DNS or infrastructure change was made.

## Audit command

Build, start the export, then run `npm run seo:audit` in another shell. Set `QA_BASE_URL` for a different local port or an explicitly intended live read-only audit; set `SEO_AUDIT_LABEL` for a safe artifact name. Reports are under `qa-output/seo-engineering/{label}/`. `SEO_AUDIT_WRITE_DOCS=true` refreshes the committed inventories deliberately; CI does not modify documentation. The intent register is a reviewed input, not keyword-volume data.

Automated inventories distinguish blocking contract failures from advisory interactive opening-text differences. Work's control state changes after hydration while its initial archive/story links remain readable. JavaScript enhancements and sitemap membership alone are not evidence of search indexing or ranking.
