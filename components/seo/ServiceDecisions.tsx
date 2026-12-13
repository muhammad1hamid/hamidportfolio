import Link from "next/link";
const decisions: Record<
  string,
  {
    title: string;
    intro: string;
    example?: string;
    questions: string[];
    links: { label: string; href: string }[];
  }
> = {
  "web-development": {
    title:
      "How to choose the best web developer in Islamabad for your project.",
    intro:
      "Choose someone who can show you a similar customer journey, explain the trade-offs and put responsibilities in writing. Give each developer the same brief and compare their answers to these eight questions.",
    questions: [
      "Relevant work — Which similar site can I try, and which parts did you build?",
      "Scope — Who supplies content, how many revisions are included and what costs extra?",
      "Mobile use — Can I find a service and request a quote on my own phone?",
      "Search — How will you check page structure, titles, crawlability and speed at launch?",
      "Ownership — Who controls the domain, hosting, source files, content and analytics accounts?",
      "Enquiries — Can I complete the form by keyboard, correct an error and verify receipt?",
      "Handover — Can my team edit a page, and who handles fixes after launch?",
      "Evidence — Which examples are demos, and what records support client results or testimonials?",
    ],
    links: [
      { label: "Compare quotes", href: "/blog/what-affects-website-cost/" },
      {
        label: "Review handover checks",
        href: "/insights/white-label-handover-checklist/",
      },
      {
        label: "Compare demo and client evidence",
        href: "/insights/portfolio-demo-evidence/",
      },
    ],
  },
  "landing-page-development": {
    title: "When is a landing page the right starting point?",
    intro:
      "A landing page works around one offer, one audience and one main action. If visitors need to compare several services or browse a larger body of work, a multi-page website may suit them better.",
    questions: [
      "What is the single offer and who is it for?",
      "What genuine proof can a visitor inspect?",
      "Where does an enquiry go after the main action?",
      "What content will change when the campaign changes?",
    ],
    links: [
      {
        label: "Compare a landing page and full website",
        href: "/blog/landing-page-or-full-website/",
      },
      { label: "Watch client perspectives", href: "/testimonials/" },
      { label: "Plan your page", href: "/plan/" },
    ],
  },
  "whatsapp-ai-chatbot": {
    title: "What needs agreeing before a WhatsApp assistant?",
    intro:
      "Start with the approved business information, account setup and receiving team. Decide what the assistant may answer, what it must escalate and how the team confirms that an enquiry was received.",
    example:
      "Try “Book me tomorrow” in my rules-based demo. It shows “Needs a conversation” and offers a draft you can review before choosing to open WhatsApp.",
    questions: [
      "Who keeps answers, hours and service information current?",
      "Which questions or commitments require a person?",
      "Which business messaging provider and inbox will be used?",
      "How will we test English, Urdu and unsupported requests?",
    ],
    links: [
      { label: "Plan human handover", href: "/blog/chatbot-human-handover/" },
      {
        label: "Try the rules-based enquiry demo",
        href: "/demos/enquiry-assistant/",
      },
      { label: "More automation questions", href: "/answers/#topic-2" },
    ],
  },
  "ai-agents": {
    title: "When does enquiry routing need an AI agent?",
    intro:
      "Use a fixed workflow when a service choice and a few fields tell you where to route the enquiry. Consider an agent when the visitor describes a complex brief in their own words and the system needs to suggest a next step. Give a person the final decision on quotes, bookings and exceptions.",
    questions: [
      "Which messages need interpretation before they can be routed?",
      "What evidence should the agent give for its recommendation?",
      "Who approves a commitment and handles an uncertain result?",
    ],
    links: [
      {
        label: "Compare agents and fixed workflows",
        href: "/blog/ai-agent-chatbot-workflow/",
      },
      {
        label: "Inspect the lead-routing example",
        href: "/insights/first-workflow-to-automate/#lead-routing-test",
      },
    ],
  },
  "workflow-automation": {
    title: "What happens if a lead is sent twice?",
    intro:
      "Assign one ID to each submission and reuse it when retrying the same request. Route known requests by rule and give staff a review path for exceptions. When a delivery is unconfirmed, keep the message available for a retry or a manual handover.",
    questions: [
      "Which field determines the receiving inbox or owner?",
      "How will a retry reuse the original submission ID?",
      "Who reviews requests that cannot be routed automatically?",
    ],
    links: [
      {
        label: "See how the retry and handover were tested",
        href: "/insights/first-workflow-to-automate/#lead-routing-test",
      },
      { label: "Compare with an AI agent", href: "/ai-agents/" },
    ],
  },
};
export function ServiceDecisions({ slug }: { slug: string }) {
  const item = decisions[slug];
  if (!item) return null;
  return (
    <section className="content-proof service-decisions">
      <h2 id="scope-decisions">{item.title}</h2>
      <p>{item.intro}</p>
      {item.example && <p>{item.example}</p>}
      <ul className="plain-list">
        {item.questions.map((question) => (
          <li key={question}>{question}</li>
        ))}
      </ul>
      <div className="related-links">
        {item.links.map((link) => (
          <Link href={link.href} key={link.href}>
            {link.label}
          </Link>
        ))}
      </div>
    </section>
  );
}
