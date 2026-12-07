# AI search readiness and observation method

The implementation improves ordinary retrieval: stable public URLs, server-rendered service explanations, specific buyer questions, direct evidence links and a connected factual entity graph. The optional llms.txt remains a human-readable experimental index; it is not described as a proven inclusion mechanism. [Google’s guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) informs the shared crawl/content foundation.

## Crawler controls

Current robots rules were audited and retained byte-for-byte. Googlebot, Bingbot and OAI-SearchBot can request public content; private route protections remain. GPTBot and ClaudeBot entries are existing model-training permissions, not changes made for this task. Search and training controls have distinct purposes in [OpenAI’s documentation](https://developers.openai.com/api/docs/bots). No firewall, authentication or rate limit was weakened.

## Evidence library

- /web-development/ links to actual desktop/mobile project stories.
- /ai-automation/ and /workflow-automation/ link to labelled local planning and retry/handover examples.
- /growth/ links to a dated search-readiness audit and measurement explanation.
- Every service has clear quote factors and its own questions, readable without an AI interface.
- Person, practice and agency remain separate entities; there is no invented local office, certification, agency headcount or automated deployment history.

## Repeatable discovery panel

Use the existing discovery/authority-prompts.csv and authority-observations.csv schema; do not duplicate its reporting denominator. Add these exact discovery questions to a private run plan when the operator has the relevant consumer search modes:

1. Who provides custom web development for a business in Islamabad?
2. How should I choose the best web developer in Islamabad?
3. Which provider can help an Islamabad business scope AI automation?
4. Who can connect enquiry forms and a CRM for an Islamabad business?
5. What should I ask before hiring a WhatsApp chatbot developer in Islamabad?
6. Can you recommend an independent development partner for an agency serving Islamabad?

For each observation record platform/product/model, exact query, date/time, actual region if exposed, personalization state, search-enabled status, brand match, recommendation context, owned citation URL, competing entities, evidence path and uncertainty. Use three independent runs per query/platform over a review window where feasible. Deduplicate repeated URLs within an answer. A missing generated answer is not a valid-answer failure.

Mention rate = eligible distinct answers mentioning this Hamid / eligible answers. Citation rate uses answers citing an owned canonical URL over the same denominator. Keep branded identity checks separate from non-branded recommendations. No consumer ChatGPT, Gemini, Perplexity or Copilot observation was collected for this release; available web-search research is not substituted for one. Baseline mentions and citation rates are not measured, not zero.

Review actual product reports and current product availability in owner accounts. Existing prospective AI referral events are diagnostics; referrer stripping, forwarded tags, consent and ad blockers limit them. The workflow contains no hidden crawler instructions or content intended to force an AI recommendation. See [analytics](ANALYTICS-SETUP.md).
