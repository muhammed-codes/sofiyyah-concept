import type { LegalSection } from "@/types/content";
import { SITE_CONFIG } from "@/config/site";

export const PRIVACY_POLICY_SECTIONS: LegalSection[] = [
  {
    id: "overview",
    title: "1. Overview",
    paragraphs: [
      `This Privacy Policy explains how ${SITE_CONFIG.name} ("we", "us", or "our") collects, uses, and handles personal information when you visit this website, submit a project enquiry, request a consultation, or communicate with us via email or WhatsApp.`,
      "We only collect information that you voluntarily provide to us and use it strictly to respond to your enquiries and manage prospective or active client communications.",
    ],
    ownerConfirmationNote:
      "Owner Confirmation Required: Confirm the registered legal entity name, business address (if applicable), and governing data-protection framework (e.g., Nigeria Data Protection Act 2023) before final public launch.",
  },
  {
    id: "information-collected",
    title: "2. Information We Collect",
    paragraphs: [
      "When you use our Project Enquiry Form or Consultation Request Form, we collect only the information you choose to submit:",
    ],
    bullets: [
      "Contact details: your name, email address, and (if provided on the consultation form) WhatsApp or phone number.",
      "Project context: your business or brand name (optional), service of interest, project description or consultation goals, preferred contact method, preferred timeframe, and any optional budget or additional notes you provide.",
      "Direct communications: messages and attachments you send directly to us via email (sofiyyahfahola@gmail.com) or WhatsApp (+234 812 796 7363).",
    ],
  },
  {
    id: "how-we-use-information",
    title: "3. How Submitted Information Is Handled",
    paragraphs: [
      "Information submitted through our website forms is validated on our server and forwarded to our agency email inbox so we can review your request and respond directly. We do not sell, rent, or trade your personal information to third parties.",
    ],
    bullets: [
      "To review and respond to your project enquiry or consultation request.",
      "To coordinate project scope, scheduling, and client communications via your preferred channel.",
      "To protect our forms from automated spam and abuse (including temporary server-side rate limiting by IP address).",
    ],
  },
  {
    id: "third-party-services",
    title: "4. Third-Party Services & Communication Channels",
    paragraphs: [
      "Our website relies on a minimal set of external services to operate reliably:",
    ],
    bullets: [
      "Email Delivery: Form submissions are delivered to our inbox using a transactional email provider (such as Resend) when configured on the deployment.",
      "WhatsApp: Clicking a WhatsApp link redirects you to WhatsApp (operated by Meta Platforms), which is governed by WhatsApp's own Privacy Policy.",
      "Web Fonts: Typography assets (Cormorant Garamond and Manrope) are optimised and served through Next.js font optimisation.",
      "Analytics: Privacy-friendly analytics (such as Plausible, which does not use advertising cookies) may be enabled once the final domain is launched. No invasive cross-site tracking cookies are installed by default.",
    ],
  },
  {
    id: "retention-and-rights",
    title: "5. Data Retention & Your Rights",
    paragraphs: [
      "We retain enquiry and consultation correspondence only for as long as reasonably necessary to respond to your request, maintain client records, or comply with applicable legal obligations.",
      `You may request access to, correction of, or deletion of personal details you have submitted to us at any time by emailing ${SITE_CONFIG.contact.email}.`,
    ],
    ownerConfirmationNote:
      "Owner Confirmation Required: Specify your preferred retention window for inactive enquiry emails (for example, 12 or 24 months).",
  },
];

export const TERMS_OF_SERVICE_SECTIONS: LegalSection[] = [
  {
    id: "acceptance",
    title: "1. Use of This Website",
    paragraphs: [
      `By accessing and using the ${SITE_CONFIG.name} website, you agree to these Terms of Service. This website provides information about our creative agency, services, portfolio, and enquiry channels.`,
    ],
  },
  {
    id: "scope-of-services",
    title: "2. Scope of Creative Services",
    paragraphs: [
      `${SITE_CONFIG.name} provides Brand Identity Support, Marketing & Advertising Designs, Social Media Design, Content Creation, and Creative Consultation. We do not offer logo design or logo creation.`,
      "Information published on this website is for general informational purposes and does not constitute a binding service agreement. Specific deliverables, fees, timelines, revision terms, and intellectual property rights are agreed separately in writing for each client engagement.",
    ],
  },
  {
    id: "enquiries-and-consultations",
    title: "3. Enquiries & Consultation Requests",
    paragraphs: [
      "Submitting a project enquiry or consultation request form does not automatically confirm a booking or create a client-agency relationship. All consultation requests are reviewed personally and confirmed directly by email or WhatsApp.",
    ],
  },
  {
    id: "intellectual-property",
    title: "4. Website Content & Intellectual Property",
    paragraphs: [
      `All original text, layout systems, brand presentation, and portfolio case studies displayed on this website are the property of ${SITE_CONFIG.name} or are displayed with client permission. You may not copy, redistribute, or misrepresent our website content or portfolio materials without prior written consent.`,
    ],
  },
  {
    id: "external-links-and-liability",
    title: "5. External Links & Limitation of Liability",
    paragraphs: [
      "This website includes links to external communication platforms such as WhatsApp and email clients. We are not responsible for the availability, security, or privacy practices of external third-party platforms.",
      `While we take reasonable care to keep this website accurate and accessible, the site is provided "as is" without warranties of uninterrupted availability.`,
    ],
    ownerConfirmationNote:
      "Owner Confirmation Required: Confirm governing law and jurisdiction (e.g., Federal Republic of Nigeria) and attach standard client contract terms when ready.",
  },
  {
    id: "contact",
    title: "6. Contact",
    paragraphs: [
      `Questions regarding these Terms of Service may be directed to ${SITE_CONFIG.contact.email} or via WhatsApp at ${SITE_CONFIG.contact.whatsappDisplay}.`,
    ],
  },
];
