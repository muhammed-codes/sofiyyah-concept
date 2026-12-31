export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  platform: string;
  handle?: string;
  url: string | null;
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  shortDescription: string;
  involves: string[];
  problemAddressed: string;
  valueProvided: string;
  idealFor: string[];
  potentialOutcome: string;
  scopeNote?: string;
}

export const PORTFOLIO_CATEGORIES = [
  "Brand Identity & Branding",
  "Marketing & Advertising Designs",
  "Social Media Designs",
  "Campaigns & Creative Projects",
  "Creative Direction & Strategy",
] as const;

export type PortfolioCategory = (typeof PORTFOLIO_CATEGORIES)[number];

export type ArtworkVariant =
  | "identity"
  | "marketing"
  | "social"
  | "campaign"
  | "direction";

export interface PortfolioGalleryItem {
  src: string;
  alt: string;
}

export interface PortfolioProject {
  slug: string;
  title: string;
  category: PortfolioCategory;
  shortDescription: string;
  client: string;
  year: string;
  isSample: boolean;
  featured: boolean;
  coverImage?: string;
  coverAlt: string;
  gallery?: PortfolioGalleryItem[];
  artworkVariant: ArtworkVariant;
  creativeScope: string[];
  challenge: string;
  creativeApproach: string;
  deliverables: string[];
  results?: string[];
}

export interface WrittenTestimonial {
  id: string;
  quote: string;
  authorName: string;
  roleOrBrand: string;
  serviceCategory?: string;
}

export interface ClientFeedbackScreenshot {
  id: string;
  imageSrc: string;
  alt: string;
  caption: string;
}

export interface ClientLogoItem {
  id: string;
  name: string;
  logoSrc: string;
}

export interface VerifiedProjectResult {
  id: string;
  metric: string;
  context: string;
  projectTitle: string;
}

export interface FaqItem {
  id: string;
  category: "Services & Scope" | "Process & Collaboration" | "Enquiries & Consultations";
  question: string;
  answer: string;
}

export interface LegalSection {
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
  ownerConfirmationNote?: string;
}
