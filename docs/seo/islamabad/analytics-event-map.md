# Contact measurement and privacy

The existing consent-gated site events and Google tag dispatcher remain in use. No new property, tag loader or duplicate aliases. Names below are the actual implementation, so dashboards should map these events instead of emitting the same action twice.

| Business action | Actual event and trigger | Safe context | Verification and use |
|---|---|---|---|
| Project CTA | contact_cta_click when a scoped same-origin contact link is activated | source_page, service_category, intent, page_path | Inspect a Website CTA in the consented event stream. Count intent only. |
| WhatsApp | contact_click with method whatsapp. contact_whatsapp_click is the internal action. click_whatsapp is also used in agency and Growth contexts | method, context, discovery_source or bounded service | Use one series for click volume. The controlled popup checks the destination. Never add the three counters or infer delivery. |
| Form starts | lead_form_start or start_agency_enquiry on interaction | source_page, service_category, intent, optional agency flag | Check one event per category, reject focus-only or duplicate counts in DebugView. |
| Accepted form | generate_lead after provider acceptance | Same bounded service context and supported referral signal | Web3Forms requires HTTP 200 and true success. The API flow requires a matching receipt, accepted state and new 201. A 200 replay updates the UI without another lead. Exercise rejected responses, timeout and replay with fixtures. |
| Portfolio evidence | project_open on screen/story actions and open_live_preview for an external preview | project_slug, entry_section, destination | New web_development_evidence entry is allowlisted. Check the four story links separately from screen dialogs. |
| Agency interest | click_agency_cta for recognized agency placements | cta_location, destination | Compare to actual agency enquiries. A contact click can also exist on the journey. |
| Planner use | brief_download on local file creation | Page path | A download is a planning action. No brief fields need to leave the device. |

## Checks before interpreting results

The analytics component reads typed service and project identifiers. It uses origin and path, strips queries from ordinary page locations, and limits the agency campaign values to an allowlist. The container bootstrap has its own supported campaign cleaning. Lead events drop the referrer. Inspect the real tag configuration and automated form tracking separately before enabling any additional collection. Do not send query strings, free text, form values, destination phone numbers, email addresses, file contents, names or customer identifiers into events.

The local-search tests exercise consent off, on and revoked, cleaned location, a single container instance, direct-link events and Web Vitals. The discovery suite uses a mocked event sink and WhatsApp destination. Contact tests intercept providers and CAPTCHA. No actual messages or paid events were sent. A controlled successful submission means provider acceptance. Human qualification, inbox receipt and paid work require separate owner evidence.

Owner verification should use a consented preview and DebugView to inspect parameters and compare one test journey to one acceptance. Check enhanced measurement and GTM triggers for duplicate events, consent denial, tag firing and retention. Check [GA4 DebugView](https://support.google.com/analytics/answer/7201382) only with authorized property access.
