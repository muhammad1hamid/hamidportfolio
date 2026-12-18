# PDF recommendations: implementation plan

Approved 18 December 2026. Source: the completed BeyondSEO audit, pages 3, 15–16 and 18. Baseline source revision: `66966e1f14ee5a2544dc2b5779918b56467dc30d`.

Goal: make service decisions and enquiry routes clearer, preserve the existing charcoal/orange design and center-aligned editorial content, and make delivery evidence inspectable. The source audit inspected 19 of 75 sitemap members; it did not establish rankings, actual indexing, AI citations or inbox delivery.

Estimated implementation effort: 2–4 hours including local production, interaction and accessibility checks. Owner-account exports and actual inbox reconciliation have separate access dependencies; there is no ranking or traffic deadline.

| Order | Audit actions | Implementation                                                                                                                                                                                                          | Acceptance                                                                                                                                                                                                                               |
| ----- | ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1     | MEAS-01       | Verify existing consent-gated analytics and the distinction between intent, provider acceptance and received qualified enquiries. Retain the current GA4/GTM property. Record an account baseline worksheet privately.  | No analytics before opt-in; withdrawal prevents events; no private visitor text in events; no lead event for clicks, errors or replayed receipts. Account exports remain explicitly unverified until supplied through authorized access. |
| 2     | AGENCY-01     | Make the primary agency CTA and enquiry heading identify WhatsApp when the protected website form is unavailable. Preserve the configured-form path and the existing enquiry anchor.                                    | The label names the actual route before activation; the fallback opens an editable WhatsApp draft. No automatic message or unsupported delivery claim.                                                                                   |
| 3     | UX-01         | Shorten the first consent layer; move tool explanations and privacy links into a native disclosure. Keep equally clear allow/decline buttons, customize controls and settings access.                                   | Test 320, 390 and 1440px; 44px controls, no overflow, keyboard access, persistence and a smaller initial panel.                                                                                                                          |
| 4     | AE-02/03/04   | Identify provider, offer and service market near the Growth Engine opening. Replace the repeated workstream/output table with a compact engagement summary. Add linked outcome-to-service guidance on the Services hub. | One main description/output per workstream; preserve section IDs, FAQs, engagement details, exclusions, timeline/price factors and evidence limits. Check mobile wrapping.                                                               |
| 5     | AE-01         | Link dated audit and controlled-test records beside the relevant Growth Engine, web-development and workflow-automation decisions. Publish sanitized public evidence only.                                              | Actual date, method, attribution, source and limits are inspectable; demos remain distinct from measured client outcomes. Old evidence retains its original dates and scope.                                                             |

## Verification and release

1. Preserve the tracked baseline and unrelated untracked files.
2. Build the production export and run type checks.
3. Run focused agency, consent/analytics and audit-priority checks; inspect screenshots on mobile and desktop.
4. Run the existing search checks for metadata, schema, image alternatives and internal fragment targets.
5. Record passed, failed and access-dependent checks separately. Publish using the existing repository workflow after checks pass; verify changed public pages separately from local results.

## Measurement dependencies

The site already declares analytics. Do not create another property, mark clicks as qualified leads, or call unconnected accounts broken. Owner Search Console exports, GA4 ingestion/key-event settings, actual received messages and field performance are not available through the current connected tools. The private baseline worksheet must retain unknowns until these are inspected. Any lab performance report describes one controlled run, not real-user Core Web Vitals.

## Progress

- The approved website changes are implemented and locally verified on 18 December 2026.
- The owner explicitly deferred the private account baseline: “Account baseline baad mein; website changes abhi complete karo.” Existing account identifiers are retained.
- The existing Google tag owns page views. The duplicate React page-view event has been removed. Controlled transport verifies one view per tested navigation; the app's bounded contact source/service context is distinguished from private visitor data.
- Agency intake, concise service decisions and dated evidence links are implemented. The first consent layer is about 166px high at 390px and 185px at 320px; both choices retain 44px targets and equal prominence.
- Verification exposed a Labs button-skin conflict with the shared FAQ. The FAQ now owns its trigger styles and passes the full-site contrast check.

| Verification                               | Result                                                                                                                                                      |
| ------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Production build / TypeScript / SEO export | Passed; 81 generated routes and 75 canonical public pages                                                                                                   |
| Integrated search suite                    | Passed; 75-page metadata/accessibility checks, connected schema, 404 internal fragments and the existing interaction/layout regressions                     |
| Image audit                                | Passed; 282 rendered image uses, 207 informative alternatives, 75 intentional empty alternatives, 466 checked assets; 132 informative image-sitemap entries |
| Agency checks                              | 9/9 passed, including no-JavaScript contact, full-motion navigation, eight widths and keyboard FAQ                                                          |
| Focused audit-priority checks              | 5/5 groups passed, 20 page/viewport layouts, consent at 320/390/1440px and zero scoped Axe violations                                                       |
| Analytics transport                        | 10 checks passed; collection requests intercepted locally, no test traffic recorded in the property                                                         |
| Enquiry endpoint                           | 12 controlled checks passed; fixture providers, no live enquiry or inbox test                                                                               |
| UI component review                        | No errors or warnings across four reviewed files; existing palette/fallback color suggestions reviewed                                                      |
| Growth Engine mobile Lighthouse            | 100/100 in performance, accessibility, best practices and SEO in one local lab run; LCP 1.2s, speed index 2.4s, TBT 40ms and CLS 0                          |

Lighthouse 13.9.0 used a 412×823 emulated mobile viewport, simulated mobile throttling and an isolated Chrome session against the production preview. The observation window was extended by six seconds after FCP/load so the final screenshot contains the actual page after its existing entrance. The earlier intro-only run is retained separately and is not the reported page baseline. Local preview marketing analytics are suppressed by the canonical-origin guard. This lab result is separate from production visitor performance, actual indexing and search outcomes.

The code and evidence are released through the existing main-branch workflow. The private implementation ledger records the exact commit, push and fresh live verification. No new articles, service URLs, accounts, tracking properties or monitoring schedules were created.

## Design and measurement references

- The compact disclosure pattern was reviewed against [21st.dev's Cookie Consent Toast](https://21st.dev/@paceui/components/marketing-cookie-consent-3). The implementation retains the existing native controls, brand palette and independent tool choices; no component-library dependencies were added.
- [Google's SPA measurement guidance](https://developers.google.com/analytics/devguides/collection/ga4/single-page-applications) informed the single-owner page-view check. Public tag transport and private property ingestion are separate checks.
