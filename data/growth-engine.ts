import { enquiryHref } from "./project-enquiry.mjs";

export const growthContactHref = "/contact/#growth-enquiry";
export const growthDiagnosticContactHref = enquiryHref(
  "growth-engine",
  "growth",
);

export const growthWorkstreams = [
  {
    id: "search-foundations",
    number: "01",
    title: "Search Foundations",
    headline: "Build to be found.",
    artwork: "search-foundations",
    alt: "Build to be found. A cobalt-blue chess king stands ahead of a line of dark pawns.",
    accent: "#7895ff",
    description:
      "Get the technical, content and on-page basics right so search engines can properly discover and understand your website.",
    review:
      "Technical SEO, crawlability, indexability, site structure and mobile usability.",
    scope: [
      "Crawl and indexation checks, canonical URLs, sitemap and robots directives.",
      "Site architecture, internal links, page titles, descriptions and semantic headings.",
      "Relevant structured data, technical performance and mobile usability.",
    ],
    output:
      "Prioritized findings with affected URLs, proposed fixes and a check for each shipped change.",
    needs:
      "Priority URLs, platform access and Search Console access where available.",
    fit: "Gives the other workstreams an accessible, well-structured website to build on.",
  },
  {
    id: "answer-readiness",
    number: "02",
    title: "Answer Readiness",
    headline: "Become the clear answer.",
    artwork: "answer-readiness",
    alt: "Become the clear answer. An ivory card with an orange check stands among dark question-mark cards.",
    accent: "#e8d9c4",
    description:
      "Structure your content so important business information can be clearly understood and used to answer relevant questions.",
    review:
      "Buyer questions, direct answers, service explanations and supporting evidence.",
    scope: [
      "Question-focused content and clear, direct service answers.",
      "Useful FAQs, semantic organization and accessible content.",
      "Consistent business facts, examples, authorship and attributable sources.",
    ],
    output:
      "A buyer-question map connecting important questions to page improvements and the evidence they need.",
    needs:
      "Accurate service information, common customer questions and approval of factual content.",
    fit: "Makes the accessible pages useful to people evaluating your business and systems retrieving answers.",
  },
  {
    id: "ai-discoverability",
    number: "03",
    title: "AI Discovery",
    headline: "Make your business understood.",
    artwork: "ai-discovery",
    alt: "Make your business understood. One cobalt-blue business profile is illuminated among darker profile cards.",
    accent: "#7895ff",
    description:
      "Improve the clarity and consistency of your business information across the places where people search, ask questions and explore solutions.",
    review:
      "Business identity, content relationships, access and dated AI search observations.",
    scope: [
      "Consistent business and service details, with clear entity information.",
      "Crawlable HTML, relevant bot access and useful supporting content relationships.",
      "Credible references and dated AI search observations, including queries and limitations.",
    ],
    output:
      "An AI search-readiness checklist and an observation log documenting sources, dates and known gaps.",
    needs:
      "Verified business details, relevant public profiles and access to content that may need updating.",
    fit: "Builds on search foundations and clear answers; platforms independently decide what to cite or recommend.",
  },
  {
    id: "conversion-paths",
    number: "04",
    title: "Conversion Paths",
    headline: "Turn discovery into action.",
    artwork: "conversion-paths",
    alt: "Turn discovery into action. A single orange route leads through a dark maze to an illuminated doorway.",
    accent: "#ff8651",
    description:
      "Help the right visitors move from discovering your business to taking a meaningful next step.",
    review:
      "Service clarity, mobile journeys, CTAs, contact forms and enquiry friction.",
    scope: [
      "Service and landing-page hierarchy, trust information and CTA placement.",
      "Contact copy, mobile tap targets, form usability and clear feedback.",
      "Consent-aware measurement of contact actions, distinguished from received enquiries.",
    ],
    output:
      "A friction review, agreed interface fixes and verified contact paths on desktop and mobile.",
    needs:
      "Priority landing pages, working contact destinations and examples of common customer hesitation.",
    fit: "Connects discovery and useful content to a practical enquiry; no conversion increase is guaranteed.",
  },
  {
    id: "measurement",
    number: "05",
    title: "Measurement & Iteration",
    headline: "Measure what matters.",
    artwork: "measurement-iteration",
    alt: "Measure what matters. Four ascending matte blocks end with a lime block. Conceptual imagery, not measured results.",
    accent: "#b9d657",
    layout: "wide",
    description:
      "Understand what's working, identify opportunities and make informed improvements over time.",
    review:
      "A dated baseline, relevant traffic, contact signals and documented data gaps.",
    scope: [
      "Search Console and GA4 setup or review where access is available.",
      "Priority landing pages, search visibility, content performance and enquiry signals.",
      "Before-and-after change logs, review dates and prioritized next steps.",
    ],
    output:
      "Metric definitions, available baselines, a change log and reporting or review dates agreed in scope.",
    needs:
      "Search and consented analytics access where available; received-enquiry records from your team.",
    fit: "Helps choose the next improvement using evidence. Missing history is recorded, not replaced by estimated results.",
  },
] as const;
export type GrowthWorkstream = (typeof growthWorkstreams)[number];

export const growthDiagnosticOptions = [
  {
    id: "search",
    label: "I'm not showing up in search.",
    recommendation: "Search Foundations",
    description:
      "Start by reviewing website discoverability, technical foundations, indexability and relevant search content.",
    workstreams: ["search-foundations"],
  },
  {
    id: "ai",
    label: "My business rarely appears in AI answers.",
    recommendation: "Answer Readiness + AI Discovery",
    description:
      "Review how clearly your business information is presented, how relevant questions are answered and whether supporting information is consistent.",
    workstreams: ["answer-readiness", "ai-discoverability"],
  },
  {
    id: "enquiries",
    label: "People find me, but they don't enquire.",
    recommendation: "Conversion Paths",
    description:
      "Review service clarity, calls to action, contact journeys and friction in the enquiry process.",
    workstreams: ["conversion-paths"],
  },
  {
    id: "measurement",
    label: "I don't know what's working.",
    recommendation: "Measurement & Iteration",
    description:
      "Establish meaningful performance measurements and identify which improvements should be prioritized.",
    workstreams: ["measurement"],
  },
  {
    id: "unsure",
    label: "I'm not sure where to start.",
    recommendation: "Initial Growth Engine review",
    description:
      "Start with a structured conversation about your business, existing website, audience and goals.",
    workstreams: [],
  },
] as const;
export type GrowthDiagnosticId = (typeof growthDiagnosticOptions)[number]["id"];
export const growthRecommendation = (id: unknown) =>
  growthDiagnosticOptions.find((item) => item.id === id) ??
  growthDiagnosticOptions[0];

export const growthReading = [
  {
    href: "/insights/portfolio-search-readiness/",
    label: "What a real search-readiness audit proves",
  },
  {
    href: "/insights/measure-whatsapp-enquiries/",
    label: "What a WhatsApp click actually measures",
  },
  {
    href: "/insights/mobile-website-launch-checklist/",
    label: "A mobile launch checklist for business websites",
  },
  {
    href: "/blog/business-website-brief/",
    label: "How to write a useful business website brief",
  },
  {
    href: "/insights/ai-search-service-page-checklist/",
    label: "A service-page checklist for AI search",
  },
  { href: "/plan/", label: "Plan your project" },
  { href: "/labs/", label: "Explore HAMID Labs" },
];
