import { CareCards } from "@/components/sections/home/CareCards";
import { Hero } from "@/components/sections/home/Hero";
import { AboutIntro } from "@/components/sections/home/AboutIntro";
import { Specialities } from "@/components/sections/home/Specialities";
import { SymptomFinder } from "@/components/sections/home/SymptomFinder";
import { GuidesPreview } from "@/components/sections/home/GuidesPreview";
import { HospitalLocations } from "@/components/sections/home/HospitalLocations";
import { GoogleReviews } from "@/components/sections/home/GoogleReviews";

/**
 * Kept short on purpose: who the doctor is (blue hero, then the About slider), what he treats (Specialities), how each symptom is investigated and treated (SymptomFinder),
 * patient guides, what patients say and where to see him. Each condition and procedure has its own page in the main menu.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <CareCards />
      <AboutIntro />
      <Specialities />
      <SymptomFinder />
      <GuidesPreview />
      <GoogleReviews />
      <HospitalLocations />
    </>
  );
}
