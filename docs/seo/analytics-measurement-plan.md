# Analytics and enquiry measurement

10 December 2026. Existing property/container retained: GA4 `G-BXP2WE495G`, GTM `GTM-KF5WH37L`. No new tracker, cookie, event alias or parallel Google script is added. Account ingestion/configuration is not independently verified. Tests use intercepted transport and fixture outcomes, never a real enquiry to the inbox.

## Existing implementation contract

18 December follow-up: intercepted Google transport exposed a duplicate client-navigation page view from the Google tag's history measurement and the React route handler. The React handler now updates sanitized page context without emitting another `page_view`; the existing Google tag owns page-view collection. Re-run `node scripts/qa-analytics.mjs` against a production preview after any GTM history-measurement change. Collection requests are fulfilled locally by the test, so this does not verify account ingestion or record test traffic. Reference: [Google's single-page application measurement guide](https://developers.google.com/analytics/devguides/collection/ga4/single-page-applications).

`app/layout.tsx` defaults Google storage consent to denied and loads one GTM container after opt-in on the canonical origin. `components/seo/Analytics.tsx` handles client navigation and delegated intent actions; `data/google-analytics.ts` supplies consent-gated events. Existing Clarity preferences and Ahrefs remain; the local studio excludes marketing analytics. The new preview build policy suppresses the marketing bootstrap on private exports. Google consent withdrawal stops custom event transmission and prospective metric reporting.

| Existing event                      | Trigger / safe parameters                                                                          | Reporting meaning                                                                          |
| ----------------------------------- | -------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| `lead_form_start`                   | First meaningful contact-composer interaction; bounded context                                     | Form engagement, not delivery                                                              |
| `start_agency_enquiry`              | Agency form start; known agency context                                                            | Partner intent, not a contract                                                             |
| `contact_cta_click`                 | Actual internal contact action; bounded `source_page`, `service_category`, `intent`                | Contact-route intent                                                                       |
| `click_agency_cta`                  | Delegated known agency placement and destination                                                   | Agency journey step                                                                        |
| `project_open`, `open_live_preview` | One delegated project entry action; registered slug, entry and destination                         | Proof interaction, not a case outcome                                                      |
| `contact_click`                     | Direct link; `method=email/phone/whatsapp`, bounded context                                        | Contact intent. An opened WhatsApp draft is not a received message                         |
| `form_error`                        | Actual validation/provider error; bounded error category                                           | Recovery diagnostic; no field value/message                                                |
| `generate_lead`                     | Accepted enquiry outcome; safe topic/service/source context                                        | Accepted submission only. No success event on invalid, failed, pending or duplicate replay |
| `ai_referral_landing`               | Once after consent when a recognized initial referrer/tag exists; bounded `ai_source`, `ai_signal` | Arrival evidence, not proof of a source citation                                           |
| `page_view`                         | Existing Google tag for the initial load and history navigation; React updates context only        | Verify one view per navigation after any published GTM configuration change                |
| `web_vital`                         | Next native observer after consent; in-memory observation deduplication                            | Prospective performance measurement, not an already-established p75 result                 |

Additional existing hero, Growth, service and WhatsApp placement events remain diagnostic. Choose **one** canonical contact-intent event in reporting; do not sum `contact_whatsapp_click`, `contact_click`, `click_whatsapp` and a Growth CTA event as four different people or leads. A standalone `case_study_view` or renamed `contact_form_start` is unnecessary alongside current route/project events. This preserves historical continuity and avoids duplicate instrumentation.

## Privacy and attribution

Custom events default to origin + path, without arbitrary query strings or fragments. Initial GTM context and agency navigation keep only the existing allowlisted campaign values; keep that list bounded. Do not send names, emails, phone numbers, free-text enquiry content, WhatsApp message text or raw referrer paths. Review the **published GTM container** for custom variables/automatic form or outbound settings, and configure native GA4 data redaction; repository tests cannot inspect private account rules.

The 18 December transport check also observed the automatic history event retaining the app-generated `source=home` contact context. That is a bounded enum, not visitor form text. Tests allow only the existing source/service enums on this journey. Global arbitrary-URL redaction and private GTM/GA4 settings are not claimed as verified; account-side review and the 90-day baseline were deferred by the owner on 18 December.

`data/referral-source.ts` recognizes relevant HTTPS ChatGPT, Perplexity, Copilot, Gemini and Claude hosts and the exact single `utm_source=chatgpt.com` signal. Referrer stripping, apps, copied links, cross-device journeys, consent denial and a forged/self-added tag all limit attribution. Report recognized signals separately from qualified enquiries and sampled platform citations. Direct/unattributed traffic stays unknown. No additional source question is added to the existing concise form.

For campaigns use only documented source/medium/campaign combinations in `agencyCampaignTags`; do not put a person's email or project text into UTMs. A tracking query never changes the canonical page. Read native channel/session attribution in GA4 before extending this allowlist for a real campaign.

## Owner verification and reporting

1. Inspect the existing Google tag, destination and container publication in GTM. With Tag Assistant, test denied → granted → withdrawn consent and reload. Confirm one container, one initial page view and one event per intended action. Keep history/automatic form settings from duplicating application events.
2. In GA4 DebugView/Realtime, verify clean payloads and bounded event dimensions. Use a controlled owner test through normal CAPTCHA **only when the owner chooses to send it**; confirm acceptance and actual inbox receipt separately. Automated fixtures do not establish Gmail receipt.
3. Treat `generate_lead` as the accepted-enquiry key event if suitable; other clicks, demos and downloads remain secondary actions. Define a qualified lead privately by project fit, service need and an actual response. Do not upload enquiry identities or messages to analytics.
4. Build an Exploration by landing page, source/medium, service intent and accepted submission. Compare actual qualified-enquiry counts separately; do not divide different populations or incompatible windows without explaining the limitation.
5. For Web Vitals use `metric_name`, `metric_value`, `metric_delta`, `metric_rating`, `navigation_type`, page path and dates. LCP/INP/FCP/TTFB are milliseconds; CLS is unitless. The ordinary GA `value` scales CLS by 1000, so aggregate the raw metric field with the correct filter/units. An average is not p75. Compare consented measurements with Search Console/CrUX when enough real traffic exists. See [web.dev measurement guidance](https://web.dev/articles/vitals).
6. Export comparable 28/90-day GSC/Bing/GA4 windows with country/device/search-type filters recorded. Track branded and non-branded queries separately. Never translate a source mention, audit score or click into a revenue claim.

Actual tested fixture commands and remaining account dependencies are recorded in [the implementation report](implementation-report.md). No production analytics-account setting is changed by this release.
