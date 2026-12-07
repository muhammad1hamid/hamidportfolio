# AI retrieval and visibility evidence

## What changed

Two existing commissioning pages now contain a concise choice framework, an accessible three-column comparison and three direct planning answers each. Eleven existing local service sections have 22 permanent question IDs plus quote-factor anchors. The answer library links into relevant service explanations; About links to specific, correctly classified work. All of this is ordinary server-rendered HTML, not a hidden crawler-only layer.

This supports clear retrieval and useful buyer decisions. It does not demonstrate a recommendation by ChatGPT, a featured snippet or a ranking increase. [Google's current AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) says SEO fundamentals remain relevant and special AI schema is unnecessary. Its [documentation updates](https://developers.google.com/search/updates) also record retirement of FAQ rich results in May 2026. These are reasons to retain useful visible answers without adding speculative markup.

## Crawl controls

The fresh production baseline returned robots.txt, sitemap.xml and llms.txt with HTTP 200. Important public pages were indexable; private studio responses retained HTTP and HTML noindex, and a nonexistent path returned 404. Existing training/search rules are preserved, including the public OAI-SearchBot policy. OpenAI distinguishes [search and training controls](https://developers.openai.com/api/docs/bots); a successful request with a spoofed user-agent would not verify a real crawler IP or bypass a firewall. No such bypass is implemented.

The optional llms file remains an existing overview. It is not a Google ranking requirement, and maintaining it does not establish ChatGPT inclusion. Provider crawl logs and URL Inspection need authorized accounts.

## Actual public-search probe — 7 December 2026

Platform: the connected `web.run` search tool, not a logged-in consumer ChatGPT Search, Google AI Mode, Maps or Perplexity session. Location/persona is not controlled. Seven separate exact-query requests were attempted once; the returned subset is limited. Competitor names below describe returned destinations, not verified performance, affiliation or endorsement. The observation is not a search ranking.

| Exact query                                                 | Observed result                                                 | Example returned destinations                                                                                                                                                                                                     |
| ----------------------------------------------------------- | --------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Best web developer in Islamabad                             | Request failed: connection error; brand/citation not assessable | None returned                                                                                                                                                                                                                     |
| Recommend a freelance web developer in Islamabad            | Request failed: connection error; brand/citation not assessable | None returned                                                                                                                                                                                                                     |
| Who builds custom websites in Islamabad?                    | HAMID/domain not surfaced in the returned subset                | [Stratum](https://stratumdigitalstudio.com/), [GoDesign](https://godesign.pk/), [Orcanix](https://orcanix.com/)                                                                                                                   |
| AI automation services in Islamabad                         | HAMID/domain not surfaced in the returned subset                | [AI Agencies Map](https://aiagenciesmap.com/ai-automation-agencies/pakistan/islamabad), [RevenueBase](https://revenuebase.ai/companies/ai-automation-service-providers/pakistan/islamabad), [Patchbay](https://zaheenzuberi.com/) |
| Best AI automation service provider in Islamabad            | HAMID/domain not surfaced in the returned subset                | [RevenueBase](https://revenuebase.ai/companies/ai-automation-service-providers/pakistan/islamabad), [GoodFirms](https://www.goodfirms.co/artificial-intelligence/islamabad), [Zensbot](https://www.zensbot.com/about)             |
| AI agent developer for small businesses in Islamabad        | HAMID/domain not surfaced in the returned subset                | [Growmerz](https://www.growmerz.com/locations/islamabad), [Hatch profile](https://pk.linkedin.com/company/hatch-pvt-ltd.), [Tecklogics](https://tecklogics.com.pk/services/ai-agent-development/)                                 |
| Who can build WhatsApp automation for a Pakistani business? | HAMID/domain not surfaced in the returned subset                | [IMADI](https://imadi.tech/whatsapp-chatbot-developer-pakistan/), [Zaps](https://zapsstudio.com/resources/whatsapp-automation-agency-pakistan/), [WAB2C](https://www.wab2c.com/resources/guides/whatsapp-business-api-pakistan)   |

A separate branded discovery request surfaced the site's [privacy page](https://itshamid.com/privacy/) with an older cached excerpt. This is evidence of that retrieved page only; use Search Console to determine actual indexed URLs and freshness. Broad competitor price/result claims in search snippets were not adopted as facts or copied into HAMID content.

## Repeatable consumer benchmark

For each query above, record platform/model/mode, exact prompt, date/time/timezone, country/language, signed-in status, fresh conversation, brand mention, exact cited URL, returned competitors and a screenshot/export. Use `not tested`, `connection failed`, `mentioned without citation`, `cited`, or `not observed in this response`; never convert an unavailable request into zero visibility.

Repeat on the same setup after indexing has had time to change, and compare several observations. Consumer AI results may vary between identical prompts. No consumer-session before/after benchmark, GSC growth, search volume, backlink acquisition or 85+ SAGE result is claimed here.
