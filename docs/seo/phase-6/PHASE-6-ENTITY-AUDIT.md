# Entity and proof audit

## Existing factual graph retained

| Node                                    | Verified meaning / relationships                                                                                                                                                                   |
| --------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `https://itshamid.com/#person`          | Muhammad Hamid; alternate Hamid; existing portrait and professional role. Pakistan homeLocation, owner-supplied LinkedIn/Instagram, worksFor the independent practice.                             |
| `https://itshamid.com/#organization`    | Hamid's independent practice. Founder is the Person; actual contactPoint, logo and description already exist. Islamabad service area does not imply an address.                                    |
| `https://elevatexlab.org/#organization` | Separate owner-confirmed official agency, ElevateX / ElevateX Lab; founder references the same Person. The minimal external node is intentional, not a second fictional staffed portfolio company. |
| `https://itshamid.com/#website`         | Website published by the practice; no SearchAction without a real site-search feature.                                                                                                             |
| Canonical page `#webpage`               | URL/name/description, website membership and primary image. Service/article/project subjects are reused through existing IDs.                                                                      |

Personal social profiles identify the Person, not an invented Organization profile. Optional agency address, sameAs and contact fields are omitted when unverified. No degrees, experience years, office, coordinates, awards, review ratings or pricing offers were added for scanner completeness.

## Phase 6 relationship changes

- WebPage now has `about` pointing to its existing `mainEntity` where declared, otherwise the independent practice.
- BreadcrumbList now has the page's canonical `#breadcrumb` identity. WebPage references it on pages that actually render breadcrumbs. Home and Contact do not claim a missing breadcrumb.
- The Automation Architect WebPage now references its existing WebApplication. Its local planning/simulation limitations remain visible.
- Article dates and authors already exist and are retained. Only the visibly revised answer-library review date changes to 7 December 2026. Marketing pages do not acquire artificial publication dates.

These relationships use the existing [WebPage vocabulary](https://schema.org/WebPage). Automated validation checks JSON parsing, stable unique IDs, resolved page subjects and breadcrumb/canonical agreement. This is local structural validation, not a claim of Google Rich Results Test approval; that manual check is listed separately.

## Evidence and trust

The 20 portfolio stories separate 18 owner-confirmed self-directed demos, one interface-notes project and the official agency website. Existing roles, captures, live links and actual review dates remain. About and Answers now explain these boundaries consistently and link to real examples. The two supplied testimonial watch pages remain distinct from demo brands. No synthetic business lift, customer quote or automation deployment was invented.

The owner can strengthen future evidence with authorized project briefs, exact contributions, source permissions and measured before/after results with dates and denominators. Missing evidence belongs in the approval queue, not in JSON-LD.
