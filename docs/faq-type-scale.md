# Shared FAQ typography refinement

The shared FAQ now uses the portfolio's normal heading and paragraph scale. Applied through `components/ui/EditorialFAQ.module.css` to the homepage, eleven service/Growth pages, agency page, Contact and answer library: 15 routes in total. The split composition, existing typefaces, colors, questions, answers, links, stable fragments, schema and accordion behavior remain in place.

Measured at 1440px:

| Element              |               Before |                After |
| -------------------- | -------------------: | -------------------: |
| Main heading         |              74.88px |               46.8px |
| Orange italic accent |             110.82px |              52.42px |
| Question             | 29.52px / 750 weight | 20.88px / 600 weight |
| Answer               |              20.59px |                 16px |

The desktop heading caps at 48px, questions at 21px and answers stay at 16px. Tablet scales to 30–40px headings and 20px questions. At 390px, heading/accent are 29.25/32.76px, questions 16.58px and answers 15px. Tap targets remain at least 44px.

Badge/control sizing, row spacing and introductory margins were reduced together. All FAQ contexts use the same compact scale; the old home/Growth-only spacing override was removed. The desktop decorative curve is smaller so it clears the subtitle on shorter FAQ sections.

The existing FAQ regression suite's old oversized-accent assumption was updated to check a balanced accent and a maximum heading size. Its background check now includes the already-published Growth surface. Answer-library content is compared by its stable ID because that existing page groups the source records by topic. The test's session flag tolerates blocked third-party frames. No new test framework or interaction code was added.

Before/after measurements and screenshots are in `qa-output/faq-type/before/` and `after/`. The existing site-wide suite checks original content, desktop/mobile layouts, keyboard controls, answer links, no-JavaScript access, axe accessibility and stable answer/topic fragments. Evidence is in `qa-output/faq-type/sitewide/`.

Production build and formatting checks passed. The existing FAQ browser suite passed **19/19 groups across all 15 routes**, including 320–1920px coverage, every answer/topic fragment, no-JavaScript content, keyboard behavior and scoped WCAG A/AA scans. No runtime errors were reported. At 1440px the open-first-answer section height reduced from 788 to 683px on Home, 1153 to 891px on Growth, and 742 to 494px on Contact.
