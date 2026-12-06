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

// The notes draw on the supplied captures and visible features of each website.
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
};
