type ProjectDecision = {
  title: string;
  reason: string;
  implementation: string;
  inspect: string;
};

type ProjectStoryNotes = {
  idea: string;
  highlights: string[];
  journey: string[];
  desktop: string;
  mobile: string;
  decisions: ProjectDecision[];
  evidence: string;
  metaTitle?: string;
  metaDescription?: string;
  reviewedAt?: string;
  captures?: {
    src: string;
    alt: string;
    caption: string;
    width: number;
    height: number;
  }[];
  answers?: { question: string; answer: string }[];
  relatedReading?: { title: string; href: string }[];
};

// The notes draw on the supplied captures and visible features of each website.
export const projectDetails: Record<string, ProjectStoryNotes> = {
  "realnet-property": {
    metaTitle: "RealNet Property — Real Estate Website Design Demo | Hamid",
    metaDescription:
      "Explore Hamid’s real estate website design demo: property filters, a saved shortlist and a guided enquiry preview, with real desktop and mobile captures.",
    reviewedAt: "2026-12-05",
    idea: "A property website has to make comparison easy after the first photograph earns someone’s attention. This independent concept pairs a cinematic architectural opening with practical location, size and budget choices. Its fictional Demo Net identity gives the interface a complete setting without presenting illustrative homes as available inventory.",
    desktop:
      "The architectural image leads, while a translucent featured residence sits beside the headline. A separate search bar groups location, property size and budget beneath the opening.",
    mobile:
      "At 390px the headline, description and actions stack above a compact featured residence. The same architectural image and green palette carry through, with navigation behind a menu button.",
    highlights: [
      "Six fictional property records with location, size, bedroom and feature filters",
      "Shareable collection filters, active filter chips, price sorting and an empty-result state",
      "A saved shortlist that persists in the same browser without an account",
      "Property detail previews and reference image galleries",
      "An eight-step preferences flow with editable review and a copyable enquiry brief",
      "Responsive navigation and separate in-person or virtual viewing request previews",
    ],
    journey: [
      "Set a location, size and budget, or begin with the featured residence.",
      "Compare the illustrative collection, inspect a property and save a shortlist.",
      "Review preferences and prepare a local enquiry brief; no message or booking is sent.",
    ],
    decisions: [
      {
        title: "Give the opening image a practical next step",
        reason:
          "Architecture can establish the tone, but a visitor still needs a way to narrow the choice.",
        implementation:
          "The hero separates an Explore properties action from a viewing-request preview. Location, size and budget controls return a match summary and a link to the filtered collection.",
        inspect:
          "Choose Overseas Block, 10 Marla and PKR 3–5 crore. The reviewed demo returns one illustrative home and carries those preferences into the collection URL.",
      },
      {
        title: "Keep comparison inside the browsing journey",
        reason:
          "Requiring an account to remember an interesting home would interrupt an early comparison.",
        implementation:
          "Property cards expose consistent specifications and a save control. The shortlist stores property IDs in browser storage, and the collection can be restricted to saved items.",
        inspect:
          "Save The Amber House, reload and open Saved. The saved state remains in that browser; it is not an account or cross-device service.",
      },
      {
        title: "Turn preferences into an editable brief",
        reason:
          "A visitor may know the kind of home they need before knowing which property to ask about.",
        implementation:
          "The preferences flow moves through home type, location, budget, size, lifestyle and optional details, then offers a review and a local match result. Earlier answers can be edited.",
        inspect:
          "Complete the flow without entering personal details. Its final enquiry preview says that nothing has been sent and offers a copyable brief, including when no exact demo home matches.",
      },
      {
        title: "Make the demonstration boundary visible",
        reason:
          "A realistic property interface should not imply that fictional prices, people or appointment arrangements have been verified.",
        implementation:
          "Property screens label illustrative data. Contact and social destinations are inactive placeholders, and enquiry and viewing screens prepare local previews rather than sending messages.",
        inspect:
          "Read the property disclosure and footer, then inspect a viewing request. The source demo is marked noindex; this portfolio story documents the design separately.",
      },
    ],
    evidence:
      "The public demo was inspected on 5 December 2026 at desktop and mobile sizes. Browser checks exercised hero filtering, the six-record collection, price sorting, a property detail deep link, shortlist persistence after reload and the eight-step preferences flow, including its no-match result. The screenshots below record the interface as reviewed. These observations demonstrate working front-end interactions, not commercial performance, live enquiry delivery or a measured search ranking improvement.",
    captures: [
      {
        src: "/images/projects/realnet-property-filters.webp",
        alt: "RealNet Property demo collection filtered to Overseas Block, 10 Marla and the illustrative PKR 3–5 crore range, showing one matching home.",
        caption:
          "Filters in context. The reviewed selections produce one fictional property and remain in the collection URL. Prices and availability are illustrative.",
        width: 1440,
        height: 960,
      },
      {
        src: "/images/projects/realnet-property-detail.webp",
        alt: "The Amber House property preview in the RealNet demo, with an architectural illustration, specifications, illustrative price and features.",
        caption:
          "The same property, in detail. The preview keeps specifications and feature tags together and identifies the record as a demonstration.",
        width: 1440,
        height: 960,
      },
      {
        src: "/images/projects/realnet-property-preferences.webp",
        alt: "The final step of RealNet Property’s preferences flow showing no exact match, editable preferences and an enquiry brief marked Nothing has been sent.",
        caption:
          "An honest empty state. Unmatched preferences lead to a local brief and a route to adjust the choices, without claiming that an enquiry has been delivered.",
        width: 1440,
        height: 960,
      },
    ],
    answers: [
      {
        question: "Who designed and developed RealNet Property?",
        answer:
          "Hamid designed and developed RealNet Property as a self-directed real estate website demo. Its live interface uses the fictional Demo Net brand. It is a portfolio example, not evidence of a commissioned property-agency partnership.",
      },
      {
        question: "What does the property website demo do?",
        answer:
          "Visitors can filter an illustrative collection, sort by price, inspect property details, save homes in their browser and complete a guided preferences flow. The result is an editable local enquiry preview; the demo does not send enquiries or confirm viewings.",
      },
      {
        question: "Could this approach be used for a real estate business?",
        answer:
          "The discovery and shortlisting approach can inform a real estate website brief. A production commission would separately need verified inventory, permitted imagery, a maintained listing source, secure enquiry delivery, privacy requirements and a real viewing-confirmation process. Those integrations are outside this demo’s verified scope.",
      },
    ],
    relatedReading: [
      {
        title: "Plan for failed enquiry submissions",
        href: "/insights/enquiry-form-failure-states/",
      },
      {
        title: "Make a service page clear for search and AI answers",
        href: "/insights/ai-search-service-page-checklist/",
      },
    ],
  },
  "bridal-house": {
    idea: "This self-directed concept explores two moments in shopping for bridal couture. A visitor may want to browse styles and compare sale and rental options, or may arrive ready to ask about a particular look.",
    highlights: [
      "Photography-led opening",
      "Collections and separate rental navigation",
      "Bridal consultation enquiry route",
    ],
    journey: [
      "Discover the collection",
      "Explore a look",
      "Start a consultation",
    ],
    desktop:
      "The couture photograph fills the opening screen. The collection navigation and consultation action are visible together.",
    mobile:
      "The portrait crop keeps the garment in view. The consultation and collection actions stack below the headline.",
    decisions: [
      {
        title: "Let the collection set the tone",
        reason:
          "Fabric, embroidery and silhouette give visitors a useful starting point when comparing bridal styles.",
        implementation:
          "The opening uses a large photograph and keeps the supporting copy short.",
        inspect:
          "Look at how the garment and headline share the opening screen in both captures.",
      },
      {
        title: "Give browsing and enquiry their own paths",
        reason:
          "A visitor comparing styles needs a different next step from someone asking about an event date.",
        implementation:
          "The opening presents a collection link beside a dedicated bridal consultation action.",
        inspect:
          "Compare the two opening buttons with the Collections and Rentals entries in the desktop menu.",
      },
    ],
    evidence:
      "The captures show the browsing interface and consultation route.",
  },
  "ink-grail": {
    idea: "The studio site introduces the artwork and gives prospective visitors a route to discuss a tattoo idea. The notes focus on the visual identity and the paths visible in the interface.",
    highlights: [
      "Monochrome artwork and studio typography",
      "Work and artist information",
      "Consultation and WhatsApp entry points",
    ],
    journey: ["Meet the studio", "Find inspiration", "Discuss your idea"],
    desktop:
      "Large serif lettering and a close-up artwork image set the tone, with work and consultation choices below.",
    mobile:
      "The opening preserves the visual focus and adds a bottom row for Consult and WhatsApp.",
    decisions: [
      {
        title: "Bring the studio’s visual style forward",
        reason:
          "A prospective visitor wants a sense of the artist’s style before discussing a design.",
        implementation:
          "The homepage opens with a monochrome artwork detail and draws attention to the studio’s work.",
        inspect:
          "Compare the close-up image and the Explore the Work link in the opening capture.",
      },
      {
        title: "Keep the consultation route visible on a phone",
        reason:
          "A visitor with a reference or a question can move quickly from inspiration to a conversation.",
        implementation:
          "The mobile interface surfaces Consult and WhatsApp alongside the main consultation action.",
        inspect:
          "Look for the two actions at the bottom of the mobile screenshot.",
      },
    ],
    evidence:
      "The screenshots support the notes on artwork, typography and enquiry placement. Studio bookings and outcomes would need separate evidence.",
  },
  "qadeer-jewellers": {
    idea: "This self-directed showroom concept explores how jewellery photography and collection categories can help visitors decide what they want to see in person.",
    highlights: [
      "Gold, diamond and bridal collection routes",
      "Product photography as the lead visual",
      "Showroom visit and enquiry entry points",
    ],
    journey: ["Browse collections", "Find a style", "Plan a showroom visit"],
    desktop:
      "The desktop opening combines detailed jewellery photography with collection and showroom actions.",
    mobile:
      "The photograph fills the narrower display, with collection browsing and visit options close to the first screen.",
    decisions: [
      {
        title: "Start with the category a visitor recognizes",
        reason:
          "Someone shopping for bridal jewellery can begin with a collection before choosing a specific item.",
        implementation:
          "The navigation separates gold, diamonds and bridal browsing.",
        inspect: "Compare the category names across the desktop header.",
      },
      {
        title: "Make a showroom visit a clear next step",
        reason:
          "A visitor who has narrowed down a style may want to see its detail and fit in person.",
        implementation:
          "The concept pairs Explore Collection with a dedicated showroom visit action.",
        inspect:
          "Look for the collection and visit options in the opening on both devices.",
      },
    ],
    evidence:
      "The captures show the collections and showroom enquiry interface.",
  },
  "dylan-seedin": {
    idea: "The photography portfolio opens on a single wedding image and gives visitors routes into the work, services and a date enquiry.",
    highlights: [
      "Full-width wedding photography",
      "Work and services navigation",
      "An enquiry path for a date",
    ],
    journey: [
      "Discover the photographer",
      "Explore the work",
      "Enquire about a date",
    ],
    desktop:
      "The wide hero crop shows both figures and the landscape. Work and date-enquiry options sit beneath the opening message.",
    mobile:
      "The narrower crop emphasizes the sky and headline, with the two actions arranged vertically.",
    decisions: [
      {
        title: "Open with one photograph",
        reason:
          "A single scene gives a visitor time to read the framing and mood before opening a wider portfolio.",
        implementation:
          "The opening uses a wide wedding image with a compact heading and introductory text.",
        inspect:
          "Compare the subjects and landscape in the desktop and mobile crops.",
      },
      {
        title: "Pair the portfolio with a date enquiry",
        reason:
          "Some visitors are assessing the photography while others already have an event date in mind.",
        implementation:
          "The opening places the work link near an enquiry prompt about the visitor’s date.",
        inspect:
          "Look for Explore the Work and the date enquiry below the heading.",
      },
    ],
    evidence:
      "The captures document the image treatment and opening navigation. Booked events and business outcomes would need separate evidence.",
  },
  "editing-julian": {
    idea: "This self-directed portfolio concept explores how a video editor can help visitors reach work samples, understand the services and find a route to a conversation.",
    highlights: [
      "Portfolio and services navigation",
      "Dedicated video work section",
      "Consultation booking links",
    ],
    journey: ["Meet the editor", "Watch the work", "Open the booking option"],
    desktop:
      "The opening places View Portfolio and Book a Call beside one another under the headline.",
    mobile:
      "The same two actions occupy a vertical stack in the narrower opening.",
    decisions: [
      {
        title: "Put work samples one step from the opening",
        reason:
          "Potential collaborators can use a work sample to judge the editing style and the types of projects on offer.",
        implementation:
          "The hero includes a clear View Portfolio path alongside the service introduction.",
        inspect:
          "Look for the portfolio action immediately below the headline in both captures.",
      },
      {
        title: "Give an interested visitor a direct next step",
        reason:
          "A visitor who has already seen enough of the work may be ready to discuss their own brief.",
        implementation:
          "Book a Call is a separate action. On mobile it sits in its own row.",
        inspect:
          "Compare the desktop action pair with the stacked buttons in the mobile capture.",
      },
    ],
    evidence:
      "The opening captures show how the portfolio and booking paths are presented.",
  },
  "elevate-x": {
    idea: "The saved agency site shows how a visitor could move from the web development and chatbot offer to examples or a project enquiry. These notes use the captured interface.",
    highlights: [
      "Monochrome agency presentation",
      "Web development and chatbot service sections",
      "Separate work and enquiry paths",
    ],
    journey: [
      "Explore services",
      "See work examples",
      "Open the project enquiry",
    ],
    desktop:
      "The saved desktop opening uses a headline and action pair beside the agency’s profile graphic.",
    mobile:
      "In the saved mobile opening the headline and actions are centered as a vertical sequence.",
    decisions: [
      {
        title: "Summarize the practical offer near the headline",
        reason:
          "A visitor needs to know which kinds of website or chatbot requests they can bring.",
        implementation:
          "The opening uses one supporting line near the headline to name the service areas.",
        inspect:
          "Read the service line directly beneath the opening message in the desktop capture.",
      },
      {
        title: "Separate examples from starting an enquiry",
        reason:
          "Visitors exploring the offer can look through examples before choosing when to get in touch.",
        implementation:
          "The saved interface pairs Start Your Project with View Our Work and stacks the actions on mobile.",
        inspect: "Compare the action placement in the two saved captures.",
      },
    ],
    evidence:
      "The saved captures document the opening and enquiry placement. The supplied domain currently displays an expiry notice.",
  },
};
