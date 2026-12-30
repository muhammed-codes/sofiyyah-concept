export interface AboutContent {
  agencyIntroduction: {
    headline: string;
    paragraphs: string[];
  };
  founder: {
    name: string;
    role: string;
    portraitPath: string | null;
    portraitAlt: string;
    isBioPlaceholder: boolean;
    biographyParagraphs: string[];
  };
  brandJourney: {
    isPlaceholder: boolean;
    summary: string;
    milestones: Array<{
      stage: string;
      title: string;
      description: string;
    }>;
  };
  creativePhilosophy: {
    headline: string;
    principles: Array<{
      index: string;
      title: string;
      description: string;
    }>;
  };
  visionAndPositioning: {
    vision: string;
    positioning: string;
    audiences: string[];
  };
}

/**
 * CONTENT INTEGRITY NOTICE:
 * Founder biography, portrait photography, and specific brand journey milestones
 * were not supplied in Sofiyyah Concept.pdf. They are clearly flagged below so
 * Sofiyyah can drop in genuine copy and photography without touching any component code.
 */
export const ABOUT_CONTENT: AboutContent = {
  agencyIntroduction: {
    headline: "Where Creativity Meets Strategy.",
    paragraphs: [
      "SOFIYYAH CONCEPT is a creative agency dedicated to helping businesses, personal brands, and organisations build distinctive visual identities, strengthen their visibility, and communicate their value with clarity.",
      "We operate at the intersection of strategic thinking and refined visual execution. Every deliverable—from visual identity systems and marketing campaigns to social design, content creation, and creative consultation—is shaped to earn trust and support lasting growth.",
    ],
  },
  founder: {
    name: "Sofiyyah",
    role: "Founder & Creative Director — By_Sofiyyah",
    portraitPath: null, // Add "/images/founder/sofiyyah-portrait.jpg" once supplied
    portraitAlt: "Portrait of Sofiyyah, Founder of SOFIYYAH CONCEPT",
    isBioPlaceholder: true,
    biographyParagraphs: [
      "[Founder Biography — Awaiting Owner Input] This editorial space is reserved for Sofiyyah's authentic background, creative journey, and perspective on building SOFIYYAH CONCEPT.",
      "To update this section without editing page layouts, replace `founder.biographyParagraphs` and set `founder.portraitPath` in `src/data/about.ts`.",
    ],
  },
  brandJourney: {
    isPlaceholder: true,
    summary:
      "[Brand Journey — Awaiting Owner Input] Reserved for the genuine founding story and key milestones of SOFIYYAH CONCEPT.",
    milestones: [
      {
        stage: "Foundation",
        title: "The Vision Behind SOFIYYAH CONCEPT",
        description:
          "Placeholder slot for the origin story explaining why Sofiyyah established the agency and the gap she set out to bridge in brand communication.",
      },
      {
        stage: "Evolution",
        title: "Developing a Strategic Creative Practice",
        description:
          "Placeholder slot for how the agency refined its five core disciplines—prioritising strategic visual systems, marketing design, social presence, content, and consultation.",
      },
      {
        stage: "Today",
        title: "Partnering with Growth-Minded Brands",
        description:
          "Placeholder slot for the agency's current focus serving startups, SMBs, personal brands, and non-profits with modern editorial standards.",
      },
    ],
  },
  creativePhilosophy: {
    headline:
      "Design is not decoration. It is how an organisation demonstrates credibility before a single word is spoken.",
    principles: [
      {
        index: "01",
        title: "Strategy First, Visuals Second",
        description:
          "We never start with trends or templates. Every creative decision is anchored in your audience, objectives, and market positioning.",
      },
      {
        index: "02",
        title: "Restraint Signals Authority",
        description:
          "Generous negative space, disciplined typography, and intentional colour usage make a message easier to trust and harder to ignore.",
      },
      {
        index: "03",
        title: "Cohesion Across Every Touchpoint",
        description:
          "A memorable brand is built through consistency. We design systems and campaigns that hold together seamlessly from pitch decks to social feeds.",
      },
      {
        index: "04",
        title: "Honest, Collaborative Partnership",
        description:
          "We communicate clearly about scope, direction, and expectations—focusing strictly on disciplines where we deliver exceptional strategic value.",
      },
    ],
  },
  visionAndPositioning: {
    vision:
      "To build SOFIYYAH CONCEPT into a benchmark modern editorial creative agency—recognized for helping ambitious businesses and communities translate their true value into clear, sophisticated visual communication.",
    positioning:
      "SOFIYYAH CONCEPT is a strategic creative agency, not a commodity design service. We work best with clients who value thoughtful direction, refined visual craft, and cohesive brand communication over quick, disconnected graphics.",
    audiences: [
      "Startups and entrepreneurs establishing market credibility",
      "Small and medium-sized businesses strengthening visibility and sales",
      "Personal brands and content creators elevating their public presence",
      "Non-profit organisations and communities communicating impact with clarity",
    ],
  },
};
