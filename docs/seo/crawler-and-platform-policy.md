# Crawler and search-platform policy

Official sources reviewed 10 December 2026. Policy is separate from WAF administration; no firewall, DNS, account or training-permission change is made.

## Current production policy retained

`app/robots.ts` allows public paths and excludes conventional API/admin/auth/internal paths. Explicit groups include Googlebot, Bingbot, OAI-SearchBot, GPTBot, Claude-SearchBot, Claude-User, ClaudeBot and PerplexityBot. The studio is crawlable but deliberately meta/header noindex, outside the sitemap, and local-only. Noindex is not authentication. Private hosting protection is required if private server data is ever added.

| Purpose                  | Current policy / owner choice                                                                                                                                                                                                          |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Google/Bing search       | Public crawling allowed; technical eligibility and real indexing are separate                                                                                                                                                          |
| ChatGPT Search           | OAI-SearchBot allowed. [OpenAI documents](https://developers.openai.com/api/docs/bots) separate search crawling from GPTBot training                                                                                                   |
| Perplexity search        | PerplexityBot permitted under the existing policy. [Perplexity documentation](https://docs.perplexity.ai/docs/resources/perplexity-crawlers) describes its search and user-initiated agents separately                                 |
| User-requested retrieval | ChatGPT-User / Perplexity-User may fetch on a person's request. Robots controls and search inclusion are not interchangeable                                                                                                           |
| AI training              | Existing GPTBot and ClaudeBot groups allow public crawling. Google-Extended has no explicit group. **Retained as-is**; the owner may later approve individual training opt-outs after reviewing provider-specific effects              |
| Preview/staging          | Shared build guard emits noindex metadata, no canonical sitemap entries, restrictive robots and static-host headers; trackers and IndexNow are suppressed. Vercel's platform preview header is an additional layer, not authentication |

The public `llms.txt` already exists as a convenience overview. It is retained, not presented as a ranking requirement or a special AI submission protocol. Google's [current AI search guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) prioritizes useful content and normal technical foundations; no special schema is needed for AI search.

## Authentic crawler checks

The audit's Googlebot/Bing/OAI/Perplexity user-agent probes returned successful homepage HTTP responses. These are **synthetic tests**, not proof that authentic distributed crawlers pass a host's WAF. Owner: inspect actual server/edge logs, compare timestamps/status/challenges and verify source IPs using each provider's current published ranges or documented reverse/forward DNS method. Never grant an unconditional security bypass to an arbitrary UA string.

Primary references: [Google verification](https://developers.google.com/crawling/docs/crawlers-fetchers/verify-google-requests), [OpenAI bots and IP feeds](https://developers.openai.com/api/docs/bots), [Perplexity bots and IP feeds](https://docs.perplexity.ai/docs/resources/perplexity-crawlers). Bing logs should be checked through the real Webmaster Tools crawl diagnostics. Changes require actual evidence of a legitimate block; no speculative WAF relaxation is warranted.

## Search-console readiness

Existing optional public verification values are `GOOGLE_SITE_VERIFICATION` and `BING_SITE_VERIFICATION`. Leave them blank unless genuine values are supplied. DNS-domain verification is an owner action. Tokens do not prove the property is verified; configured analytics IDs do not prove account access.

Google: verify the canonical domain, submit `/sitemap.xml`, inspect priority URLs and Google-selected canonicals, investigate indexing/CWV/security/manual-action reports. Review generative AI eligibility/settings and performance reports **where available in the actual account** under [current Google guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide). Ordinary portfolio/service/blog pages do not qualify for indiscriminate Google Indexing API submission.

Bing: verify/import the canonical site, submit the real sitemap, inspect URLs/crawl diagnostics and Search Performance. The official [AI Performance introduction](https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/) distinguishes sampled grounding queries and citation activity from rankings. [Topics Portfolio beta](https://blogs.bing.com/webmaster/2026/10/introducing-topics-portfolio-beta-in-ai-performance/) depends on sufficient site data; inspect topics/opportunities if actually offered. No dashboard or citation result is fabricated here.

## Optional IndexNow

`npm run indexnow` is a dry run. Explicit `--submit`, a genuine configured public key, a matching **deployed** ownership file and live exact-byte content verification are required for notification. The updated digest tracks meaningful metadata/main content/schema rather than unrelated Next build IDs. State format v2 requires a one-time initial baseline; retain the state file privately between authorized submissions. Removed URLs are checked before notification. Network/provider failures do not advance state or block a normal build. IndexNow is not Google submission or an indexing guarantee; see [the protocol](https://www.indexnow.org/documentation).

## Genuine external authority actions

Hamid's verified personal LinkedIn/Instagram belong to the Person; the owner-confirmed ElevateX site belongs to the agency. Owner: review actual profile naming, biography and canonical website link for consistency. Add permitted project credits, useful technical contributions, open-source work or an original expert resource where relevant. Obtain permission for any client/partner reference. No outreach message, paid listing, backlink purchase, fake review, link exchange scheme or automatic external-profile edit is authorized or performed.

For Islamabad, the owner confirms in-person client meetings by arrangement. No staffed office, public address, opening hours or Business Profile is verified. Confirm the actual customer-facing/service-area arrangement against current Google rules before choosing a profile type. Do not turn a service market into invented office schema or duplicate location pages.
