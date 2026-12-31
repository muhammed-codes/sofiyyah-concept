import type { FaqItem } from "@/types/content";

export const FAQ_CATEGORIES = [
  "Services & Scope",
  "Process & Collaboration",
  "Enquiries & Consultations",
] as const;

/**
 * Grounded strictly in the actual SOFIYYAH CONCEPT business requirements.
 * No invented pricing, delivery timelines, refund policies, or guarantees.
 */
export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "what-services-do-you-offer",
    category: "Services & Scope",
    question: "What services does SOFIYYAH CONCEPT offer?",
    answer:
      "SOFIYYAH CONCEPT provides five focused creative services: Brand Identity Support, Marketing & Advertising Designs, Social Media Design, Content Creation, and Creative Consultation. Each service is approached strategically to help your business build a distinctive presence, strengthen visibility, and communicate its value clearly.",
  },
  {
    id: "do-you-offer-logo-design",
    category: "Services & Scope",
    question: "Do you offer logo design or logo creation?",
    answer:
      "No. SOFIYYAH CONCEPT does not offer logo design or logo creation. Our Brand Identity Support service is built to develop and strengthen the complete visual communication system around your existing logo—such as colour and typography direction, visual guidelines, pitch decks, collateral, and digital brand assets.",
  },
  {
    id: "who-do-you-work-with",
    category: "Services & Scope",
    question: "What types of clients does SOFIYYAH CONCEPT work with?",
    answer:
      "We partner with startups and entrepreneurs, small and medium-sized businesses, personal brands and content creators, as well as non-profit organisations and communities. Whether you are refining your visual consistency or preparing a campaign, we tailor our creative direction to your audience and goals.",
  },
  {
    id: "can-i-combine-multiple-services",
    category: "Services & Scope",
    question: "Can we combine more than one service in a single engagement?",
    answer:
      "Yes. Many clients combine services—for example, pairing Brand Identity Support with Social Media Design, or starting with a Creative Consultation before moving into Marketing & Advertising Designs and Content Creation. Share your broader goals in your enquiry and we will recommend a sensible scope.",
  },
  {
    id: "how-does-an-engagement-work",
    category: "Process & Collaboration",
    question: "How does a typical project engagement work?",
    answer:
      "Every engagement begins with understanding your brand, audience, and objectives through an enquiry or consultation. Once scope and direction are agreed upon, we move through strategic creative direction, visual execution, and structured review before delivering your final assets.",
  },
  {
    id: "what-do-i-need-before-starting",
    category: "Process & Collaboration",
    question: "What should I prepare before starting a project?",
    answer:
      "It helps to have clarity on your project goal, target audience, any existing brand assets (such as your current logo, brand colours, or messaging), and examples of how the deliverables will be used. If you are still clarifying your direction, a Creative Consultation is a great first step.",
  },
  {
    id: "how-are-pricing-and-timelines-determined",
    category: "Process & Collaboration",
    question: "How are project pricing and timelines determined?",
    answer:
      "Because every brand and campaign has different requirements, scope, pricing, and schedules are discussed and confirmed directly after we review your project brief or complete an initial consultation. We do not publish one-size-fits-all rates that overlook what your project actually requires.",
  },
  {
    id: "how-do-i-book-a-consultation",
    category: "Enquiries & Consultations",
    question: "How do I book a consultation?",
    answer:
      "You can request a consultation using the form on our Book a Consultation page or reach out directly via WhatsApp (+234 812 796 7363). Submitting the form sends us your consultation request—we then review your details and follow up to confirm a mutually convenient time.",
  },
  {
    id: "what-happens-after-i-submit-an-enquiry",
    category: "Enquiries & Consultations",
    question: "What happens after I submit an enquiry or consultation request?",
    answer:
      "Your submission is reviewed directly by SOFIYYAH CONCEPT. We assess your goals, check alignment with our five services, and reply via your preferred contact channel (email or WhatsApp) with next steps or proposed consultation times.",
  },
  {
    id: "how-can-i-contact-you-directly",
    category: "Enquiries & Consultations",
    question: "Can I reach SOFIYYAH CONCEPT directly without filling out a form?",
    answer:
      "Yes. You can message us directly on WhatsApp at +234 812 796 7363 or email sofiyyahfashola@gmail.com. Including a brief overview of your brand and the service you are interested in helps us respond more effectively.",
  },
];
