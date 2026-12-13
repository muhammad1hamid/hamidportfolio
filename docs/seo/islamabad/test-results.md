# Release verification · 13 December 2026

## Environments

The project root is the nested portfolio repository. The comparison directory is the sibling islamabad-preview archive of the clean baseline with its installed dependencies linked. Candidate files were copied explicitly and compared with the working copies. No unrelated work was stashed, reset or included. Local origin was http://127.0.0.1:3027. Search CI runs its own temporary loopback server on port 3014. The public origin was used only for read-only evidence. No hosted preview or new production deployment was tested.

## Executed checks

Commands below are shown without log redirection. Each npm script was run from the candidate unless the row specifies the working repository.

| Command | Outcome and coverage |
|---|---|
| `git status --short`, `git branch --show-current`, `git rev-parse HEAD` | PASS. Main baseline and four pre-existing tracked timeline files recorded. Existing output and process assets excluded. |
| `npm ls --depth=0 --offline` | PASS. Installed Next.js 16.5.0, React 19.3.0, TypeScript 5.9.3. Dependency files unchanged. An online listing hit registry restrictions, so the installed tree was confirmed offline. |
| `npm run build` | PASS. Clean baseline, implementation candidate and final CSS build. 75 canonical pages, 478 compressed candidate assets. A parent lockfile inference warning remains in the nested workspace. No dependency change. |
| `$env:PORT='3027'` then `node scripts/serve.mjs` | PASS. Local static server for comparison and interaction checks. |
| `npm run typecheck` | PASS. Final tsc --noEmit. |
| `npm run seo:audit` | PASS. Working repository read-only crawler with QA_BASE_URL set to https://itshamid.com, then local baseline and candidate. SEO_AUDIT_LABEL values islamabad-live, islamabad-before and islamabad-after. Each covered 75 public pages, 225 assets, HTML and render comparisons. One repeated Work opening warning. No orphans or failures. |
| `npm run test:search-ci` | PASS on the candidate and final build. Runs search-policy and image-sitemap unit tests, initial HTML SEO, links, metadata, named bot rules, schema and accessible navigation checks, rendered crawl, image SEO, search UX, answer readiness, Growth and About checks. Includes 460 image resources, 18 UX groups, 404 fragment checks, 32 responsive answer combinations and 67 CTA routes. |
| `npm run test:local-search` | PASS on rerun. 11 service contexts, 66 viewport combinations, 11 scoped accessibility checks and controlled analytics consent and attribution. |
| `npm run test:social` | PASS. 6/6 groups, 75 pages and 76 images. Correct large card, image response and target metadata. |
| `npm run test:faq-sitewide` | PASS. 19/19 groups, original fragment navigation, accordion keyboard states and no-JavaScript content. |
| `npm run test:enquiry-server` | PASS. 12/12 controlled tests of validation, delivery, rate limits and replay. |
| `npm run test:enquiry-browser` | PASS. Contact suite with 15 reported passes and empty errors. Intercepted Web3Forms, legacy and CAPTCHA fixtures, mobile, no-JS, rate limit, timeout, recovery, accepted lead and private drafts. No real enquiry. |
| `npm run test:discovery` | PASS. Seven groups, 20 demo cases and no runtime errors. Reran on final build. |
| `npm run test:browser` | PASS. 43/43, including direct keyboard navigation, all supplied projects, gallery, dialogs, CTA context, intro and motion. Reran on final build. |
| `node scripts/qa-signature-hero.mjs` | PASS after wrapping fix. 17 responsive layouts, four axe scans, 200% text, keyboard, pointer, touch, reduced motion, forced colors and no-JavaScript fallback. |
| `npm run indexnow` | PASS in dry-run mode. The clean state lists all URLs. Nothing submitted. |
| `git diff --check` scoped to the manifest | PASS. No whitespace defects in tracked changes. |

## Additional local evidence

These one-off browser harnesses live in the working repository’s ignored qa-output/islamabad folder. They are separate from the durable regression checks under scripts.

- `node qa-output/islamabad/measure.mjs before` and `node qa-output/islamabad/measure.mjs after` sampled ten routes at two sizes. `node qa-output/islamabad/confirm.mjs confirm` repeated three routes three times per device. See [performance-report.md](performance-report.md).
- `node qa-output/islamabad/view.mjs` decoded all four project images at 320, 390, 768 and 1440px, opened an answer with Enter, followed the scoped CTA and checked the Website option at all four widths. A local download contained the expected readiness checks.
- `node qa-output/islamabad/compare.mjs` took read-only public and final candidate captures, scripts and external requests disabled. Seven content routes × eight widths × two environments gave 112 settled layout checks with HTTP 200, one H1 and no horizontal overflow. Widths were 320, 375, 390, 430, 768, 1024, 1440 and 1920. Captures at 390 and 1440 are under `qa-output/islamabad/visual-review/`, for example `public-390-web-development.png` and `candidate-390-web-development.png`. Hydrated evidence includes `qa-output/islamabad/after/390-projects.png`. The separate comparison avoids intro frames and CSS-loading transients in early screenshots.
- `node qa-output/islamabad/probe.mjs` checked service and image sitemap responses at both origins and saved raw primary HTML separately. Four simulated search agents each received a 200 response and the correct canonical on both versions. Actual crawler traffic remains unknown.
- `node qa-output/islamabad/evidence.mjs` assembled sanitized summaries and ledgers from the three crawls. Final CI had the same 75 HTTP statuses, main text, titles and canonicals as the candidate crawl. The report additionally records the later sitemap probe and repeated lab timings.

## Failed attempts and corrections

1. Initial browser instrumentation used an incorrect planner path and blocked local HEAD requests. The recorded measurements use /plan/ and permit local GET and HEAD. With those corrections, real prefetched Windows segment 404s remained. Added dotted aliases to the Windows export. No browser errors remained across the 20 candidate loads.
2. A local analytics route fixture reported an already-handled response during concurrent suites. The local-search rerun passed with no runtime errors. An early SEO run timed out waiting for network idle on Lumora. Both subsequent full CI runs passed without a relaxed assertion.
3. The discovery smoke test expected visible headings inside closed native details, omitted current sanitized page fields, and counted an older answer set. It now opens the disclosure, checks the exact sanitized fields and uses the published catalogue count. Existing disclosure keyboard and no-JS checks remain active.
4. A separate hero suite reproduced 24px overflow at 390px with 200% text. `node qa-output/islamabad/zoom.mjs` isolated the non-wrapping mobile capability title. Normal wrapping fixed it without changing the base layout. The final build, typecheck, signature hero, browser, discovery and full search checks passed.
5. An early resize probe sampled before the responsive styles settled. The final comparison waits for load, fonts and viewport changes. All 112 settled observations passed.

## Release gates

| Gate | Status | Evidence or limitation |
|---|---|---|
| A — Target | PASS | Single route, personal title, correct H1, scoped CTA and no competing city route. |
| B — Technical SEO | PASS for canonical site | 75/75, all pages reachable, clean canonical, working public access and 404 behavior. Separate www TLS issue requires owner action. |
| C — Factual content | PASS | Visible roles and demo status follow owner-confirmed data. No new claim to an office, prices, awards, client outcomes or guest authorship. |
| D — Entity | PASS | Existing Person, distinct agency, site and brand identifiers. Service explicitly names its provider. |
| E — Product | PASS | Layout, keyboard, accessibility, project navigation, mobile forms and text enlargement checked. |
| F — Privacy | PASS for tested paths | Lead acceptance, deduplication, consent, bounded project fields, sanitized locations and controlled provider tests. Shared JSON-LD serializer escapes less-than characters. |
| G — Build | PASS | Build, TypeScript, full CI and browser retests passed. |
| H — External | NOT VERIFIED / OWNER ACTION REQUIRED | Actual authority, ranking and indexing, legitimate bot logs, third-party account settings, field vitals, profile eligibility and real delivery. |

**Not executed** — hosted preview, production release, external validators, paid rank tracking, real provider messages, account submissions and live configuration changes. **Not applicable** — no package lint script. **Blocked** — public www TLS validation from this environment and authenticated reporting without account access. The release decision applies to the reviewed local candidate.
