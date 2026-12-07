# Technical SEO audit

Observed 7 December 2026, baseline commit cbc080b. Framework: installed Next.js 16.5.0 App Router, React 19, TypeScript, static export on Vercel, trailing-slash URLs. The local baseline is the previously verified production export on port 3012. The live origin was verified at the end of the preceding release; this task’s fresh crawl is explicitly local.

## Confirmed foundation

| Check | Baseline observation | Action |
| --- | --- | --- |
| Canonical inventory | 69 unique sitemap URLs, all HTTP 200 | Retain route architecture. |
| Titles/descriptions | All 69 present and unique | Improve eleven service descriptions for commercial/local intent. |
| Canonical/noindex | Self canonical and indexable public routes | Retain; private studio remains noindex and outside sitemap. |
| Internal destinations | 121 linked same-site paths resolve | Retain and add contextual evidence links. |
| Missing routes | Two invented paths return real 404 | Retain, no soft-404 fix needed. |
| Search access | Public Googlebot/Bingbot/OAI-SearchBot rules; public images allowed | Preserve exact robots rules, including training-bot policy. |
| Rendering | Public text and real H1 in server HTML; same H1 after hydration on five priority routes | Extend server-rendered service content. |
| Entities | Stable Person, practice Organization, agency Organization, WebSite and page IDs | Add factual Islamabad service area and enquiry email to the practice; keep Country home location. |
| Metadata/social | Existing reusable pageMeta and versioned real previews | Retain images and IDs. No decorative schema for a score. |

## Baseline rendering samples

Counts below use main.innerText in Chrome with JavaScript disabled versus hydrated at 390px; they are observations, not target word counts. Interactive FAQ and navigation visibility can change counted text.

| Route | No-JS visible words | Hydrated visible words | H1 |
| --- | ---: | ---: | --- |
| / | 978 | 1015 | Build. Grow. Automate. |
| /web-development/ | 582 | 593 | Web Development in Pakistan for Businesses |
| /ai-automation/ | 518 | 526 | AI Automation for Business Workflows in Pakistan |
| /growth/ | 1852 | 1742 | Get found. Get understood. Give people a reason to choose you. |
| /contact/ | 308 | 308 | Have an idea?Let’s make it real. |

No duplicated homepage H1 or missing server body was reproduced. Scanner text-to-HTML ratios and skipped checks are not treated as defects. No generic homepage paragraphs were added to chase a count.

## Verified gaps addressed

- Existing service pages had limited Islamabad-specific delivery and buying guidance. Each now contains its own questions, scope factors and evidence destinations on the same URL.
- Email/phone intent links lacked the existing WhatsApp-style consented contact event. They now emit a method-only contact_click without the address, number or message.
- No first-party Core Web Vitals reporting path existed. A lazy Next web-vitals reporter now loads only after Google analytics opt-in and emits aggregate metrics; studio and private paths are excluded.
- Initial Google tag context only removed arbitrary query values on the agency route. The existing sanitisation now covers all public routes before GTM loads, and custom events default to a safe path/referrer. Only known campaign values survive in native location context.
- README counts and motion statements were stale. Current inventory and operations documentation replace them.
- The first Lighthouse diagnostic observed the 1100px portrait being used for a roughly 770px raster requirement, and a late main-font swap contributed to service-heading shifts. A 960px portrait candidate and a preload of the exact existing Manrope file address these findings without changing appearance. The font license is retained. Final measurements, including variation, are recorded separately.

## Unresolved checks

Actual Google/Bing indexing, canonical selection, manual actions, branded/non-branded impressions, crawl logs and field p75 require owner accounts or provider evidence. Local status/metadata tests do not establish these facts. External source sites and consumer AI responses were not bulk-scraped. See [testing](TESTING-REPORT.md) and [manual actions](MANUAL-ACTIONS.md).
