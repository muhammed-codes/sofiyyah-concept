import type { ServiceItem } from "@/types/content";

/**
 * The five official services offered by SOFIYYAH CONCEPT.
 * CRITICAL BUSINESS RESTRICTION:
 * SOFIYYAH CONCEPT does NOT offer logo design or logo creation.
 */
export const SERVICES: ServiceItem[] = [
  {
    id: "brand-identity-support",
    index: "01",
    title: "Brand Identity Support",
    shortDescription:
      "Cohesive visual systems, typography and colour application, and brand collateral that translate an existing mark into a distinctive, recognizable presence.",
    involves: [
      "Visual identity system refinement and cohesive colour & typography direction",
      "Brand style guides and practical usage frameworks for consistent communication",
      "Business collateral including pitch decks, company profiles, stationery, and digital brand assets",
      "Visual alignment across customer touchpoints so every output feels unmistakably yours",
    ],
    problemAddressed:
      "Many growing businesses already have a logo, yet their presentations, documents, and digital presence look fragmented and improvised—weakening trust with clients and partners.",
    valueProvided:
      "We turn scattered visual materials into a disciplined, editorial brand language that elevates perceived authority and makes every brand interaction cohesive.",
    idealFor: [
      "Startups and entrepreneurs preparing for growth or partnerships",
      "Small and medium-sized businesses seeking visual consistency",
      "Personal brands refining their executive or creator presence",
      "Non-profits unifying communications across programmes and donors",
    ],
    potentialOutcome:
      "A clear, repeatable visual identity system that strengthens brand recall and supports confident, professional communication across every channel.",
    scopeNote:
      "Please note: SOFIYYAH CONCEPT does not offer logo design or logo creation. Our Brand Identity Support is designed to build and elevate the complete visual system surrounding your existing brand mark.",
  },
  {
    id: "marketing-advertising-designs",
    index: "02",
    title: "Marketing & Advertising Designs",
    shortDescription:
      "Purposeful campaign visuals, promotional collateral, and advertising assets engineered to capture attention and communicate clear commercial value.",
    involves: [
      "Digital and print promotional graphics for launches, offers, and seasonal campaigns",
      "Paid advertising creatives tailored for clarity, hierarchy, and conversion",
      "Event banners, brochures, flyers, and sponsorship or partnership decks",
      "Campaign visual systems that keep multi-channel promotions unified",
    ],
    problemAddressed:
      "Cluttered or generic promotional graphics get ignored in crowded feeds and marketplaces, causing strong offers to underperform because the message is lost.",
    valueProvided:
      "We combine strategic messaging hierarchy with refined art direction so your promotions look credible, communicate the offer immediately, and guide audiences to act.",
    idealFor: [
      "Businesses launching new products, services, or seasonal campaigns",
      "Startups running digital acquisition or awareness campaigns",
      "Event organisers and non-profits promoting initiatives and fundraisers",
    ],
    potentialOutcome:
      "Distinctive, on-brand marketing assets that strengthen visibility, clarify your value proposition, and support measurable campaign performance.",
  },
  {
    id: "social-media-design",
    index: "03",
    title: "Social Media Design",
    shortDescription:
      "Art-directed social visual systems, carousel layouts, and reusable content templates that give your channels a consistent, authoritative editorial rhythm.",
    involves: [
      "Custom visual templates and grid direction for Instagram, LinkedIn, X, and other key platforms",
      "Editorial carousels, announcement graphics, quote frames, and story layouts",
      "Campaign-specific social asset packs aligned with your wider brand voice",
      "Visual hierarchy systems designed for mobile readability and thumb-stopping clarity",
    ],
    problemAddressed:
      "Inconsistent, rushed social posts make credible businesses appear disorganized online and exhaust internal teams trying to reinvent layouts every week.",
    valueProvided:
      "We build elevated, cohesive social design systems that command attention on mobile screens while reflecting the true calibre of your brand.",
    idealFor: [
      "Personal brands, founders, and content creators building authority",
      "Small and medium-sized businesses maintaining active social channels",
      "Community organisations and non-profits educating and engaging audiences",
    ],
    potentialOutcome:
      "A recognizable, cohesive social presence that builds audience familiarity, elevates brand perception, and streamlines ongoing publishing.",
  },
  {
    id: "content-creation",
    index: "04",
    title: "Content Creation",
    shortDescription:
      "Strategic visual and written creative assets crafted to tell your brand story, educate your audience, and sustain meaningful visibility.",
    involves: [
      "Campaign and brand storytelling concepts tailored to your audience",
      "Structured visual content series, educational carousels, and digital lookbooks",
      "Brand-aligned messaging support paired with purposeful visual execution",
      "Content planning frameworks that connect creative output to business goals",
    ],
    problemAddressed:
      "Publishing content without a clear creative direction leads to inconsistent messaging, low engagement, and wasted effort that fails to move audiences toward enquiries.",
    valueProvided:
      "We pair strategic thinking with refined creative execution so every piece of content serves a clear purpose—building trust, demonstrating expertise, and reinforcing positioning.",
    idealFor: [
      "Founders and personal brands seeking a polished, consistent voice",
      "Startups and SMBs looking to educate prospective customers",
      "Non-profits and communities sharing impact stories and initiatives",
    ],
    potentialOutcome:
      "Purposeful, cohesive brand content that deepens audience trust and consistently communicates why your work matters.",
  },
  {
    id: "creative-consultation",
    index: "05",
    title: "Creative Consultation",
    shortDescription:
      "Focused strategic advisory sessions to audit your current brand presentation, clarify creative direction, and map practical next steps.",
    involves: [
      "Comprehensive review of your existing visual communication and digital touchpoints",
      "Strategic positioning and creative direction recommendations",
      "Campaign concepting and visual communication roadmaps",
      "Actionable guidance on prioritising creative investments for maximum impact",
    ],
    problemAddressed:
      "Many organisations know their visual presence is holding them back, but are unsure what to fix first or how to align creative work with their next stage of growth.",
    valueProvided:
      "You gain an experienced creative partner's objective perspective—helping you avoid costly guesswork and make deliberate, strategic brand decisions.",
    idealFor: [
      "Entrepreneurs and startups defining their visual communication strategy",
      "Established businesses preparing for a repositioning or campaign push",
      "In-house teams and creators seeking senior creative direction",
    ],
    potentialOutcome:
      "Clear strategic direction, a prioritized creative action plan, and confidence in how to present your brand going forward.",
  },
];

export const SERVICE_TITLES = SERVICES.map((service) => service.title);
