# Search and enquiry measurement

No authenticated account exports or verified current ranks were available. Blank result cells mean unknown. The 10 queries and 25 prompts are a fixed observation list. Preserve a copy before each run. Create an owner-only evidence folder with dates, device, region, tool configuration and redacted screenshots. Avoid customer details.

## Before release and after approval

1. Confirm control of the canonical domain and any existing Google Search Console verification. The app already accepts GOOGLE_SITE_VERIFICATION and BING_SITE_VERIFICATION. Preserve any owner tokens. Export the last 28 complete days and the previous comparable 28 days, or label the earliest available window after release. Document the deployment timestamp separately in Asia/Karachi.
2. In Search Console Performance, filter page exactly to https://itshamid.com/web-development/ and query exactly to “best web developer in Islamabad”. Separately use the candidate regex below. Inspect matches before saving it. Repeat with the page filter removed to identify which URL actually received each query.
3. Split Pakistan and other countries, desktop and mobile, branded queries involving Hamid, itshamid and ElevateX, international non-branded web work, agency and Growth queries. Preserve existing valuable unrelated segments. Record impressions, clicks, CTR, average position, page, country, device and period. Sparse or withheld rows stay unknown. Search Console country and average position cannot establish a fixed Islamabad result.
4. After a production release use [URL Inspection](https://support.google.com/webmasters/answer/7576553) on the canonical, inspect the rendered HTML, fetch status, crawl permission, indexing eligibility and user-selected versus Google-selected canonical. Run the live test, submit https://itshamid.com/sitemap.xml if needed, [request a recrawl](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl) once for the materially changed service and log the date. Recheck coverage and later performance. No repeated submission or ordinary-service use of the Indexing API.
5. Review available [Google AI reporting](https://developers.google.com/search/blog/2026/12/search-generative-ai-insights) and inclusion controls where the property exposes them. Record reporting surface, segment and availability. Do not combine overlapping Web and AI totals. Follow [Google’s AI guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide).

```text
(?i)(islamabad.*(web|website|freelance|developer)|(web|website|freelance|developer).*islamabad)
```

Private performance export header

```csv
period_start,period_end,property,search_type,segment,query,landing_url,country,device,impressions,clicks,ctr,average_position,notes
```

## Bing and change notification

Verify the matching site in Bing Webmaster Tools with the existing configuration or authorized import. Submit the canonical sitemap, inspect the primary URL, check crawl errors and search performance and log any policy exclusions. Review [Bing AI Performance](https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview) when available. Log cited pages, citation counts, grounding queries, reporting period and Topics Portfolio where exposed. A citation does not imply an endorsement.

The current IndexNow script fingerprints page content and preserves a per-origin state locally. The offline command `npm run indexnow` only prints its candidate list. A fresh state lists every page. Do not submit that list as a delta. Recover the prior verified state, compare genuine additions, changes and removals, and deduplicate. Only after separate approval, configure INDEXNOW_KEY, build and deploy the matching public key file, check the origin, live byte match and deleted URLs, then follow [IndexNow verification](https://www.indexnow.org/documentation). Save state after success. Pause on mismatch or outage. This process runs outside the application and provides no Google submission or indexing guarantee.

## Sampling protocol

Use [rank-tracker.csv](rank-tracker.csv) weekly with a permitted location-configured tracker or a documented manual search. Keep Pakistan, Islamabad, language, device, search mode and login state consistent. Record per-engine organic position and exact result URL separately from ads, directory visibility, Maps/local pack and an AI Overview. If absent, document the depth examined in notes. Never enter a zero as a rank.

Use [ai-visibility-tracker.csv](ai-visibility-tracker.csv) at baseline and about every 30 days for available Google AI surfaces, Bing/Copilot, ChatGPT Search, Perplexity and other supported search modes. Start fresh sessions without personalization where possible. Record the actual platform, model or search mode, region, memory state and dated evidence. Keep original wording and log unavailability explicitly. Review the first 20 non-branded prompts separately from the five identity prompts. Evaluate industry prompts only against actual capabilities.

Compute mention, explicit recommendation and direct itshamid.com citation rates separately over eligible completed answers per platform. Track correct identity among named answers, correct destination among citations, competitor names and factual errors. Store denominators and response availability. Compare consented AI referral landings separately because zero-click citations may be invisible to analytics.

## Decisions at 28, 60 and 90 days

| Observation | Next diagnostic |
|---|---|
| A. No impressions | Check index coverage, exact canonical, discovery links, crawl history, demand and suppressed query data. |
| B. Impressions with low positions | Check actual intents, matching work, missing first-hand evidence and credible external references. |
| C. Low CTR | Segment by position, device, search layout and competing offers before testing title or snippet. |
| D. Other URL wins | Compare page/query pairs and internal anchors. Preserve useful pages until overlap is demonstrated. |
| E. Traffic without qualified enquiries | Try the mobile contact path, review task fit, test failures and match leads to business outcomes privately. |
| F. Citations without recommendation | Review service fit, third-party corroboration, identity and geographic evidence. |
| G. International decline | Compare non-Pakistan pre/post cohorts and seasonal patterns. Restore lost broader context where supported. |

Use aggregate counts of accepted forms, qualified enquiries, real WhatsApp conversations, proposals and won projects. Reconcile duplicates privately. Keep clicks separate. Record the hypothesis, owner, single change and comparison date before an experiment. Avoid day-to-day edits based on small samples.
