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
  role?: string;
  questionsTitle?: string;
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

// The notes draw on dated public interface reviews and actual screenshots.
export const projectDetails: Record<string, ProjectStoryNotes> = {
  "lumora-dental": {
    metaTitle: "Dental Clinic Website Design — Lumora Demo | Hamid",
    metaDescription:
      "Explore Hamid’s Lumora dental clinic website design demo: treatment pages, a guided appointment preview and real desktop/mobile screenshots with design notes.",
    reviewedAt: "2026-12-06",
    questionsTitle: "About this dental clinic website demo.",
    idea: "Dental clinic website design needs to help people understand their next step before asking them to complete a form. Lumora is a self-directed design and development demo built around that decision: explore the care options, understand what a consultation involves, then try an appointment request. Blue and white surfaces, generous spacing and supplied dental concept imagery give the interface a distinct visual setting. The clinic identity and appointment times belong to a demonstration, rather than an operating practice.",
    desktop:
      "An oversized Lumora wordmark sits behind a tooth-and-instruments concept render. The dental-care headline, featured service card and appointment action occupy separate areas of the blue-and-white opening. Treatment discovery continues below it.",
    mobile:
      "At 390px the opening reorganises into a readable, compact composition with a menu and appointment action. The same treatment routes and step-by-step appointment demo remain available without depending on desktop hover.",
    highlights: [
      "Four service pages: teeth cleaning, cavity treatment, dental implants and orthodontics",
      "A treatment guide that connects everyday goals with the corresponding service",
      "Service-specific appointment links that preserve the visitor’s starting choice",
      "A four-step appointment demo: service, sample time, details and review",
      "Back/edit controls and a local thank-you preview, with explicit demo disclosure",
      "A separate sample contact form, first-visit guidance and expandable questions",
    ],
    journey: [
      "Explore the four services, or use the treatment guide to find a starting point.",
      "Read the matching service page and follow its appointment link with the service already selected.",
      "Choose an illustrative time, review dummy details and inspect the local thank-you screen; nothing is sent or booked.",
    ],
    decisions: [
      {
        title: "Start with the visitor’s question",
        reason:
          "Someone considering a dental visit may recognise a goal before recognising the name of a treatment. Navigation should support both ways of finding information.",
        implementation:
          "The homepage presents four service cards alongside a goal-based treatment guide. Choices such as replacing a missing tooth lead to a matching explanation, relevant discussion points and the corresponding treatment page.",
        inspect:
          "Compare A fresher smile with Replace a missing tooth. The guide changes the suggested service and its links. It is navigation through the demo’s content, not a diagnosis or a clinical recommendation.",
      },
      {
        title: "Give each service a useful explanation",
        reason:
          "A service name alone leaves people guessing about the next conversation. Clear scope and questions make a dental website easier to explore before contacting a practice.",
        implementation:
          "Teeth cleaning, cavity treatment, dental implants and orthodontics each have a dedicated page. The dental implants page separates the introduction, consultation stages, common questions and alternative service links, with a link to further ADA reading.",
        inspect:
          "Open Dental Implants from the service navigation. Its content explains that suitability, stages and alternatives need an individual clinical assessment. The portfolio describes that information architecture without offering medical advice.",
      },
      {
        title: "Keep context through the appointment flow",
        reason:
          "After exploring a service, selecting it again in a generic form adds an unnecessary step. Preserving that context makes the transition easier to understand.",
        implementation:
          "Service links open the appointment route with a service query value. The four-step form shows service, sample time, details and review as distinct stages and provides controls to revisit earlier choices.",
        inspect:
          "Follow the dental implants appointment link. Dental Implants is the starting selection. Use sample details to explore the review and edit controls; the dates and times are illustrative, not verified clinic availability.",
      },
      {
        title: "Make the demo boundary part of the interface",
        reason:
          "A polished appointment form can be mistaken for a real booking system. That ambiguity matters especially when a visitor could otherwise enter personal or medical information.",
        implementation:
          "Both forms identify themselves as demonstrations and ask for dummy details. The appointment interface states that nothing is sent or saved and that no appointment is booked. The footer identifies supplied clinic images as concept visuals.",
        inspect:
          "Read the notice before either form and the outcome after a sample interaction. The design demonstrates form states, not secure patient intake, message delivery, live scheduling or an active dental practice.",
      },
    ],
    evidence:
      "The public Lumora interface was reviewed on 6 December 2026. The screenshots show actual desktop, mobile, treatment and appointment screens. The demonstrated outcome is a connected route from service discovery to an editable appointment preview. The project does not establish patient enquiries, appointment attendance, search positions, AI citations or business growth. Sample scheduling and local thank-you states are separate from real appointment confirmation.",
    captures: [
      {
        src: "/images/projects/lumora-dental-guide.webp",
        alt: "Lumora’s dental treatment guide showing the missing-tooth goal, Dental Implants explanation and matching treatment and appointment links.",
        caption:
          "A goal becomes a route through the website. The missing-tooth choice surfaces the implant service and its next steps; this is a content-navigation example, not clinical triage.",
        width: 1440,
        height: 960,
      },
      {
        src: "/images/projects/lumora-dental-service.webp",
        alt: "The Lumora Dental Implants service page, with an explanation, consultation stages, common questions and a contextual appointment-demo link.",
        caption:
          "Service information in context. A dedicated page explains the consultation and gives visitors questions to explore before they enter the appointment demo.",
        width: 1440,
        height: 960,
      },
      {
        src: "/images/projects/lumora-dental-appointment.webp",
        alt: "Lumora’s appointment demo with the selected dental service, an illustrative time and review controls, clearly marked as a local preview.",
        caption:
          "Review before the final step. Sample choices can be inspected and edited; the interface explicitly says that nothing is sent or saved and no appointment is booked.",
        width: 1440,
        height: 960,
      },
    ],
    answers: [
      {
        question: "Who designed and developed the Lumora dental website?",
        answer:
          "Hamid designed and developed Lumora Dental Clinic as a self-directed dental website demo. It is part of his portfolio of business websites and is not a commissioned clinic case study or a record of patient results.",
      },
      {
        question: "What does this dental clinic website demonstrate?",
        answer:
          "It connects four service pages, a goal-based treatment guide, first-visit information and a four-step appointment preview. The service choice continues into the form, while responsive layouts and clear controls support desktop and mobile browsing.",
      },
      {
        question: "Does the appointment form book a real dental visit?",
        answer:
          "No. The Lumora forms are frontend demonstrations that display local thank-you states. Their sample dates do not represent a live calendar, and no message is delivered, patient record saved or appointment confirmed. Use dummy details when exploring them.",
      },
      {
        question: "What would a real dental clinic website need?",
        answer:
          "A real commission would need verified practice and clinician information, approved service content, permitted imagery, accessible enquiry forms, privacy requirements and tested delivery to the practice. Real scheduling would also require an authorised calendar or practice-system integration and an explicit confirmation process. Those requirements would be scoped separately.",
      },
    ],
    relatedReading: [
      {
        title: "Plan for failed enquiry submissions",
        href: "/insights/enquiry-form-failure-states/",
      },
      {
        title: "Make service pages useful for search and AI answers",
        href: "/insights/ai-search-service-page-checklist/",
      },
      {
        title: "Check a website before mobile launch",
        href: "/insights/mobile-website-launch-checklist/",
      },
    ],
  },
  "realnet-property": {
    questionsTitle: "About this property website demo.",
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
    metaTitle: "Bridal Website Design — Bridal House Demo | Hamid",
    metaDescription:
      "Explore Hamid’s Bridal House website demo with couture collection browsing, sale and rental paths, image-led product discovery and consultation enquiries.",
    reviewedAt: "2026-12-07",
    questionsTitle: "About the Bridal House website demo.",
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
      "The current desktop/mobile opening, collection paths and consultation entry were reviewed on 7 December 2026. Hamid’s development role and self-directed demo status are owner-confirmed. Collection imagery and the visible sale, rental and consultation interfaces demonstrate the browsing journey; actual stock, rental agreements, image ownership and completed bookings require separate evidence.",
    answers: [
      {
        question: "Who built the Bridal House website demo?",
        answer:
          "Hamid developed Bridal House as a self-directed bridal website demonstration. It explores how couture collection browsing can lead into a consultation enquiry.",
      },
      {
        question: "How does the bridal website organise visitor choices?",
        answer:
          "Visitors can explore collections, distinguish sale and rental paths and use a dedicated consultation action when they have a look or occasion in mind.",
      },
      {
        question: "Are collection purchases or consultations verified results?",
        answer:
          "No purchases or completed consultations were verified in this review. The project demonstrates the website interface; a commercial launch needs approved inventory, image rights, rental rules and enquiry handling.",
      },
    ],
    relatedReading: [
      {
        title: "Prepare the business website brief",
        href: "/blog/business-website-brief/",
      },
      {
        title: "Check an enquiry journey before launch",
        href: "/insights/enquiry-form-failure-states/",
      },
    ],
    captures: [
      {
        src: "/images/projects/bridal-house-discovery.webp",
        alt: "Bridal House website: The demo’s collection categories connect garment imagery with a style-led browsing choice.",
        caption:
          "The demo’s collection categories connect garment imagery with a style-led browsing choice.",
        width: 1440,
        height: 960,
      },
      {
        src: "/images/projects/bridal-house-journey.webp",
        alt: "Bridal House website: The consultation interface asks for the occasion and preferences; this capture records the request layout, not a confirmed appointment.",
        caption:
          "The consultation interface asks for the occasion and preferences; this capture records the request layout, not a confirmed appointment.",
        width: 1440,
        height: 960,
      },
    ],
  },
  "ink-grail": {
    metaTitle: "Tattoo Studio Website — Ink Grail Interface Notes | Hamid",
    metaDescription:
      "Inspect the Ink Grail tattoo studio website experience: artwork-led browsing, artist information and consultation entry points, with real desktop/mobile captures.",
    reviewedAt: "2026-12-07",
    questionsTitle: "About the Ink Grail website experience.",
    idea: "Tattoo studio website design needs to connect the style of the artwork with a useful consultation route. The Ink Grail interface introduces the work, studio information and paths for discussing a tattoo idea. This walkthrough focuses on those visible design decisions and the current desktop/mobile experience. It does not establish a commissioned client relationship, artist credentials or measured bookings.",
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
      "The current artwork presentation, studio navigation, consultation and WhatsApp destinations were reviewed on 7 December 2026. The captures support the visible interface notes. Authorship beyond supplied portfolio context, media rights, the operating studio’s credentials, commercial relationship and booking outcomes are not established by this review.",
    answers: [
      {
        question: "What does the Ink Grail website walkthrough cover?",
        answer:
          "It covers the tattoo studio interface: artwork-led discovery, work and artist information, and consultation entry points on desktop and mobile.",
      },
      {
        question:
          "How does the tattoo website connect inspiration with an enquiry?",
        answer:
          "The opening pairs artwork and work-browsing choices with consultation actions. The mobile presentation also makes consultation and WhatsApp destinations visible.",
      },
      {
        question: "Is this a verified client-results case study?",
        answer:
          "It is an interface walkthrough based on the public site and real captures. It does not claim a commissioned relationship, verified artist credentials or measured business results.",
      },
    ],
    relatedReading: [
      {
        title: "Make a service page answer visitor questions",
        href: "/insights/ai-search-service-page-checklist/",
      },
      {
        title: "Understand WhatsApp enquiry measurement",
        href: "/insights/measure-whatsapp-enquiries/",
      },
    ],
    captures: [
      {
        src: "/images/projects/ink-grail-discovery.webp",
        alt: "Ink Grail Tattoos website: The artwork gallery provides a focused way to inspect the tattoo interface’s visual direction.",
        caption:
          "The artwork gallery provides a focused way to inspect the tattoo interface’s visual direction.",
        width: 1440,
        height: 960,
      },
      {
        src: "/images/projects/ink-grail-journey.webp",
        alt: "Ink Grail Tattoos website: The consultation area shows how an idea can move into an enquiry; no message was sent during review.",
        caption:
          "The consultation area shows how an idea can move into an enquiry; no message was sent during review.",
        width: 1440,
        height: 960,
      },
    ],
  },
  "qadeer-jewellers": {
    metaTitle: "Jewellery Website Design — Qadeer Demo | Hamid",
    metaDescription:
      "Explore Hamid’s jewellery showroom website demo with gold, diamond and bridal collections, image-led browsing and a clear showroom-visit enquiry path.",
    reviewedAt: "2026-12-07",
    questionsTitle: "About the Qadeer jewellery website demo.",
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
      "The current collection categories, image-led opening and showroom-visit entry were reviewed on 7 December 2026. Hamid’s development role and the self-directed demo status are owner-confirmed. The walkthrough demonstrates the catalogue and enquiry structure; product authenticity, prices, stock, customer reviews and purchases are not independently verified results.",
    answers: [
      {
        question: "Who built the Qadeer Jewellers website demo?",
        answer:
          "Hamid developed this self-directed jewellery showroom website demo, organised around gold, diamond and bridal collection browsing.",
      },
      {
        question: "What is the main jewellery website journey?",
        answer:
          "Visitors choose a collection, inspect the presented jewellery styles and use the showroom-visit or enquiry route when they want more detail.",
      },
      {
        question: "Does the case study verify jewellery sales or inventory?",
        answer:
          "No. It documents the demo interface. A commercial catalogue needs approved product photography, accurate specifications, current stock and prices, and an operated purchase or enquiry process.",
      },
    ],
    relatedReading: [
      {
        title: "Plan a useful website brief",
        href: "/blog/business-website-brief/",
      },
      {
        title: "Write service content for real questions",
        href: "/insights/ai-search-service-page-checklist/",
      },
    ],
    captures: [
      {
        src: "/images/projects/qadeer-jewellers-discovery.webp",
        alt: "Qadeer Jewellers website: The jewellery collection interface separates recognisable browsing categories.",
        caption:
          "The jewellery collection interface separates recognisable browsing categories.",
        width: 1440,
        height: 960,
      },
      {
        src: "/images/projects/qadeer-jewellers-journey.webp",
        alt: "Qadeer Jewellers website: The showroom-visit request is shown as an interface example; inventory and accepted visits require separate confirmation.",
        caption:
          "The showroom-visit request is shown as an interface example; inventory and accepted visits require separate confirmation.",
        width: 1440,
        height: 960,
      },
    ],
  },
  "dylan-seedin": {
    metaTitle: "Photography Portfolio Website — Dylan Seedin Demo | Hamid",
    metaDescription:
      "See Hamid’s photography portfolio website demo with wedding imagery, work and service browsing and a date-enquiry journey across desktop and mobile.",
    reviewedAt: "2026-12-07",
    questionsTitle: "About this photography portfolio website demo.",
    idea: "A photography portfolio website needs to give images room to speak while making the next step clear. This self-directed design and development demo opens on a single wedding scene, then provides paths into the work, services and a date enquiry. The wide and narrow image treatments show how the same portfolio direction can adapt without replacing the photographer’s work with a generic service grid.",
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
      "The image-led opening, work and service routes, and date-enquiry entry were reviewed on 7 December 2026. Hamid confirmed design and development of this self-directed demo. The site’s imagery, named photographer, testimonials and presented event history do not prove a commission from that photographer, photography by Hamid or completed bookings.",
    answers: [
      {
        question: "Who designed and developed this photography website demo?",
        answer:
          "Hamid designed and developed the self-directed Dylan Seedin Photography portfolio demo. His contribution here is the website interface, not authorship of the featured photography.",
      },
      {
        question: "How does the photography portfolio lead into an enquiry?",
        answer:
          "The opening combines an image-led introduction with work browsing and a date-enquiry action, allowing visitors to inspect the photography or discuss an event.",
      },
      {
        question: "Are the featured events or booked dates verified results?",
        answer:
          "No. This is a website design/development demo. Media rights, a commissioned relationship, event history, availability and enquiry delivery require separate verification.",
      },
    ],
    relatedReading: [
      {
        title: "Review the mobile launch experience",
        href: "/insights/mobile-website-launch-checklist/",
      },
      {
        title: "Plan a website around the buyer’s decision",
        href: "/blog/business-website-brief/",
      },
    ],
    captures: [
      {
        src: "/images/projects/dylan-seedin-discovery.webp",
        alt: "Dylan Seedin Photography website: The wedding-work presentation gives the sample photography portfolio room for image-led discovery.",
        caption:
          "The wedding-work presentation gives the sample photography portfolio room for image-led discovery.",
        width: 1440,
        height: 960,
      },
      {
        src: "/images/projects/dylan-seedin-journey.webp",
        alt: "Dylan Seedin Photography website: The date-enquiry interface is shown with its event context; no photography commission or booking result is claimed.",
        caption:
          "The date-enquiry interface is shown with its event context; no photography commission or booking result is claimed.",
        width: 1440,
        height: 960,
      },
    ],
  },
  "editing-julian": {
    metaTitle: "Video Editor Portfolio Website — Editing Julian Demo | Hamid",
    metaDescription:
      "Explore Hamid’s video editor portfolio website demo: work-sample discovery, editing-service information and a direct consultation entry on desktop and mobile.",
    reviewedAt: "2026-12-07",
    questionsTitle: "About the Editing Julian portfolio website demo.",
    idea: "This self-directed portfolio concept explores how a video editor can help visitors reach work samples, understand the services and find a route to a conversation.",
    highlights: [
      "Portfolio and services navigation",
      "Dedicated video work section",
      "Consultation booking links",
    ],
    journey: [
      "Meet the editor through the opening and service information.",
      "Reach Featured Work and its consent gate for embedded video samples.",
      "Open the consultation entry; external calendar availability was not verified.",
    ],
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
      "The current desktop/mobile opening, portfolio route and consultation entry were inspected on 7 December 2026. The saved work and calendar areas show consent-gated placeholders; video playback and calendar availability were not verified. Hamid’s website-development contribution and self-directed demo status are owner-confirmed. The presented creator identity, testimonials and booking links do not establish video-editing credit, a commissioned relationship or a booked call.",
    answers: [
      {
        question: "Who developed the Editing Julian portfolio website?",
        answer:
          "Hamid developed Editing Julian as a self-directed video editor portfolio website demo. The confirmed contribution is website development.",
      },
      {
        question: "What does this editor portfolio demonstrate?",
        answer:
          "It connects an editor introduction and service information with a View Portfolio path and a separate Book a Call entry, with the actions adapting to mobile.",
      },
      {
        question:
          "Does the walkthrough claim credit for the videos or booked calls?",
        answer:
          "No. Video ownership, editing credits, permission to publish creator media, a commissioned relationship and completed bookings require their own evidence.",
      },
    ],
    relatedReading: [
      {
        title: "Choose a landing page or a portfolio site",
        href: "/blog/landing-page-or-full-website/",
      },
      {
        title: "Check an enquiry route before launch",
        href: "/insights/enquiry-form-failure-states/",
      },
    ],
    captures: [
      {
        src: "/images/projects/editing-julian-discovery.webp",
        alt: "Editing Julian’s Featured Work section in its pre-consent state, with a cookie-permission prompt where embedded video samples would appear.",
        caption:
          "Featured Work before cookie permission: the interface reserves a separate area for embedded samples. The saved state is consent-gated; video playback was not verified.",
        width: 1440,
        height: 960,
      },
      {
        src: "/images/projects/editing-julian-journey.webp",
        alt: "Editing Julian’s Book a Call area showing the cookie-permission placeholder for an external booking calendar.",
        caption:
          "The consultation entry before cookie permission. The screenshot documents the calendar’s reserved space and consent message, without showing live slots or confirming a booked call.",
        width: 1440,
        height: 960,
      },
    ],
  },
  "elevate-x": {
    metaTitle: "Digital Agency Website — ElevateX Lab | Hamid",
    metaDescription:
      "Explore Hamid’s official ElevateX Lab agency website: web development, AI automation and chatbot service journeys, with real desktop and mobile screenshots.",
    reviewedAt: "2026-12-06",
    role: "Agency founder and website owner",
    questionsTitle: "About the ElevateX Lab agency website.",
    idea: "ElevateX Lab is Hamid’s official agency website for web development, AI automation, chatbots and landing pages. It gives a business owner several ways to understand the offer: inspect the service, explore a working concept, read the process and start a conversation. The website brings those paths together in a dark, warm-gold identity, with a laptop-led opening and practical interface illustrations. This walkthrough documents the live agency presence at elevatexlab.org and the decisions visible in its public pages.",
    highlights: [
      "Four dedicated service pages with contextual enquiry links",
      "Selected website concepts with live external previews",
      "An illustrative restaurant message-to-order-draft sequence",
      "Five process stages, from discovery through launch and handover",
      "A founder introduction and practical insights library",
      "Project enquiry and WhatsApp destinations",
    ],
    journey: [
      "Choose the relevant service and inspect its scope.",
      "Explore the examples, process and founder context.",
      "Start a project enquiry or continue on WhatsApp.",
    ],
    desktop:
      "The live opening pairs a large centered service message with Discuss a Project and See Our Work. Warm gold architectural lighting and a laptop composition give the charcoal interface its own identity.",
    mobile:
      "The mobile opening keeps the service message and project actions in a narrow vertical composition. A compact navigation control replaces the desktop menu, while the same gold-toned artwork anchors the page.",
    decisions: [
      {
        title: "Let visitors choose the service before writing a brief",
        reason:
          "A business owner may arrive with a website problem, a workflow bottleneck or a customer-support question. Each needs a different explanation before a useful enquiry is possible.",
        implementation:
          "The homepage separates Web Development, AI Automation, AI Chatbots and Landing Pages. Each has its own dedicated page and a discussion path tied to the service.",
        inspect:
          "Follow a service from the homepage to its scope page, then inspect the project enquiry destination.",
      },
      {
        title: "Show the work at the point of explanation",
        reason:
          "A service name alone leaves a visitor to imagine the result. Interface examples make the differences between a website, a workflow and a conversation easier to understand.",
        implementation:
          "Website, campaign, workflow and chat illustrations accompany the service descriptions. The selected-work section links to concept websites that visitors can explore directly.",
        inspect:
          "Compare the web-development page with the automation page and the concept-project labels in the work archive.",
      },
      {
        title: "Make the automation example understandable in one sequence",
        reason:
          "A visitor needs to see what enters a workflow, what it produces and where a person remains responsible for the decision.",
        implementation:
          "The restaurant example moves from a customer message to an illustrative order draft marked Awaiting confirmation. The interface identifies fictional sample data and restaurant review before acceptance.",
        inspect:
          "Read the incoming message, structured items and confirmation status together. The example states that no order is submitted.",
      },
      {
        title: "Put a named founder behind the enquiry path",
        reason:
          "Visitors assessing an agency need to understand who is behind it and how a first conversation can become an agreed scope.",
        implementation:
          "The site introduces Hamid as Founder, ElevateX. Discovery, strategy, design, development and launch are explained as adaptable stages, followed by project questions and contact options.",
        inspect:
          "Read the founder introduction, the process and the contact page in sequence. Timelines and pricing depend on the project scope.",
      },
    ],
    evidence:
      "The current public site, dedicated service pages, work archive and contact destinations were reviewed on 6 December 2026. Hamid confirmed that ElevateX Lab is his official agency website. The captures show the actual interface and service-to-enquiry paths. Selected website concepts and the restaurant ordering illustration retain their own labels. Email delivery, completed orders, search rankings and business outcomes were not measured in this review.",
    captures: [
      {
        src: "/images/projects/elevate-x-service.webp",
        alt: "ElevateX web-development service page with its service introduction and project discussion action",
        caption:
          "The web-development page gives the website service its own introduction and next step, separate from the wider agency offer.",
        width: 1440,
        height: 960,
      },
      {
        src: "/images/projects/elevate-x-automation.webp",
        alt: "ElevateX AI-automation service page introducing its workflow scope and enquiry path",
        caption:
          "The automation page explains a different service need. Its illustrations describe workflow concepts rather than measured client results.",
        width: 1440,
        height: 960,
      },
      {
        src: "/images/projects/elevate-x-contact.webp",
        alt: "ElevateX contact page showing how a visitor can begin a project conversation",
        caption:
          "The live contact interface is shown as captured. No enquiry was submitted during the portfolio review.",
        width: 1280,
        height: 1747,
      },
    ],
    answers: [
      {
        question: "Is ElevateX Lab Hamid’s own agency website?",
        answer:
          "Yes. ElevateX Lab is Hamid’s official agency website at elevatexlab.org. Hamid is the agency founder and website owner. The site also uses the shorter ElevateX brand name.",
      },
      {
        question: "What services does the ElevateX website present?",
        answer:
          "The site presents web development, landing pages, AI automation and AI chatbots. Its dedicated service pages explain the relevant scope and provide a path to discussing a project.",
      },
      {
        question:
          "Are the portfolio examples and ordering flow client results?",
        answer:
          "The selected websites are labelled concept projects on the agency site. The restaurant-ordering flow uses fictional sample data to illustrate an order draft awaiting human confirmation. Neither is evidence of a completed order, a client relationship or a measured business result.",
      },
      {
        question: "How can a business start a conversation with ElevateX?",
        answer:
          "Open the live agency website and choose Discuss a Project, a service-specific discussion link or the WhatsApp option on the contact page. Describe the goal, existing tools and the next step you want visitors or staff to take; scope and delivery arrangements can then be discussed.",
      },
    ],
    relatedReading: [
      {
        title: "A service-page checklist for search and AI answers",
        href: "/insights/ai-search-service-page-checklist/",
      },
      {
        title: "How to choose the first workflow to automate",
        href: "/insights/first-workflow-to-automate/",
      },
      {
        title: "What to include in a business website brief",
        href: "/blog/business-website-brief/",
      },
    ],
  },
  "classic-detailers": {
    metaTitle: "Car Detailing Website Design — Classic Detailers | Hamid",
    metaDescription:
      "Explore Hamid’s car detailing website design demo: ceramic coating and PPF services, transformation comparisons, gallery filters and a guided quote journey.",
    reviewedAt: "2026-12-07",
    questionsTitle: "About this car detailing website demo.",
    idea: "A car detailing website needs to explain the treatment before asking for a vehicle enquiry. Classic Detailers explores that sequence through a self-directed design and development demo: compare the visual finish, understand ceramic coating, paint protection film and correction, then narrow a quote request around the vehicle. The dark automotive direction supports close-up imagery, while the service and inspection paths give that imagery a practical purpose.",
    highlights: [
      "Before-and-after comparison interface",
      "Six named detailing services",
      "Vehicle and treatment gallery categories",
      "A staged vehicle quote interface",
      "Process explanation and expandable questions",
    ],
    journey: [
      "Compare finishes and understand the services.",
      "Explore a relevant vehicle or treatment category.",
      "Choose a vehicle type and begin a quote request.",
    ],
    desktop:
      "The wide opening combines a vehicle image, a large protection message and separate quote and transformation actions. The following comparison invites closer inspection.",
    mobile:
      "The narrow layout keeps the vehicle imagery and the two next steps together. Service explanations and the quote interface continue in a single reading column.",
    decisions: [
      {
        title: "Make the difference visible",
        reason:
          "Paint protection and correction are difficult to explain through service names alone. A comparison gives visitors a concrete visual question to investigate.",
        implementation:
          "A draggable before-and-after interface follows the opening, with further vehicle imagery in the showroom section.",
        inspect:
          "Compare the transformation interface with the service descriptions; the pictured finish is demonstration material.",
      },
      {
        title: "Separate treatments from vehicle examples",
        reason:
          "Someone looking for PPF may need different detail from someone browsing examples of a particular car type.",
        implementation:
          "The service menu explains coating, film, correction and interior care. The showroom offers vehicle and treatment category controls.",
        inspect:
          "Follow a treatment from the service menu, then compare the gallery categories.",
      },
      {
        title: "Collect context before discussing a quote",
        reason:
          "Vehicle size, condition and the requested treatment affect the conversation. A single generic contact prompt loses that context.",
        implementation:
          "The quote section starts with a vehicle-type choice and presents a three-stage request structure.",
        inspect:
          "Open the quote area and inspect the vehicle choices before reaching contact details.",
      },
    ],
    evidence:
      "The current desktop and mobile interface, service descriptions, gallery controls and quote entry were reviewed on 7 December 2026. Hamid confirmed design and development of this self-directed demo. The captures document interface behaviour and presentation; depicted transformations, reviews, certification claims and vehicle outcomes are not measured project results.",
    answers: [
      {
        question: "Who designed and developed the Classic Detailers website?",
        answer:
          "Hamid designed and developed Classic Detailers as a self-directed car detailing website demo. It demonstrates a service-led website and vehicle enquiry journey.",
      },
      {
        question: "What does this detailing website design demonstrate?",
        answer:
          "It presents ceramic coating, PPF, paint correction and interior services alongside a comparison interface, gallery categories, process information and a staged quote request.",
      },
      {
        question:
          "Does the demo prove completed detailing jobs or booked enquiries?",
        answer:
          "No. The case study documents the website interface. Vehicle treatments, customer reviews, business credentials, enquiry delivery and completed bookings require separate evidence.",
      },
    ],
    relatedReading: [
      {
        title: "Plan a business website around the enquiry",
        href: "/blog/business-website-brief/",
      },
      {
        title: "Separate a WhatsApp click from an enquiry",
        href: "/insights/measure-whatsapp-enquiries/",
      },
    ],
    captures: [
      {
        src: "/images/projects/classic-detailers-discovery.webp",
        alt: "Classic Detailers website: The demo service menu distinguishes coating, film, correction and interior care.",
        caption:
          "The demo service menu distinguishes coating, film, correction and interior care.",
        width: 1440,
        height: 960,
      },
      {
        src: "/images/projects/classic-detailers-journey.webp",
        alt: "Classic Detailers website: The staged quote interface begins with a vehicle type, giving the request more context than a generic contact field.",
        caption:
          "The staged quote interface begins with a vehicle type, giving the request more context than a generic contact field.",
        width: 1440,
        height: 960,
      },
    ],
  },
  "aurelia-beauty": {
    metaTitle: "Beauty Salon Website Design — Aurelia Demo | Hamid",
    metaDescription:
      "See Hamid’s beauty salon website demo with hair, skin, nails and bridal services, a lookbook, branch selection and an appointment-request interface.",
    reviewedAt: "2026-12-07",
    questionsTitle: "About the Aurelia salon website demo.",
    idea: "A multi-service beauty salon website has to help visitors choose both the treatment and the right next step. Aurelia brings hair, skin, nails and bridal services into one self-directed design and development demo, with a full menu, occasion-led packages, a lookbook and branch selection. Its editorial imagery gives each category room to be understood before an appointment request. The salon identity, Northgate City setting and displayed offers belong to the concept.",
    highlights: [
      "Four service families and a detailed treatment menu",
      "Occasion-led bridal lookbook categories",
      "Treatment comparison interface",
      "Two branch choices",
      "Service, location and preferred-time enquiry fields",
    ],
    journey: [
      "Choose a beauty category or occasion.",
      "Inspect the treatment, look or package.",
      "Select a branch and request a suitable appointment.",
    ],
    desktop:
      "The opening uses full-height beauty imagery and bold typography. Service families become distinct visual chapters further down the page.",
    mobile:
      "The same service families form a vertical sequence, with booking actions close to their descriptions and a compact enquiry interface below.",
    decisions: [
      {
        title: "Organise around the visitor’s intention",
        reason:
          "Everyday hair care and a bridal consultation involve different decisions. Mixing them into an undifferentiated list makes the offer harder to assess.",
        implementation:
          "Hair, skin, nails and bridal each have an entry point, followed by a fuller treatment menu.",
        inspect:
          "Compare the four service chapters with the more detailed menu that follows.",
      },
      {
        title: "Let occasion and imagery work together",
        reason:
          "A visitor planning an event often starts with a desired look rather than a technical treatment name.",
        implementation:
          "The lookbook includes bridal, mehndi, walima, engagement and party categories; packages explain how consultations and treatments are grouped.",
        inspect:
          "Inspect the lookbook category controls and a package’s View Details action.",
      },
      {
        title: "Keep branch choice within the request",
        reason:
          "An appointment enquiry needs a location as well as a service. Asking for it later adds another exchange.",
        implementation:
          "The booking interface includes service, location, date and preferred-time choices alongside the visitor’s details.",
        inspect:
          "Read the location selector and appointment fields together; a request does not establish confirmed availability.",
      },
    ],
    evidence:
      "The public service chapters, package and lookbook controls, location choices and enquiry fields were reviewed at desktop and mobile sizes on 7 December 2026. This is Hamid’s self-directed design/development demo. Placeholder reviews, displayed prices, treatment imagery and branch information are concept content, not verified salon results or availability.",
    answers: [
      {
        question: "Who built the Aurelia beauty salon website?",
        answer:
          "Hamid designed and developed Aurelia Beauty Lounge as a self-directed salon website demo, with service discovery, bridal browsing and branch-aware appointment requests.",
      },
      {
        question: "How does the demo organise salon services?",
        answer:
          "It begins with hair, skin, nails and bridal categories, then adds a treatment menu, offers, lookbook categories and occasion-led packages.",
      },
      {
        question: "Is a booking request a confirmed appointment?",
        answer:
          "No confirmed appointment or message delivery is demonstrated by this portfolio review. A production salon would need approved service information, current branch schedules and an operated enquiry or booking process.",
      },
    ],
    relatedReading: [
      {
        title: "Review an enquiry form’s failure states",
        href: "/insights/enquiry-form-failure-states/",
      },
      {
        title: "Check the mobile launch journey",
        href: "/insights/mobile-website-launch-checklist/",
      },
    ],
    captures: [
      {
        src: "/images/projects/aurelia-beauty-discovery.webp",
        alt: "Aurelia Beauty Lounge website: The demo lookbook groups imagery by occasion, including bridal and event looks.",
        caption:
          "The demo lookbook groups imagery by occasion, including bridal and event looks.",
        width: 1440,
        height: 960,
      },
      {
        src: "/images/projects/aurelia-beauty-journey.webp",
        alt: "Aurelia Beauty Lounge website: The appointment request includes service, branch and preferred timing; the displayed choices do not establish availability.",
        caption:
          "The appointment request includes service, branch and preferred timing; the displayed choices do not establish availability.",
        width: 1440,
        height: 960,
      },
    ],
  },
  "carpe-diem": {
    metaTitle: "Barbershop Website Design — Carpe Diem Demo | Hamid",
    metaDescription:
      "Explore Hamid’s barbershop website design demo: grooming services, barber profiles, gallery categories and clear booking entry points on desktop and mobile.",
    reviewedAt: "2026-12-07",
    questionsTitle: "About this barbershop website demo.",
    idea: "A barbershop website can explain more than the name of a haircut. Carpe Diem is a self-directed design and development demo that connects a service menu, barber profiles and a filtered work gallery with booking entry points. The dark editorial presentation gives the imagined shop a recognisable setting, while service-specific actions help a visitor move from browsing a style to deciding what to ask for.",
    highlights: [
      "Five grooming service entries",
      "Service-specific booking paths",
      "Clearly marked demo barber profiles",
      "Cuts, fade, beard and shop gallery categories",
      "Visit information and mobile navigation",
    ],
    journey: [
      "Understand the grooming offer and atmosphere.",
      "Compare a service, barber or gallery category.",
      "Open the booking or contact destination.",
    ],
    desktop:
      "The opening places the grooming message over large shop imagery. The service menu and barber profiles give the presentation a clear reading order.",
    mobile:
      "The narrow layout retains the strong type and service actions, with the profile and gallery sections available beneath the opening.",
    decisions: [
      {
        title: "Make the service choice concrete",
        reason:
          "A visitor looking for a fade, a beard appointment or a fuller grooming session needs to distinguish the available options.",
        implementation:
          "The menu separates a signature cut, skin fade, beard design, cut-and-beard and executive grooming, each with a booking action.",
        inspect:
          "Compare the service descriptions before following View Booking.",
      },
      {
        title: "Give profiles a role in the journey",
        reason:
          "Showing specialties can help someone decide what to ask about before reaching a booking system.",
        implementation:
          "The barber area pairs each demo profile with a named specialty and a corresponding booking link.",
        inspect: "Read the demo-profile disclosure above the barber cards.",
      },
      {
        title: "Keep the gallery relevant to a specific style",
        reason:
          "Someone interested in beard work should be able to narrow the imagery without searching the entire page.",
        implementation:
          "Gallery controls separate cuts, fades, beard work, details and shop images.",
        inspect:
          "Switch between gallery categories and compare the resulting images.",
      },
    ],
    evidence:
      "The service menu, profile disclosures, gallery categories and booking destinations were inspected on 7 December 2026. Hamid confirmed this as his self-directed design/development demo. The source identifies sample testimonials and imagery; awards, ratings, shop details and completed bookings are not verified results of this project.",
    answers: [
      {
        question: "Who designed the Carpe Diem barbershop website?",
        answer:
          "Hamid designed and developed this self-directed barbershop website demo. The case study covers its service, profile, gallery and booking-entry structure.",
      },
      {
        question: "What makes the barber website journey useful?",
        answer:
          "Visitors can compare grooming services, inspect a barber’s displayed specialty and narrow the gallery before choosing a booking or contact link.",
      },
      {
        question: "Are the barbers, reviews and bookings verified?",
        answer:
          "The source labels the profiles, imagery and testimonials as demonstration content. This review did not book an appointment or establish a commercial relationship with the named shop.",
      },
    ],
    relatedReading: [
      {
        title: "Make the service page answer useful questions",
        href: "/insights/ai-search-service-page-checklist/",
      },
      {
        title: "Plan an accessible mobile launch",
        href: "/insights/mobile-website-launch-checklist/",
      },
    ],
    captures: [
      {
        src: "/images/projects/carpe-diem-discovery.webp",
        alt: "Carpe Diem Barbershop website: The demo grooming menu gives each service its own description and booking entry.",
        caption:
          "The demo grooming menu gives each service its own description and booking entry.",
        width: 1440,
        height: 960,
      },
      {
        src: "/images/projects/carpe-diem-journey.webp",
        alt: "Carpe Diem Barbershop website: The gallery categories let visitors focus on the type of grooming imagery they want to inspect.",
        caption:
          "The gallery categories let visitors focus on the type of grooming imagery they want to inspect.",
        width: 1440,
        height: 960,
      },
    ],
  },
  "fortress-events": {
    metaTitle: "Wedding Venue Website Design — Fortress Demo | Hamid",
    metaDescription:
      "Explore Hamid’s wedding venue website demo with hall discovery, event categories, venue imagery and a structured date-and-guest enquiry journey.",
    reviewedAt: "2026-12-07",
    questionsTitle: "About the Fortress venue website demo.",
    idea: "Wedding venue website design works best when the atmosphere leads into useful planning information. Fortress Events Complex is a self-directed design and development demo built around that transition: explore the venue, inspect the presented hall, recognise the event type and bring a date and guest estimate into an enquiry. The visual sequence follows the experience of a celebration rather than relying on a grid of unrelated venue photographs.",
    highlights: [
      "Hall discovery and detail presentation",
      "Wedding, reception and corporate event categories",
      "An arrival-to-dining visual journey",
      "Venue gallery category controls",
      "Event, hall, date and guest-count enquiry fields",
    ],
    journey: [
      "Explore the venue and its presented hall.",
      "Consider the event type and visual setting.",
      "Share date, guest estimate and requirements in an enquiry.",
    ],
    desktop:
      "The wide imagery introduces the setting before the hall, event categories and celebration sequence. The enquiry has its own section further down the page.",
    mobile:
      "The same story becomes a vertical sequence, bringing the hall and gallery into a narrower crop before the event enquiry fields.",
    decisions: [
      {
        title: "Move from setting to practical hall detail",
        reason:
          "A venue visitor needs both an impression of the room and a way to investigate its suitability.",
        implementation:
          "Hall discovery introduces the presented Kohsar Hall, followed by detail, gallery and request actions. Capacity and feature information are identified as available on request.",
        inspect:
          "Follow the hall entry into the detail presentation rather than inferring capacity from a photograph.",
      },
      {
        title: "Show how the celebration unfolds",
        reason:
          "Arrival, gathering and dining are different moments in assessing a venue. A sequence gives the imagery a planning context.",
        implementation:
          "The wedding journey moves through arrival, welcome, celebration, dining and memories, alongside event-type and gallery sections.",
        inspect:
          "Compare that sequence with the event categories and venue gallery.",
      },
      {
        title: "Treat availability as a conversation",
        reason:
          "A date field cannot establish whether a venue is available or suitable for the full brief.",
        implementation:
          "The enquiry collects event type, preferred hall, date, guests and notes; the interface says availability is confirmed by the venue team.",
        inspect: "Read the confirmation note beneath the enquiry action.",
      },
    ],
    evidence:
      "The hall presentation, event categories, visual journey, gallery and enquiry fields were reviewed on 7 December 2026. Hamid confirmed the design/development demo role. The review documents a venue-discovery interface; it does not verify real hall inventory, customer events, date availability, delivery or a venue booking.",
    answers: [
      {
        question: "Who created the Fortress venue website demo?",
        answer:
          "Hamid designed and developed this self-directed wedding and event venue website concept, covering hall discovery through a structured event enquiry.",
      },
      {
        question: "What information does the event enquiry collect?",
        answer:
          "The visible form includes name, phone, event type, preferred hall, event date, guest count and additional notes.",
      },
      {
        question: "Can the website confirm an available wedding date?",
        answer:
          "The interface explicitly treats the form as an enquiry and leaves availability confirmation to the venue team. No real date was reserved during this review.",
      },
    ],
    relatedReading: [
      {
        title: "Prepare the brief for a business website",
        href: "/blog/business-website-brief/",
      },
      {
        title: "Understand the stages of an enquiry",
        href: "/insights/measure-whatsapp-enquiries/",
      },
    ],
    captures: [
      {
        src: "/images/projects/fortress-events-discovery.webp",
        alt: "Fortress Events Complex website: The demo hall-discovery area connects the room presentation with further detail and enquiries.",
        caption:
          "The demo hall-discovery area connects the room presentation with further detail and enquiries.",
        width: 1440,
        height: 960,
      },
      {
        src: "/images/projects/fortress-events-journey.webp",
        alt: "Fortress Events Complex website: The event enquiry collects date, hall and guest preferences, while leaving availability to operator confirmation.",
        caption:
          "The event enquiry collects date, hall and guest preferences, while leaving availability to operator confirmation.",
        width: 1440,
        height: 960,
      },
    ],
  },
  "infinity-salon": {
    metaTitle: "Hair Salon Website Design — Infinity Salon Demo | Hamid",
    metaDescription:
      "Read Hamid’s hair salon website demo walkthrough: a detailed beauty service menu, studio gallery, expert profiles and appointment-request interface.",
    reviewedAt: "2026-12-07",
    questionsTitle: "About the Infinity Salon website demo.",
    idea: "Infinity Salon is Hamid’s self-directed hair and beauty salon website design demo. Its central task is to connect a broad treatment menu with a clear appointment request: visitors can inspect hair, skin, makeup and beauty services, look through studio imagery and find the relevant contact route. The quieter light presentation gives this concept a different role from Aurelia’s category-led editorial layout.",
    highlights: [
      "Detailed hair and beauty service menu",
      "Studio imagery and transformation presentation",
      "Expert-profile section",
      "Service, preferred date and time request fields",
      "Location, call and WhatsApp destinations",
    ],
    journey: [
      "Find the relevant hair or beauty treatment.",
      "Inspect the studio presentation and expert profiles.",
      "Request an appointment with service and timing context.",
    ],
    desktop:
      "The opening pairs salon imagery with a concise service message and appointment/call choices. A broader menu explains the individual treatments below.",
    mobile:
      "The service menu becomes a longer single-column reading path. Appointment fields and direct contact destinations follow the studio and expert presentation.",
    decisions: [
      {
        title: "Make a large menu easy to inspect",
        reason:
          "A visitor may know the exact service they want, such as hair colour or a manicure, rather than a broad beauty category.",
        implementation:
          "The menu lists individual services across hair cutting, styling, colour, treatments, skincare, makeup and nails.",
        inspect:
          "Look for the named treatment before proceeding to the appointment selector.",
      },
      {
        title: "Use studio context alongside the menu",
        reason:
          "A list explains what is offered, while imagery and profile structure communicate the intended atmosphere and consultation experience.",
        implementation:
          "The page includes studio images, a transformation area and an expert-profile section between service discovery and contact.",
        inspect:
          "Compare the studio gallery with the menu’s functional service descriptions.",
      },
      {
        title: "Keep appointment preferences explicit",
        reason:
          "A useful request needs a service and timing preference without implying that the slot has already been accepted.",
        implementation:
          "The request interface provides a service selector, date, time and message, with separate phone and WhatsApp destinations.",
        inspect:
          "Read the visible fields and contact options before entering personal details.",
      },
    ],
    evidence:
      "The current salon menu, imagery, profiles, appointment interface and contact destinations were inspected on 7 December 2026. This is an owner-confirmed self-directed design/development demo. Displayed ratings, review totals, experience claims, staff identities and appointments are not independently verified business results.",
    answers: [
      {
        question: "Who designed and developed the Infinity Salon demo?",
        answer:
          "Hamid designed and developed the Infinity Salon website as a self-directed demonstration of a hair and beauty service website.",
      },
      {
        question: "How does the salon website support appointment enquiries?",
        answer:
          "Visitors can identify a named treatment and use the request interface to add a service, preferred date, time and message, or choose a direct contact destination.",
      },
      {
        question: "Does the case study verify salon reviews or bookings?",
        answer:
          "No. It documents the interface and owner-confirmed build role. Real reviews, staff credentials, availability and enquiry delivery need separate verification before a commercial launch.",
      },
    ],
    relatedReading: [
      {
        title: "Check an enquiry form before launch",
        href: "/insights/enquiry-form-failure-states/",
      },
      {
        title: "Write useful service-page answers",
        href: "/insights/ai-search-service-page-checklist/",
      },
    ],
    captures: [
      {
        src: "/images/projects/infinity-salon-discovery.webp",
        alt: "Infinity Salon website: The detailed demo menu gives individual hair and beauty services a visible place.",
        caption:
          "The detailed demo menu gives individual hair and beauty services a visible place.",
        width: 1440,
        height: 960,
      },
      {
        src: "/images/projects/infinity-salon-journey.webp",
        alt: "Infinity Salon website: The appointment interface keeps service and timing preferences within the request.",
        caption:
          "The appointment interface keeps service and timing preferences within the request.",
        width: 1440,
        height: 960,
      },
    ],
  },
  "defence-marquee": {
    metaTitle: "Wedding Marquee Website Design — Defence Demo | Hamid",
    metaDescription:
      "See Hamid’s wedding marquee website demo with event categories, a filtered venue gallery and a visit request organised around date and guest requirements.",
    reviewedAt: "2026-12-07",
    questionsTitle: "About the Defence Marquee website demo.",
    idea: "A wedding marquee website has to help a visitor judge the setting and arrange a useful visit. This self-directed design and development demo for Defence Marquee brings venue imagery, occasion categories and a filtered gallery into a visit-request journey. Compared with Fortress’s hall-discovery sequence, this concept puts more emphasis on the room’s visual details, the type of celebration and the questions to discuss before confirming a date.",
    highlights: [
      "Venue introduction and event categories",
      "Hall setup, floral décor, dining and wedding gallery filters",
      "Gallery-image detail controls",
      "Visit request with date and guest estimate",
      "Location and expandable planning questions",
    ],
    journey: [
      "Explore the room and event possibilities.",
      "Narrow the gallery to the details that matter.",
      "Request a visit with event and date context.",
    ],
    desktop:
      "A large venue photograph and visit/gallery actions lead into room details, event types and the category-filtered image collection.",
    mobile:
      "The photography and visit action remain prominent, while the gallery, planning questions and request form stack into a single-column path.",
    decisions: [
      {
        title: "Separate the occasion from the setting",
        reason:
          "The same room can be considered for several kinds of event. Visitors need to assess both what it looks like and how their occasion fits.",
        implementation:
          "Wedding, walima, mehndi, engagement and corporate-event entries sit alongside venue information and imagery.",
        inspect:
          "Compare the event categories with the visual detail in the venue section.",
      },
      {
        title: "Let the gallery answer a focused question",
        reason:
          "Someone planning dining or stage décor should be able to inspect that part of the setting without scrolling through every image.",
        implementation:
          "Gallery controls distinguish hall setup, floral décor, dining and weddings, with image detail buttons.",
        inspect: "Switch a gallery category, then inspect an individual image.",
      },
      {
        title: "Use a visit request as the next commitment",
        reason:
          "A venue enquiry needs more context than a name, but should leave availability and arrangements open to a real conversation.",
        implementation:
          "The visit form includes event type, preferred date, guest estimate and a message. Planning questions explain how to discuss availability and quotations.",
        inspect: "Read the visit fields and the availability answer together.",
      },
    ],
    evidence:
      "The venue presentation, gallery categories, planning questions and visit-request fields were reviewed on 7 December 2026. Hamid confirmed this self-directed design/development demo. Capacity figures, ratings, reviews, the operating venue identity and completed events are not verified outcomes of the website project.",
    answers: [
      {
        question: "Who built this wedding marquee website demo?",
        answer:
          "Hamid designed and developed the Defence Marquee concept as a self-directed website demonstration, with venue discovery and visit enquiries.",
      },
      {
        question: "What is different about its venue gallery?",
        answer:
          "The gallery separates hall setup, floral décor, dining and weddings so a visitor can inspect a relevant part of the event setting.",
      },
      {
        question: "Does the visit request reserve a date?",
        answer:
          "No reservation or message delivery was established in this review. The interface asks for event preferences; a production venue would need to confirm availability and arrangements.",
      },
    ],
    relatedReading: [
      {
        title: "Plan the website’s enquiry journey",
        href: "/blog/business-website-brief/",
      },
      {
        title: "Review the mobile launch checklist",
        href: "/insights/mobile-website-launch-checklist/",
      },
    ],
    captures: [
      {
        src: "/images/projects/defence-marquee-discovery.webp",
        alt: "Defence Marquee & Event Complex website: Gallery categories separate room setup, décor, dining and wedding imagery in the concept.",
        caption:
          "Gallery categories separate room setup, décor, dining and wedding imagery in the concept.",
        width: 1440,
        height: 960,
      },
      {
        src: "/images/projects/defence-marquee-journey.webp",
        alt: "Defence Marquee & Event Complex website: The visit-enquiry interface collects the event context before a venue conversation.",
        caption:
          "The visit-enquiry interface collects the event context before a venue conversation.",
        width: 1440,
        height: 960,
      },
    ],
  },
  "bespoke-tailors": {
    metaTitle: "Tailor Website Design — Bespoke Tailors Demo | Hamid",
    metaDescription:
      "Explore Hamid’s bespoke tailor website demo: suit collections, a fabric library, lookbook browsing and a style quiz leading toward a fitting conversation.",
    reviewedAt: "2026-12-07",
    questionsTitle: "About this bespoke tailor website demo.",
    idea: "A bespoke tailor website needs to connect visual preference with a conversation about fit. Hamid’s self-directed Bespoke Tailors design and development demo does that through suit collections, a fabric library, lookbook references and a style-direction quiz. The interface treats cloth, silhouette and occasion as related decisions, so a visitor can arrive at a fitting conversation with something more useful than a generic contact message.",
    highlights: [
      "Suit, three-piece, double-breasted and tuxedo entries",
      "Suiting, formal, tuxedo and seasonal fabric categories",
      "Fabric-to-silhouette visual preview",
      "Occasion-led lookbook",
      "Three-choice style-direction exercise",
    ],
    journey: [
      "Explore an occasion, silhouette or suit type.",
      "Compare fabric and lookbook references.",
      "Use the style exercise to begin a fitting conversation.",
    ],
    desktop:
      "The editorial opening leads into a four-stage fitting explanation and image-led suit and fabric sections. Large type and close detail establish the tailoring direction.",
    mobile:
      "The suit, fabric and lookbook sections form a narrower sequence. Style choices and consultation actions stay attached to their relevant content.",
    decisions: [
      {
        title: "Explain the process alongside the product",
        reason:
          "Someone commissioning a garment needs to understand the consultation and fitting stages as well as its appearance.",
        implementation:
          "The demo presents consult, measure, craft and refine as a visible sequence before the collection.",
        inspect: "Read the four stages before opening a suit entry.",
      },
      {
        title: "Connect cloth with silhouette",
        reason:
          "Fabric categories alone can feel abstract. A visual reference makes it easier to discuss the intended direction.",
        implementation:
          "The fabric library includes category filters and a silhouette preview explicitly described as a visual reference.",
        inspect:
          "Compare the fabric controls, preview and note that final cloth and cut require in-person confirmation.",
      },
      {
        title: "Turn preferences into a conversation starter",
        reason:
          "Occasion, silhouette and colour help narrow a brief without pretending that a quiz replaces a fitting.",
        implementation:
          "The style exercise asks for three choices before revealing a direction. Consultation links remain the next step.",
        inspect:
          "Choose an occasion, silhouette and colour, then inspect the displayed direction.",
      },
    ],
    evidence:
      "The fitting sequence, collections, fabric controls, lookbook and style exercise were reviewed on 7 December 2026. Hamid confirmed design and development of this self-directed demo. Reference imagery, fabric names and fitting destinations do not verify cloth inventory, supplier relationships or completed garments.",
    answers: [
      {
        question: "Who designed and developed this tailor website?",
        answer:
          "Hamid created Bespoke Tailors Islamabad as a self-directed tailor website design and development demo.",
      },
      {
        question: "What does the tailoring style quiz do?",
        answer:
          "It combines an occasion, silhouette and colour preference into a starting direction for a fitting conversation. It is an inspiration exercise rather than a measurement or garment-order system.",
      },
      {
        question: "Are the fabrics and fittings commercially verified?",
        answer:
          "This walkthrough documents the demo interface. Real cloth availability, image rights, supplier relationships, fitting schedules and garment delivery would need approval and operational verification.",
      },
    ],
    relatedReading: [
      {
        title: "Turn a website idea into a useful brief",
        href: "/blog/business-website-brief/",
      },
      {
        title: "Decide between a landing page and a full website",
        href: "/blog/landing-page-or-full-website/",
      },
    ],
    captures: [
      {
        src: "/images/projects/bespoke-tailors-discovery.webp",
        alt: "Bespoke Tailors Islamabad website: The fabric library uses categories and visual references to explain a tailoring direction.",
        caption:
          "The fabric library uses categories and visual references to explain a tailoring direction.",
        width: 1440,
        height: 960,
      },
      {
        src: "/images/projects/bespoke-tailors-journey.webp",
        alt: "Bespoke Tailors Islamabad website: The style exercise collects occasion, silhouette and colour preferences as a starting point for discussion.",
        caption:
          "The style exercise collects occasion, silhouette and colour preferences as a starting point for discussion.",
        width: 1440,
        height: 960,
      },
    ],
  },
  "luxury-florist": {
    metaTitle: "Florist Website Design — Luxury Florist Demo | Hamid",
    metaDescription:
      "See Hamid’s florist website design demo with occasion-led browsing, sample arrangements, bouquet preferences and a personalised gift-message preview.",
    reviewedAt: "2026-12-07",
    questionsTitle: "About this florist and gifting website demo.",
    idea: "Florist website design often begins with an occasion rather than a product name. This self-directed design and development demo for The Luxury Florist uses that idea to connect gifting intentions with sample arrangements, bouquet preferences and a personal card message. Its request builder makes the details of a gift easier to discuss while keeping design, price and delivery confirmation with the operator.",
    highlights: [
      "Occasion-led discovery",
      "Sample arrangement cards with quick-view controls",
      "A six-part bouquet request builder",
      "Personalised card-message preview",
      "Separate wedding and corporate-gifting enquiry paths",
    ],
    journey: [
      "Start with the occasion and a sample arrangement.",
      "Choose style, colour, gift and message preferences.",
      "Prepare a request for design and delivery confirmation.",
    ],
    desktop:
      "Oversized floral imagery and editorial type introduce the gifting idea, followed by occasion choices and a deliberately small sample catalogue.",
    mobile:
      "Occasion cards, arrangements and request choices stack into a narrow reading path. The message preview keeps the personal detail visible.",
    decisions: [
      {
        title: "Start with the moment the gift is for",
        reason:
          "A visitor may know the occasion before knowing which flowers or arrangement format to choose.",
        implementation:
          "Birthday, anniversary, congratulations, sympathy and other occasion entries precede the signature collection.",
        inspect:
          "Compare an occasion entry with the more product-oriented sample catalogue.",
      },
      {
        title: "Collect the details that make a custom request useful",
        reason:
          "Style, colour, additions, wording and delivery preference all affect an arrangement brief.",
        implementation:
          "The builder separates those decisions into six parts and explains that it prepares a request without taking payment.",
        inspect:
          "Read the request note below the builder before using its external message action.",
      },
      {
        title: "Show the personal message in context",
        reason:
          "Seeing a card preview can help someone refine the wording before they discuss a gift.",
        implementation:
          "The Love Notes area provides recipient, message and sender fields alongside a visual card preview.",
        inspect:
          "Compare the entered message with the preview; the interaction is part of the concept.",
      },
    ],
    evidence:
      "The occasion controls, sample collection, request builder, card-message interface and event-enquiry destinations were reviewed on 7 December 2026. Hamid confirmed this self-directed design/development demo. The source marks sample pieces, placeholder prices and review slots; no purchase, flower inventory, delivery or published business result is established here.",
    answers: [
      {
        question: "Who created this florist website design demo?",
        answer:
          "Hamid designed and developed The Luxury Florist concept to explore occasion-led flower browsing and detailed gift requests.",
      },
      {
        question: "Does the bouquet builder take payment?",
        answer:
          "The interface says it prepares a request and charges nothing there. Arrangement design, pricing and delivery are intended to be confirmed separately.",
      },
      {
        question: "Are the arrangements and prices live inventory?",
        answer:
          "The source identifies demo pieces and placeholder prices. A commercial florist would need its own approved photographs, current stock, pricing, delivery rules and enquiry handling.",
      },
    ],
    relatedReading: [
      {
        title: "Map the business website brief",
        href: "/blog/business-website-brief/",
      },
      {
        title: "Measure the steps between a click and an enquiry",
        href: "/insights/measure-whatsapp-enquiries/",
      },
    ],
    captures: [
      {
        src: "/images/projects/luxury-florist-discovery.webp",
        alt: "The Luxury Florist website: The sample arrangement catalogue shows the product-card and quick-view structure; prices are placeholders.",
        caption:
          "The sample arrangement catalogue shows the product-card and quick-view structure; prices are placeholders.",
        width: 1440,
        height: 960,
      },
      {
        src: "/images/projects/luxury-florist-journey.webp",
        alt: "The Luxury Florist website: The builder separates gift preferences into a request, with design, price and delivery left for confirmation.",
        caption:
          "The builder separates gift preferences into a request, with design, price and delivery left for confirmation.",
        width: 1440,
        height: 960,
      },
    ],
  },
  "iron-lodge": {
    metaTitle: "Gym Website Design — Iron Lodge Demo | Hamid",
    metaDescription:
      "Explore Hamid’s gym website demo: training zones, membership-plan comparisons, coach profiles and a trial-pass enquiry journey across desktop and mobile.",
    reviewedAt: "2026-12-07",
    questionsTitle: "About the Iron Lodge gym website demo.",
    idea: "A gym website needs to help a prospective member understand the space, compare the offer and decide how to try it. Iron Lodge is a self-directed design and development demo that follows that sequence with training zones, membership comparisons, coach-profile layouts and a trial-pass enquiry. Its bold training imagery supports the atmosphere while the plan structure gives visitors something concrete to compare.",
    highlights: [
      "Strength, functional, cardio and recovery zone presentation",
      "Three membership comparison cards",
      "Coach-profile layouts",
      "A trial-pass enquiry interface",
      "Expandable membership and visit questions",
    ],
    journey: [
      "Inspect the training space and facility zones.",
      "Compare the displayed membership options.",
      "Explore coaching information and request a trial conversation.",
    ],
    desktop:
      "A strong training image and large headline lead into facilities and a side-by-side membership comparison. Trial and plan actions are separate entry points.",
    mobile:
      "Facilities, plans and coach cards form a vertical sequence. The trial action and practical questions remain easy to find along the page.",
    decisions: [
      {
        title: "Explain the training environment first",
        reason:
          "A prospective member wants to know what kind of training the space is designed to support before comparing a plan.",
        implementation:
          "The demo introduces strength, functional, cardio and recovery zones with short descriptions.",
        inspect:
          "Compare the four facility sections with the plan features later in the page.",
      },
      {
        title: "Make membership differences scannable",
        reason:
          "A price alone does not explain whether coaching, classes or other access is included.",
        implementation:
          "Three plan cards use a shared feature structure and separate contact actions.",
        inspect:
          "Read one feature across the plan cards; prices and inclusions are sample commercial content.",
      },
      {
        title: "Offer a smaller first step",
        reason:
          "Someone assessing a gym may prefer to discuss a visit before choosing a longer commitment.",
        implementation:
          "The page provides a trial-pass enquiry alongside membership and WhatsApp destinations, supported by practical questions.",
        inspect:
          "Follow the trial action and inspect the fields without treating the interface as an issued pass.",
      },
    ],
    evidence:
      "Facility presentation, membership cards, coach profiles, trial fields and expandable questions were reviewed on 7 December 2026. Hamid confirmed the self-directed design/development role. Member counts, coaching credentials, reviews, physical transformations, health outcomes and displayed prices are demonstration content, not verified results of this website.",
    answers: [
      {
        question: "Who built the Iron Lodge gym website demo?",
        answer:
          "Hamid designed and developed Iron Lodge as a self-directed gym website concept, connecting facilities and memberships with a trial enquiry.",
      },
      {
        question: "How does this fitness website compare memberships?",
        answer:
          "The visible plan cards share feature categories so visitors can compare the presented access, coaching and extras before choosing a contact route.",
      },
      {
        question:
          "Does the walkthrough verify training results or a free pass?",
        answer:
          "No. It documents the website and its request interface. Actual memberships, trial availability, coach credentials and any fitness or health results require independent evidence and operator confirmation.",
      },
    ],
    relatedReading: [
      {
        title: "Build the website brief around a useful action",
        href: "/blog/business-website-brief/",
      },
      {
        title: "Check mobile usability before launch",
        href: "/insights/mobile-website-launch-checklist/",
      },
    ],
    captures: [
      {
        src: "/images/projects/iron-lodge-discovery.webp",
        alt: "Iron Lodge Gym website: The demo membership cards share feature categories for comparison; displayed prices are sample content.",
        caption:
          "The demo membership cards share feature categories for comparison; displayed prices are sample content.",
        width: 1440,
        height: 960,
      },
      {
        src: "/images/projects/iron-lodge-journey.webp",
        alt: "Iron Lodge Gym website: The trial-pass area shows a smaller enquiry step. The capture is not an issued pass or a membership result.",
        caption:
          "The trial-pass area shows a smaller enquiry step. The capture is not an issued pass or a membership result.",
        width: 1440,
        height: 960,
      },
    ],
  },
  "davis-portfolio": {
    metaTitle: "Designer Portfolio Website — Davis Demo | Hamid",
    metaDescription:
      "Read Hamid’s designer portfolio website demo walkthrough, connecting a fictional visual-designer profile with project browsing, skills, résumé and contact.",
    reviewedAt: "2026-12-07",
    questionsTitle: "About the Davis portfolio website demo.",
    idea: "A designer portfolio website has to connect an introduction with evidence of the work and a way to make contact. Davis is Hamid’s self-directed design and development demo for that structure, using a fictional visual-designer persona. It brings service descriptions, skills, project entries and résumé sections into one navigable page. The persona’s biography, education and employment history are sample content rather than Hamid’s own credentials.",
    highlights: [
      "Visual-designer introduction and About section",
      "Service and skills presentation",
      "Project entries with technology labels and external actions",
      "Experience and education résumé layouts",
      "Contact form and social-profile destinations",
    ],
    journey: [
      "Read the sample designer introduction and services.",
      "Inspect the project and résumé presentation.",
      "Find the relevant contact or profile destination.",
    ],
    desktop:
      "The opening gives the persona a large introduction alongside its visual identity, with page navigation linking to work, résumé and contact sections.",
    mobile:
      "The identity, service, project and résumé sections move into a narrower vertical composition, retaining the same content hierarchy.",
    decisions: [
      {
        title: "Make the first introduction specific",
        reason:
          "A portfolio reader needs a clear sense of the role before deciding which work samples to inspect.",
        implementation:
          "The opening identifies a visual designer, with About and service sections explaining the intended practice.",
        inspect:
          "Read the role and introduction as part of a fictional portfolio persona.",
      },
      {
        title: "Put projects and background within the same journey",
        reason:
          "Someone assessing a creative portfolio often moves between the work, capabilities and professional context.",
        implementation:
          "The page includes project entries, skill labels and experience/education layouts with section navigation.",
        inspect:
          "Follow Portfolio and Resume from the navigation and compare their different types of information.",
      },
      {
        title: "Keep contact close to the assessment",
        reason:
          "A reader who has seen enough should be able to move from the work to an enquiry without finding another site.",
        implementation:
          "Hire Me, the contact section and profile destinations provide several entry points into a conversation.",
        inspect:
          "Inspect the contact fields and external destinations; their availability and delivery are separate from the layout.",
      },
    ],
    evidence:
      "The portfolio’s current desktop/mobile presentation, section navigation, project entries, résumé and contact fields were reviewed on 7 December 2026. Hamid confirmed design and development of the demo. The fictional persona’s career, testimonials, education, contact details and nested sample projects are not claims about Hamid or verified client outcomes.",
    answers: [
      {
        question: "Who designed and developed the Davis portfolio website?",
        answer:
          "Hamid designed and developed the Davis website as a self-directed portfolio demo. Davis is the sample designer identity used within the interface.",
      },
      {
        question: "Is the résumé Hamid’s employment history?",
        answer:
          "No. The Davis persona, résumé, education and testimonial content belong to the demonstration. Hamid’s actual identity and experience are presented separately on this portfolio’s About page.",
      },
      {
        question: "What can a business learn from this portfolio layout?",
        answer:
          "It shows how an introduction, service information, project entries, résumé and contact section can form a clear evaluation journey. A real launch needs approved biography, project evidence, working destinations and secure contact delivery.",
      },
    ],
    relatedReading: [
      {
        title: "Use project demos as honest evidence",
        href: "/insights/portfolio-search-readiness/",
      },
      {
        title: "Prepare the website brief",
        href: "/blog/business-website-brief/",
      },
    ],
    captures: [
      {
        src: "/images/projects/davis-portfolio-discovery.webp",
        alt: "Davis — Designer Portfolio website: The fictional designer’s project area demonstrates portfolio presentation and external action placement.",
        caption:
          "The fictional designer’s project area demonstrates portfolio presentation and external action placement.",
        width: 1440,
        height: 960,
      },
      {
        src: "/images/projects/davis-portfolio-journey.webp",
        alt: "Davis — Designer Portfolio website: The sample résumé demonstrates layout and hierarchy; its jobs and qualifications are not Hamid’s credentials.",
        caption:
          "The sample résumé demonstrates layout and hierarchy; its jobs and qualifications are not Hamid’s credentials.",
        width: 1440,
        height: 960,
      },
    ],
  },
  "hamid-design-services": {
    metaTitle: "Graphic Design Services Website — Hamid Demo | Hamid",
    metaDescription:
      "Explore Hamid’s graphic design services website demo with portfolio imagery, process explanations, offer-card layouts and direct contact actions.",
    reviewedAt: "2026-12-07",
    questionsTitle: "About this graphic design services website demo.",
    idea: "This self-directed graphic design services website demonstrates how a personal creative introduction can lead into work samples, a process explanation and a direct conversation. Hamid designed and developed the interface around prominent typography, portfolio imagery and offer-card layouts. The walkthrough focuses on those presentation decisions; the legacy subscription offers and promotional claims visible in the concept are not current service commitments from itshamid.com.",
    highlights: [
      "Personal graphic-design introduction",
      "Portfolio imagery and service positioning",
      "Process and offer-card sections",
      "Illustrative conversation presentation",
      "Expandable pre-enquiry questions and Hire Me actions",
    ],
    journey: [
      "Understand the presented creative service.",
      "Inspect the work, process and offer layout.",
      "Use the contact action to discuss an actual requirement.",
    ],
    desktop:
      "The opening gives the graphic-design message a large typographic presence and places portfolio imagery within the wider service presentation.",
    mobile:
      "The same introduction, portfolio, process and offer cards become a stacked reading sequence with contact actions between sections.",
    decisions: [
      {
        title: "Make the creative positioning visible",
        reason:
          "A visitor needs to understand the kind of design work being presented before reading packages or process copy.",
        implementation:
          "The page opens with a graphic-design introduction and a strong portfolio action.",
        inspect:
          "Compare the introduction with the imagery in the portfolio section.",
      },
      {
        title: "Show the shape of the engagement",
        reason:
          "Process and offer structures can help a visitor understand what to ask about, provided the actual terms are confirmed for a real service.",
        implementation:
          "The concept includes a step sequence and several offer-card layouts.",
        inspect:
          "Assess the information hierarchy and card structure rather than treating legacy plan text as a current offer.",
      },
      {
        title: "Answer questions near the contact decision",
        reason:
          "Visitors may need clarity on scope, formats and collaboration before starting a conversation.",
        implementation:
          "Expandable questions and repeated Hire Me actions sit near the service presentation.",
        inspect:
          "Open a question and inspect its placement relative to the contact action.",
      },
    ],
    evidence:
      "The current introduction, portfolio, process, offer-card layouts, questions and contact controls were reviewed on 7 December 2026. Hamid confirmed the self-directed design/development role. Sample metrics, testimonials, timing promises, subscription/account-access offers and guarantees shown in the source are not verified current offers, third-party authorisation or business results.",
    answers: [
      {
        question: "Who built this graphic design services website?",
        answer:
          "Hamid designed and developed the website as a self-directed graphic design services presentation demo.",
      },
      {
        question: "Are the displayed subscription plans current offers?",
        answer:
          "This portfolio page documents a demonstration interface. It does not establish current subscription pricing, account-access rights, third-party partnerships or delivery guarantees.",
      },
      {
        question: "What is the useful design pattern here?",
        answer:
          "The page connects a clear creative introduction with portfolio imagery, a process explanation, offer structures and pre-enquiry questions. A real service launch needs approved offers, genuine proof and working contact handling.",
      },
    ],
    relatedReading: [
      {
        title: "Clarify the scope in a website brief",
        href: "/blog/business-website-brief/",
      },
      {
        title: "Choose a landing page or a fuller website",
        href: "/blog/landing-page-or-full-website/",
      },
    ],
    captures: [
      {
        src: "/images/projects/hamid-design-services-discovery.webp",
        alt: "M. Hamid — Design Services website: The legacy demo’s offer-card structure is shown as a layout example, not current subscription terms.",
        caption:
          "The legacy demo’s offer-card structure is shown as a layout example, not current subscription terms.",
        width: 1440,
        height: 960,
      },
      {
        src: "/images/projects/hamid-design-services-journey.webp",
        alt: "M. Hamid — Design Services website: Expandable questions sit near the contact decision; the sample promises are not current commercial commitments.",
        caption:
          "Expandable questions sit near the contact decision; the sample promises are not current commercial commitments.",
        width: 1440,
        height: 960,
      },
    ],
  },
  luxwatch: {
    metaTitle: "Watch Store Website Design — LuxWatch Demo | Hamid",
    metaDescription:
      "See Hamid’s watch store website design demo with featured collections, new arrivals, product-card controls and a retail storytelling layout.",
    reviewedAt: "2026-12-07",
    questionsTitle: "About the LuxWatch storefront demo.",
    idea: "A watch store website needs to balance product comparison with the visual identity of the collection. LuxWatch is Hamid’s self-directed design and development demo for that balance, using featured watches, new arrivals and retail-storytelling sections. Product cards make the sample catalogue easy to scan, while cart and newsletter controls show where a fuller commerce journey would connect.",
    highlights: [
      "Featured watch collection",
      "New-arrival product section",
      "Sample product names, prices and sale labels",
      "Add to Cart controls and a cart indicator",
      "Brand-story and newsletter layouts",
    ],
    journey: [
      "Browse the featured watch collection.",
      "Compare sample product cards and new arrivals.",
      "Inspect the cart controls or continue through the storefront.",
    ],
    desktop:
      "The opening uses a large timepiece image and a collection action. Featured product cards establish a consistent visual comparison below.",
    mobile:
      "The catalogue moves into a narrower product sequence, retaining the product image, name, sample price and action within each card.",
    decisions: [
      {
        title: "Give product information a consistent place",
        reason:
          "A visitor comparing watches should not have to relearn the card structure for each item.",
        implementation:
          "Featured and new-arrival cards use repeated image, name, sample price and Add to Cart placement.",
        inspect:
          "Compare the information order across cards in both collections.",
      },
      {
        title: "Separate discovery from newness",
        reason:
          "A visitor browsing the collection and someone checking recent additions have different starting points.",
        implementation:
          "Featured Collection and New Arrivals are distinct sections, connected through the storefront’s navigation and collection links.",
        inspect:
          "Compare the sections without interpreting sample stock or sale labels as live availability.",
      },
      {
        title: "Show the wider retail journey without inventing transactions",
        reason:
          "A storefront layout can explain how browsing leads toward a cart, but a production store also needs payment, fulfilment and customer-support systems.",
        implementation:
          "The demo includes cart-facing controls, a story section and newsletter layouts alongside its catalogue.",
        inspect:
          "Inspect the cart indicator and product actions; this review did not enter checkout or complete a purchase.",
      },
    ],
    evidence:
      "The current collection, new-arrival, product-card, cart-control and newsletter presentation was inspected at desktop and mobile sizes on 7 December 2026. Hamid confirmed design and development of this self-directed demo. Brand heritage, prices, reviews, stock, sales and fulfilment are demonstration content rather than verified retail operations.",
    answers: [
      {
        question: "Who designed and developed the LuxWatch demo?",
        answer:
          "Hamid created LuxWatch as a self-directed watch storefront website design and development demo.",
      },
      {
        question: "What does the watch website design demonstrate?",
        answer:
          "It demonstrates collection discovery, repeated product-card information, new-arrival browsing and cart-facing controls within a retail presentation.",
      },
      {
        question:
          "Does this case study prove a working watch business or checkout?",
        answer:
          "No. The walkthrough documents the storefront interface. Product authenticity, stock, pricing, payment security, order fulfilment and business results require separate verification.",
      },
    ],
    relatedReading: [
      {
        title: "Define the scope of a business website",
        href: "/blog/business-website-brief/",
      },
      {
        title: "Check the mobile journey before launch",
        href: "/insights/mobile-website-launch-checklist/",
      },
    ],
    captures: [
      {
        src: "/images/projects/luxwatch-discovery.webp",
        alt: "LuxWatch website: Featured watch cards keep sample imagery, product name, price and action in a repeated structure.",
        caption:
          "Featured watch cards keep sample imagery, product name, price and action in a repeated structure.",
        width: 1440,
        height: 960,
      },
      {
        src: "/images/projects/luxwatch-journey.webp",
        alt: "LuxWatch website: New arrivals form a separate collection-discovery area. Displayed stock and retail claims are demonstration content.",
        caption:
          "New arrivals form a separate collection-discovery area. Displayed stock and retail claims are demonstration content.",
        width: 1440,
        height: 960,
      },
    ],
  },
};
