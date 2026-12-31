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
    heading: string;
    biographyParagraphs: string[];
    motto: string;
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
    portraitPath: "/images/brand/sofiyyah-concept-logo.jpg",
    portraitAlt: "Official SOFIYYAH CONCEPT monogram logo",
    isBioPlaceholder: false,
    heading: "How SOFIYYAH CONCEPT Began",
    biographyParagraphs: [
      "SOFIYYAH CONCEPT was born out of a growing passion for creativity and the desire to turn ideas into meaningful visual experiences.",
      "The name represents more than a design identity. It reflects a commitment to exploring possibilities, approaching creativity with intention and creating visual solutions that communicate effectively.",
      "Today, SOFIYYAH CONCEPT is growing into a multidisciplinary creative brand built around the belief that every idea deserves thoughtful expression and every design should have a purpose.",
    ],
    motto: "I create with intention and design with purpose",
  },
  brandJourney: {
    isPlaceholder: false,
    summary:
      "Every idea deserves thoughtful expression and every design should have a purpose.",
    milestones: [
      {
        stage: "Foundation",
        title: "Born Out of Passion",
        description:
          "SOFIYYAH CONCEPT began with a growing passion for creativity and the desire to turn ideas into meaningful visual experiences.",
      },
      {
        stage: "Identity",
        title: "More Than a Design Identity",
        description:
          "A commitment to exploring possibilities, approaching creativity with intention, and creating visual solutions that communicate effectively.",
      },
      {
        stage: "Today",
        title: "A Multidisciplinary Creative Brand",
        description:
          "Growing into a strategic creative practice serving startups, SMBs, personal brands, and non-profits with purposeful, thoughtful expression.",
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
