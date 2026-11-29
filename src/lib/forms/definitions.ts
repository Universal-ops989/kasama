/**
 * Form definitions shared by the browser (rendering + instant validation) and
 * the API route (server-side validation). Add or edit fields here only.
 */
import { siteConfig } from "@/config/site";

export type Option = { value: string; label: string };

type Base = {
  name: string;
  label: string;
  required?: boolean;
  help?: string;
  placeholder?: string;
  autoComplete?: string;
  /** Half-width on larger screens. */
  half?: boolean;
};

export type Field =
  | (Base & { type: "text" | "email" | "tel"; minLength?: number; maxLength?: number })
  | (Base & { type: "textarea"; rows?: number; minLength?: number; maxLength?: number })
  | (Base & { type: "select"; options: Option[] })
  | (Base & { type: "radio"; options: Option[] })
  | (Base & { type: "checkboxes"; options: Option[] })
  | (Base & { type: "consent" })
  | (Base & {
      type: "file";
      /** Allowed extensions, e.g. ".pdf,.doc,.docx". */
      accept: string;
      maxSizeMB: number;
    });

export type FormSection = { title?: string; description?: string; fields: Field[] };

export type FormId = "services" | "business" | "join" | "contact";

export type FormDefinition = {
  id: FormId;
  /** Human label used in emails and webhook payloads. */
  name: string;
  submitLabel: string;
  successTitle: string;
  successMessage: string;
  /** Address offered as a fallback when online delivery isn't configured. */
  fallbackEmail: string;
  sections: FormSection[];
};

/** Hidden anti-spam field. Real visitors never see or fill it. */
export const HONEYPOT_FIELD = "company_website";

/* ── Shared option lists ───────────────────────────────────────────────────── */

export const serviceOptions: Option[] = [
  { value: "administrative", label: "Administrative support" },
  { value: "email", label: "Email management" },
  { value: "data-entry", label: "Data entry" },
  { value: "research", label: "Online research" },
  { value: "calendar", label: "Calendar & appointment scheduling" },
  { value: "customer-communication", label: "Customer communication" },
  { value: "crm", label: "CRM management" },
  { value: "documents", label: "Document organization" },
  { value: "general", label: "General business support" },
  { value: "not-sure", label: "Not sure yet, I'd like advice" },
];

const businessCountry: Option[] = [
  { value: "united-states", label: "United States" },
  { value: "canada", label: "Canada" },
  { value: "other", label: "Other" },
];

const consent = (text: string): Field => ({
  type: "consent",
  name: "consent",
  required: true,
  label: text,
});

const timeZoneOptions: Option[] = Array.from({ length: 27 }, (_, i) => {
  const offset = i - 12; // UTC−12 … UTC+14
  const label =
    offset === 0 ? "UTC±0 (London, Lisbon, Accra)" : `UTC${offset > 0 ? "+" : "−"}${Math.abs(offset)}`;
  const hints: Record<number, string> = {
    [-8]: " (Pacific: Los Angeles, Vancouver)",
    [-7]: " (Mountain: Denver, Calgary)",
    [-6]: " (Central: Chicago, Winnipeg, Mexico City)",
    [-5]: " (Eastern: New York, Toronto, Bogotá)",
    [-4]: " (Atlantic: Halifax, Santiago)",
    [-3]: " (São Paulo, Buenos Aires)",
    1: " (Lagos, Paris, Berlin)",
    2: " (Cairo, Johannesburg, Athens)",
    3: " (Nairobi, Istanbul, Riyadh)",
    5: " (Karachi, Tashkent)",
    7: " (Jakarta, Bangkok, Ho Chi Minh City)",
    8: " (Manila, Singapore, Kuala Lumpur)",
    9: " (Tokyo, Seoul)",
    10: " (Sydney, Brisbane)",
  };
  return { value: `UTC${offset >= 0 ? "+" : "-"}${Math.abs(offset)}`, label: label + (offset === 0 ? "" : hints[offset] ?? "") };
});

/* ── Forms ─────────────────────────────────────────────────────────────────── */

export const forms: Record<FormId, FormDefinition> = {
  services: {
    id: "services",
    name: "Services inquiry",
    submitLabel: "Tell Us What Support You Need",
    successTitle: "Thank you. Your request is with us.",
    successMessage:
      "We'll read it carefully and reply by email to talk through your needs before suggesting anything.",
    fallbackEmail: siteConfig.email.business,
    sections: [
      {
        fields: [
          { type: "text", name: "fullName", label: "Full name", required: true, autoComplete: "name", half: true, maxLength: 120 },
          { type: "email", name: "email", label: "Email address", required: true, autoComplete: "email", half: true },
          { type: "text", name: "businessName", label: "Business name", autoComplete: "organization", half: true, maxLength: 160 },
          { type: "select", name: "country", label: "Country", required: true, half: true, options: businessCountry },
          {
            type: "checkboxes",
            name: "services",
            label: "Which kinds of support interest you?",
            required: true,
            help: "Choose as many as apply.",
            options: serviceOptions,
          },
          {
            type: "textarea",
            name: "message",
            label: "Tell us a little about the work",
            required: true,
            rows: 5,
            minLength: 20,
            maxLength: 3000,
            placeholder: "What takes up your time today? What would you like to hand over first?",
          },
          consent("I agree that my details may be used to respond to this inquiry, as described in the Privacy Policy."),
        ],
      },
    ],
  },

  business: {
    id: "business",
    name: "Business support request",
    submitLabel: "Request Virtual Assistant Support",
    successTitle: "Thank you. We've received your request.",
    successMessage:
      "We'll review what you've shared and reply by email to arrange a short conversation about your needs. There's no obligation.",
    fallbackEmail: siteConfig.email.business,
    sections: [
      {
        title: "About you",
        fields: [
          { type: "text", name: "fullName", label: "Full name", required: true, autoComplete: "name", half: true, maxLength: 120 },
          { type: "text", name: "businessName", label: "Business name", required: true, autoComplete: "organization", half: true, maxLength: 160 },
          { type: "email", name: "email", label: "Email address", required: true, autoComplete: "email", half: true },
          { type: "select", name: "country", label: "Country", required: true, half: true, options: businessCountry },
          {
            type: "select",
            name: "businessType",
            label: "Type of business",
            required: true,
            options: [
              { value: "solo", label: "Solo entrepreneur / freelancer" },
              { value: "startup", label: "Startup" },
              { value: "small-business", label: "Small business (2–50 people)" },
              { value: "professional-services", label: "Professional services (legal, accounting, consulting)" },
              { value: "real-estate", label: "Real estate" },
              { value: "ecommerce", label: "E-commerce / retail" },
              { value: "health-wellness", label: "Health & wellness" },
              { value: "agency", label: "Agency / creative" },
              { value: "nonprofit", label: "Non-profit" },
              { value: "other", label: "Other" },
            ],
          },
        ],
      },
      {
        title: "About the support",
        fields: [
          {
            type: "checkboxes",
            name: "supportRequired",
            label: "Support required",
            required: true,
            help: "Choose as many as apply.",
            options: serviceOptions,
          },
          {
            type: "select",
            name: "workload",
            label: "Expected hours or workload",
            required: true,
            options: [
              { value: "under-10", label: "Fewer than 10 hours per week" },
              { value: "10-20", label: "10–20 hours per week" },
              { value: "20-30", label: "20–30 hours per week" },
              { value: "30-plus", label: "30+ hours per week" },
              { value: "project", label: "A one-time project" },
              { value: "unsure", label: "Not sure yet" },
            ],
          },
          {
            type: "textarea",
            name: "additionalInfo",
            label: "Additional information",
            rows: 5,
            maxLength: 3000,
            placeholder: "Tools you use, preferred working hours, anything we should know.",
          },
          consent("I agree that my details may be used to respond to this request, as described in the Privacy Policy."),
        ],
      },
    ],
  },

  join: {
    id: "join",
    name: "Collaborator application",
    submitLabel: "Apply to Collaborate",
    successTitle: "Thank you for introducing yourself.",
    successMessage:
      "We read every application personally. If your strengths match current client needs, we'll contact you by email about next steps. Assignments depend on real client demand, so it may take some time.",
    fallbackEmail: siteConfig.email.collaborators,
    sections: [
      {
        title: "A little about you",
        description: "The basics, so we know how to reach you and when you're available.",
        fields: [
          { type: "text", name: "fullName", label: "Full name", required: true, autoComplete: "name", half: true, maxLength: 120 },
          { type: "email", name: "email", label: "Email", required: true, autoComplete: "email", half: true },
          { type: "text", name: "country", label: "Country", required: true, autoComplete: "country-name", half: true, maxLength: 80 },
          { type: "select", name: "timeZone", label: "Time zone", required: true, half: true, options: timeZoneOptions },
          {
            type: "text",
            name: "streetAddress",
            label: "Home street address (optional)",
            autoComplete: "street-address",
            maxLength: 200,
            placeholder: "House / unit no., street, barangay, city, province",
          },
          {
            type: "file",
            name: "resume",
            label: "Resume / CV (optional)",
            accept: ".pdf,.doc,.docx",
            maxSizeMB: 3,
            help: "PDF or Word document, up to 3 MB.",
          },
        ],
      },
      {
        title: "Your setup",
        description: "Remote work depends on dependable tools. Please answer honestly; it helps us match you well.",
        fields: [
          {
            type: "radio",
            name: "computer",
            label: "Computer availability",
            required: true,
            options: [
              { value: "own", label: "I own a personal computer (laptop or desktop)" },
              { value: "reliable-access", label: "I have reliable access to a computer I can use for work" },
              { value: "no", label: "Not at the moment" },
            ],
          },
          {
            type: "radio",
            name: "internet",
            label: "Internet availability",
            required: true,
            options: [
              { value: "stable", label: "Stable home connection (fiber, cable or DSL)" },
              { value: "mostly-stable", label: "Mostly stable, with occasional interruptions" },
              { value: "limited", label: "Limited or unreliable at the moment" },
            ],
          },
          {
            type: "radio",
            name: "communication",
            label: "Written and spoken English",
            required: true,
            options: [
              { value: "fluent", label: "Native or fluent" },
              { value: "professional", label: "Professional working level" },
              { value: "conversational", label: "Conversational, still improving" },
            ],
          },
        ],
      },
      {
        title: "Your strengths",
        description: "Everybody has something. Tell us what yours is.",
        fields: [
          {
            type: "textarea",
            name: "experience",
            label: "Previous experience (optional)",
            rows: 4,
            maxLength: 3000,
            help: "Paid or unpaid, formal or informal. Administrative work, customer service, research, organizing, anything relevant.",
          },
          {
            type: "checkboxes",
            name: "interests",
            label: "Areas of interest (optional)",
            help: "Choose the kinds of work you'd enjoy or would like to learn.",
            options: serviceOptions.filter((o) => o.value !== "not-sure"),
          },
          {
            type: "select",
            name: "weeklyAvailability",
            label: "Weekly availability (optional)",
            options: [
              { value: "under-10", label: "Fewer than 10 hours" },
              { value: "10-20", label: "10–20 hours" },
              { value: "20-30", label: "20–30 hours" },
              { value: "30-40", label: "30–40 hours" },
              { value: "40-plus", label: "40+ hours" },
            ],
          },
          {
            type: "textarea",
            name: "introduction",
            label: "Short personal introduction (optional)",
            rows: 5,
            maxLength: 2000,
            placeholder: "Who are you, what are you good at, and why does collaboration matter to you?",
          },
        ],
      },
      {
        fields: [
          consent(
            "I understand that assignments depend on actual client demand and suitability, that work and income are not guaranteed, and I agree that my details may be used to review this application as described in the Privacy Policy.",
          ),
        ],
      },
    ],
  },

  contact: {
    id: "contact",
    name: "Contact message",
    submitLabel: "Send Message",
    successTitle: "Thank you. Your message has been received.",
    successMessage: "We'll reply by email as soon as we can.",
    fallbackEmail: siteConfig.email.general,
    sections: [
      {
        fields: [
          {
            type: "radio",
            name: "inquiryType",
            label: "I'm reaching out as…",
            required: true,
            options: [
              { value: "business", label: "A business owner" },
              { value: "collaborator", label: "A potential collaborator" },
              { value: "partnership", label: "A potential partner" },
              { value: "general", label: "Something else" },
            ],
          },
          { type: "text", name: "fullName", label: "Full name", required: true, autoComplete: "name", half: true, maxLength: 120 },
          { type: "email", name: "email", label: "Email address", required: true, autoComplete: "email", half: true },
          { type: "text", name: "organization", label: "Organization (optional)", autoComplete: "organization", half: true, maxLength: 160 },
          { type: "text", name: "subject", label: "Subject", required: true, half: true, maxLength: 160 },
          { type: "textarea", name: "message", label: "Message", required: true, rows: 6, minLength: 10, maxLength: 4000 },
          consent("I agree that my details may be used to respond to this message, as described in the Privacy Policy."),
        ],
      },
    ],
  },
};

export function allFields(def: FormDefinition): Field[] {
  return def.sections.flatMap((s) => s.fields);
}
