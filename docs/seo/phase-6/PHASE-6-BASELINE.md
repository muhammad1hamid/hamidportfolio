# Phase 6 baseline — 7 December 2026

Starting source: `0a66e6c5c6ac3115aeba1db8f9c8962e65c5c78c`. The existing SEO programme is documented in [../TESTING-REPORT.md](../TESTING-REPORT.md), [../TECHNICAL-AUDIT.md](../TECHNICAL-AUDIT.md), [../KEYWORD-MAP.md](../KEYWORD-MAP.md) and the other files in that directory. This phase extends that release.

## Supplied scanner evidence

Source: `sage-full-itshamid.com-2026-12-07T15-42-13.md`, headed **12/7/2026, 8:42:13 PM**. The report does not label its timezone. Its homepage result is **68/100, C**. A preserved copy is [SAGE-2026-12-07.md](SAGE-2026-12-07.md).

| Category                 | Reported score |
| ------------------------ | -------------: |
| Structured data          |             80 |
| Semantic HTML            |             79 |
| Agent accessibility      |             93 |
| Internal linking         |             75 |
| Metadata/discoverability |             88 |
| Machine readability      |             85 |
| Entity/authority         |             50 |
| Citability               |             79 |
| Performance/crawlability |             95 |
| WebMCP                   |             19 |
| URL/technical            |             87 |
| Answer targeting         |             25 |
| Voice/conversational     |             26 |
| Redirect/protocol        |            100 |
| Keyword density          |              0 |
| AI View                  |            100 |

These describe one third-party homepage scan, not rankings, Google requirements or a sitewide audit.

## Reproduced extraction comparison

Chrome inspected the clean baseline export at port 3013 and the actual HTTPS homepage. Both returned identical 171,472-byte initial HTML and the same measurements below. Tests blocked unrelated third-party requests and used reduced motion; the enhanced capture marked the intro as already seen. Counts apply to `main`, not the entire document.

| Measurement                                  |    JavaScript disabled |               Hydrated |
| -------------------------------------------- | ---------------------: | ---------------------: |
| Cleaned main text words                      |                  1,065 |                    925 |
| Cleaned main text characters                 |                  7,973 |                  7,062 |
| Layout-visible `main.innerText` words        |                    978 |                  1,010 |
| Layout-visible characters                    |                  6,396 |                  6,562 |
| Main headings                                |                     38 |                     38 |
| Main headings with IDs                       |                     10 |                     10 |
| H1                                           | Build. Grow. Automate. | Build. Grow. Automate. |
| Accessible StaticText words (Chrome AX tree) |                    930 |                    819 |

The cleaned clone removes scripts, styles, SVG, templates, noscript and aria-hidden elements, then normalises `textContent`. `innerText` uses browser layout and block separators. These algorithms count differently; neither is a model of Google's index. Hydration also collapses FAQ answers and changes active presentation. The complete original copy is in server HTML with JavaScript disabled. No old/new duplicate H1 was reproduced.

The accessibility follow-up uses the production-identical local export and walks the full Chrome AX subtree, including ignored container descendants but excluding ignored StaticText names. The different count reflects accessible text rather than literal layout text, decorative layers or repeated labels. The document in this reproduction has 38 headings, versus SAGE's reported 39; the original scanner state/extractor is not available. All four demonstration fields, including the service select, have names and associated wrapping labels. The 17-word hero introduction also does not reproduce the reported 27-word density sample.

SAGE's approximately 6,380 DOM characters is close to the no-JS visible sample. A visible-character/HTML-byte calculation is about 3.7%, explaining how a roughly 4% ratio can coexist with substantial content. The exact 230/27-word extractor algorithms are unavailable and were not reproduced. Do not extrapolate them into Google seeing only 27 words. Evidence: local `qa-output/phase-6/baseline.json` and the accessibility follow-up capture.

## Confirmed gaps and decisions

| Finding                                                                   | Classification / action                                                                                         |
| ------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| Eleven existing services already name Islamabad as a service market       | Existing strength. Retain these canonical URLs rather than create near-duplicate city pages.                    |
| Local buyer question headings lack permanent IDs                          | Confirmed. Persist 22 IDs and provide useful section links.                                                     |
| Existing BreadcrumbList objects lack IDs; WebPage does not reference them | Confirmed entity relationship gap. Add consistent canonical `#breadcrumb` IDs only where the breadcrumb exists. |
| WebPage lacks explicit `about`                                            | Add a reference to its declared subject, or the independent practice on general pages.                          |
| Web/AI service pages do not compare the principal commissioning choices   | Add two scoped comparisons and six direct planning answers. Leave the concise homepage intact.                  |
| Answer library describes only the earlier demo inventory                  | Update the proof boundary to the current demo/interface-notes/official-agency classification.                   |
| Existing SEO checks do not resolve all fragment targets                   | Add a regression gate, alongside existing metadata, assets, accessibility and HTTP checks.                      |

## Scanner assumptions and unresolved observations

- Both negative-tabindex elements are inactive tabs in the Before We Build tablist. They need roving focus; removing `-1` indiscriminately would change its keyboard pattern.
- The flagged polyfill has `nomodule`. Modern Chrome does not need its legacy execution path. No framework chunk is edited for a score.
- Robots, response headers and llms checks were **skipped** for lack of scanner host permission. Fresh direct requests returned public pages/files with HTTP 200, private studio HTTP `noindex, nofollow, noarchive, nosnippet`, and a real missing-page 404.
- Initial inspection found four named and labelled demonstration form fields. The contradictory WebMCP subscan is investigated through actual field and interaction tests, not an experimental SDK.
- A homepage breadcrumb, search action without a search feature, artificial marketing publication dates, an invented office, FAQPage or Speakable are not justified fixes.
- No authorized Search Console, GA4, GBP or SAGE rescan integration is available. Account-side indexing, field performance, conversions and consumer AI recommendations remain unverified.
