import { HeroBanner } from "@/components/store/home/HeroBanner";
import { AboutSection } from "@/components/store/home/AboutSection";
import { BestsellersSection } from "@/components/store/home/BestsellersSection";
import { KurtisSection } from "@/components/store/home/KurtisSection";
import { SareesSection } from "@/components/store/home/SareesSection";
import { QualitySection } from "@/components/store/home/QualitySection";
import { LookbookSection } from "@/components/store/home/LookbookSection";
import { BouClubCta } from "@/components/store/home/BouClubCta";

/**
 * Home page ("/"). Rendered inside app/(store)/layout.tsx, so the header and footer come from there.
 * Sections follow the Figma "ANGIKA - Home" frame in order, as static UI (SOP §15.1).
 */
export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <AboutSection />
      <BestsellersSection />
      <KurtisSection />
      <SareesSection />
      <QualitySection />
      <LookbookSection />
      <BouClubCta />
    </>
  );
}
