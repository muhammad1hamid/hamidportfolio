import type {
  AutomationTemplate,
  IndustryId,
  NodeKind,
  StepRecipe,
} from "../types";

const step = (
  kind: NodeKind,
  title: string,
  description: string,
  integration?: string,
  config?: StepRecipe["config"],
): StepRecipe => ({
  kind,
  title,
  description,
  ...(integration ? { integration } : {}),
  ...(config ? { config } : {}),
});
type TemplateSpec = Pick<
  AutomationTemplate,
  "id" | "name" | "description" | "bottlenecks" | "steps" | "workloadGroup"
> &
  Partial<
    Omit<
      AutomationTemplate,
      | "id"
      | "name"
      | "description"
      | "bottlenecks"
      | "steps"
      | "workloadGroup"
      | "version"
    >
  >;
const template = (spec: TemplateSpec): AutomationTemplate => ({
  version: 1,
  industries: [],
  goals: ["time", "response"],
  type: "rule-based",
  complexity: "low",
  prerequisites: [
    "A written process and a responsible operator",
    "Approved source information",
  ],
  requiredIntegrations: [
    ...new Set(
      spec.steps.flatMap((s) => (s.integration ? [s.integration] : [])),
    ),
  ],
  optionalIntegrations: [],
  humanHandoffRequired: false,
  risks: [
    "Review incorrect or incomplete information before an external action",
    "Use only authorized records and contact permissions",
  ],
  mode: "intake",
  dependencies: [],
  ...spec,
});
const bookingIndustries: IndustryId[] = [
  "restaurant",
  "real-estate",
  "clinic",
  "car-rental",
  "salon",
  "education",
  "hotel",
  "professional",
  "gym",
  "other",
];
const crm = () =>
  step(
    "crm",
    "Prepare a lead record",
    "Map the approved enquiry fields into a simulated CRM record.",
    "crm",
  );
const notify = (title = "Notify the responsible team") =>
  step(
    "notify",
    title,
    "Preview a scoped internal notification for the role responsible for the next action.",
    "staff",
  );
const availability = () =>
  step(
    "availability",
    "Check sample availability",
    "Choose a branch from the editable sample availability input.",
    "calendar",
  );
const pending = () =>
  step(
    "request",
    "Create a pending {request}",
    "Prepare an administrative request. The appropriate team still confirms it.",
    "calendar",
  );
const response = (
  message = "Your request is ready for a person to review. This is a simulated reply.",
) =>
  step(
    "respond",
    "Prepare a response",
    "Preview a response without sending a message.",
    undefined,
    { message },
  );
const lookup = (integration: string, title: string) =>
  step(
    "lookup",
    title,
    "Inspect clearly labelled sample data within the planned scope.",
    integration,
  );
const match = () =>
  step(
    "condition",
    "Is there a sample match?",
    "No match goes to the responsible person.",
    undefined,
    { field: "matched", operator: "is-true", value: "true" },
  );
const consent = () =>
  step(
    "consent",
    "Check contact permission",
    "The simulated permission must be present before continuing.",
    undefined,
    { field: "consent", operator: "is-true", value: "true" },
  );

export const automationTemplates: AutomationTemplate[] = [
  template({
    id: "website-faq",
    name: "Website FAQ assistant",
    description:
      "Use an approved answer set for supported website questions and hand unfamiliar requests to a person.",
    bottlenecks: ["repeated-questions", "slow-response"],
    workloadGroup: "enquiries",
    type: "ai-assisted",
    requiredIntegrations: ["form", "documents", "staff"],
    humanHandoffRequired: true,
    steps: [
      step(
        "interpret",
        "Identify an approved topic",
        "Future AI-assisted scope; this preview classifies using fixed rules.",
      ),
      lookup("documents", "Consult approved answers"),
      match(),
      response(),
      notify(),
    ],
  }),
  template({
    id: "whatsapp-assistant",
    name: "WhatsApp enquiry assistant",
    description:
      "Plan official-channel intake, supported replies and a clear staff handoff for business enquiries.",
    bottlenecks: ["repeated-questions", "slow-response"],
    workloadGroup: "enquiries",
    type: "hybrid",
    complexity: "medium",
    requiredIntegrations: ["whatsapp", "documents", "staff"],
    humanHandoffRequired: true,
    steps: [
      step(
        "interpret",
        "Identify the business request",
        "A fixed-rule preview of an eventual interpretation step.",
      ),
      lookup("documents", "Read approved business information"),
      match(),
      response(),
      notify(),
    ],
    prerequisites: [
      "Authorized WhatsApp Business Platform setup",
      "Approved answers and a staffed handoff process",
    ],
    optionalIntegrations: ["crm"],
  }),
  template({
    id: "after-hours-capture",
    name: "After-hours enquiry capture",
    description:
      "Capture a structured request and set an honest expectation while the team is unavailable.",
    bottlenecks: ["after-hours", "slow-response"],
    workloadGroup: "enquiries",
    mode: "capture",
    steps: [
      step(
        "spreadsheet",
        "Prepare an enquiry row",
        "Keep the request organized for later staff review.",
        "spreadsheet",
      ),
      response(
        "This is an after-hours request preview. A person would review it during the published response hours.",
      ),
      notify("Queue a staff notification"),
    ],
    prerequisites: [
      "Published response hours",
      "An approved receiving location",
    ],
  }),
  template({
    id: "support-routing",
    name: "Customer support routing",
    description:
      "Classify a supported request and route it to the role responsible for that kind of work.",
    bottlenecks: ["staff-notifications", "slow-response"],
    workloadGroup: "support",
    humanHandoffRequired: true,
    steps: [
      step(
        "classify",
        "Apply support-routing rules",
        "Classify only supported categories; unknown requests go to a person.",
      ),
      notify("Assign the support owner"),
    ],
  }),
  template({
    id: "human-escalation",
    name: "Human escalation path",
    description:
      "Give unsupported, sensitive or incomplete requests a visible owner and a useful handover context.",
    bottlenecks: ["staff-notifications", "repeated-questions"],
    workloadGroup: "support",
    type: "process",
    mode: "manual",
    humanHandoffRequired: true,
    requiredIntegrations: [],
    steps: [
      step(
        "transform",
        "Prepare the handover context",
        "Keep the request, missing details and next action together.",
      ),
    ],
  }),
  template({
    id: "lead-capture",
    name: "Structured lead capture",
    description:
      "Collect agreed enquiry fields once and prepare a usable record for follow-through.",
    bottlenecks: ["lead-qualification", "customer-data"],
    workloadGroup: "leads",
    mode: "capture",
    goals: ["time", "leads", "data"],
    steps: [
      step(
        "transform",
        "Normalize the enquiry fields",
        "Preserve only the fields needed for the agreed purpose.",
      ),
      step(
        "spreadsheet",
        "Prepare a structured enquiry row",
        "Simulate a row without writing to a real sheet.",
        "spreadsheet",
      ),
      notify(),
    ],
  }),
  template({
    id: "lead-qualification",
    name: "Lead qualification review",
    description:
      "Apply an explicit, editable budget criterion and keep the review with the right person.",
    bottlenecks: ["lead-qualification"],
    workloadGroup: "leads",
    goals: ["leads", "time"],
    humanHandoffRequired: true,
    steps: [
      step(
        "qualify",
        "Apply the example criterion",
        "The example threshold is a planning input, not a price or eligibility promise.",
        undefined,
        { threshold: 100000 },
      ),
      step(
        "condition",
        "Does the request meet the criterion?",
        "Requests outside the criterion need review.",
        undefined,
        { field: "qualified", operator: "is-true", value: "true" },
      ),
      crm(),
      notify(),
    ],
  }),
  template({
    id: "crm-sync",
    name: "Approved CRM synchronization",
    description:
      "Map validated enquiry fields into the intended record system, with duplicate and access rules agreed first.",
    bottlenecks: ["data-entry", "customer-data"],
    workloadGroup: "leads",
    type: "integration",
    complexity: "medium",
    dependencies: ["lead-capture"],
    goals: ["time", "data"],
    mode: "capture",
    steps: [
      step(
        "transform",
        "Map approved CRM fields",
        "Define the source reference and the intended destination fields.",
      ),
      crm(),
      notify("Report the prepared change"),
    ],
    prerequisites: [
      "Authorized source and destination access",
      "Agreed field mapping and duplicate-handling rules",
    ],
  }),
  template({
    id: "follow-up-reminders",
    name: "Lead follow-up reminders",
    description:
      "Identify an agreed next action and prepare a reminder, with contact permission kept explicit.",
    bottlenecks: ["follow-ups"],
    workloadGroup: "follow-ups",
    mode: "schedule",
    goals: ["leads", "time"],
    steps: [
      lookup("crm", "Read the sample follow-up list"),
      consent(),
      step(
        "reminder",
        "Prepare the follow-up reminder",
        "A reminder preview only; no message is scheduled or sent.",
        "email",
      ),
      notify(),
    ],
    prerequisites: [
      "A next-action owner",
      "Correct dates and contact permissions",
    ],
  }),
  template({
    id: "sales-assignment",
    name: "Sales enquiry assignment",
    description:
      "Use an explicit routing responsibility so incoming enquiries do not wait without an owner.",
    bottlenecks: ["staff-notifications", "lead-qualification"],
    workloadGroup: "leads",
    humanHandoffRequired: true,
    goals: ["leads", "response"],
    steps: [
      step(
        "classify",
        "Apply the agreed assignment rule",
        "Prepare a category and a responsible team for review.",
      ),
      crm(),
      notify("Notify the assigned sales role"),
    ],
  }),
  template({
    id: "appointment-intake",
    name: "Appointment request intake",
    description:
      "Collect administrative preferences and prepare a request for a person to confirm.",
    industries: bookingIndustries,
    bottlenecks: ["appointments"],
    workloadGroup: "bookings",
    goals: ["booking", "time"],
    humanHandoffRequired: true,
    steps: [pending(), notify("Route to the booking owner")],
  }),
  template({
    id: "availability-check",
    name: "Availability-check path",
    description:
      "Branch on a sample slot result and provide a useful fallback when the requested time is unavailable.",
    industries: bookingIndustries,
    bottlenecks: ["appointments", "inventory"],
    workloadGroup: "bookings",
    type: "integration",
    complexity: "medium",
    goals: ["booking", "response"],
    humanHandoffRequired: true,
    steps: [availability(), pending(), notify()],
  }),
  template({
    id: "booking-approval",
    name: "Booking request approval",
    description:
      "Keep the difference between an incoming request and a confirmed appointment visible.",
    industries: bookingIndustries,
    bottlenecks: ["appointments", "staff-notifications"],
    workloadGroup: "bookings",
    humanHandoffRequired: true,
    goals: ["booking", "data"],
    steps: [
      availability(),
      pending(),
      response(
        "The sample request is pending staff confirmation. No appointment has been booked.",
      ),
      notify(),
    ],
  }),
  template({
    id: "appointment-reminders",
    name: "Administrative appointment reminders",
    description:
      "Prepare a consent-aware reminder from an approved appointment source.",
    industries: bookingIndustries,
    bottlenecks: ["reminders"],
    workloadGroup: "reminders",
    mode: "schedule",
    goals: ["time", "booking"],
    steps: [
      lookup("calendar", "Read sample appointment details"),
      consent(),
      step(
        "reminder",
        "Prepare an administrative reminder",
        "No live booking, personal record or actual message is accessed.",
        "email",
      ),
      notify(),
    ],
  }),
  template({
    id: "reschedule-request",
    name: "Rescheduling request",
    description:
      "Capture the requested change and ask the responsible team to review it before altering a booking.",
    industries: bookingIndustries,
    bottlenecks: ["appointments", "staff-notifications"],
    workloadGroup: "bookings",
    humanHandoffRequired: true,
    goals: ["booking", "response"],
    steps: [
      lookup("calendar", "Read the sample request reference"),
      availability(),
      step(
        "request",
        "Prepare a change request",
        "The original appointment is not modified.",
        "calendar",
      ),
      notify(),
    ],
  }),
  template({
    id: "digital-menu",
    name: "Digital menu enquiries",
    description:
      "Use a maintained menu source for supported questions and route uncertain availability or dietary questions to staff.",
    industries: ["restaurant", "hotel"],
    bottlenecks: ["repeated-questions", "inventory"],
    workloadGroup: "enquiries",
    humanHandoffRequired: true,
    relevantQuestion: "digitalMenu",
    steps: [
      lookup("inventory", "Consult the sample menu source"),
      match(),
      response(
        "The sample menu answer needs current item information. Dietary or availability questions go to the restaurant team.",
      ),
      notify(),
    ],
    prerequisites: [
      "A maintained menu and an update owner",
      "Staff review for uncertain or dietary questions",
    ],
  }),
  template({
    id: "order-request",
    name: "Order request capture",
    description:
      "Prepare a structured order request from approved items, without claiming checkout, payment or acceptance.",
    industries: ["restaurant", "ecommerce", "hotel"],
    bottlenecks: ["orders", "data-entry"],
    workloadGroup: "orders",
    humanHandoffRequired: true,
    goals: ["time", "data"],
    steps: [
      lookup("inventory", "Check the sample item reference"),
      match(),
      step(
        "request",
        "Prepare a pending order",
        "An authorized team still verifies the items and request.",
        "orders",
      ),
      notify("Notify the order-review role"),
    ],
  }),
  template({
    id: "table-reservations",
    name: "Table reservation requests",
    description:
      "Collect a guest's proposed party size and preferences, check sample availability and hand the request to the floor team.",
    industries: ["restaurant", "hotel"],
    bottlenecks: ["appointments", "slow-response"],
    workloadGroup: "bookings",
    humanHandoffRequired: true,
    goals: ["booking", "response"],
    relevantQuestion: "reservations",
    steps: [
      availability(),
      pending(),
      notify("Prepare the floor-team notification"),
    ],
    prerequisites: [
      "Current table rules and an availability owner",
      "A responsible reservation reviewer",
    ],
  }),
  template({
    id: "kitchen-notification",
    name: "Kitchen / floor-team coordination",
    description:
      "Give the receiving team a structured, reviewed order context instead of a copied chat fragment.",
    industries: ["restaurant", "hotel"],
    bottlenecks: ["staff-notifications", "orders"],
    workloadGroup: "orders",
    mode: "capture",
    humanHandoffRequired: true,
    steps: [
      step(
        "transform",
        "Prepare the order context",
        "Include the sample request reference and unresolved details.",
      ),
      notify("Preview the kitchen or floor notification"),
    ],
  }),
  template({
    id: "feedback-collection",
    name: "Customer feedback requests",
    description:
      "Plan a permission-aware feedback request and route concerns to a responsible team.",
    industries: [
      "restaurant",
      "hotel",
      "salon",
      "gym",
      "professional",
      "education",
      "other",
    ],
    bottlenecks: ["follow-ups", "customer-data"],
    workloadGroup: "feedback",
    mode: "schedule",
    steps: [
      consent(),
      response("This is a sample feedback request. No customer is contacted."),
      step(
        "spreadsheet",
        "Prepare a feedback row",
        "Keep feedback categories without collecting actual customer data here.",
        "spreadsheet",
      ),
      notify(),
    ],
  }),
  template({
    id: "buyer-qualification",
    name: "Property buyer qualification",
    description:
      "Structure location and budget preferences with an editable criterion and agent review.",
    industries: ["real-estate"],
    bottlenecks: ["lead-qualification"],
    workloadGroup: "leads",
    humanHandoffRequired: true,
    goals: ["leads", "data"],
    steps: [
      step(
        "qualify",
        "Compare the sample budget",
        "An illustrative threshold, not a property valuation or financing decision.",
        undefined,
        { threshold: 100000 },
      ),
      step(
        "condition",
        "Budget meets the example threshold?",
        "Editing this criterion changes the simulation path.",
        undefined,
        { field: "budget", operator: "gte", value: "100000" },
      ),
      crm(),
      notify("Prepare the agent handoff"),
    ],
    risks: [
      "No valuation, financing or eligibility decision",
      "Agent review and current listing information are required",
    ],
  }),
  template({
    id: "property-preferences",
    name: "Property preference capture",
    description:
      "Keep requested location, buying/renting intent and budget requirements in one reviewable enquiry.",
    industries: ["real-estate"],
    bottlenecks: ["lead-qualification", "customer-data"],
    workloadGroup: "leads",
    mode: "capture",
    goals: ["leads", "data"],
    steps: [
      step(
        "transform",
        "Organize property preferences",
        "Prepare only the approved sample preference fields.",
      ),
      crm(),
      notify("Route preferences to the agent"),
    ],
  }),
  template({
    id: "property-matching",
    name: "Property matching from sample inventory",
    description:
      "Explore what an authorized matching step could do, with an explicit no-match route and no live listing claim.",
    industries: ["real-estate"],
    bottlenecks: ["inventory", "lead-qualification"],
    workloadGroup: "leads",
    complexity: "medium",
    type: "hybrid",
    humanHandoffRequired: true,
    goals: ["leads", "response"],
    relevantQuestion: "inventory",
    steps: [
      lookup("inventory", "Inspect labelled sample listings"),
      match(),
      crm(),
      notify("Ask an agent to review the sample match"),
    ],
    prerequisites: [
      "A maintained listing source",
      "Approved matching criteria and an agent reviewer",
    ],
  }),
  template({
    id: "viewing-request",
    name: "Property viewing requests",
    description:
      "Prepare a viewing preference and keep listing and calendar confirmation with the assigned agent.",
    industries: ["real-estate"],
    bottlenecks: ["appointments", "follow-ups"],
    workloadGroup: "bookings",
    humanHandoffRequired: true,
    goals: ["booking", "leads"],
    relevantQuestion: "viewings",
    steps: [
      lookup("inventory", "Read the sample listing reference"),
      match(),
      availability(),
      pending(),
      notify("Notify the viewing agent"),
    ],
  }),
  template({
    id: "agent-assignment",
    name: "Property agent assignment",
    description:
      "Structure an enquiry and preview the responsible agent role using agreed routing rules.",
    industries: ["real-estate"],
    bottlenecks: ["staff-notifications", "slow-response"],
    workloadGroup: "leads",
    humanHandoffRequired: true,
    goals: ["response", "leads"],
    steps: [
      step(
        "classify",
        "Identify the request category",
        "Use buying, renting or viewing as an administrative category.",
      ),
      crm(),
      notify("Prepare the assigned-agent notification"),
    ],
  }),
  template({
    id: "product-enquiries",
    name: "Product catalogue enquiries",
    description:
      "Answer supported product questions from an approved catalogue and escalate uncertain details.",
    industries: ["ecommerce"],
    bottlenecks: ["repeated-questions", "inventory"],
    workloadGroup: "enquiries",
    type: "ai-assisted",
    humanHandoffRequired: true,
    relevantQuestion: "productData",
    steps: [
      lookup("inventory", "Read the sample catalogue"),
      match(),
      response(
        "This sample catalogue response does not verify live stock, pricing or delivery availability.",
      ),
      notify(),
    ],
  }),
  template({
    id: "order-status",
    name: "Authorized order-status requests",
    description:
      "Plan a customer-scoped order lookup, with missing information and access checks visible.",
    industries: ["ecommerce"],
    bottlenecks: ["repeated-questions", "orders"],
    workloadGroup: "support",
    type: "integration",
    complexity: "medium",
    humanHandoffRequired: true,
    relevantQuestion: "orderSystem",
    steps: [
      consent(),
      lookup("orders", "Look up a sample authorized order"),
      match(),
      response(
        "Sample order reference only. No real customer record or order status was retrieved.",
      ),
      notify(),
    ],
    prerequisites: [
      "A supported order lookup",
      "Verified customer and record authorization",
    ],
  }),
  template({
    id: "return-routing",
    name: "Return request routing",
    description:
      "Collect the administrative request and route it for policy review without making refund decisions.",
    industries: ["ecommerce"],
    bottlenecks: ["staff-notifications", "slow-response"],
    workloadGroup: "support",
    humanHandoffRequired: true,
    relevantQuestion: "returns",
    steps: [
      lookup("documents", "Read the sample return-policy reference"),
      step(
        "request",
        "Prepare a return-review request",
        "No refund, approval or payment action occurs.",
        "orders",
      ),
      notify("Route to an authorized support reviewer"),
    ],
  }),
  template({
    id: "support-classification",
    name: "E-commerce support classification",
    description:
      "Separate product, order and return requests before assigning the responsible support role.",
    industries: ["ecommerce"],
    bottlenecks: ["staff-notifications", "repeated-questions"],
    workloadGroup: "support",
    type: "ai-assisted",
    humanHandoffRequired: true,
    steps: [
      step(
        "interpret",
        "Classify a supported support request",
        "Fixed-rule preview of a bounded interpretation step.",
      ),
      step(
        "spreadsheet",
        "Prepare the support category",
        "Keep a scoped sample record for routing.",
        "spreadsheet",
      ),
      notify(),
    ],
  }),
  template({
    id: "client-onboarding",
    name: "Client onboarding checklist",
    description:
      "Prepare the agreed first administrative steps and keep approvals and client commitments with the project owner.",
    industries: ["agency", "professional", "education", "gym", "other"],
    bottlenecks: ["onboarding", "customer-data"],
    workloadGroup: "onboarding",
    mode: "capture",
    goals: ["time", "data"],
    humanHandoffRequired: true,
    steps: [
      step(
        "transform",
        "Prepare the onboarding checklist",
        "Organize source, owner and next action.",
      ),
      step(
        "spreadsheet",
        "Prepare an onboarding row",
        "Simulate the approved checklist status.",
        "spreadsheet",
      ),
      notify("Notify the onboarding owner"),
    ],
  }),
  template({
    id: "document-collection",
    name: "Approved document requests",
    description:
      "Request agreed document categories through a secure, authorized channel with a named review owner.",
    industries: ["agency", "professional", "education", "other"],
    bottlenecks: ["documents", "onboarding"],
    workloadGroup: "documents",
    humanHandoffRequired: true,
    goals: ["time", "data"],
    steps: [
      lookup("documents", "Read the approved document checklist"),
      consent(),
      response(
        "This is a sample document-category request. Do not enter private files, passwords or identity documents into this planner.",
      ),
      notify(),
    ],
    prerequisites: [
      "Approved document categories",
      "A secure collection location and access owner",
    ],
  }),
  template({
    id: "invoice-reminders",
    name: "Invoice review reminders",
    description:
      "Prepare an internal reminder from a reliable invoice register before any external follow-up is approved.",
    industries: ["agency", "professional", "hotel", "other"],
    bottlenecks: ["invoices", "reminders"],
    workloadGroup: "invoices",
    mode: "schedule",
    humanHandoffRequired: true,
    goals: ["time", "data"],
    steps: [
      lookup("invoices", "Read a sample invoice status"),
      step(
        "reminder",
        "Prepare a finance reminder",
        "Internal preview only; no payment collection or bank-detail change.",
        "staff",
      ),
      notify("Ask the finance owner to review"),
    ],
  }),
  template({
    id: "staff-notifications",
    name: "Internal task notifications",
    description:
      "Preview a concise task summary with a clear receiving role and next action.",
    bottlenecks: ["staff-notifications"],
    workloadGroup: "coordination",
    mode: "capture",
    steps: [
      step(
        "transform",
        "Prepare a scoped task summary",
        "Keep only the information the responsible team needs.",
      ),
      notify(),
    ],
  }),
  template({
    id: "daily-summary",
    name: "Daily activity summary",
    description:
      "Combine a maintained operational source into a clear, scheduled administrative summary.",
    bottlenecks: ["reporting", "data-entry"],
    workloadGroup: "reporting",
    mode: "schedule",
    goals: ["visibility", "time"],
    steps: [
      lookup("spreadsheet", "Read the sample activity source"),
      step(
        "transform",
        "Prepare the sample activity summary",
        "Use explicit fields and avoid interpreting incomplete numbers as business outcomes.",
      ),
      notify("Preview the daily-summary notification"),
    ],
    prerequisites: [
      "A reliable operational source",
      "Agreed summary definitions and a reader",
    ],
  }),
  template({
    id: "operational-dashboard",
    name: "Operational reporting dashboard",
    description:
      "Plan an authorized view of agreed work counts, ownership and unresolved tasks.",
    bottlenecks: ["reporting", "customer-data"],
    workloadGroup: "reporting",
    type: "dashboard",
    complexity: "medium",
    mode: "schedule",
    goals: ["visibility", "data"],
    steps: [
      lookup("spreadsheet", "Read the approved sample fields"),
      step(
        "transform",
        "Prepare the metric definitions",
        "Sample outputs represent planning fields, not measured analytics.",
      ),
      step(
        "spreadsheet",
        "Prepare a sample reporting row",
        "No external data is written.",
        "dashboard",
      ),
      notify("Preview the report-owner notification"),
    ],
    prerequisites: [
      "Agreed metric definitions",
      "Reliable source data and access roles",
    ],
  }),
  template({
    id: "process-map",
    name: "Map the process before automating",
    description:
      "Name the source, owner and next action first when a process is unclear or the right fix needs no software.",
    bottlenecks: [
      "customer-data",
      "staff-notifications",
      "onboarding",
      "data-entry",
    ],
    workloadGroup: "preparation",
    type: "process",
    mode: "manual",
    humanHandoffRequired: true,
    requiredIntegrations: [],
    goals: ["data", "time"],
    steps: [
      step(
        "transform",
        "Write the process and decision owners",
        "Capture the purpose, approved information and the person responsible for exceptions.",
      ),
    ],
    prerequisites: ["A business owner willing to review the current process"],
    risks: ["Do not automate an unclear or unnecessary step"],
  }),
];

export const templateById = (id: string) =>
  automationTemplates.find((t) => t.id === id);
