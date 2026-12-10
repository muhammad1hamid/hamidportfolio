# Release and owner checklist

This task is built and tested locally. The supplied brief says **“Do not deploy automatically.”** No push, merge, production deployment, DNS change, WAF rule, external profile edit, platform submission or paid action has been performed. The existing live site remains on `cd706f1a5bcacf7e78361e3540e8a9f0429b7c3d`.

## Before an authorized release

- Review [the implementation report](implementation-report.md), task file manifest and local preview `http://127.0.0.1:3019/`. Commit only this task's explicit files; leave the four existing process/timeline changes and untracked artwork/output out of the release.
- Run the normal production lifecycle and required checks from the task-only source. Final exports must use `NEXT_PUBLIC_SITE_URL=https://itshamid.com`, `SEO_NOINDEX=false` and the correct production deployment environment. **Do not promote the preview noindex artifact**; rebuild from source for the intended production environment.
- Preserve actual Web3Forms/contact destinations and existing analytics IDs. Do not print private environment values in CI or reports. `GOOGLE_SITE_VERIFICATION`/`BING_SITE_VERIFICATION` are optional real public verification strings; no token was invented. `INDEXNOW_KEY` remains optional and inactive without configuration/explicit submission.
- Non-Vercel staging requires `SEO_NOINDEX=true` and appropriate host protection. Vercel preview/custom targets automatically get the additional source guard. A noindex page is not a place to store confidential server data without authentication.

## P1 — Existing www HTTPS problem

Direct probes on 10 December 2026: apex HTTP permanently redirects to `https://itshamid.com/` (200); `https://www.itshamid.com/` fails certificate hostname validation (`ERR_TLS_CERT_ALTNAME_INVALID`). HTTP www redirects into that failing HTTPS endpoint. Evidence: `qa-output/seo-engineering/host-redirects.json`.

Owner: in the actual hosting project, inspect domain ownership/status for `www.itshamid.com`, its DNS target and issued certificate. Configure the verified alias to redirect to the canonical apex only after the www endpoint has valid TLS. Use the provider's indicated DNS records; no record values are guessed here. Retest both HTTPS hosts and redirect chains from an independent client. Do not suppress certificate verification or treat a canonical tag as a TLS repair. This infrastructure fix requires separate authorization/account access.

## Immediately after an authorized deployment

1. Check home, all main services, Work, Lumora, RealNet, ElevateX, a guide, an insight, Contact and the noindex studio against actual HTTP responses. Confirm final titles/canonicals/indexability, loading and contact context. Check the existing ivory dartboard CTA on phone and desktop.
2. Confirm `/robots.txt` retains the owner's search/training policy; `/sitemap.xml` lists 69 canonical pages without priority/changefreq; dates remain evidence-backed. Verify normal production HTML lacks accidental noindex; studio retains noindex and is not in the sitemap.
3. Test missing root/work/article URLs return real 404; slash and filename aliases redirect permanently without loops; tracking parameters do not change canonical URLs. Verify the www certificate issue separately.
4. Run `QA_BASE_URL=https://itshamid.com npm run seo:audit` using the appropriate syntax for the shell. This is read-only. Save actual deployment/time and results; a local pass is not a live release check. Compare screenshots and Work reduced-motion geometry.
5. In the owner's account, send **one deliberately chosen** normal Contact test through CAPTCHA and confirm receipt at the existing inbox. Check the accepted outcome, reply details and spam. No automatic test here sends real email. The agency/planner backend has its separate readiness requirements.
6. Review consent denied/granted/withdrawn behavior and one actual accepted lead in the existing GTM/GA4 accounts. Ensure neither auto form tracking nor history tracking doubles application events. Follow [the analytics plan](analytics-measurement-plan.md).

## Search accounts and indexing

- Google: verify the actual domain property via genuine DNS or supplied meta token; submit the canonical sitemap once; inspect home, web/AI services, Growth and sample project/article URLs. Save Google-selected canonical, crawl/indexing state and any blocks. Check indexing, security/manual actions and CWV reports. Review current generative-AI settings/reports **where offered by the real account**, not assumed from a public crawl.
- Bing: verify/import the real property, submit sitemap, inspect URLs/crawl diagnostics/Search Performance, then AI Performance/citations/grounding queries and Topics Portfolio if sufficient data makes it available. No actual dashboard data has been retrieved here.
- Save real structured-data tool outputs for representative pages. Local graph integrity, Schema.org semantics and Google feature eligibility are different checks.
- IndexNow: optional; configure a genuine public key, rebuild/deploy, inspect dry-run changed/deleted URLs and obtain explicit authorization before `--submit`. State v2 may initially include all pages once. Preserve state privately; provider acceptance is not indexing or Google submission.

## Days 7 / 30 / 60 / 90

Use comparable date windows and country/device filters to review index coverage, non-branded queries, consented enquiry paths and qualified leads. Gather real field CWV/INP and test the existing intro/3D experience on representative phones before planning a motion optimization. The 90+ mobile Lighthouse goal remains open for those two normal-motion pages.

Use the [40-query tracker](ai-visibility-tracker.csv) with [repeatable platform conditions](ai-visibility-method.md); mentions, citations and referral evidence stay separate. Review the [editorial queue](editorial-roadmap.md) against actual gaps. Approve evidence and copy before publishing any draft. Review personal/agency external identity only on actual controlled profiles. Verify local-business eligibility/arrangements before a GBP action; no address/hours/listing is invented.

## Rollback

This is a static-source release with no database migration, destructive operation or provider-destination change. After deployment authorization, retain the previous known-good production deployment for rollback. Revert only the explicit task changes or promote the previously authorized production build; do not overwrite unrelated work. Rebuild if changing the source policy, as indexability/metadata are baked into the export. Inspect production robots/noindex/sitemap/contact actions after rollback. Do not resend IndexNow automatically or modify DNS as part of a code rollback.
