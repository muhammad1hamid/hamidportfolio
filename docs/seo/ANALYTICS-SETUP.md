# Measurement setup and definitions

Existing public identifiers: GTM-KF5WH37L and GA4 G-BXP2WE495G. The canonical-origin bootstrap loads one GTM container after Google analytics consent. Do not add a parallel GA4 script or duplicate the existing Google tag. Clarity and Ahrefs integrations are retained; the Labs studio excludes marketing analytics.

The original bootstrap only sanitised the initial location on the agency page. It now sets a clean page location before loading GTM on every public route, retaining only known campaign values (including the documented business-profile campaign). Custom events likewise default to the public path and origin-only referrer. This closes the verified code path through which arbitrary URL parameters could otherwise reach the tag’s automatic context. Existing agency campaign rules and explicit safe event overrides are retained.

## Implemented event contract

| Event | Meaning | Source / limitations |
| --- | --- | --- |
| generate_lead | Provider-accepted enquiry | Existing delivery code; fixture success is not inbox receipt. Inspect owner Gmail and GA4 for production verification. |
| contact_click, method=whatsapp | WhatsApp intent | Existing delegated click handler. Growth/agency have additional placement events; choose one reporting definition. |
| contact_click, method=email or phone | Direct email/phone intent | Added once in the same delegated handler, opt-in only. Destination address, phone and message are omitted. |
| contact_cta_click | Internal route to contact | Existing safe service/source values. |
| ai_referral_landing | Recognised arrival signal | Existing consented category signal, not guaranteed attribution or an AI citation. |
| web_vital | Aggregate performance observation | Added with the installed Next useReportWebVitals hook; lazy load after opt-in, suppress callbacks after withdrawal. |
| consultation_booking | Not implemented | No verified calendar provider or confirmed appointment event; “Arrange a call” remains a request. |

For web_vital: metric_name is LCP/INP/CLS/FCP/TTFB; metric_value is milliseconds except raw unitless CLS; metric_delta uses the same unit. value is the rounded metric, with CLS multiplied by 1000 for GA4’s standard value field. metric_rating and navigation_type are bounded labels. page_path and page_location exclude queries/fragments. No attribution object, element text, form content, persistent visitor ID or raw referring URL is sent. Metric callbacks are deduplicated by their in-memory observation identity. These measurements become available prospectively and cover only consented, supported visits.

## Account configuration

1. In GTM, inspect the existing Google tag and its GA4 destination. Use Preview / Tag Assistant on the canonical domain after opting in. Verify one configuration, correct destination, page navigation and no duplicates. Inspect automatic outbound/form measurement and disable any duplicate lead definition.
2. In GA4 DebugView/Realtime, trigger one controlled contact click. Compare denied versus granted consent. The code’s local tests stub transport; they do not prove GA4 property ingestion.
3. Mark generate_lead as the accepted-enquiry key event if appropriate. Do not mark contact_click, preview opening, planner downloads or web_vital as received leads.
4. Register event-scoped dimensions metric_name, metric_rating and navigation_type if needed. Register metric_value/metric_delta as custom numeric metrics with an agreed unit/report filter; never combine unitless CLS with milliseconds. Retain existing ai_source/ai_signal dimensions.
5. Build a performance Exploration by metric_name and page path; use raw metric_value, units and dates explicitly. Field p75 requires a suitable dataset and aggregation; an event average is not p75. Compare against Search Console CWV/CrUX when available.
6. Keep GSC Search performance and Bing query exports in private storage. For a comparable 28-day period record clicks, impressions, CTR, average position, country and device. Exclude branded terms explicitly using Hamid, itshamid and ElevateX variants. Average position is not a stable rank.
7. A top-3/10/20/50 count is the number of observed query rows in that position bucket for that property/filter/window, not a complete keyword universe. Count indexed priority URLs using URL Inspection evidence, not sitemap size.
8. Qualified organic leads need owner review against a defined fit criterion. Divide qualified organic enquiries by consented organic sessions only with clearly compatible attribution windows; record unknown and self-reported sources separately. Do not send inbox identities to analytics.

Search-console property verification, native GA4 data redaction, GTM publication, Bing import, Google Business Profile reporting and actual provider delivery remain owner actions. No credentials were requested or written into the repository.
