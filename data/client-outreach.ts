export const outreachPath = "/tools/client-outreach-planner/";
export const outreachName = "Client Outreach Planner";
export const outreachDescription =
  "Research a prospect, audit their online presence, choose one business opportunity and write a personal outreach message. A free planner by Muhammad Hamid.";

export const services = [
  "Web Development",
  "Website Design / UI UX",
  "Digital Marketing",
  "SEO / AEO / GEO",
  "AI Automation",
  "AI Chatbots / WhatsApp Automation",
  "Software Development",
  "Branding / Graphic Design",
  "Other",
] as const;

export type OutreachService = (typeof services)[number];

export type OutreachTask = {
  id: string;
  title: string;
  why: string;
  guidance: string;
  label?: string;
  optional?: boolean;
  evidence?: boolean;
  needsNote?: boolean;
};

export type OutreachStage = {
  id: string;
  title: string;
  short: string;
  description: string;
  takeaway: string;
  tasks: readonly OutreachTask[];
};

export const stages: readonly OutreachStage[] = [
  {
    id: "research",
    title: "Business research",
    short: "Research",
    description:
      "Understand what the business sells, who it serves and how it finds customers.",
    takeaway: "A short profile of the business and its buyers.",
    tasks: [
      {
        id: "model",
        title: "Understand the business model",
        why: "The way the business earns revenue tells you which improvements could matter.",
        guidance:
          "Read the public service or product pages. Note what people buy, how they pay, and whether the business serves consumers, other businesses or both.",
      },
      {
        id: "audience",
        title: "Identify the target audience",
        why: "A useful proposal starts with a real customer need.",
        guidance:
          "Look at public reviews and the language the business uses. Record who buys, the problem they want solved and what makes them choose a provider.",
      },
      {
        id: "offer",
        title: "Describe the core offer",
        why: "The main offer gives you a specific starting point for the audit.",
        guidance:
          "Write the main offer in one sentence. Note how the business positions it and what appears to set it apart.",
      },
      {
        id: "channels",
        title: "Map how customers find the business",
        why: "The busiest entry points are useful places to start your research.",
        guidance:
          "Check the website, search, social profiles, public ads, referrals or the physical location. Separate visible channels from assumptions.",
      },
      {
        id: "observations",
        title: "Record the key observations",
        why: "Some details will matter in your outreach and others will need verification.",
        guidance:
          "Save a short observation and its public source. Mark anything you still need to confirm.",
        evidence: true,
      },
    ],
  },
  {
    id: "audit",
    title: "Online presence audit",
    short: "Audit",
    description:
      "Follow the customer’s path from finding the business to making an enquiry or purchase.",
    takeaway: "One or more observations with a source you can cite.",
    tasks: [
      {
        id: "website",
        title: "Review the website on mobile",
        why: "The offer and next action should be easy to find on the devices customers use.",
        guidance:
          "Check offer clarity, calls to action, mobile layout, contact or booking, testimonials and obvious performance issues. Skip if the business has no website.",
        optional: true,
        evidence: true,
      },
      {
        id: "social",
        title: "Review active social profiles",
        why: "Profiles can show what the audience cares about and where they go next.",
        guidance:
          "Check active platforms, branding, relevant content, real conversations and the link to contact or buy. Skip if you find no public profiles.",
        optional: true,
        evidence: true,
      },
      {
        id: "journey",
        title: "Walk through the customer journey",
        why: "The handoff between discovery, contact and purchase often reveals where customers lose momentum.",
        guidance:
          "Start from a public entry point and follow it to the next step. Note what happens at enquiry and mark anything you cannot verify. Stop before submitting a form.",
        evidence: true,
      },
      {
        id: "competitors",
        title: "Compare two or three competitors",
        why: "A comparison can show what this business already does well and where it could stand out.",
        guidance:
          "Choose peers serving a similar audience. Compare offers, websites and contact paths. Record meaningful differences.",
        optional: true,
        evidence: true,
      },
      {
        id: "audit-evidence",
        title: "Keep the strongest evidence",
        why: "A prospect can check a specific observation and explain what you missed.",
        guidance:
          "Record the page, public URL, device or date when relevant, and the exact action or issue you observed.",
        evidence: true,
      },
    ],
  },
  {
    id: "opportunities",
    title: "Business opportunities",
    short: "Focus",
    description:
      "Turn your observations into possible improvements and pick one worth discussing.",
    takeaway: "One primary opportunity with evidence and a next step.",
    tasks: [
      {
        id: "strengths",
        title: "Keep what works",
        why: "Existing strengths can make a small improvement more valuable.",
        guidance:
          "Write one thing the business already does well and how you would preserve it.",
      },
      {
        id: "friction",
        title: "Identify where customers get stuck",
        why: "A specific point of friction gives you a problem the prospect can recognize.",
        guidance:
          "Record the affected action, who it affects and the evidence from your audit.",
      },
      {
        id: "enquiries",
        title: "Check for gaps in qualified enquiries",
        why: "A clearer route can help suitable prospects take the next step.",
        guidance:
          "Look for practical gaps in discovery, qualification or contact. Skip if your research shows none.",
        optional: true,
      },
      {
        id: "manual",
        title: "Check for repetitive manual work",
        why: "A recurring step may be worth simplifying if it takes time or produces errors.",
        guidance:
          "Separate a visible process from assumptions about the team’s workload. Skip if you cannot confirm a pattern.",
        optional: true,
      },
      {
        id: "simplify",
        title: "Find a simpler customer experience",
        why: "A small change can remove a needless decision or handoff.",
        guidance:
          "Compare the current path with the shortest useful path. Skip if there is no clear simplification.",
        optional: true,
      },
      {
        id: "value",
        title: "Compare improvements by business value",
        why: "One well-supported improvement is easier to discuss than a list of services.",
        guidance:
          "Compare the strength of the evidence, the likely impact and the effort involved. Pick one priority for this outreach.",
      },
    ],
  },
  {
    id: "solution",
    title: "Solution preparation",
    short: "Solution",
    description:
      "Prepare an offer the prospect could understand, evaluate and measure.",
    takeaway: "A scoped offer with deliverables and a measure of success.",
    tasks: [
      {
        id: "problem",
        title: "Define the problem",
        why: "A shared problem statement gives the prospect something to confirm.",
        guidance:
          "State what you saw and where it happens. Use the primary opportunity as your starting point.",
        label: "Problem to solve",
        needsNote: true,
      },
      {
        id: "proposal",
        title: "Propose a solution",
        why: "The prospect needs to see how your idea addresses the observation.",
        guidance:
          "Explain the change in plain words. Start with the smallest version that could help.",
        label: "Proposed solution",
        needsNote: true,
      },
      {
        id: "deliverables",
        title: "Name the deliverables",
        why: "Concrete deliverables make scope and handover easier to discuss.",
        guidance:
          "List the pages, assets or workflow steps you would deliver. Include a clear boundary.",
        label: "What you would deliver",
        needsNote: true,
      },
      {
        id: "benefit",
        title: "Explain the business benefit",
        why: "An operational benefit helps the prospect connect the idea to their priorities.",
        guidance:
          "Describe how the change could reduce friction, save time or improve the quality of enquiries.",
        label: "Potential business value",
        needsNote: true,
      },
      {
        id: "outcome",
        title: "Set an intended outcome",
        why: "A clear goal lets both sides agree what they would try to improve.",
        guidance:
          "State the outcome you would work towards. Keep estimates qualified and leave guarantees out.",
        label: "Intended outcome",
        needsNote: true,
      },
      {
        id: "measure",
        title: "Define a success measure",
        why: "A baseline and follow-up make it possible to check whether the work helped.",
        guidance:
          "Pick a metric the business could actually observe, a starting baseline and a review window.",
        label: "How you would measure it",
        needsNote: true,
      },
      {
        id: "proof",
        title: "Choose a relevant example",
        why: "A comparable example helps the prospect evaluate your approach.",
        guidance:
          "Use a demo or case study you can share. Explain what it demonstrates and label any sample work accurately.",
        label: "Proof or example notes",
        optional: true,
      },
    ],
  },
  {
    id: "outreach",
    title: "Personalized outreach",
    short: "Outreach",
    description:
      "Use your research to write an individual message you can review and send yourself.",
    takeaway: "An edited message and a follow-up plan.",
    tasks: [
      {
        id: "opening",
        title: "Write a specific opening",
        why: "A real business detail shows why you are reaching out to this prospect.",
        guidance:
          "Mention one relevant detail you learned about their business or audience.",
        label: "Personalized opening",
      },
      {
        id: "observation",
        title: "Share one honest observation",
        why: "A single evidence-backed point keeps the message focused.",
        guidance:
          "Describe what you observed in the journey and where it happened.",
        label: "Relevant observation",
      },
      {
        id: "offer-line",
        title: "Describe the proposed solution",
        why: "The recipient needs to be able to picture the first change.",
        guidance: "Explain what you would improve in a short line.",
        label: "Proposed solution in the message",
      },
      {
        id: "value-line",
        title: "Explain why it matters",
        why: "The intended benefit makes the conversation worth considering.",
        guidance:
          "Tie the change to a plausible business benefit without a guaranteed result.",
        label: "Potential value in the message",
      },
      {
        id: "proof-line",
        title: "Include proof if it helps",
        why: "A relevant example can make the proposal easier to understand.",
        guidance:
          "Share one public link you have permission to use. Skip if no example adds value.",
        label: "Relevant proof in the message",
        optional: true,
      },
      {
        id: "next-step",
        title: "Ask for a simple next step",
        why: "A clear request gives the prospect an easy way to respond.",
        guidance:
          "Ask whether they want a short walkthrough, a brief conversation or a relevant demo.",
        label: "Call to action",
      },
    ],
  },
];

export const proofLabels = [
  "Demo URL",
  "Portfolio example",
  "Case study",
  "Short video audit",
  "Proposal URL",
] as const;
export const outreachStatuses = [
  "Not sent",
  "Sent",
  "Replied",
  "Follow-up needed",
  "Closed",
] as const;

const examples: Record<OutreachService, string> = {
  "Web Development":
    "If mobile visitors struggle to find the booking action, propose a clearer services page and one visible enquiry route. Compare qualified enquiries after launch.",
  "Website Design / UI UX":
    "If people pause at a confusing form, sketch a shorter route and test whether visitors understand the next action.",
  "Digital Marketing":
    "If the public offer and campaign destination differ, propose one audience, one clear offer and a page that matches it. Measure relevant enquiries.",
  "SEO / AEO / GEO":
    "If customers’ main questions go unanswered, outline a clearer service page with direct answers, evidence and a visible contact path. Track search visits and enquiries where data is available.",
  "AI Automation":
    "If the team confirms repetitive enquiry sorting, propose a small qualification workflow with a human review step. Compare response time and handoff quality.",
  "AI Chatbots / WhatsApp Automation":
    "If the business confirms repeated questions, start with approved answers and a clear route to a person. Test coverage with a small set of common questions.",
  "Software Development":
    "If staff confirm that information is re-entered across tools, propose a single place to capture the record. Measure time spent and duplicate records.",
  "Branding / Graphic Design":
    "If signage and profiles describe the offer differently, propose a small set of consistent messages and templates. Check that customers can explain the offer clearly.",
  Other:
    "Connect one observed problem to one deliverable. Agree on a baseline and the kind of outcome you would both consider useful.",
};

export function solutionExample(service: OutreachService) {
  return examples[service];
}
