import type { BottleneckDefinition, Integration, NodeKind } from "../types";

const b = (
  id: string,
  name: string,
  description: string,
  impact: string,
  dependencies: string[],
  alternatives: string,
  industries: BottleneckDefinition["industries"] = [],
): BottleneckDefinition => ({
  id,
  name,
  description,
  impact,
  dependencies,
  alternatives,
  industries,
});
export const bottleneckDefinitions: BottleneckDefinition[] = [
  b(
    "repeated-questions",
    "Repeated customer questions",
    "The team repeatedly answers the same approved service or policy questions.",
    "Consumes attention that could go to exceptions.",
    ["An approved answer source"],
    "A clearer website or FAQ may solve part of this without AI.",
  ),
  b(
    "slow-response",
    "Slow or missed enquiries",
    "Requests wait or are missed across several communication channels.",
    "Makes it harder to give a consistent next step.",
    ["A staffed receiving process"],
    "Assign a channel owner and shared response hours first.",
  ),
  b(
    "lead-qualification",
    "Manual lead qualification",
    "Staff repeatedly collect the same project or purchase requirements.",
    "Adds back-and-forth before the useful conversation.",
    ["Agreed qualification criteria"],
    "A short, well-written intake form can be enough.",
  ),
  b(
    "appointments",
    "Manual appointment coordination",
    "The team collects preferences and checks requested times by hand.",
    "Creates repeated scheduling work and uncertain confirmations.",
    ["A current availability source", "A confirmation owner"],
    "A maintained shared calendar and a clear request process may help.",
  ),
  b(
    "orders",
    "Manual order collection",
    "Staff transcribe order requests from messages into another system.",
    "Creates duplicate entry and opportunities for mistakes.",
    ["Current catalogue or menu", "An order-review owner"],
    "Standardize the request format before connecting systems.",
  ),
  b(
    "customer-data",
    "Scattered customer information",
    "Details are spread across inboxes, files and staff notes.",
    "Makes authorized lookup and handover harder.",
    ["A named source of truth"],
    "Organize one approved record system first.",
  ),
  b(
    "data-entry",
    "Repeated data entry",
    "The same approved fields are copied into multiple places.",
    "Consumes time and can produce inconsistent records.",
    ["Field definitions", "Authorized source and destination access"],
    "Remove unnecessary duplicate fields before integrating.",
  ),
  b(
    "follow-ups",
    "Manual follow-ups",
    "People maintain lists of enquiries that need a next conversation.",
    "Follow-through depends on remembering the next action.",
    ["Consent and contact rules", "A follow-up owner"],
    "An internal reminder list may be enough; automated messages are optional.",
  ),
  b(
    "reminders",
    "Manual reminders",
    "Staff repeatedly remind people about requests or upcoming administrative tasks.",
    "Takes attention from work that needs judgment.",
    ["Correct dates", "Appropriate permission to contact"],
    "Use internal calendar reminders if external messaging is unnecessary.",
  ),
  b(
    "staff-notifications",
    "Delayed staff handoff",
    "Requests reach the wrong person or wait without clear ownership.",
    "Leaves the next action uncertain.",
    ["Named teams and routing rules"],
    "Clarify who owns each request before adding software.",
  ),
  b(
    "reporting",
    "Time-consuming reporting",
    "The team assembles the same operational summary repeatedly.",
    "Delays a useful view of work in progress.",
    ["Reliable fields and definitions"],
    "A consistent spreadsheet may solve the initial need.",
  ),
  b(
    "after-hours",
    "After-hours enquiries",
    "Requests arrive when the team is unavailable.",
    "Visitors may not know when or how a person will respond.",
    ["Published response expectations"],
    "A clear out-of-hours message and enquiry form can be sufficient.",
  ),
  b(
    "inventory",
    "Inventory-related questions",
    "Staff repeatedly check whether a product, property, vehicle or room is available.",
    "Stale information can create incorrect expectations.",
    ["Maintained inventory source"],
    "Appoint an inventory owner before automating answers.",
  ),
  b(
    "onboarding",
    "Repetitive onboarding",
    "New work starts with the same sequence of administrative requests.",
    "Important information can arrive out of order.",
    ["An agreed onboarding checklist"],
    "Improve the checklist and remove unnecessary steps first.",
  ),
  b(
    "documents",
    "Repeated document requests",
    "Staff chase the same categories of project documents.",
    "Can delay a project and scatter sensitive files.",
    ["Approved document categories", "Secure collection method"],
    "Provide one checklist and an approved upload location.",
  ),
  b(
    "invoices",
    "Manual invoice reminders",
    "Someone keeps checking which approved invoices need follow-up.",
    "Administrative attention is spent on repeated checks.",
    ["Accurate invoice status", "An authorized finance owner"],
    "A reliable internal reminder can precede any external message.",
  ),
];
export const bottleneckById = (id: string) =>
  bottleneckDefinitions.find((b) => b.id === id);

export const integrations: Integration[] = [
  {
    id: "form",
    name: "Website form",
    requirement: "Validated fields and a verified receiving route.",
    futureCost: "Depends on the existing form and hosting limits.",
    authorized: "The website owner approves the form and recipient.",
  },
  {
    id: "whatsapp",
    name: "Official WhatsApp channel",
    requirement:
      "An authorized WhatsApp Business Platform setup and applicable messaging rules.",
    futureCost: "Provider and message charges may apply; verify current terms.",
    authorized:
      "Business-owner authorization and required customer permissions.",
  },
  {
    id: "email",
    name: "Email delivery",
    requirement: "Approved sender, recipient and provider configuration.",
    futureCost: "Provider plan, sending limits and delivery costs vary.",
    authorized: "An account owner approves sending and recipient scope.",
  },
  {
    id: "calendar",
    name: "Availability / calendar",
    requirement:
      "An authoritative schedule with clear request and confirmation rules.",
    futureCost: "Calendar and booking-provider plans may apply.",
    authorized: "A calendar owner approves access and allowed changes.",
  },
  {
    id: "crm",
    name: "Customer / lead records",
    requirement:
      "Agreed fields, authorized records and a duplicate-handling rule.",
    futureCost: "CRM API access and account plans vary.",
    authorized: "Scoped access to the correct business records.",
  },
  {
    id: "spreadsheet",
    name: "Spreadsheet",
    requirement: "A maintained sheet, agreed columns and an access owner.",
    futureCost: "Workspace and API limits depend on the chosen provider.",
    authorized: "Sheet-owner permission and restricted sharing.",
  },
  {
    id: "inventory",
    name: "Inventory source",
    requirement: "Current products, listings, vehicles or rooms with an owner.",
    futureCost: "Source-system API access may have a cost.",
    authorized: "Read access only to the approved inventory subset.",
  },
  {
    id: "orders",
    name: "Order system",
    requirement:
      "A supported order lookup and verified customer authorization.",
    futureCost: "E-commerce and order-provider plans vary.",
    authorized: "Order-level authorization; no unrestricted customer lookup.",
  },
  {
    id: "documents",
    name: "Approved document store",
    requirement: "A secure location and explicit document categories.",
    futureCost: "Storage and account limits vary.",
    authorized: "Least-privilege access; no secrets or medical records here.",
  },
  {
    id: "invoices",
    name: "Invoice register",
    requirement: "Reliable invoice status and an authorized review process.",
    futureCost: "Accounting-system access may require a paid plan.",
    authorized: "Finance owner approval; no payment or bank-detail changes.",
  },
  {
    id: "staff",
    name: "Internal staff channel",
    requirement:
      "Named teams, ownership and an approved notification destination.",
    futureCost: "Channel and automation-provider plans may apply.",
    authorized: "Only the responsible team receives the required context.",
  },
  {
    id: "dashboard",
    name: "Operational dashboard",
    requirement: "Defined metrics, trustworthy sources and access roles.",
    futureCost: "Hosting and source connections depend on implementation.",
    authorized: "Role-based access to agreed operational fields.",
  },
];
export const integrationById = (id: string) =>
  integrations.find((i) => i.id === id);
export const nodeDefinitions: Record<
  NodeKind,
  { name: string; category: string; description: string; icon: string }
> = {
  trigger: {
    name: "Trigger",
    category: "Start",
    description: "Receive one planned event from an approved source.",
    icon: "trigger",
  },
  interpret: {
    name: "AI-assisted interpretation",
    category: "Process",
    description:
      "Plan an interpretation responsibility. This simulator uses fixed rules, not a model.",
    icon: "spark",
  },
  classify: {
    name: "Rule classification",
    category: "Process",
    description: "Assign a known request category using explicit conditions.",
    icon: "filter",
  },
  collect: {
    name: "Collect information",
    category: "Process",
    description: "Identify required fields and ask for missing information.",
    icon: "form",
  },
  transform: {
    name: "Transform fields",
    category: "Process",
    description: "Prepare agreed fields for the next step.",
    icon: "layers",
  },
  qualify: {
    name: "Qualify request",
    category: "Process",
    description: "Compare an input budget with an editable planning threshold.",
    icon: "check",
  },
  condition: {
    name: "If / else",
    category: "Decision",
    description:
      "Choose a true or false branch from a supported field and operator.",
    icon: "branch",
  },
  availability: {
    name: "Availability check",
    category: "Decision",
    description: "Branch on an explicitly simulated availability result.",
    icon: "calendar",
  },
  consent: {
    name: "Consent check",
    category: "Decision",
    description: "Continue only when the simulated permission is present.",
    icon: "shield",
  },
  lookup: {
    name: "Approved data lookup",
    category: "Process",
    description: "Plan a scoped lookup. Outputs are labelled sample records.",
    icon: "search",
  },
  respond: {
    name: "Prepare response",
    category: "Action",
    description: "Display a simulated response; nothing is actually sent.",
    icon: "message",
  },
  crm: {
    name: "Prepare CRM record",
    category: "Action",
    description: "Simulate an approved customer-record operation.",
    icon: "database",
  },
  spreadsheet: {
    name: "Prepare sheet row",
    category: "Action",
    description: "Simulate agreed fields in a spreadsheet row.",
    icon: "table",
  },
  request: {
    name: "Create pending request",
    category: "Action",
    description:
      "Prepare a request requiring the appropriate real confirmation.",
    icon: "calendar",
  },
  notify: {
    name: "Notify responsible team",
    category: "Action",
    description:
      "Preview the information an approved staff channel would receive.",
    icon: "bell",
  },
  reminder: {
    name: "Plan reminder",
    category: "Action",
    description:
      "Preview an administrative reminder, with no real scheduling or sending.",
    icon: "clock",
  },
  handoff: {
    name: "Human handoff",
    category: "Safety",
    description:
      "Stop automated handling and give a named person the next action.",
    icon: "person",
  },
  error: {
    name: "Error handler",
    category: "Safety",
    description: "Record an unresolved result and route it safely.",
    icon: "alert",
  },
  complete: {
    name: "Complete simulation",
    category: "Finish",
    description:
      "Mark this simulated path complete, with no live integration claim.",
    icon: "check",
  },
  stop: {
    name: "Stop",
    category: "Finish",
    description: "End this execution path explicitly.",
    icon: "stop",
  },
};
