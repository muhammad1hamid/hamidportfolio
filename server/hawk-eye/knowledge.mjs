import answers from "../../data/answers.json" with { type: "json" };
import articles from "../../data/articles.json" with { type: "json" };
import guides from "../../data/guides.json" with { type: "json" };
import insights from "../../data/insights.json" with { type: "json" };
import services from "../../data/services.json" with { type: "json" };
import projects from "./projects.json" with { type: "json" };
import { hawkEyePrompts } from "../../data/hawk-eye.mjs";

export const contact = {
  title: "Contact Hamid",
  href: "/contact/",
  summary:
    "Share your goal, current setup and target date with Hamid to discuss scope and availability.",
};

const about = {
  title: "About Muhammad Hamid",
  href: "/about/",
  summary:
    "Muhammad Hamid is an independent web developer and the founder of ElevateX Lab. He’s based in Pakistan, works with clients in Islamabad and remote teams worldwide, and can meet in person by arrangement.",
  keywords:
    "who creator founder location based pakistan islamabad remote local meet collaboration",
};

const serviceOverview = {
  title: "Explore services",
  href: "/services/",
  summary:
    "Start with Web Experiences for a website, landing page or dashboard. Choose Growth Engine for SEO and AI search visibility, Smart Systems for workflow automation, or AI Conversations for website and WhatsApp chatbots.",
  keywords: "services offer capabilities build services kya kaam",
};

const workOverview = {
  title: "Explore case studies",
  href: "/case-studies/",
  summary:
    "See how Hamid designed and developed RealNet Property and Lumora Dental Clinic. Both are self-directed website demos, with case studies explaining the design decisions and what the demos actually do.",
  keywords:
    "work portfolio projects case study case studies demos website examples samples",
};

const growthOverview = {
  title: "Explore Growth Engine",
  href: "/growth/",
  summary:
    "Hamid’s Growth Engine covers technical SEO, answer engine optimization (AEO), AI search visibility (GEO), conversion paths and measurement. Start by reviewing the pages people use to find and contact your business.",
  keywords:
    "seo aeo geo sxo axo google local maps ranking technical audit indexing structured data answer engine optimization ai visibility discover",
};

const agency = {
  title: "Agency collaboration",
  href: "/for-agencies/",
  summary:
    "Hamid works directly with agencies on website development and workflow automation. Share the deliverables, current designs, deadline and review process to discuss a collaboration.",
  keywords:
    "agencies agency white label developer subcontract partner collaboration",
};

const faq = answers.map(({ question, answer, href, label, group }) => ({
  title: label,
  summary: answer,
  href,
  question,
  keywords: group,
}));

const index = [
  serviceOverview,
  workOverview,
  growthOverview,
  about,
  agency,
  {
    ...contact,
    keywords: "contact whatsapp email phone get in touch quotation quote hire",
  },
  ...services.map(({ name, slug, intro, descriptor, audience }) => ({
    title: name,
    href: `/${slug}/`,
    summary: intro,
    keywords: `${descriptor ?? ""} ${Array.isArray(audience) ? audience.join(" ") : (audience ?? "")}`,
  })),
  ...services.flatMap(({ name, slug, faqs }) =>
    (faqs ?? []).map(({ q, a }) => ({
      title: name,
      href: `/${slug}/`,
      summary: a,
      question: q,
    })),
  ),
  ...projects.map((project) => ({
    title: project.title,
    href: project.href,
    projectId: project.id,
    summary: `${project.summary}${
      project.id === "lumora-dental" || project.id === "realnet-property"
        ? " The request flows are previews. They do not submit or book anything."
        : ""
    }`,
    keywords: project.industry,
  })),
  ...faq,
  ...[...articles, ...guides].map(
    ({ title, slug, description, category, sections }) => ({
      title,
      href: `/blog/${slug}/`,
      summary: description,
      keywords: [category, ...sections.map((section) => section.heading)].join(
        " ",
      ),
    }),
  ),
  ...insights.map(({ title, slug, excerpt }) => ({
    title,
    href: `/insights/${slug}/`,
    summary: excerpt,
  })),
].filter(
  (entry) =>
    typeof entry.summary === "string" &&
    entry.summary &&
    /^\/(?!\/)[\w/#-]*$/.test(entry.href),
);

function normalize(value) {
  return value
    .normalize("NFKD")
    .toLowerCase()
    .replace(/\p{M}/gu, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

const stop = new Set(
  "a an the i me my our we us you your is are was be and or to for from of on as at this does do will can how what which with it about some help want need make have tell get know in and more much anyone here mujhe mere mera liye hai hain ho kya krna karna karta kr bhi main ap apko aap hamid hamids".split(
    " ",
  ),
);
function terms(value) {
  return [
    ...new Set(
      normalize(value)
        .split(" ")
        .filter((word) => word.length > 1 && !stop.has(word)),
    ),
  ];
}

const translations = [
  [/\b(dentist|dentistry|danton)\b|डेंटल|دانت/iu, "dental clinic"],
  [/\b(property|estate|makaan)\b|प्रॉपर्टी|جائیداد/iu, "real estate property"],
  [
    /\b(maps|map pack|near me|google business profile)\b|लोकल एसईओ/iu,
    "local seo",
  ],
  [
    /\b(ai search|generative search|g e o|a e o)\b|एईओ/iu,
    "aeo geo growth visibility",
  ],
  [
    /\b(automation|automate|follow[ -]?ups?)\b|ऑटोमेशन|آٹومیشن/iu,
    "workflow automation",
  ],
  [/\b(chat bot|chatbot|bot|assistant)\b|चैटबॉट|چیٹ بوٹ/iu, "chatbot"],
  [/\b(web site|websites?)\b|वेबसाइट|ویب\s*سائٹ/iu, "website web development"],
  [
    /\b(qeemat|kitn[aeiy]|pricing|quote|budget|cost|charge)\b|कीमत|قیمت/iu,
    "cost website price quote",
  ],
  [/\b(waqt|timeline|timeframe|deadline)\b|समय|وقت/iu, "project timing time"],
  [
    /\b(kahan|location|mulaqat|milna|based)\b|इस्लामाबाद|اسلام آباد/iu,
    "islamabad pakistan meet location",
  ],
  [
    /\b(kaam|portfolio|case studies|past projects)\b|पोर्टफोलियो|پورٹ فولیو/iu,
    "portfolio projects case study",
  ],
];

const supportedTopic =
  /\b(hamid|itshamid|hawk eye|elevatex|web ?sites?|web development|web design|seo|aeo|geo|growth|index(?:ed|ing)?|search visibility|ai search|search console|automation|automat[eio]\w*|dashboard|landing page|chat ?bot|whatsapp|portfolio|case stud(?:y|ies)|projects?|agency|agencies|hire|services?|local seo|google business profile|in person|contact|pricing|quote|how much do you charge)\b/i;
const unrelated =
  /^(?:what(?: is|'s) (?:the )?(?:weather|temperature)|(?:please )?translate\b|(?:what|who) is the president\b)/i;
function namedProject(message, title, id) {
  const slug = normalize(id);
  if (message.includes(normalize(title)) || message.includes(slug)) return true;
  const words = message.split(" ");
  const name = id.split("-")[0];
  return (
    words.includes(slug.replaceAll(" ", "")) ||
    (name !== "hamid" && words.includes(name))
  );
}

function hasTopic(message) {
  const normalized = normalize(message);
  if (supportedTopic.test(normalized)) return true;
  if (translations.some(([pattern]) => pattern.test(message))) return true;
  if (
    /\b(meet|appointments?|showcase|collaboration|qeemat|kaam)\b/i.test(
      normalized,
    )
  )
    return true;
  return projects.some(({ title, id }) => namedProject(normalized, title, id));
}

const knownScopes = [
  [
    /\b(local seo|google business profile|google maps|map pack)\b/i,
    growthOverview,
  ],
  [
    /\b(seo|aeo|geo|ai search)\b.*\b(audit|help|service|improve|business|website|visibility)\b|\b(audit|help|service|improve|business|website)\b.*\b(seo|aeo|geo)\b/i,
    growthOverview,
  ],
  [
    /\b(five page|how much|quotes?|pricing|cost)\b.*\b(website|build|project)\b|\b(website|build|project)\b.*\b(quotes?|pricing|cost)\b/i,
    faq.find(
      ({ question }) => question === "What affects the cost of a website?",
    ),
  ],
  [/\b(meet|in person|where.*based|founder)\b/i, about],
  [
    /\b(agency|agencies|white label)\b.*\b(partner|work|help|collaborat|service)\w*|\b(work|help|collaborat)\w*.*\b(agency|agencies)\b/i,
    agency,
  ],
];

const searchable = index.map((entry) => ({
  entry,
  title: normalize(entry.question ?? entry.title),
  primary: new Set(
    terms(
      `${entry.question ?? ""} ${entry.title} ${entry.keywords ?? ""} ${entry.href}`,
    ),
  ),
  secondary: new Set(terms(entry.summary)),
}));

export function selectSources(message, previousQuestion) {
  const words = terms(message);
  const bonus = new Set(
    terms(
      translations
        .filter(([pattern]) => pattern.test(message))
        .map(([, keys]) => keys)
        .join(" "),
    ),
  );
  // The endpoint supplies one previous question only for brief follow-ups.
  const followUp = Boolean(previousQuestion);
  if (
    unrelated.test(message) ||
    (!hasTopic(message) && !(followUp && hasTopic(previousQuestion)))
  )
    return [];
  const previous = followUp ? terms(previousQuestion) : [];
  const normalized = normalize(message);
  const previousNormalized = followUp ? normalize(previousQuestion) : "";
  const scope = knownScopes.find(([pattern]) => pattern.test(normalized))?.[1];
  const ranked = searchable
    .map(({ entry, primary, secondary, title }) => {
      let score = entry === scope ? 18 : 0;
      if (
        entry.projectId &&
        namedProject(normalized, entry.title, entry.projectId)
      )
        score += 20;
      else if (
        entry.projectId &&
        previousNormalized &&
        namedProject(previousNormalized, entry.title, entry.projectId)
      )
        score += 10;
      if (title.length >= 6 && normalized.includes(title)) score += 14;
      for (const word of words)
        score += primary.has(word) ? 4 : secondary.has(word) ? 1 : 0;
      for (const word of bonus) score += primary.has(word) ? 1.5 : 0;
      for (const word of previous) score += primary.has(word) ? 1.5 : 0;
      return { entry, score };
    })
    .filter(({ score }) => score >= 4)
    .sort((a, b) => b.score - a.score);

  const sources = [];
  for (const { entry } of ranked) {
    if (sources.some((source) => source.href === entry.href)) continue;
    sources.push(entry);
    if (sources.length === 3) break;
  }
  return sources;
}

const shortcuts = new Map([
  ...faq.map((entry) => [normalize(entry.question), entry]),
  ...hawkEyePrompts.map((question, index) => [
    normalize(question),
    [serviceOverview, workOverview, growthOverview][index],
  ]),
  ["what services do you offer", serviceOverview],
  ["what do you do", serviceOverview],
  ["show me your work", workOverview],
  ["show me your portfolio", workOverview],
  ["who is hamid", about],
  ["how can i contact hamid", contact],
  [
    "what is aeo",
    {
      title: "SEO, AEO and GEO in Growth Engine",
      href: "/growth/",
      summary:
        "Answer engine optimization (AEO) makes useful answers easier to find and understand. Hamid’s Growth Engine applies it with clear service information, direct answers and evidence on your website.",
    },
  ],
  [
    "what is geo",
    {
      title: "SEO, AEO and GEO in Growth Engine",
      href: "/growth/",
      summary:
        "Generative engine optimization (GEO) helps AI search systems discover, understand and reference your business. Hamid’s Growth Engine checks the public pages and evidence those systems can use.",
    },
  ],
]);

export function directAnswer(message) {
  const question = normalize(message);
  const shortcut = shortcuts.get(question);
  if (shortcut) return shortcut;
  if (
    /^(does|can i|is)\b.*\blumora\b.*\b(appointments?|book(?:ing)?|operating clinic)\b/.test(
      question,
    ) ||
    /^can i (?:book|schedule)\b.*\blumora\b/.test(question)
  ) {
    return {
      title: "Lumora Dental Clinic",
      href: "/work/lumora-dental/",
      summary:
        "Lumora’s appointment flow is a local preview. It demonstrates how patients could request a time in Hamid’s self-directed dental website demo.",
    };
  }
}

export function sourceLink({ title, href }) {
  return { label: title, href };
}
