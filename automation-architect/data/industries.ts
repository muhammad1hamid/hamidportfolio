import type { Industry, IndustryId, Question } from "../types";

const yesNo = [
  { value: "yes", label: "Yes" },
  { value: "no", label: "No" },
  { value: "unsure", label: "Not sure yet" },
];
const q = (
  id: string,
  label: string,
  help: string,
  when?: Question["when"],
): Question => ({ id, label, help, options: yesNo, ...(when ? { when } : {}) });
const make = (
  id: IndustryId,
  name: string,
  shortName: string,
  description: string,
  icon: string,
  processes: string[],
  questions: Question[],
  requestNoun: string,
  team: string,
  safety: string,
  channels = ["website", "whatsapp", "email"],
): Industry => ({
  id,
  name,
  shortName,
  description,
  icon,
  processes,
  questions,
  requestNoun,
  team,
  safety,
  channels,
});

export const industries: Industry[] = [
  make(
    "restaurant",
    "Restaurant & café",
    "Restaurant",
    "Menus, order requests and a clear route to the floor team.",
    "restaurant",
    ["enquiries", "orders", "bookings", "feedback"],
    [
      q(
        "reservations",
        "Do you accept reservation requests?",
        "A request still needs staff or an authorized booking system to confirm it.",
      ),
      q(
        "availability",
        "Is table availability kept in one reliable place?",
        "Needed before a system can check a requested slot.",
        { field: "reservations", value: "yes" },
      ),
      q(
        "whatsappOrders",
        "Do guests request orders through WhatsApp?",
        "Plan official, authorized messaging access; no unofficial sending.",
      ),
      q(
        "digitalMenu",
        "Is your current menu available digitally?",
        "Include who maintains prices, items and availability.",
      ),
    ],
    "table reservation",
    "Restaurant team",
    "Order and reservation requests stay pending until the responsible team confirms availability and details.",
  ),
  make(
    "real-estate",
    "Real estate",
    "Real estate",
    "Buyer preferences, qualified enquiries and viewing requests.",
    "building",
    ["enquiries", "leads", "inventory", "bookings"],
    [
      q(
        "inventory",
        "Is the property inventory kept up to date?",
        "The simulator uses labelled sample matching, never live listings.",
      ),
      q(
        "buyerQualification",
        "Do staff qualify buyers manually?",
        "Use agreed budget and preference criteria, with agent review.",
      ),
      q(
        "viewings",
        "Do you receive viewing requests?",
        "The listing agent remains responsible for confirmation.",
      ),
      q(
        "viewingCalendar",
        "Is there a shared viewing calendar?",
        "Account access and actual slot rules must be verified later.",
        { field: "viewings", value: "yes" },
      ),
    ],
    "property viewing",
    "Property agent",
    "Do not promise availability, financing eligibility or a confirmed viewing without an authorized source.",
  ),
  make(
    "clinic",
    "Clinic & healthcare administration",
    "Clinic",
    "Administrative appointment requests and reception handoff.",
    "clinic",
    ["enquiries", "bookings", "reminders", "reporting"],
    [
      q(
        "appointments",
        "Are appointment requests handled manually?",
        "Administrative preferences only; do not enter symptoms or patient records.",
      ),
      q(
        "reminders",
        "Are reception reminders sent manually?",
        "A real implementation needs consent and an approved channel.",
      ),
      q(
        "receptionOwner",
        "Is a reception team responsible for confirming requests?",
        "Human oversight is required for this planning scope.",
      ),
      q(
        "availability",
        "Is administrative slot availability maintained?",
        "No diagnosis, triage or treatment decisions are part of this tool.",
      ),
    ],
    "administrative appointment",
    "Reception team",
    "Administration only. Never enter medical records. Clinical questions go to qualified staff; no diagnosis or treatment logic is provided.",
  ),
  make(
    "ecommerce",
    "E-commerce",
    "E-commerce",
    "Product questions, order updates and support routing.",
    "shop",
    ["enquiries", "orders", "inventory", "support"],
    [
      q(
        "productData",
        "Is product information maintained in one catalogue?",
        "Descriptions, availability and policies need an approved source.",
      ),
      q(
        "orderSystem",
        "Can staff look up order status in an existing system?",
        "A customer must be authorized to access the requested record.",
      ),
      q(
        "returns",
        "Do staff route return requests manually?",
        "Policy exceptions and refund decisions stay with an authorized person.",
      ),
      q(
        "supportOwner",
        "Is a named team responsible for support exceptions?",
        "Use a real owner and a clear fallback before implementation.",
      ),
    ],
    "order support request",
    "Support team",
    "Verify customer identity before sharing order details. Refunds and payment changes require separate authority.",
  ),
  make(
    "car-rental",
    "Car rental",
    "Car rental",
    "Vehicle preferences, availability requests and rental handoff.",
    "car",
    ["enquiries", "inventory", "bookings", "reminders"],
    [
      q(
        "inventory",
        "Is vehicle availability maintained digitally?",
        "A request is not a confirmed rental.",
      ),
      q(
        "rentalRequests",
        "Are rental requests collected manually?",
        "Collect dates and vehicle preferences, not identity documents here.",
      ),
      q(
        "approvalOwner",
        "Does a person review rental eligibility and deposits?",
        "The planner never makes eligibility or payment decisions.",
      ),
    ],
    "rental request",
    "Rental desk",
    "Staff verify availability, rental eligibility, documents and deposits outside this planner.",
  ),
  make(
    "salon",
    "Salon & spa",
    "Salon",
    "Service questions and appointment requests without double booking.",
    "salon",
    ["enquiries", "bookings", "reminders", "feedback"],
    [
      q(
        "appointments",
        "Do clients request appointments by message?",
        "Plan a request path before confirming any slot.",
      ),
      q(
        "serviceList",
        "Is the service list maintained digitally?",
        "A responsible person keeps durations and pricing accurate.",
      ),
      q(
        "availability",
        "Are staff calendars maintained consistently?",
        "Live availability needs a supported, authorized connection.",
      ),
    ],
    "service appointment",
    "Salon team",
    "A requested treatment time needs staff confirmation and current service information.",
  ),
  make(
    "agency",
    "Marketing & creative agency",
    "Agency",
    "Project enquiries, client onboarding and a usable handover.",
    "agency",
    ["leads", "onboarding", "documents", "reporting"],
    [
      q(
        "projectQualification",
        "Are project enquiries qualified manually?",
        "Clarify scope, goals and decision ownership before quoting.",
      ),
      q(
        "onboarding",
        "Does client onboarding repeat the same steps?",
        "Use a checklist and an agreed owner for each request.",
      ),
      q(
        "documents",
        "Do you request approved project files repeatedly?",
        "Do not put client secrets or confidential assets into this planner.",
      ),
    ],
    "project enquiry",
    "Project lead",
    "Respect client confidentiality and agreed white-label communication boundaries; quotes and commitments require review.",
  ),
  make(
    "education",
    "Education & training",
    "Education",
    "Course enquiries, enrolment requests and staff follow-up.",
    "education",
    ["enquiries", "leads", "onboarding", "reminders"],
    [
      q(
        "courseCatalogue",
        "Is course information current and maintained?",
        "Include eligibility and availability ownership.",
      ),
      q(
        "enrolment",
        "Are enrolment requests handled manually?",
        "An application is not an accepted enrolment.",
      ),
      q(
        "staffOwner",
        "Does a person review learner-specific questions?",
        "Avoid entering student records or information about minors.",
      ),
    ],
    "course enquiry",
    "Admissions team",
    "No learner records or children's information in the planner. Staff verify enrolment decisions and policies.",
  ),
  make(
    "hotel",
    "Hotel & hospitality",
    "Hospitality",
    "Room enquiries, booking requests and front-desk coordination.",
    "hotel",
    ["enquiries", "bookings", "inventory", "feedback"],
    [
      q(
        "availability",
        "Is room availability maintained in one system?",
        "The planner only simulates an availability result.",
      ),
      q(
        "bookingRequests",
        "Do guests send booking requests by message?",
        "Real room assignment and rates require an authoritative source.",
      ),
      q(
        "frontDesk",
        "Is a front-desk owner available for exceptions?",
        "Staff confirmation remains explicit.",
      ),
    ],
    "room booking request",
    "Front desk",
    "No live room guarantee, payment collection or guest records; front desk confirms requests.",
  ),
  make(
    "professional",
    "Professional services",
    "Services",
    "Enquiries, client intake and administrative follow-through.",
    "briefcase",
    ["enquiries", "leads", "onboarding", "documents", "invoices"],
    [
      q(
        "clientIntake",
        "Is client intake handled with repeated emails?",
        "Identify the approved information needed for a first conversation.",
      ),
      q(
        "documents",
        "Do staff request the same document types?",
        "List categories only, not private documents.",
      ),
      q(
        "approvalOwner",
        "Does an authorized person approve advice and commitments?",
        "The planner does not provide legal, financial or regulated advice.",
      ),
    ],
    "consultation request",
    "Service team",
    "Professional advice and commitments require appropriate human review. Do not enter privileged client information.",
  ),
  make(
    "gym",
    "Gym & fitness",
    "Fitness",
    "Class enquiries, trial requests and member follow-up.",
    "fitness",
    ["enquiries", "bookings", "reminders", "onboarding"],
    [
      q(
        "classSchedule",
        "Is the class schedule maintained digitally?",
        "Capacity and instructor availability need a current owner.",
      ),
      q(
        "trialRequests",
        "Are trial or membership enquiries handled manually?",
        "A request is not an accepted membership or confirmed class.",
      ),
      q(
        "staffOwner",
        "Does staff review individual fitness questions?",
        "No health assessment or medical advice is provided.",
      ),
    ],
    "class or trial request",
    "Fitness team",
    "Staff handle individual health questions. No medical records or automated suitability assessment.",
  ),
  make(
    "other",
    "Other / custom business",
    "Custom business",
    "Start with your own processes and keep the system understandable.",
    "custom",
    ["enquiries", "leads", "bookings", "orders", "onboarding", "reporting"],
    [
      q(
        "repeatable",
        "Can you describe the process as repeatable steps?",
        "If not, start by mapping the process before adding software.",
      ),
      q(
        "dataOwner",
        "Is a person responsible for the source information?",
        "An automation needs a reliable source and a named owner.",
      ),
      q(
        "approvalOwner",
        "Is someone available to review exceptions?",
        "Keep important decisions and unusual requests with a person.",
      ),
    ],
    "business request",
    "Responsible operator",
    "Choose an explicit scope, approved data sources and a person who can stop or review the process.",
  ),
];

export const industryById = (id: string) => industries.find((i) => i.id === id);
export const visibleQuestions = (
  id: string,
  answers: Record<string, unknown>,
) =>
  (industryById(id)?.questions ?? []).filter(
    (question) =>
      !question.when || answers[question.when.field] === question.when.value,
  );
export const processOptions = [
  ["enquiries", "Customer enquiries"],
  ["leads", "Lead qualification"],
  ["bookings", "Appointment requests"],
  ["orders", "Orders and updates"],
  ["inventory", "Inventory questions"],
  ["support", "Support routing"],
  ["reminders", "Reminders and follow-ups"],
  ["onboarding", "Client onboarding"],
  ["documents", "Document requests"],
  ["invoices", "Invoice reminders"],
  ["reporting", "Operational reporting"],
  ["feedback", "Customer feedback"],
] as const;
export const channels = [
  ["website", "Website / form"],
  ["whatsapp", "WhatsApp"],
  ["email", "Email"],
  ["phone", "Phone"],
  ["social", "Social messages"],
  ["in-person", "In person"],
] as const;
export const goals = [
  ["time", "Reduce repetitive work"],
  ["response", "Respond more consistently"],
  ["leads", "Organize enquiries"],
  ["booking", "Coordinate requests"],
  ["data", "Improve information quality"],
  ["visibility", "Understand daily operations"],
] as const;
