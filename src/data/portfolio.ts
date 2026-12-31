import type { PortfolioProject } from "@/types/content";

/**
 * Genuine portfolio works created by SOFIYYAH CONCEPT.
 * Every entry maps to an approved visual asset in `public/images/portfolio/`.
 */
export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    slug: "reno-bank-smartsave-campaign",
    title: "Reno Bank SmartSave — Product Feature Storytelling Campaign",
    category: "Creative Direction & Strategy",
    shortDescription:
      "Two-part fintech feature-launch visual series translating automated savings into an approachable, scannable story for everyday mobile banking users.",
    client: "Reno Bank — SmartSave Feature",
    year: "2026",
    isSample: false,
    featured: true,
    coverImage: "/images/portfolio/reno-bank-smartsave-how-it-works.jpg",
    coverAlt:
      "Reno Bank SmartSave introduction visual showing how automated savings works in three steps",
    gallery: [
      {
        src: "/images/portfolio/reno-bank-smartsave-how-it-works.jpg",
        alt: "Reno Bank SmartSave — See How it Works: Choose a savings percentage, spend as usual, and we save automatically",
      },
      {
        src: "/images/portfolio/reno-bank-smartsave.jpg",
        alt: "Reno Bank SmartSave multi-section campaign visual featuring automated savings benefits, Anabelle user story, and app store calls to action",
      },
    ],
    artworkVariant: "direction",
    creativeScope: [
      "Campaign Information Architecture",
      "Fintech Storytelling & Visual Hierarchy",
      "Product UI Integration & Conversion Layout",
    ],
    challenge:
      "Financial features often lose audience attention when explained through dry technical copy. SmartSave needed a cohesive visual series that explained how automated percentage savings work and motivated app downloads.",
    creativeApproach:
      "We crafted a two-slide narrative: an instant three-step explainer ('See How it Works') paired with a longer storytelling layout featuring scannable benefits, a relatable user example ('Be like Anabelle'), and direct Play Store and App Store download prompts—unified by Reno Bank's vibrant purple identity.",
    deliverables: [
      "3-Step Feature Explainer Slide",
      "Long-Form Feature Launch Visual",
      "Benefit & Storytelling Layout Architecture",
      "App Store Conversion Footer Banner",
    ],
  },
  {
    slug: "pharmacy-induction-oath-ceremony",
    title: "Pharmacy Induction & Oath Taking Ceremony — Dr. Adigun Abdulqudus Ishola",
    category: "Campaigns & Creative Projects",
    shortDescription:
      "Clean, dignified monochromatic invitation design balancing institutional pharmacy emblems, refined serif typography, and clear event logistics.",
    client: "Dr. Adigun Abdulqudus Ishola (Pharm.D, MPSN)",
    year: "2026",
    isSample: false,
    featured: true,
    coverImage: "/images/portfolio/pharmacy-induction-ceremony.jpg",
    coverAlt:
      "Induction and Oath Taking Ceremony into the Pharmacy Profession invitation flyer for Dr. Adigun Abdulqudus Ishola at University of Ilorin",
    artworkVariant: "campaign",
    creativeScope: [
      "Formal Event Visual Direction",
      "Editorial Typography & Monochromatic Colour Harmony",
      "Institutional Badge & Information Layout",
    ],
    challenge:
      "Academic and professional induction flyers often become overcrowded with institutional logos, long titles, and event details, losing the elegance the milestone deserves.",
    creativeApproach:
      "We established a serene sky-blue and deep-navy monochromatic palette, pairing classic serif display typography with a dedicated institutional header bar, symbolic pharmacy mortar and graduation imagery, and a crisp bottom details bar.",
    deliverables: [
      "Digital & Print Event Invitation Flyer",
      "Social Announcement Format",
    ],
  },
  {
    slug: "pmssn-ai-in-healthcare-workshop",
    title: "PMSSN Unilorin Chapter — AI in Healthcare 2-Day Workshop",
    category: "Social Media Designs",
    shortDescription:
      "Structured educational event poster designed to communicate workshop outcomes, certification, and attendance logistics with high digital legibility.",
    client: "Pharmaceutical Muslim Students' Society of Nigeria (PMSSN), Unilorin",
    year: "2026",
    isSample: false,
    featured: true,
    coverImage: "/images/portfolio/pmssn-ai-healthcare-workshop.jpg",
    coverAlt:
      "PMSSN University of Ilorin Chapter 2-Day Workshop on AI in Healthcare poster with key takeaways, date, time, and Google Meet venue details",
    artworkVariant: "social",
    creativeScope: [
      "Event Poster & Social Design",
      "Information Hierarchy & Scannability",
      "Tech-Healthcare Visual Direction",
    ],
    challenge:
      "Presenting a dense set of institutional crests, workshop expectations, certification badges, and schedule logistics without sacrificing mobile readability.",
    creativeApproach:
      "We anchored the design on a clean two-column hierarchy—high-contrast title and structured 'What to Expect' checklist on the left, balanced by futuristic healthcare-AI imagery on the right and an icon-driven schedule footer.",
    deliverables: [
      "Workshop Announcement Poster",
      "WhatsApp & Social Broadcast Graphic",
    ],
  },
  {
    slug: "golden-hands-henna-hub",
    title: "Golden Hands Henna Hub — Brand & Service Showcase Flyer",
    category: "Brand Identity & Branding",
    shortDescription:
      "Warm, artisanal brand service showcase presenting henna craftsmanship through curated circular photography, structured service tiers, and clear booking details.",
    client: "Golden Hands Henna Hub",
    year: "2026",
    isSample: false,
    featured: true,
    coverImage: "/images/portfolio/golden-hands-henna-hub.jpg",
    coverAlt:
      "Golden Hands Henna Hub promotional brand flyer displaying bridal, Eid, simple, and party henna artistry with Ilorin booking details",
    artworkVariant: "identity",
    creativeScope: [
      "Brand Visual Presentation",
      "Service Menu Hierarchy",
      "Artisanal Photography Framing",
    ],
    challenge:
      "Communicating both the intricate artistry of henna design and practical booking information in one glanceable layout for prospective bridal and event clients.",
    creativeApproach:
      "Using a rich charcoal-and-terracotta editorial contrast with framed circular imagery, subtle ornamental texture, and a clean service list (Bridal, Eid, Simple, and Party Henna), the layout highlights the craft while guiding viewers directly to book.",
    deliverables: [
      "Brand Service Showcase Flyer",
      "WhatsApp & Social Booking Graphic",
    ],
  },
  {
    slug: "orina-sunflower-oil-advertising",
    title: "ORINA Pure Sunflower Cooking Oil — Product Advertising Visual",
    category: "Marketing & Advertising Designs",
    shortDescription:
      "High-impact commercial product visual pairing dynamic golden oil motion with crisp typographic hierarchy for FMCG retail visibility.",
    client: "ORINA Pure Sunflower Cooking Oil",
    year: "2026",
    isSample: false,
    featured: false,
    coverImage: "/images/portfolio/orina-sunflower-oil.jpg",
    coverAlt:
      "ORINA Pure Sunflower Cooking Oil commercial advertising design with golden oil splash and headline A Golden Touch to Every Meal",
    artworkVariant: "marketing",
    creativeScope: [
      "Commercial Product Visual Direction",
      "Advertising Composition & Retouching",
      "Typographic Messaging Hierarchy",
    ],
    challenge:
      "Standing out in the competitive everyday cooking oil category requires more than placing a bottle on a flat background—the visual needed to immediately communicate purity, warmth, and kitchen appeal.",
    creativeApproach:
      "We framed the 1-litre bottle against a luminous warm amber gradient with a fluid golden splash pouring into a glass dish, balancing rich visual energy with a clean, high-contrast headline: 'A Golden Touch to Every Meal.'",
    deliverables: [
      "Hero Product Advertising Visual",
      "Digital & Social Promotional Master Asset",
      "Print-Ready Commercial Composition",
    ],
  },
  {
    slug: "medik8-vitamin-c-serum-visual",
    title: "Medik8 Radiance Maximizing Serum — Skincare Campaign Visual",
    category: "Marketing & Advertising Designs",
    shortDescription:
      "Editorial skincare product composition combining citrus freshness, luminous liquid motion, and warm amber lighting to elevate ingredient storytelling.",
    client: "Medik8 Skincare Concept Visual",
    year: "2026",
    isSample: false,
    featured: false,
    coverImage: "/images/portfolio/medik8-vitamin-c-serum.jpg",
    coverAlt:
      "Medik8 Radiance Maximizing Vitamin C Serum product campaign visual with fresh orange slices and golden liquid splash",
    artworkVariant: "marketing",
    creativeScope: [
      "Skincare Product Art Direction",
      "Ingredient Visual Storytelling",
      "High-Impact Advertising Creative",
    ],
    challenge:
      "Communicating the potency and freshness of a Vitamin C skincare serum at a glance without cluttering the frame with excessive copy.",
    creativeApproach:
      "Using a monochromatic warm citrus palette, floating orange wedges, and crisp liquid splashes radiating behind the amber dropper bottle, the composition lets the product label stay razor-sharp and unmistakable.",
    deliverables: [
      "Hero Skincare Campaign Key Visual",
      "E-Commerce & Paid Social Ad Creative",
    ],
  },
  {
    slug: "skinbest-fabrics-retail-promo",
    title: "Skinbest Fabrics — 'Level Up Your Wardrobe' Retail Promotion",
    category: "Marketing & Advertising Designs",
    shortDescription:
      "Energetic retail promotional flyer pairing warm fashion-forward typography with clear ordering pathways and storefront details.",
    client: "Skinbest Fabrics",
    year: "2026",
    isSample: false,
    featured: false,
    coverImage: "/images/portfolio/skinbest-fabrics-promo.jpg",
    coverAlt:
      "Skinbest Fabrics Level Up Your Wardrobe promotional flyer with vibrant shopping visual, Order Now call to action, and store contact details",
    artworkVariant: "marketing",
    creativeScope: [
      "Retail Promotional Design",
      "Display Typography & Visual Energy",
      "Direct-Response Contact Layout",
    ],
    challenge:
      "Creating an inviting, high-energy retail flyer that attracts fashion shoppers while keeping phone numbers, storefront address, and social handles immediately legible.",
    creativeApproach:
      "We contrasted an editorial serif treatment on 'WARDROBE' against an expressive retail visual and anchored the bottom third with a warm citrus-orange conversion band featuring a crisp 'ORDER NOW' badge.",
    deliverables: [
      "Retail Promotional Flyer",
      "Social Media & WhatsApp Status Graphic",
    ],
  },
  {
    slug: "mbs-independence-day-campaign",
    title: "MBS Skills Acquisition Academy — Nigeria Independence Day Campaign",
    category: "Social Media Designs",
    shortDescription:
      "Purpose-driven national celebration social visual connecting Nigeria's Independence Day with youth skill development and empowerment.",
    client: "MBS Skills Acquisition Academy",
    year: "2026",
    isSample: false,
    featured: false,
    coverImage: "/images/portfolio/mbs-independence-day.jpg",
    coverAlt:
      "MBS Skills Acquisition Academy Happy Independence Day Nigeria social media campaign graphic featuring joyful youth with Nigerian flags and empowerment checklist",
    artworkVariant: "social",
    creativeScope: [
      "Seasonal Social Campaign Design",
      "Brand-Aligned Value Messaging",
      "Multi-Channel Social Visual Asset",
    ],
    challenge:
      "Moving beyond a generic holiday greeting so the Independence Day post reinforced MBS Skills Acquisition Academy's core mission of youth empowerment.",
    creativeApproach:
      "We paired vibrant, celebratory photography with crisp typographic contrast ('Independence starts with you') and an actionable green footer highlighting three youth pillars: Have a skill, Build confidence, Create opportunities.",
    deliverables: [
      "Social Media Campaign Post",
      "Brand-Aligned Seasonal Graphic",
    ],
  },
  {
    slug: "unilorin-convocation-ceremony-2025",
    title: "Faculty of Pharmaceutical Sciences — Convocation Ceremony 2025",
    category: "Campaigns & Creative Projects",
    shortDescription:
      "Editorial milestone celebration poster uniting academic pride, high-contrast typography, and balanced portrait composition.",
    client: "Haneefah Abdufattah — University of Ilorin",
    year: "2025",
    isSample: false,
    featured: false,
    coverImage: "/images/portfolio/unilorin-convocation-2025.jpg",
    coverAlt:
      "University of Ilorin Faculty of Pharmaceutical Sciences Convocation Ceremony 2025 design for Haneefah Abdufattah presented in an editorial desk mockup",
    artworkVariant: "campaign",
    creativeScope: [
      "Ceremony Poster Art Direction",
      "Visual Presentation Mockup",
      "Typographic Hierarchy & Layout",
    ],
    challenge:
      "Designing a celebratory academic convocation piece that feels authoritative, joyful, and cleanly structured across both print and digital sharing.",
    creativeApproach:
      "Deep academic navy paired with crisp white, bold highlight accents, and clean typographic blocks give prominence to the graduate's name, qualifications, date badge, and venue.",
    deliverables: [
      "Convocation Ceremony Celebration Poster",
      "Print & Digital Presentation Mockup",
    ],
  },
  {
    slug: "abdulbasit-khadijah-nikah-design",
    title: "Abdulbasit & Khadijah — Bespoke Nikah Celebration Design",
    category: "Brand Identity & Branding",
    shortDescription:
      "Serene, bespoke celebratory composition uniting Arabic calligraphy, botanical floral framing, and refined English typography.",
    client: "Abdulbasit Olowo & Khadijah Huseini",
    year: "2026",
    isSample: false,
    featured: false,
    coverImage: "/images/portfolio/abdulbasit-khadijah-nikah.jpg",
    coverAlt:
      "Bespoke Nikah celebration graphic for Abdulbasit Olowo and Khadijah Huseini featuring Arabic calligraphy, gold rings, and blue botanical florals",
    artworkVariant: "identity",
    creativeScope: [
      "Bespoke Event Visual Identity",
      "Calligraphy & Floral Composition",
      "Typography & Colour Harmony",
    ],
    challenge:
      "Harmonizing classical Arabic calligraphy, Quranic verse, dual names, and a heartfelt prayer without crowding the visual breathing room.",
    creativeApproach:
      "We built a symmetrical botanical composition in soft sky blue, navy, and gold accents—framing each name inside delicate circular gold rings and anchoring the prayer with refined decorative dividers.",
    deliverables: [
      "Digital Celebration Keepsake & Announcement",
      "Print-Ready Invitation Artwork",
    ],
  },
];
