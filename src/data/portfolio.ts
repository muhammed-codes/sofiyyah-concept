import type { PortfolioProject } from "@/types/content";

/**
 * Portfolio projects data source.
 *
 * CONTENT INTEGRITY NOTICE:
 * Genuine client portfolio assets have not yet been supplied.
 * The entries below are clearly labelled replaceable Showcase Frameworks (`isSample: true`)
 * demonstrating the hybrid editorial grid, category filtering, and case-study architecture.
 *
 * To add genuine client work:
 * 1. Place optimised images in `public/images/portfolio/<slug>/`
 * 2. Replace or add an entry below with `isSample: false` and `coverImage: "/images/portfolio/<slug>/cover.jpg"`
 * 3. Only include `results` when they are verifiable and client-approved.
 */
export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    slug: "editorial-brand-system-framework",
    title: "Editorial Brand Identity System Framework",
    category: "Brand Identity & Branding",
    shortDescription:
      "Illustrative case-study structure demonstrating how SOFIYYAH CONCEPT builds cohesive typography, colour, and brand collateral systems around an existing mark.",
    client: "Illustrative Sample Framework (Replace with Approved Client)",
    year: "Framework",
    isSample: true,
    featured: true,
    coverAlt:
      "Architectural editorial layout plate representing Brand Identity Support without logo creation",
    artworkVariant: "identity",
    creativeScope: [
      "Visual System Extension",
      "Typography & Colour Direction",
      "Brand Collateral & Pitch Deck",
      "Usage Guidelines",
    ],
    challenge:
      "This placeholder demonstrates the narrative structure for a growing business that already owns a logo mark but needs unified visual rules across presentations, stationery, and digital communications.",
    creativeApproach:
      "Rather than redesigning the logo, Brand Identity Support establishes clear typographic hierarchy, disciplined colour proportions, grid templates, and print/digital collateral so every touchpoint feels unmistakably cohesive.",
    deliverables: [
      "Visual Identity Guidelines Document (excluding logo creation)",
      "Executive Pitch Deck & Company Profile Templates",
      "Stationery & Branded Document Suite",
      "Digital Touchpoint Visual Specifications",
    ],
  },
  {
    slug: "product-launch-marketing-framework",
    title: "Product Launch Marketing & Advertising Suite",
    category: "Marketing & Advertising Designs",
    shortDescription:
      "Illustrative framework showcasing multi-format promotional creatives, paid campaign graphics, and launch collateral engineered for commercial clarity.",
    client: "Illustrative Sample Framework (Replace with Approved Client)",
    year: "Framework",
    isSample: true,
    featured: true,
    coverAlt:
      "Editorial campaign grid composition representing Marketing and Advertising Designs",
    artworkVariant: "marketing",
    creativeScope: [
      "Launch Campaign Art Direction",
      "Digital Ad Creatives",
      "Promotional Print & Event Collateral",
    ],
    challenge:
      "This placeholder outlines how we frame a marketing design case study: clarifying a complex offer and cutting through crowded digital feeds with disciplined visual hierarchy.",
    creativeApproach:
      "By anchoring each creative on a single strategic message, refined typography, and generous negative space, campaign assets remain legible on mobile feeds while reinforcing premium brand perception.",
    deliverables: [
      "Multi-Format Digital Advertising Creatives",
      "Launch Announcement & Offer Graphics",
      "Event Banner & Promotional Flyer Suite",
      "Campaign Visual Consistency Sheet",
    ],
  },
  {
    slug: "editorial-social-media-system-framework",
    title: "Editorial Social Media Design System",
    category: "Social Media Designs",
    shortDescription:
      "Illustrative framework for a structured social visual language—combining modular carousel layouts, story frames, and cohesive grid pacing.",
    client: "Illustrative Sample Framework (Replace with Approved Client)",
    year: "Framework",
    isSample: true,
    featured: true,
    coverAlt:
      "Modular grid plate representing Social Media Design systems and editorial carousels",
    artworkVariant: "social",
    creativeScope: [
      "Social Visual Direction",
      "Modular Carousel Architecture",
      "Reusable Template System",
    ],
    challenge:
      "This placeholder illustrates how SOFIYYAH CONCEPT documents social media redesigns for founders, personal brands, and SMBs moving away from inconsistent ad-hoc posting.",
    creativeApproach:
      "We establish a balanced editorial grid rhythm—pairing educational carousel templates, typographic highlight frames, and clean visual breathing room—so audiences recognize the brand instantly.",
    deliverables: [
      "Platform-Specific Carousel & Feed Templates",
      "Story & Announcement Frame Library",
      "Grid Pacing & Typography Usage Notes",
      "Launch-Ready Content Asset Pack",
    ],
  },
  {
    slug: "integrated-awareness-campaign-framework",
    title: "Integrated Brand Awareness Campaign",
    category: "Campaigns & Creative Projects",
    shortDescription:
      "Illustrative case-study template for cross-channel creative projects uniting visual storytelling, content series, and promotional touchpoints.",
    client: "Illustrative Sample Framework (Replace with Approved Client)",
    year: "Framework",
    isSample: true,
    featured: false,
    coverAlt:
      "Layered architectural composition representing Campaigns and Creative Projects",
    artworkVariant: "campaign",
    creativeScope: [
      "Campaign Concept & Visual Theme",
      "Cross-Channel Content Series",
      "Community & Impact Storytelling",
    ],
    challenge:
      "This placeholder shows how multi-touchpoint campaigns—such as non-profit initiatives, seasonal drives, or brand storytelling series—are presented from concept through execution.",
    creativeApproach:
      "A single unifying visual motif and editorial tone connects every asset across social, email, and event materials, giving the campaign immediate coherence and emotional resonance.",
    deliverables: [
      "Campaign Visual Key Art & Concept Deck",
      "Multi-Part Educational & Storytelling Series",
      "Digital & Print Rollout Assets",
    ],
  },
  {
    slug: "strategic-creative-direction-framework",
    title: "Brand Repositioning & Creative Direction",
    category: "Creative Direction & Strategy",
    shortDescription:
      "Illustrative framework demonstrating how strategic audits and creative direction roadmaps align a brand's visual presence with its growth ambitions.",
    client: "Illustrative Sample Framework (Replace with Approved Client)",
    year: "Framework",
    isSample: true,
    featured: false,
    coverAlt:
      "Structured typographic blueprint representing Creative Direction and Strategy",
    artworkVariant: "direction",
    creativeScope: [
      "Visual Communication Audit",
      "Creative Positioning Strategy",
      "Art Direction & Rollout Roadmap",
    ],
    challenge:
      "This placeholder demonstrates how we document strategic advisory engagements where an organisation needs clarity on visual positioning before investing in full production.",
    creativeApproach:
      "Through structured discovery, audience analysis, and touchpoint auditing, we define a focused creative direction blueprint that guides internal teams and future creative production.",
    deliverables: [
      "Comprehensive Visual Touchpoint Audit",
      "Creative Direction & Moodboard Blueprint",
      "Prioritized Creative Execution Roadmap",
    ],
  },
];
