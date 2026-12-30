import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { HeroSection } from "@/components/sections/HeroSection";
import { PositioningSection } from "@/components/sections/PositioningSection";
import { ServicesPreview } from "@/components/sections/ServicesPreview";
import { SelectedWorkSection } from "@/components/sections/SelectedWorkSection";
import { ProcessEthosSection } from "@/components/sections/ProcessEthosSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { ConversionBand } from "@/components/sections/ConversionBand";

export const metadata: Metadata = buildPageMetadata({
  title: SITE_CONFIG.tagline,
  description: SITE_CONFIG.supportingMessage,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <PositioningSection />
      <ServicesPreview />
      <SelectedWorkSection />
      <ProcessEthosSection />
      <TestimonialsSection compact />
      <ConversionBand />
    </>
  );
}
