import { Hero } from "@/components/sections/Hero";
import { IntroSection } from "@/components/sections/IntroSection";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { StrengthsGrid } from "@/components/sections/StrengthsGrid";
import { AboutPreview } from "@/components/sections/AboutPreview";
import { NewsPreview } from "@/components/sections/NewsPreview";
import { ContactBanner } from "@/components/sections/ContactBanner";

export default function TopPage() {
  return (
    <>
      <Hero />
      <IntroSection />
      <ServicesGrid />
      <StrengthsGrid />
      <AboutPreview />
      <NewsPreview />
      <ContactBanner />
    </>
  );
}
