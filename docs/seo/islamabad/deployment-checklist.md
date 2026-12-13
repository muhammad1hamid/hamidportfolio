# Release and rollback

**Local candidate only.** No hosted preview, production push, account action or deployment has been authorized under this directive.

## Cut a reviewed release

1. Start from main `ba5ad71999ed7e7dbeb398d57032440d328443d8`. Review the [file manifest](implementation-report.md) and the entire change set. Exclude unrelated edits to the process timeline and any unrelated output or local credentials. The existing ignored out directory in the main checkout contains older pages. Never publish that directory. Build fresh from the approved source tree.
2. Verify package-lock.json, existing npm dependencies and Node compatibility. In clean CI use `npm ci`. Preserve Next.js 16.5 and the current static export. The release simulation used the installed dependency tree. Follow [test-results.md](test-results.md) to reproduce the checks.
3. Review the host configuration against .env.example and the environment table below. Never store a live secret in docs, public assets, browser logs or a release manifest.
4. For an authorized preview use the existing Vercel preview controls. Other preview hosts must set SEO_NOINDEX=true. Keep the preview private and verify disallow, noindex and lack of public submission paths. Do not promote preview-built metadata to production. Review the four project screenshots, CTA and accordions, homepage, About, planner, guide and archive. Use intercepted form providers.
5. Obtain release approval. Use the existing Git and Vercel project workflow. Deploy the approved source revision through the configured production build with vercel.json and api/enquiry.mjs. Retain the previous known-good production deployment ID and source revision. Do not deploy the local archive manually or publish the private reporting directory.

## Environment review

| Setting | Required behavior |
|---|---|
| NEXT_PUBLIC_SITE_URL | Canonical public HTTPS origin https://itshamid.com without a path or port. Check social and structured data URLs. |
| SEO_NOINDEX, VERCEL_ENV, VERCEL_TARGET_ENV | Public only on the approved production target. Keep nonproduction environments private. Check the built response rather than trusting a dashboard setting alone. |
| GOOGLE_SITE_VERIFICATION, BING_SITE_VERIFICATION | Optional verified public tokens. Preserve existing values if assigned. |
| INDEXNOW_KEY | Optional public ownership key, separate from all credentials. No automatic or first-run batch submission. |
| NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY | Existing public contact configuration or verified override. Empty disables the send path. Keep provider CAPTCHA rules. |
| ENQUIRY_ENABLED, ENQUIRY_ORIGIN | Existing planner and agency backend only. Use the approved origin. Never enable incomplete provider settings. |
| TURNSTILE_SITE_KEY, TURNSTILE_SECRET_KEY, UPSTASH_REDIS_REST_URL, UPSTASH_REDIS_REST_TOKEN, ENQUIRY_HMAC_SECRET, RESEND_API_KEY, ENQUIRY_FROM_EMAIL, ENQUIRY_TO_EMAIL | Retain the approved host-only settings for the legacy path. Verify provider configuration and keep server secrets out of the client. |

## After the owner approves and deploys

- Inspect real GET responses for the homepage, target service, Work, project details, Contact, guide and planner. Check slash, index.html, campaign URL and 404 behavior. Verify the www certificate separately before relying on its redirect.
- Repeat `npm run seo:audit` with QA_BASE_URL set to the approved public origin and a new SEO_AUDIT_LABEL. Check status, title, description, H1, index eligibility, canonical, social image, service provider and public image delivery. Verify sitemap entries, image sitemap and both robots groups. Recheck the studio header and API restrictions.
- Use a phone and keyboard. Try the four stories, the Web Experiences card, active Website selection and form validation. Only send a live message with explicit owner authorization and a supervised test endpoint. Verify contact availability, CAPTCHA, duplicate handling, delivery and consent separately.
- Follow the [measurement plan](measurement-plan.md) for Search Console, sitemap, live test, Bing inspection and any authorized submission. Record dates and retain the prior baseline. Keep notifications inactive until separately approved.

## Roll back

If contact routing breaks, public pages become excluded, the canonical changes host, layout becomes unusable or status codes regress, halt promotion and restore the previous known-good Vercel deployment using the owner’s normal release controls. Check whether host environment changes also require restoring approved values. Preserve later user work. For a source rollback use a reviewed revert of only the eventual release commit. Never hard-reset the shared checkout. Repeat HTTP, contact, metadata and policy checks, annotate the incident and compare the recovered source with the retained evidence before retrying.
