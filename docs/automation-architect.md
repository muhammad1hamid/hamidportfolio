# HAMID LABS — Automation Architect implementation

## Scope and implementation plan

Source brief: the owner-supplied **AI Business Automation Architect** master development prompt (attachment `99e1d188-9c12-4e42-a1c1-b51fa4606567`). This is a real browser-local application in the existing Next.js portfolio, not a live integration or a generative-AI service.

Work is organized into the brief's quality gates:

1. Audit the existing routes, design, storage, planner, contact and analytics; record a baseline.
2. Define typed project data, twelve industry profiles, adaptive questions, operational bottlenecks and meaningful workflow templates.
3. Implement independently testable recommendations, graph generation/validation, deterministic execution, impact, readiness and dependency ordering.
4. Build the discovery and recommendation workspace with safe local persistence, imports, history and input-change handling.
5. Build the editable React Flow canvas, inspector and accessible mobile explorer.
6. Add execution controls and real graph-driven scenarios, with truthful simulated outputs.
7. Implement impact/readiness views, professional PDF/JSON/SVG exports, printable reporting and reviewed contact handoff.
8. Integrate public Labs/product routes, a live preview, navigation, footer and search metadata; isolate private studio tracking and indexing.
9. Run unit, browser, accessibility, responsive, privacy, export and production checks; inspect the actual PDFs and screens; fix failures before release.

The pre-existing process-timeline changes, `public/images/process/` and earlier `output/` artifacts are unrelated and will be preserved.

## Audit and design decisions

- Next.js 16.3.6 App Router, React 19.2, TypeScript, static export, npm lockfile. Vercel publishes `out/`; the existing contact provider remains separate.
- Existing Manrope/Instrument Serif, charcoal, ivory and orange identity are retained. The studio uses a quiet T-frame and real editable process data rather than invented KPI cards.
- Existing planner and contact routes remain intact. Sharing a blueprint summary requires explicit review and permission; downloading reports requires neither email nor an account.
- Heavy graph and PDF code is loaded only when used. The engine and knowledge base have no network dependency or paid API requirement.
- The initial knowledge/estimation rules are documented planning rules, not model inference or an industry benchmark.
- Studio entry uses a fresh document so already-running marketing scripts cannot follow private state into it. Initial studio HTML excludes public analytics scripts and the portfolio marketing shell. Project details remain masked in its DOM as an additional safeguard.
- Portfolio public routes remain indexable. The studio is explicitly noindex and excluded from the canonical sitemap.

Subject inventory: Hamid's existing automation scope; Pakistan-based remote practice; explicit human approval; owned enquiry demo; existing project planner; real contact destination; browser-local ownership; no API subscription; a workflow as the product's output; a downloadable implementation brief.

The design idea: **a business enquiry becomes an inspectable path, and that path becomes a blueprint the owner can keep.** The live element is an industry-specific workflow preview powered by the same planning and simulation logic as the workspace.

App direction: `true-black-flat`, seed `1729492478`, mapped to HAMID's existing type and palette. The brief's orange primary actions, thin technical connections and editable dotted canvas take precedence over conflicting generic style rules. The landing composition is researched separately while preserving that shared identity.

21st reference research: the [Interactive Workflow Blueprint](https://21st.dev/automateflows/interactive-workflow-blueprint) preview informed the canvas/inspector review. Component source retrieval was blocked by the account's daily code quota. No paid code or additional subscription is required; the implementation uses the MIT React Flow core and original application code.

## Verification and delivery record

Implementation and the browser journeys are complete. Release validation is performed against a clean commit separately from the owner's unrelated process-timeline edits. The final release record is appended after that check.

## Delivered routes and behavior

| Route | Purpose | Search handling |
| --- | --- | --- |
| `/labs/` | HAMID Labs index and working product preview | Canonical, public, sitemap and dedicated social image |
| `/labs/automation-architect/` | Product explanation, four-industry interactive preview, examples, impact explanation and FAQs | Canonical, public, WebApplication + WebPage metadata, sitemap and dedicated social image |
| `/labs/automation-architect/studio/` | Browser-local discovery, diagnosis, design, testing and reporting workspace | `noindex`, `nofollow`, `noarchive`; HTTP noindex/no-store; excluded from sitemap |

The portfolio footer has a Labs entry. The existing homepage, portfolio, services, contact composer and planner retain their routes and design. The cinematic entrance is preserved on existing portfolio routes. New Labs routes open directly, including visits without reduced motion. The studio omits the portfolio scroll engine, custom cursor, marketing shell, Google Tag Manager initialization, Ahrefs and Clarity. A production-origin browser proxy test verifies this even with previously granted analytics consent.

The public studio URL is accessible without an account. "Private" describes where the user's inputs live; it is not an authenticated or access-controlled server workspace. Hosting receives ordinary page/asset requests, not the local project inputs.

## Knowledge and execution coverage

- Twelve profiles: restaurant, real estate, clinic administration, e-commerce, car rental, salon, agency, education, hospitality, professional services, fitness and other/custom business.
- Thirty-six distinct templates across enquiries, lead management, appointments, restaurant operations, property operations, e-commerce and administration.
- Sixteen operational bottlenecks, twelve integration descriptions, twenty executable node kinds and eight graph-aware scenario choices.
- Twenty node handlers: trigger, interpretation preview, classification, collection, transformation, qualification, condition, availability, consent, lookup, response, CRM draft, spreadsheet row, pending request, notification, reminder, human handoff, error, completion and stop.

The application distinguishes rules, integration, dashboards, AI-assisted implementation scope and process-only improvements. It does not call a language model. Sample category interpretation uses documented flags and a small fixed keyword classifier. Availability and inventory matching use explicit editable sample signals; they do not query actual calendars or listings. All external outputs are simulations. Clinic workflows remain administrative and require a human endpoint.

## Algorithms and ownership

**Priority:** workload 30%, user-rated customer impact 25%, goal fit 20%, feasibility 15%, budget/complexity preference 10%. Missing factors are excluded and available weights are normalized. Evidence completeness is shown separately. Workload uses the largest matching bottleneck pool rather than adding potentially duplicated tasks. Feasibility combines the answered readiness average (70%) and existing-system fit (30%); an explicit missing prerequisite reduces it. Template requirements disclose every integration used in the generated graph. Existing tools do not establish authorized API access.

**Graph:** generation creates a single-trigger directed graph with explicit true/false and integration-error paths. Validation checks identifiers, references, required settings, compatible output ports, unreachable nodes, both branches, safe endings, human handoff, limits and cycles. Execution is blocked for invalid graphs. Layout uses dependency ranks and separates nodes sharing a rank. Node positions are editable and retained in JSON/SVG.

**Editing:** select, configure, drag, connect, select/delete edges, add/search, duplicate/delete nodes, pan/zoom/fit, automatic layout, reset confirmation, full workspace and up to 25 undo snapshots. The explorer and explicit connection form provide keyboard and mobile alternatives to dragging. Undo history belongs to the mounted editing session; graph changes themselves persist across module changes and reloads. Earlier discovery changes recalculate recommendations and flag existing graphs without overwriting them.

**Simulation:** each step reads the current graph, selects a supported outgoing port, appends an event and advances once. Run, pause, step and reset use the same execution path. A changed graph invalidates an old execution fingerprint. Cycles are rejected and the runner has a bounded safety limit. Unsupported scenario choices are disabled with an explanation. Saved traces are editable project evidence, not independently verified business outcomes.

**Readiness:** each of seven answers maps 0–3 to 0–100. The displayed average uses answered categories, but classification stays incomplete until all seven are supplied. Each category includes its preparation action. The roadmap orders selected dependencies before their dependent systems and adds preparation, verification and operating-review phases without invented dates or prices.

## Impact calculations

| Result | Calculation |
| --- | --- |
| Monthly tasks | Daily tasks × working days |
| Current hours | Monthly tasks × minutes per task ÷ 60 |
| Eligible tasks | Monthly tasks × coverage |
| Gross hours saved | Eligible tasks × minutes × time reduction ÷ 60 |
| Review hours | Eligible tasks × review minutes ÷ 60 |
| Net hours | Gross saved hours − review hours |
| Monthly time value | Net hours × hourly time value |
| Net monthly estimated value | Time value − monthly operating cost |
| Annual recurring estimated value | Net monthly value × 12 |
| First-year value | Annual recurring value − implementation estimate |
| Payback | Implementation estimate ÷ positive monthly net value only |

Percentages are normalized to fractions. Conservative/base/optimistic scenarios modify only the time-reduction assumption, with editable 0.75/1/1.2 default multipliers and a 100% cap. Coverage, review and costs remain fixed. PKR/USD/AED/GBP/EUR are formatting choices, not currency conversion. Missing values remain unknown. Invalid values produce errors; zero and negative outcomes stay visible. The estimates represent operational capacity/time value, not guaranteed cash savings or staff reductions.

Verified illustrative reconciliation: 24 tasks/day × 26 days = 624 tasks; 5 minutes/task = 52 current hours. At 60% coverage, 70% reduction and 1 minute review, net time is 15.6 hours/month. At 1,000 hourly value and 3,000 monthly cost, estimated monthly net value is 12,600. With 50,000 implementation cost, first-year value is 101,200. These are synthetic test inputs, not a client result.

## Storage, exports and contact

Storage uses schema version 2, a 500 ms autosave debounce and explicit save status. The known version-1 shape has a bounded migration; unknown formats are rejected. JSON is validated by reconstructing typed fields, checking sizes/choices/references and rejecting dangerous object keys. Corrupt storage is not silently replaced. Quota or unavailable-storage errors remain visible, and valid JSON can be downloaded. Clear/new/import/demo replacement are explicit actions with a backup option.

Limits: 1.5 MB project JSON, 12 workflows, 60 nodes and 120 connections per workflow, and a 120-step safety ceiling. There is no account, database, cross-device synchronization or storage permanence guarantee. Do not enter credentials, actual customer databases or medical records.

PDF export embeds the locally hosted, licensed Manrope font. It creates an ivory document with a cover, business profile, executive summary, bottlenecks, priorities/reasons, current workflow node maps and port references, integration and handoff requirements, actual saved simulation evidence, impact assumptions/formulas/scenarios, readiness, prerequisites, risks, dependency roadmap, next steps and HAMID links/page numbers. Descriptions paginate instead of being clipped. JSON preserves editable state; SVG preserves graph positions and topology. The separate printable report uses light print styles. Downloads require neither an email address nor contact permission.

The PDF font supports Latin-script report text. Unsupported glyphs produce a clear export error directing the user to the print view or JSON; they are not silently omitted. Browser printing can use the system's fallback fonts. This is an English-language product, not a fully localized or RTL application.

The implementation CTA opens the existing contact composer with only `source=architect` and the generic automation service. That source is allowlisted for accurate contact/GA4 attribution. The studio itself emits no analytics. The existing composer counts a successful lead only after provider acceptance. WhatsApp uses the owner's configured number and an editable, explicitly approved summary. Preparing/opening that link does not send a message. The full project is never automatically attached or transferred.

No new account setup is required for this initial planner. Actual live integrations would require the relevant official provider, business authorization, permissions, privacy review and possible provider charges. No Calendly configuration was added. Existing contact delivery still depends on its previously configured provider account; automated delivery tests use controlled fixtures, not real inbox receipt.

## Dependency and build decisions

`@xyflow/react` 13.0.3 (MIT) supplies the open-source graph editor; no Pro feature is required. `jspdf` 4.2.1 (MIT) supplies browser-side PDF generation. Graph code loads only when Canvas is requested; PDF code and the report font load only on export. Existing homepage/product page/explorer resource checks confirm these boundaries. Native React state, storage, SVG and CSS handle the rest.

The compatible audit fix updates the lockfile to Next.js 16.5.0 and fixes affected transitive dependencies. `npm audit` reports zero advisories at verification time. This is not a framework migration. Next's generated agent instructions are retained. There is no configured ESLint task; TypeScript, Prettier, engine tests and actual browser checks provide the applicable checks.

## File-by-file implementation map

| File | Responsibility |
| --- | --- |
| `automation-architect/types.ts` | Typed project, industry, template, graph, execution, impact and readiness contracts |
| `automation-architect/project.ts` | Empty projects and explicitly synthetic industry sample projects |
| `automation-architect/data/industries.ts` | Twelve industry profiles, adaptive questions, channel/process/goal options and safety scope |
| `automation-architect/data/catalog.ts` | Bottlenecks, integration prerequisites/authorization/cost notes and node definitions/icons |
| `automation-architect/data/templates.ts` | Thirty-six distinct versioned recipes, prerequisites, risks, integrations and dependencies |
| `automation-architect/engine/workflow.ts` | Generation, validation, limits, dependency layout and change fingerprints |
| `automation-architect/engine/simulation.ts` | Current-graph node handlers, scenario applicability, conditions, execution logs and bounded runner |
| `automation-architect/engine/intelligence.ts` | Explainable recommendations, shared-pool impact math, readiness and dependency roadmap |
| `automation-architect/persistence/project-storage.ts` | Strict JSON reconstruction, import bounds, migration and explicit storage errors |
| `automation-architect/hooks/use-project.ts` | Hydration, autosave/manual save, restore, replacement and clear behavior |
| `automation-architect/components/ArchitectStudio.tsx` | Studio shell, eight modules, project controls, safe imports/replacements and mobile navigation |
| `automation-architect/components/Primitives.tsx` | Original SVG icons, explicit labels/descriptions, numeric validation, notices and native confirmation dialog |
| `automation-architect/components/Discovery.tsx` | Four discovery steps, industry selection, adaptive questions, seven readiness inputs and bottleneck diagnosis |
| `automation-architect/components/Opportunities.tsx` | Explainable scores, prerequisites, accept/remove/reorder, comparison and overlap warnings |
| `automation-architect/components/WorkflowStudio.tsx` | Editing commands/history, explorer, explicit connections, graph selection/reset/full workspace and validation |
| `automation-architect/components/FlowCanvas.tsx` | Lazy React Flow canvas, drag/handles, edge selection/deletion, execution/validation states and fit controls |
| `automation-architect/components/NodeInspector.tsx` | Kind-specific configuration and responsive keyboard-operable bottom sheet |
| `automation-architect/components/Simulator.tsx` | Scenario inputs, run/pause/step/reset, actual trace, conversation and simulated outputs |
| `automation-architect/components/Impact.tsx` | Editable assumptions, before/after workload, negative/missing states, currencies, scenarios and readiness |
| `automation-architect/components/Blueprint.tsx` | Report view, downloads, error recovery options and reviewed contact/WhatsApp handoff |
| `automation-architect/components/ProductPreview.tsx` | Four-industry preview driven by the same graph engine and its actual trace |
| `automation-architect/exports/diagram.ts` | Escaped vector graph export and local download helper |
| `automation-architect/exports/pdf.ts` | Paginated vector/text report, font checks, assumptions and accurate current-state content |
| `app/labs/layout.tsx` | Labs-scoped stylesheet loading |
| `app/labs/labs.css` | Shared HAMID Labs visual system, responsive workspace/editor, public pages and print styles |
| `app/labs/page.tsx` | Public Labs index with working preview and real product entry |
| `app/labs/automation-architect/page.tsx` | Complete product landing page, FAQs, examples, source-safe CTAs and accurate WebApplication schema |
| `app/labs/automation-architect/studio/page.tsx` | Private workspace route and explicit noindex metadata |
| `components/layout/PortfolioChrome.tsx` | Path-aware marketing shell and Ahrefs exclusion for the private workspace |
| `app/layout.tsx` | Preserved public shell plus early studio GTM guard and route-specific shell composition |
| `components/layout/Footer.tsx` | Labs entry without removing existing destinations |
| `components/motion/origin-session.ts` | Immediate Labs entry while preserving the existing portfolio intro elsewhere |
| `app/privacy/page.tsx` | Accurate browser-local planning, retention, download and sharing explanation |
| `data/project-enquiry.mjs` | Allowlisted Architect entry source for truthful contact attribution |
| `data/experience-pages.json` | Two public route registrations; studio remains excluded |
| `data/social-images.json` | Generated route-specific social metadata |
| `scripts/social/catalog.mjs` | Original Labs/product social-card wording and real product process labels |
| `scripts/social/asset-manifest.json` | Generated asset/source hashes for reproducible previews |
| `public/images/social/hamid-labs-v2.jpg` | Dedicated 1200 × 630 Labs social preview |
| `public/images/social/hamid-labs-automation-architect-v2.jpg` | Dedicated 1200 × 630 product social preview |
| `public/fonts/architect/Manrope.ttf` | Same-origin embedded PDF font |
| `public/fonts/architect/Manrope-LICENSE.txt` | Font's SIL Open Font License |
| `vercel.json` | Private studio noindex/no-store response headers |
| `scripts/postbuild-seo.mjs` | Equivalent exported host headers |
| `scripts/serve.mjs` | Matching local studio headers and TTF MIME |
| `scripts/qa-architect-engine.mjs` | Independent engine, graph, math, storage and safety checks |
| `scripts/qa-architect-browser.mjs` | Complete journeys, errors, exports, accessibility, responsive and production-origin privacy checks |
| `scripts/qa-architect-exports.mjs` | Actual PDF/SVG generation, text/page/baseline checks and all-page rasterization |
| `scripts/qa-architect-performance.mjs` | Measured graph/PDF lazy-loading boundaries on actual compiled assets |
| `scripts/qa-architect-touch.mjs` | Native emulated-phone onboarding, editing, two-finger zoom, panning, simulation and PDF download |
| `scripts/qa-seo.mjs` | Validates linked noindex studio separately from canonical sitemap pages |
| `scripts/qa-conversation.mjs` | Includes the new feature folder in its isolated contact-build fixture |
| `scripts/qa-performance.mjs` | Uses the current shared FAQ selector in the existing performance test |
| `package.json`, `package-lock.json` | Compatible dependencies and reproducible test commands |
| `.gitignore` | Keeps local design research artifacts out of the release |
| `AGENTS.md` | Instructions generated by the installed Next.js CLI |

## Executed verification

| Check | Verified result |
| --- | --- |
| TypeScript and production build | Passed; 61 generated static routes, 55 canonical sitemap pages |
| Engine | 27/27 checks, including all twenty handlers and integration disclosure consistency |
| Browser journeys | 10/10 groups: real discovery, editing/drag/connect/history, graph-driven failures, impact, exports, restore/import, clinic/custom, storage errors and privacy |
| Responsive studio | 72 module/width observations across 320, 360, 390, 430, 768, 1024, 1280, 1440 and 1920; zero horizontal overflow |
| Public responsiveness | Both public Labs pages are checked at the same nine widths in the release run |
| Accessibility | Axe WCAG 2/2.1/2.2 AA checks on public pages, canvas, simulator, report and mobile inspector/report; keyboard editing and Escape tested |
| PDFs | Restaurant 13 pages, clinic 13 pages, long custom 28 pages; actual downloaded browser PDFs, editable JSON, SVG and printable view also verified |
| PDF safety/quality | Text extraction, baseline bounds, numbering, long-content pagination, unsupported-font error and SVG escaping passed; all 54 fixture pages rendered for inspection |
| Public SEO | Clean release: 55 pages, 112 linked assets, no failures; studio verified separately as noindex/excluded |
| Social previews | 6/6 checks, 55 pages and 56 images; original portfolio portrait remains intact |
| Existing contact/agency/planner | 15/15 controlled regression checks; 12/12 existing server tests |
| Existing cinematic intro | 17 checks passed, including seven viewport sizes, one-second hold, upward exit, skip/focus, reduced motion and navigation/failure safety |
| Resource boundaries | Homepage/product/explorer exclude graph and PDF vendor code; Canvas and PDF load only on request |
| Phone touch input | Four checks passed with mobile emulation: discovery/editing, native touch pan + two-finger pinch + fit, simulation/human handoff and actual PDF download |
| Dependency audit | Zero reported vulnerabilities |

The style inspector found no studio findings after the refinements (the existing HAMID wordmark symbol is an explicit brand exception). Marketing inspector suggestions are not blindly applied: the locked italic heading treatment, header CTA beam, shared numbered FAQ, fine editorial rules and product-interface visual are preserved. Its generic FAQ contrast calculation ignores the separate dark panel; Axe and actual screenshots are used to assess the real rendered result. Marketing copy readability and immediate title visibility were improved. Quiet editorial spacing, the absence of unrelated footage and the existing FAQ palette are intentional.

Safari/WebKit was not verified: the official Playwright WebKit download timed out from its available CDN endpoints. Chromium viewport/touch and reduced-motion checks ran; this does not claim testing on physical iOS hardware. Field Core Web Vitals, live provider inbox receipt and business outcomes are not asserted by local tests.

## Local development and reproducibility

```powershell
npm ci
npm run dev -- --webpack --port 3000
```

Webpack is explicit because this repository's existing font import uses webpack's tilde resolution. A production preview uses `npm run build` followed by `npm start`. It serves `out/` at `http://127.0.0.1:3000/` by default. Set `PORT` for a second preview and `QA_BASE_URL` for browser checks.

```powershell
npm run typecheck
npm run test:architect-engine
$env:QA_BASE_URL='http://127.0.0.1:3000'
npm run test:architect-browser
npm run test:architect-performance
npm run test:architect-touch
npm run test:seo
npm run test:social
npm run test:origin
```

The export inspection additionally requires Poppler's `pdfinfo`/`pdftoppm` and Python `pypdf` on the test environment's paths. Set `PYTHONPATH` to a task-specific dependency directory if needed, then run `npm run test:architect-exports` after the engine suite. These are test-only tools; the deployed application does not require Python or Poppler.

Actual local artifacts are under ignored `qa-output/architect/`: browser/resource/viewport reports, desktop/tablet/mobile screenshots, downloaded files and the all-page PDF images. The supplied script names reproduce them. Account/provider credentials are not needed for the planner tests. Contact acceptance/failure and CAPTCHA regression tests are controlled fixtures and do not send real messages.

## Clean release verification — 5 December 2026

The functional code was committed as `5762864` (following the feature commit `cf65eda`) and checked in a separate detached worktree, `D:/Hamid/hamid portfolio/architect-release`. This excludes all four pre-existing process-timeline file edits and untracked process imagery. A fresh `npm ci --ignore-scripts` installed the locked dependencies and reported zero vulnerabilities. The exact clean application passed the production build and TypeScript, 27 engine checks, all 10 browser journey groups, 72 studio module/viewport observations, 18 public-page/viewport observations, 55-page SEO, all six social-preview groups, lazy-loading resource checks, all 17 existing intro checks and actual 54-page PDF fixture generation. A separate phone journey verified native touch panning and two-finger pinch zoom, graph editing, human handoff and a genuine PDF download against that same build.

Windows sandbox restrictions initially blocked Next.js worker directory creation and canceled Chromium's temporary downloads. The final build and download-dependent browser checks were repeated with normal process/file access and passed. These were local synthetic tests with external browser requests blocked, not real messages or account operations. The clean release evidence is retained at `qa-output/architect-clean-artifacts/`, with the touch report under `qa-output/architect/touch-report.json`. Public SEO resolves 112 linked assets in the clean release; the earlier working tree resolved 117 because of the unrelated local process visuals.

Final refinements open the graph at a readable scale on its first three steps, retain a whole-graph Fit control, and dismiss transient status notices after 5.5 seconds. The production code is unchanged by the subsequent documentation and touch-test commit. Deployment status is verified separately after the authorized GitHub push; a successful local build alone is not a live-site confirmation.

The first live browser check confirmed the public preview and nine-node canvas, zero studio trackers/external requests, no overflow and no JavaScript errors. A hosting-only follow-up fixes a strict-match edge case: Vercel's named optional path rule matched the slashless studio but did not match `/studio/`. The header pattern now covers the trailing slash as well; `scripts/qa-architect-hosting.mjs` checks both forms and can assert real deployed headers using `QA_HOSTING_BASE_URL`. The studio HTML already sent noindex and remained excluded from the sitemap throughout this correction.
